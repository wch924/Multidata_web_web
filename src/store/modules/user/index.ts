import { defineStore } from 'pinia';
import { loginApi, userLoginApi } from '/@/api/user';
import { UserState } from './types';
import { USER_ID, USER_NAME, USER_TOKEN, ADMIN_USER_ID, ADMIN_USER_NAME, ADMIN_USER_TOKEN } from "/@/store/constants";

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    user_id: undefined,
    user_name: undefined,
    user_token: undefined,
    user_avatar: undefined,

    admin_user_id: undefined,
    admin_user_name: undefined,
    admin_user_token: undefined,
  }),
  getters: {},  // 计算属性
  actions: {

    // 用户登录
    async userLogin(loginForm) {
      const result = await userLoginApi(loginForm);
      console.log('result==>', result)

      if(result.msg == "登录成功")
      {
        this.$patch((state) => {
          state.user_name = result.username
          state.user_token = result.token
        })

        localStorage.setItem(USER_NAME, result.username)
        localStorage.setItem(USER_TOKEN, result.token)
      }
      return result;
    },

    // 用户登出
    async userLogout() {
      this.$patch((state) => {
        localStorage.removeItem(USER_NAME)
        localStorage.removeItem(USER_TOKEN)

        state.user_name = undefined
        state.user_token = undefined
      })
    },

    // 管理员登录
    async adminLogin(loginForm) {
      const result = await loginApi(loginForm);
      console.log('result==>', result)

      if (result.code === 0) {
        this.$patch((state) => {
          state.admin_user_id = result.data.id
          state.admin_user_name = result.data.username
          state.admin_user_token = result.data.admin_token
          console.log('state==>', state)
        })

        localStorage.setItem(ADMIN_USER_TOKEN, result.data.admin_token)
        localStorage.setItem(ADMIN_USER_NAME, result.data.username)
        localStorage.setItem(ADMIN_USER_ID, result.data.id)
      }

      return result;
    },

    // 管理员登出
    async adminLogout() {
      // await userLogout();
      this.$patch((state) => {
        localStorage.removeItem(ADMIN_USER_ID)
        localStorage.removeItem(ADMIN_USER_NAME)
        localStorage.removeItem(ADMIN_USER_TOKEN)

        state.admin_user_id = undefined
        state.admin_user_name = undefined
        state.admin_user_token = undefined
      })
    },
  },
});
