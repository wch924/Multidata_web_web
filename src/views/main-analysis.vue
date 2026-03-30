<template>
  <a-card title="负荷评估">
    <!-- 原来那一行按钮 / 选择器 -->
    <a-row :gutter="16" style="margin-bottom: 20px;">
      <a-col :span="6">
        <a-button type="primary" @click="updateData" style="width: 100%;">同步数据</a-button>
      </a-col>
      <a-col :span="12">
        <a-select v-model:value="selectedId" placeholder="选择训练数据" style="width: 100%">
          <a-select-option v-for="s in sessions" :key="s.session_id" :value="s.session_id">
            {{ s.title }} · {{ s.created }}
          </a-select-option>
        </a-select>
      </a-col>
      <a-col :span="6">
        <a-button type="primary" @click="startAssessment" style="width: 100%;">开始评估</a-button>
      </a-col>
    </a-row>

    <!-- 计算指标卡片 -->
    <a-row :gutter="16" style="margin-bottom: 16px;">
      <a-col :span="8">
        <a-statistic title="最大负荷强度" :value="stats.max" :precision="2" />
      </a-col>
      <a-col :span="8">
        <a-statistic title="最小负荷强度" :value="stats.min" :precision="2" />
      </a-col>
      <a-col :span="8">
        <a-statistic title="平均负荷强度" :value="stats.avg" :precision="2" />
      </a-col>
      <a-col :span="8">
        <a-statistic title="变点检测" :value="change_point" />
      </a-col>
      <!-- <a-col :span="16">
        <a-statistic title="动作识别" :value="motion_reco" />
      </a-col> -->
    </a-row>

    <!-- 图表 -->
    <a-card :bodyStyle="{ height: '460px' }">
      <div ref="assessmentChartRef" style="width: 100%; height: 480px;"></div>
    </a-card>
  </a-card>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import * as echarts from 'echarts'
import axios from 'axios'
import { USER_TOKEN } from "/@/store/constants";

const server = 'http://localhost:8000/';
const user_token = localStorage.getItem(USER_TOKEN);

const assessmentChartRef = ref(null)
const chartInstance = ref(null)          // 复用实例
const selectedId = ref('')
const isAssessing = ref(false)
const sessions = ref([])
const motion_reco = ref('')
const change_point = ref('')

// 评估数据（响应式，图表用）
const assessmentData = reactive([])

// 统计指标（响应式，卡片用）
const stats = reactive({ max: 0, min: 0, avg: 0 })

// 动作字典
const motion_dict = {
  0: '其他',
  1: '仰卧抬膝',
  2: '仰卧直腿上举',
  3: '仰卧交替踏步',
  4: '臀桥',
  5: '坐式伸膝',
  6: '坐式髋内旋',
  7: '坐起训练',
  8: '辅助半蹲',
  9: '辅助侧抬腿',
  10: '辅助交替踏步'
}

/* 初始骨架：带坐标轴文字，无数据 */
// 初始化负荷强度图表
const initAssessmentChart = () => {
  if (!assessmentChartRef.value) return;
  chartInstance.value = echarts.init(assessmentChartRef.value);

  const option = {
    tooltip: { trigger: 'axis' },
    legend: { data: ['负荷强度'] },
    grid: {
      left: '3%',
      right: '5%',
      bottom: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      name: '时间',
      nameLocation: 'middle',
      nameGap: 30,
      data: []                 // 后续通过 updateChart 填入
    },
    yAxis: {
      type: 'value',
      name: '负荷强度',
      position: 'left',
      axisLine: {
        show: true,
        lineStyle: { color: '#ee6666' }
      },
      axisLabel: { formatter: '{value}' }
    },
    series: [
      {
        name: '负荷强度',
        type: 'line',
        yAxisIndex: 0,
        data: assessmentData,
        smooth: true,
        label: {
          show: true,
          position: 'top',
          formatter: '{c}'
        },
        lineStyle: { color: '#ee6666' },
        itemStyle: { color: '#ee6666' }
      }
    ]
  };

  chartInstance.value.setOption(option);
};

/* 更新数据 + 指标 */
const updateChart = () => {
  if (!chartInstance) return
  // 先更新图表
  chartInstance.value.setOption({
    grid: {
      left: '3%',
      right: '5%',
      bottom: '10%',
      containLabel: true
    },
    series: [{ data: assessmentData }]
  });

  // 再计算指标
  if (assessmentData.length) {
    const nums = assessmentData.map(d => (Array.isArray(d) ? d[1] : d)) // 看你返回结构
    stats.max = Math.max(...nums)
    stats.min = Math.min(...nums)
    stats.avg = nums.reduce((a, b) => a + b, 0) / nums.length
  } else {
    stats.max = stats.min = stats.avg = 0
  }
}

/* 拉训练列表 */
const updateData = async () => {
  const { data } = await axios.get(server + `api/train/data_list/${user_token}`)
  sessions.value = data
  console.log(data)
}

/* 拉评估结果 */
const startAssessment = async () => {
  if (!selectedId.value) return alert('请选择训练数据')
  isAssessing.value = true
  try {
    const { data } = await axios.get(
      server + `api/train/data_analyze/${user_token}/${selectedId.value}`
    )
    // 清空旧数据
    assessmentData.length = 0
    // 假设后端返回 { result: [[t1,v1],[t2,v2],...] }
    assessmentData.push(...data.result)
    // 更新图表
    updateChart()

    // 更新动作识别和变点检测
    const res = await axios.get(server + `api/train/motion_analyze/${user_token}/${selectedId.value}`)
    console.log(res.data)
    // motion_reco.value = motion_dict[res.data.motion_reco]
    motion_reco.value = res.data.motion_reco?.length
      ? res.data.motion_reco.map(id => motion_dict[id]).join('-')
      : ''
    change_point.value = res.data.change_point
  } finally {
    isAssessing.value = false
  }
}

onMounted(() => {
  initAssessmentChart()
})
</script>

<style scoped>
.chart-container {
  width: 100%;
  height: 100%;
}
</style>
