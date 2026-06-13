<script setup>
import { computed, onMounted, ref } from "vue";
import { queryAllApi as queryDeptApi } from "@/api/dept";
import { queryAllApi as queryEmpApi } from "@/api/emp";
import { queryPageApi as queryClazzPageApi } from "@/api/clazz";
import { queryPageApi as queryStudentPageApi } from "@/api/stu";

const loading = ref(true);
const stats = ref({
  students: 0,
  clazzs: 0,
  resources: 0,
  emps: 0,
});
const latestResources = ref([]);
const latestClazzs = ref([]);

const statCards = computed(() => [
  {
    label: "学员总数",
    value: stats.value.students,
    icon: "UserFilled",
    tone: "green",
  },
  {
    label: "开设班级",
    value: stats.value.clazzs,
    icon: "School",
    tone: "blue",
  },
  {
    label: "仿真资源",
    value: stats.value.resources,
    icon: "FolderOpened",
    tone: "amber",
  },
  { label: "教师数量", value: stats.value.emps, icon: "Avatar", tone: "rose" },
]);

const modules = [
  {
    title: "班级排课与班主任管理",
    desc: "维护开课周期、教室、学科与负责人。",
    path: "/clazz",
    icon: "Reading",
  },
  {
    title: "学员档案与分页筛选",
    desc: "支持班级、学历、姓名组合查询。",
    path: "/stu",
    icon: "Notebook",
  },
  {
    title: "仿真资源上传与下载",
    desc: "兼容链接资源与本地课件文件。",
    path: "/dept",
    icon: "Files",
  },
  {
    title: "统计图表分析",
    desc: "基于 ECharts 展示学员分布。",
    path: "/report/stu",
    icon: "DataAnalysis",
  },
];

const formatDate = (value) => {
  if (!value) return "未设置";
  return String(value).slice(0, 10);
};

onMounted(async () => {
  try {
    const [deptResult, empResult, clazzResult, studentResult] =
      await Promise.all([
        queryDeptApi(),
        queryEmpApi(),
        queryClazzPageApi("", "", "", "", 1, 6),
        queryStudentPageApi("", "", "", 1, 1),
      ]);

    if (deptResult.code) {
      latestResources.value = deptResult.data.slice(0, 4);
      stats.value.resources = deptResult.data.length;
    }
    if (empResult.code) {
      stats.value.emps = empResult.data.length;
    }
    if (clazzResult.code) {
      latestClazzs.value = clazzResult.data.rows.slice(0, 4);
      stats.value.clazzs = clazzResult.data.total;
    }
    if (studentResult.code) {
      stats.value.students = studentResult.data.total;
    }
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="dashboard" v-loading="loading">
    <section class="hero">
      <div class="hero-copy">
        <p>Smart Agriculture Education</p>
        <h2>智能农业仿真教学工作台</h2>
        <span>以教学资源、班级组织、学员档案和统计分析串联完整教务流程。</span>
      </div>
      <div class="hero-badge">
        <el-icon><TrendCharts /></el-icon>
        <div>
          <strong>{{ stats.students }}</strong>
          <span>名学员正在参与仿真课程</span>
        </div>
      </div>
    </section>

    <section class="stat-grid">
      <div
        v-for="item in statCards"
        :key="item.label"
        class="stat-card"
        :class="`tone-${item.tone}`"
      >
        <div class="stat-icon">
          <el-icon>
            <component :is="item.icon" />
          </el-icon>
        </div>
        <div>
          <span>{{ item.label }}</span>
          <strong>{{ item.value }}</strong>
        </div>
      </div>
    </section>

    <section class="main-grid">
      <div class="section-panel module-panel">
        <div class="panel-head">
          <div>
            <p>核心模块</p>
            <h3>业务闭环能力</h3>
          </div>
        </div>
        <div class="module-list">
          <router-link
            v-for="item in modules"
            :key="item.path"
            class="module-item"
            :to="item.path"
          >
            <span class="module-icon">
              <el-icon>
                <component :is="item.icon" />
              </el-icon>
            </span>
            <span>
              <strong>{{ item.title }}</strong>
              <small>{{ item.desc }}</small>
            </span>
            <el-icon class="arrow"><ArrowRight /></el-icon>
          </router-link>
        </div>
      </div>

      <div class="section-panel">
        <div class="panel-head">
          <div>
            <p>最近班级</p>
            <h3>教学进度</h3>
          </div>
          <router-link to="/clazz">查看全部</router-link>
        </div>
        <div class="timeline-list">
          <div
            v-for="item in latestClazzs"
            :key="item.id"
            class="timeline-item"
          >
            <span :class="{ finished: item.status === '已结课' }"></span>
            <div>
              <strong>{{ item.name }}</strong>
              <small
                >{{ item.masterName || "未分配班主任" }} ·
                {{ formatDate(item.beginDate) }} 至
                {{ formatDate(item.endDate) }}</small
              >
            </div>
            <em>{{ item.status }}</em>
          </div>
        </div>
      </div>
    </section>

    <section class="section-panel resource-panel">
      <div class="panel-head">
        <div>
          <p>仿真资源</p>
          <h3>最近更新</h3>
        </div>
        <router-link to="/dept">管理资源</router-link>
      </div>
      <div class="resource-list">
        <div
          v-for="item in latestResources"
          :key="item.id"
          class="resource-item"
        >
          <div>
            <strong>{{ item.name }}</strong>
            <span>{{ item.fileName || item.url || "暂无资源地址" }}</span>
          </div>
          <small>{{ formatDate(item.updateTime) }}</small>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.dashboard {
  display: grid;
  gap: 20px;
}

.hero {
  min-height: 230px;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 24px;
  padding: 30px;
  border-radius: 8px;
  color: #ffffff;
  background: linear-gradient(
      90deg,
      rgba(11, 56, 47, 0.92),
      rgba(17, 99, 79, 0.42)
    ),
    url("../../assets/index.jpg") center / cover no-repeat;
  overflow: hidden;
}

.hero-copy {
  max-width: 680px;
}

.hero-copy p {
  margin: 0 0 12px;
  color: #b7f7d6;
  font-size: 13px;
}

.hero-copy h2 {
  margin: 0;
  font-size: 36px;
  line-height: 1.18;
}

.hero-copy span {
  display: block;
  max-width: 560px;
  margin-top: 16px;
  color: rgba(255, 255, 255, 0.82);
  line-height: 1.8;
}

.hero-badge {
  min-width: 230px;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(12px);
}

.hero-badge .el-icon {
  font-size: 28px;
  color: #b7f7d6;
}

.hero-badge strong,
.hero-badge span {
  display: block;
}

.hero-badge strong {
  font-size: 30px;
}

.hero-badge span {
  color: rgba(255, 255, 255, 0.76);
}

.stat-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.stat-card {
  display: flex;
  gap: 14px;
  align-items: center;
  min-height: 112px;
  padding: 20px;
  border: 1px solid #dbe7e2;
  border-radius: 8px;
  background: #ffffff;
  box-shadow: 0 12px 28px rgba(33, 70, 61, 0.06);
}

.stat-icon {
  width: 46px;
  height: 46px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  font-size: 22px;
}

.stat-card span,
.stat-card strong {
  display: block;
}

.stat-card span {
  color: #6c847d;
}

.stat-card strong {
  margin-top: 6px;
  font-size: 30px;
  color: #17352f;
}

.tone-green .stat-icon {
  color: #047857;
  background: #d1fae5;
}

.tone-blue .stat-icon {
  color: #1d4ed8;
  background: #dbeafe;
}

.tone-amber .stat-icon {
  color: #b45309;
  background: #fef3c7;
}

.tone-rose .stat-icon {
  color: #be123c;
  background: #ffe4e6;
}

.main-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(360px, 0.78fr);
  gap: 20px;
}

.section-panel {
  padding: 22px;
  border: 1px solid #dbe7e2;
  border-radius: 8px;
  background: #ffffff;
  box-shadow: 0 12px 28px rgba(33, 70, 61, 0.06);
}

.panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}

.panel-head p,
.panel-head h3 {
  margin: 0;
}

.panel-head p {
  margin-bottom: 6px;
  color: #6c847d;
  font-size: 13px;
}

.panel-head h3 {
  color: #17352f;
  font-size: 20px;
}

.panel-head a {
  color: #0f766e;
  text-decoration: none;
  font-weight: 600;
}

.module-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.module-item {
  min-height: 104px;
  display: grid;
  grid-template-columns: 42px minmax(0, 1fr) 20px;
  align-items: center;
  gap: 14px;
  padding: 16px;
  border: 1px solid #e1ebe7;
  border-radius: 8px;
  color: inherit;
  text-decoration: none;
  background: #f8fbfa;
  transition: transform 0.18s ease, border-color 0.18s ease,
    box-shadow 0.18s ease;
}

.module-item:hover {
  transform: translateY(-2px);
  border-color: #9dd8c5;
  box-shadow: 0 12px 24px rgba(22, 101, 52, 0.1);
}

.module-icon {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  color: #0f766e;
  background: #e7f7f0;
  font-size: 20px;
}

.module-item strong,
.module-item small {
  display: block;
}

.module-item strong {
  margin-bottom: 6px;
}

.module-item small {
  color: #6c847d;
  line-height: 1.5;
}

.arrow {
  color: #8aa39a;
}

.timeline-list,
.resource-list {
  display: grid;
  gap: 12px;
}

.timeline-item {
  display: grid;
  grid-template-columns: 12px minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  padding: 14px 0;
  border-bottom: 1px solid #edf3f1;
}

.timeline-item:last-child {
  border-bottom: 0;
}

.timeline-item > span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 0 5px #d1fae5;
}

.timeline-item > span.finished {
  background: #94a3b8;
  box-shadow: 0 0 0 5px #e2e8f0;
}

.timeline-item strong,
.timeline-item small {
  display: block;
}

.timeline-item small {
  margin-top: 6px;
  color: #6c847d;
}

.timeline-item em {
  padding: 4px 8px;
  border-radius: 6px;
  color: #0f766e;
  background: #ecfdf5;
  font-style: normal;
  font-size: 12px;
}

.resource-panel {
  margin-bottom: 4px;
}

.resource-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 16px;
  border-radius: 8px;
  background: #f8fbfa;
}

.resource-item strong,
.resource-item span {
  display: block;
}

.resource-item span {
  max-width: 720px;
  margin-top: 6px;
  color: #6c847d;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.resource-item small {
  color: #6c847d;
  white-space: nowrap;
}

@media (max-width: 1160px) {
  .stat-grid,
  .main-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .module-panel {
    grid-column: 1 / -1;
  }
}

@media (max-width: 720px) {
  .hero {
    align-items: flex-start;
    flex-direction: column;
    padding: 22px;
  }

  .hero-copy h2 {
    font-size: 28px;
  }

  .stat-grid,
  .main-grid,
  .module-list {
    grid-template-columns: 1fr;
  }

  .resource-item {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
