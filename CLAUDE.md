# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

双项目架构：前端 `vue-tlias-management`（Vue 3 SPA）+ 后端 `tlias-backend-python`（Python Flask RESTful API）。这是一个智能农业仿真教学管理系统，含班级管理、学员管理、仿真资源管理、用户管理、数据统计等模块。

## 常用命令

```bash
# 前端 (vue-tlias-management/)
npm install                 # 安装依赖
npm run dev                 # Vite 开发服务器 (HMR)，默认 http://localhost:5173
npm run build               # 生产构建 → dist/
npm run preview             # 预览生产构建，端口 4173
npm run lint                # ESLint 检查 .vue/.js/.jsx/.cjs/.mjs，自动修复

# 后端 (tlias-backend-python/)
pip install -r requirements.txt   # 安装依赖
python app.py                      # 启动服务，监听 http://localhost:8080
```

运行时要求：Node 18+（参考 CI），Python 3.8+（bcrypt 4.1 / Flask 3.0）。

无需测试套件。后端首次启动自动创建 `tlias-backend-python/data/tlias.db`（SQLite，WAL 模式）和默认管理员 (`admin` / `admin123`，bcrypt 加密)。前端开发时 Vite 将 `/api` 请求代理到 `http://localhost:8080` 并去掉 `/api` 前缀，需前后端同时启动。

## 演示模式（GitHub Pages 部署）

演示模式有两层机制，均在 `hostname !== 'localhost'` 时激活：

1. **Axios 适配器层** (`src/utils/request.js`)：导入 `demoAdapter`（来自 `src/api/demoData.js`），作为自定义 Axios adapter，拦截所有 API 请求并返回模拟数据。这是主要机制。
2. **登录页层** (`views/login/index.vue`)：登录时直接校验 `admin/admin123`，写入 `{ token: 'demo', name: '管理员' }` 到 localStorage，同时 Axios adapter 的 `/login` 兜底也返回相同 token。

`demoData.js` (~420 行) 包含完整的内存 mock 后端：8 名员工、6 个班级、67 名学员、8 个仿真资源，支持所有 CRUD 操作和报表接口的模拟数据。修改认证逻辑或 API 响应格式时，需同时更新 `demoData.js` 的 `handleRequest()` 函数。

## 前端架构 (`vue-tlias-management/`)

**Vue 3 + Vite + Element Plus** SPA，中文语言包。Pinia 已配置但基本未使用，状态主要通过组件 `ref()` 和 localStorage 管理。

### 路由 (`src/router/index.js`)
- **Hash 模式**（`createWebHashHistory`），适配 GitHub Pages 部署（`base: '/Job-application-portfolio/'`）
- `/login` → 登录页（独立，无 Layout）
- `/` → Layout 布局，重定向到 `/index`，子路由映射菜单项：
  - `/index` 首页仪表盘、`/clazz` 班级管理、`/stu` 学员管理、`/dept` 仿真资源管理、`/emp` 用户管理、`/report/stu` 学员信息统计
- `router.beforeEach` 守卫：非登录页未登录 → `/login`

### API 层 (`src/utils/request.js`)
Axios 实例，`baseURL: '/api'`，`timeout: 600000`。请求拦截器从 localStorage `loginUser` 取 token 放入 `config.headers.token`；响应拦截器解包 `response.data`，401 时跳转 `/login`。

非 localhost 时使用 `demoAdapter`（自定义 Axios adapter）拦截所有请求，由 `src/api/demoData.js` 提供完整的内存 mock 数据。`demoData.js` 的 `handleRequest()` 函数模拟了所有后端路由（RESTful CRUD、分页、搜索过滤、报表聚合），是演示模式的核心。

`src/api/` 下各模块（`login.js`, `dept.js`, `emp.js`, `clazz.js`, `stu.js`, `report.js`）导入共享 request 实例，导出 API 函数。

### 登录认证流程
1. 登录页判断 hostname：非 localhost 时走演示模式（硬编码 admin/admin123）
2. 正常模式：POST `/api/login` 发送 `{ username, password }`
3. 成功返回 `{ code: 1, data: { token, name } }`，前端以 `JSON.stringify` 存入 localStorage key `loginUser`
4. 后续请求自动携带 token header
5. 401 响应清除 localStorage 并跳转 `/login`；退出登录同理

### CRUD 页面模式
所有视图使用 `<script setup>` 组合式 API。标准模式（参考 `views/dept/index.vue`、`views/emp/index.vue`）：
- `ref()` 管理表格数据、对话框显示、表单、搜索条件、分页
- `onMounted()` 触发初始加载
- `el-table` + `el-dialog` + `el-form`（含验证规则）+ `ElMessageBox.confirm` 确认删除
- `el-pagination` + `handleSizeChange` / `handleCurrentChange`

### Vite 代理
开发时 `/api` 请求代理到 `http://localhost:8080`，路径去掉 `/api` 前缀。后端需单独在 8080 端口启动。

## 后端架构 (`tlias-backend-python/`)

**Python + Flask + SQLite + PyJWT**，RESTful 风格。

### 入口 `app.py`
- Flask + CORS，Blueprint 方式注册路由
- 启动时自动调用 `init_db()` 建表并创建默认管理员
- 全局错误处理返回 `{ code: 0, msg, data: null }`
- `debug=False`（生产模式，无自动重载）

### 路由分组（`/login` 无需鉴权，其余均需 `@auth_required`）

| Blueprint | 路径前缀 | 说明 |
|---|---|---|
| login_bp | `/login` | 登录认证 |
| dept_bp | `/depts` | 仿真资源管理 — 全量查询无分页，支持文件上传/下载，唯一使用 multipart/form-data 的路由 |
| emp_bp | `/emps` | 用户管理 — 分页+搜索，密码 bcrypt 处理，批量删除 |
| clazz_bp | `/clazzs` | 班级管理 — 分页+搜索，JOIN emp 取班主任名，计算在读状态 |
| student_bp | `/students` | 学员管理 — 分页+搜索，JOIN clazz 取班级名，违纪记录 |
| report_bp | `/report` | 数据统计 — 4 个图表数据接口，返回 ECharts 就绪格式 |

### 非标准路由模式

仅有 `dept` 使用"全量查询"模式，其他模块均为**分页查询**（`page`/`pageSize` query 参数 + 多条件搜索）。删除接口不统一：

| 模块 | 删除方式 |
|---|---|
| dept | `DELETE /depts?id=xxx`（query 参数，单条） |
| emp | `DELETE /emps?ids=1,2,3`（query 参数，逗号分隔批量） |
| clazz | `DELETE /clazzs/<int:id>`（URL 路径参数，单条） |
| student | `DELETE /students/1,2,3`（URL 路径参数，逗号分隔批量） |

额外端点：
- `GET /emps/list` — 全量 emp 列表（不含分页，用于下拉选择）
- `GET /clazzs/list` — 全量 clazz 列表（仅 id+name，用于下拉选择）
- `PUT /students/violation/<id>/<score>` — 违纪扣分，`violation_count + 1`，`violation_score + score`

**emp 密码处理**：查询不返回 password 字段；新增默认密码 `123456`（bcrypt）；更新时仅当 body 含 `password` 字段才更新密码。

### 数据库 (`database.py`)
SQLite 文件位于 `data/tlias.db`，WAL 模式，外键开启。四张表，两个外键均为 `ON DELETE SET NULL`：
- `clazz.master_id` → `emp.id`（班主任）
- `student.clazz_id` → `clazz.id`（所属班级）

### JWT 鉴权 (`utils/jwt_util.py` + `middleware/auth.py`)
- `generate_token(userId, name)` → HS256 签名，24h 过期
- `verify_token(token)` → 解码，失败抛异常
- `@auth_required` 装饰器：从 `request.headers.token` 取 token，验证后注入 `request.user_id` / `request.user_name`；OPTIONS 请求直接放行
- **注意**：JWT 密钥 `tlias-secret-key-2024-project-intelligent-agriculture` 硬编码在 `utils/jwt_util.py`，非生产级安全配置

### 响应格式
所有接口统一返回 `{ code: 1|0, msg: string, data: any }`。`code: 1` 成功，`code: 0` 失败。

分页接口 data 结构：`{ rows: [...], total: N }`。

### camelize (`utils/camelize.py`)
Python 版递归 key 转换器。SQLite 返回 snake_case 列名（如 `update_time`），`camelize()` 将 dict 的 key 转为 camelCase（`updateTime`）以匹配前端。report 接口不使用 camelize，因其手动构造返回值时已用 camelCase key。

### 仿真资源文件上传 (`routes/dept.py`)
dept 是唯一使用 `multipart/form-data`（通过 `request.form` / `request.files`）而非 JSON 的路由模块。文件保存至 `tlias-backend-python/uploads/`（UUID 重命名以防冲突），允许扩展名：zip/pdf/png/jpg/jpeg/doc/docx/ppt/pptx/txt/rar/7z。提供 `GET /depts/file/<filename>` 下载端点。更新时通过 `keepFile` flag 控制是否保留旧文件；删除时同步删除物理文件。

### SQL 计算字段
部分查询在 SQL 层计算派生字段，而非 Python 后处理：
- **clazz** 列表：`CASE WHEN end_date >= date('now') THEN '在读' ELSE '已结课' END AS status`
- **emp** 列表：`GROUP_CONCAT(c.name, '、')` 聚合班级名、`COALESCE(SUM(stud_count), 0)` 聚合学员总数
- **student** 列表：通过 `LEFT JOIN clazz LEFT JOIN emp` 两跳获取 `clazzName` 和 `masterName`

### 数据库连接管理
每次请求通过 `get_db()` 获取新连接，请求结束时显式 `conn.close()`（无连接池）。批量删除操作使用 `conn.execute('BEGIN')` 显式开启事务。外键约束 `ON DELETE SET NULL`，删除 emp 或 clazz 时只置空引用字段，不级联删除。

## CI/CD

GitHub Actions (`.github/workflows/deploy.yml`)：推送到 `main` 分支时自动构建前端（Node 18，`npm run build`）并部署到 GitHub Pages（`peaceiris/actions-gh-pages@v4`），publish 目录为 `vue-tlias-management/dist`。Vite `base` 设为 `'/Job-application-portfolio/'` 匹配 GitHub Pages 路径。部署后无后端，依赖前端演示模式登录。

## 子项目 CLAUDE.md

`vue-tlias-management/CLAUDE.md` 覆盖前端专属细节（页面编写模式、状态管理、API 模块命名等），与本文档互补。修改前端架构时两处均需更新。
