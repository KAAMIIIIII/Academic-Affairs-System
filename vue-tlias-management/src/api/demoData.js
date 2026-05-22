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

// ==================== 初始员工数据 ====================
// job: 1=班主任 2=讲师 3=学工主管 4=教研主管 5=咨询师
const INITIAL_EMPS = [
  { id: 1, username: 'admin', name: '管理员', gender: 1, phone: '13800000001', job: 3, updateTime: '2025-09-01 08:00:00' },
  { id: 2, username: 'zhangjianguo', name: '张建国', gender: 1, phone: '13812345601', job: 1, updateTime: '2025-09-01 09:30:00' },
  { id: 3, username: 'liminghua', name: '李明华', gender: 2, phone: '13812345602', job: 1, updateTime: '2025-09-01 10:00:00' },
  { id: 4, username: 'wangjiaoshou', name: '王教授', gender: 1, phone: '13812345603', job: 2, updateTime: '2025-09-02 08:30:00' },
  { id: 5, username: 'chenzhuanjia', name: '陈专家', gender: 1, phone: '13812345604', job: 2, updateTime: '2025-09-02 09:00:00' },
  { id: 6, username: 'liuzhuren', name: '刘主任', gender: 2, phone: '13812345605', job: 4, updateTime: '2025-09-02 10:00:00' },
  { id: 7, username: 'zhaolaoshi', name: '赵老师', gender: 2, phone: '13812345606', job: 5, updateTime: '2025-09-03 08:00:00' },
  { id: 8, username: 'zhoujiaoshou', name: '周教授', gender: 1, phone: '13812345607', job: 2, updateTime: '2025-09-03 09:00:00' },
]

// ==================== 初始班级数据 ====================
// subject: 1=Java 2=前端 3=大数据 4=Python 5=Go 6=嵌入式
const INITIAL_CLAZZS = [
  { id: 1, name: '智能温室技术基础班', room: 'A101', beginDate: '2025-09-01', endDate: '2026-06-30', subject: 1, masterId: 2, updateTime: '2025-09-01 08:00:00' },
  { id: 2, name: '农业物联网应用班', room: 'A102', beginDate: '2025-09-01', endDate: '2026-06-30', subject: 2, masterId: 2, updateTime: '2025-09-01 08:30:00' },
  { id: 3, name: '精准农业技术班', room: 'B201', beginDate: '2025-03-01', endDate: '2026-02-28', subject: 3, masterId: 3, updateTime: '2025-03-01 08:00:00' },
  { id: 4, name: '无人机植保技术班', room: 'B202', beginDate: '2025-09-01', endDate: '2026-08-31', subject: 4, masterId: 3, updateTime: '2025-09-01 09:00:00' },
  { id: 5, name: '智慧灌溉系统班', room: 'C301', beginDate: '2025-03-01', endDate: '2026-02-28', subject: 5, masterId: 2, updateTime: '2025-03-01 09:00:00' },
  { id: 6, name: '农业大数据分析班', room: 'C302', beginDate: '2026-03-01', endDate: '2026-12-31', subject: 6, masterId: 3, updateTime: '2026-03-01 08:00:00' },
]

// ==================== 初始学员数据 ====================
// degree: 1=初中 2=高中 3=大专 4=本科 5=硕士 6=博士, isCollege: 0=否 1=是
const INITIAL_STUDENTS = [
  // 智能温室技术基础班 (clazzId=1, masterId=2)
  { id: 1, name: '赵大伟', no: '2025090001', gender: 1, phone: '13910010001', idCard: '110101200103150011', isCollege: 1, address: '北京市海淀区', degree: 4, graduationDate: '2025-06-30', clazzId: 1, violationCount: 0, violationScore: 0, updateTime: '2025-09-01 10:00:00' },
  { id: 2, name: '钱晓芳', no: '2025090002', gender: 2, phone: '13910010002', idCard: '110102200007080022', isCollege: 1, address: '北京市朝阳区', degree: 4, graduationDate: '2025-06-30', clazzId: 1, violationCount: 1, violationScore: 2, updateTime: '2025-09-01 10:30:00' },
  { id: 3, name: '孙志强', no: '2025090003', gender: 1, phone: '13910010003', idCard: '130101199805200013', isCollege: 0, address: '河北省石家庄市', degree: 3, graduationDate: '2024-07-01', clazzId: 1, violationCount: 0, violationScore: 0, updateTime: '2025-09-02 08:00:00' },
  { id: 4, name: '李美玲', no: '2025090004', gender: 2, phone: '13910010004', idCard: '320101199912150024', isCollege: 1, address: '江苏省南京市', degree: 4, graduationDate: '2025-06-30', clazzId: 1, violationCount: 0, violationScore: 0, updateTime: '2025-09-02 09:00:00' },
  { id: 5, name: '周建国', no: '2025090005', gender: 1, phone: '13910010005', idCard: '440101199703080015', isCollege: 0, address: '广东省广州市', degree: 2, graduationDate: '2023-06-30', clazzId: 1, violationCount: 2, violationScore: 5, updateTime: '2025-09-03 08:00:00' },
  { id: 6, name: '吴丽华', no: '2025090006', gender: 2, phone: '13910010006', idCard: '510101200106200026', isCollege: 1, address: '四川省成都市', degree: 4, graduationDate: '2025-06-30', clazzId: 1, violationCount: 0, violationScore: 0, updateTime: '2025-09-03 10:00:00' },
  { id: 7, name: '郑小龙', no: '2025090007', gender: 1, phone: '13910010007', idCard: '420101199511100017', isCollege: 0, address: '湖北省武汉市', degree: 3, graduationDate: '2023-07-01', clazzId: 1, violationCount: 1, violationScore: 3, updateTime: '2025-09-04 08:00:00' },
  { id: 8, name: '王雪梅', no: '2025090008', gender: 2, phone: '13910010008', idCard: '370101200211220028', isCollege: 1, address: '山东省济南市', degree: 4, graduationDate: '2025-06-30', clazzId: 1, violationCount: 0, violationScore: 0, updateTime: '2025-09-04 09:00:00' },
  { id: 9, name: '冯志明', no: '2025090009', gender: 1, phone: '13910010009', idCard: '330101199809090019', isCollege: 0, address: '浙江省杭州市', degree: 2, graduationDate: '2022-06-30', clazzId: 1, violationCount: 0, violationScore: 0, updateTime: '2025-09-05 08:00:00' },
  { id: 10, name: '陈丽丽', no: '2025090010', gender: 2, phone: '13910010010', idCard: '350101200105100020', isCollege: 1, address: '福建省福州市', degree: 5, graduationDate: '2025-06-30', clazzId: 1, violationCount: 0, violationScore: 0, updateTime: '2025-09-05 10:00:00' },
  { id: 11, name: '褚大勇', no: '2025090011', gender: 1, phone: '13910010011', idCard: '210101199612180011', isCollege: 0, address: '辽宁省沈阳市', degree: 3, graduationDate: '2023-07-01', clazzId: 1, violationCount: 1, violationScore: 1, updateTime: '2025-09-06 08:00:00' },
  { id: 12, name: '卫晓燕', no: '2025090012', gender: 2, phone: '13910010012', idCard: '500101200208150022', isCollege: 1, address: '重庆市渝中区', degree: 4, graduationDate: '2025-06-30', clazzId: 1, violationCount: 0, violationScore: 0, updateTime: '2025-09-06 09:00:00' },

  // 农业物联网应用班 (clazzId=2, masterId=2)
  { id: 13, name: '蒋志强', no: '2025090013', gender: 1, phone: '13910020001', idCard: '110103200003150013', isCollege: 1, address: '北京市丰台区', degree: 4, graduationDate: '2025-06-30', clazzId: 2, violationCount: 0, violationScore: 0, updateTime: '2025-09-01 10:00:00' },
  { id: 14, name: '沈慧芳', no: '2025090014', gender: 2, phone: '13910020002', idCard: '110104199907080024', isCollege: 0, address: '北京市通州区', degree: 3, graduationDate: '2024-07-01', clazzId: 2, violationCount: 0, violationScore: 0, updateTime: '2025-09-01 10:30:00' },
  { id: 15, name: '韩明哲', no: '2025090015', gender: 1, phone: '13910020003', idCard: '130201200105200015', isCollege: 1, address: '河北省保定市', degree: 4, graduationDate: '2025-06-30', clazzId: 2, violationCount: 1, violationScore: 2, updateTime: '2025-09-02 08:00:00' },
  { id: 16, name: '杨丽娟', no: '2025090016', gender: 2, phone: '13910020004', idCard: '320201199812150026', isCollege: 0, address: '江苏省苏州市', degree: 3, graduationDate: '2023-07-01', clazzId: 2, violationCount: 0, violationScore: 0, updateTime: '2025-09-02 09:00:00' },
  { id: 17, name: '朱伟强', no: '2025090017', gender: 1, phone: '13910020005', idCard: '440201199703080017', isCollege: 0, address: '广东省深圳市', degree: 2, graduationDate: '2022-06-30', clazzId: 2, violationCount: 0, violationScore: 0, updateTime: '2025-09-03 08:00:00' },
  { id: 18, name: '秦晓萌', no: '2025090018', gender: 2, phone: '13910020006', idCard: '510201200106200028', isCollege: 1, address: '四川省绵阳市', degree: 4, graduationDate: '2025-06-30', clazzId: 2, violationCount: 0, violationScore: 0, updateTime: '2025-09-03 10:00:00' },
  { id: 19, name: '尤海龙', no: '2025090019', gender: 1, phone: '13910020007', idCard: '420201199511100019', isCollege: 0, address: '湖北省宜昌市', degree: 3, graduationDate: '2024-07-01', clazzId: 2, violationCount: 2, violationScore: 6, updateTime: '2025-09-04 08:00:00' },
  { id: 20, name: '许婷婷', no: '2025090020', gender: 2, phone: '13910020008', idCard: '370201200211220020', isCollege: 1, address: '山东省青岛市', degree: 4, graduationDate: '2025-06-30', clazzId: 2, violationCount: 0, violationScore: 0, updateTime: '2025-09-04 09:00:00' },
  { id: 21, name: '何云飞', no: '2025090021', gender: 1, phone: '13910020009', idCard: '330201199809090011', isCollege: 0, address: '浙江省宁波市', degree: 3, graduationDate: '2023-07-01', clazzId: 2, violationCount: 1, violationScore: 1, updateTime: '2025-09-05 08:00:00' },
  { id: 22, name: '吕佳慧', no: '2025090022', gender: 2, phone: '13910020010', idCard: '350201200105100022', isCollege: 1, address: '福建省厦门市', degree: 5, graduationDate: '2025-06-30', clazzId: 2, violationCount: 0, violationScore: 0, updateTime: '2025-09-05 10:00:00' },
  { id: 23, name: '施大鹏', no: '2025090023', gender: 1, phone: '13910020011', idCard: '210201199612180013', isCollege: 0, address: '辽宁省大连市', degree: 2, graduationDate: '2022-06-30', clazzId: 2, violationCount: 0, violationScore: 0, updateTime: '2025-09-06 08:00:00' },
  { id: 24, name: '张雅文', no: '2025090024', gender: 2, phone: '13910020012', idCard: '500201200208150024', isCollege: 1, address: '重庆市江北区', degree: 4, graduationDate: '2025-06-30', clazzId: 2, violationCount: 0, violationScore: 0, updateTime: '2025-09-06 09:00:00' },

  // 精准农业技术班 (clazzId=3, masterId=3)
  { id: 25, name: '孔祥瑞', no: '2025030001', gender: 1, phone: '13910030001', idCard: '110105200103150010', isCollege: 1, address: '北京市昌平区', degree: 4, graduationDate: '2024-06-30', clazzId: 3, violationCount: 0, violationScore: 0, updateTime: '2025-03-01 10:00:00' },
  { id: 26, name: '曹思雨', no: '2025030002', gender: 2, phone: '13910030002', idCard: '110106199907080020', isCollege: 0, address: '北京市大兴区', degree: 3, graduationDate: '2023-07-01', clazzId: 3, violationCount: 0, violationScore: 0, updateTime: '2025-03-01 10:30:00' },
  { id: 27, name: '严志华', no: '2025030003', gender: 1, phone: '13910030003', idCard: '130301199805200010', isCollege: 0, address: '河北省唐山市', degree: 2, graduationDate: '2022-06-30', clazzId: 3, violationCount: 1, violationScore: 3, updateTime: '2025-03-02 08:00:00' },
  { id: 28, name: '华晓琳', no: '2025030004', gender: 2, phone: '13910030004', idCard: '320301199912150020', isCollege: 1, address: '江苏省无锡市', degree: 5, graduationDate: '2024-06-30', clazzId: 3, violationCount: 0, violationScore: 0, updateTime: '2025-03-02 09:00:00' },
  { id: 29, name: '金大伟', no: '2025030005', gender: 1, phone: '13910030005', idCard: '440301199703080010', isCollege: 0, address: '广东省珠海市', degree: 3, graduationDate: '2023-07-01', clazzId: 3, violationCount: 0, violationScore: 0, updateTime: '2025-03-03 08:00:00' },
  { id: 30, name: '魏丽萍', no: '2025030006', gender: 2, phone: '13910030006', idCard: '510301200106200020', isCollege: 1, address: '四川省德阳市', degree: 4, graduationDate: '2024-06-30', clazzId: 3, violationCount: 0, violationScore: 0, updateTime: '2025-03-03 10:00:00' },
  { id: 31, name: '陶明辉', no: '2025030007', gender: 1, phone: '13910030007', idCard: '420301199511100010', isCollege: 0, address: '湖北省黄石市', degree: 2, graduationDate: '2022-06-30', clazzId: 3, violationCount: 2, violationScore: 8, updateTime: '2025-03-04 08:00:00' },
  { id: 32, name: '姜文静', no: '2025030008', gender: 2, phone: '13910030008', idCard: '370301200211220020', isCollege: 1, address: '山东省烟台市', degree: 4, graduationDate: '2024-06-30', clazzId: 3, violationCount: 0, violationScore: 0, updateTime: '2025-03-04 09:00:00' },
  { id: 33, name: '戚海峰', no: '2025030009', gender: 1, phone: '13910030009', idCard: '330301199809090010', isCollege: 0, address: '浙江省温州市', degree: 3, graduationDate: '2023-07-01', clazzId: 3, violationCount: 1, violationScore: 2, updateTime: '2025-03-05 08:00:00' },
  { id: 34, name: '谢佳怡', no: '2025030010', gender: 2, phone: '13910030010', idCard: '350301200105100020', isCollege: 1, address: '福建省泉州市', degree: 4, graduationDate: '2024-06-30', clazzId: 3, violationCount: 0, violationScore: 0, updateTime: '2025-03-05 10:00:00' },

  // 无人机植保技术班 (clazzId=4, masterId=3)
  { id: 35, name: '邹志远', no: '2025090025', gender: 1, phone: '13910040001', idCard: '110107200103150010', isCollege: 1, address: '北京市石景山区', degree: 4, graduationDate: '2025-06-30', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2025-09-01 10:00:00' },
  { id: 36, name: '苏小曼', no: '2025090026', gender: 2, phone: '13910040002', idCard: '110108199907080020', isCollege: 0, address: '北京市房山区', degree: 3, graduationDate: '2023-07-01', clazzId: 4, violationCount: 1, violationScore: 2, updateTime: '2025-09-01 10:30:00' },
  { id: 37, name: '潘志强', no: '2025090027', gender: 1, phone: '13910040003', idCard: '130401200105200010', isCollege: 1, address: '河北省邯郸市', degree: 4, graduationDate: '2025-06-30', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2025-09-02 08:00:00' },
  { id: 38, name: '葛晓芳', no: '2025090028', gender: 2, phone: '13910040004', idCard: '320401199812150020', isCollege: 0, address: '江苏省常州市', degree: 2, graduationDate: '2022-06-30', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2025-09-02 09:00:00' },
  { id: 39, name: '范思哲', no: '2025090029', gender: 1, phone: '13910040005', idCard: '440401200203080010', isCollege: 1, address: '广东省东莞市', degree: 4, graduationDate: '2025-06-30', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2025-09-03 08:00:00' },
  { id: 40, name: '彭丽丽', no: '2025090030', gender: 2, phone: '13910040006', idCard: '510401200106200020', isCollege: 1, address: '四川省宜宾市', degree: 5, graduationDate: '2025-06-30', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2025-09-03 10:00:00' },
  { id: 41, name: '鲁大鹏', no: '2025090031', gender: 1, phone: '13910040007', idCard: '420401199511100010', isCollege: 0, address: '湖北省襄阳市', degree: 3, graduationDate: '2023-07-01', clazzId: 4, violationCount: 2, violationScore: 4, updateTime: '2025-09-04 08:00:00' },
  { id: 42, name: '韦婷婷', no: '2025090032', gender: 2, phone: '13910040008', idCard: '370401200211220020', isCollege: 1, address: '山东省潍坊市', degree: 4, graduationDate: '2025-06-30', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2025-09-04 09:00:00' },
  { id: 43, name: '马志远', no: '2025090033', gender: 1, phone: '13910040009', idCard: '330401199809090010', isCollege: 0, address: '浙江省嘉兴市', degree: 2, graduationDate: '2022-06-30', clazzId: 4, violationCount: 1, violationScore: 1, updateTime: '2025-09-05 08:00:00' },
  { id: 44, name: '苗慧芳', no: '2025090034', gender: 2, phone: '13910040010', idCard: '350401200105100020', isCollege: 1, address: '福建省漳州市', degree: 4, graduationDate: '2025-06-30', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2025-09-05 10:00:00' },
  { id: 45, name: '方海龙', no: '2025090035', gender: 1, phone: '13910040011', idCard: '210401199612180010', isCollege: 0, address: '辽宁省鞍山市', degree: 3, graduationDate: '2023-07-01', clazzId: 4, violationCount: 0, violationScore: 0, updateTime: '2025-09-06 08:00:00' },

  // 智慧灌溉系统班 (clazzId=5, masterId=2)
  { id: 46, name: '任晓刚', no: '2025030011', gender: 1, phone: '13910050001', idCard: '110109200103150010', isCollege: 1, address: '北京市顺义区', degree: 4, graduationDate: '2024-06-30', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2025-03-01 10:00:00' },
  { id: 47, name: '袁春梅', no: '2025030012', gender: 2, phone: '13910050002', idCard: '110110199907080020', isCollege: 0, address: '北京市密云区', degree: 3, graduationDate: '2023-07-01', clazzId: 5, violationCount: 1, violationScore: 3, updateTime: '2025-03-01 10:30:00' },
  { id: 48, name: '柳志明', no: '2025030013', gender: 1, phone: '13910050003', idCard: '130501199805200010', isCollege: 0, address: '河北省邢台市', degree: 2, graduationDate: '2022-06-30', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2025-03-02 08:00:00' },
  { id: 49, name: '鲍丽华', no: '2025030014', gender: 2, phone: '13910050004', idCard: '320501199912150020', isCollege: 1, address: '江苏省徐州市', degree: 4, graduationDate: '2024-06-30', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2025-03-02 09:00:00' },
  { id: 50, name: '史大伟', no: '2025030015', gender: 1, phone: '13910050005', idCard: '440501199703080010', isCollege: 0, address: '广东省佛山市', degree: 3, graduationDate: '2023-07-01', clazzId: 5, violationCount: 1, violationScore: 2, updateTime: '2025-03-03 08:00:00' },
  { id: 51, name: '唐晓燕', no: '2025030016', gender: 2, phone: '13910050006', idCard: '510501200106200020', isCollege: 1, address: '四川省南充市', degree: 5, graduationDate: '2024-06-30', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2025-03-03 10:00:00' },
  { id: 52, name: '费志强', no: '2025030017', gender: 1, phone: '13910050007', idCard: '420501199511100010', isCollege: 0, address: '湖北省荆州市', degree: 2, graduationDate: '2022-06-30', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2025-03-04 08:00:00' },
  { id: 53, name: '廉晓萌', no: '2025030018', gender: 2, phone: '13910050008', idCard: '370501200211220020', isCollege: 1, address: '山东省临沂市', degree: 4, graduationDate: '2024-06-30', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2025-03-04 09:00:00' },
  { id: 54, name: '岑海峰', no: '2025030019', gender: 1, phone: '13910050009', idCard: '330501199809090010', isCollege: 0, address: '浙江省台州市', degree: 3, graduationDate: '2023-07-01', clazzId: 5, violationCount: 2, violationScore: 5, updateTime: '2025-03-05 08:00:00' },
  { id: 55, name: '薛佳慧', no: '2025030020', gender: 2, phone: '13910050010', idCard: '350501200105100020', isCollege: 1, address: '福建省莆田市', degree: 4, graduationDate: '2024-06-30', clazzId: 5, violationCount: 0, violationScore: 0, updateTime: '2025-03-05 10:00:00' },

  // 农业大数据分析班 (clazzId=6, masterId=3)
  { id: 56, name: '雷志远', no: '2026030001', gender: 1, phone: '13910060001', idCard: '110111200103150010', isCollege: 1, address: '北京市怀柔区', degree: 4, graduationDate: '2025-12-31', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-03-01 10:00:00' },
  { id: 57, name: '贺晓芳', no: '2026030002', gender: 2, phone: '13910060002', idCard: '110112199907080020', isCollege: 0, address: '北京市平谷区', degree: 3, graduationDate: '2023-07-01', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-03-01 10:30:00' },
  { id: 58, name: '倪志强', no: '2026030003', gender: 1, phone: '13910060003', idCard: '130601200105200010', isCollege: 1, address: '河北省沧州市', degree: 4, graduationDate: '2025-12-31', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-03-02 08:00:00' },
  { id: 59, name: '汤丽丽', no: '2026030004', gender: 2, phone: '13910060004', idCard: '320601199812150020', isCollege: 0, address: '江苏省南通市', degree: 2, graduationDate: '2022-06-30', clazzId: 6, violationCount: 1, violationScore: 1, updateTime: '2026-03-02 09:00:00' },
  { id: 60, name: '滕伟强', no: '2026030005', gender: 1, phone: '13910060005', idCard: '440601199703080010', isCollege: 0, address: '广东省惠州市', degree: 3, graduationDate: '2023-07-01', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-03-03 08:00:00' },
  { id: 61, name: '殷雪梅', no: '2026030006', gender: 2, phone: '13910060006', idCard: '510601200106200020', isCollege: 1, address: '四川省泸州市', degree: 4, graduationDate: '2025-12-31', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-03-03 10:00:00' },
  { id: 62, name: '罗志远', no: '2026030007', gender: 1, phone: '13910060007', idCard: '420601199511100010', isCollege: 0, address: '湖北省十堰市', degree: 3, graduationDate: '2023-07-01', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-03-04 08:00:00' },
  { id: 63, name: '毕晓琳', no: '2026030008', gender: 2, phone: '13910060008', idCard: '370601200211220020', isCollege: 1, address: '山东省淄博市', degree: 5, graduationDate: '2025-12-31', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-03-04 09:00:00' },
  { id: 64, name: '郝志强', no: '2026030009', gender: 1, phone: '13910060009', idCard: '330601199809090010', isCollege: 0, address: '浙江省湖州市', degree: 2, graduationDate: '2022-06-30', clazzId: 6, violationCount: 1, violationScore: 2, updateTime: '2026-03-05 08:00:00' },
  { id: 65, name: '邬晓萌', no: '2026030010', gender: 2, phone: '13910060010', idCard: '350601200105100020', isCollege: 1, address: '福建省龙岩市', degree: 4, graduationDate: '2025-12-31', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-03-05 10:00:00' },
  { id: 66, name: '安海龙', no: '2026030011', gender: 1, phone: '13910060011', idCard: '210601199612180010', isCollege: 0, address: '辽宁省抚顺市', degree: 3, graduationDate: '2023-07-01', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-03-06 08:00:00' },
  { id: 67, name: '常佳怡', no: '2026030012', gender: 2, phone: '13910060012', idCard: '500601200208150020', isCollege: 1, address: '重庆市万州区', degree: 4, graduationDate: '2025-12-31', clazzId: 6, violationCount: 0, violationScore: 0, updateTime: '2026-03-06 09:00:00' },
]

// ==================== 初始仿真资源数据 ====================
const INITIAL_DEPTS = [
  { id: 1, name: '智能温室仿真系统 v3.2', url: 'https://example.com/greenhouse-sim', filePath: '', fileName: '', updateTime: '2026-01-15 10:30:00' },
  { id: 2, name: '农业物联网实训平台', url: 'https://example.com/iot-platform', filePath: '', fileName: '', updateTime: '2026-01-20 14:00:00' },
  { id: 3, name: '精准农业数据分析工具包', url: 'https://example.com/precision-agri', filePath: 'a1b2c3d4e5.zip', fileName: '精准农业数据分析工具包_v1.0.zip', updateTime: '2026-02-10 09:00:00' },
  { id: 4, name: '无人机植保模拟器 Pro', url: '', filePath: 'f6g7h8i9j0.rar', fileName: '无人机植保模拟器_Pro_v2.1.rar', updateTime: '2026-02-15 16:00:00' },
  { id: 5, name: '智慧灌溉控制系统', url: 'https://example.com/irrigation-ctrl', filePath: '', fileName: '', updateTime: '2026-03-01 08:30:00' },
  { id: 6, name: '土壤监测仿真软件', url: '', filePath: 'k1l2m3n4o5.pdf', fileName: '土壤监测仿真软件_操作手册.pdf', updateTime: '2026-03-10 11:00:00' },
  { id: 7, name: '农业气象数据分析平台', url: 'https://example.com/weather-analytics', filePath: '', fileName: '', updateTime: '2026-04-05 13:00:00' },
  { id: 8, name: '农产品溯源区块链系统', url: 'https://example.com/trace-system', filePath: 'p6q7r8s9t0.docx', fileName: '农产品溯源系统_技术文档.docx', updateTime: '2026-04-20 10:00:00' },
]

// ==================== 可变的运行时状态（会话内 CRUD） ====================
let emps = JSON.parse(JSON.stringify(INITIAL_EMPS))
let clazzs = JSON.parse(JSON.stringify(INITIAL_CLAZZS))
let students = JSON.parse(JSON.stringify(INITIAL_STUDENTS))
let depts = JSON.parse(JSON.stringify(INITIAL_DEPTS))

let nextEmpId = 9
let nextClazzId = 7
let nextStudentId = 68
let nextDeptId = 9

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

  // ---- EMP 员工 ----
  if (path === '/emps' && method === 'get') {
    let list = emps.map(enrichEmp)
    if (query.name) list = list.filter(e => filterByText(e.name, query.name))
    if (query.gender) list = list.filter(e => e.gender === Number(query.gender))
    const page = Number(query.page) || 1
    const pageSize = Number(query.pageSize) || 10
    return paginate(list, page, pageSize)
  }
  if (path === '/emps/list' && method === 'get') {
    return emps.map(enrichEmp)
  }
  if (/^\/emps\/\d+$/.test(path) && method === 'get') {
    const id = Number(path.split('/').pop())
    const e = emps.find(x => x.id === id)
    return e ? enrichEmp(e) : null
  }
  if (path === '/emps' && method === 'post') {
    const body = parseBody(config)
    emps.push({ id: nextEmpId++, username: body.username || '', name: body.name || '', gender: body.gender || 1, phone: body.phone || '', job: body.job || 1, updateTime: now() })
    return null
  }
  if (path === '/emps' && method === 'put') {
    const body = parseBody(config)
    const idx = emps.findIndex(x => x.id === body.id)
    if (idx !== -1) emps[idx] = { ...emps[idx], ...body, updateTime: now() }
    return null
  }
  if (path === '/emps' && method === 'delete') {
    const ids = (query.ids || '').split(',').map(Number)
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
    emps.forEach(e => { count[e.job] = (count[e.job] || 0) + 1 })
    const jobList = [1, 2, 3, 4, 5].map(j => names[j])
    const dataList = [1, 2, 3, 4, 5].map(j => count[j] || 0)
    return { jobList, dataList }
  }
  if (path === '/report/empGenderData' && method === 'get') {
    return [
      { name: '男', value: emps.filter(e => e.gender === 1).length },
      { name: '女', value: emps.filter(e => e.gender === 2).length }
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
