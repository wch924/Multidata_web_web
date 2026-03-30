/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
import * as $protobuf from 'protobufjs';

// Common aliases
const $Reader = $protobuf.Reader,
  $Writer = $protobuf.Writer,
  $util = $protobuf.util;

// Exported root namespace
const $root = $protobuf.roots['default'] || ($protobuf.roots['default'] = {});

export const FerryData = ($root.FerryData = (() => {
  /**
   * Properties of a FerryData.
   * @exports IFerryData
   * @interface IFerryData
   * @property {number|Long|null} [timeStamp] FerryData timeStamp
   * @property {number|null} [heartRate] FerryData heartRate
   * @property {Array.<number>|null} [rriArray] FerryData rriArray
   * @property {number|null} [MAX] FerryData MAX
   * @property {number|null} [MIN] FerryData MIN
   * @property {number|null} [MEAN] FerryData MEAN
   * @property {number|null} [SDNN] FerryData SDNN
   * @property {number|null} [RMSSD] FerryData RMSSD
   * @property {number|null} [SDSD] FerryData SDSD
   * @property {number|null} [NN50] FerryData NN50
   * @property {number|null} [PNN50] FerryData PNN50
   * @property {number|null} [SD1] FerryData SD1
   * @property {number|null} [SD2] FerryData SD2
   * @property {number|null} [IE] FerryData IE
   * @property {number|null} [SE] FerryData SE
   * @property {number|null} [BE] FerryData BE
   * @property {number|null} [GE] FerryData GE
   * @property {number|null} [HF_Peek] FerryData HF_Peek
   * @property {number|null} [HF_Power1] FerryData HF_Power1
   * @property {number|null} [HF_Power2] FerryData HF_Power2
   * @property {number|null} [HF_Power3] FerryData HF_Power3
   * @property {number|null} [LF_Peek] FerryData LF_Peek
   * @property {number|null} [LF_Power1] FerryData LF_Power1
   * @property {number|null} [LF_Power2] FerryData LF_Power2
   * @property {number|null} [LF_Power3] FerryData LF_Power3
   * @property {number|null} [VLF_Peek] FerryData VLF_Peek
   * @property {number|null} [VLF_Power1] FerryData VLF_Power1
   * @property {number|null} [VLF_Power2] FerryData VLF_Power2
   * @property {number|null} [VLF_Power3] FerryData VLF_Power3
   */

  /**
   * Constructs a new FerryData.
   * @exports FerryData
   * @classdesc Represents a FerryData.
   * @implements IFerryData
   * @constructor
   * @param {IFerryData=} [properties] Properties to set
   */
  function FerryData(properties) {
    this.rriArray = [];
    if (properties)
      for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
        if (properties[keys[i]] != null) this[keys[i]] = properties[keys[i]];
  }

  /**
   * FerryData timeStamp.
   * @member {number|Long} timeStamp
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.timeStamp = $util.Long
    ? $util.Long.fromBits(0, 0, false)
    : 0;

  /**
   * FerryData heartRate.
   * @member {number} heartRate
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.heartRate = 0;

  /**
   * FerryData rriArray.
   * @member {Array.<number>} rriArray
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.rriArray = $util.emptyArray;

  /**
   * FerryData MAX.
   * @member {number} MAX
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.MAX = 0;

  /**
   * FerryData MIN.
   * @member {number} MIN
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.MIN = 0;

  /**
   * FerryData MEAN.
   * @member {number} MEAN
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.MEAN = 0;

  /**
   * FerryData SDNN.
   * @member {number} SDNN
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.SDNN = 0;

  /**
   * FerryData RMSSD.
   * @member {number} RMSSD
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.RMSSD = 0;

  /**
   * FerryData SDSD.
   * @member {number} SDSD
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.SDSD = 0;

  /**
   * FerryData NN50.
   * @member {number} NN50
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.NN50 = 0;

  /**
   * FerryData PNN50.
   * @member {number} PNN50
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.PNN50 = 0;

  /**
   * FerryData SD1.
   * @member {number} SD1
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.SD1 = 0;

  /**
   * FerryData SD2.
   * @member {number} SD2
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.SD2 = 0;

  /**
   * FerryData IE.
   * @member {number} IE
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.IE = 0;

  /**
   * FerryData SE.
   * @member {number} SE
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.SE = 0;

  /**
   * FerryData BE.
   * @member {number} BE
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.BE = 0;

  /**
   * FerryData GE.
   * @member {number} GE
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.GE = 0;

  /**
   * FerryData HF_Peek.
   * @member {number} HF_Peek
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.HF_Peek = 0;

  /**
   * FerryData HF_Power1.
   * @member {number} HF_Power1
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.HF_Power1 = 0;

  /**
   * FerryData HF_Power2.
   * @member {number} HF_Power2
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.HF_Power2 = 0;

  /**
   * FerryData HF_Power3.
   * @member {number} HF_Power3
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.HF_Power3 = 0;

  /**
   * FerryData LF_Peek.
   * @member {number} LF_Peek
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.LF_Peek = 0;

  /**
   * FerryData LF_Power1.
   * @member {number} LF_Power1
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.LF_Power1 = 0;

  /**
   * FerryData LF_Power2.
   * @member {number} LF_Power2
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.LF_Power2 = 0;

  /**
   * FerryData LF_Power3.
   * @member {number} LF_Power3
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.LF_Power3 = 0;

  /**
   * FerryData VLF_Peek.
   * @member {number} VLF_Peek
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.VLF_Peek = 0;

  /**
   * FerryData VLF_Power1.
   * @member {number} VLF_Power1
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.VLF_Power1 = 0;

  /**
   * FerryData VLF_Power2.
   * @member {number} VLF_Power2
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.VLF_Power2 = 0;

  /**
   * FerryData VLF_Power3.
   * @member {number} VLF_Power3
   * @memberof FerryData
   * @instance
   */
  FerryData.prototype.VLF_Power3 = 0;

  /**
   * Creates a new FerryData instance using the specified properties.
   * @function create
   * @memberof FerryData
   * @static
   * @param {IFerryData=} [properties] Properties to set
   * @returns {FerryData} FerryData instance
   */
  FerryData.create = function create(properties) {
    return new FerryData(properties);
  };

  /**
   * Encodes the specified FerryData message. Does not implicitly {@link FerryData.verify|verify} messages.
   * @function encode
   * @memberof FerryData
   * @static
   * @param {IFerryData} message FerryData message or plain object to encode
   * @param {$protobuf.Writer} [writer] Writer to encode to
   * @returns {$protobuf.Writer} Writer
   */
  FerryData.encode = function encode(message, writer) {
    if (!writer) writer = $Writer.create();
    if (
      message.timeStamp != null &&
      Object.hasOwnProperty.call(message, 'timeStamp')
    )
      writer.uint32(/* id 1, wireType 0 =*/ 8).int64(message.timeStamp);
    if (
      message.heartRate != null &&
      Object.hasOwnProperty.call(message, 'heartRate')
    )
      writer.uint32(/* id 19, wireType 0 =*/ 152).int32(message.heartRate);
    if (message.rriArray != null && message.rriArray.length) {
      writer.uint32(/* id 20, wireType 2 =*/ 162).fork();
      for (let i = 0; i < message.rriArray.length; ++i)
        writer.int32(message.rriArray[i]);
      writer.ldelim();
    }
    if (message.MAX != null && Object.hasOwnProperty.call(message, 'MAX'))
      writer.uint32(/* id 40, wireType 0 =*/ 320).int32(message.MAX);
    if (message.MIN != null && Object.hasOwnProperty.call(message, 'MIN'))
      writer.uint32(/* id 41, wireType 0 =*/ 328).int32(message.MIN);
    if (message.MEAN != null && Object.hasOwnProperty.call(message, 'MEAN'))
      writer.uint32(/* id 42, wireType 5 =*/ 341).float(message.MEAN);
    if (message.SDNN != null && Object.hasOwnProperty.call(message, 'SDNN'))
      writer.uint32(/* id 43, wireType 5 =*/ 349).float(message.SDNN);
    if (message.RMSSD != null && Object.hasOwnProperty.call(message, 'RMSSD'))
      writer.uint32(/* id 44, wireType 5 =*/ 357).float(message.RMSSD);
    if (message.SDSD != null && Object.hasOwnProperty.call(message, 'SDSD'))
      writer.uint32(/* id 45, wireType 5 =*/ 365).float(message.SDSD);
    if (message.NN50 != null && Object.hasOwnProperty.call(message, 'NN50'))
      writer.uint32(/* id 47, wireType 0 =*/ 376).int32(message.NN50);
    if (message.PNN50 != null && Object.hasOwnProperty.call(message, 'PNN50'))
      writer.uint32(/* id 48, wireType 5 =*/ 389).float(message.PNN50);
    if (
      message.VLF_Peek != null &&
      Object.hasOwnProperty.call(message, 'VLF_Peek')
    )
      writer.uint32(/* id 49, wireType 5 =*/ 397).float(message.VLF_Peek);
    if (
      message.VLF_Power1 != null &&
      Object.hasOwnProperty.call(message, 'VLF_Power1')
    )
      writer.uint32(/* id 50, wireType 5 =*/ 405).float(message.VLF_Power1);
    if (
      message.VLF_Power2 != null &&
      Object.hasOwnProperty.call(message, 'VLF_Power2')
    )
      writer.uint32(/* id 51, wireType 5 =*/ 413).float(message.VLF_Power2);
    if (
      message.VLF_Power3 != null &&
      Object.hasOwnProperty.call(message, 'VLF_Power3')
    )
      writer.uint32(/* id 52, wireType 5 =*/ 421).float(message.VLF_Power3);
    if (
      message.LF_Peek != null &&
      Object.hasOwnProperty.call(message, 'LF_Peek')
    )
      writer.uint32(/* id 53, wireType 5 =*/ 429).float(message.LF_Peek);
    if (
      message.LF_Power1 != null &&
      Object.hasOwnProperty.call(message, 'LF_Power1')
    )
      writer.uint32(/* id 54, wireType 5 =*/ 437).float(message.LF_Power1);
    if (
      message.LF_Power2 != null &&
      Object.hasOwnProperty.call(message, 'LF_Power2')
    )
      writer.uint32(/* id 55, wireType 5 =*/ 445).float(message.LF_Power2);
    if (
      message.LF_Power3 != null &&
      Object.hasOwnProperty.call(message, 'LF_Power3')
    )
      writer.uint32(/* id 56, wireType 5 =*/ 453).float(message.LF_Power3);
    if (
      message.HF_Peek != null &&
      Object.hasOwnProperty.call(message, 'HF_Peek')
    )
      writer.uint32(/* id 57, wireType 5 =*/ 461).float(message.HF_Peek);
    if (
      message.HF_Power1 != null &&
      Object.hasOwnProperty.call(message, 'HF_Power1')
    )
      writer.uint32(/* id 58, wireType 5 =*/ 469).float(message.HF_Power1);
    if (
      message.HF_Power2 != null &&
      Object.hasOwnProperty.call(message, 'HF_Power2')
    )
      writer.uint32(/* id 59, wireType 5 =*/ 477).float(message.HF_Power2);
    if (
      message.HF_Power3 != null &&
      Object.hasOwnProperty.call(message, 'HF_Power3')
    )
      writer.uint32(/* id 60, wireType 5 =*/ 485).float(message.HF_Power3);
    if (message.SD1 != null && Object.hasOwnProperty.call(message, 'SD1'))
      writer.uint32(/* id 62, wireType 5 =*/ 501).float(message.SD1);
    if (message.SD2 != null && Object.hasOwnProperty.call(message, 'SD2'))
      writer.uint32(/* id 63, wireType 5 =*/ 509).float(message.SD2);
    if (message.IE != null && Object.hasOwnProperty.call(message, 'IE'))
      writer.uint32(/* id 64, wireType 5 =*/ 517).float(message.IE);
    if (message.SE != null && Object.hasOwnProperty.call(message, 'SE'))
      writer.uint32(/* id 65, wireType 5 =*/ 525).float(message.SE);
    if (message.BE != null && Object.hasOwnProperty.call(message, 'BE'))
      writer.uint32(/* id 66, wireType 5 =*/ 533).float(message.BE);
    if (message.GE != null && Object.hasOwnProperty.call(message, 'GE'))
      writer.uint32(/* id 67, wireType 5 =*/ 541).float(message.GE);
    return writer;
  };

  /**
   * Encodes the specified FerryData message, length delimited. Does not implicitly {@link FerryData.verify|verify} messages.
   * @function encodeDelimited
   * @memberof FerryData
   * @static
   * @param {IFerryData} message FerryData message or plain object to encode
   * @param {$protobuf.Writer} [writer] Writer to encode to
   * @returns {$protobuf.Writer} Writer
   */
  FerryData.encodeDelimited = function encodeDelimited(message, writer) {
    return this.encode(message, writer).ldelim();
  };

  /**
   * Decodes a FerryData message from the specified reader or buffer.
   * @function decode
   * @memberof FerryData
   * @static
   * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
   * @param {number} [length] Message length if known beforehand
   * @returns {FerryData} FerryData
   * @throws {Error} If the payload is not a reader or valid buffer
   * @throws {$protobuf.util.ProtocolError} If required fields are missing
   */
  FerryData.decode = function decode(reader, length) {
    if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
    let end = length === undefined ? reader.len : reader.pos + length,
      message = new $root.FerryData();
    while (reader.pos < end) {
      let tag = reader.uint32();
      switch (tag >>> 3) {
        case 1: {
          message.timeStamp = reader.int64();
          break;
        }
        case 19: {
          message.heartRate = reader.int32();
          break;
        }
        case 20: {
          if (!(message.rriArray && message.rriArray.length))
            message.rriArray = [];
          if ((tag & 7) === 2) {
            let end2 = reader.uint32() + reader.pos;
            while (reader.pos < end2) message.rriArray.push(reader.int32());
          } else message.rriArray.push(reader.int32());
          break;
        }
        case 40: {
          message.MAX = reader.int32();
          break;
        }
        case 41: {
          message.MIN = reader.int32();
          break;
        }
        case 42: {
          message.MEAN = reader.float();
          break;
        }
        case 43: {
          message.SDNN = reader.float();
          break;
        }
        case 44: {
          message.RMSSD = reader.float();
          break;
        }
        case 45: {
          message.SDSD = reader.float();
          break;
        }
        case 47: {
          message.NN50 = reader.int32();
          break;
        }
        case 48: {
          message.PNN50 = reader.float();
          break;
        }
        case 62: {
          message.SD1 = reader.float();
          break;
        }
        case 63: {
          message.SD2 = reader.float();
          break;
        }
        case 64: {
          message.IE = reader.float();
          break;
        }
        case 65: {
          message.SE = reader.float();
          break;
        }
        case 66: {
          message.BE = reader.float();
          break;
        }
        case 67: {
          message.GE = reader.float();
          break;
        }
        case 57: {
          message.HF_Peek = reader.float();
          break;
        }
        case 58: {
          message.HF_Power1 = reader.float();
          break;
        }
        case 59: {
          message.HF_Power2 = reader.float();
          break;
        }
        case 60: {
          message.HF_Power3 = reader.float();
          break;
        }
        case 53: {
          message.LF_Peek = reader.float();
          break;
        }
        case 54: {
          message.LF_Power1 = reader.float();
          break;
        }
        case 55: {
          message.LF_Power2 = reader.float();
          break;
        }
        case 56: {
          message.LF_Power3 = reader.float();
          break;
        }
        case 49: {
          message.VLF_Peek = reader.float();
          break;
        }
        case 50: {
          message.VLF_Power1 = reader.float();
          break;
        }
        case 51: {
          message.VLF_Power2 = reader.float();
          break;
        }
        case 52: {
          message.VLF_Power3 = reader.float();
          break;
        }
        default:
          reader.skipType(tag & 7);
          break;
      }
    }
    return message;
  };

  /**
   * Decodes a FerryData message from the specified reader or buffer, length delimited.
   * @function decodeDelimited
   * @memberof FerryData
   * @static
   * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
   * @returns {FerryData} FerryData
   * @throws {Error} If the payload is not a reader or valid buffer
   * @throws {$protobuf.util.ProtocolError} If required fields are missing
   */
  FerryData.decodeDelimited = function decodeDelimited(reader) {
    if (!(reader instanceof $Reader)) reader = new $Reader(reader);
    return this.decode(reader, reader.uint32());
  };

  /**
   * Verifies a FerryData message.
   * @function verify
   * @memberof FerryData
   * @static
   * @param {Object.<string,*>} message Plain object to verify
   * @returns {string|null} `null` if valid, otherwise the reason why it is not
   */
  FerryData.verify = function verify(message) {
    if (typeof message !== 'object' || message === null)
      return 'object expected';
    if (message.timeStamp != null && message.hasOwnProperty('timeStamp'))
      if (
        !$util.isInteger(message.timeStamp) &&
        !(
          message.timeStamp &&
          $util.isInteger(message.timeStamp.low) &&
          $util.isInteger(message.timeStamp.high)
        )
      )
        return 'timeStamp: integer|Long expected';
    if (message.heartRate != null && message.hasOwnProperty('heartRate'))
      if (!$util.isInteger(message.heartRate))
        return 'heartRate: integer expected';
    if (message.rriArray != null && message.hasOwnProperty('rriArray')) {
      if (!Array.isArray(message.rriArray)) return 'rriArray: array expected';
      for (let i = 0; i < message.rriArray.length; ++i)
        if (!$util.isInteger(message.rriArray[i]))
          return 'rriArray: integer[] expected';
    }
    if (message.MAX != null && message.hasOwnProperty('MAX'))
      if (!$util.isInteger(message.MAX)) return 'MAX: integer expected';
    if (message.MIN != null && message.hasOwnProperty('MIN'))
      if (!$util.isInteger(message.MIN)) return 'MIN: integer expected';
    if (message.MEAN != null && message.hasOwnProperty('MEAN'))
      if (typeof message.MEAN !== 'number') return 'MEAN: number expected';
    if (message.SDNN != null && message.hasOwnProperty('SDNN'))
      if (typeof message.SDNN !== 'number') return 'SDNN: number expected';
    if (message.RMSSD != null && message.hasOwnProperty('RMSSD'))
      if (typeof message.RMSSD !== 'number') return 'RMSSD: number expected';
    if (message.SDSD != null && message.hasOwnProperty('SDSD'))
      if (typeof message.SDSD !== 'number') return 'SDSD: number expected';
    if (message.NN50 != null && message.hasOwnProperty('NN50'))
      if (!$util.isInteger(message.NN50)) return 'NN50: integer expected';
    if (message.PNN50 != null && message.hasOwnProperty('PNN50'))
      if (typeof message.PNN50 !== 'number') return 'PNN50: number expected';
    if (message.SD1 != null && message.hasOwnProperty('SD1'))
      if (typeof message.SD1 !== 'number') return 'SD1: number expected';
    if (message.SD2 != null && message.hasOwnProperty('SD2'))
      if (typeof message.SD2 !== 'number') return 'SD2: number expected';
    if (message.IE != null && message.hasOwnProperty('IE'))
      if (typeof message.IE !== 'number') return 'IE: number expected';
    if (message.SE != null && message.hasOwnProperty('SE'))
      if (typeof message.SE !== 'number') return 'SE: number expected';
    if (message.BE != null && message.hasOwnProperty('BE'))
      if (typeof message.BE !== 'number') return 'BE: number expected';
    if (message.GE != null && message.hasOwnProperty('GE'))
      if (typeof message.GE !== 'number') return 'GE: number expected';
    if (message.HF_Peek != null && message.hasOwnProperty('HF_Peek'))
      if (typeof message.HF_Peek !== 'number')
        return 'HF_Peek: number expected';
    if (message.HF_Power1 != null && message.hasOwnProperty('HF_Power1'))
      if (typeof message.HF_Power1 !== 'number')
        return 'HF_Power1: number expected';
    if (message.HF_Power2 != null && message.hasOwnProperty('HF_Power2'))
      if (typeof message.HF_Power2 !== 'number')
        return 'HF_Power2: number expected';
    if (message.HF_Power3 != null && message.hasOwnProperty('HF_Power3'))
      if (typeof message.HF_Power3 !== 'number')
        return 'HF_Power3: number expected';
    if (message.LF_Peek != null && message.hasOwnProperty('LF_Peek'))
      if (typeof message.LF_Peek !== 'number')
        return 'LF_Peek: number expected';
    if (message.LF_Power1 != null && message.hasOwnProperty('LF_Power1'))
      if (typeof message.LF_Power1 !== 'number')
        return 'LF_Power1: number expected';
    if (message.LF_Power2 != null && message.hasOwnProperty('LF_Power2'))
      if (typeof message.LF_Power2 !== 'number')
        return 'LF_Power2: number expected';
    if (message.LF_Power3 != null && message.hasOwnProperty('LF_Power3'))
      if (typeof message.LF_Power3 !== 'number')
        return 'LF_Power3: number expected';
    if (message.VLF_Peek != null && message.hasOwnProperty('VLF_Peek'))
      if (typeof message.VLF_Peek !== 'number')
        return 'VLF_Peek: number expected';
    if (message.VLF_Power1 != null && message.hasOwnProperty('VLF_Power1'))
      if (typeof message.VLF_Power1 !== 'number')
        return 'VLF_Power1: number expected';
    if (message.VLF_Power2 != null && message.hasOwnProperty('VLF_Power2'))
      if (typeof message.VLF_Power2 !== 'number')
        return 'VLF_Power2: number expected';
    if (message.VLF_Power3 != null && message.hasOwnProperty('VLF_Power3'))
      if (typeof message.VLF_Power3 !== 'number')
        return 'VLF_Power3: number expected';
    return null;
  };

  /**
   * Creates a FerryData message from a plain object. Also converts values to their respective internal types.
   * @function fromObject
   * @memberof FerryData
   * @static
   * @param {Object.<string,*>} object Plain object
   * @returns {FerryData} FerryData
   */
  FerryData.fromObject = function fromObject(object) {
    if (object instanceof $root.FerryData) return object;
    let message = new $root.FerryData();
    if (object.timeStamp != null)
      if ($util.Long)
        (message.timeStamp = $util.Long.fromValue(
          object.timeStamp
        )).unsigned = false;
      else if (typeof object.timeStamp === 'string')
        message.timeStamp = parseInt(object.timeStamp, 10);
      else if (typeof object.timeStamp === 'number')
        message.timeStamp = object.timeStamp;
      else if (typeof object.timeStamp === 'object')
        message.timeStamp = new $util.LongBits(
          object.timeStamp.low >>> 0,
          object.timeStamp.high >>> 0
        ).toNumber();
    if (object.heartRate != null) message.heartRate = object.heartRate | 0;
    if (object.rriArray) {
      if (!Array.isArray(object.rriArray))
        throw TypeError('.FerryData.rriArray: array expected');
      message.rriArray = [];
      for (let i = 0; i < object.rriArray.length; ++i)
        message.rriArray[i] = object.rriArray[i] | 0;
    }
    if (object.MAX != null) message.MAX = object.MAX | 0;
    if (object.MIN != null) message.MIN = object.MIN | 0;
    if (object.MEAN != null) message.MEAN = Number(object.MEAN);
    if (object.SDNN != null) message.SDNN = Number(object.SDNN);
    if (object.RMSSD != null) message.RMSSD = Number(object.RMSSD);
    if (object.SDSD != null) message.SDSD = Number(object.SDSD);
    if (object.NN50 != null) message.NN50 = object.NN50 | 0;
    if (object.PNN50 != null) message.PNN50 = Number(object.PNN50);
    if (object.SD1 != null) message.SD1 = Number(object.SD1);
    if (object.SD2 != null) message.SD2 = Number(object.SD2);
    if (object.IE != null) message.IE = Number(object.IE);
    if (object.SE != null) message.SE = Number(object.SE);
    if (object.BE != null) message.BE = Number(object.BE);
    if (object.GE != null) message.GE = Number(object.GE);
    if (object.HF_Peek != null) message.HF_Peek = Number(object.HF_Peek);
    if (object.HF_Power1 != null) message.HF_Power1 = Number(object.HF_Power1);
    if (object.HF_Power2 != null) message.HF_Power2 = Number(object.HF_Power2);
    if (object.HF_Power3 != null) message.HF_Power3 = Number(object.HF_Power3);
    if (object.LF_Peek != null) message.LF_Peek = Number(object.LF_Peek);
    if (object.LF_Power1 != null) message.LF_Power1 = Number(object.LF_Power1);
    if (object.LF_Power2 != null) message.LF_Power2 = Number(object.LF_Power2);
    if (object.LF_Power3 != null) message.LF_Power3 = Number(object.LF_Power3);
    if (object.VLF_Peek != null) message.VLF_Peek = Number(object.VLF_Peek);
    if (object.VLF_Power1 != null)
      message.VLF_Power1 = Number(object.VLF_Power1);
    if (object.VLF_Power2 != null)
      message.VLF_Power2 = Number(object.VLF_Power2);
    if (object.VLF_Power3 != null)
      message.VLF_Power3 = Number(object.VLF_Power3);
    return message;
  };

  /**
   * Creates a plain object from a FerryData message. Also converts values to other types if specified.
   * @function toObject
   * @memberof FerryData
   * @static
   * @param {FerryData} message FerryData
   * @param {$protobuf.IConversionOptions} [options] Conversion options
   * @returns {Object.<string,*>} Plain object
   */
  FerryData.toObject = function toObject(message, options) {
    if (!options) options = {};
    let object = {};
    if (options.arrays || options.defaults) object.rriArray = [];
    if (options.defaults) {
      if ($util.Long) {
        let long = new $util.Long(0, 0, false);
        object.timeStamp =
          options.longs === String
            ? long.toString()
            : options.longs === Number
              ? long.toNumber()
              : long;
      } else object.timeStamp = options.longs === String ? '0' : 0;
      object.heartRate = 0;
      object.MAX = 0;
      object.MIN = 0;
      object.MEAN = 0;
      object.SDNN = 0;
      object.RMSSD = 0;
      object.SDSD = 0;
      object.NN50 = 0;
      object.PNN50 = 0;
      object.VLF_Peek = 0;
      object.VLF_Power1 = 0;
      object.VLF_Power2 = 0;
      object.VLF_Power3 = 0;
      object.LF_Peek = 0;
      object.LF_Power1 = 0;
      object.LF_Power2 = 0;
      object.LF_Power3 = 0;
      object.HF_Peek = 0;
      object.HF_Power1 = 0;
      object.HF_Power2 = 0;
      object.HF_Power3 = 0;
      object.SD1 = 0;
      object.SD2 = 0;
      object.IE = 0;
      object.SE = 0;
      object.BE = 0;
      object.GE = 0;
    }
    if (message.timeStamp != null && message.hasOwnProperty('timeStamp'))
      if (typeof message.timeStamp === 'number')
        object.timeStamp =
          options.longs === String
            ? String(message.timeStamp)
            : message.timeStamp;
      else
        object.timeStamp =
          options.longs === String
            ? $util.Long.prototype.toString.call(message.timeStamp)
            : options.longs === Number
              ? new $util.LongBits(
                message.timeStamp.low >>> 0,
                message.timeStamp.high >>> 0
              ).toNumber()
              : message.timeStamp;
    if (message.heartRate != null && message.hasOwnProperty('heartRate'))
      object.heartRate = message.heartRate;
    if (message.rriArray && message.rriArray.length) {
      object.rriArray = [];
      for (let j = 0; j < message.rriArray.length; ++j)
        object.rriArray[j] = message.rriArray[j];
    }
    if (message.MAX != null && message.hasOwnProperty('MAX'))
      object.MAX = message.MAX;
    if (message.MIN != null && message.hasOwnProperty('MIN'))
      object.MIN = message.MIN;
    if (message.MEAN != null && message.hasOwnProperty('MEAN'))
      object.MEAN =
        options.json && !isFinite(message.MEAN)
          ? String(message.MEAN)
          : message.MEAN;
    if (message.SDNN != null && message.hasOwnProperty('SDNN'))
      object.SDNN =
        options.json && !isFinite(message.SDNN)
          ? String(message.SDNN)
          : message.SDNN;
    if (message.RMSSD != null && message.hasOwnProperty('RMSSD'))
      object.RMSSD =
        options.json && !isFinite(message.RMSSD)
          ? String(message.RMSSD)
          : message.RMSSD;
    if (message.SDSD != null && message.hasOwnProperty('SDSD'))
      object.SDSD =
        options.json && !isFinite(message.SDSD)
          ? String(message.SDSD)
          : message.SDSD;
    if (message.NN50 != null && message.hasOwnProperty('NN50'))
      object.NN50 = message.NN50;
    if (message.PNN50 != null && message.hasOwnProperty('PNN50'))
      object.PNN50 =
        options.json && !isFinite(message.PNN50)
          ? String(message.PNN50)
          : message.PNN50;
    if (message.VLF_Peek != null && message.hasOwnProperty('VLF_Peek'))
      object.VLF_Peek =
        options.json && !isFinite(message.VLF_Peek)
          ? String(message.VLF_Peek)
          : message.VLF_Peek;
    if (message.VLF_Power1 != null && message.hasOwnProperty('VLF_Power1'))
      object.VLF_Power1 =
        options.json && !isFinite(message.VLF_Power1)
          ? String(message.VLF_Power1)
          : message.VLF_Power1;
    if (message.VLF_Power2 != null && message.hasOwnProperty('VLF_Power2'))
      object.VLF_Power2 =
        options.json && !isFinite(message.VLF_Power2)
          ? String(message.VLF_Power2)
          : message.VLF_Power2;
    if (message.VLF_Power3 != null && message.hasOwnProperty('VLF_Power3'))
      object.VLF_Power3 =
        options.json && !isFinite(message.VLF_Power3)
          ? String(message.VLF_Power3)
          : message.VLF_Power3;
    if (message.LF_Peek != null && message.hasOwnProperty('LF_Peek'))
      object.LF_Peek =
        options.json && !isFinite(message.LF_Peek)
          ? String(message.LF_Peek)
          : message.LF_Peek;
    if (message.LF_Power1 != null && message.hasOwnProperty('LF_Power1'))
      object.LF_Power1 =
        options.json && !isFinite(message.LF_Power1)
          ? String(message.LF_Power1)
          : message.LF_Power1;
    if (message.LF_Power2 != null && message.hasOwnProperty('LF_Power2'))
      object.LF_Power2 =
        options.json && !isFinite(message.LF_Power2)
          ? String(message.LF_Power2)
          : message.LF_Power2;
    if (message.LF_Power3 != null && message.hasOwnProperty('LF_Power3'))
      object.LF_Power3 =
        options.json && !isFinite(message.LF_Power3)
          ? String(message.LF_Power3)
          : message.LF_Power3;
    if (message.HF_Peek != null && message.hasOwnProperty('HF_Peek'))
      object.HF_Peek =
        options.json && !isFinite(message.HF_Peek)
          ? String(message.HF_Peek)
          : message.HF_Peek;
    if (message.HF_Power1 != null && message.hasOwnProperty('HF_Power1'))
      object.HF_Power1 =
        options.json && !isFinite(message.HF_Power1)
          ? String(message.HF_Power1)
          : message.HF_Power1;
    if (message.HF_Power2 != null && message.hasOwnProperty('HF_Power2'))
      object.HF_Power2 =
        options.json && !isFinite(message.HF_Power2)
          ? String(message.HF_Power2)
          : message.HF_Power2;
    if (message.HF_Power3 != null && message.hasOwnProperty('HF_Power3'))
      object.HF_Power3 =
        options.json && !isFinite(message.HF_Power3)
          ? String(message.HF_Power3)
          : message.HF_Power3;
    if (message.SD1 != null && message.hasOwnProperty('SD1'))
      object.SD1 =
        options.json && !isFinite(message.SD1)
          ? String(message.SD1)
          : message.SD1;
    if (message.SD2 != null && message.hasOwnProperty('SD2'))
      object.SD2 =
        options.json && !isFinite(message.SD2)
          ? String(message.SD2)
          : message.SD2;
    if (message.IE != null && message.hasOwnProperty('IE'))
      object.IE =
        options.json && !isFinite(message.IE) ? String(message.IE) : message.IE;
    if (message.SE != null && message.hasOwnProperty('SE'))
      object.SE =
        options.json && !isFinite(message.SE) ? String(message.SE) : message.SE;
    if (message.BE != null && message.hasOwnProperty('BE'))
      object.BE =
        options.json && !isFinite(message.BE) ? String(message.BE) : message.BE;
    if (message.GE != null && message.hasOwnProperty('GE'))
      object.GE =
        options.json && !isFinite(message.GE) ? String(message.GE) : message.GE;
    return object;
  };

  /**
   * Converts this FerryData to JSON.
   * @function toJSON
   * @memberof FerryData
   * @instance
   * @returns {Object.<string,*>} JSON object
   */
  FerryData.prototype.toJSON = function toJSON() {
    return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
  };

  /**
   * Gets the default type url for FerryData
   * @function getTypeUrl
   * @memberof FerryData
   * @static
   * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
   * @returns {string} The default type url
   */
  FerryData.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
    if (typeUrlPrefix === undefined) {
      typeUrlPrefix = 'type.googleapis.com';
    }
    return typeUrlPrefix + '/FerryData';
  };

  return FerryData;
})());

export { $root as default };
