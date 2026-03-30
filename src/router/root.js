// 路由表
const constantRouterMap = [
  {
    path: '/',
    redirect: '/main',
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('/@/views/register.vue')
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('/@/views/login.vue')
  },
  {
    path: '/main',
    name: 'main',
    redirect: '/main/dashboard',
    component: () => import('/@/views/main.vue'),
    children: [
      { path: 'dashboard', name: 'dashboard', component: () => import('/@/views/main-dashboard.vue') },
      { path: 'training', name: 'training', component: () => import('/@/views/main-training.vue') },
      { path: 'analysis', name: 'analysis', component: () => import('/@/views/main-analysis.vue') },
    ],
  },
  {
    path: '/admin',
    name: 'admin',
    component: () => import('/@/views/AdminDashboard.vue'),
    meta: { requiresAdmin: true }
  }

  /*
  {
    path: '/adminLogin',
    name: 'adminLogin',
    component: () => import('/@/views/admin-login.vue'),
  },
  {
    path: '/admin',
    name: 'admin',
    redirect: '/admin/thing',
    component: () => import('/@/views/main.vue'),
    children: [
      { path: 'thing', name: 'thing', component: () => import('/@/views/thing.vue') },
      { path: 'user', name: 'user', component: () => import('/@/views/user.vue') },
      { path: 'member', name: 'member', component: () => import('/@/views/member.vue') },
      { path: 'course', name: 'course', component: () => import('/@/views/course.vue') },
      { path: 'equipment', name: 'equipment', component: () => import('/@/views/equipment.vue') },
      { path: 'classification', name: 'classification', component: () => import('/@/views/classification.vue') },
      { path: 'tag', name: 'tag', component: () => import('/@/views/tag.vue') },
      { path: 'loginLog', name: 'loginLog', component: () => import('/@/views/login-log.vue') },
      { path: 'opLog', name: 'opLog', component: () => import('/@/views/op-log.vue') },
      { path: 'errorLog', name: 'errorLog', component: () => import('/@/views/error-log.vue') },
      { path: 'sysInfo', name: 'sysInfo', component: () => import('/@/views/sys-info.vue') },
    ],
  },
  */
];

export default constantRouterMap;
