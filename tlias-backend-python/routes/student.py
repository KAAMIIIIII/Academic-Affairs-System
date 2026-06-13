from flask import Blueprint, request, jsonify
from database import get_db
from middleware.auth import auth_required
from utils.camelize import camelize

student_bp = Blueprint('student', __name__)


def _validate_pagination(page, page_size):
    """校验分页参数"""
    if page < 1:
        page = 1
    if page_size < 1:
        page_size = 10
    if page_size > 100:
        page_size = 100
    return page, page_size


def _validate_student_fields(data, is_update=False):
    """校验学员必填字段"""
    name = (data.get('name') or '').strip()
    if not name:
        return False, '学员姓名不能为空'
    if len(name) < 2 or len(name) > 10:
        return False, '学员姓名长度应在2到10个字符之间'
    no = (data.get('no') or '').strip()
    if not no:
        return False, '学号不能为空'
    phone = data.get('phone', '')
    if phone and not phone.isdigit():
        return False, '手机号必须为数字'
    return True, ''


@student_bp.route('/students', methods=['GET'])
@auth_required
def query_page():
    clazz_id = request.args.get('clazzId')
    degree = request.args.get('degree')
    name = request.args.get('name', '')
    page = int(request.args.get('page', 1))
    page_size = int(request.args.get('pageSize', 10))
    page, page_size = _validate_pagination(page, page_size)

    where = 'WHERE 1=1'
    params = []

    if clazz_id:
        where += ' AND s.clazz_id = ?'
        params.append(int(clazz_id))
    if degree:
        where += ' AND s.degree = ?'
        params.append(int(degree))
    if name:
        where += ' AND s.name LIKE ?'
        params.append(f'%{name}%')

    conn = get_db()
    total = conn.execute(f'SELECT COUNT(*) AS total FROM student s {where}', params).fetchone()[0]

    sql = f"""
        SELECT s.*, c.name AS clazz_name, e.name AS master_name
        FROM student s
        LEFT JOIN clazz c ON s.clazz_id = c.id
        LEFT JOIN emp e ON c.master_id = e.id
        {where}
        ORDER BY s.update_time DESC
        LIMIT ? OFFSET ?
    """
    params.extend([page_size, (page - 1) * page_size])
    rows = conn.execute(sql, params).fetchall()
    conn.close()

    return jsonify({
        'code': 1, 'msg': 'success',
        'data': {'rows': camelize([dict(r) for r in rows]), 'total': total}
    })


@student_bp.route('/students/<int:id>', methods=['GET'])
@auth_required
def query_by_id(id):
    conn = get_db()
    row = conn.execute("""
        SELECT s.*, c.name AS clazz_name, e.name AS master_name
        FROM student s
        LEFT JOIN clazz c ON s.clazz_id = c.id
        LEFT JOIN emp e ON c.master_id = e.id
        WHERE s.id = ?
    """, (id,)).fetchone()
    conn.close()
    if row is None:
        return jsonify({'code': 0, 'msg': '学员不存在', 'data': None})
    return jsonify({'code': 1, 'msg': 'success', 'data': camelize(dict(row))})


@student_bp.route('/students', methods=['POST'])
@auth_required
def add():
    data = request.get_json()
    valid, err = _validate_student_fields(data)
    if not valid:
        return jsonify({'code': 0, 'msg': err, 'data': None})
    conn = get_db()
    cur = conn.execute("""
        INSERT INTO student (name, no, gender, phone, id_card, is_college, address, degree, graduation_date, clazz_id)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        data['name'].strip(), data['no'].strip(), data.get('gender'), data.get('phone'),
        data.get('idCard'), data.get('isCollege', 0), data.get('address'),
        data.get('degree'), data.get('graduationDate'), data.get('clazzId')
    ))
    conn.commit()
    new_id = cur.lastrowid
    conn.close()
    return jsonify({'code': 1, 'msg': 'success', 'data': {'id': new_id}})


@student_bp.route('/students', methods=['PUT'])
@auth_required
def update():
    data = request.get_json()
    if not data.get('id'):
        return jsonify({'code': 0, 'msg': '学员ID不能为空', 'data': None})
    valid, err = _validate_student_fields(data, is_update=True)
    if not valid:
        return jsonify({'code': 0, 'msg': err, 'data': None})
    conn = get_db()
    cur = conn.execute("""
        UPDATE student SET name=?, no=?, gender=?, phone=?, id_card=?, is_college=?,
            address=?, degree=?, graduation_date=?, clazz_id=?, update_time=datetime('now','localtime')
        WHERE id=?
    """, (
        data['name'].strip(), data['no'].strip(), data.get('gender'), data.get('phone'),
        data.get('idCard'), data.get('isCollege', 0), data.get('address'),
        data.get('degree'), data.get('graduationDate'), data.get('clazzId'), data['id']
    ))
    conn.commit()
    conn.close()
    if cur.rowcount == 0:
        return jsonify({'code': 0, 'msg': '学员不存在', 'data': None})
    return jsonify({'code': 1, 'msg': 'success', 'data': None})


@student_bp.route('/students/<ids>', methods=['DELETE'])
@auth_required
def delete(ids):
    id_list = [int(x.strip()) for x in ids.split(',') if x.strip()]
    if not id_list:
        return jsonify({'code': 0, 'msg': '请选择要删除的学员', 'data': None})
    conn = get_db()
    conn.execute('BEGIN')
    deleted = 0
    for sid in id_list:
        cur = conn.execute('DELETE FROM student WHERE id = ?', (sid,))
        deleted += cur.rowcount
    conn.commit()
    conn.close()
    return jsonify({'code': 1, 'msg': f'成功删除{deleted}名学员', 'data': None})


@student_bp.route('/students/violation/<int:id>/<int:score>', methods=['PUT'])
@student_bp.route('/students/violation/<int:id>/<score>', methods=['PUT'])
@auth_required
def violation(id, score):
    try:
        score = int(score)
    except (ValueError, TypeError):
        return jsonify({'code': 0, 'msg': '扣分必须为有效数字', 'data': None})
    if score <= 0:
        return jsonify({'code': 0, 'msg': '扣分必须为正数', 'data': None})
    if score > 100:
        return jsonify({'code': 0, 'msg': '单次扣分不能超过100分', 'data': None})
    conn = get_db()
    cur = conn.execute("""
        UPDATE student SET violation_count = violation_count + 1, violation_score = violation_score + ?,
            update_time = datetime('now','localtime')
        WHERE id = ?
    """, (score, id))
    conn.commit()
    conn.close()
    if cur.rowcount == 0:
        return jsonify({'code': 0, 'msg': '学员不存在', 'data': None})
    return jsonify({'code': 1, 'msg': 'success', 'data': None})
