// src/composables/useNoitomTCP.ts
import { ref, onUnmounted } from 'vue'

/** 一帧完整数据：与 Python 对齐 */
export interface NoitomFrame {
  ts: number               // 前端收到时刻（performance.now）
  version?: number
  dataCount?: number
  withDisp?: boolean
  withReference?: boolean
  avatarIndex?: number
  avatarName?: string
  frameIndex?: number
  rotation?: number
  timecode?: number
  timecodeSubframe?: number
  skeleton: number[]       // 27*6=162 维，同 Python
}

export function useNoitomTCP(url = 'ws://localhost:8088', saveTime = true) {
  const connected = ref(false)
  const skeleton = ref<number[]>([])          // 仅骨架，兼容旧代码
  const ts = ref(0)
  const frame = ref<NoitomFrame | null>(null) // 完整帧（可选）

  let ws: WebSocket | null = null
  // const sensorIdx = [0, 1, 2, 3, 4, 5, 6, 9, 12, 13, 14, 15, 16, 18, 22, 26, 30, 34, 36, 37, 38, 39, 41, 45, 49, 53, 57]
  const sensorIdx = [0, 7, 8, 9, 10, 11, 12, 36, 37, 38, 39, 13, 14, 15, 16, 4, 5, 6, 1, 2, 3]
  /* ---------- 连接 ---------- */
  function connect() {
    if (ws) return
    ws = new WebSocket(url)
    ws.binaryType = 'arraybuffer'

    ws.onopen = () => (connected.value = true)
    ws.onclose = () => (connected.value = false)
    ws.onerror = () => (connected.value = false)

    ws.onmessage = (e) => {
      const buf = new Uint8Array(e.data)
      // 1. 长度校验（Python 收到 1478 字节体）
      if (buf.length !== 1478) return

      const dv = new DataView(buf.buffer)

      // 2. 可选字段（与 Python 逐字节对齐）
      let out: NoitomFrame = { ts: performance.now(), skeleton: [] }
      if (!saveTime) {
        out.version = dv.getFloat32(0, false)           // >f
        out.dataCount = dv.getUint16(4, false)          // >h
        out.withDisp = dv.getUint8(6) !== 0
        out.withReference = dv.getUint8(7) !== 0
        out.avatarIndex = dv.getUint32(8, false)        // >I
        out.avatarName = new TextDecoder().decode(buf.slice(12, 44)).replace(/\0/g, '')
        out.frameIndex = dv.getUint32(44, false)
        out.rotation = dv.getUint32(48, false)
        out.timecode = dv.getUint32(52, false)
        out.timecodeSubframe = dv.getUint32(56, false)
      }

      // 3. 令牌校验（同 Python）
      const headToken2 = buf.slice(60, 62)
      if (headToken2[0] !== 0xff || headToken2[1] !== 0xee) return

      // 4. 解析 59*6 浮点（小端 <f）
      const f32 = new Float32Array(59 * 6)
      for (let i = 0; i < 59 * 6; i++) f32[i] = dv.getFloat32(62 + i * 4, true)

      // 5. 抽 21 关节（同 sensor_index）——只取算法需要的21关节的空间位置
      const joints: number[] = []
      sensorIdx.forEach(j => joints.push(...f32.slice(j * 6, j * 6 + 3)))
      out.skeleton = joints

      // 6. 对外暴露
      skeleton.value = joints
      ts.value = out.ts
      frame.value = out
    }
  }

  /* ---------- 断开 ---------- */
  function disconnect() {
    ws?.close()
    ws = null
  }
  onUnmounted(disconnect)

  return { connected, skeleton, ts, frame, connect, disconnect }
}
