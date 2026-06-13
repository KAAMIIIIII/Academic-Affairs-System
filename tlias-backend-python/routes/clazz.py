from flask import Blueprint, request, jsonify
from datetime import date
from database import get_db
from middleware.auth import auth_required
from utils.camelize import camelize

clazz_bp = Blueprint('clazz', __name__)


def _validate_pagination(page, page_size):
    """校验分页参数"""
    if page < 1:
        page = 1
    if page_size < 1:
        page_size = 10
    if page_size > 100:
        page_size = 100
    return page, page_size


def _validate_clazz_fields(data, is_update=False):
    """校验班级字段"""
    name = (data.get('name') or '').strip()
    if not name:
        return False, '班级名称不能为空'
    if len(name) < 4 or len(name) > 30:
        return False, '班级名称长度应在4到30个字符之间'
    room = (data.get('room') or '').strip()
    if room and (len(room) < 1 or len(room) > 20):
        return False, '教室名称长度应在1到20个字符之间'
    begin_date = data.get('beginDate', '')
    end_date = data.get('endDate', '')
    if not is_update:
        if not begin_date:
            return False, '开课时间不能为空'
        if not end_date:
            return False, '结课时间不能为空'
    if begin_date and end_date:
        try:
            begin_d = date.fromisoformat(begin_date)
            end_d = date.fromisoformat(end_date)
            if end_d < begin_d:
                return False, '结课时间不能早于开课时间'
        except (ValueError, TypeError):
            return False, '日期格式无效'
    if not is_update and not data.get('subject'):
        return False, '学科不能为空'
    return True, ''


@clazz_bp.route('/clazzs/list', methods=['GET'])
@auth_required
def list_all():
    conn = get_db()
    rows = conn.execute('SELECT id, name FROM clazz ORDER BY name').fetchall()
    conn.close()
    return jsonify({'code': 1, 'msg': 'success', 'data': camelize([dict(r) for r in rows])})


@clazz_bp.route('/clazzs', methods=['GET'])
@auth_required
def query_page():
    begin = request.args.get('begin', '')
    end = request.args.get('end', '')
    name = request.args.get('name', '')
    master_id = request.args.get('masterId')
    page = int(request.args.get('page', 1))
    page_size = int(request.args.get('pageSize', 10))
    page, page_size = _validate_pagination(page, page_size)

    where = 'WHERE 1=1'
    params = []

    if name:
        where += ' AND c.name LIKE ?'
        params.append(f'%{name}%')
    if begin:
        where += ' AND c.begin_date = ?'
        params.append(begin)
    if end:
        where += ' AND c.end_date = ?'
        params.append(end)
    if master_id:
        where += ' AND c.master_id = ?'
        params.append(int(master_id))

    conn = get_db()
    total = conn.execute(f'SELECT COUNT(*) AS total FROM clazz c {where}', params).fetchone()[0]

    sql = f"""
        SELECT c.*, e.name AS master_name,
            CASE WHEN c.end_date >= date('now') THEN '在读' ELSE '已结课' END AS status
        FROM clazz c
        LEFT JOIN emp e ON c.master_id = e.id
        {where}
        ORDER BY c.update_time DESC
        LIMIT ? OFFSET ?
    """
    params.extend([page_size, (page - 1) * page_size])
    rows = conn.execute(sql, params).fetchall()
    conn.close()

    return jsonify({
        'code': 1, 'msg': 'success',
        'data': {'rows': camelize([dict(r) for r in rows]), 'total': total}
    })


@clazz_bp.route('/clazzs/<int:id>', methods=['GET'])
@auth_required
def query_by_id(id):
    conn = get_db()
    row = conn.execute("""
        SELECT c.*, e.name AS master_name,
            CASE WHEN c.end_date >= date('now') THEN '在读' ELSE '已结课' END AS status
        FROM clazz c
        LEFT JOIN emp e ON c.master_id = e.id
        WHERE c.id = ?
    """, (id,)).fetchone()
    conn.close()
    if row is None:
        return jsonify({'code': 0, 'msg': '班级不存在', 'data': None})
    return jsonify({'code': 1, 'msg': 'success', 'data': camelize(dict(row))})


@clazz_bp.route('/clazzs', methods=['POST'])
@auth_required
def add():
    data = request.get_json()
    valid, err = _validate_clazz_fields(data)
    if not valid:
        return jsonify({'code': 0, 'msg': err, 'data': None})
    conn = get_db()
    cur = conn.execute(
        'INSERT INTO clazz (name, room, begin_date, end_date, subject, master_id) VALUES (?, ?, ?, ?, ?, ?)',
        (data['name'].strip(), data.get('room', '').strip(), data['beginDate'], data['endDate'], data['subject'], data.get('masterId'))
    )
    conn.commit()
    new_id = cur.lastrowid
    conn.close()
    return jsonify({'code': 1, 'msg': 'success', 'data': {'id': new_id}})


@clazz_bp.route('/clazzs', methods=['PUT'])
@auth_required
def update():
    data = request.get_json()
    if not data.get('id'):
        return jsonify({'code': 0, 'msg': '班级ID不能为空', 'data': None})
    valid, err = _validate_clazz_fields(data, is_update=True)
    if not valid:
        return jsonify({'code': 0, 'msg': err, 'data': None})
    conn = get_db()
    cur = conn.execute(
        "UPDATE clazz SET name=?, room=?, begin_date=?, end_date=?, subject=?, master_id=?, update_time=datetime('now','localtime') WHERE id=?",
        (data['name'].strip(), data.get('room', '').strip(), data['beginDate'], data['endDate'], data['subject'], data.get('masterId'), data['id'])
    )
    conn.commit()
    if cur.rowcount == 0:
        conn.close()
        return jsonify({'code': 0, 'msg': '班级不存在', 'data': None})
    conn.close()
    return jsonify({'code': 1, 'msg': 'success', 'data': None})


@clazz_bp.route('/clazzs/<int:id>', methods=['DELETE'])
@auth_required
def delete(id):
    conn = get_db()
    cur = conn.execute('DELETE FROM clazz WHERE id = ?', (id,))
    conn.commit()
    conn.close()
    if cur.rowcount == 0:
        return jsonify({'code': 0, 'msg': '班级不存在', 'data': None})
    return jsonify({'code': 1, 'msg': 'success', 'data': None})
