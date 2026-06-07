<script setup>
import { ref } from 'vue'
import { loginApi } from '@/api/login'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'

const loginForm = ref({ username: '', password: '' })
const loading = ref(false)
const router = useRouter()

// 演示模式：GitHub Pages 无后端，用本地验证
const isDemo = window.location.hostname !== 'localhost'

const fillDemoAccount = () => {
  loginForm.value = { username: 'admin', password: 'admin123' }
}

const login = async () => {
  if (!loginForm.value.username || !loginForm.value.password) {
    ElMessage.warning('请输入用户名和密码')
    return
  }

  loading.value = true
  if (isDemo && loginForm.value.username === 'admin' && loginForm.value.password === 'admin123') {
    ElMessage.success('登录成功（演示模式）')
    localStorage.setItem('loginUser', JSON.stringify({ token: 'demo', name: '管理员' }))
    router.push('/')
    loading.value = false
    return
  }
  if (isDemo) {
    ElMessage.error('演示模式：用户名 admin，密码 admin123')
    loading.value = false
    return
  }
  try {
    const result = await loginApi(loginForm.value)
    if (result.code) {
      ElMessage.success('登录成功')
      localStorage.setItem('loginUser', JSON.stringify(result.data))
      router.push('/')
    } else {
      ElMessage.error(result.msg)
    }
  } catch {
    ElMessage.error('无法连接后端服务')
  } finally {
    loading.value = false
  }
}

const cancel = () => {
  loginForm.value = {
    username: '',
    password: ''
  }
}
</script>

<template>
  <main class="login-page">
    <section class="intro">
      <div class="brand-line">
        <span class="brand-icon">
          <el-icon><Cpu /></el-icon>
        </span>
        智农教学云
      </div>
      <h1>智能农业仿真教学管理系统</h1>
      <p>
        汇聚班级、学员、仿真资源、用户协作与统计分析，
        为农业仿真实训课程提供清晰高效的教务管理体验。
      </p>
      <div class="feature-grid">
        <div>
          <strong>Vue 3</strong>
          <span>组合式 API</span>
        </div>
        <div>
          <strong>Element Plus</strong>
          <span>后台组件体系</span>
        </div>
        <div>
          <strong>Demo Adapter</strong>
          <span>可静态部署演示</span>
        </div>
      </div>
    </section>

    <section class="login-card">
      <div class="card-head">
        <p>Welcome back</p>
        <h2>管理员登录</h2>
      </div>

      <el-form label-position="top">
        <el-form-item label="用户名" prop="username">
          <el-input
            v-model="loginForm.username"
            size="large"
            placeholder="请输入用户名"
            @keyup.enter="login"
          >
            <template #prefix>
              <el-icon><User /></el-icon>
            </template>
          </el-input>
        </el-form-item>

        <el-form-item label="密码" prop="password">
          <el-input
            v-model="loginForm.password"
            size="large"
            type="password"
            show-password
            placeholder="请输入密码"
            @keyup.enter="login"
          >
            <template #prefix>
              <el-icon><Lock /></el-icon>
            </template>
          </el-input>
        </el-form-item>

        <div class="demo-tip" @click="fillDemoAccount">
          <el-icon><InfoFilled /></el-icon>
          演示账号：admin / admin123
        </div>

        <div class="actions">
          <el-button size="large" @click="cancel">重置</el-button>
          <el-button size="large" type="primary" :loading="loading" @click="login">
            登录系统
          </el-button>
        </div>
      </el-form>
    </section>
  </main>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 430px;
  align-items: center;
  gap: 56px;
  padding: 56px clamp(24px, 6vw, 92px);
  color: #17352f;
  background:
    linear-gradient(115deg, rgba(8, 45, 39, 0.88), rgba(22, 95, 72, 0.64)),
    url('../../assets/index.jpg') center / cover no-repeat;
}

.intro {
  max-width: 680px;
  color: #ffffff;
}

.brand-line {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 24px;
  padding: 8px 12px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(10px);
}

.brand-icon {
  width: 26px;
  height: 26px;
  display: grid;
  place-items: center;
  border-radius: 6px;
  color: #0f3d33;
  background: #a7f3d0;
}

.intro h1 {
  max-width: 640px;
  margin: 0;
  font-size: 58px;
  line-height: 1.06;
  letter-spacing: 0;
}

.intro p {
  max-width: 620px;
  margin: 22px 0 32px;
  font-size: 18px;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.84);
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  max-width: 640px;
}

.feature-grid div {
  min-height: 92px;
  padding: 18px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(12px);
}

.feature-grid strong,
.feature-grid span {
  display: block;
}

.feature-grid strong {
  font-size: 18px;
}

.feature-grid span {
  margin-top: 8px;
  color: rgba(255, 255, 255, 0.72);
}

.login-card {
  width: 100%;
  padding: 34px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.94);
  box-shadow: 0 24px 60px rgba(8, 37, 31, 0.28);
}

.card-head {
  margin-bottom: 24px;
}

.card-head p {
  margin: 0 0 6px;
  color: #4f7d6f;
  font-size: 13px;
}

.card-head h2 {
  margin: 0;
  font-size: 28px;
  color: #143b33;
}

.demo-tip {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 6px 0 24px;
  padding: 10px 12px;
  border-radius: 8px;
  color: #1f6d5a;
  background: #eef9f3;
  cursor: pointer;
}

.actions {
  display: grid;
  grid-template-columns: 120px minmax(0, 1fr);
  gap: 12px;
}

.actions .el-button {
  width: 100%;
}

@media (max-width: 920px) {
  .login-page {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .login-card {
    max-width: 520px;
  }

  .intro h1 {
    font-size: 44px;
  }
}

@media (max-width: 640px) {
  .login-page {
    padding: 28px 18px;
  }

  .feature-grid {
    grid-template-columns: 1fr;
  }

  .actions {
    grid-template-columns: 1fr;
  }

  .intro h1 {
    font-size: 34px;
  }
}
</style>
