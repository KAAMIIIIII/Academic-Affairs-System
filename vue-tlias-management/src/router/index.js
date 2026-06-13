import { createRouter, createWebHashHistory } from "vue-router";

const routes = [
  {
    path: "/",
    component: () => import("@/views/layout/index.vue"),
    redirect: "/index",
    children: [
      { path: "/index", component: () => import("@/views/index/index.vue") },
      { path: "/clazz", component: () => import("@/views/clazz/index.vue") },
      { path: "/stu", component: () => import("@/views/stu/index.vue") },
      { path: "/dept", component: () => import("@/views/dept/index.vue") },
      { path: "/emp", component: () => import("@/views/emp/index.vue") },
      {
        path: "/report/stu",
        component: () => import("@/views/report/stu/index.vue"),
      },
    ],
  },
  { path: "/login", component: () => import("@/views/login/index.vue") },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const loginUser = localStorage.getItem("loginUser");
  if (to.path === "/login") {
    next();
  } else if (!loginUser) {
    next("/login");
  } else {
    next();
  }
});

export default router;
