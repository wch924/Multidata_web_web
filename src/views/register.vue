<template>
  <div id="userLayout">
    <div class="user-layout-header">
      <img class="logo" :src="logoImage" alt="" />
      <span>运动负荷评估系统</span>
    </div>
    <div class="main-container">
      <div class="main">
        <div class="main_right">
          <h2 class="sys_title">注册</h2>
          <a-form ref="registerForm" layout="vertical" :model="data.registerForm" :rules="data.rules"
            :hideRequiredMark="true">
            <a-form-item name="username" label="账号" :colon="false">
              <a-input size="large" placeholder="请输入注册账号" v-model:value="data.registerForm.username" />
            </a-form-item>
            <a-form-item name="password" label="密码" :colon="false">
              <a-input size="large" type="password" placeholder="请输入注册密码" v-model:value="data.registerForm.password" />
            </a-form-item>
            <a-form-item name="confirmPassword" label="确认密码" :colon="false">
              <a-input size="large" type="password" placeholder="请再次输入密码"
                v-model:value="data.registerForm.confirmPassword" @pressEnter = "handleRegister"/>
            </a-form-item>
            <a-form-item style="padding-top: 24px">
              <a-button class="login-button" type="primary" size="large" block @click="handleRegister"> 注册
              </a-button>
            </a-form-item>
            <div class="links-container">
              <router-link to="/login" class="login">返回登录</router-link>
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
// import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { message } from 'ant-design-vue';
import logoImage from '/@/assets/images/k-logo.png';
import { useUserStore } from '/@/store';
import { userRegisterApi } from '/@/api/user';
import type { RuleObject } from 'ant-design-vue/es/form';

const router = useRouter();
const userStore = useUserStore();

interface FormState {
  registerForm: {
    username: string;
    password: string;
    confirmPassword: string;
  };
  rules: Record<string, RuleObject[]>;  // 创建这个接口类型重点是为了这个rules的类型对应
}

const registerForm = ref();
const data = reactive<FormState>({
  registerForm: {
    username: '',
    password: '',
    confirmPassword: '',
  },
  rules: {
    username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
    // 密码必须包含数字和字母，长度在6到20之间
    password: [
      { required: true, message: '请输入密码', trigger: 'blur' },
      {
        pattern: /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{6,20}$/,
        message: '密码必须包含数字和字母，长度在6到20之间',
        trigger: 'blur',
      },
    ],
    confirmPassword: [
      { required: true, message: '请确认密码', trigger: 'blur' },
      {
        validator: (_, value) => {
          if (value !== data.registerForm.password) {
            return Promise.reject('两次输入的密码不一致');
          }
          return Promise.resolve();
        },
        trigger: 'blur',
      },
    ],
  },
});

const handleRegister = () => {
  registerForm.value
    ?.validate()
    .then(() => {
      // 在这里添加注册逻辑
      userRegisterApi(data.registerForm)
        .then((result) => {
          if (result.msg == '注册成功') {
            message.success('注册成功！');
            // 清除输入的数据
            data.registerForm.username = '';
            data.registerForm.password = '';
            data.registerForm.confirmPassword = '';
            router.push({ path: '/login' });
          } else {
            message.error('用户已存在，请更换账户名');
          }
        })
        .catch(() => {
          message.warn('服务器错误');
        })
    })
    .catch(() => {
      message.warn('注册信息错误');
    });
};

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
