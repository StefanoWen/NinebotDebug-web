/**
 * 固件中文名映射（把文件名翻译成一句人话）
 * 文件名仍保留在副标题里，方便和上游仓库对照。
 */

export type FirmwareKind = '原厂' | '解速' | '解锁' | '救砖'

export interface FirmwareLabel {
  /** 中文名 */
  name: string
  /** 分类标签 */
  kind: FirmwareKind
  /** 一行补充说明 */
  note?: string
}

export const FIRMWARE_LABELS: Record<string, FirmwareLabel> = {
  DIS_STOCK: { name: 'MZ MIX 2024 · 原厂 v601', kind: '原厂' },
  DIS_SPEED: { name: 'MZ MIX 2024 · 仅解速 v601', kind: '解速' },
  DIS_UNLOCK_V1: { name: 'MZ MIX 2024 · 显示解锁 + 时间电压 V1', kind: '解锁' },
  DIS_UNLOCK_V2: { name: 'MZ MIX 2024 · 显示解锁 + 时间电压 V2', kind: '解锁' },
  DIS_STOCK_V1: { name: 'MZ MIX 2024 · 原厂 + 时间电压 V1', kind: '原厂' },
  DIS_STOCK_V2: { name: 'MZ MIX 2024 · 原厂 + 时间电压 V2', kind: '原厂' },

  MZ3_STOCK: { name: 'MZ3 30 · 原厂 v2.37.8412', kind: '原厂' },
  MZ3_SPEED: { name: 'MZ3 30 · 解速', kind: '解速' },

  MMAX2_STOCK: { name: 'Mmax2 110P · 原厂 v6.4.1', kind: '原厂' },
  MMAX2_SPEED: { name: 'Mmax2 110P · 解速（第三方）', kind: '解速', note: '第三方上传，写入前请确认来源' },

  MZMIX25_STOCK: { name: 'MZ MIX 25 · 原厂 v3.1.5', kind: '原厂' },
  MZMIX25_SPEED: { name: 'MZ MIX 25 · 解速（第三方）', kind: '解速', note: '第三方上传，写入前请确认来源' },

  F2Z_STOCK: { name: 'F2z 110 MAX · 原厂 v865', kind: '原厂' },
  F2Z_SPEED: { name: 'F2z 110 MAX · 显示解锁', kind: '解锁' },
  F2Z_RESCUE: { name: 'F2z 110 MAX · 救砖包', kind: '救砖', note: '仅在引导层拒绝原厂 RAW 时使用' },

  NZMIX_DIS_V314_STOCK: { name: 'NZMIX · DIS V1.3.14 原厂恢复', kind: '原厂', note: '用户提供；上游 2.9.1 已将此版本设为原厂恢复入口，但实车恢复能力仍未验证。' },
  NZMIX_DIS_V314_DISPLAY: { name: 'NZMIX · DIS V1.3.14 displayv4', kind: '解锁', note: 'Zeus 提供的第三方显示固件；OTA 封装格式、目标板兼容性与实车刷写结果未验证。' },
  NZMIX_DIS_PURPLE_STROBE: { name: 'NZMIX · 加速紫色爆闪解25', kind: '解锁', note: '第三方用户上传；上游 2.9.0 已回退相关解速方案，此固件未做实车刷写验证。' },

  F90M_STOCK: { name: 'F90M / 老款 FZMix · V2.5.11 原厂恢复', kind: '原厂', note: '用户提供；尚未进行实车刷写验证。' },
  F90M_SPEED: { name: 'F90M / 老款 FZMix · V2.5.11 解速', kind: '解速', note: '第三方用户上传；尚未进行实车刷写验证。' },

  VZMIX_STOCK: { name: 'VZ MIX · v3.2.7 原厂', kind: '原厂', note: '第三方用户上传；尚未进行实车刷写验证。' },
  VZMIX_SPEED: { name: 'VZ MIX · v3.2.7 解速', kind: '解速', note: '第三方用户上传；尚未进行实车刷写验证。' },

  MZ1_30_STOCK: { name: 'MZ1 30 · v2.0.4 原厂', kind: '原厂', note: '第三方用户上传；尚未进行实车刷写验证。' },
  MZ1_30_SPEED_KW: { name: 'MZ1 30 · v2.0.4 解速 + KW', kind: '解锁', note: '第三方用户上传；尚未进行实车刷写验证。' },

  TFT_STOCK: { name: '彩屏 · 原厂固件 v341', kind: '原厂' },
}

export const labelOf = (key: string, fallback: string): FirmwareLabel =>
  FIRMWARE_LABELS[key] ?? { name: fallback, kind: '原厂' }

/** 该固件属于哪块板（TFT 独立，其余按仪表处理） */
export const boardOf = (key: string): 'DIS' | 'TFT' => (key.startsWith('TFT') ? 'TFT' : 'DIS')
