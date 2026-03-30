<template>
  <a-layout id="components-layout-demo-custom-trigger">
    <a-layout-header style="background: #fff; padding: 0">
      <div class="header">
        <img class="header-logo" :src="logo" />
        <span class="header-title">运动负荷评估系统</span>
        <div class="empty"></div>
        <!--插入头像-->
        <a-avatar v-if="userStore.user_avatar" :src="userStore.user_avatar" size="small" style="margin-right: 5px;" />
        <div v-else>
          <UserOutlined size="small" style="margin-right: 5px; color: #1890ff" />
        </div>
        <span>{{ userStore.user_name }}</span>
        <a class="header-quit" @click="handleLogout">退出</a>
      </div>
    </a-layout-header>
    <a-layout>
      <a-layout-sider v-model="collapsed" collapsible>
        <a-menu style="overflow: auto; overflow-x: hidden" v-model:selectedKeys="selectedKeys" theme="dark"
          mode="inline" @click="handleClick">

          <a-menu-item key="dashboard">
            <home-outlined />
            <span>个人信息</span>
          </a-menu-item>
          <a-menu-item key="training">
            <ThunderboltOutlined />
            <span>开始训练</span>
          </a-menu-item>
          <a-menu-item key="analysis">
            <LineChartOutlined />
            <span>负荷分析</span>
          </a-menu-item>

        </a-menu>
      </a-layout-sider>

      <!-- 显示区域 -->
      <a-layout-content :style="{ margin: '16px 16px', minHeight: '200px' }">
        <router-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router';
import logo from '/@/assets/images/k-logo.png';

import {
  HomeOutlined,
  AppstoreOutlined,
  FolderOutlined,
  UserOutlined,
  CommentOutlined,
  InfoCircleOutlined,
  LineChartOutlined,
  ThunderboltOutlined,
  TagOutlined,
  PieChartOutlined,
  DollarOutlined,
  LayoutOutlined,
  DatabaseOutlined,
  RobotOutlined,
  ScheduleOutlined,
  TabletOutlined
} from '@ant-design/icons-vue';

import { ref } from 'vue';
import { useUserStore } from '/@/store';

const userStore = useUserStore();

const selectedKeys = ref<any[]>([]);
const collapsed = ref<boolean>(false);

const router = useRouter();
const route = useRoute();

const handleClick = (info: any) => {
  console.log('点击路由===>', info.key);
  router.push({
    name: info.key as string,
  });
};

const handlePreview = () => {
  let text = router.resolve({ name: 'index' });
  window.open(text.href, '_blank');
};

onMounted(() => {
  console.log('当前路由===>', route.name);
  selectedKeys.value = [route.name];
});

const handleLogout = () => {
  userStore.userLogout().then((res) => {
    router.push({ name: 'login' });
  });
};
</script>

<style scoped lang="less">
// header样式
.header {
  display: flex;
  flex-direction: row;
  align-items: center; // 垂直居中
  padding-left: 24px;
  padding-right: 24px;

  .header-logo {
    width: 32px;
    height: 32px;
    cursor: pointer;
  }

  .header-title {
    margin-left: 16px;
    font-size: 20px;
    font-weight: bold;
    text-align: center;
  }

  .empty {
    flex: 1;
  }

  .header-quit {
    margin-left: 12px;
  }
}

#components-layout-demo-custom-trigger {
  height: 100%;
}

#components-layout-demo-custom-trigger .trigger {
  font-size: 18px;
  line-height: 64px;
  padding: 0 24px;
  cursor: pointer;
  transition: color 0.3s;
}

#components-layout-demo-custom-trigger .trigger:hover {
  color: #1890ff;
}

:deep(.ant-layout-content) {
  overflow-x: hidden;
}

:deep(.ant-layout-sider) {
  padding: 16px 0;
  background-color: #f0f2f5;
}

:deep(.ant-menu) {
  padding-top: 16px;
  height: 100%;
}

//:deep(.ant-layout-sider-trigger) {
//  background-color: #fff;
//  height: 0px; // 设置0 隐藏
//}
</style>
