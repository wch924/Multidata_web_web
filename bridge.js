// bridge.js
const net = require('net')
const WebSocket = require('ws')
const wss = new WebSocket.Server({ port: 8088 })

wss.on('connection', ws => {
  const tcp = net.createConnection({ port: 7003, host: '127.0.0.1' })
  tcp.setNoDelay(true)
  let headCache = Buffer.alloc(0)   // 用于找头
  let bodyCache = Buffer.alloc(0)   // 用于拼体

  tcp.on('connect', () => console.log('[bridge] TCP 已连接 7003'))

  tcp.on('data', chunk => {
    headCache = Buffer.concat([headCache, chunk])

    // 1. 先找头 0xffdd
    while (headCache.length >= 2) {
      if (headCache[0] === 0xff && headCache[1] === 0xdd) {
        // 2. 再收够 1478 字节体
        if (headCache.length >= 1480) {
          const frame = headCache.subarray(2, 1480) // 1478 字节体
          headCache = headCache.subarray(1480)      // 剩余留给下一帧
          ws.send(frame)                            // 转给前端
          continue
        }
        break // 体还没收够，等下次 data
      } else {
        // 不是头，滑窗 1 字节继续找
        headCache = headCache.subarray(1)
      }
    }
  })

  tcp.on('close', () => ws.close())
  tcp.on('error', e => console.error('[bridge] TCP 错误', e))
  ws.on('close', () => tcp.destroy())
})
