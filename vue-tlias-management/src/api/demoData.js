// 演示模式模拟数据 —— 智能农业仿真教学管理系统
// GitHub Pages 部署时无后端，所有 API 调用返回此模拟数据

// ==================== 工具函数 ====================

const now = () => {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

const today = () => {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

const filterByText = (val, keyword) => {
  if (!keyword) return true
  return String(val).toLowerCase().includes(String(keyword).toLowerCase())
}

const paginate = (arr, page, pageSize) => {
  const start = (page - 1) * pageSize
  return { rows: arr.slice(start, start + pageSize), total: arr.length }
}

// ==================== 初始教师数据 ====================
// job: 1=班主任 2=讲师 3=学工主管 4=教研主管 5=咨询师
const INITIAL_EMPS = [
  { id: 1, username: 'admin', name: '管理员', gender: 1, phone: '13800000001', job: 3, updateTime: '2025-09-01 08:00:00' },
  { id: 2, username: '法外狂徒', name: '张三', gender: 1, phone: '16666666666', job: null, updateTime: '2026-05-20 22:35:30' },
  { id: 3, username: '温柔儒雅', name: '李四', gender: 2, phone: '19999999999', job: null, updateTime: '2026-05-20 22:36:01' },
  { id: 4, username: '诡计多端', name: '资本家', gender: 1, phone: '18888888888', job: null, updateTime: '2026-05-20 22:36:33' },
  { id: 5, username: '狡诈恶徒', name: '阳光开朗', gender: 2, phone: '17777777777', job: null, updateTime: '2026-05-20 22:38:47' },
  { id: 6, username: 'zhangwei', name: '张伟', gender: 1, phone: '13800000101', job: 2, updateTime: '2026-05-20 22:54:49' },
  { id: 7, username: 'wangfang', name: '王芳', gender: 2, phone: '13800000102', job: 2, updateTime: '2026-05-20 22:54:49' },
  { id: 8, username: 'lina', name: '李娜', gender: 2, phone: '13800000103', job: 3, updateTime: '2026-05-20 22:54:49' },
  { id: 9, username: 'zhaomin', name: '赵敏', gender: 2, phone: '13800000104', job: 4, updateTime: '2026-05-20 22:54:49' },
  { id: 10, username: 'sunqiang', name: '孙强', gender: 1, phone: '13800000105', job: 5, updateTime: '2026-05-20 22:54:49' },
  { id: 11, username: 'zhoujie', name: '周杰', gender: 1, phone: '13800000106', job: 1, updateTime: '2026-05-20 22:54:49' },
  { id: 12, username: 'wujing', name: '吴静', gender: 2, phone: '13800000106', job: 1, updateTime: '2026-06-11 16:42:27' },
  { id: 16, username: 'liuyang', name: '刘洋', gender: 1, phone: '13800000111', job: 1, updateTime: '2026-05-20 22:54:50' },
  { id: 17, username: 'yangxue', name: '杨雪', gender: 2, phone: '13800000112', job: 5, updateTime: '2026-05-20 22:54:50' },
]

// ==================== 初始班级数据 ====================
// subject: 1=Java 2=前端 3=大数据 4=Python 5=Go 6=嵌入式
const INITIAL_CLAZZS = [
  { id: 4, name: '智能专业', room: '智能3班', beginDate: '2026-05-01', endDate: '2026-05-31', subject: 4, masterId: 5, updateTime: '2026-05-20 22:39:21' },
  { id: 5, name: '软件专业', room: '软件4班', beginDate: '2026-05-02', endDate: '2026-05-31', subject: 2, masterId: 4, updateTime: '2026-05-20 22:39:45' },
  { id: 6, name: '数据专业', room: '数据5班', beginDate: '2026-05-01', endDate: '2026-05-31', subject: 3, masterId: 3, updateTime: '2026-05-20 22:40:13' },
  { id: 7, name: '设计专业', room: '设计6班', beginDate: '2026-05-06', endDate: '2026-05-30', subject: 5, masterId: 1, updateTime: '2026-05-20 22:41:23' },
  { id: 8, name: '嵌入专业', room: '嵌入7班', beginDate: '2026-05-01', endDate: '2026-05-02', subject: 6, masterId: 2, updateTime: '2026-05-20 22:42:51' },
  { id: 10, name: '无人机植保（2期）', room: '实训楼202', beginDate: '2026-04-23', endDate: '2026-07-20', subject: 2, masterId: 16, updateTime: '2026-05-20 22:54:50' },
  { id: 12, name: '农业大数据分析（4期）', room: '实训楼301', beginDate: '2026-05-12', endDate: '2026-07-10', subject: 4, masterId: 11, updateTime: '2026-05-20 22:54:50' },
  { id: 13, name: '物联网应用（5期）', room: '实训楼302', beginDate: '2026-04-04', endDate: '2026-07-08', subject: 5, masterId: 12, updateTime: '2026-05-20 22:54:50' },
  { id: 14, name: '农机自动化（6期）', room: '实训楼303', beginDate: '2026-03-11', endDate: '2026-05-07', subject: 6, masterId: 1, updateTime: '2026-05-20 22:54:50' },
  { id: 15, name: '智能灌溉技术（7期）', room: '实训楼401', beginDate: '2026-04-24', endDate: '2026-06-01', subject: 1, masterId: 1, updateTime: '2026-05-20 22:54:50' },
  { id: 16, name: '无人机植保（8期）', room: '实训楼402', beginDate: '2026-05-11', endDate: '2026-08-24', subject: 2, masterId: 16, updateTime: '2026-05-20 22:54:50' },
  { id: 17, name: '智慧温室管理（9期）', room: '实训楼403', beginDate: '2026-06-25', endDate: '2026-08-27', subject: 3, masterId: 12, updateTime: '2026-05-20 22:54:50' },
  { id: 18, name: '农业大数据分析（10期）', room: '实训楼501', beginDate: '2026-05-08', endDate: '2026-09-14', subject: 4, masterId: 12, updateTime: '2026-05-20 22:54:50' },
  { id: 19, name: '物联网应用（11期）', room: '实训楼502', beginDate: '2026-04-12', endDate: '2026-07-10', subject: 5, masterId: 1, updateTime: '2026-05-20 22:54:50' },
  { id: 20, name: '农机自动化（12期）', room: '实训楼503', beginDate: '2026-03-14', endDate: '2026-06-05', subject: 6, masterId: 12, updateTime: '2026-05-20 22:54:50' },
]

// ==================== 初始学员数据 ====================
// degree: 1=初中 2=高中 3=大专 4=本科 5=硕士 6=博士, isCollege: 0=否 1=是
const INITIAL_STUDENTS = [
  { id: 1, name: '李文昊', no: '20260504001', gender: 1, phone: '13813389083', idCard: '510401200711246379', isCollege: 1, address: '山东省济南市', degree: 3, graduationDate: '2026-06-28', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 08:48:51' },
  { id: 2, name: '蓝明哲', no: '20260504002', gender: 1, phone: '15807816184', idCard: '440201200802039310', isCollege: 0, address: '湖北省荆州市', degree: 2, graduationDate: '2026-06-21', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 12:05:54' },
  { id: 3, name: '程杰', no: '20260504003', gender: 1, phone: '13992832764', idCard: '510401200303123503', isCollege: 1, address: '重庆市万州区', degree: 4, graduationDate: '2022-06-18', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 13:25:17' },
  { id: 4, name: '华子豪', no: '20260504004', gender: 1, phone: '15084969653', idCard: '110105200407218710', isCollege: 1, address: '江苏省苏州市', degree: 3, graduationDate: '2022-06-18', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 10:40:10' },
  { id: 5, name: '孟婷', no: '20260504005', gender: 2, phone: '15851462704', idCard: '510301200209092814', isCollege: 1, address: '重庆市万州区', degree: 4, graduationDate: '2022-06-13', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 16:38:12' },
  { id: 6, name: '柳浩', no: '20260504006', gender: 1, phone: '15830391171', idCard: '510401200101202278', isCollege: 1, address: '河北省唐山市', degree: 4, graduationDate: '2020-07-10', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 16:55:38' },
  { id: 7, name: '华若溪', no: '20260504007', gender: 2, phone: '13933150983', idCard: '320201200307220103', isCollege: 1, address: '福建省漳州市', degree: 4, graduationDate: '2023-07-24', clazzId: 4, violationCount: 1, violationScore: 3, updateTime: '2026-05-01 09:32:15' },
  { id: 8, name: '董欣怡', no: '20260504008', gender: 2, phone: '13965667010', idCard: '440301200610165133', isCollege: 0, address: '广东省广州市', degree: 2, graduationDate: '2023-07-23', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 15:08:27' },
  { id: 9, name: '苏大伟', no: '20260504009', gender: 1, phone: '13726773602', idCard: '440301199909040647', isCollege: 1, address: '北京市朝阳区', degree: 5, graduationDate: '2020-12-27', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 16:42:45' },
  { id: 10, name: '许慧', no: '20260504010', gender: 2, phone: '15278820812', idCard: '110103199512189136', isCollege: 1, address: '北京市海淀区', degree: 6, graduationDate: '2020-12-20', clazzId: 4, violationCount: 3, violationScore: 4, updateTime: '2026-05-01 17:38:02' },
  { id: 11, name: '岑梓豪', no: '20260504011', gender: 1, phone: '13647510799', idCard: '110104200304221838', isCollege: 1, address: '四川省宜宾市', degree: 4, graduationDate: '2023-07-17', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 13:56:04' },
  { id: 12, name: '柳建国', no: '20260504012', gender: 1, phone: '15812411824', idCard: '320401200010269353', isCollege: 1, address: '重庆市万州区', degree: 5, graduationDate: '2020-12-10', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 12:32:31' },
  { id: 13, name: '叶佳秀', no: '20260504013', gender: 2, phone: '18880112805', idCard: '510401201003212620', isCollege: 0, address: '福建省龙岩市', degree: 1, graduationDate: '2026-06-24', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 08:57:22' },
  { id: 14, name: '杜刚', no: '20260504014', gender: 1, phone: '18802563421', idCard: '440301200307200733', isCollege: 1, address: '江苏省苏州市', degree: 3, graduationDate: '2022-06-17', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 15:22:19' },
  { id: 15, name: '金强', no: '20260504015', gender: 1, phone: '15050142940', idCard: '110104200502259655', isCollege: 1, address: '福建省漳州市', degree: 3, graduationDate: '2023-07-30', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 16:07:24' },
  { id: 16, name: '戚磊', no: '20260504016', gender: 1, phone: '13959514846', idCard: '440101200811246482', isCollege: 0, address: '湖北省襄阳市', degree: 1, graduationDate: '2026-12-16', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 14:43:47' },
  { id: 17, name: '萧子豪', no: '20260504017', gender: 1, phone: '18677387214', idCard: '510301200505109513', isCollege: 1, address: '辽宁省鞍山市', degree: 4, graduationDate: '2023-07-28', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 11:51:12' },
  { id: 18, name: '李磊', no: '20260504018', gender: 1, phone: '18832016328', idCard: '510101200508140831', isCollege: 1, address: '山东省潍坊市', degree: 4, graduationDate: '2025-12-16', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 15:42:33' },
  { id: 19, name: '龚晓琳', no: '20260504019', gender: 2, phone: '15834873471', idCard: '320401200107273455', isCollege: 1, address: '浙江省嘉兴市', degree: 4, graduationDate: '2021-07-15', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 09:08:09' },
  { id: 20, name: '史天磊', no: '20260504020', gender: 1, phone: '18869096705', idCard: '320401200407116688', isCollege: 1, address: '北京市石景山区', degree: 3, graduationDate: '2023-07-23', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 11:31:14' },
  { id: 21, name: '雷丽清', no: '20260504021', gender: 2, phone: '18899016272', idCard: '110102200212064653', isCollege: 1, address: '福建省福州市', degree: 4, graduationDate: '2021-06-29', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 13:48:56' },
  { id: 22, name: '苏文静', no: '20260504022', gender: 2, phone: '13803309232', idCard: '510201201012181937', isCollege: 0, address: '重庆市渝中区', degree: 2, graduationDate: '2026-07-17', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 13:10:38' },
  { id: 23, name: '蔡浩', no: '20260504023', gender: 1, phone: '15231491905', idCard: '510401201005196518', isCollege: 0, address: '广东省广州市', degree: 2, graduationDate: '2026-07-22', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 08:54:26' },
  { id: 24, name: '沈佳怡', no: '20260504024', gender: 2, phone: '15287769453', idCard: '110103200212054737', isCollege: 1, address: '重庆市江北区', degree: 4, graduationDate: '2021-06-26', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 14:21:01' },
  { id: 25, name: '邓晓燕', no: '20260504025', gender: 2, phone: '15031367837', idCard: '510201200506097014', isCollege: 1, address: '福建省福州市', degree: 3, graduationDate: '2024-12-18', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 11:19:42' },
  { id: 26, name: '殷梦瑶', no: '20260504026', gender: 2, phone: '13713518233', idCard: '510201200106124989', isCollege: 1, address: '四川省德阳市', degree: 4, graduationDate: '2021-07-18', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 09:53:12' },
  { id: 27, name: '魏慧芳', no: '20260504027', gender: 2, phone: '13671094777', idCard: '440101200803092047', isCollege: 0, address: '四川省泸州市', degree: 1, graduationDate: '2025-06-27', clazzId: 4, violationCount: 1, violationScore: 4, updateTime: '2026-05-01 15:04:36' },
  { id: 28, name: '许辉', no: '20260504028', gender: 1, phone: '15067749649', idCard: '110102200204049133', isCollege: 1, address: '辽宁省大连市', degree: 5, graduationDate: '2021-07-29', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 09:10:15' },
  { id: 29, name: '皮勇', no: '20260504029', gender: 1, phone: '18613493618', idCard: '320201200108102421', isCollege: 1, address: '四川省泸州市', degree: 4, graduationDate: '2020-06-19', clazzId: 4, violationCount: 2, violationScore: 10, updateTime: '2026-05-01 17:58:18' },
  { id: 30, name: '杨春梅', no: '20260504030', gender: 2, phone: '18859401399', idCard: '110101200309184902', isCollege: 1, address: '辽宁省沈阳市', degree: 4, graduationDate: '2022-07-12', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 15:58:17' },
  { id: 31, name: '余明哲', no: '20260504031', gender: 1, phone: '13656746807', idCard: '110103200508125451', isCollege: 1, address: '重庆市渝中区', degree: 4, graduationDate: '2024-07-20', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 14:55:32' },
  { id: 32, name: '宋博文', no: '20260504032', gender: 1, phone: '15882477109', idCard: '320201200606202480', isCollege: 0, address: '北京市石景山区', degree: 2, graduationDate: '2024-12-24', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 09:14:53' },
  { id: 33, name: '滕涛', no: '20260504033', gender: 1, phone: '18682639821', idCard: '320301200809236584', isCollege: 0, address: '浙江省宁波市', degree: 2, graduationDate: '2026-07-25', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 12:46:19' },
  { id: 34, name: '程霞', no: '20260504034', gender: 2, phone: '13796360576', idCard: '440301200309252702', isCollege: 1, address: '湖北省宜昌市', degree: 4, graduationDate: '2023-07-24', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 17:21:55' },
  { id: 35, name: '陆大伟', no: '20260504035', gender: 1, phone: '18815865780', idCard: '110103200211053431', isCollege: 1, address: '湖北省荆州市', degree: 4, graduationDate: '2020-07-18', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 09:48:40' },
  { id: 36, name: '贺浩', no: '20260504036', gender: 1, phone: '13638692221', idCard: '440301200206269379', isCollege: 1, address: '湖北省襄阳市', degree: 5, graduationDate: '2020-07-21', clazzId: 4, violationCount: 2, violationScore: 5, updateTime: '2026-05-01 15:16:42' },
  { id: 37, name: '叶大伟', no: '20260504037', gender: 1, phone: '15874367136', idCard: '440201200402159440', isCollege: 1, address: '重庆市江北区', degree: 4, graduationDate: '2023-12-19', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 14:17:00' },
  { id: 38, name: '易泽宇', no: '20260504038', gender: 1, phone: '15821047095', idCard: '110105200004201456', isCollege: 1, address: '广东省佛山市', degree: 5, graduationDate: '2020-06-30', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 10:50:34' },
  { id: 39, name: '于雨桐', no: '20260504039', gender: 2, phone: '13923685160', idCard: '320301200008268175', isCollege: 1, address: '河北省邯郸市', degree: 5, graduationDate: '2020-12-20', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 12:37:24' },
  { id: 40, name: '沈妙音', no: '20260504040', gender: 2, phone: '15861200471', idCard: '110104200806203826', isCollege: 0, address: '重庆市江北区', degree: 1, graduationDate: '2025-12-12', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 16:26:37' },
  { id: 41, name: '侯子涵', no: '20260504041', gender: 1, phone: '18635158506', idCard: '320301199807093171', isCollege: 1, address: '广东省东莞市', degree: 5, graduationDate: '2020-12-21', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 17:01:03' },
  { id: 42, name: '姜红', no: '20260504042', gender: 2, phone: '13842284210', idCard: '110105200304190539', isCollege: 1, address: '江苏省徐州市', degree: 3, graduationDate: '2020-06-20', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 10:16:03' },
  { id: 43, name: '钟子涵', no: '20260504043', gender: 1, phone: '15039084700', idCard: '510201200208256617', isCollege: 1, address: '河北省邯郸市', degree: 4, graduationDate: '2021-12-28', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 15:04:57' },
  { id: 44, name: '韦明志', no: '20260504044', gender: 1, phone: '18689611836', idCard: '510101200109233657', isCollege: 1, address: '福建省泉州市', degree: 4, graduationDate: '2020-07-29', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 09:20:27' },
  { id: 45, name: '董丽华', no: '20260504045', gender: 2, phone: '15928098851', idCard: '440401200702035604', isCollege: 0, address: '河北省沧州市', degree: 2, graduationDate: '2024-06-23', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 13:06:36' },
  { id: 46, name: '许梓豪', no: '20260504046', gender: 1, phone: '15099809402', idCard: '320301200009124550', isCollege: 1, address: '广东省东莞市', degree: 5, graduationDate: '2020-07-28', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 10:36:42' },
  { id: 47, name: '冯霞', no: '20260504047', gender: 2, phone: '13654599102', idCard: '110106199912179014', isCollege: 1, address: '浙江省温州市', degree: 6, graduationDate: '2020-07-23', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 14:31:38' },
  { id: 48, name: '岑秀英', no: '20260504048', gender: 2, phone: '15803690034', idCard: '320101200307042445', isCollege: 1, address: '浙江省台州市', degree: 4, graduationDate: '2022-12-28', clazzId: 4, violationCount: 2, violationScore: 7, updateTime: '2026-05-01 10:08:24' },
  { id: 49, name: '邬宇轩', no: '20260504049', gender: 1, phone: '13959696641', idCard: '440301200207280529', isCollege: 1, address: '北京市大兴区', degree: 5, graduationDate: '2021-06-23', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 13:05:27' },
  { id: 50, name: '姜明哲', no: '20260504050', gender: 1, phone: '15018835523', idCard: '110104200205242432', isCollege: 1, address: '江苏省南京市', degree: 4, graduationDate: '2021-06-20', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 09:11:49' },
  { id: 51, name: '滕雅文', no: '20260505001', gender: 2, phone: '18617744905', idCard: '510301200111211477', isCollege: 1, address: '湖北省宜昌市', degree: 4, graduationDate: '2021-07-30', clazzId: 5, violationCount: 2, violationScore: 5, updateTime: '2026-05-02 09:41:55' },
  { id: 52, name: '萧泽宇', no: '20260505002', gender: 1, phone: '15278207151', idCard: '510301200112022037', isCollege: 1, address: '广东省珠海市', degree: 4, graduationDate: '2020-12-30', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 16:33:39' },
  { id: 53, name: '袁子轩', no: '20260505003', gender: 1, phone: '15918644925', idCard: '110103200511209254', isCollege: 1, address: '湖北省武汉市', degree: 3, graduationDate: '2022-12-30', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 14:08:38' },
  { id: 54, name: '彭宇轩', no: '20260505004', gender: 1, phone: '18885054235', idCard: '510201200411233322', isCollege: 1, address: '河北省沧州市', degree: 4, graduationDate: '2024-12-26', clazzId: 5, violationCount: 1, violationScore: 5, updateTime: '2026-05-02 16:53:47' },
  { id: 55, name: '宋志明', no: '20260505005', gender: 1, phone: '18606537947', idCard: '320201200107058347', isCollege: 1, address: '江苏省南通市', degree: 4, graduationDate: '2020-06-29', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 11:23:43' },
  { id: 56, name: '滕美玲', no: '20260505006', gender: 2, phone: '18658181412', idCard: '320301200203277826', isCollege: 1, address: '四川省成都市', degree: 4, graduationDate: '2020-12-14', clazzId: 5, violationCount: 1, violationScore: 4, updateTime: '2026-05-02 13:59:01' },
  { id: 57, name: '郑思雨', no: '20260505007', gender: 2, phone: '13620472779', idCard: '110101200706081043', isCollege: 1, address: '重庆市江北区', degree: 3, graduationDate: '2024-07-13', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 16:46:38' },
  { id: 58, name: '韩美玲', no: '20260505008', gender: 2, phone: '15280893246', idCard: '110101200907219539', isCollege: 0, address: '河北省邯郸市', degree: 2, graduationDate: '2026-07-12', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 09:33:23' },
  { id: 59, name: '文思远', no: '20260505009', gender: 1, phone: '15940515319', idCard: '440101200109012058', isCollege: 1, address: '重庆市江北区', degree: 4, graduationDate: '2020-07-11', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 10:53:49' },
  { id: 60, name: '蓝诗涵', no: '20260505010', gender: 2, phone: '13705486874', idCard: '110102200212253450', isCollege: 1, address: '广东省广州市', degree: 5, graduationDate: '2020-06-19', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 13:17:07' },
  { id: 61, name: '雷思雨', no: '20260505011', gender: 2, phone: '15816169284', idCard: '440101199906061154', isCollege: 1, address: '湖北省荆州市', degree: 5, graduationDate: '2020-12-25', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 17:45:27' },
  { id: 62, name: '阮海龙', no: '20260505012', gender: 1, phone: '18858202970', idCard: '110105201010141355', isCollege: 0, address: '河北省沧州市', degree: 1, graduationDate: '2026-12-11', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 17:02:38' },
  { id: 63, name: '梁海龙', no: '20260505013', gender: 1, phone: '15831027868', idCard: '110104200710054473', isCollege: 1, address: '湖北省十堰市', degree: 3, graduationDate: '2026-07-22', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 12:44:58' },
  { id: 64, name: '曹婷晓', no: '20260505014', gender: 2, phone: '15044225831', idCard: '320101200702262370', isCollege: 0, address: '河北省邢台市', degree: 2, graduationDate: '2026-07-21', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 17:23:29' },
  { id: 65, name: '萧天嘉', no: '20260505015', gender: 1, phone: '13977852892', idCard: '110105200107256801', isCollege: 1, address: '江苏省无锡市', degree: 4, graduationDate: '2020-12-12', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 12:10:10' },
  { id: 66, name: '贺清荷', no: '20260505016', gender: 2, phone: '15824981829', idCard: '110105199805282995', isCollege: 1, address: '重庆市万州区', degree: 5, graduationDate: '2020-07-16', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 17:02:52' },
  { id: 67, name: '褚磊', no: '20260505017', gender: 1, phone: '18684473647', idCard: '110103200311070276', isCollege: 1, address: '重庆市渝中区', degree: 4, graduationDate: '2023-07-29', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 11:21:38' },
  { id: 68, name: '鲁嘉懿', no: '20260505018', gender: 1, phone: '13771473210', idCard: '320401199707056963', isCollege: 1, address: '河北省唐山市', degree: 6, graduationDate: '2020-12-27', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 10:52:20' },
  { id: 69, name: '孔娜', no: '20260505019', gender: 2, phone: '13739500479', idCard: '510201200205164801', isCollege: 1, address: '福建省漳州市', degree: 4, graduationDate: '2020-06-22', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 12:46:23' },
  { id: 70, name: '袁静', no: '20260505020', gender: 2, phone: '15049912165', idCard: '440101200406188523', isCollege: 1, address: '福建省漳州市', degree: 4, graduationDate: '2023-06-22', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 14:32:02' },
  { id: 71, name: '周明', no: '20260505021', gender: 1, phone: '15926949588', idCard: '510401199808057947', isCollege: 1, address: '湖北省荆州市', degree: 5, graduationDate: '2020-12-14', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 13:21:43' },
  { id: 72, name: '岑昊天', no: '20260505022', gender: 1, phone: '13897289623', idCard: '110102200210169130', isCollege: 1, address: '辽宁省大连市', degree: 5, graduationDate: '2020-12-28', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 14:09:26' },
  { id: 73, name: '廉致远', no: '20260505023', gender: 1, phone: '18686527858', idCard: '440201200212054973', isCollege: 1, address: '湖北省十堰市', degree: 5, graduationDate: '2021-06-27', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 12:35:19' },
  { id: 74, name: '赖建华', no: '20260505024', gender: 1, phone: '15286652404', idCard: '110103200206165747', isCollege: 1, address: '四川省成都市', degree: 4, graduationDate: '2021-12-18', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 16:17:59' },
  { id: 75, name: '秦玲', no: '20260505025', gender: 2, phone: '13965712082', idCard: '440401200401227734', isCollege: 1, address: '广东省广州市', degree: 4, graduationDate: '2024-06-30', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 08:58:49' },
  { id: 76, name: '狄子豪', no: '20260505026', gender: 1, phone: '15800499154', idCard: '510101200503148872', isCollege: 1, address: '浙江省宁波市', degree: 4, graduationDate: '2023-06-22', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 15:17:12' },
  { id: 77, name: '马浩', no: '20260505027', gender: 1, phone: '13696685161', idCard: '110106200401242753', isCollege: 1, address: '重庆市渝中区', degree: 4, graduationDate: '2023-07-28', clazzId: 5, violationCount: 2, violationScore: 4, updateTime: '2026-05-02 15:48:17' },
  { id: 78, name: '范乐瑶', no: '20260505028', gender: 2, phone: '13668414593', idCard: '320201201012082727', isCollege: 0, address: '浙江省温州市', degree: 1, graduationDate: '2026-12-13', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 17:23:26' },
  { id: 79, name: '邱若溪', no: '20260505029', gender: 2, phone: '15919108839', idCard: '510401200111252258', isCollege: 1, address: '浙江省台州市', degree: 5, graduationDate: '2020-06-26', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 11:45:37' },
  { id: 80, name: '卫雨桐', no: '20260505030', gender: 2, phone: '15806403910', idCard: '440401200909145180', isCollege: 0, address: '福建省漳州市', degree: 2, graduationDate: '2026-12-11', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 09:59:30' },
  { id: 81, name: '潘子涵', no: '20260505031', gender: 1, phone: '15025128682', idCard: '320201200706130047', isCollege: 0, address: '河北省沧州市', degree: 2, graduationDate: '2025-07-22', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 16:27:34' },
  { id: 82, name: '万琳', no: '20260505032', gender: 2, phone: '13731190790', idCard: '320201200504240673', isCollege: 1, address: '辽宁省沈阳市', degree: 3, graduationDate: '2022-06-23', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 08:08:32' },
  { id: 83, name: '魏雅文', no: '20260505033', gender: 2, phone: '15840892687', idCard: '110102200304105685', isCollege: 1, address: '广东省东莞市', degree: 4, graduationDate: '2021-12-26', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 14:09:19' },
  { id: 84, name: '张若溪', no: '20260505034', gender: 2, phone: '15082634351', idCard: '510101200012055183', isCollege: 1, address: '山东省潍坊市', degree: 5, graduationDate: '2020-06-27', clazzId: 5, violationCount: 2, violationScore: 10, updateTime: '2026-05-02 17:02:55' },
  { id: 85, name: '孔昊天', no: '20260505035', gender: 1, phone: '13973936385', idCard: '320401200204286785', isCollege: 1, address: '广东省深圳市', degree: 4, graduationDate: '2021-07-10', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 13:32:56' },
  { id: 86, name: '滕玲', no: '20260505036', gender: 2, phone: '13604899642', idCard: '320101200304125369', isCollege: 1, address: '辽宁省大连市', degree: 4, graduationDate: '2022-07-11', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 15:35:41' },
  { id: 87, name: '戚欣怡', no: '20260505037', gender: 2, phone: '15072808010', idCard: '110101200208066231', isCollege: 1, address: '江苏省南通市', degree: 4, graduationDate: '2022-07-15', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 08:13:32' },
  { id: 88, name: '柳丽', no: '20260505038', gender: 2, phone: '18800848408', idCard: '440401200108222118', isCollege: 1, address: '福建省莆田市', degree: 4, graduationDate: '2020-06-10', clazzId: 5, violationCount: 1, violationScore: 5, updateTime: '2026-05-02 16:16:52' },
  { id: 89, name: '邹思春', no: '20260505039', gender: 2, phone: '18866870021', idCard: '510201200405226591', isCollege: 1, address: '北京市朝阳区', degree: 4, graduationDate: '2022-12-30', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 08:14:13' },
  { id: 90, name: '邹静', no: '20260505040', gender: 2, phone: '13792614293', idCard: '440301200309198562', isCollege: 1, address: '湖北省武汉市', degree: 4, graduationDate: '2023-06-15', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 09:32:47' },
  { id: 91, name: '郑玲', no: '20260505041', gender: 2, phone: '15877358662', idCard: '440301200010251943', isCollege: 1, address: '湖北省武汉市', degree: 5, graduationDate: '2020-12-22', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 09:17:09' },
  { id: 92, name: '贾晓彤', no: '20260505042', gender: 2, phone: '13921267888', idCard: '440401200502031015', isCollege: 1, address: '湖北省黄石市', degree: 3, graduationDate: '2022-07-24', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 17:38:50' },
  { id: 93, name: '程文婷', no: '20260505043', gender: 2, phone: '15844721264', idCard: '440401200104194715', isCollege: 1, address: '江苏省苏州市', degree: 4, graduationDate: '2021-06-22', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 11:46:40' },
  { id: 94, name: '孟紫涵', no: '20260505044', gender: 2, phone: '15969245937', idCard: '440101200801132654', isCollege: 0, address: '湖北省襄阳市', degree: 2, graduationDate: '2026-12-22', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 15:36:50' },
  { id: 95, name: '韦浩然', no: '20260505045', gender: 1, phone: '15007374167', idCard: '110105200302194342', isCollege: 1, address: '江苏省南通市', degree: 4, graduationDate: '2021-12-27', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 14:04:28' },
  { id: 96, name: '余思雨', no: '20260505046', gender: 2, phone: '13935290965', idCard: '440401199909021014', isCollege: 1, address: '辽宁省沈阳市', degree: 5, graduationDate: '2020-12-27', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 16:35:37' },
  { id: 97, name: '倪子轩', no: '20260505047', gender: 1, phone: '15861125457', idCard: '320101200112178757', isCollege: 1, address: '浙江省杭州市', degree: 4, graduationDate: '2020-07-10', clazzId: 5, violationCount: 3, violationScore: 12, updateTime: '2026-05-02 15:20:04' },
  { id: 98, name: '吴丽婉', no: '20260505048', gender: 2, phone: '15067362266', idCard: '110101200912089379', isCollege: 0, address: '江苏省无锡市', degree: 2, graduationDate: '2026-06-27', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 08:45:13' },
  { id: 99, name: '苏嘉懿', no: '20260505049', gender: 1, phone: '15878596969', idCard: '110104201009065579', isCollege: 0, address: '浙江省杭州市', degree: 2, graduationDate: '2026-07-16', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 12:58:39' },
  { id: 100, name: '梁明', no: '20260505050', gender: 1, phone: '15229662782', idCard: '510401200703122742', isCollege: 1, address: '山东省潍坊市', degree: 3, graduationDate: '2026-06-26', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2026-05-02 15:39:03' },
  { id: 101, name: '毕明', no: '20260506001', gender: 1, phone: '18672190340', idCard: '320301200309213842', isCollege: 1, address: '山东省淄博市', degree: 3, graduationDate: '2021-07-25', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 17:47:49' },
  { id: 102, name: '皮萍秀', no: '20260506002', gender: 2, phone: '18813407451', idCard: '510101200309271339', isCollege: 1, address: '福建省厦门市', degree: 4, graduationDate: '2021-12-24', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 17:40:27' },
  { id: 103, name: '萧明', no: '20260506003', gender: 1, phone: '15944948126', idCard: '110102200210124223', isCollege: 1, address: '福建省厦门市', degree: 5, graduationDate: '2021-07-29', clazzId: 6, violationCount: 2, violationScore: 4, updateTime: '2026-05-01 14:31:09' },
  { id: 104, name: '邵文静', no: '20260506004', gender: 2, phone: '15990175186', idCard: '320101201007176374', isCollege: 0, address: '浙江省嘉兴市', degree: 2, graduationDate: '2026-07-21', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 12:21:35' },
  { id: 105, name: '康晓刚', no: '20260506005', gender: 1, phone: '18670632424', idCard: '110103200201045415', isCollege: 1, address: '河北省保定市', degree: 5, graduationDate: '2021-07-10', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 10:03:25' },
  { id: 106, name: '郭如烟', no: '20260506006', gender: 2, phone: '15238700516', idCard: '110105200512047136', isCollege: 1, address: '河北省保定市', degree: 4, graduationDate: '2023-06-25', clazzId: 6, violationCount: 1, violationScore: 1, updateTime: '2026-05-01 13:23:56' },
  { id: 107, name: '秦婷婷', no: '20260506007', gender: 2, phone: '15227532697', idCard: '320101200411221121', isCollege: 1, address: '辽宁省沈阳市', degree: 4, graduationDate: '2022-06-26', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 14:22:27' },
  { id: 108, name: '樊红', no: '20260506008', gender: 2, phone: '13843898364', idCard: '110102200409203761', isCollege: 1, address: '四川省泸州市', degree: 4, graduationDate: '2024-12-29', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 17:04:33' },
  { id: 109, name: '袁子子', no: '20260506009', gender: 1, phone: '15830068486', idCard: '440401200608256188', isCollege: 1, address: '河北省石家庄市', degree: 3, graduationDate: '2023-06-28', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 12:05:19' },
  { id: 110, name: '安超', no: '20260506010', gender: 1, phone: '18830316179', idCard: '110102200807194210', isCollege: 0, address: '河北省唐山市', degree: 2, graduationDate: '2026-12-30', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 08:10:31' },
  { id: 111, name: '常梓萱', no: '20260506011', gender: 2, phone: '18848149177', idCard: '510301200406055079', isCollege: 1, address: '北京市昌平区', degree: 4, graduationDate: '2024-07-13', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 10:16:49' },
  { id: 112, name: '栾子豪', no: '20260506012', gender: 1, phone: '18822086353', idCard: '440401200601025419', isCollege: 0, address: '浙江省温州市', degree: 2, graduationDate: '2023-06-11', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 16:43:57' },
  { id: 113, name: '施波', no: '20260506013', gender: 1, phone: '18605349493', idCard: '510101199602155973', isCollege: 1, address: '河北省邢台市', degree: 6, graduationDate: '2020-07-20', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 16:48:50' },
  { id: 114, name: '许伟', no: '20260506014', gender: 1, phone: '15813836702', idCard: '320301200806211038', isCollege: 0, address: '北京市顺义区', degree: 1, graduationDate: '2026-06-20', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 13:29:47' },
  { id: 115, name: '余杰', no: '20260506015', gender: 1, phone: '13744565574', idCard: '320201200202191329', isCollege: 1, address: '重庆市渝中区', degree: 4, graduationDate: '2022-06-23', clazzId: 6, violationCount: 1, violationScore: 2, updateTime: '2026-05-01 15:29:20' },
  { id: 116, name: '杨若溪', no: '20260506016', gender: 2, phone: '15890352135', idCard: '440301200205158044', isCollege: 1, address: '江苏省南通市', degree: 4, graduationDate: '2021-06-12', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 10:01:25' },
  { id: 117, name: '齐梦瑶', no: '20260506017', gender: 2, phone: '15919941013', idCard: '510101200402012151', isCollege: 1, address: '广东省东莞市', degree: 4, graduationDate: '2022-06-14', clazzId: 6, violationCount: 2, violationScore: 1, updateTime: '2026-05-01 10:59:36' },
  { id: 118, name: '万思雨', no: '20260506018', gender: 2, phone: '13609993476', idCard: '510401200403127014', isCollege: 1, address: '四川省宜宾市', degree: 3, graduationDate: '2021-06-18', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 14:12:41' },
  { id: 119, name: '邵博文', no: '20260506019', gender: 1, phone: '18842059304', idCard: '110102199708187859', isCollege: 1, address: '福建省泉州市', degree: 6, graduationDate: '2020-07-28', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 10:06:15' },
  { id: 120, name: '邹博文', no: '20260506020', gender: 1, phone: '15255905992', idCard: '320101200204197842', isCollege: 1, address: '江苏省苏州市', degree: 5, graduationDate: '2020-07-15', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 09:03:14' },
  { id: 121, name: '孙思远', no: '20260506021', gender: 1, phone: '13829218515', idCard: '440301200304269154', isCollege: 1, address: '湖北省武汉市', degree: 3, graduationDate: '2020-07-15', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 10:46:27' },
  { id: 122, name: '狄晓燕', no: '20260506022', gender: 2, phone: '15822096902', idCard: '440101199506089391', isCollege: 1, address: '山东省烟台市', degree: 6, graduationDate: '2020-12-15', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 10:21:47' },
  { id: 123, name: '陶文博', no: '20260506023', gender: 1, phone: '15833154100', idCard: '440301201012227626', isCollege: 0, address: '浙江省杭州市', degree: 2, graduationDate: '2026-12-20', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 14:22:34' },
  { id: 124, name: '蒋诗涵', no: '20260506024', gender: 2, phone: '15811526218', idCard: '110103200403155997', isCollege: 1, address: '北京市昌平区', degree: 4, graduationDate: '2022-06-19', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 14:41:10' },
  { id: 125, name: '何颖慧', no: '20260506025', gender: 2, phone: '13906987205', idCard: '110101200112246149', isCollege: 1, address: '四川省绵阳市', degree: 4, graduationDate: '2021-07-19', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 09:01:13' },
  { id: 126, name: '汪建国', no: '20260506026', gender: 1, phone: '13986256527', idCard: '110102200505264774', isCollege: 1, address: '重庆市江北区', degree: 4, graduationDate: '2024-07-25', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 12:36:03' },
  { id: 127, name: '邱天磊', no: '20260506027', gender: 1, phone: '15068793741', idCard: '440301200809140898', isCollege: 0, address: '北京市顺义区', degree: 2, graduationDate: '2026-06-27', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 17:09:07' },
  { id: 128, name: '施娜', no: '20260506028', gender: 2, phone: '13694511686', idCard: '510401200101145487', isCollege: 1, address: '广东省惠州市', degree: 5, graduationDate: '2020-12-23', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 08:50:44' },
  { id: 129, name: '韩雅乐', no: '20260506029', gender: 2, phone: '15867997024', idCard: '440301200502192996', isCollege: 1, address: '湖北省襄阳市', degree: 4, graduationDate: '2023-07-27', clazzId: 6, violationCount: 2, violationScore: 4, updateTime: '2026-05-01 08:47:30' },
  { id: 130, name: '栾雪雪', no: '20260506030', gender: 2, phone: '18654691373', idCard: '440401200412227850', isCollege: 1, address: '四川省泸州市', degree: 3, graduationDate: '2021-06-14', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 10:04:19' },
  { id: 131, name: '秦梓萱', no: '20260506031', gender: 2, phone: '15934578610', idCard: '320201201004275797', isCollege: 0, address: '浙江省杭州市', degree: 1, graduationDate: '2026-06-11', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 15:37:35' },
  { id: 132, name: '方娜', no: '20260506032', gender: 2, phone: '13733468007', idCard: '110105200705012903', isCollege: 1, address: '辽宁省大连市', degree: 3, graduationDate: '2025-06-15', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 12:45:45' },
  { id: 133, name: '栾婷婷', no: '20260507001', gender: 2, phone: '13908589944', idCard: '110104200408107154', isCollege: 1, address: '山东省临沂市', degree: 4, graduationDate: '2024-12-29', clazzId: 7, violationCount: 0, violationScore: 0, updateTime: '2026-05-06 12:16:41' },
  { id: 134, name: '孔霞', no: '20260507002', gender: 2, phone: '15846660993', idCard: '440101200710133875', isCollege: 1, address: '北京市大兴区', degree: 3, graduationDate: '2026-07-14', clazzId: 7, violationCount: 0, violationScore: 0, updateTime: '2026-05-06 10:53:42' },
  { id: 135, name: '葛杰', no: '20260507003', gender: 1, phone: '13746554947', idCard: '110104200103227099', isCollege: 1, address: '广东省珠海市', degree: 4, graduationDate: '2020-12-12', clazzId: 7, violationCount: 0, violationScore: 0, updateTime: '2026-05-06 09:30:56' },
  { id: 136, name: '邬涛', no: '20260507004', gender: 1, phone: '15272521752', idCard: '440101200507020074', isCollege: 1, address: '湖北省襄阳市', degree: 3, graduationDate: '2022-06-16', clazzId: 7, violationCount: 0, violationScore: 0, updateTime: '2026-05-06 10:36:48' },
  { id: 137, name: '毕明圣', no: '20260507005', gender: 1, phone: '15905830033', idCard: '440201200208134216', isCollege: 1, address: '广东省惠州市', degree: 4, graduationDate: '2020-06-27', clazzId: 7, violationCount: 0, violationScore: 0, updateTime: '2026-05-06 12:10:04' },
  { id: 138, name: '范建国', no: '20260507006', gender: 1, phone: '13726033230', idCard: '510301200106142150', isCollege: 1, address: '浙江省温州市', degree: 4, graduationDate: '2021-06-20', clazzId: 7, violationCount: 0, violationScore: 0, updateTime: '2026-05-06 12:49:34' },
  { id: 139, name: '孟洋', no: '20260507007', gender: 1, phone: '15047230461', idCard: '510301200501234992', isCollege: 1, address: '山东省济南市', degree: 4, graduationDate: '2023-07-24', clazzId: 7, violationCount: 0, violationScore: 0, updateTime: '2026-05-06 09:32:46' },
  { id: 140, name: '潘涛', no: '20260507008', gender: 1, phone: '18842087375', idCard: '320201200104250011', isCollege: 1, address: '湖北省十堰市', degree: 4, graduationDate: '2020-12-16', clazzId: 7, violationCount: 0, violationScore: 0, updateTime: '2026-05-06 15:09:05' },
  { id: 141, name: '郭健俊', no: '20260507009', gender: 1, phone: '15956110022', idCard: '440101200505155794', isCollege: 1, address: '北京市通州区', degree: 3, graduationDate: '2022-06-15', clazzId: 7, violationCount: 0, violationScore: 0, updateTime: '2026-05-06 09:23:52' },
  { id: 142, name: '张萍', no: '20260507010', gender: 2, phone: '13602169797', idCard: '110106199707239659', isCollege: 1, address: '江苏省南京市', degree: 6, graduationDate: '2020-07-30', clazzId: 7, violationCount: 3, violationScore: 15, updateTime: '2026-05-06 10:30:58' },
  { id: 143, name: '韩文静', no: '20260507011', gender: 2, phone: '15988916375', idCard: '440301200801232890', isCollege: 0, address: '辽宁省大连市', degree: 2, graduationDate: '2026-12-28', clazzId: 7, violationCount: 1, violationScore: 5, updateTime: '2026-05-06 15:54:31' },
  { id: 144, name: '陈晓刚', no: '20260507012', gender: 1, phone: '13717797177', idCard: '440101200501171701', isCollege: 1, address: '山东省潍坊市', degree: 3, graduationDate: '2022-12-30', clazzId: 7, violationCount: 0, violationScore: 0, updateTime: '2026-05-06 08:35:35' },
  { id: 145, name: '万军', no: '20260507013', gender: 1, phone: '13837589975', idCard: '510101199709181130', isCollege: 1, address: '湖北省黄石市', degree: 6, graduationDate: '2020-12-24', clazzId: 7, violationCount: 0, violationScore: 0, updateTime: '2026-05-06 12:35:33' },
  { id: 146, name: '蓝娜欣', no: '20260507014', gender: 2, phone: '13773516091', idCard: '510101200702097982', isCollege: 0, address: '河北省邯郸市', degree: 2, graduationDate: '2026-06-16', clazzId: 7, violationCount: 0, violationScore: 0, updateTime: '2026-05-06 08:33:47' },
  { id: 147, name: '皮明哲', no: '20260507015', gender: 1, phone: '15295866934', idCard: '440301200103235472', isCollege: 1, address: '河北省邯郸市', degree: 4, graduationDate: '2021-06-14', clazzId: 7, violationCount: 3, violationScore: 12, updateTime: '2026-05-06 16:19:53' },
  { id: 148, name: '贾梦瑶', no: '20260507016', gender: 2, phone: '15085158799', idCard: '440401200312108460', isCollege: 1, address: '重庆市渝中区', degree: 3, graduationDate: '2022-07-14', clazzId: 7, violationCount: 0, violationScore: 0, updateTime: '2026-05-06 08:24:09' },
  { id: 149, name: '董洋', no: '20260507017', gender: 1, phone: '15005719838', idCard: '440301200405223840', isCollege: 1, address: '四川省绵阳市', degree: 4, graduationDate: '2023-06-11', clazzId: 7, violationCount: 0, violationScore: 0, updateTime: '2026-05-06 14:26:50' },
  { id: 150, name: '皮丽慧', no: '20260507018', gender: 2, phone: '15093347212', idCard: '110106200204218160', isCollege: 1, address: '湖北省荆州市', degree: 4, graduationDate: '2022-12-30', clazzId: 7, violationCount: 0, violationScore: 0, updateTime: '2026-05-06 16:16:08' },
  { id: 151, name: '余大嘉', no: '20260507019', gender: 1, phone: '18698515832', idCard: '510301200203111826', isCollege: 1, address: '辽宁省鞍山市', degree: 5, graduationDate: '2021-06-30', clazzId: 7, violationCount: 0, violationScore: 0, updateTime: '2026-05-06 14:05:22' },
  { id: 152, name: '侯超', no: '20260507020', gender: 1, phone: '13815739930', idCard: '440101200504256164', isCollege: 1, address: '福建省龙岩市', degree: 3, graduationDate: '2024-12-25', clazzId: 7, violationCount: 0, violationScore: 0, updateTime: '2026-05-06 12:01:58' },
  { id: 153, name: '安雨桐', no: '20260507021', gender: 2, phone: '13813361386', idCard: '110103201006172075', isCollege: 0, address: '福建省莆田市', degree: 1, graduationDate: '2026-06-15', clazzId: 7, violationCount: 1, violationScore: 1, updateTime: '2026-05-06 10:50:16' },
  { id: 154, name: '伍波', no: '20260507022', gender: 1, phone: '13980919015', idCard: '510301200211131449', isCollege: 1, address: '山东省淄博市', degree: 4, graduationDate: '2021-07-10', clazzId: 7, violationCount: 2, violationScore: 7, updateTime: '2026-05-06 14:52:42' },
  { id: 155, name: '殷浩', no: '20260507023', gender: 1, phone: '15908821009', idCard: '440301200709108814', isCollege: 0, address: '重庆市万州区', degree: 2, graduationDate: '2026-06-19', clazzId: 7, violationCount: 0, violationScore: 0, updateTime: '2026-05-06 13:13:26' },
  { id: 156, name: '何鹏', no: '20260507024', gender: 1, phone: '15014141397', idCard: '440101200102065231', isCollege: 1, address: '福建省漳州市', degree: 5, graduationDate: '2020-12-11', clazzId: 7, violationCount: 0, violationScore: 0, updateTime: '2026-05-06 09:57:12' },
  { id: 157, name: '毕晓琳', no: '20260507025', gender: 2, phone: '13853364525', idCard: '510201200103197754', isCollege: 1, address: '山东省青岛市', degree: 4, graduationDate: '2021-07-20', clazzId: 7, violationCount: 0, violationScore: 0, updateTime: '2026-05-06 09:11:41' },
  { id: 158, name: '卢志远', no: '20260507026', gender: 1, phone: '15009969308', idCard: '320301200604098872', isCollege: 0, address: '河北省石家庄市', degree: 2, graduationDate: '2025-12-12', clazzId: 7, violationCount: 0, violationScore: 0, updateTime: '2026-05-06 11:57:49' },
  { id: 159, name: '秦春梅', no: '20260507027', gender: 2, phone: '15027229927', idCard: '440201200809010373', isCollege: 0, address: '重庆市渝中区', degree: 2, graduationDate: '2026-06-29', clazzId: 7, violationCount: 2, violationScore: 4, updateTime: '2026-05-06 08:42:13' },
  { id: 160, name: '史诗涵', no: '20260508001', gender: 2, phone: '15898926659', idCard: '110103200211118463', isCollege: 1, address: '重庆市江北区', degree: 5, graduationDate: '2020-12-26', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 13:52:55' },
  { id: 161, name: '毕诗涵', no: '20260508002', gender: 2, phone: '13722259136', idCard: '440101201008061777', isCollege: 0, address: '重庆市江北区', degree: 1, graduationDate: '2026-06-26', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 10:41:53' },
  { id: 162, name: '孙雅乐', no: '20260508003', gender: 2, phone: '15069904137', idCard: '510201200601197236', isCollege: 0, address: '四川省绵阳市', degree: 2, graduationDate: '2023-06-15', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 17:52:49' },
  { id: 163, name: '姚梓豪', no: '20260508004', gender: 1, phone: '13610388629', idCard: '110104200808202799', isCollege: 0, address: '山东省潍坊市', degree: 2, graduationDate: '2026-06-17', clazzId: 8, violationCount: 3, violationScore: 9, updateTime: '2026-05-01 09:05:30' },
  { id: 164, name: '叶泽宇', no: '20260508005', gender: 1, phone: '18665991624', idCard: '510201200909143149', isCollege: 0, address: '山东省青岛市', degree: 1, graduationDate: '2026-06-26', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 14:16:12' },
  { id: 165, name: '闵文昊', no: '20260508006', gender: 1, phone: '15912694486', idCard: '440201200509019463', isCollege: 1, address: '湖北省襄阳市', degree: 4, graduationDate: '2024-12-16', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 16:30:11' },
  { id: 166, name: '齐梦瑶', no: '20260508007', gender: 2, phone: '13772138658', idCard: '110102199506252601', isCollege: 1, address: '重庆市渝中区', degree: 6, graduationDate: '2020-07-14', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 15:59:38' },
  { id: 167, name: '卫婷', no: '20260508008', gender: 2, phone: '15890277038', idCard: '320401200301243098', isCollege: 1, address: '重庆市万州区', degree: 3, graduationDate: '2021-07-29', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 11:39:10' },
  { id: 168, name: '袁刚', no: '20260508009', gender: 1, phone: '13780118489', idCard: '440201199905255439', isCollege: 1, address: '山东省临沂市', degree: 6, graduationDate: '2020-07-22', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 15:59:25' },
  { id: 169, name: '谢鹏', no: '20260508010', gender: 1, phone: '15247697357', idCard: '510101201009109071', isCollege: 0, address: '四川省南充市', degree: 2, graduationDate: '2026-06-26', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 14:40:50' },
  { id: 170, name: '梁天磊', no: '20260508011', gender: 1, phone: '13965182755', idCard: '320101200509189423', isCollege: 1, address: '广东省珠海市', degree: 3, graduationDate: '2022-12-18', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 11:15:47' },
  { id: 171, name: '陆健', no: '20260508012', gender: 1, phone: '18690807595', idCard: '510201200610129472', isCollege: 1, address: '河北省沧州市', degree: 3, graduationDate: '2023-06-13', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 16:17:25' },
  { id: 172, name: '邱思明', no: '20260508013', gender: 1, phone: '15075003691', idCard: '440101200101175942', isCollege: 1, address: '浙江省杭州市', degree: 4, graduationDate: '2020-07-15', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 11:17:30' },
  { id: 173, name: '袁娟', no: '20260508014', gender: 2, phone: '13693143866', idCard: '320101200506282270', isCollege: 1, address: '江苏省徐州市', degree: 3, graduationDate: '2023-07-24', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 15:08:57' },
  { id: 174, name: '田欣怡', no: '20260508015', gender: 2, phone: '15871754558', idCard: '510401200101134506', isCollege: 1, address: '北京市石景山区', degree: 4, graduationDate: '2020-12-15', clazzId: 8, violationCount: 3, violationScore: 10, updateTime: '2026-05-01 11:36:36' },
  { id: 175, name: '蔡建国', no: '20260508016', gender: 1, phone: '13625699611', idCard: '110106200212155355', isCollege: 1, address: '四川省宜宾市', degree: 4, graduationDate: '2020-07-29', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 12:38:41' },
  { id: 176, name: '邹晓琳', no: '20260508017', gender: 2, phone: '13741326111', idCard: '510201199809158006', isCollege: 1, address: '北京市丰台区', degree: 5, graduationDate: '2020-06-15', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 09:06:16' },
  { id: 177, name: '褚俊杰', no: '20260508018', gender: 1, phone: '15020055778', idCard: '320301200604248728', isCollege: 1, address: '江苏省苏州市', degree: 3, graduationDate: '2024-07-30', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 17:29:40' },
  { id: 178, name: '于晓彤', no: '20260508019', gender: 2, phone: '18842400825', idCard: '320401200508187807', isCollege: 1, address: '四川省德阳市', degree: 3, graduationDate: '2022-06-24', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 15:19:00' },
  { id: 179, name: '胡美玲', no: '20260508020', gender: 2, phone: '13666341638', idCard: '320301200106074846', isCollege: 1, address: '山东省青岛市', degree: 4, graduationDate: '2020-12-23', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 09:11:08' },
  { id: 180, name: '韩晓彤', no: '20260508021', gender: 2, phone: '13614427031', idCard: '110105200108070735', isCollege: 1, address: '北京市海淀区', degree: 4, graduationDate: '2020-06-14', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 15:23:29' },
  { id: 181, name: '马军', no: '20260508022', gender: 1, phone: '13746013673', idCard: '110102199905253718', isCollege: 1, address: '浙江省宁波市', degree: 6, graduationDate: '2020-06-27', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 11:30:24' },
  { id: 182, name: '贺晓燕', no: '20260508023', gender: 2, phone: '15903136502', idCard: '320301200109049163', isCollege: 1, address: '四川省绵阳市', degree: 4, graduationDate: '2020-07-30', clazzId: 8, violationCount: 1, violationScore: 5, updateTime: '2026-05-01 15:44:38' },
  { id: 183, name: '柳军', no: '20260508024', gender: 1, phone: '13681273585', idCard: '510101200106253065', isCollege: 1, address: '湖北省十堰市', degree: 4, graduationDate: '2021-06-11', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 12:57:02' },
  { id: 184, name: '闵晓琳', no: '20260508025', gender: 2, phone: '18649821827', idCard: '320401200204194857', isCollege: 1, address: '湖北省十堰市', degree: 4, graduationDate: '2020-12-21', clazzId: 8, violationCount: 3, violationScore: 9, updateTime: '2026-05-01 14:46:11' },
  { id: 185, name: '姚子轩', no: '20260508026', gender: 1, phone: '15029456511', idCard: '510301200711181022', isCollege: 1, address: '重庆市江北区', degree: 3, graduationDate: '2025-06-26', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 11:06:31' },
  { id: 186, name: '蒋磊', no: '20260508027', gender: 1, phone: '13791037170', idCard: '440201199909208650', isCollege: 1, address: '北京市昌平区', degree: 5, graduationDate: '2020-12-18', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 12:33:02' },
  { id: 187, name: '柯超思', no: '20260508028', gender: 1, phone: '15228861957', idCard: '440401200909131228', isCollege: 0, address: '重庆市渝中区', degree: 2, graduationDate: '2026-06-26', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 13:42:10' },
  { id: 188, name: '贺晓萌', no: '20260508029', gender: 2, phone: '15283684577', idCard: '440301200306140049', isCollege: 1, address: '辽宁省大连市', degree: 4, graduationDate: '2023-07-20', clazzId: 8, violationCount: 1, violationScore: 3, updateTime: '2026-05-01 08:19:14' },
  { id: 189, name: '崔天志', no: '20260508030', gender: 1, phone: '15922459334', idCard: '320401199809191969', isCollege: 1, address: '北京市大兴区', degree: 5, graduationDate: '2020-06-13', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 09:46:20' },
  { id: 190, name: '施欣怡', no: '20260508031', gender: 2, phone: '13905566139', idCard: '110101200102206048', isCollege: 1, address: '辽宁省抚顺市', degree: 4, graduationDate: '2021-07-11', clazzId: 8, violationCount: 3, violationScore: 10, updateTime: '2026-05-01 10:20:32' },
  { id: 191, name: '许洋', no: '20260508032', gender: 1, phone: '18822517908', idCard: '440301199610194168', isCollege: 1, address: '山东省烟台市', degree: 6, graduationDate: '2020-06-17', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 10:48:08' },
  { id: 192, name: '齐慧', no: '20260508033', gender: 2, phone: '15865911665', idCard: '440201200409203559', isCollege: 1, address: '广东省广州市', degree: 4, graduationDate: '2024-12-17', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 12:10:22' },
  { id: 193, name: '姚霞', no: '20260508034', gender: 2, phone: '13839240514', idCard: '510101200104227053', isCollege: 1, address: '河北省沧州市', degree: 5, graduationDate: '2020-06-12', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 11:13:34' },
  { id: 194, name: '皮诗涵', no: '20260508035', gender: 2, phone: '13843940701', idCard: '440301199907194510', isCollege: 1, address: '四川省绵阳市', degree: 6, graduationDate: '2020-12-11', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 14:14:24' },
  { id: 195, name: '叶志强', no: '20260508036', gender: 1, phone: '13784576205', idCard: '440201200503075438', isCollege: 1, address: '北京市海淀区', degree: 4, graduationDate: '2025-07-27', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 08:40:16' },
  { id: 196, name: '侯敏', no: '20260508037', gender: 2, phone: '18889363926', idCard: '320401200103119578', isCollege: 1, address: '河北省沧州市', degree: 5, graduationDate: '2020-12-14', clazzId: 8, violationCount: 3, violationScore: 3, updateTime: '2026-05-01 17:34:43' },
  { id: 197, name: '程明', no: '20260508038', gender: 1, phone: '13988125205', idCard: '440401200103146474', isCollege: 1, address: '江苏省无锡市', degree: 4, graduationDate: '2020-12-28', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 11:06:08' },
  { id: 198, name: '李瑞霖', no: '20260508039', gender: 1, phone: '18628975267', idCard: '510201200104202233', isCollege: 1, address: '湖北省武汉市', degree: 4, graduationDate: '2020-06-10', clazzId: 8, violationCount: 1, violationScore: 3, updateTime: '2026-05-01 14:14:47' },
  { id: 199, name: '邱海瑞', no: '20260508040', gender: 1, phone: '15969998808', idCard: '110104200308087703', isCollege: 1, address: '辽宁省抚顺市', degree: 4, graduationDate: '2022-07-11', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 14:47:02' },
  { id: 200, name: '常晓彤', no: '20260508041', gender: 2, phone: '15208277181', idCard: '110106200707109826', isCollege: 0, address: '山东省烟台市', degree: 2, graduationDate: '2025-07-15', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 15:01:11' },
  { id: 201, name: '顾清荷', no: '20260508042', gender: 2, phone: '13975186892', idCard: '440301200205118602', isCollege: 1, address: '河北省石家庄市', degree: 5, graduationDate: '2021-12-15', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 17:55:42' },
  { id: 202, name: '何辉', no: '20260508043', gender: 1, phone: '13923094077', idCard: '510201200205108097', isCollege: 1, address: '重庆市渝中区', degree: 4, graduationDate: '2022-07-19', clazzId: 8, violationCount: 0, violationScore: 0, updateTime: '2026-05-01 17:42:30' },
  { id: 203, name: '贺雪', no: '20260410001', gender: 2, phone: '13605020994', idCard: '440101200805201016', isCollege: 0, address: '北京市丰台区', degree: 1, graduationDate: '2026-12-16', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 10:43:18' },
  { id: 204, name: '汤文昊', no: '20260410002', gender: 1, phone: '13947214586', idCard: '510301200205113390', isCollege: 1, address: '山东省临沂市', degree: 5, graduationDate: '2020-07-12', clazzId: 10, violationCount: 3, violationScore: 11, updateTime: '2026-04-23 16:05:30' },
  { id: 205, name: '薛语嫣', no: '20260410003', gender: 2, phone: '18672934301', idCard: '110101200310127139', isCollege: 1, address: '浙江省台州市', degree: 3, graduationDate: '2020-12-28', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 14:02:21' },
  { id: 206, name: '齐晓彤', no: '20260410004', gender: 2, phone: '15901556990', idCard: '110106200305263557', isCollege: 1, address: '福建省莆田市', degree: 4, graduationDate: '2021-07-19', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 08:41:08' },
  { id: 207, name: '许晓彤', no: '20260410005', gender: 2, phone: '15258803955', idCard: '110103200008262405', isCollege: 1, address: '福建省泉州市', degree: 5, graduationDate: '2020-12-11', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 16:53:10' },
  { id: 208, name: '张雪清', no: '20260410006', gender: 2, phone: '15838421503', idCard: '110103200205147807', isCollege: 1, address: '湖北省襄阳市', degree: 5, graduationDate: '2020-07-17', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 10:12:21' },
  { id: 209, name: '林梓萱', no: '20260410007', gender: 2, phone: '15010409157', idCard: '110102200709221840', isCollege: 1, address: '浙江省嘉兴市', degree: 3, graduationDate: '2024-06-11', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 12:40:57' },
  { id: 210, name: '韦飞', no: '20260410008', gender: 1, phone: '13909881385', idCard: '510401200508225424', isCollege: 1, address: '江苏省无锡市', degree: 3, graduationDate: '2022-07-14', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 10:04:19' },
  { id: 211, name: '傅敏诗', no: '20260410009', gender: 2, phone: '15297954538', idCard: '110103200202137921', isCollege: 1, address: '山东省青岛市', degree: 5, graduationDate: '2020-06-23', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 15:06:29' },
  { id: 212, name: '杜婉婷', no: '20260410010', gender: 2, phone: '15957701715', idCard: '510201200404057245', isCollege: 1, address: '山东省青岛市', degree: 4, graduationDate: '2024-07-21', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 10:32:06' },
  { id: 213, name: '霍清荷', no: '20260410011', gender: 2, phone: '15238276153', idCard: '440401200705186958', isCollege: 1, address: '山东省青岛市', degree: 3, graduationDate: '2025-07-28', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 10:42:42' },
  { id: 214, name: '钟嘉懿', no: '20260410012', gender: 1, phone: '15861919657', idCard: '110102200110151329', isCollege: 1, address: '浙江省宁波市', degree: 4, graduationDate: '2020-12-13', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 08:48:09' },
  { id: 215, name: '倪博文', no: '20260410013', gender: 1, phone: '18851909862', idCard: '320401200204070580', isCollege: 1, address: '辽宁省鞍山市', degree: 4, graduationDate: '2022-07-19', clazzId: 10, violationCount: 3, violationScore: 14, updateTime: '2026-04-23 13:07:55' },
  { id: 216, name: '程敏', no: '20260410014', gender: 2, phone: '15032723865', idCard: '440401200211112422', isCollege: 1, address: '山东省潍坊市', degree: 4, graduationDate: '2022-07-22', clazzId: 10, violationCount: 3, violationScore: 1, updateTime: '2026-04-23 10:46:56' },
  { id: 217, name: '宋佳怡', no: '20260410015', gender: 2, phone: '13678687653', idCard: '110106200911266909', isCollege: 0, address: '山东省临沂市', degree: 2, graduationDate: '2026-07-29', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 11:45:32' },
  { id: 218, name: '廉若溪', no: '20260410016', gender: 2, phone: '13928478189', idCard: '110103201010163718', isCollege: 0, address: '辽宁省抚顺市', degree: 1, graduationDate: '2026-07-13', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 12:39:03' },
  { id: 219, name: '时芳', no: '20260410017', gender: 2, phone: '13609494079', idCard: '110106200210249049', isCollege: 1, address: '四川省德阳市', degree: 4, graduationDate: '2021-07-21', clazzId: 10, violationCount: 2, violationScore: 2, updateTime: '2026-04-23 10:32:04' },
  { id: 220, name: '戚红', no: '20260410018', gender: 2, phone: '18652437280', idCard: '440101200501241292', isCollege: 1, address: '辽宁省大连市', degree: 3, graduationDate: '2022-12-15', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 14:49:24' },
  { id: 221, name: '宋海龙', no: '20260410019', gender: 1, phone: '13827674783', idCard: '440301200612276742', isCollege: 0, address: '四川省成都市', degree: 2, graduationDate: '2024-06-30', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 14:00:18' },
  { id: 222, name: '鲍妙音', no: '20260410020', gender: 2, phone: '15944149673', idCard: '320101200502188525', isCollege: 1, address: '辽宁省鞍山市', degree: 4, graduationDate: '2025-07-23', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 08:53:04' },
  { id: 223, name: '廉杰', no: '20260410021', gender: 1, phone: '15210939111', idCard: '110105200304246921', isCollege: 1, address: '北京市海淀区', degree: 4, graduationDate: '2022-07-16', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 12:18:29' },
  { id: 224, name: '汪大伟', no: '20260410022', gender: 1, phone: '13866504427', idCard: '110103200412227396', isCollege: 1, address: '河北省唐山市', degree: 3, graduationDate: '2022-07-15', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 15:06:09' },
  { id: 225, name: '华紫涵', no: '20260410023', gender: 2, phone: '13872006425', idCard: '440301200002029087', isCollege: 1, address: '四川省宜宾市', degree: 5, graduationDate: '2020-06-28', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 14:54:46' },
  { id: 226, name: '傅天云', no: '20260410024', gender: 1, phone: '15985174328', idCard: '110102200606116346', isCollege: 0, address: '北京市朝阳区', degree: 2, graduationDate: '2025-07-22', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 13:31:05' },
  { id: 227, name: '钟慧敏', no: '20260410025', gender: 2, phone: '18687005050', idCard: '440301200104161387', isCollege: 1, address: '重庆市江北区', degree: 4, graduationDate: '2020-06-27', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 16:09:47' },
  { id: 228, name: '谭辉晓', no: '20260410026', gender: 1, phone: '13604179291', idCard: '110104200210021799', isCollege: 1, address: '江苏省南京市', degree: 4, graduationDate: '2020-12-30', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 11:27:21' },
  { id: 229, name: '韦萍', no: '20260410027', gender: 2, phone: '13914262582', idCard: '510101200406273902', isCollege: 1, address: '江苏省无锡市', degree: 4, graduationDate: '2022-06-28', clazzId: 10, violationCount: 3, violationScore: 10, updateTime: '2026-04-23 14:49:10' },
  { id: 230, name: '段伟鹏', no: '20260410028', gender: 1, phone: '15887632909', idCard: '110106199805147914', isCollege: 1, address: '广东省深圳市', degree: 5, graduationDate: '2020-07-14', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 08:35:15' },
  { id: 231, name: '杨思远', no: '20260410029', gender: 1, phone: '13712772200', idCard: '440201200109084364', isCollege: 1, address: '四川省成都市', degree: 4, graduationDate: '2020-12-16', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 15:02:06' },
  { id: 232, name: '谭博文', no: '20260410030', gender: 1, phone: '18835315313', idCard: '440401200209043631', isCollege: 1, address: '辽宁省鞍山市', degree: 4, graduationDate: '2020-06-24', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 15:03:56' },
  { id: 233, name: '尤颖', no: '20260410031', gender: 2, phone: '15835209042', idCard: '110104200206057762', isCollege: 1, address: '重庆市江北区', degree: 4, graduationDate: '2021-12-16', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 11:56:18' },
  { id: 234, name: '樊圣杰', no: '20260410032', gender: 1, phone: '13797740633', idCard: '440101199809286939', isCollege: 1, address: '福建省漳州市', degree: 5, graduationDate: '2020-06-23', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 17:57:00' },
  { id: 235, name: '吴静', no: '20260410033', gender: 2, phone: '18631806325', idCard: '320401200101143107', isCollege: 1, address: '河北省邯郸市', degree: 4, graduationDate: '2021-07-25', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 10:45:29' },
  { id: 236, name: '汤大伟', no: '20260410034', gender: 1, phone: '13965804649', idCard: '510401199903269319', isCollege: 1, address: '重庆市渝中区', degree: 5, graduationDate: '2020-12-24', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 08:32:58' },
  { id: 237, name: '侯慧春', no: '20260410035', gender: 2, phone: '13725381793', idCard: '320201200306065548', isCollege: 1, address: '福建省龙岩市', degree: 4, graduationDate: '2023-12-12', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 12:03:04' },
  { id: 238, name: '方晓琳', no: '20260410036', gender: 2, phone: '15251371162', idCard: '320401200508231124', isCollege: 1, address: '四川省宜宾市', degree: 4, graduationDate: '2025-12-27', clazzId: 10, violationCount: 1, violationScore: 4, updateTime: '2026-04-23 10:55:13' },
  { id: 239, name: '葛子涵', no: '20260410037', gender: 1, phone: '13710385695', idCard: '440101200408127988', isCollege: 1, address: '北京市通州区', degree: 4, graduationDate: '2023-07-30', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 12:36:08' },
  { id: 240, name: '吕丽华', no: '20260410038', gender: 2, phone: '13684222231', idCard: '110102200501055927', isCollege: 1, address: '江苏省徐州市', degree: 3, graduationDate: '2023-07-24', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 10:13:35' },
  { id: 241, name: '董志强', no: '20260410039', gender: 1, phone: '18627520885', idCard: '320401200709067492', isCollege: 0, address: '北京市顺义区', degree: 2, graduationDate: '2026-07-13', clazzId: 10, violationCount: 0, violationScore: 0, updateTime: '2026-04-23 15:21:44' },
  { id: 242, name: '叶梦萍', no: '20260512001', gender: 2, phone: '13893983430', idCard: '110103200410278718', isCollege: 1, address: '河北省唐山市', degree: 3, graduationDate: '2021-07-21', clazzId: 12, violationCount: 0, violationScore: 0, updateTime: '2026-05-12 15:20:38' },
  { id: 243, name: '易梓豪', no: '20260512002', gender: 1, phone: '15878137674', idCard: '110106200706136629', isCollege: 0, address: '湖北省黄石市', degree: 2, graduationDate: '2025-06-19', clazzId: 12, violationCount: 0, violationScore: 0, updateTime: '2026-05-12 10:13:19' },
  { id: 244, name: '陆梓萱', no: '20260512003', gender: 2, phone: '13687923264', idCard: '510401200607037049', isCollege: 0, address: '四川省宜宾市', degree: 2, graduationDate: '2023-07-30', clazzId: 12, violationCount: 0, violationScore: 0, updateTime: '2026-05-12 16:47:29' },
  { id: 245, name: '李伟', no: '20260512004', gender: 1, phone: '13701471959', idCard: '510201200402219647', isCollege: 1, address: '江苏省常州市', degree: 3, graduationDate: '2023-07-23', clazzId: 12, violationCount: 0, violationScore: 0, updateTime: '2026-05-12 09:23:32' },
  { id: 246, name: '邓健', no: '20260512005', gender: 1, phone: '15965044818', idCard: '320101200808232192', isCollege: 0, address: '北京市通州区', degree: 2, graduationDate: '2025-07-15', clazzId: 12, violationCount: 0, violationScore: 0, updateTime: '2026-05-12 13:52:54' },
  { id: 247, name: '邹妙音', no: '20260512006', gender: 2, phone: '15976521328', idCard: '320201200310123898', isCollege: 1, address: '福建省泉州市', degree: 3, graduationDate: '2020-06-14', clazzId: 12, violationCount: 0, violationScore: 0, updateTime: '2026-05-12 16:44:48' },
  { id: 248, name: '岑大伟', no: '20260512007', gender: 1, phone: '15285240132', idCard: '110105200901163423', isCollege: 0, address: '江苏省常州市', degree: 2, graduationDate: '2026-07-21', clazzId: 12, violationCount: 1, violationScore: 4, updateTime: '2026-05-12 09:04:01' },
  { id: 249, name: '邱玲静', no: '20260512008', gender: 2, phone: '15801193932', idCard: '440201200110020124', isCollege: 1, address: '北京市朝阳区', degree: 4, graduationDate: '2020-06-18', clazzId: 12, violationCount: 0, violationScore: 0, updateTime: '2026-05-12 13:22:10' },
  { id: 250, name: '邬昊伟', no: '20260512009', gender: 1, phone: '18659271256', idCard: '440401200405063836', isCollege: 1, address: '广东省佛山市', degree: 4, graduationDate: '2024-06-13', clazzId: 12, violationCount: 2, violationScore: 2, updateTime: '2026-05-12 15:07:33' },
  { id: 251, name: '郝子轩', no: '20260512010', gender: 1, phone: '15247386463', idCard: '110103200502117520', isCollege: 1, address: '四川省宜宾市', degree: 4, graduationDate: '2024-06-22', clazzId: 12, violationCount: 0, violationScore: 0, updateTime: '2026-05-12 15:43:06' },
  { id: 252, name: '贺梓萱', no: '20260512011', gender: 2, phone: '15935396136', idCard: '510201200907134994', isCollege: 0, address: '江苏省南京市', degree: 2, graduationDate: '2026-12-13', clazzId: 12, violationCount: 0, violationScore: 0, updateTime: '2026-05-12 14:22:30' },
  { id: 253, name: '毕雨桐', no: '20260512012', gender: 2, phone: '13810170269', idCard: '440101200502092499', isCollege: 1, address: '重庆市渝中区', degree: 4, graduationDate: '2024-07-17', clazzId: 12, violationCount: 1, violationScore: 5, updateTime: '2026-05-12 15:50:29' },
  { id: 254, name: '葛梓豪', no: '20260512013', gender: 1, phone: '13967567700', idCard: '110106200106268427', isCollege: 1, address: '北京市顺义区', degree: 4, graduationDate: '2021-12-10', clazzId: 12, violationCount: 0, violationScore: 0, updateTime: '2026-05-12 12:45:24' },
  { id: 255, name: '高萍', no: '20260512014', gender: 2, phone: '15006479695', idCard: '320401200111185009', isCollege: 1, address: '福建省厦门市', degree: 4, graduationDate: '2021-07-25', clazzId: 12, violationCount: 2, violationScore: 6, updateTime: '2026-05-12 17:01:48' },
  { id: 256, name: '鲍玲', no: '20260512015', gender: 2, phone: '15891141520', idCard: '510401199606025076', isCollege: 1, address: '广东省惠州市', degree: 6, graduationDate: '2020-06-17', clazzId: 12, violationCount: 0, violationScore: 0, updateTime: '2026-05-12 14:17:01' },
  { id: 257, name: '顾敏', no: '20260512016', gender: 2, phone: '15978529456', idCard: '320101200406197183', isCollege: 1, address: '重庆市渝中区', degree: 3, graduationDate: '2021-07-13', clazzId: 12, violationCount: 0, violationScore: 0, updateTime: '2026-05-12 08:19:36' },
  { id: 258, name: '胡琳', no: '20260512017', gender: 2, phone: '18835148468', idCard: '440101199502193664', isCollege: 1, address: '辽宁省抚顺市', degree: 6, graduationDate: '2020-07-12', clazzId: 12, violationCount: 0, violationScore: 0, updateTime: '2026-05-12 15:42:48' },
  { id: 259, name: '段强', no: '20260413001', gender: 1, phone: '15096908357', idCard: '110105200410163246', isCollege: 1, address: '四川省泸州市', degree: 4, graduationDate: '2022-12-24', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 09:40:13' },
  { id: 260, name: '邹美玲', no: '20260413002', gender: 2, phone: '13747786603', idCard: '110106200304134204', isCollege: 1, address: '广东省广州市', degree: 3, graduationDate: '2020-06-14', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 12:42:35' },
  { id: 261, name: '毛磊', no: '20260413003', gender: 1, phone: '18851623198', idCard: '110104200501288984', isCollege: 1, address: '四川省成都市', degree: 4, graduationDate: '2023-07-29', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 09:15:38' },
  { id: 262, name: '夏志强', no: '20260413004', gender: 1, phone: '13634764907', idCard: '510401200212245158', isCollege: 1, address: '江苏省南京市', degree: 4, graduationDate: '2020-07-16', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 11:17:56' },
  { id: 263, name: '袁云飞', no: '20260413005', gender: 1, phone: '15886451837', idCard: '440301200211200644', isCollege: 1, address: '重庆市渝中区', degree: 5, graduationDate: '2020-12-11', clazzId: 13, violationCount: 1, violationScore: 3, updateTime: '2026-04-04 11:55:56' },
  { id: 264, name: '乔海龙', no: '20260413006', gender: 1, phone: '18812481569', idCard: '510401199901095700', isCollege: 1, address: '山东省烟台市', degree: 5, graduationDate: '2020-07-25', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 10:40:28' },
  { id: 265, name: '赵天宇', no: '20260413007', gender: 1, phone: '15265772429', idCard: '440101200302044316', isCollege: 1, address: '重庆市渝中区', degree: 3, graduationDate: '2020-06-26', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 14:56:24' },
  { id: 266, name: '孙强', no: '20260413008', gender: 1, phone: '15269421529', idCard: '110104200402150867', isCollege: 1, address: '北京市顺义区', degree: 4, graduationDate: '2022-07-15', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 15:07:14' },
  { id: 267, name: '孔志远', no: '20260413009', gender: 1, phone: '13762620443', idCard: '510101200407283597', isCollege: 1, address: '四川省泸州市', degree: 4, graduationDate: '2022-12-16', clazzId: 13, violationCount: 2, violationScore: 3, updateTime: '2026-04-04 13:44:25' },
  { id: 268, name: '贾浩然', no: '20260413010', gender: 1, phone: '18659900489', idCard: '440301200302044652', isCollege: 1, address: '湖北省宜昌市', degree: 4, graduationDate: '2023-06-11', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 16:02:37' },
  { id: 269, name: '谢浩', no: '20260413011', gender: 1, phone: '15815027456', idCard: '320401199903034948', isCollege: 1, address: '山东省青岛市', degree: 5, graduationDate: '2020-12-26', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 10:20:47' },
  { id: 270, name: '高霞', no: '20260413012', gender: 2, phone: '18642761707', idCard: '440201199901078777', isCollege: 1, address: '江苏省南京市', degree: 5, graduationDate: '2020-06-17', clazzId: 13, violationCount: 3, violationScore: 14, updateTime: '2026-04-04 10:07:22' },
  { id: 271, name: '严建国', no: '20260413013', gender: 1, phone: '15092613715', idCard: '110101200605194165', isCollege: 0, address: '辽宁省沈阳市', degree: 2, graduationDate: '2025-12-16', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 09:53:20' },
  { id: 272, name: '李军', no: '20260413014', gender: 1, phone: '15275923045', idCard: '110102200208211896', isCollege: 1, address: '湖北省武汉市', degree: 4, graduationDate: '2021-12-10', clazzId: 13, violationCount: 2, violationScore: 3, updateTime: '2026-04-04 11:49:55' },
  { id: 273, name: '卫敏', no: '20260413015', gender: 2, phone: '18849251583', idCard: '510201200705217674', isCollege: 0, address: '四川省宜宾市', degree: 2, graduationDate: '2026-06-13', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 14:05:48' },
  { id: 274, name: '凌慧芳', no: '20260413016', gender: 2, phone: '13678814761', idCard: '510201200202024224', isCollege: 1, address: '重庆市渝中区', degree: 4, graduationDate: '2022-07-24', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 16:27:18' },
  { id: 275, name: '皮勇', no: '20260413017', gender: 1, phone: '15891801722', idCard: '440301200107140164', isCollege: 1, address: '四川省德阳市', degree: 4, graduationDate: '2020-07-28', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 15:48:42' },
  { id: 276, name: '姚丽华', no: '20260413018', gender: 2, phone: '13968006102', idCard: '510201200104067697', isCollege: 1, address: '四川省泸州市', degree: 5, graduationDate: '2020-12-29', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 17:23:44' },
  { id: 277, name: '胡红芳', no: '20260413019', gender: 2, phone: '13768314727', idCard: '440401201012070122', isCollege: 0, address: '重庆市渝中区', degree: 2, graduationDate: '2026-06-25', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 15:31:30' },
  { id: 278, name: '程海龙', no: '20260413020', gender: 1, phone: '18867998407', idCard: '440301200307027899', isCollege: 1, address: '重庆市万州区', degree: 3, graduationDate: '2021-06-13', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 15:14:45' },
  { id: 279, name: '于强', no: '20260413021', gender: 1, phone: '15976024375', idCard: '510101200705213839', isCollege: 1, address: '浙江省台州市', degree: 3, graduationDate: '2025-07-13', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 13:58:38' },
  { id: 280, name: '朱美玲', no: '20260413022', gender: 2, phone: '13741722329', idCard: '510201200411211674', isCollege: 1, address: '江苏省徐州市', degree: 3, graduationDate: '2023-07-25', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 16:03:01' },
  { id: 281, name: '段丽华', no: '20260413023', gender: 2, phone: '13718374550', idCard: '510401200601264289', isCollege: 0, address: '河北省邢台市', degree: 2, graduationDate: '2023-07-23', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 08:59:28' },
  { id: 282, name: '卢萍', no: '20260413024', gender: 2, phone: '13935247871', idCard: '110105200102275521', isCollege: 1, address: '河北省保定市', degree: 4, graduationDate: '2021-06-26', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 15:26:49' },
  { id: 283, name: '姜云飞', no: '20260413025', gender: 1, phone: '13728632666', idCard: '510101200505128507', isCollege: 1, address: '重庆市万州区', degree: 4, graduationDate: '2025-07-21', clazzId: 13, violationCount: 1, violationScore: 5, updateTime: '2026-04-04 09:05:21' },
  { id: 284, name: '费娜', no: '20260413026', gender: 2, phone: '15046684550', idCard: '320301200711218926', isCollege: 1, address: '重庆市万州区', degree: 3, graduationDate: '2024-12-11', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 11:56:34' },
  { id: 285, name: '蓝晓萌', no: '20260413027', gender: 2, phone: '13688431884', idCard: '510301200204105200', isCollege: 1, address: '湖北省襄阳市', degree: 4, graduationDate: '2020-06-27', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 16:37:16' },
  { id: 286, name: '柯建华', no: '20260413028', gender: 1, phone: '13901749075', idCard: '320201199912029989', isCollege: 1, address: '福建省泉州市', degree: 6, graduationDate: '2020-07-30', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 12:18:42' },
  { id: 287, name: '贾浩然', no: '20260413029', gender: 1, phone: '18861106273', idCard: '510101200509191586', isCollege: 1, address: '河北省保定市', degree: 3, graduationDate: '2022-07-24', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 16:49:25' },
  { id: 288, name: '余欣怡', no: '20260413030', gender: 2, phone: '18628813770', idCard: '110106199612148519', isCollege: 1, address: '江苏省常州市', degree: 6, graduationDate: '2020-06-26', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 09:07:23' },
  { id: 289, name: '吴梓萱', no: '20260413031', gender: 2, phone: '18804432701', idCard: '510401200505105106', isCollege: 1, address: '江苏省徐州市', degree: 3, graduationDate: '2023-06-14', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 12:36:28' },
  { id: 290, name: '田婷婷', no: '20260413032', gender: 2, phone: '18625199663', idCard: '440301200103255807', isCollege: 1, address: '浙江省嘉兴市', degree: 4, graduationDate: '2020-12-30', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 09:55:10' },
  { id: 291, name: '伍圣杰', no: '20260413033', gender: 1, phone: '15090983780', idCard: '110104200111048204', isCollege: 1, address: '广东省佛山市', degree: 4, graduationDate: '2021-12-12', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 11:53:45' },
  { id: 292, name: '褚若溪', no: '20260413034', gender: 2, phone: '13885641118', idCard: '110106200508284224', isCollege: 1, address: '江苏省常州市', degree: 4, graduationDate: '2023-07-23', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 10:19:26' },
  { id: 293, name: '王瑞霖', no: '20260413035', gender: 1, phone: '15861033993', idCard: '510201201005138861', isCollege: 0, address: '山东省烟台市', degree: 2, graduationDate: '2026-07-14', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 13:29:35' },
  { id: 294, name: '冯晓琳', no: '20260413036', gender: 2, phone: '13649671832', idCard: '440201200205188238', isCollege: 1, address: '广东省佛山市', degree: 5, graduationDate: '2021-12-13', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 16:28:02' },
  { id: 295, name: '霍大伟', no: '20260413037', gender: 1, phone: '18853984028', idCard: '110103200401024161', isCollege: 1, address: '四川省泸州市', degree: 4, graduationDate: '2023-07-29', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 16:17:56' },
  { id: 296, name: '严紫涵', no: '20260413038', gender: 2, phone: '15953795020', idCard: '510201200011090026', isCollege: 1, address: '广东省惠州市', degree: 5, graduationDate: '2020-07-18', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 15:48:25' },
  { id: 297, name: '田俊杰', no: '20260413039', gender: 1, phone: '13601753703', idCard: '110101200211044531', isCollege: 1, address: '湖北省襄阳市', degree: 4, graduationDate: '2021-07-29', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 12:51:45' },
  { id: 298, name: '魏晓刚', no: '20260413040', gender: 1, phone: '18814987283', idCard: '110106200912231921', isCollege: 0, address: '广东省惠州市', degree: 1, graduationDate: '2026-06-10', clazzId: 13, violationCount: 3, violationScore: 14, updateTime: '2026-04-04 11:56:33' },
  { id: 299, name: '孔如妙', no: '20260413041', gender: 2, phone: '13856641877', idCard: '440201200311188030', isCollege: 1, address: '重庆市万州区', degree: 4, graduationDate: '2022-06-23', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 14:34:28' },
  { id: 300, name: '赵思雨', no: '20260413042', gender: 2, phone: '13725411076', idCard: '110101200601249543', isCollege: 0, address: '河北省保定市', degree: 2, graduationDate: '2023-12-23', clazzId: 13, violationCount: 1, violationScore: 3, updateTime: '2026-04-04 08:52:21' },
  { id: 301, name: '赖勇', no: '20260413043', gender: 1, phone: '18851207049', idCard: '440401200511151108', isCollege: 1, address: '北京市海淀区', degree: 4, graduationDate: '2025-06-12', clazzId: 13, violationCount: 2, violationScore: 7, updateTime: '2026-04-04 09:39:48' },
  { id: 302, name: '魏语嫣', no: '20260413044', gender: 2, phone: '13878593110', idCard: '110103200207159392', isCollege: 1, address: '河北省唐山市', degree: 4, graduationDate: '2021-12-29', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 12:22:26' },
  { id: 303, name: '郭紫涵', no: '20260413045', gender: 2, phone: '15949822749', idCard: '440101200701054508', isCollege: 1, address: '福建省龙岩市', degree: 3, graduationDate: '2025-12-23', clazzId: 13, violationCount: 0, violationScore: 0, updateTime: '2026-04-04 10:03:15' },
  { id: 304, name: '薛文博', no: '20260314001', gender: 1, phone: '15999594652', idCard: '110104200602117073', isCollege: 1, address: '浙江省台州市', degree: 3, graduationDate: '2023-12-25', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 11:44:14' },
  { id: 305, name: '姚颖', no: '20260314002', gender: 2, phone: '13815081247', idCard: '320101200312139500', isCollege: 1, address: '北京市昌平区', degree: 4, graduationDate: '2021-07-15', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 12:11:14' },
  { id: 306, name: '郭娟', no: '20260314003', gender: 2, phone: '18815347355', idCard: '110106200404018961', isCollege: 1, address: '北京市丰台区', degree: 4, graduationDate: '2022-07-13', clazzId: 14, violationCount: 1, violationScore: 2, updateTime: '2026-03-11 11:34:24' },
  { id: 307, name: '鲁语嫣', no: '20260314004', gender: 2, phone: '13704289731', idCard: '510201200510199128', isCollege: 1, address: '江苏省无锡市', degree: 4, graduationDate: '2023-12-19', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 16:23:31' },
  { id: 308, name: '施晓燕', no: '20260314005', gender: 2, phone: '15203337363', idCard: '320401200212166692', isCollege: 1, address: '山东省淄博市', degree: 4, graduationDate: '2021-07-28', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 13:16:35' },
  { id: 309, name: '秦军', no: '20260314006', gender: 1, phone: '18676657546', idCard: '110101200410022734', isCollege: 1, address: '湖北省襄阳市', degree: 4, graduationDate: '2023-12-29', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 13:57:05' },
  { id: 310, name: '卢雨桐', no: '20260314007', gender: 2, phone: '15935444392', idCard: '510401200304044044', isCollege: 1, address: '北京市石景山区', degree: 4, graduationDate: '2021-06-21', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 14:25:52' },
  { id: 311, name: '殷俊杰', no: '20260314008', gender: 1, phone: '15098775153', idCard: '440401200407086377', isCollege: 1, address: '浙江省宁波市', degree: 4, graduationDate: '2022-12-16', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 08:23:08' },
  { id: 312, name: '彭梓文', no: '20260314009', gender: 1, phone: '15209022599', idCard: '440301200407226361', isCollege: 1, address: '四川省德阳市', degree: 3, graduationDate: '2022-12-27', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 11:30:06' },
  { id: 313, name: '康晓琳', no: '20260314010', gender: 2, phone: '13823164334', idCard: '510301200602221705', isCollege: 1, address: '辽宁省抚顺市', degree: 3, graduationDate: '2025-06-11', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 10:20:55' },
  { id: 314, name: '唐娜', no: '20260314011', gender: 2, phone: '15867299493', idCard: '510301200708247430', isCollege: 0, address: '江苏省苏州市', degree: 2, graduationDate: '2024-07-16', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 15:04:52' },
  { id: 315, name: '黄晓芳', no: '20260314012', gender: 2, phone: '18654692632', idCard: '440401199908157629', isCollege: 1, address: '四川省泸州市', degree: 5, graduationDate: '2020-06-12', clazzId: 14, violationCount: 3, violationScore: 1, updateTime: '2026-03-11 11:56:55' },
  { id: 316, name: '苏圣杰', no: '20260314013', gender: 1, phone: '13951185672', idCard: '320301200512243807', isCollege: 1, address: '山东省临沂市', degree: 4, graduationDate: '2025-06-25', clazzId: 14, violationCount: 3, violationScore: 12, updateTime: '2026-03-11 15:24:21' },
  { id: 317, name: '崔慧', no: '20260314014', gender: 2, phone: '13918372742', idCard: '110106201012050912', isCollege: 0, address: '浙江省嘉兴市', degree: 1, graduationDate: '2026-12-24', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 16:47:25' },
  { id: 318, name: '陈梓豪', no: '20260314015', gender: 1, phone: '13770816470', idCard: '110101200408120633', isCollege: 1, address: '重庆市万州区', degree: 4, graduationDate: '2022-06-11', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 11:12:05' },
  { id: 319, name: '岑强', no: '20260314016', gender: 1, phone: '13606815583', idCard: '320101200611228661', isCollege: 1, address: '重庆市渝中区', degree: 3, graduationDate: '2023-06-13', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 09:22:20' },
  { id: 320, name: '钱天宇', no: '20260314017', gender: 1, phone: '15901364971', idCard: '510401201008089241', isCollege: 0, address: '重庆市万州区', degree: 1, graduationDate: '2026-12-18', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 14:43:59' },
  { id: 321, name: '马鹏', no: '20260314018', gender: 1, phone: '18883890309', idCard: '110104200011164363', isCollege: 1, address: '辽宁省抚顺市', degree: 5, graduationDate: '2020-07-10', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 08:08:23' },
  { id: 322, name: '葛慧', no: '20260314019', gender: 2, phone: '15908640355', idCard: '320201200704243803', isCollege: 1, address: '江苏省无锡市', degree: 3, graduationDate: '2026-07-20', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 11:38:55' },
  { id: 323, name: '常晓燕', no: '20260314020', gender: 2, phone: '13612983381', idCard: '440401200508037423', isCollege: 1, address: '江苏省苏州市', degree: 4, graduationDate: '2023-06-30', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 10:38:15' },
  { id: 324, name: '潘雅文', no: '20260314021', gender: 2, phone: '18668962706', idCard: '440401200308031498', isCollege: 1, address: '江苏省常州市', degree: 4, graduationDate: '2022-07-22', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 10:16:24' },
  { id: 325, name: '彭春梅', no: '20260314022', gender: 2, phone: '13700857666', idCard: '440201200202116749', isCollege: 1, address: '广东省深圳市', degree: 4, graduationDate: '2020-12-25', clazzId: 14, violationCount: 1, violationScore: 1, updateTime: '2026-03-11 14:59:36' },
  { id: 326, name: '孔明哲', no: '20260314023', gender: 1, phone: '18833705024', idCard: '510101200309232439', isCollege: 1, address: '北京市顺义区', degree: 4, graduationDate: '2022-12-21', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 10:00:07' },
  { id: 327, name: '毛嘉懿', no: '20260314024', gender: 1, phone: '15888694611', idCard: '440201200302172436', isCollege: 1, address: '山东省烟台市', degree: 3, graduationDate: '2020-07-15', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 08:10:52' },
  { id: 328, name: '赵如文', no: '20260314025', gender: 2, phone: '13637281793', idCard: '110106200312143023', isCollege: 1, address: '江苏省南通市', degree: 4, graduationDate: '2021-06-21', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 14:28:40' },
  { id: 329, name: '陆圣杰', no: '20260314026', gender: 1, phone: '18671004090', idCard: '110104200402093806', isCollege: 1, address: '辽宁省大连市', degree: 3, graduationDate: '2021-07-10', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 12:59:31' },
  { id: 330, name: '邱丽丽', no: '20260314027', gender: 2, phone: '13855107620', idCard: '110104200506278435', isCollege: 1, address: '山东省临沂市', degree: 3, graduationDate: '2022-07-22', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 15:32:26' },
  { id: 331, name: '赵圣杰', no: '20260314028', gender: 1, phone: '13797691567', idCard: '110104200211126493', isCollege: 1, address: '重庆市江北区', degree: 5, graduationDate: '2020-12-20', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 16:56:36' },
  { id: 332, name: '朱晓刚', no: '20260314029', gender: 1, phone: '13733211602', idCard: '440101200308066434', isCollege: 1, address: '重庆市万州区', degree: 3, graduationDate: '2021-06-25', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 09:42:08' },
  { id: 333, name: '卫如烟', no: '20260314030', gender: 2, phone: '15063341411', idCard: '110103200310035931', isCollege: 1, address: '山东省淄博市', degree: 3, graduationDate: '2022-07-22', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 10:54:20' },
  { id: 334, name: '伍芳', no: '20260314031', gender: 2, phone: '15293160875', idCard: '110105200407144377', isCollege: 1, address: '福建省龙岩市', degree: 4, graduationDate: '2023-07-14', clazzId: 14, violationCount: 2, violationScore: 3, updateTime: '2026-03-11 08:38:20' },
  { id: 335, name: '邬清雅', no: '20260314032', gender: 2, phone: '13730276420', idCard: '510401200408106567', isCollege: 1, address: '湖北省宜昌市', degree: 4, graduationDate: '2024-07-11', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 14:25:04' },
  { id: 336, name: '潘如烟', no: '20260314033', gender: 2, phone: '18629277423', idCard: '320101200107043059', isCollege: 1, address: '北京市通州区', degree: 4, graduationDate: '2020-07-28', clazzId: 14, violationCount: 1, violationScore: 4, updateTime: '2026-03-11 14:43:53' },
  { id: 337, name: '谭云鹏', no: '20260314034', gender: 1, phone: '18830136749', idCard: '110106200209216176', isCollege: 1, address: '江苏省南通市', degree: 5, graduationDate: '2020-12-23', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 15:23:00' },
  { id: 338, name: '韩俊梓', no: '20260314035', gender: 1, phone: '13992676492', idCard: '110104200101195182', isCollege: 1, address: '四川省泸州市', degree: 5, graduationDate: '2020-12-25', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 08:25:35' },
  { id: 339, name: '冯梓萱', no: '20260314036', gender: 2, phone: '15075102932', idCard: '110103200504228401', isCollege: 1, address: '江苏省南京市', degree: 4, graduationDate: '2023-06-29', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 16:19:23' },
  { id: 340, name: '薛建磊', no: '20260314037', gender: 1, phone: '15985988310', idCard: '320201199805220324', isCollege: 1, address: '辽宁省抚顺市', degree: 5, graduationDate: '2020-07-14', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 11:08:38' },
  { id: 341, name: '顾文博', no: '20260314038', gender: 1, phone: '18871462831', idCard: '320301200202183598', isCollege: 1, address: '重庆市渝中区', degree: 4, graduationDate: '2021-07-22', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 14:52:09' },
  { id: 342, name: '田佳怡', no: '20260314039', gender: 2, phone: '18815155423', idCard: '320301199802090163', isCollege: 1, address: '重庆市万州区', degree: 6, graduationDate: '2020-12-13', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 09:50:59' },
  { id: 343, name: '施思远', no: '20260314040', gender: 1, phone: '15891025625', idCard: '510401200402178967', isCollege: 1, address: '四川省南充市', degree: 3, graduationDate: '2022-12-28', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 12:00:43' },
  { id: 344, name: '宋子文', no: '20260314041', gender: 1, phone: '18627578446', idCard: '510301200512253414', isCollege: 1, address: '山东省淄博市', degree: 3, graduationDate: '2022-12-29', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 13:54:05' },
  { id: 345, name: '陈煜城', no: '20260314042', gender: 1, phone: '18882778816', idCard: '110101200601039306', isCollege: 0, address: '浙江省杭州市', degree: 2, graduationDate: '2025-07-27', clazzId: 14, violationCount: 0, violationScore: 0, updateTime: '2026-03-11 13:15:47' },
  { id: 346, name: '黄海龙', no: '20260415001', gender: 1, phone: '13867625153', idCard: '510401200104061447', isCollege: 1, address: '福建省泉州市', degree: 4, graduationDate: '2020-07-14', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 11:00:47' },
  { id: 347, name: '华雪梅', no: '20260415002', gender: 2, phone: '15275451052', idCard: '440301199501155016', isCollege: 1, address: '湖北省武汉市', degree: 6, graduationDate: '2020-07-11', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 09:33:32' },
  { id: 348, name: '廉涛', no: '20260415003', gender: 1, phone: '13684177225', idCard: '440401201004160531', isCollege: 0, address: '湖北省襄阳市', degree: 1, graduationDate: '2026-07-19', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 08:08:25' },
  { id: 349, name: '徐丽丽', no: '20260415004', gender: 2, phone: '18625686211', idCard: '110101200908222258', isCollege: 0, address: '浙江省台州市', degree: 2, graduationDate: '2026-06-23', clazzId: 15, violationCount: 3, violationScore: 4, updateTime: '2026-04-24 08:43:53' },
  { id: 350, name: '薛语嫣', no: '20260415005', gender: 2, phone: '15023414363', idCard: '510201200305161892', isCollege: 1, address: '辽宁省大连市', degree: 4, graduationDate: '2021-07-17', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 17:40:40' },
  { id: 351, name: '魏磊志', no: '20260415006', gender: 1, phone: '18884335670', idCard: '510301199807016041', isCollege: 1, address: '北京市顺义区', degree: 6, graduationDate: '2020-06-12', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 12:22:45' },
  { id: 352, name: '姜晓燕', no: '20260415007', gender: 2, phone: '15891624755', idCard: '320401201001221108', isCollege: 0, address: '四川省宜宾市', degree: 2, graduationDate: '2026-07-16', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 10:21:23' },
  { id: 353, name: '徐乐瑶', no: '20260415008', gender: 2, phone: '15210933711', idCard: '510401200504199547', isCollege: 1, address: '江苏省南通市', degree: 3, graduationDate: '2023-06-13', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 11:34:46' },
  { id: 354, name: '吴明', no: '20260415009', gender: 1, phone: '13976880294', idCard: '110105200309124090', isCollege: 1, address: '河北省邯郸市', degree: 4, graduationDate: '2022-07-30', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 11:47:52' },
  { id: 355, name: '郝妙音', no: '20260415010', gender: 2, phone: '15243202939', idCard: '110101200503158788', isCollege: 1, address: '山东省潍坊市', degree: 4, graduationDate: '2025-07-27', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 11:18:45' },
  { id: 356, name: '皮萍', no: '20260415011', gender: 2, phone: '13833810595', idCard: '440101201005021842', isCollege: 0, address: '江苏省无锡市', degree: 1, graduationDate: '2026-06-18', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 17:18:20' },
  { id: 357, name: '邵伟', no: '20260415012', gender: 1, phone: '18849837354', idCard: '320101200503099627', isCollege: 1, address: '河北省沧州市', degree: 3, graduationDate: '2022-12-28', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 14:23:09' },
  { id: 358, name: '卫欣怡', no: '20260415013', gender: 2, phone: '13842269312', idCard: '110103200904196376', isCollege: 0, address: '重庆市江北区', degree: 2, graduationDate: '2026-12-15', clazzId: 15, violationCount: 3, violationScore: 3, updateTime: '2026-04-24 08:38:06' },
  { id: 359, name: '史芳婉', no: '20260415014', gender: 2, phone: '13801851327', idCard: '510101200104252457', isCollege: 1, address: '重庆市万州区', degree: 5, graduationDate: '2020-07-14', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 08:34:44' },
  { id: 360, name: '邵静玲', no: '20260415015', gender: 2, phone: '13766254361', idCard: '510201200509272131', isCollege: 1, address: '广东省广州市', degree: 4, graduationDate: '2024-06-10', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 12:22:04' },
  { id: 361, name: '杨慧芳', no: '20260415016', gender: 2, phone: '13662494514', idCard: '510201200210055410', isCollege: 1, address: '湖北省荆州市', degree: 5, graduationDate: '2020-07-26', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 10:49:41' },
  { id: 362, name: '鲁辉', no: '20260415017', gender: 1, phone: '15922655767', idCard: '440401200202049523', isCollege: 1, address: '江苏省南京市', degree: 4, graduationDate: '2022-07-18', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 16:31:34' },
  { id: 363, name: '时若溪', no: '20260415018', gender: 2, phone: '15903058721', idCard: '110102200312145524', isCollege: 1, address: '河北省保定市', degree: 3, graduationDate: '2022-12-17', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 16:59:58' },
  { id: 364, name: '姜颖', no: '20260415019', gender: 2, phone: '15901917920', idCard: '110105200902235213', isCollege: 0, address: '北京市顺义区', degree: 2, graduationDate: '2026-06-22', clazzId: 15, violationCount: 3, violationScore: 14, updateTime: '2026-04-24 14:09:48' },
  { id: 365, name: '殷思天', no: '20260415020', gender: 1, phone: '13920092820', idCard: '440301199907246784', isCollege: 1, address: '北京市通州区', degree: 5, graduationDate: '2020-07-30', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 16:19:45' },
  { id: 366, name: '薛浩', no: '20260415021', gender: 1, phone: '18828917756', idCard: '440301200703242056', isCollege: 0, address: '北京市石景山区', degree: 2, graduationDate: '2024-07-29', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 09:06:04' },
  { id: 367, name: '黄美娜', no: '20260415022', gender: 2, phone: '13834199097', idCard: '110102200504200514', isCollege: 1, address: '福建省厦门市', degree: 4, graduationDate: '2023-07-16', clazzId: 15, violationCount: 2, violationScore: 5, updateTime: '2026-04-24 14:32:12' },
  { id: 368, name: '邱思雨', no: '20260415023', gender: 2, phone: '13896790422', idCard: '510101199906141133', isCollege: 1, address: '福建省厦门市', degree: 6, graduationDate: '2020-12-13', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 10:49:45' },
  { id: 369, name: '邬思远', no: '20260415024', gender: 1, phone: '18806339912', idCard: '510201200106151024', isCollege: 1, address: '湖北省荆州市', degree: 4, graduationDate: '2020-07-19', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 09:31:06' },
  { id: 370, name: '鲁娜', no: '20260415025', gender: 2, phone: '18647472197', idCard: '110102200810125466', isCollege: 0, address: '江苏省南通市', degree: 2, graduationDate: '2026-06-12', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 10:28:23' },
  { id: 371, name: '柳雪', no: '20260415026', gender: 2, phone: '15002146296', idCard: '110103200311023671', isCollege: 1, address: '广东省惠州市', degree: 4, graduationDate: '2023-12-11', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 15:41:34' },
  { id: 372, name: '沈雪', no: '20260415027', gender: 2, phone: '15273714708', idCard: '110105200707077235', isCollege: 0, address: '湖北省黄石市', degree: 2, graduationDate: '2025-07-12', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 17:49:24' },
  { id: 373, name: '贺子轩', no: '20260415028', gender: 1, phone: '13612146147', idCard: '440401199801078342', isCollege: 1, address: '四川省德阳市', degree: 6, graduationDate: '2020-12-23', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 09:57:57' },
  { id: 374, name: '苗雪梅', no: '20260415029', gender: 2, phone: '15260893199', idCard: '110105200408165502', isCollege: 1, address: '山东省烟台市', degree: 3, graduationDate: '2023-12-15', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 10:31:55' },
  { id: 375, name: '韩妙音', no: '20260415030', gender: 2, phone: '13903368296', idCard: '320101200508275339', isCollege: 1, address: '重庆市万州区', degree: 4, graduationDate: '2023-12-24', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 13:52:23' },
  { id: 376, name: '范建华', no: '20260415031', gender: 1, phone: '18885127652', idCard: '510401199911159286', isCollege: 1, address: '湖北省荆州市', degree: 5, graduationDate: '2020-07-21', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 14:40:18' },
  { id: 377, name: '卫强瑞', no: '20260415032', gender: 1, phone: '15090463378', idCard: '440301200208241371', isCollege: 1, address: '重庆市江北区', degree: 5, graduationDate: '2021-12-13', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 15:26:58' },
  { id: 378, name: '赵慧芳', no: '20260415033', gender: 2, phone: '13800258955', idCard: '110106200311099638', isCollege: 1, address: '北京市顺义区', degree: 4, graduationDate: '2022-07-17', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 11:39:41' },
  { id: 379, name: '柯丽', no: '20260415034', gender: 2, phone: '13663128196', idCard: '320301200411138253', isCollege: 1, address: '湖北省荆州市', degree: 4, graduationDate: '2024-06-22', clazzId: 15, violationCount: 1, violationScore: 4, updateTime: '2026-04-24 08:40:49' },
  { id: 380, name: '李瑞霖', no: '20260415035', gender: 1, phone: '15923343836', idCard: '320301200210130412', isCollege: 1, address: '浙江省湖州市', degree: 5, graduationDate: '2020-12-14', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 17:55:06' },
  { id: 381, name: '汤辉建', no: '20260415036', gender: 1, phone: '18606171366', idCard: '440101200602037224', isCollege: 1, address: '山东省济南市', degree: 3, graduationDate: '2024-07-16', clazzId: 15, violationCount: 1, violationScore: 5, updateTime: '2026-04-24 17:54:02' },
  { id: 382, name: '苗文博', no: '20260415037', gender: 1, phone: '15208088235', idCard: '110104200101063052', isCollege: 1, address: '河北省保定市', degree: 4, graduationDate: '2021-12-18', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 10:17:17' },
  { id: 383, name: '曹雪', no: '20260415038', gender: 2, phone: '15823461994', idCard: '110106200308243767', isCollege: 1, address: '山东省青岛市', degree: 4, graduationDate: '2022-07-26', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 12:52:20' },
  { id: 384, name: '黄浩然', no: '20260415039', gender: 1, phone: '15264985601', idCard: '110106200311275625', isCollege: 1, address: '北京市通州区', degree: 4, graduationDate: '2021-07-15', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 11:42:23' },
  { id: 385, name: '尤晓如', no: '20260415040', gender: 2, phone: '18849383184', idCard: '110103201004159665', isCollege: 0, address: '福建省福州市', degree: 1, graduationDate: '2026-07-17', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 11:12:03' },
  { id: 386, name: '郝静', no: '20260415041', gender: 2, phone: '15204090742', idCard: '440301200508060880', isCollege: 1, address: '山东省青岛市', degree: 4, graduationDate: '2025-07-28', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 08:04:30' },
  { id: 387, name: '柯子涵', no: '20260415042', gender: 1, phone: '18847715910', idCard: '320201200507030021', isCollege: 1, address: '辽宁省沈阳市', degree: 3, graduationDate: '2024-07-25', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 14:14:10' },
  { id: 388, name: '孔煜城', no: '20260415043', gender: 1, phone: '15814596422', idCard: '510101200301231252', isCollege: 1, address: '河北省石家庄市', degree: 3, graduationDate: '2020-07-11', clazzId: 15, violationCount: 0, violationScore: 0, updateTime: '2026-04-24 14:40:28' },
  { id: 389, name: '伍云飞', no: '20260516001', gender: 1, phone: '13958331170', idCard: '320101199712160376', isCollege: 1, address: '四川省泸州市', degree: 6, graduationDate: '2020-06-18', clazzId: 16, violationCount: 0, violationScore: 0, updateTime: '2026-05-11 09:21:13' },
  { id: 390, name: '高雪梅', no: '20260516002', gender: 2, phone: '15036314624', idCard: '110104200102052711', isCollege: 1, address: '浙江省台州市', degree: 4, graduationDate: '2020-07-22', clazzId: 16, violationCount: 0, violationScore: 0, updateTime: '2026-05-11 15:11:17' },
  { id: 391, name: '殷梓豪', no: '20260516003', gender: 1, phone: '15068507451', idCard: '110102200709036634', isCollege: 1, address: '江苏省常州市', degree: 3, graduationDate: '2025-07-16', clazzId: 16, violationCount: 0, violationScore: 0, updateTime: '2026-05-11 10:38:17' },
  { id: 392, name: '常丽婉', no: '20260516004', gender: 2, phone: '13981439666', idCard: '110104200704043473', isCollege: 1, address: '四川省绵阳市', degree: 3, graduationDate: '2024-06-28', clazzId: 16, violationCount: 0, violationScore: 0, updateTime: '2026-05-11 11:22:40' },
  { id: 393, name: '闵语嫣', no: '20260516005', gender: 2, phone: '15912257207', idCard: '440401201009235024', isCollege: 0, address: '广东省深圳市', degree: 1, graduationDate: '2026-07-19', clazzId: 16, violationCount: 0, violationScore: 0, updateTime: '2026-05-11 10:43:48' },
  { id: 394, name: '孟文博', no: '20260516006', gender: 1, phone: '13788221145', idCard: '510101200204167584', isCollege: 1, address: '辽宁省鞍山市', degree: 4, graduationDate: '2020-06-10', clazzId: 16, violationCount: 0, violationScore: 0, updateTime: '2026-05-11 12:23:29' },
  { id: 395, name: '万文博', no: '20260516007', gender: 1, phone: '15002632570', idCard: '320201200311289653', isCollege: 1, address: '四川省泸州市', degree: 3, graduationDate: '2022-07-13', clazzId: 16, violationCount: 0, violationScore: 0, updateTime: '2026-05-11 11:58:24' },
  { id: 396, name: '苏圣杰', no: '20260516008', gender: 1, phone: '15264430985', idCard: '110104199909066795', isCollege: 1, address: '湖北省襄阳市', degree: 5, graduationDate: '2020-12-21', clazzId: 16, violationCount: 0, violationScore: 0, updateTime: '2026-05-11 08:31:59' },
  { id: 397, name: '滕一鸣', no: '20260516009', gender: 1, phone: '15807034910', idCard: '510201199509224065', isCollege: 1, address: '四川省成都市', degree: 6, graduationDate: '2020-07-25', clazzId: 16, violationCount: 0, violationScore: 0, updateTime: '2026-05-11 08:03:16' },
  { id: 398, name: '方建国', no: '20260516010', gender: 1, phone: '15214307536', idCard: '440401200103036144', isCollege: 1, address: '广东省东莞市', degree: 4, graduationDate: '2021-07-14', clazzId: 16, violationCount: 0, violationScore: 0, updateTime: '2026-05-11 10:36:27' },
  { id: 399, name: '胡慧丽', no: '20260516011', gender: 2, phone: '15026612875', idCard: '510301200604105756', isCollege: 0, address: '辽宁省抚顺市', degree: 2, graduationDate: '2024-06-19', clazzId: 16, violationCount: 0, violationScore: 0, updateTime: '2026-05-11 14:29:01' },
  { id: 400, name: '文明瑞', no: '20260516012', gender: 1, phone: '15806260787', idCard: '110102200110171041', isCollege: 1, address: '福建省莆田市', degree: 5, graduationDate: '2020-06-29', clazzId: 16, violationCount: 0, violationScore: 0, updateTime: '2026-05-11 09:52:18' },
  { id: 401, name: '阮丽丽', no: '20260516013', gender: 2, phone: '13687232440', idCard: '510201200611179311', isCollege: 0, address: '广东省佛山市', degree: 2, graduationDate: '2025-12-11', clazzId: 16, violationCount: 3, violationScore: 15, updateTime: '2026-05-11 09:33:06' },
  { id: 402, name: '严杰', no: '20260516014', gender: 1, phone: '13784979162', idCard: '110101199907022232', isCollege: 1, address: '浙江省宁波市', degree: 5, graduationDate: '2020-07-22', clazzId: 16, violationCount: 0, violationScore: 0, updateTime: '2026-05-11 16:12:30' },
  { id: 403, name: '葛美玲', no: '20260516015', gender: 2, phone: '18862047196', idCard: '110101199606229409', isCollege: 1, address: '河北省邯郸市', degree: 6, graduationDate: '2020-07-22', clazzId: 16, violationCount: 0, violationScore: 0, updateTime: '2026-05-11 13:08:29' },
  { id: 404, name: '苏芳', no: '20260516016', gender: 2, phone: '13625957244', idCard: '440301200304121767', isCollege: 1, address: '福建省福州市', degree: 3, graduationDate: '2022-12-22', clazzId: 16, violationCount: 0, violationScore: 0, updateTime: '2026-05-11 10:36:45' },
  { id: 405, name: '朱如烟', no: '20260516017', gender: 2, phone: '13711775331', idCard: '110106199710206610', isCollege: 1, address: '北京市丰台区', degree: 6, graduationDate: '2020-06-11', clazzId: 16, violationCount: 0, violationScore: 0, updateTime: '2026-05-11 09:02:54' },
  { id: 406, name: '高慧芳', no: '20260617001', gender: 2, phone: '15283347743', idCard: '320101200106042683', isCollege: 1, address: '江苏省南通市', degree: 5, graduationDate: '2020-07-22', clazzId: 17, violationCount: 1, violationScore: 1, updateTime: '2026-06-25 11:02:51' },
  { id: 407, name: '栾伟', no: '20260617002', gender: 1, phone: '13739785598', idCard: '110105200102111766', isCollege: 1, address: '福建省漳州市', degree: 4, graduationDate: '2020-12-30', clazzId: 17, violationCount: 0, violationScore: 0, updateTime: '2026-06-25 17:05:08' },
  { id: 408, name: '蒋萍', no: '20260617003', gender: 2, phone: '15912418938', idCard: '510301200606014690', isCollege: 0, address: '山东省淄博市', degree: 2, graduationDate: '2023-07-18', clazzId: 17, violationCount: 0, violationScore: 0, updateTime: '2026-06-25 09:37:30' },
  { id: 409, name: '狄文丽', no: '20260617004', gender: 2, phone: '13771990516', idCard: '110103200703078724', isCollege: 1, address: '重庆市渝中区', degree: 3, graduationDate: '2026-12-20', clazzId: 17, violationCount: 0, violationScore: 0, updateTime: '2026-06-25 09:02:31' },
  { id: 410, name: '狄文博', no: '20260617005', gender: 1, phone: '13887066266', idCard: '510401200601022171', isCollege: 1, address: '辽宁省抚顺市', degree: 3, graduationDate: '2023-06-27', clazzId: 17, violationCount: 0, violationScore: 0, updateTime: '2026-06-25 13:22:12' },
  { id: 411, name: '雷丽', no: '20260617006', gender: 2, phone: '13701027240', idCard: '440101201004145934', isCollege: 0, address: '北京市海淀区', degree: 2, graduationDate: '2026-12-28', clazzId: 17, violationCount: 2, violationScore: 8, updateTime: '2026-06-25 09:42:04' },
  { id: 412, name: '戚博文', no: '20260617007', gender: 1, phone: '13784588105', idCard: '440401200304159741', isCollege: 1, address: '福建省泉州市', degree: 4, graduationDate: '2023-07-21', clazzId: 17, violationCount: 0, violationScore: 0, updateTime: '2026-06-25 10:53:33' },
  { id: 413, name: '彭文昊', no: '20260617008', gender: 1, phone: '13870449641', idCard: '110102200901084967', isCollege: 0, address: '浙江省杭州市', degree: 2, graduationDate: '2026-07-30', clazzId: 17, violationCount: 2, violationScore: 7, updateTime: '2026-06-25 15:02:14' },
  { id: 414, name: '鲍鹏', no: '20260617009', gender: 1, phone: '15230596601', idCard: '510401200301186487', isCollege: 1, address: '湖北省黄石市', degree: 4, graduationDate: '2022-06-29', clazzId: 17, violationCount: 0, violationScore: 0, updateTime: '2026-06-25 17:49:33' },
  { id: 415, name: '何婷婷', no: '20260617010', gender: 2, phone: '15045960945', idCard: '320301199803014901', isCollege: 1, address: '河北省保定市', degree: 6, graduationDate: '2020-12-18', clazzId: 17, violationCount: 0, violationScore: 0, updateTime: '2026-06-25 13:53:16' },
  { id: 416, name: '贺伟大', no: '20260617011', gender: 1, phone: '15898517244', idCard: '320301201008217232', isCollege: 0, address: '北京市朝阳区', degree: 1, graduationDate: '2026-06-23', clazzId: 17, violationCount: 3, violationScore: 11, updateTime: '2026-06-25 08:14:07' },
  { id: 417, name: '张一鸣', no: '20260617012', gender: 1, phone: '13858093511', idCard: '510301200301187181', isCollege: 1, address: '四川省德阳市', degree: 4, graduationDate: '2023-06-11', clazzId: 17, violationCount: 0, violationScore: 0, updateTime: '2026-06-25 13:36:23' },
  { id: 418, name: '陈婉婷', no: '20260617013', gender: 2, phone: '18649025042', idCard: '110101200706201935', isCollege: 1, address: '重庆市江北区', degree: 3, graduationDate: '2025-07-23', clazzId: 17, violationCount: 0, violationScore: 0, updateTime: '2026-06-25 16:50:37' },
  { id: 419, name: '赖颖', no: '20260617014', gender: 2, phone: '15098681809', idCard: '510201200407258875', isCollege: 1, address: '广东省佛山市', degree: 4, graduationDate: '2024-06-12', clazzId: 17, violationCount: 0, violationScore: 0, updateTime: '2026-06-25 17:18:58' },
  { id: 420, name: '姜慧芳', no: '20260518001', gender: 2, phone: '15988157937', idCard: '440401200712083928', isCollege: 1, address: '湖北省武汉市', degree: 3, graduationDate: '2025-12-23', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 14:43:37' },
  { id: 421, name: '黄健', no: '20260518002', gender: 1, phone: '13727021648', idCard: '510201200702141206', isCollege: 1, address: '辽宁省抚顺市', degree: 3, graduationDate: '2025-12-14', clazzId: 18, violationCount: 1, violationScore: 1, updateTime: '2026-05-08 10:32:55' },
  { id: 422, name: '叶佳怡', no: '20260518003', gender: 2, phone: '15291015767', idCard: '440401200104234722', isCollege: 1, address: '湖北省荆州市', degree: 4, graduationDate: '2020-06-20', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 17:58:52' },
  { id: 423, name: '许伟', no: '20260518004', gender: 1, phone: '13934750988', idCard: '510301200407116456', isCollege: 1, address: '辽宁省鞍山市', degree: 3, graduationDate: '2022-06-26', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 10:09:02' },
  { id: 424, name: '雷思远', no: '20260518005', gender: 1, phone: '18673244913', idCard: '320301200002122138', isCollege: 1, address: '四川省德阳市', degree: 5, graduationDate: '2020-06-13', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 10:01:38' },
  { id: 425, name: '文博文', no: '20260518006', gender: 1, phone: '18682741176', idCard: '510201200701124124', isCollege: 0, address: '山东省淄博市', degree: 2, graduationDate: '2024-07-28', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 09:22:51' },
  { id: 426, name: '徐波', no: '20260518007', gender: 1, phone: '15906185380', idCard: '110101200306093296', isCollege: 1, address: '重庆市渝中区', degree: 3, graduationDate: '2021-12-26', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 11:43:12' },
  { id: 427, name: '殷霞', no: '20260518008', gender: 2, phone: '13706178932', idCard: '110102200705056496', isCollege: 0, address: '福建省龙岩市', degree: 2, graduationDate: '2024-12-12', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 11:40:22' },
  { id: 428, name: '于清雅', no: '20260518009', gender: 2, phone: '15987413146', idCard: '510101200105225361', isCollege: 1, address: '山东省临沂市', degree: 5, graduationDate: '2020-07-30', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 13:42:07' },
  { id: 429, name: '蓝思雨', no: '20260518010', gender: 2, phone: '15883608545', idCard: '440401200208206766', isCollege: 1, address: '北京市通州区', degree: 4, graduationDate: '2021-12-17', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 08:17:31' },
  { id: 430, name: '苗圣杰', no: '20260518011', gender: 1, phone: '15295298006', idCard: '110103200404195581', isCollege: 1, address: '重庆市渝中区', degree: 3, graduationDate: '2021-12-16', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 16:13:23' },
  { id: 431, name: '何博文', no: '20260518012', gender: 1, phone: '13700081867', idCard: '110102200303122440', isCollege: 1, address: '福建省龙岩市', degree: 4, graduationDate: '2022-07-16', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 11:02:17' },
  { id: 432, name: '霍浩然', no: '20260518013', gender: 1, phone: '15092196394', idCard: '440101200802036804', isCollege: 0, address: '北京市海淀区', degree: 2, graduationDate: '2025-12-23', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 11:06:16' },
  { id: 433, name: '鲍美玲', no: '20260518014', gender: 2, phone: '18807658173', idCard: '110101200409096375', isCollege: 1, address: '福建省厦门市', degree: 3, graduationDate: '2022-07-27', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 09:41:19' },
  { id: 434, name: '尤晓彤', no: '20260518015', gender: 2, phone: '18897893074', idCard: '440401200904284520', isCollege: 0, address: '河北省保定市', degree: 2, graduationDate: '2026-12-17', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 17:38:26' },
  { id: 435, name: '邹天磊', no: '20260518016', gender: 1, phone: '18688116162', idCard: '110101200209162812', isCollege: 1, address: '湖北省襄阳市', degree: 4, graduationDate: '2021-12-17', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 09:02:56' },
  { id: 436, name: '郝娜', no: '20260518017', gender: 2, phone: '13964485959', idCard: '110106200412282483', isCollege: 1, address: '北京市通州区', degree: 4, graduationDate: '2024-07-22', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 13:33:38' },
  { id: 437, name: '殷春梅', no: '20260518018', gender: 2, phone: '13627104331', idCard: '510401200603177510', isCollege: 1, address: '湖北省襄阳市', degree: 3, graduationDate: '2025-07-10', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 17:10:04' },
  { id: 438, name: '汪梦瑶', no: '20260518019', gender: 2, phone: '15264883192', idCard: '110104200704093424', isCollege: 1, address: '四川省德阳市', degree: 3, graduationDate: '2025-07-28', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 10:51:33' },
  { id: 439, name: '马雅文', no: '20260518020', gender: 2, phone: '13833192227', idCard: '110101200312285102', isCollege: 1, address: '广东省深圳市', degree: 4, graduationDate: '2023-12-25', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 15:27:42' },
  { id: 440, name: '韦雪梅', no: '20260518021', gender: 2, phone: '15058193242', idCard: '440401200607138774', isCollege: 0, address: '湖北省黄石市', degree: 2, graduationDate: '2024-12-25', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 16:57:27' },
  { id: 441, name: '施敏', no: '20260518022', gender: 2, phone: '15920375830', idCard: '320401200012145154', isCollege: 1, address: '广东省东莞市', degree: 5, graduationDate: '2020-12-27', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 08:38:17' },
  { id: 442, name: '毛志远', no: '20260518023', gender: 1, phone: '18672781050', idCard: '110105200505212216', isCollege: 1, address: '浙江省台州市', degree: 3, graduationDate: '2022-12-10', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 09:03:28' },
  { id: 443, name: '鲁杰', no: '20260518024', gender: 1, phone: '13695806601', idCard: '320101200611208241', isCollege: 1, address: '重庆市江北区', degree: 3, graduationDate: '2025-06-20', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 08:17:38' },
  { id: 444, name: '阮致远', no: '20260518025', gender: 1, phone: '15219711121', idCard: '110106200505095902', isCollege: 1, address: '湖北省襄阳市', degree: 4, graduationDate: '2025-07-13', clazzId: 18, violationCount: 0, violationScore: 0, updateTime: '2026-05-08 11:40:23' },
  { id: 445, name: '段煜城', no: '20260419001', gender: 1, phone: '15824295633', idCard: '320301200612253244', isCollege: 1, address: '北京市顺义区', degree: 3, graduationDate: '2025-06-19', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 12:05:31' },
  { id: 446, name: '余慧芳', no: '20260419002', gender: 2, phone: '15093654358', idCard: '510401200211224183', isCollege: 1, address: '山东省青岛市', degree: 4, graduationDate: '2020-06-28', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 15:16:02' },
  { id: 447, name: '常梓豪', no: '20260419003', gender: 1, phone: '13851502675', idCard: '440101200210111254', isCollege: 1, address: '重庆市万州区', degree: 4, graduationDate: '2021-12-22', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 16:11:48' },
  { id: 448, name: '贺瑞霖', no: '20260419004', gender: 1, phone: '15976403816', idCard: '440401200212134969', isCollege: 1, address: '湖北省荆州市', degree: 4, graduationDate: '2021-06-18', clazzId: 19, violationCount: 3, violationScore: 3, updateTime: '2026-04-12 12:56:38' },
  { id: 449, name: '龚子豪', no: '20260419005', gender: 1, phone: '13670232441', idCard: '110106200801033361', isCollege: 0, address: '浙江省嘉兴市', degree: 2, graduationDate: '2026-06-21', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 10:43:35' },
  { id: 450, name: '赵诗涵', no: '20260419006', gender: 2, phone: '18631625265', idCard: '320401200611136968', isCollege: 0, address: '重庆市江北区', degree: 2, graduationDate: '2025-06-25', clazzId: 19, violationCount: 2, violationScore: 10, updateTime: '2026-04-12 08:14:56' },
  { id: 451, name: '夏刚', no: '20260419007', gender: 1, phone: '18630346156', idCard: '110106200710206244', isCollege: 1, address: '广东省深圳市', degree: 3, graduationDate: '2025-06-30', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 15:02:16' },
  { id: 452, name: '施娜', no: '20260419008', gender: 2, phone: '13825298670', idCard: '510201200508266604', isCollege: 1, address: '重庆市江北区', degree: 4, graduationDate: '2023-07-13', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 09:38:51' },
  { id: 453, name: '邬慧芳', no: '20260419009', gender: 2, phone: '13920594389', idCard: '510101200106046074', isCollege: 1, address: '山东省淄博市', degree: 4, graduationDate: '2020-07-27', clazzId: 19, violationCount: 2, violationScore: 8, updateTime: '2026-04-12 13:03:56' },
  { id: 454, name: '戚佳怡', no: '20260419010', gender: 2, phone: '18654091508', idCard: '440301200709093218', isCollege: 1, address: '山东省济南市', degree: 3, graduationDate: '2024-07-21', clazzId: 19, violationCount: 3, violationScore: 3, updateTime: '2026-04-12 15:27:57' },
  { id: 455, name: '方春梅', no: '20260419011', gender: 2, phone: '13691681546', idCard: '440301200310150241', isCollege: 1, address: '湖北省武汉市', degree: 3, graduationDate: '2020-06-20', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 14:07:50' },
  { id: 456, name: '伍健', no: '20260419012', gender: 1, phone: '18842480962', idCard: '320401200104234063', isCollege: 1, address: '浙江省宁波市', degree: 4, graduationDate: '2020-07-28', clazzId: 19, violationCount: 2, violationScore: 3, updateTime: '2026-04-12 12:17:29' },
  { id: 457, name: '蒋琳', no: '20260419013', gender: 2, phone: '18895867805', idCard: '440101200402205572', isCollege: 1, address: '浙江省台州市', degree: 4, graduationDate: '2023-12-29', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 15:13:34' },
  { id: 458, name: '梁浩然', no: '20260419014', gender: 1, phone: '15054457702', idCard: '110106200802219596', isCollege: 0, address: '河北省保定市', degree: 1, graduationDate: '2026-12-21', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 08:48:18' },
  { id: 459, name: '陶婷婷', no: '20260419015', gender: 2, phone: '15822686536', idCard: '320301200602045515', isCollege: 0, address: '河北省邢台市', degree: 2, graduationDate: '2024-06-16', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 16:25:14' },
  { id: 460, name: '郝春梅', no: '20260419016', gender: 2, phone: '13616966630', idCard: '320201200103132998', isCollege: 1, address: '湖北省襄阳市', degree: 5, graduationDate: '2020-06-27', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 17:36:46' },
  { id: 461, name: '龚敏', no: '20260419017', gender: 2, phone: '15083275327', idCard: '320101200311165241', isCollege: 1, address: '北京市顺义区', degree: 3, graduationDate: '2022-06-21', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 11:36:29' },
  { id: 462, name: '姜妙音', no: '20260419018', gender: 2, phone: '13771006876', idCard: '110103199808176481', isCollege: 1, address: '湖北省宜昌市', degree: 6, graduationDate: '2020-06-29', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 17:41:34' },
  { id: 463, name: '贺云飞', no: '20260419019', gender: 1, phone: '18661124912', idCard: '440201200712256523', isCollege: 0, address: '福建省龙岩市', degree: 2, graduationDate: '2024-07-22', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 11:16:06' },
  { id: 464, name: '毛清欣', no: '20260419020', gender: 2, phone: '15894902284', idCard: '110101200306103595', isCollege: 1, address: '浙江省湖州市', degree: 4, graduationDate: '2023-07-20', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 12:45:10' },
  { id: 465, name: '殷清荷', no: '20260419021', gender: 2, phone: '13839429045', idCard: '510301200603208679', isCollege: 1, address: '重庆市渝中区', degree: 3, graduationDate: '2024-07-18', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 13:41:09' },
  { id: 466, name: '常慧芳', no: '20260419022', gender: 2, phone: '15934332491', idCard: '320101200109165779', isCollege: 1, address: '北京市朝阳区', degree: 5, graduationDate: '2020-07-22', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 08:53:47' },
  { id: 467, name: '钟飞', no: '20260419023', gender: 1, phone: '15010798334', idCard: '110106201006173372', isCollege: 0, address: '福建省龙岩市', degree: 1, graduationDate: '2026-07-27', clazzId: 19, violationCount: 3, violationScore: 5, updateTime: '2026-04-12 16:17:05' },
  { id: 468, name: '林勇', no: '20260419024', gender: 1, phone: '18618051371', idCard: '510101200801071731', isCollege: 0, address: '辽宁省抚顺市', degree: 2, graduationDate: '2025-06-28', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 11:38:31' },
  { id: 469, name: '康芳', no: '20260419025', gender: 2, phone: '18604694725', idCard: '510301200212157844', isCollege: 1, address: '重庆市万州区', degree: 5, graduationDate: '2021-06-28', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 16:15:21' },
  { id: 470, name: '梁梦瑶', no: '20260419026', gender: 2, phone: '13621641758', idCard: '110106200503163133', isCollege: 1, address: '浙江省嘉兴市', degree: 4, graduationDate: '2023-07-26', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 12:20:49' },
  { id: 471, name: '沈妙音', no: '20260419027', gender: 2, phone: '13692587964', idCard: '320201200111054745', isCollege: 1, address: '山东省青岛市', degree: 4, graduationDate: '2020-06-16', clazzId: 19, violationCount: 2, violationScore: 6, updateTime: '2026-04-12 13:28:19' },
  { id: 472, name: '康思雨', no: '20260419028', gender: 2, phone: '13833445056', idCard: '440301200901145883', isCollege: 0, address: '浙江省温州市', degree: 1, graduationDate: '2026-12-14', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 17:32:28' },
  { id: 473, name: '沈婷', no: '20260419029', gender: 2, phone: '15899601054', idCard: '510401200412195741', isCollege: 1, address: '浙江省宁波市', degree: 3, graduationDate: '2022-06-22', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 09:20:49' },
  { id: 474, name: '万霞', no: '20260419030', gender: 2, phone: '15048840215', idCard: '440201200104187325', isCollege: 1, address: '湖北省荆州市', degree: 4, graduationDate: '2020-07-17', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 15:23:21' },
  { id: 475, name: '梁嘉懿', no: '20260419031', gender: 1, phone: '13880850960', idCard: '510301200503045874', isCollege: 1, address: '山东省潍坊市', degree: 4, graduationDate: '2025-07-23', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 09:47:04' },
  { id: 476, name: '齐涛', no: '20260419032', gender: 1, phone: '18847725129', idCard: '440101200510157860', isCollege: 1, address: '河北省沧州市', degree: 4, graduationDate: '2025-12-16', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 12:00:39' },
  { id: 477, name: '孙芳', no: '20260419033', gender: 2, phone: '13795923234', idCard: '110106200304191089', isCollege: 1, address: '浙江省湖州市', degree: 4, graduationDate: '2023-07-27', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 08:49:08' },
  { id: 478, name: '文婷', no: '20260419034', gender: 2, phone: '13735027160', idCard: '510101200611073607', isCollege: 1, address: '山东省烟台市', degree: 3, graduationDate: '2023-07-15', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 11:13:49' },
  { id: 479, name: '顾娟雨', no: '20260419035', gender: 2, phone: '15963318574', idCard: '510301199802061700', isCollege: 1, address: '辽宁省鞍山市', degree: 5, graduationDate: '2020-06-25', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 14:25:54' },
  { id: 480, name: '任子轩', no: '20260419036', gender: 1, phone: '18870450232', idCard: '110101199911102822', isCollege: 1, address: '重庆市万州区', degree: 5, graduationDate: '2020-12-12', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 08:03:38' },
  { id: 481, name: '程文昊', no: '20260419037', gender: 1, phone: '13651207346', idCard: '440201200403144950', isCollege: 1, address: '江苏省南通市', degree: 3, graduationDate: '2021-06-26', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 13:01:56' },
  { id: 482, name: '周霞', no: '20260419038', gender: 2, phone: '15931611776', idCard: '510401200910247290', isCollege: 0, address: '河北省石家庄市', degree: 1, graduationDate: '2026-06-15', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 15:57:57' },
  { id: 483, name: '朱晓燕', no: '20260419039', gender: 2, phone: '13638223116', idCard: '320401200311239133', isCollege: 1, address: '辽宁省大连市', degree: 3, graduationDate: '2020-07-25', clazzId: 19, violationCount: 0, violationScore: 0, updateTime: '2026-04-12 12:21:45' },
  { id: 484, name: '高红', no: '20260320001', gender: 2, phone: '13720203265', idCard: '110101200610249775', isCollege: 1, address: '重庆市渝中区', degree: 3, graduationDate: '2023-12-22', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 17:25:28' },
  { id: 485, name: '汤瑞霖', no: '20260320002', gender: 1, phone: '15978715841', idCard: '440201200311256082', isCollege: 1, address: '江苏省无锡市', degree: 4, graduationDate: '2023-07-20', clazzId: 20, violationCount: 2, violationScore: 2, updateTime: '2026-03-14 09:35:45' },
  { id: 486, name: '朱晓萌', no: '20260320003', gender: 2, phone: '13703589298', idCard: '510301200509060858', isCollege: 1, address: '江苏省南通市', degree: 4, graduationDate: '2024-12-16', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 16:10:23' },
  { id: 487, name: '蒋一鸣', no: '20260320004', gender: 1, phone: '13740646867', idCard: '510101200104275240', isCollege: 1, address: '辽宁省抚顺市', degree: 4, graduationDate: '2021-06-27', clazzId: 20, violationCount: 3, violationScore: 9, updateTime: '2026-03-14 12:13:59' },
  { id: 488, name: '王云浩', no: '20260320005', gender: 1, phone: '13735134261', idCard: '110105200407263724', isCollege: 1, address: '山东省临沂市', degree: 4, graduationDate: '2022-12-23', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 08:40:07' },
  { id: 489, name: '于玲', no: '20260320006', gender: 2, phone: '13615406417', idCard: '440401200411159274', isCollege: 1, address: '辽宁省抚顺市', degree: 4, graduationDate: '2023-06-27', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 09:05:46' },
  { id: 490, name: '陶清雅', no: '20260320007', gender: 2, phone: '15056451017', idCard: '320201200207029739', isCollege: 1, address: '四川省德阳市', degree: 4, graduationDate: '2022-06-18', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 12:06:49' },
  { id: 491, name: '齐语嫣', no: '20260320008', gender: 2, phone: '15211359966', idCard: '110102200311135779', isCollege: 1, address: '辽宁省沈阳市', degree: 3, graduationDate: '2020-12-13', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 08:25:52' },
  { id: 492, name: '董敏', no: '20260320009', gender: 2, phone: '15953470574', idCard: '110106200802103885', isCollege: 0, address: '四川省德阳市', degree: 2, graduationDate: '2026-06-24', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 13:49:52' },
  { id: 493, name: '邓晓刚', no: '20260320010', gender: 1, phone: '13965972634', idCard: '510201200309245575', isCollege: 1, address: '河北省沧州市', degree: 3, graduationDate: '2020-07-19', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 10:20:01' },
  { id: 494, name: '孔昊天', no: '20260320011', gender: 1, phone: '13931196425', idCard: '510401200105255626', isCollege: 1, address: '山东省临沂市', degree: 4, graduationDate: '2021-12-15', clazzId: 20, violationCount: 3, violationScore: 14, updateTime: '2026-03-14 12:39:36' },
  { id: 495, name: '韦波', no: '20260320012', gender: 1, phone: '13733732043', idCard: '110101200803229776', isCollege: 0, address: '广东省惠州市', degree: 1, graduationDate: '2026-06-25', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 17:12:26' },
  { id: 496, name: '邓思远', no: '20260320013', gender: 1, phone: '15935851253', idCard: '510401200212099218', isCollege: 1, address: '山东省烟台市', degree: 4, graduationDate: '2022-07-18', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 16:20:06' },
  { id: 497, name: '郭文博', no: '20260320014', gender: 1, phone: '18679612087', idCard: '510401200104150572', isCollege: 1, address: '浙江省台州市', degree: 4, graduationDate: '2020-12-11', clazzId: 20, violationCount: 2, violationScore: 2, updateTime: '2026-03-14 12:36:16' },
  { id: 498, name: '贾泽宇', no: '20260320015', gender: 1, phone: '15853986289', idCard: '440101200407070905', isCollege: 1, address: '福建省龙岩市', degree: 4, graduationDate: '2024-07-19', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 09:39:04' },
  { id: 499, name: '林娜', no: '20260320016', gender: 2, phone: '13951169666', idCard: '510201200303272521', isCollege: 1, address: '浙江省湖州市', degree: 3, graduationDate: '2020-06-30', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 10:45:27' },
  { id: 500, name: '郝雪', no: '20260320017', gender: 2, phone: '15040908051', idCard: '110106200406210800', isCollege: 1, address: '浙江省杭州市', degree: 4, graduationDate: '2024-06-20', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 12:01:51' },
  { id: 501, name: '崔婷', no: '20260320018', gender: 2, phone: '13695927282', idCard: '510101200608060908', isCollege: 0, address: '河北省沧州市', degree: 2, graduationDate: '2025-06-21', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 09:51:59' },
  { id: 502, name: '贺妙娟', no: '20260320019', gender: 2, phone: '18686718153', idCard: '440201200402162373', isCollege: 1, address: '辽宁省鞍山市', degree: 4, graduationDate: '2022-12-14', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 08:22:03' },
  { id: 503, name: '凌清雅', no: '20260320020', gender: 2, phone: '15288683452', idCard: '510101200209033466', isCollege: 1, address: '福建省莆田市', degree: 5, graduationDate: '2021-12-20', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 09:31:01' },
  { id: 504, name: '沈晓燕', no: '20260320021', gender: 2, phone: '13714998250', idCard: '510401200308260046', isCollege: 1, address: '福建省福州市', degree: 4, graduationDate: '2022-12-11', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 16:03:52' },
  { id: 505, name: '钟雨桐', no: '20260320022', gender: 2, phone: '13751373990', idCard: '110102200811236314', isCollege: 0, address: '浙江省宁波市', degree: 2, graduationDate: '2025-06-13', clazzId: 20, violationCount: 1, violationScore: 3, updateTime: '2026-03-14 10:24:52' },
  { id: 506, name: '柳辉泽', no: '20260320023', gender: 1, phone: '15860666437', idCard: '320301200507229060', isCollege: 1, address: '四川省绵阳市', degree: 3, graduationDate: '2024-12-30', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 15:08:42' },
  { id: 507, name: '陈浩晓', no: '20260320024', gender: 1, phone: '15849411631', idCard: '510401200606067328', isCollege: 0, address: '四川省南充市', degree: 2, graduationDate: '2025-07-22', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 15:30:06' },
  { id: 508, name: '魏磊', no: '20260320025', gender: 1, phone: '15208335090', idCard: '110105201004145425', isCollege: 0, address: '江苏省常州市', degree: 2, graduationDate: '2026-07-24', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 08:25:24' },
  { id: 509, name: '龚建国', no: '20260320026', gender: 1, phone: '13798482285', idCard: '110102200606221168', isCollege: 1, address: '浙江省杭州市', degree: 3, graduationDate: '2025-07-10', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 17:46:10' },
  { id: 510, name: '柳玲妙', no: '20260320027', gender: 2, phone: '13898107964', idCard: '440301200401197379', isCollege: 1, address: '河北省保定市', degree: 3, graduationDate: '2021-07-28', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 15:30:58' },
  { id: 511, name: '汤博文', no: '20260320028', gender: 1, phone: '13864207683', idCard: '440301200511242536', isCollege: 1, address: '江苏省无锡市', degree: 3, graduationDate: '2022-07-18', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 14:29:46' },
  { id: 512, name: '贺婷婷', no: '20260320029', gender: 2, phone: '13793957865', idCard: '320401200403243627', isCollege: 1, address: '广东省惠州市', degree: 3, graduationDate: '2023-06-17', clazzId: 20, violationCount: 3, violationScore: 8, updateTime: '2026-03-14 12:57:53' },
  { id: 513, name: '郑慧', no: '20260320030', gender: 2, phone: '13769249269', idCard: '320101200411132657', isCollege: 1, address: '浙江省杭州市', degree: 4, graduationDate: '2024-07-15', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 10:48:59' },
  { id: 514, name: '鲁紫涵', no: '20260320031', gender: 2, phone: '15915532341', idCard: '440201200511049597', isCollege: 1, address: '北京市海淀区', degree: 4, graduationDate: '2023-06-10', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 10:18:19' },
  { id: 515, name: '胡宇轩', no: '20260320032', gender: 1, phone: '15074312710', idCard: '110105200107046767', isCollege: 1, address: '江苏省徐州市', degree: 5, graduationDate: '2020-12-23', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 08:37:44' },
  { id: 516, name: '贺晓琳', no: '20260320033', gender: 2, phone: '13922946213', idCard: '440101201008224159', isCollege: 0, address: '河北省唐山市', degree: 2, graduationDate: '2026-07-20', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 15:01:39' },
  { id: 517, name: '吕慧芳', no: '20260320034', gender: 2, phone: '15847650471', idCard: '440101200809018029', isCollege: 0, address: '北京市石景山区', degree: 2, graduationDate: '2026-07-15', clazzId: 20, violationCount: 3, violationScore: 1, updateTime: '2026-03-14 12:24:12' },
  { id: 518, name: '鲍妙秀', no: '20260320035', gender: 2, phone: '15948374417', idCard: '110103200306265810', isCollege: 1, address: '湖北省宜昌市', degree: 4, graduationDate: '2023-07-23', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 09:15:04' },
  { id: 519, name: '柳勇', no: '20260320036', gender: 1, phone: '13697519102', idCard: '320101200202011211', isCollege: 1, address: '辽宁省沈阳市', degree: 5, graduationDate: '2021-06-20', clazzId: 20, violationCount: 3, violationScore: 4, updateTime: '2026-03-14 11:03:45' },
  { id: 520, name: '史志强', no: '20260320037', gender: 1, phone: '15207280123', idCard: '320301200912162893', isCollege: 0, address: '浙江省温州市', degree: 2, graduationDate: '2026-12-15', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 09:12:11' },
  { id: 521, name: '邱琳', no: '20260320038', gender: 2, phone: '18845380442', idCard: '110103200105200175', isCollege: 1, address: '四川省绵阳市', degree: 4, graduationDate: '2020-12-30', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 08:39:48' },
  { id: 522, name: '褚妙音', no: '20260320039', gender: 2, phone: '15219457575', idCard: '510201200512224758', isCollege: 1, address: '湖北省十堰市', degree: 4, graduationDate: '2023-07-28', clazzId: 20, violationCount: 0, violationScore: 0, updateTime: '2026-03-14 11:14:37' },
]

// ==================== 初始仿真资源数据 ====================
const INITIAL_DEPTS = [
  { id: 4, name: '哔哩哔哩', url: 'https://www.bilibili.com/', filePath: '', fileName: '', updateTime: '2026-05-20 23:22:58' },
  { id: 5, name: '请进', url: '', filePath: '0b484fe806574ee18951e04e70e2c40b.pptx', fileName: '张伟PPT.pptx', updateTime: '2026-05-20 23:23:30' },
  { id: 6, name: '如庭仙乐耳占明', url: '', filePath: 'd1dc62c2012849199b630050a129c62c.jpg', fileName: '微信图片_20260519194328_26_2.jpg', updateTime: '2026-05-20 23:28:05' },
  { id: 7, name: '盛情邀请', url: 'https://www.bilibili.com/video/BV1yM4m1Z76e/?spm_id_from=333.788.recommend_more_video.1&trackid=web_related_0.router-related-2479604-5tzfh.1779291000549.269', filePath: '17fda02cfb974f6ab22602e1fbcfc810.jpg', fileName: '微信图片_20260520232730_29_2.jpg', updateTime: '2026-05-20 23:30:39' },
]

// ==================== 可变的运行时状态（会话内 CRUD） ====================
let emps = JSON.parse(JSON.stringify(INITIAL_EMPS))
let clazzs = JSON.parse(JSON.stringify(INITIAL_CLAZZS))
let students = JSON.parse(JSON.stringify(INITIAL_STUDENTS))
let depts = JSON.parse(JSON.stringify(INITIAL_DEPTS))

let nextEmpId = 18
let nextClazzId = 21
let nextStudentId = 523
let nextDeptId = 8

const empName = (id) => { const e = emps.find(x => x.id === id); return e ? e.name : '' }
const clazzNameById = (id) => { const c = clazzs.find(x => x.id === id); return c ? c.name : '' }

const computeEmpExtras = (empId) => {
  const myClazzs = clazzs.filter(c => c.masterId === empId)
  const clazzNames = myClazzs.map(c => c.name).join('、')
  const totalStudents = students.filter(s => myClazzs.some(c => c.id === s.clazzId)).length
  return { clazzNames, totalStudents }
}

const enrichClazz = (c) => ({
  ...c,
  masterName: empName(c.masterId),
  status: c.endDate >= today() ? '在读' : '已结课'
})

const enrichStudent = (s) => ({
  ...s,
  clazzName: clazzNameById(s.clazzId),
  masterName: empName((clazzs.find(c => c.id === s.clazzId) || {}).masterId)
})

const enrichEmp = (e) => ({ ...e, ...computeEmpExtras(e.id) })

// ==================== URL 解析 ====================

function parseUrl(url) {
  const q = {}
  const idx = url.indexOf('?')
  if (idx === -1) return { path: url, query: q }
  const search = url.substring(idx + 1)
  search.split('&').forEach(pair => {
    const [k, v] = pair.split('=')
    q[decodeURIComponent(k)] = decodeURIComponent(v || '')
  })
  return { path: url.substring(0, idx), query: q }
}

function parseBody(config) {
  if (!config.data) return {}
  if (typeof config.data === 'string') return JSON.parse(config.data)
  if (config.data.get) {
    // FormData
    const obj = {}
    config.data.forEach((val, key) => { obj[key] = val })
    return obj
  }
  return config.data
}

// ==================== 请求路由 ====================

function handleRequest(config) {
  const method = (config.method || 'get').toLowerCase()
  let url = config.url || ''
  // 去掉可能的 /api 前缀和 baseURL
  url = url.replace(/^\/api/, '')

  const { path, query } = parseUrl(url)

  // ---- EMP 教师 ----
  // 管理员账号不参与教师管理，所有 emp 查询和操作均排除管理员
  if (path === '/emps' && method === 'get') {
    let list = emps.filter(e => e.username !== 'admin').map(enrichEmp)
    if (query.name) list = list.filter(e => filterByText(e.name, query.name))
    if (query.gender) list = list.filter(e => e.gender === Number(query.gender))
    const page = Number(query.page) || 1
    const pageSize = Number(query.pageSize) || 10
    return paginate(list, page, pageSize)
  }
  if (path === '/emps/list' && method === 'get') {
    return emps.filter(e => e.username !== 'admin').map(enrichEmp)
  }
  if (/^\/emps\/\d+$/.test(path) && method === 'get') {
    const id = Number(path.split('/').pop())
    const e = emps.find(x => x.id === id && x.username !== 'admin')
    return e ? enrichEmp(e) : null
  }
  if (path === '/emps' && method === 'post') {
    const body = parseBody(config)
    if ((body.username || '').trim() === 'admin') {
      return { _error: true, msg: '不能创建管理员账号' }
    }
    emps.push({ id: nextEmpId++, username: body.username || '', name: body.name || '', gender: body.gender || 1, phone: body.phone || '', job: body.job || 1, updateTime: now() })
    return null
  }
  if (path === '/emps' && method === 'put') {
    const body = parseBody(config)
    const idx = emps.findIndex(x => x.id === body.id)
    if (idx !== -1 && emps[idx].username === 'admin') {
      return { _error: true, msg: '不能修改管理员账号' }
    }
    if (idx !== -1) emps[idx] = { ...emps[idx], ...body, updateTime: now() }
    return null
  }
  if (path === '/emps' && method === 'delete') {
    const ids = (query.ids || '').split(',').map(Number)
    const adminEmp = emps.find(e => e.username === 'admin')
    if (adminEmp && ids.includes(adminEmp.id)) {
      return { _error: true, msg: '不能删除管理员账号' }
    }
    emps = emps.filter(e => !ids.includes(e.id))
    return null
  }

  // ---- CLAZZ 班级 ----
  if (path === '/clazzs' && method === 'get') {
    let list = clazzs.map(enrichClazz)
    if (query.name) list = list.filter(c => filterByText(c.name, query.name))
    if (query.masterId) list = list.filter(c => c.masterId === Number(query.masterId))
    if (query.begin) list = list.filter(c => c.beginDate >= query.begin)
    if (query.end) list = list.filter(c => c.endDate <= query.end)
    if (query.page) {
      return paginate(list, Number(query.page) || 1, Number(query.pageSize) || 10)
    }
    return paginate(list, 1, Math.max(list.length, 1))
  }
  if (path === '/clazzs/list' && method === 'get') {
    return clazzs.map(c => ({ id: c.id, name: c.name }))
  }
  if (/^\/clazzs\/\d+$/.test(path) && method === 'get') {
    const id = Number(path.split('/').pop())
    const c = clazzs.find(x => x.id === id)
    return c ? enrichClazz(c) : null
  }
  if (path === '/clazzs' && method === 'post') {
    const body = parseBody(config)
    clazzs.push({ id: nextClazzId++, name: body.name || '', room: body.room || '', beginDate: body.beginDate || '', endDate: body.endDate || '', subject: body.subject || 1, masterId: body.masterId || null, updateTime: now() })
    return null
  }
  if (path === '/clazzs' && method === 'put') {
    const body = parseBody(config)
    const idx = clazzs.findIndex(x => x.id === body.id)
    if (idx !== -1) clazzs[idx] = { ...clazzs[idx], ...body, updateTime: now() }
    return null
  }
  if (/^\/clazzs\/\d+$/.test(path) && method === 'delete') {
    clazzs = clazzs.filter(c => c.id !== Number(path.split('/').pop()))
    return null
  }

  // ---- STUDENT 学员 ----
  if (path === '/students' && method === 'get') {
    let list = students.map(enrichStudent)
    if (query.name) list = list.filter(s => filterByText(s.name, query.name))
    if (query.degree) list = list.filter(s => s.degree === Number(query.degree))
    if (query.clazzId) list = list.filter(s => s.clazzId === Number(query.clazzId))
    return paginate(list, Number(query.page) || 1, Number(query.pageSize) || 10)
  }
  if (/^\/students\/\d+$/.test(path) && method === 'get') {
    const s = students.find(x => x.id === Number(path.split('/').pop()))
    return s ? enrichStudent(s) : null
  }
  if (path === '/students' && method === 'post') {
    const body = parseBody(config)
    students.push({ id: nextStudentId++, name: body.name || '', no: body.no || '', gender: body.gender || 1, phone: body.phone || '', idCard: body.idCard || '', isCollege: body.isCollege ?? 0, address: body.address || '', degree: body.degree || 1, graduationDate: body.graduationDate || '', clazzId: body.clazzId || null, violationCount: 0, violationScore: 0, updateTime: now() })
    return null
  }
  if (path === '/students' && method === 'put') {
    const body = parseBody(config)
    const idx = students.findIndex(x => x.id === body.id)
    if (idx !== -1) students[idx] = { ...students[idx], ...body, updateTime: now() }
    return null
  }
  if (/^\/students\/[\d,]+$/.test(path) && method === 'delete') {
    const ids = path.split('/').pop().split(',').map(Number)
    students = students.filter(s => !ids.includes(s.id))
    return null
  }
  if (/^\/students\/violation\/\d+\/\d+$/.test(path) && method === 'put') {
    const parts = path.split('/')
    const id = Number(parts[3])
    const score = Number(parts[4])
    const idx = students.findIndex(x => x.id === id)
    if (idx !== -1) {
      students[idx].violationCount += 1
      students[idx].violationScore += score
      students[idx].updateTime = now()
    }
    return null
  }

  // ---- DEPT 仿真资源 ----
  if (path === '/depts' && method === 'get') {
    return [...depts].sort((a, b) => b.updateTime.localeCompare(a.updateTime))
  }
  if (/^\/depts\/\d+$/.test(path) && method === 'get') {
    return depts.find(x => x.id === Number(path.split('/').pop())) || null
  }
  if (path === '/depts' && method === 'post') {
    const body = parseBody(config)
    const file = body.file
    depts.push({ id: nextDeptId++, name: body.name || '', url: body.url || '', filePath: file ? ('demo_' + Date.now() + '_' + (file.name || '')) : '', fileName: file ? (file.name || '') : '', updateTime: now() })
    return null
  }
  if (path === '/depts' && method === 'put') {
    const body = parseBody(config)
    const idx = depts.findIndex(x => x.id === Number(body.id))
    if (idx !== -1) {
      depts[idx].name = body.name || depts[idx].name
      depts[idx].url = body.url || depts[idx].url
      if (body.keepFile !== 'true' && body.keepFile !== true) {
        depts[idx].filePath = ''
        depts[idx].fileName = ''
      }
      if (body.file && body.file.name) {
        depts[idx].filePath = 'demo_' + Date.now() + '_' + body.file.name
        depts[idx].fileName = body.file.name
      }
      depts[idx].updateTime = now()
    }
    return null
  }
  if (path === '/depts' && method === 'delete') {
    depts = depts.filter(d => d.id !== Number(query.id))
    return null
  }
  if (/^\/depts\/file\//.test(path) && method === 'get') {
    return null
  }

  // ---- REPORT 统计 ----
  if (path === '/report/empJobData' && method === 'get') {
    const names = { 1: '班主任', 2: '讲师', 3: '学工主管', 4: '教研主管', 5: '咨询师' }
    const count = {}
    emps.filter(e => e.username !== 'admin').forEach(e => { count[e.job] = (count[e.job] || 0) + 1 })
    const jobList = [1, 2, 3, 4, 5].map(j => names[j])
    const dataList = [1, 2, 3, 4, 5].map(j => count[j] || 0)
    return { jobList, dataList }
  }
  if (path === '/report/empGenderData' && method === 'get') {
    const filtered = emps.filter(e => e.username !== 'admin')
    return [
      { name: '男', value: filtered.filter(e => e.gender === 1).length },
      { name: '女', value: filtered.filter(e => e.gender === 2).length }
    ]
  }
  if (path === '/report/studentCountData' && method === 'get') {
    const countMap = {}
    students.forEach(s => {
      const name = clazzNameById(s.clazzId)
      countMap[name] = (countMap[name] || 0) + 1
    })
    return {
      clazzList: clazzs.map(c => c.name),
      dataList: clazzs.map(c => countMap[c.name] || 0)
    }
  }
  if (path === '/report/studentDegreeData' && method === 'get') {
    const names = { 1: '初中', 2: '高中', 3: '大专', 4: '本科', 5: '硕士', 6: '博士' }
    const count = {}
    students.forEach(s => { count[s.degree] = (count[s.degree] || 0) + 1 })
    return Object.entries(count).map(([k, v]) => ({ name: names[Number(k)] || '其他', value: v }))
  }

  // ---- LOGIN 兜底 ----
  if (path === '/login' && method === 'post') {
    return { token: 'demo', name: '管理员' }
  }

  return null
}

// ==================== Axios Adapter ====================

export function demoAdapter(config) {
  return new Promise((resolve) => {
    const data = handleRequest(config)
    // 处理模拟后端返回的错误（如尝试操作管理员账号）
    if (data && data._error) {
      resolve({
        data: { code: 0, msg: data.msg || '操作失败', data: null },
        status: 200,
        statusText: 'OK',
        headers: {},
        config: config,
        request: {}
      })
      return
    }
    resolve({
      data: { code: 1, msg: 'success', data },
      status: 200,
      statusText: 'OK',
      headers: {},
      config: config,
      request: {}
    })
  })
}
