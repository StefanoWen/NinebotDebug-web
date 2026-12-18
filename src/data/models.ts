/**
 * 车型与固件的对应关系（用于固件筛选）
 */

export type Board = 'DIS' | 'TFT'

export interface ModelInfo {
  /** 稳定 id（路由/存储用） */
  id: string
  /** 展示名 */
  name: string
  /** 所属板卡 */
  board: Board
  /** 一句话说明 */
  desc: string
}

export const MODELS: ModelInfo[] = [
  { id: 'dis', name: 'MZ MIX 2024', board: 'DIS', desc: 'WMDLB25FKA0960 · 0WDA' },
  { id: 'mz3', name: 'MZ3 30', board: 'DIS', desc: 'v2.37.8412' },
  { id: 'mmax2', name: 'Mmax2 110P', board: 'DIS', desc: 'v6.4.1' },
  { id: 'mzmix25', name: 'MZ MIX 25', board: 'DIS', desc: 'v3.1.5' },
  { id: 'f2z', name: 'F2z 110 MAX', board: 'DIS', desc: 'v865' },
  { id: 'nzmix', name: 'NZMIX（手动选择）', board: 'DIS', desc: 'DIS V1.3.14 原厂 / displayv4' },
  { id: 'f90m', name: 'F90M / 老款 FZMix（手动）', board: 'DIS', desc: 'DIS V2.5.11' },
  { id: 'vzmix', name: 'VZ MIX（手动选择）', board: 'DIS', desc: 'DIS v3.2.7 · 第三方上传' },
  { id: 'mz1_30', name: 'MZ1 30（手动选择）', board: 'DIS', desc: 'DIS v2.0.4 · 第三方上传' },
  { id: 'tft', name: '彩屏 TFT', board: 'TFT', desc: 'v341' },
]

/** 固件 key → 车型 id */
const KEY_TO_MODEL: Record<string, string> = {
  DIS_STOCK: 'dis',
  DIS_SPEED: 'dis',
  DIS_UNLOCK_V1: 'dis',
  DIS_UNLOCK_V2: 'dis',
  DIS_STOCK_V1: 'dis',
  DIS_STOCK_V2: 'dis',

  MZ3_STOCK: 'mz3',
  MZ3_SPEED: 'mz3',

  MMAX2_STOCK: 'mmax2',
  MMAX2_SPEED: 'mmax2',

  MZMIX25_STOCK: 'mzmix25',
  MZMIX25_SPEED: 'mzmix25',

  F2Z_STOCK: 'f2z',
  F2Z_SPEED: 'f2z',
  F2Z_RESCUE: 'f2z',

  NZMIX_DIS_V314_STOCK: 'nzmix',
  NZMIX_DIS_V314_DISPLAY: 'nzmix',
  NZMIX_DIS_PURPLE_STROBE: 'nzmix',

  F90M_STOCK: 'f90m',
  F90M_SPEED: 'f90m',

  VZMIX_STOCK: 'vzmix',
  VZMIX_SPEED: 'vzmix',

  MZ1_30_STOCK: 'mz1_30',
  MZ1_30_SPEED_KW: 'mz1_30',

  TFT_STOCK: 'tft',
}

export const modelIdOf = (key: string): string => KEY_TO_MODEL[key] ?? 'dis'

export const modelById = (id: string): ModelInfo | undefined => MODELS.find((m) => m.id === id)

/** 该车型对应的板卡（写帧时用） */
export const boardOfModel = (id: string): Board => modelById(id)?.board ?? 'DIS'
