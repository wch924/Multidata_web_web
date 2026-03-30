<template>
  <a-card>
    <div style="text-align: right; margin-bottom: 16px;">
      <a-button type="primary" @click="isEditing = !isEditing">
        {{ isEditing ? '取消编辑' : '编辑信息' }}
      </a-button>
      <a-button v-if="isEditing" type="primary" ghost style="margin-left: 8px;" @click="saveAllChanges">
        保存修改
      </a-button>
    </div>

    <a-row :gutter="24">
      <!-- 左侧头像 -->
      <a-col :span="6">
        <a-card>
          <a-card-meta>
            <template #description>
              <div style="text-align: center">
                <a-upload v-if="isEditing" name="avatar" list-type="picture-card" class="avatar-uploader"
                  :show-upload-list="false" :before-upload="handleBeforeUpload">
                  <div>
                    <plus-outlined />
                    <div class="ant-upload-text">上传头像</div>
                  </div>
                </a-upload>
                <img v-else alt="头像" class="avatar_img" :src="server + model.avatar" />
              </div>
            </template>
          </a-card-meta>
        </a-card>
      </a-col>

      <!-- 右侧信息 -->
      <a-col :span="18">
        <a-descriptions :column="2" bordered>
          <!-- 账号信息 -->
          <a-descriptions-item label="账号名称">
            <!-- <a-input v-if="isEditing" v-model:value="model.username" placeholder="请输入账号名称" /> -->
            <!-- <span v-else>{{ model.username }}</span> -->
            <span>{{ model.username }}</span>  <!-- 约定账号名称不能修改 -->
          </a-descriptions-item>
          <a-descriptions-item label="姓名">
            <a-input v-if="isEditing" v-model:value="model.realname" placeholder="请输入姓名" />
            <span v-else>{{ model.realname }}</span>
          </a-descriptions-item>

          <!-- 新增运动员核心信息 -->
          <a-descriptions-item label="性别">
            <a-select v-if="isEditing" v-model:value="model.gender" style="width: 100%">
              <a-select-option value="M">男</a-select-option>
              <a-select-option value="F">女</a-select-option>
            </a-select>
            <span v-else>{{ model.gender === 'M' ? '男' : '女' }}</span>
          </a-descriptions-item>
          <a-descriptions-item label="年龄">
            <a-input-number v-if="isEditing" v-model:value="model.age" style="width: 100%" />
            <span v-else>{{ model.age }}</span>
          </a-descriptions-item>

          <a-descriptions-item label="身高(cm)">
            <a-input-number v-if="isEditing" v-model:value="model.height" style="width: 100%" />
            <span v-else>{{ model.height ?? '-' }}</span>
          </a-descriptions-item>
          <a-descriptions-item label="体重(kg)">
            <a-input-number v-if="isEditing" v-model:value="model.weight" :precision="1" style="width: 100%" />
            <span v-else>{{ model.weight ?? '-' }}</span>
          </a-descriptions-item>

          <a-descriptions-item label="主项">
            <a-input v-if="isEditing" v-model:value="model.main_event" placeholder="例如 100 米自由泳" />
            <span v-else>{{ model.main_event ?? '-' }}</span>
          </a-descriptions-item>
          <a-descriptions-item label="副项">
            <a-input v-if="isEditing" v-model:value="model.secondary_event" placeholder="例如 50 米蝶泳" />
            <span v-else>{{ model.secondary_event ?? '-' }}</span>
          </a-descriptions-item>

          <!-- 联系信息 -->
          <a-descriptions-item label="身份证号">
            <a-input v-if="isEditing" v-model:value="model.idcard" placeholder="请输入身份证号" />
            <span v-else>{{ model.idcard }}</span>
          </a-descriptions-item>
          <a-descriptions-item label="手机号">
            <a-input v-if="isEditing" v-model:value="model.mobile" placeholder="请输入手机号" />
            <span v-else>{{ model.mobile }}</span>
          </a-descriptions-item>
        </a-descriptions>
      </a-col>
    </a-row>
  </a-card>

  <!-- 历史数据列表 -->
  <a-card title="历史数据概览" style="margin-top: 16px;">
    <a-table :columns="columns" :data-source="historyList" row-key="id" size="small" :pagination="{ pageSize: 8 }">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <a-space>
            <a :href="`${record.hr_url}`" download>心电</a>
            <a :href="`${record.motion_url}`" download>动捕</a>
            <a-popconfirm title="确认删除?" @confirm="delSession(record.session_id)">
              <a-button danger size="small">删除</a-button>
            </a-popconfirm>
          </a-space>
        </template>
      </template>
    </a-table>
  </a-card>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue';
import { message } from 'ant-design-vue';
import { PlusOutlined } from '@ant-design/icons-vue';
import axios from 'axios';
import { USER_TOKEN } from "/@/store/constants";
import { Modal } from 'ant-design-vue'

interface UserModel {
  username?: string;
  realname?: string;
  gender?: 'M' | 'F';
  age?: number;
  idcard?: string;
  mobile?: string;
  avatar?: string;
  height?: number;
  weight?: number;
  main_event?: string;
  secondary_event?: string;
  strokeType?: string;
  fae?: number;
}

const server = 'http://localhost:8000/';
const user_token = localStorage.getItem(USER_TOKEN);
const model = reactive<UserModel>({});
const isEditing = ref(false);
const historyList = ref([]);

const columns = [
  { title: '训练日期', dataIndex: 'created', key: 'created' },
  { title: '标题', dataIndex: 'title', key: 'title' },
  { title: '操作', key: 'action' }
];

// 拉取详情
const loadProfile = async () => {
  const { data } = await axios.get(server + `api/user/profile/${user_token}`);
  Object.assign(model, data);
};

// 保存更改
const saveAllChanges = async () => {
  const res = await axios.post(server + `api/user/update/${user_token}`, model);
  if (res.data.code === 1) {
    const flattenErrors = (errs: Record<string, string[]>) =>
      Object.entries(errs).map(
        ([key, arr]) => `${key}：${arr.join('；')}`
      )
    const lines = flattenErrors(res.data.msg)
    lines.forEach(txt => message.error(txt))   // 多条逐条弹出
  }
  else {
    message.success(res.data.msg);  // 可视化
  }
  isEditing.value = false;
};

// 头像上传
const handleBeforeUpload = (file: File) => {
  // 1. 类型白名单
  const ext = file.name.split('.').pop()?.toLowerCase()
  if (!['png', 'jpg', 'jpeg'].includes(ext ?? '')) {
    message.error('仅支持 png / jpg / jpeg')
    return false
  }
  // 2. 构造 FormData
  const form = new FormData()
  form.append('avatar', file)

  // 3. 上传
  axios.post(server + `api/user/avatar/${user_token}`, form, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }).then(res => {
    model.avatar = res.data.url   // 后端返回完整 MEDIA_URL
    message.success('头像更新成功')
  }).catch(() => message.error('上传失败'))
  return false   // 阻止 a-upload 默认 action
}

// 拉取历史
const loadHistory = async () => {
  const { data } = await axios.get(server + `api/train/data_list/${user_token}`);
  historyList.value = data;
};

// 删除记录
const delSession = async (sessionId: string) => {
  Modal.confirm({
    title: '确认删除',
    content: '删除后无法恢复，是否继续？',
    async onOk() {
      await axios.delete(server + `api/train/data_delete/${user_token}/${sessionId}`)
      message.success('已删除')
      await loadHistory()   // 重新拉列表
    }
  })
}

// 初始化
onMounted(() => {
  loadProfile();
  loadHistory();
});
</script>

<style scoped>
.avatar-uploader>.ant-upload {
  width: 128px;
  height: 128px;
}

.ant-upload-select-picture-card i {
  font-size: 32px;
  color: #999;
}

.ant-upload-select-picture-card .ant-upload-text {
  margin-top: 8px;
  color: #666;
}

.avatar_img {
  width: 120px;
  height: 160px;
  object-fit: cover;
  /* 关键：裁剪并填满 */
  border-radius: 0%;
  /* 圆形，可选 */
  border: 2px solid #fff;
  box-shadow: 0 0 4px rgba(0, 0, 0, .15);
}
</style>
