export const GAME_THEME_STORAGE_KEY = 'game-theme-mode'

export const GAME_CANVAS_COLORS = { light: '#f8f6ef', dark: '#191b1a' } as const

export type GameTheme = 'light' | 'dark'

export function isGameTheme(value: unknown): value is GameTheme {
  return value === 'light' || value === 'dark'
}
