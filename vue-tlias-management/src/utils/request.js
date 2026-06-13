import axios from "axios";
import { ElMessage } from "element-plus";
import router from "../router";
import { demoAdapter } from "@/api/demoData";

// GitHub Pages 部署时无后端，使用模拟数据
const isDemo = window.location.hostname !== "localhost";

//创建axios实例对象
const request = axios.create({
  baseURL: "/api",
  timeout: 600000,
  adapter: isDemo ? demoAdapter : undefined,
});

//axios的请求 request 拦截器, 每次请求获取localStorage中的loginUser, 从中获取到token, 在请求头token中携带到服务端
request.interceptors.request.use((config) => {
  try {
    const loginUser = JSON.parse(localStorage.getItem("loginUser"));
    if (loginUser) {
      config.headers.token = loginUser.token;
    }
  } catch {
    // localStorage 数据损坏时静默处理
  }
  return config;
});

//axios的响应 response 拦截器
request.interceptors.response.use(
  (response) => {
    //成功回调
    return response.data;
  },
  (error) => {
    //失败回调
    //网络错误或超时时无 response，返回通用错误
    if (!error.response) {
      ElMessage.error("网络连接失败，请检查网络");
      return Promise.reject(error);
    }
    //如果响应的状态码为401, 则路由到登录页面
    if (error.response.status === 401) {
      ElMessage.error("登录失效, 请重新登录");
      router.push("/login");
    }
    return Promise.reject(error);
  }
);

export default request;
