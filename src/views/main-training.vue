<template>
  <a-card title="训练控制面板">
    <!-- 第一排：查找与选择 -->
    <a-row :gutter="16" style="margin-bottom: 12px;">
      <a-col :span="12">
        <a-button type="primary" @click="findDevices" style="width: 100%;">
          {{ findBtText }}
        </a-button>
      </a-col>

      <a-col :span="12">
        <a-button type="primary" @click="connectNoitom" style="width: 100%;">
          {{ findNTText }}
        </a-button>
      </a-col>
    </a-row>

    <!-- 第二排：控制与保存 -->
    <a-row :gutter="16" style="margin-bottom: 20px;">
      <a-col :span="6"><a-button type="primary" :disabled="((!isDeviceReady) || (!isNoitomReady))" :loading="isTraining"
                                 @click="startTraining" style="width: 100%;">
        {{ isTraining ? '正在训练' : '开始训练' }}
      </a-button></a-col>
      <a-col :span="6"><a-button danger :disabled="!isTraining" @click="stopTraining"
                                 style="width: 100%;">结束训练</a-button></a-col>
      <a-col :span="6"><a-button @click="upload_data" :disabled="isTraining"
                                 style="width: 100%;">上传数据</a-button></a-col>
      <a-col :span="6"><a-button @click="saveData" :disabled="isTraining" style="width: 100%;">保存数据</a-button></a-col>
    </a-row>
  </a-card>

  <!-- 图表区域 -->
  <a-card title="实时数据监测">
    <a-row>
      <a-col :span="24">
        <div ref="heartRateChartRef" style="width: 100%; height: 480px;"></div>
      </a-col>
    </a-row>
    <a-row>
      <a-col :span="24">
        <div ref="motionChartRef" style="width: 100%; height: 480px;"></div>
      </a-col>
    </a-row>
  </a-card>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import * as echarts from 'echarts';
import { useBluetooth } from '@vueuse/core';
import { hexToUint8Array, ab2hex, intToHexstring } from '/@/utils';
import { CrcUtil } from '/@/utils/crc';
import { FerryData } from '/@/utils/FarFerry'
import { message } from 'ant-design-vue';
import { useNoitomTCP } from './useNoitomTCP'
import axios from 'axios';
import { USER_TOKEN, BASE_URL } from '/@/store/constants';

// 状态量
const isDeviceReady = ref(false);  // 是否已连接设备
const isNoitomReady = ref(false);  // 是否已连接Noitom设备
const isTraining = ref(false);

// 按键文本切换
const findBtText = ref('查找连接心电带设备');
const findNTText = ref('查找连接运动传感器设备');

// 蓝牙设备相关
const heart_rate_uuid = "0000fff1-0000-1000-8000-00805f9b34fb";
const heart_rate_characteristic_uuid = "0000fff2-0000-1000-8000-00805f9b34fb";

// 图表相关
const heartRateChartRef = ref(null);
const heartRateChartInstance = ref(null);
const motionChartRef = ref(null);
const motionChartInstance = ref(null);

// 心电数据和图表更新
let heartRateData = [];
let heartRateTimestamps = [];
let rriArray = [];
let max_len = 50;

// 动捕数据和图表更新
let motionData_HIPPOS = [];
let motionTimestamps = [];
let max_len_motion = 30;

// 保存数据
let heartRateDataSaved = [];
let motionDataSaved = [];

// 蓝牙连接对象持久化
let btServer = null;
let btCharacteristic = null;

// 蓝牙连接
const { isSupported, isConnected, device: bluetoothDevice, requestDevice, server, error } = useBluetooth({
  acceptAllDevices: true,
  optionalServices: [heart_rate_uuid],
});

// 动作捕捉Noitom
const ws = useNoitomTCP()

// 模拟查找设备
const findDevices = () => {
  requestDevice().then(() => {
    console.log('连接中...');
  });
};

// 连接Noitom设备
const connectNoitom = () => {
  ws.connect()
  findNTText.value = '已连接Noitom设备'
  console.log('Noitom设备已连接')
  isNoitomReady.value = true
}

// 动捕数据更新
watch(ws.skeleton, (sk) => {
  console.log('动作捕捉数据:', sk)
  if (!sk.length) return

  if (isTraining.value) {
    motionData_HIPPOS.push(sk[0] * sk[0] + sk[1] * sk[1] + sk[2] * sk[2])
    motionTimestamps.push(ws.ts.value)
    if (motionData_HIPPOS.length > max_len_motion) {  // 固定长度显示数据
      motionData_HIPPOS.shift()

      motionTimestamps.shift()
    }
    updateSensorCharts()  // 更新图表
    motionDataSaved.push(ws.ts.value, sk)
  }
})

// 监听蓝牙心电带
// 监听蓝牙心电带
watch(bluetoothDevice, async (newDevice) => {
  if (newDevice) {
    console.log('选择的设备是:', newDevice);
    if (newDevice.name.startsWith('MP-GT_')) {
      await connectToDevice(newDevice);
    }
  }
});

// 带重试机制的连接函数
const connectToDevice = async (device, retries = 3) => {
  let attempt = 0;
  while (attempt < retries) {
    try {
      attempt++;
      console.log(`尝试连接设备 (第 ${attempt} 次)...`);
      findBtText.value = `正在连接... (尝试 ${attempt}/${retries})`;

      // 1. 连接 GATT Server
      // 如果已经连接，先断开以确保干净的状态
      if (device.gatt.connected) {
        device.gatt.disconnect();
        await new Promise(r => setTimeout(r, 500)); // 等待断开
      }

      btServer = await device.gatt.connect();

      // 检查连接状态
      if (!btServer || !device.gatt.connected) {
        throw new Error("GATT连接后状态仍为断开");
      }

      // 绑定断开事件 (注意：防止重复绑定)
      device.removeEventListener('gattserverdisconnected', handleDisconnect);
      device.addEventListener('gattserverdisconnected', handleDisconnect);

      findBtText.value = '已连接设备: ' + device.name;
      message.success('已连接设备');

      // 2. 获取服务
      // 增加短暂延时确保连接稳定
      await new Promise(resolve => setTimeout(resolve, 1000));

      // 再次检查连接状态
      if (!device.gatt.connected) throw new Error("获取服务前设备已断开");

      const service = await btServer.getPrimaryService(heart_rate_uuid);

      // 3. 获取特征值
      if (!device.gatt.connected) throw new Error("获取特征值前设备已断开");
      btCharacteristic = await service.getCharacteristic(heart_rate_characteristic_uuid);

      // 4. 写入时间同步指令
      if (btCharacteristic.properties.write) {
        const timeStampString = intToHexstring(new Date().getTime(), 6);
        const timeByte = hexToUint8Array("4754010009A00101" + timeStampString);
        const timeCrc = CrcUtil.CCITT_CRC16_FFFF(timeByte, timeByte.length);
        const vytes = CrcUtil.concatAll(timeByte, timeCrc);
        if (vytes[0] == 0x47) {
          await btCharacteristic.writeValue(vytes.buffer);
        }
      }

      // 5. 开启通知
      if (btCharacteristic.properties.notify) {
        await btCharacteristic.startNotifications();
        btCharacteristic.addEventListener('characteristicvaluechanged', handleCharacteristicValueChanged);
      }

      // 6. 标记设备就绪
      isDeviceReady.value = true;
      console.log('设备连接并配置成功');
      return; // 成功退出

    } catch (err) {
      console.error(`第 ${attempt} 次连接失败:`, err);
      if (attempt >= retries) {
        message.error('连接失败，请重试: ' + err.message);
        handleDisconnect(); // 最终失败，清理状态
      } else {
        // 等待后重试
        await new Promise(r => setTimeout(r, 1500));
      }
    }
  }
};

// 处理蓝牙数据
const handleCharacteristicValueChanged = (event) => {
  const value = event.target.value;
  const buf = hexToUint8Array(ab2hex(value.buffer).substr(30));
  const valueout = FerryData.decode(buf);
  console.log(valueout.heartRate)

  if (isTraining.value) {
    // 更新图表
    heartRateData.push(valueout.heartRate);
    heartRateTimestamps.push(valueout.timeStamp);
    rriArray.push(...valueout.rriArray);
    if (heartRateData.length > max_len) {
      heartRateData.shift();
      heartRateTimestamps.shift();
    }
    if (rriArray.length > max_len) {
      rriArray.shift();
    }
    updateHeartRateChart();

    // 保存数据更新
    heartRateDataSaved.push(
        { timeStamp: valueout.timeStamp, heartRate: valueout.heartRate, rriArray: valueout.rriArray }
    );
  }
};

// 处理断开连接
const handleDisconnect = () => {
  console.log('蓝牙设备已断开');
  findBtText.value = '查找连接心电带设备';
  isDeviceReady.value = false;
  btServer = null;
  btCharacteristic = null;
  // 如果正在训练，可能需要停止训练或提示用户
  if (isTraining.value) {
    message.warning('设备已断开，训练可能中断');
  }
};

// 开始训练响应函数
const startTraining = () => {
  isTraining.value = true;
  // 清空所有数据
  heartRateData = [];
  heartRateTimestamps = [];
  rriArray = [];

  motionData_HIPPOS = [];
  motionTimestamps = [];

  updateSensorCharts();
  updateHeartRateChart();
  motionDataSaved = [];
  heartRateDataSaved = [];
};

// 结束训练响应函数
const stopTraining = () => {
  isTraining.value = false;

  // 断开蓝牙设备
  if (btServer && btServer.connected) {
    btServer.disconnect();
    // handleDisconnect 会被 gattserverdisconnected 事件触发
  } else {
    // 如果已经断开或未连接，手动调用清理
    handleDisconnect();
  }

  // 断开Noitom设备
  ws.disconnect();
  findNTText.value = '连接Noitom设备';
  isNoitomReady.value = false;

  message.success('训练结束');
};

// 上传数据
const upload_data = () => {
  const user_token = localStorage.getItem(USER_TOKEN);
  if (!user_token) {
    message.error('请先登录');
    return;
  }

  const payload = {
    heart: convertToCSV(heartRateDataSaved),
    motion: motionConvertCSV(motionDataSaved),
    heartName: `heart_rate.csv`,
    motionName: `noitom_motion.csv`
  }

  const blob = new Blob([JSON.stringify(payload)], {type: 'application/json'})
  const form = new FormData()
  form.append('file', blob, 'pack.json')
  form.append('title', '双CSV训练包')

  axios.post(`${BASE_URL}/api/train/data_post/${user_token}`, form)
      .then(response => {
        console.log(response.data);
        message.success('数据上传成功');
      })
      .catch(error => {
        console.error(error);
        message.error('数据上传失败');
      });
}

// 保存数据响应函数
const saveData = async () => {
  await saveToFile(convertToCSV(heartRateDataSaved), 'heart_rate');
  await saveToFile(motionConvertCSV(motionDataSaved), 'noitom_motion');
}

// CSV 数据转换
const convertToCSV = (data) => {
  const header = 'Timestamp,HeartRate,RRI\n';
  const rows = data.map(point =>
      `${point.timeStamp},${point.heartRate},${point.rriArray[0]}`
  ).join('\n');
  return header + rows;
};

// 动捕数据转换
const motionConvertCSV = (data) => {
  const header = [
    "TimeStamp(s)",
    "HipsXPos", "HipsYPos", "HipsZPos", "HipsXRot", "HipsYRot", "HipsZRot",
    "RightUpLegXPos", "RightUpLegYPos", "RightUpLegZPos", "RightUpLegXRot", "RightUpLegYRot", "RightUpLegZRot",
    "RightLegXPos", "RightLegYPos", "RightLegZPos", "RightLegXRot", "RightLegYRot", "RightLegZRot",
    "RightFootXPos", "RightFootYPos", "RightFootZPos", "RightFootXRot", "RightFootYRot", "RightFootZRot",
    "LeftUpLegXPos", "LeftUpLegYPos", "LeftUpLegZPos", "LeftUpLegXRot", "LeftUpLegYRot", "LeftUpLegZRot",
    "LeftLegXPos", "LeftLegYPos", "LeftLegZPos", "LeftLegXRot", "LeftLegYRot", "LeftLegZRot",
    "LeftFootXPos", "LeftFootYPos", "LeftFootZPos", "LeftFootXRot", "LeftFootYRot", "LeftFootZRot",
    "Spine2XPos", "Spine2YPos", "Spine2ZPos", "Spine2XRot", "Spine2YRot", "Spine2ZRot",
    "HeadXPos", "HeadYPos", "HeadZPos", "HeadXRot", "HeadYRot", "HeadZRot",
    "RightShoulderXPos", "RightShoulderYPos", "RightShoulderZPos", "RightShoulderXRot", "RightShoulderYRot", "RightShoulderZRot",
    "RightArmXPos", "RightArmYPos", "RightArmZPos", "RightArmXRot", "RightArmYRot", "RightArmZRot",
    "RightForeArmXPos", "RightForeArmYPos", "RightForeArmZPos", "RightForeArmXRot", "RightForeArmYRot", "RightForeArmZRot",
    "RightHandXPos", "RightHandYPos", "RightHandZPos", "RightHandXRot", "RightHandYRot", "RightHandZRot",
    "RightThumb2XPos", "RightThumb2YPos", "RightThumb2ZPos", "RightThumb2XRot", "RightThumb2YRot", "RightThumb2ZRot",
    "RightIndex2XPos", "RightIndex2YPos", "RightIndex2ZPos", "RightIndex2XRot", "RightIndex2YRot", "RightIndex2ZRot",
    "RightMiddle2XPos", "RightMiddle2YPos", "RightMiddle2ZPos", "RightMiddle2XRot", "RightMiddle2YRot", "RightMiddle2ZRot",
    "RightRing2XPos", "RightRing2YPos", "RightRing2ZPos", "RightRing2XRot", "RightRing2YRot", "RightRing2ZRot",
    "RightPinky2XPos", "RightPinky2YPos", "RightPinky2ZPos", "RightPinky2XRot", "RightPinky2YRot", "RightPinky2ZRot",
    "LeftShoulderXPos", "LeftShoulderYPos", "LeftShoulderZPos", "LeftShoulderXRot", "LeftShoulderYRot", "LeftShoulderZRot",
    "LeftArmXPos", "LeftArmYPos", "LeftArmZPos", "LeftArmXRot", "LeftArmYRot", "LeftArmZRot",
    "LeftForeArmXPos", "LeftForeArmYPos", "LeftForeArmZPos", "LeftForeArmXRot", "LeftForeArmYRot", "LeftForeArmZRot",
    "LeftHandXPos", "LeftHandYPos", "LeftHandZPos", "LeftHandXRot", "LeftHandYRot", "LeftHandZRot",
    "LeftThumb2XPos", "LeftThumb2YPos", "LeftThumb2ZPos", "LeftThumb2XRot", "LeftThumb2YRot", "LeftThumb2ZRot",
    "LeftIndex2XPos", "LeftIndex2YPos", "LeftIndex2ZPos", "LeftIndex2XRot", "LeftIndex2YRot", "LeftIndex2ZRot",
    "LeftMiddle2XPos", "LeftMiddle2YPos", "LeftMiddle2ZPos", "LeftMiddle2XRot", "LeftMiddle2YRot", "LeftMiddle2ZRot",
    "LeftRing2XPos", "LeftRing2YPos", "LeftRing2ZPos", "LeftRing2XRot", "LeftRing2YRot", "LeftRing2ZRot",
    "LeftPinky2XPos", "LeftPinky2YPos", "LeftPinky2ZPos", "LeftPinky2XRot", "LeftPinky2YRot", "LeftPinky2ZRot"
  ]
      .map(header => `${header}`)
      .join(',');
  const rows = []

  // 每 163 个一组：1 个时间戳 + 162 个关节
  for (let i = 0; i < data.length; i += 2) {
    const ts = data[i]      // 时间戳
    const joints = data[i + 1]  // 关节数据
    rows.push(`${ts},${joints.join(',')}`)
  }
  return header + '\n' + rows.join('\n')
}

// 文件保存函数
const saveToFile = async (csvContent, name) => {
  try {
    const handle = await window.showSaveFilePicker({
      suggestedName: name + `_${Date.now()}.csv`,
      types: [{
        description: 'CSV Files',
        accept: {'text/csv': ['.csv']}
      }]
    });

    const writable = await handle.createWritable();
    await writable.write(csvContent);
    await writable.close();
  } catch (error) {
    console.error('文件保存失败:', error);
  }
};

// 初始化心电/心电图表
const initHeartRateChart = () => {
  heartRateChartInstance.value = echarts.init(heartRateChartRef.value);
  const option = {
    tooltip: {trigger: 'axis'},
    legend: {data: ['心电', 'RRI']},
    grid: {left: '5%', right: '5%', bottom: '10%', containLabel: true},
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: heartRateTimestamps
    },
    yAxis: [
      {
        type: 'value',
        name: '心电 (BPM)',
        position: 'left',
        axisLine: {show: true, lineStyle: {color: '#5470c6'}},
        axisLabel: {formatter: '{value}'}
      },
      {
        type: 'value',
        name: 'RRI (ms)',
        position: 'right',
        axisLine: {show: true, lineStyle: {color: '#91cc75'}},
        axisLabel: {formatter: '{value}'}
      }
    ],
    series: [
      {
        name: '心电',
        type: 'line',
        yAxisIndex: 0,
        data: heartRateData,
        smooth: true,
        label: {show: true, position: 'top', formatter: '{c}'},
        lineStyle: {color: '#5470c6'},
        itemStyle: {color: '#5470c6'}
      },
      {
        name: 'RRI',
        type: 'line',
        yAxisIndex: 1,
        data: rriArray,
        smooth: true,
        label: {show: true, position: 'bottom', formatter: '{c}'},
        lineStyle: {color: '#91cc75'},
        itemStyle: {color: '#91cc75'}
      }
    ]
  };
  heartRateChartInstance.value.setOption(option);
};

// 更新心电图表
const updateHeartRateChart = () => {
  if (heartRateChartInstance.value) {
    heartRateChartInstance.value.setOption({
      xAxis: {
        data: heartRateTimestamps
      },
      series: [
        {data: heartRateData},
        {data: rriArray}
      ]
    });
  }
};

// 初始化动捕数据图表
const initSensorCharts = () => {
  motionChartInstance.value = echarts.init(motionChartRef.value);
  const option = {
    tooltip: {trigger: 'axis'},
    legend: {data: ['HipsPos']},  // 这里必须是数组
    grid: {left: '5%', right: '5%', bottom: '10%', containLabel: true},
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: motionTimestamps
    },
    yAxis: [
      {
        type: 'value',
        name: 'HipsPos',
        position: 'left',
        axisLine: {show: true, lineStyle: {color: '#5470c6'}},
        axisLabel: {formatter: '{value}'}
      }
    ],
    series: [
      {
        name: 'HipsPos',
        type: 'line',
        yAxisIndex: 0,
        data: motionData_HIPPOS,
        smooth: true,
        label: {show: true, position: 'top', formatter: '{c}'},
        lineStyle: {color: '#5470c6'},
        itemStyle: {color: '#5470c6'}
      }
    ]
  };
  motionChartInstance.value.setOption(option);
};

// 更新动捕数据图表
const updateSensorCharts = () => {
  if (motionChartInstance.value) {
    motionChartInstance.value.setOption(
        {
          xAxis: {
            data: motionTimestamps
          },
          series: [
            {
              data: motionData_HIPPOS
            }
          ]
        }
    );
  }
};

// 页面加载完成后初始化图表
onMounted(() => {
  initHeartRateChart();
  initSensorCharts();
});
</script>

<style>
#heartRateChart,
#sensor1Chart,
#sensor2Chart,
#sensor3Chart {
  width: 100%;
  height: 300px;
}

.chart-container {
  width: 100%;
  height: 300px;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
