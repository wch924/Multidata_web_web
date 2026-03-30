<template>
  <div id="userLayout">
    <div class="user-layout-header">
      <img class="logo" :src="logoImage" alt="" />
      <span>运动负荷评估系统</span>
    </div>
    <div class="main-container">
      <div class="main">
        <div class="main_right">
          <h2 class="sys_title">登录</h2>
          <a-form ref="myform" layout="vertical" :model="data.loginForm" :rules="data.rules" :hideRequiredMark="true">
            <a-form-item name="username" label="账号" :colon="false">
              <a-input size="large" placeholder="请输入登录账号" v-model:value="data.loginForm.username"
                @pressEnter="handleSubmit" /> <!-- 保证在输入完成之后按下回车可以点击登录 -->
            </a-form-item>
            <a-form-item name="password" label="密码" :colon="false">
              <a-input size="large" type="password" placeholder="请输入登录密码" v-model:value="data.loginForm.password"
                @pressEnter="handleSubmit" />
            </a-form-item>
            <a-form-item style="padding-top: 24px">
              <a-button class="login-button" type="primary" :loading="loginBtn" size="large" block
                @click="handleSubmit"> 登录 </a-button>
            </a-form-item>
            <div class="links-container">
              还没有账号？<router-link to="/register" class="register">注册账号</router-link>
            </div>
          </a-form>
          <div class="error-tip"></div>
        </div>
      </div>
    </div>
    <footer class="footer">
      <div class="copyright">
        <span></span>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useUserStore } from '/@/store';
import logoImage from '/@/assets/images/k-logo.png';
import { userLoginApi } from '/@/api/user';

const router = useRouter();
const userStore = useUserStore();

import { message } from 'ant-design-vue';

const myform = ref();

const loginBtn = ref(false);
const checked = ref<Boolean>(false);
const data = reactive({
  loginForm: {
    username: '',
    password: '',
  },
  rules: {
    username: [{ required: true, message: '请输入用户名', trigger: 'blur' as const, type: 'string' as const }],
    password: [{ required: true, message: '请输入密码', trigger: 'blur' as const, type: 'string' as const }],
  },
});

const handleSubmit = () => {
  myform.value
    ?.validate()
    .then(() => {
      console.log(data.loginForm);
      userStore.userLogin(data.loginForm)
        .then((res) => {
          if (res.msg == "登录成功") {
            loginSuccess();
          }
          else {
            message.warn(res.msg);
            data.loginForm.username = "";
            data.loginForm.password = "";
          }
        })
        .catch(() => {  // 请求失败，只能是服务器有问题
          message.warn('服务器错误');
        });
    })
    .catch(() => {
      message.warn('不能为空');
    });
};

const loginSuccess = () => {
  // 检查是否为管理员账号
  if (data.loginForm.username === 'admin' && data.loginForm.password === 'admin123') {
    router.push({ name: 'admin' })  // 跳转到管理员面板
  } else {
    router.push({ path: '/main' })
  }
  message.success('登录成功！')
}
</script>

<style lang="less" scoped>
#userLayout {
  position: relative;
  height: 100vh;

  .user-layout-header {
    height: 80px;
    padding: 0 24px;
    color: fade(#000, 85%);
    font-size: 24px;
    font-weight: bold;
    line-height: 80px;

    .logo {
      width: 36px;
      height: 36px;
      margin-right: 16px;
      margin-top: -4px;
    }
  }

  .main-container {
    width: 100%;
    height: calc(100vh - 160px);
    background-image: url('../images/admin-login-bg.jpg');
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;

    .main {
      position: absolute;
      right: 80px;
      top: 50%;
      display: flex;
      transform: translate(0, -50%);
      border-radius: 8px;
      overflow: hidden;
      -webkit-box-shadow: 2px 2px 6px #aaa;
      box-shadow: 2px 2px 6px #aaa;

      .main_right {
        background: #ffffff;
        padding: 24px;
        width: 420px;
        user-select: none;

        .sys_title {
          font-size: 24px;
          color: fade(#000, 85%);
          font-weight: bold;
          user-select: none;
          padding-bottom: 8px;
        }

        :deep(.ant-form-item label) {
          font-weight: bold;
        }

        .flex {
          align-items: center;
          display: flex;
          justify-content: space-between;
        }

        .forget_password {
          cursor: pointer;
        }

        .login-button {
          background: linear-gradient(128deg, #00aaeb, #00c1cd 59%, #0ac2b0 100%);
        }
      }

      .error-tip {
        text-align: center;
      }
    }
  }

  .footer {
    height: 80px;
  }


  .login,
  .register {
    text-decoration: none;
    color: #007bff;
    font-size: 14px;
  }

  .login:hover,
  .register:hover {
    text-decoration: underline;
  }
}
</style>
