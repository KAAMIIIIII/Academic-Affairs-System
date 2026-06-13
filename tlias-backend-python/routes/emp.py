from flask import Blueprint, request, jsonify
import bcrypt
from sqlite3 import IntegrityError
from database import get_db
from middleware.auth import auth_required
from utils.camelize import camelize

emp_bp = Blueprint('emp', __name__)


def _validate_pagination(page, page_size):
    """校验分页参数，返回 (page, page_size)"""
    if page < 1:
        page = 1
    if page_size < 1:
        page_size = 10
    if page_size > 100:
        page_size = 100
    return page, page_size


def _validate_emp_fields(data, is_update=False):
    """校验教师必填字段，返回 (is_valid, error_msg)"""
    if not is_update:
        username = (data.get('username') or '').strip()
        if not username:
            return False, '用户名不能为空'
        if len(username) < 2 or len(username) > 20:
            return False, '用户名长度应在2到20个字符之间'
    name = (data.get('name') or '').strip()
    if not name:
        return False, '姓名不能为空'
    if len(name) < 2 or len(name) > 10:
        return False, '姓名长度应在2到10个字符之间'
    phone = data.get('phone', '')
    if phone and not phone.isdigit():
        return False, '手机号必须为数字'
    password = data.get('password', '')
    if password and len(password) < 6:
        return False, '密码长度不能少于6位'
    if password and len(password) > 72:
        return False, '密码长度不能超过72位'
    return True, ''


@emp_bp.route('/emps/list', methods=['GET'])
@auth_required
def list_all():
    conn = get_db()
    rows = conn.execute(
        'SELECT id, username, name, gender, phone, job, update_time FROM emp WHERE username != ? ORDER BY update_time DESC',
        ('admin',)
    ).fetchall()
    conn.close()
    return jsonify({'code': 1, 'msg': 'success', 'data': camelize([dict(r) for r in rows])})


@emp_bp.route('/emps', methods=['GET'])
@auth_required
def query_page():
    name = request.args.get('name', '')
    gender = request.args.get('gender')
    begin = request.args.get('begin', '')
    end = request.args.get('end', '')
    page = int(request.args.get('page', 1))
    page_size = int(request.args.get('pageSize', 10))
    page, page_size = _validate_pagination(page, page_size)

    where = 'WHERE e.username != ?'
    params = ['admin']

    if name:
        where += ' AND e.name LIKE ?'
        params.append(f'%{name}%')
    if gender:
        where += ' AND e.gender = ?'
        params.append(int(gender))
    if begin:
        where += ' AND e.update_time >= ?'
        params.append(begin)
    if end:
        where += ' AND e.update_time <= ?'
        params.append(end)

    conn = get_db()

    # 总数
    total = conn.execute(
        f'SELECT COUNT(*) AS total FROM emp e {where}', params
    ).fetchone()[0]

    # 列表：关联班级名称和学生总数
    sql = f'''
        SELECT e.id, e.username, e.name, e.gender, e.phone, e.job, e.update_time,
            GROUP_CONCAT(c.name, '、') AS clazz_names,
            COALESCE(SUM(stud.cnt), 0) AS total_students
        FROM emp e
        LEFT JOIN clazz c ON c.master_id = e.id
        LEFT JOIN (SELECT clazz_id, COUNT(*) AS cnt FROM student GROUP BY clazz_id) stud
            ON stud.clazz_id = c.id
        {where}
        GROUP BY e.id
        ORDER BY e.update_time DESC
        LIMIT ? OFFSET ?
    '''
    params.extend([page_size, (page - 1) * page_size])
    rows = conn.execute(sql, params).fetchall()
    conn.close()

    data = camelize([dict(r) for r in rows])
    return jsonify({
        'code': 1, 'msg': 'success',
        'data': {'rows': data, 'total': total}
    })


@emp_bp.route('/emps/<int:id>', methods=['GET'])
@auth_required
def query_by_id(id):
    conn = get_db()
    row = conn.execute(
        'SELECT id, username, name, gender, phone, job, update_time FROM emp WHERE id = ? AND username != ?',
        (id, 'admin')
    ).fetchone()
    conn.close()
    return jsonify({'code': 1, 'msg': 'success', 'data': camelize(dict(row)) if row else None})


@emp_bp.route('/emps', methods=['POST'])
@auth_required
def add():
    data = request.get_json()
    valid, err = _validate_emp_fields(data)
    if not valid:
        return jsonify({'code': 0, 'msg': err, 'data': None})
    username = (data.get('username') or '').strip()
    if username == 'admin':
        return jsonify({'code': 0, 'msg': '不能创建管理员账号', 'data': None})
    password = data.get('password', '123456')
    try:
        hash_pw = bcrypt.hashpw(password.encode(), bcrypt.gensalt(10)).decode()
    except Exception:
        return jsonify({'code': 0, 'msg': '密码格式无效', 'data': None})
    conn = get_db()
    try:
        cur = conn.execute(
            'INSERT INTO emp (username, password, name, gender, phone, job) VALUES (?, ?, ?, ?, ?, ?)',
            (username, hash_pw, data['name'].strip(), data.get('gender'), data.get('phone'), data.get('job'))
        )
        conn.commit()
        new_id = cur.lastrowid
        conn.close()
        return jsonify({'code': 1, 'msg': 'success', 'data': {'id': new_id}})
    except IntegrityError:
        conn.close()
        return jsonify({'code': 0, 'msg': '用户名已存在', 'data': None})


@emp_bp.route('/emps', methods=['PUT'])
@auth_required
def update():
    data = request.get_json()
    if not data.get('id'):
        return jsonify({'code': 0, 'msg': '教师ID不能为空', 'data': None})
    valid, err = _validate_emp_fields(data, is_update=True)
    if not valid:
        return jsonify({'code': 0, 'msg': err, 'data': None})

    # 禁止修改管理员账号
    conn = get_db()
    existing = conn.execute('SELECT username FROM emp WHERE id = ?', (data['id'],)).fetchone()
    if not existing:
        conn.close()
        return jsonify({'code': 0, 'msg': '教师不存在', 'data': None})
    if existing['username'] == 'admin':
        conn.close()
        return jsonify({'code': 0, 'msg': '不能修改管理员账号', 'data': None})
    password = data.get('password')
    try:
        if password:
            hash_pw = bcrypt.hashpw(password.encode(), bcrypt.gensalt(10)).decode()
            cur = conn.execute(
                "UPDATE emp SET username=?, name=?, gender=?, phone=?, job=?, password=?, update_time=datetime('now','localtime') WHERE id=?",
                (data['username'].strip(), data['name'].strip(), data.get('gender'), data.get('phone'), data.get('job'), hash_pw, data['id'])
            )
        else:
            cur = conn.execute(
                "UPDATE emp SET username=?, name=?, gender=?, phone=?, job=?, update_time=datetime('now','localtime') WHERE id=?",
                (data['username'].strip(), data['name'].strip(), data.get('gender'), data.get('phone'), data.get('job'), data['id'])
            )
        conn.commit()
        if cur.rowcount == 0:
            conn.close()
            return jsonify({'code': 0, 'msg': '教师不存在', 'data': None})
        conn.close()
        return jsonify({'code': 1, 'msg': 'success', 'data': None})
    except IntegrityError:
        conn.close()
        return jsonify({'code': 0, 'msg': '用户名已存在', 'data': None})


@emp_bp.route('/emps', methods=['DELETE'])
@auth_required
def delete():
    ids_str = request.args.get('ids', '')
    ids = [int(x.strip()) for x in ids_str.split(',') if x.strip()]
    if not ids:
        return jsonify({'code': 0, 'msg': '请选择要删除的教师', 'data': None})
    # 禁止删除管理员账号
    conn = get_db()
    admin_row = conn.execute("SELECT id FROM emp WHERE username = 'admin'").fetchone()
    admin_id = admin_row['id'] if admin_row else None
    if admin_id and admin_id in ids:
        conn.close()
        return jsonify({'code': 0, 'msg': '不能删除管理员账号', 'data': None})
    conn.execute('BEGIN')
    deleted = 0
    for eid in ids:
        cur = conn.execute('DELETE FROM emp WHERE id = ? AND username != ?', (eid, 'admin'))
        deleted += cur.rowcount
    conn.commit()
    conn.close()
    return jsonify({'code': 1, 'msg': f'成功删除{deleted}名教师', 'data': None})
