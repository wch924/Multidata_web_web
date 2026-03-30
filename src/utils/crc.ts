/**
 * CRC数组处理工具类及数组合并
 */

export class CrcUtil {
  /**
   * 多个数组合并
   *
   * @param first 第一个Uint8Array数组
   * @param rest 其他Uint8Array数组
   * @return 合并后的Uint8Array
   */
  static concatAll(first: Uint8Array, ...rest: Uint8Array[]): Uint8Array {
    let totalLength = first.length;
    for (const array of rest) {
      totalLength += array.length;
    }
    const result = new Uint8Array(totalLength);
    result.set(first);
    let offset = first.length;
    for (const array of rest) {
      result.set(array, offset);
      offset += array.length;
    }
    return result;
  }

  static Table_CRC16_CCITT1021: number[] = [
    0x0000, 0x1021, 0x2042, 0x3063, 0x4084, 0x50a5, 0x60c6, 0x70e7,
    0x8108, 0x9129, 0xa14a, 0xb16b, 0xc18c, 0xd1ad, 0xe1ce, 0xf1ef,
    // ... (其余的CRC表项保持不变)
  ];

  static CCITT_CRC16_FFFF(pData: Uint8Array, size: number): Uint8Array {
    let nAccum = 0x0000;
    for (let i = 0; i < size; i++) {
      nAccum = ((nAccum << 8) ^ this.Table_CRC16_CCITT1021[((nAccum >>> 8) ^ pData[i]) & 0xFF]) & 0xFFFF;
    }
    const bytes = this.shortToByteBig(nAccum);
    return bytes;
  }

  /**
   * 将short转为高字节在前，低字节在后的byte数组（大端）
   * @param n short
   * @return byte[]
   */
  static shortToByteBig(n: number): Uint8Array {
    const b = new Uint8Array(2);
    b[1] = n & 0xff;
    b[0] = (n >> 8) & 0xff;
    return b;
  }
}
