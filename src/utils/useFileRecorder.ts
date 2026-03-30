import { createWriteStream } from 'streamsaver'

export function useFileRecorder() {
  let writer: WritableStreamDefaultWriter<string> | null = null

  async function start(filename: string) {
    const fileStream = createWriteStream(filename)
    writer = fileStream.getWriter()
    await writer.write('timestamp,heartRate,rri\n') // 写表头
  }

  function writeRow(ts: number, value: number) {
    if (!writer) return
    writer.write(`${ts},${value}\n`)
  }

  async function stop() {
    await writer?.close()
    writer = null
  }

  return { start, writeRow, stop }
}
