<script setup>
import { computed, onMounted, ref } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { useRoute, useRouter } from "vue-router";

const router = useRouter();
const route = useRoute();

const loginName = ref("");

const navGroups = [
  {
    title: "工作台",
    icon: "DataBoard",
    items: [{ path: "/index", label: "首页概览", icon: "Promotion" }],
  },
  {
    title: "教学管理",
    icon: "Reading",
    items: [
      { path: "/clazz", label: "班级管理", icon: "HomeFilled" },
      { path: "/stu", label: "学员管理", icon: "UserFilled" },
    ],
  },
  {
    title: "资源与用户",
    icon: "Operation",
    items: [
      { path: "/dept", label: "仿真资源", icon: "FolderOpened" },
      { path: "/emp", label: "教师管理", icon: "Avatar" },
    ],
  },
  {
    title: "数据分析",
    icon: "Histogram",
    items: [{ path: "/report/stu", label: "学员统计", icon: "PieChart" }],
  },
];

const currentTitle = computed(() => {
  for (const group of navGroups) {
    const item = group.items.find((nav) => nav.path === route.path);
    if (item) return item.label;
  }
  return "首页概览";
});

onMounted(() => {
  const loginUser = JSON.parse(localStorage.getItem("loginUser"));
  if (loginUser) {
    loginName.value = loginUser.name;
  }
});

const logout = () => {
  ElMessageBox.confirm("确认退出登录吗?", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  }).then(() => {
    ElMessage.success("退出登录成功");
    localStorage.removeItem("loginUser");
    router.push("/login");
  });
};
</script>

<template>
  <div class="app-shell">
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark">
          <el-icon><Cpu /></el-icon>
        </div>
        <div>
          <strong>智农教学云</strong>
          <span>Agri Simulation</span>
        </div>
      </div>

      <el-menu router :default-active="route.path" class="side-menu">
        <template v-for="group in navGroups" :key="group.title">
          <div class="menu-section">{{ group.title }}</div>
          <el-menu-item
            v-for="item in group.items"
            :key="item.path"
            :index="item.path"
          >
            <el-icon>
              <component :is="item.icon" />
            </el-icon>
            <span>{{ item.label }}</span>
          </el-menu-item>
        </template>
      </el-menu>
    </aside>

    <section class="workspace">
      <header class="topbar">
        <div>
          <p class="eyebrow">智能农业仿真教学管理系统</p>
          <h1>{{ currentTitle }}</h1>
        </div>
        <div class="user-panel">
          <div class="avatar">
            <el-icon><User /></el-icon>
          </div>
          <div class="user-copy">
            <span>当前账号</span>
            <strong>{{ loginName || "管理员" }}</strong>
          </div>
          <el-button text class="logout-button" @click="logout">
            <el-icon><SwitchButton /></el-icon>
            退出
          </el-button>
        </div>
      </header>

      <main class="content-panel">
        <router-view></router-view>
      </main>
    </section>
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 248px minmax(0, 1fr);
  background: #eef4f2;
  color: #18322d;
}

.sidebar {
  position: sticky;
  top: 0;
  height: 100vh;
  padding: 22px 14px;
  background: #12362f;
  box-shadow: 8px 0 28px rgba(13, 48, 42, 0.14);
  overflow-y: auto;
}

.brand {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 0 10px 22px;
  color: #ffffff;
}

.brand-mark {
  width: 42px;
  height: 42px;
  border-radius: 8px;
  display: grid;
  place-items: center;
  color: #143b33;
  background: #a7f3d0;
  box-shadow: 0 10px 22px rgba(34, 197, 94, 0.22);
}

.brand strong {
  display: block;
  font-size: 18px;
  letter-spacing: 0;
}

.brand span {
  display: block;
  margin-top: 3px;
  font-size: 12px;
  color: #9fd8c3;
}

.side-menu {
  border-right: 0;
  background: transparent;
}

.menu-section {
  padding: 18px 12px 8px;
  font-size: 12px;
  color: #8bb7aa;
}

.side-menu :deep(.el-menu-item) {
  height: 44px;
  margin: 4px 0;
  border-radius: 8px;
  color: #dbece7;
}

.side-menu :deep(.el-menu-item:hover),
.side-menu :deep(.el-menu-item.is-active) {
  color: #0f2f28;
  background: #c6f6d5;
}

.workspace {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.topbar {
  min-height: 84px;
  padding: 18px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  background: rgba(255, 255, 255, 0.82);
  border-bottom: 1px solid rgba(43, 86, 75, 0.08);
  backdrop-filter: blur(14px);
}

.eyebrow {
  margin: 0 0 6px;
  font-size: 13px;
  color: #5e7c73;
}

.topbar h1 {
  margin: 0;
  font-size: 24px;
  line-height: 1.25;
  color: #16372f;
}

.user-panel {
  height: 48px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 8px 0 12px;
  border: 1px solid #dbe7e2;
  border-radius: 8px;
  background: #ffffff;
}

.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: #126d55;
  background: #e6f7ef;
}

.user-copy span,
.user-copy strong {
  display: block;
}

.user-copy span {
  font-size: 12px;
  color: #78918a;
}

.user-copy strong {
  font-size: 14px;
  color: #18322d;
}

.logout-button {
  color: #2f6e60;
}

.content-panel {
  flex: 1;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  padding: 24px 28px 34px;
}

@media (max-width: 900px) {
  .app-shell {
    grid-template-columns: 1fr;
  }

  .sidebar {
    position: static;
    height: auto;
  }

  .topbar {
    align-items: flex-start;
    flex-direction: column;
  }

  .content-panel {
    padding: 18px;
  }
}
</style>
