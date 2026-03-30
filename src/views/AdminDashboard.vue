<template>
  <a-layout style="min-height:100vh">
    <!-- 顶部栏 -->
    <a-layout-header
      style="background:#fff;padding:0 24px;display:flex;align-items:center;justify-content:space-between">
      <span style="font-size:18px;font-weight:bold">管理员面板</span>
      <a-button type="link" @click="handleLogout">退出登录</a-button>
    </a-layout-header>

    <a-layout-content style="margin:24px">
      <!-- 用户列表 -->
      <a-card title="所有用户" style="margin-bottom:24px">
        <a-table :columns="userColumns" :data-source="userList" row-key="id" size="small" />
      </a-card>

      <!-- 所有训练 -->
      <a-card title="所有训练">
        <a-table :columns="sessionColumns" :data-source="sessionList" row-key="session_id" size="small">
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'action'">
              <a-space>
                <a :href="`${record.hr_file}`" download>心率</a>
                <a :href="`${record.motion_file}`" download>动捕</a>
                <a-popconfirm title="确认删除?" @confirm="delSession(record.session_id)">
                  <a-button danger size="small">删除</a-button>
                </a-popconfirm>
              </a-space>
            </template>
          </template>
        </a-table>
      </a-card>
    </a-layout-content>
  </a-layout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { message, Modal } from 'ant-design-vue'
import { useRouter } from 'vue-router'
import { USER_TOKEN } from '/@/store/constants'

const router = useRouter()
const user_token = localStorage.getItem(USER_TOKEN)

const userList = ref([])
const sessionList = ref([])

const userColumns = [
  { title: '用户名', dataIndex: 'username' },
  { title: '姓名', dataIndex: 'realname' },
  { title: '性别', dataIndex: 'gender' },
  { title: '年龄', dataIndex: 'age' },
  { title: '身高', dataIndex: 'height' },
  { title: '体重', dataIndex: 'weight' },
  { title: '主项', dataIndex: 'main_event' },
  { title: '副项', dataIndex: 'secondary_event' },
]

const sessionColumns = [
  { title: '用户名', dataIndex: 'user__username' },
  { title: '标题', dataIndex: 'title' },
  { title: '日期', dataIndex: 'created' },
  { title: '操作', key: 'action' }
]

const loadAdminData = async () => {
  const [usersRes, sessionsRes] = await Promise.all([
    axios.get(`http://localhost:8000/api/admin/all_users/${user_token}`),
    axios.get(`http://localhost:8000/api/admin/all_sessions/${user_token}`)
  ])
  userList.value = usersRes.data.users.filter(u => u.username !== 'admin') // 隐藏管理员自己
  sessionList.value = sessionsRes.data.sessions
}

const viewUserDetail = (uid: string) => {
  router.push({ name: 'userDetail', params: { uid } })
}

const delSession = async (sid: string) => {
  await axios.delete(`http://localhost:8000/api/train/data_delete/${user_token}/${sid}`)
  message.success('已删除')
  await loadAdminData()
}

const handleLogout = () => {
  localStorage.removeItem(USER_TOKEN)
  router.push({ name: 'login' })
}

onMounted(() => {
  loadAdminData()
})
</script>
