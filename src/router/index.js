import { createRouter, createWebHistory } from 'vue-router';
import constantRouterMap from './root';
import { ADMIN_USER_TOKEN, USER_TOKEN } from '/@/store/constants';

const router = createRouter({
  history: createWebHistory(),
  routes: constantRouterMap,
});

// 路由跳转前执行————检验是否有登录
router.beforeEach(async (to, from, next) => {
  // console.log(to, from);

  /** 如果直接进入main但没有登录的话，那就搜索cookies **/
  if (to.path.startsWith('/main')) {
    if (localStorage.getItem(USER_TOKEN)) {  // 如果有数据，直接进入系统
      next();
    }
    else { // 如果没有数据，则跳转到登录页面
      next({ path: '/login', query: { redirect: to.fullPath } });
    }
  }
  else {  // 其他的正常跳转
    next();
  }
});

// 路由跳转后执行
router.afterEach((_to) => {
  // 回到顶部
  let html = document.getElementById('html');
  if (html) {
    html.scrollTo(0, 0);
  }
});

export default router;
