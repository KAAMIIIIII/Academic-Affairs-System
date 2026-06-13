"""
Update demoData.js with current database data.
Preserves all logic/functions, only replaces data arrays and counters.
"""
import sqlite3
import os
import re

DB_PATH = os.path.join(os.path.dirname(__file__), 'data', 'tlias.db')
DEMO_PATH = os.path.join(os.path.dirname(__file__), '..', 'vue-tlias-management', 'src', 'api', 'demoData.js')


def js_val(v):
    """Format a Python value as a JavaScript literal."""
    if v is None:
        return 'null'
    if isinstance(v, bool):
        return 'true' if v else 'false'
    if isinstance(v, int):
        return str(v)
    return repr(str(v))  # string


def fmt_emp(e):
    return f"  {{ id: {e['id']}, username: {js_val(e['username'])}, name: {js_val(e['name'])}, gender: {e['gender']}, phone: {js_val(e['phone'])}, job: {js_val(e['job'])}, updateTime: {js_val(e['update_time'])} }},"


def fmt_clazz(c):
    return f"  {{ id: {c['id']}, name: {js_val(c['name'])}, room: {js_val(c['room'])}, beginDate: {js_val(c['begin_date'])}, endDate: {js_val(c['end_date'])}, subject: {c['subject']}, masterId: {js_val(c['master_id'])}, updateTime: {js_val(c['update_time'])} }},"


def fmt_student(s):
    return f"  {{ id: {s['id']}, name: {js_val(s['name'])}, no: {js_val(s['no'])}, gender: {s['gender']}, phone: {js_val(s['phone'])}, idCard: {js_val(s['id_card'])}, isCollege: {s['is_college']}, address: {js_val(s['address'])}, degree: {s['degree']}, graduationDate: {js_val(s['graduation_date'])}, clazzId: {js_val(s['clazz_id'])}, violationCount: {s['violation_count']}, violationScore: {s['violation_score']}, updateTime: {js_val(s['update_time'])} }},"


def fmt_dept(d):
    url = d['url'] if d['url'] else ''
    fp = d['file_path'] if d['file_path'] else ''
    fn = d['file_name'] if d['file_name'] else ''
    return f"  {{ id: {d['id']}, name: {js_val(d['name'])}, url: {js_val(url)}, filePath: {js_val(fp)}, fileName: {js_val(fn)}, updateTime: {js_val(d['update_time'])} }},"


def replace_section(content, start_marker, end_marker, new_lines):
    """Find section between markers and replace it."""
    start_idx = content.find(start_marker)
    if start_idx == -1:
        raise ValueError(f"Start marker not found: {start_marker}")
    end_idx = content.find(end_marker, start_idx + len(start_marker))
    if end_idx == -1:
        raise ValueError(f"End marker not found: {end_marker}")

    before = content[:start_idx + len(start_marker)]
    after = content[end_idx:]
    return before + '\n' + '\n'.join(new_lines) + '\n' + after


def main():
    # Read database
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row

    emps = conn.execute(
        'SELECT id, username, name, gender, phone, job, update_time FROM emp WHERE username != ? ORDER BY id',
        ('admin',)
    ).fetchall()
    classes = conn.execute('SELECT * FROM clazz ORDER BY id').fetchall()
    students = conn.execute('SELECT * FROM student ORDER BY id').fetchall()
    depts = conn.execute('SELECT * FROM dept ORDER BY id').fetchall()

    max_emp = conn.execute('SELECT MAX(id) FROM emp').fetchone()[0]
    max_clazz = conn.execute('SELECT MAX(id) FROM clazz').fetchone()[0]
    max_stu = conn.execute('SELECT MAX(id) FROM student').fetchone()[0]
    max_dept = conn.execute('SELECT MAX(id) FROM dept').fetchone()[0]
    conn.close()

    # Read original demoData.js
    with open(DEMO_PATH, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. Replace INITIAL_EMPS
    emp_lines = ["  { id: 1, username: 'admin', name: '管理员', gender: 1, phone: '13800000001', job: 3, updateTime: '2025-09-01 08:00:00' },"]
    emp_lines.extend([fmt_emp(e) for e in emps])
    content = replace_section(
        content,
        'const INITIAL_EMPS = [',
        ']',
        emp_lines
    )

    # 2. Replace INITIAL_CLAZZS
    clazz_lines = [fmt_clazz(c) for c in classes]
    content = replace_section(
        content,
        'const INITIAL_CLAZZS = [',
        ']',
        clazz_lines
    )

    # 3. Replace INITIAL_STUDENTS
    stu_lines = [fmt_student(s) for s in students]
    content = replace_section(
        content,
        'const INITIAL_STUDENTS = [',
        ']',
        stu_lines
    )

    # 4. Replace INITIAL_DEPTS
    dept_lines = [fmt_dept(d) for d in depts]
    content = replace_section(
        content,
        'const INITIAL_DEPTS = [',
        ']',
        dept_lines
    )

    # 5. Update ID counters (no semicolons in JS, match line endings)
    content = re.sub(r'let nextEmpId = \d+', f'let nextEmpId = {max_emp + 1}', content)
    content = re.sub(r'let nextClazzId = \d+', f'let nextClazzId = {max_clazz + 1}', content)
    content = re.sub(r'let nextStudentId = \d+', f'let nextStudentId = {max_stu + 1}', content)
    content = re.sub(r'let nextDeptId = \d+', f'let nextDeptId = {max_dept + 1}', content)

    # Write updated file
    with open(DEMO_PATH, 'w', encoding='utf-8') as f:
        f.write(content)

    print(f'Updated {DEMO_PATH}')
    print(f'  Teachers: {len(emps) + 1} (incl admin)')
    print(f'  Classes: {len(classes)}')
    print(f'  Students: {len(students)}')
    print(f'  Depts: {len(depts)}')
    print(f'  Next IDs: emp={max_emp + 1}, clazz={max_clazz + 1}, student={max_stu + 1}, dept={max_dept + 1}')


if __name__ == '__main__':
    main()
