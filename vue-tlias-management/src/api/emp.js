import request from '@/utils/request'

//查询教师列表
export const queryPageApi = (name,gender,begin,end,page,pageSize) => request.get(`/emps?name=${name}&gender=${gender}&begin=${begin}&end=${end}&page=${page}&pageSize=${pageSize}`)

//添加教师
export const addEmpApi = (data) => request.post('/emps', data)

//根据ID查询教师信息
export const queryInfoApi = (id) => request.get(`/emps/${id}`)

//修改教师信息
export const updateEmpApi = (data) => request.put('/emps', data)

//删除教师
export const deleteEmpApi = (ids) => request.delete(`/emps?ids=${ids}`)

//查询所有教师
export const queryAllApi = () => request.get(`/emps/list`)
