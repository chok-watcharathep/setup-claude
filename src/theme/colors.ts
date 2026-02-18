/**
 * Raw color scale constants from the HI Design System.
 * These are the base tokens — import from here in theme files to avoid circular deps.
 * Components and style files should use semantic tokens via `theme.palette.tokens` instead.
 */

// ─── Brand Primary (Purple) ───────────────────────────────────────────────────

export const brandPrimaryScale = {
  50: '#f2f2ff',
  100: '#ede8ff',
  200: '#dcd4ff',
  300: '#c5b1ff',
  400: '#a885ff',
  500: '#945dff',
  600: '#8030f7',
  700: '#721ee3',
  800: '#5f18bf',
  900: '#4f169c',
}

// ─── Brand Secondary (Cream) ──────────────────────────────────────────────────

export const brandSecondaryScale = {
  50: '#fefefd',
  100: '#fbfbf9',
  200: '#f9f9f7',
  300: '#f7f6f3',
  400: '#f5f4f1',
  500: '#f3f1ed',
  600: '#dddbd8',
  700: '#adaba8',
  800: '#868582',
  900: '#666564',
}

// ─── Brand Tertiary (Teal) ────────────────────────────────────────────────────

export const brandTertiaryScale = {
  50: '#f1fafa',
  100: '#dbf0f2',
  200: '#bce1e5',
  300: '#8dccd3',
  400: '#57adb9',
  500: '#3c919e',
  600: '#357887',
  700: '#30626e',
  800: '#2e525c',
  900: '#2a454f',
}

// ─── Neutral Gray ─────────────────────────────────────────────────────────────

export const grayScale = {
  50: '#fafafa',
  100: '#f5f4f5',
  200: '#e6e4e7',
  300: '#d7d5d8',
  400: '#a5a2a9',
  500: '#767279',
  600: '#56535a',
  700: '#424045',
  800: '#242325',
  900: '#19181b',
}

// ─── System: Success (Green) ──────────────────────────────────────────────────

export const systemGreenScale = {
  50: '#ecfdf4',
  100: '#d1fae5',
  200: '#a7f3d0',
  300: '#6ee7b7',
  400: '#34d399',
  500: '#10b981',
  600: '#059669',
  700: '#047857',
  800: '#065f46',
  900: '#064e3b',
}

// ─── System: Error (Red) ──────────────────────────────────────────────────────

export const systemRedScale = {
  50: '#fdf3f4',
  100: '#fee2e2',
  200: '#fecaca',
  300: '#fca5a5',
  400: '#f87171',
  500: '#ef4444',
  600: '#dc2626',
  700: '#b91c1c',
  800: '#991b1b',
  900: '#7f1d1d',
}

// ─── System: Warning (Yellow) ─────────────────────────────────────────────────

export const systemYellowScale = {
  50: '#fefce8',
  100: '#fef3c7',
  200: '#fde68a',
  300: '#fcd34d',
  400: '#fbbf24',
  500: '#f59e0b',
  600: '#d97706',
  700: '#b45309',
  800: '#92400e',
  900: '#78350f',
}

// ─── System: Info (Blue) ──────────────────────────────────────────────────────

export const systemBlueScale = {
  50: '#eff8ff',
  100: '#e0f2fe',
  200: '#bae6fd',
  300: '#78d3ff',
  400: '#38bdf8',
  500: '#0ea5e9',
  600: '#0284c7',
  700: '#0369a1',
  800: '#075985',
  900: '#0c4a6e',
}

// ─── Brand CI Named Colors ────────────────────────────────────────────────────

export const brandCiColors = {
  lavender: '#945dff',
  taupe: '#272428',
  frost: '#e7e7e7',
  lightTawny: '#e7d6cd',
  sienna: '#7c4b3c',
  terraCotta: '#752a19',
  laurel: '#c4d9da',
  swamp: '#357887',
  viridian: '#003849',
}

// ─── Transparent Overlay Colors ───────────────────────────────────────────────

export const transparentColors = {
  black10: '#0000001a',
  black25: '#00000040',
  black50: '#00000080',
  black75: '#000000bf',
  white10: '#ffffff1a',
  white25: '#ffffff40',
  white50: '#ffffff80',
  white75: '#ffffffbf',
}

// ─── Accent Color Scales (50–900) ─────────────────────────────────────────────

export const accentColors = {
  red: {
    50: '#ffe8e8',
    100: '#ffd3d4',
    200: '#ffadae',
    300: '#fc8e8e',
    400: '#ef5f5e',
    500: '#c5312f',
    600: '#a3201a',
    700: '#881a10',
    800: '#6f160d',
    900: '#5e170f',
  },
  orange: {
    50: '#fff5e9',
    100: '#ffdfbc',
    200: '#ffc29c',
    300: '#ff9c6e',
    400: '#ff8952',
    500: '#ff6b27',
    600: '#e86123',
    700: '#b54c1c',
    800: '#8c3b15',
    900: '#6b2d10',
  },
  yellow: {
    50: '#fffae6',
    100: '#fff1b2',
    200: '#ffea8d',
    300: '#ffe059',
    400: '#ffda39',
    500: '#ffd108',
    600: '#e8be07',
    700: '#b59406',
    800: '#8c7304',
    900: '#6b5803',
  },
  lime: {
    50: '#eaf3bb',
    100: '#d8ea88',
    200: '#bed954',
    300: '#a2c132',
    400: '#83a41f',
    500: '#6b8b1e',
    600: '#54751b',
    700: '#436119',
    800: '#354e13',
    900: '#2c3f0f',
  },
  green: {
    50: '#cbf9d9',
    100: '#9af2be',
    200: '#6ce5a2',
    300: '#52cc85',
    400: '#46aa67',
    500: '#3d8c4e',
    600: '#35743f',
    700: '#326032',
    800: '#2b4f2a',
    900: '#204024',
  },
  teal: {
    50: '#f0fdfb',
    100: '#cdfaf4',
    200: '#9bf4eb',
    300: '#6ae8e0',
    400: '#31d0cb',
    500: '#18b4b2',
    600: '#109191',
    700: '#117374',
    800: '#135a5c',
    900: '#144c4d',
  },
  sky: {
    50: '#ccf5fc',
    100: '#a8e9f4',
    200: '#78daeb',
    300: '#4dbcd3',
    400: '#2d9bb3',
    500: '#0f7a94',
    600: '#14657f',
    700: '#1e566f',
    800: '#1f475d',
    900: '#193a4d',
  },
  blue: {
    50: '#e0eeff',
    100: '#c5dffe',
    200: '#a8cfff',
    300: '#85b0f4',
    400: '#5c8bdc',
    500: '#3268c4',
    600: '#2451b0',
    700: '#234195',
    800: '#253378',
    900: '#212b61',
  },
  indigo: {
    50: '#e6ebfe',
    100: '#d3dcff',
    200: '#bbcaff',
    300: '#97aafe',
    400: '#6c7fe9',
    500: '#4a58d1',
    600: '#4344bc',
    700: '#3c36a2',
    800: '#362d8a',
    900: '#33276c',
  },
  violet: {
    50: '#f9f6ff',
    100: '#ece2ff',
    200: '#e2d4ff',
    300: '#d5c1ff',
    400: '#cdb5ff',
    500: '#c1a2ff',
    600: '#b093e8',
    700: '#8973b5',
    800: '#6a598c',
    900: '#51446b',
  },
  purple: {
    50: '#f8e8ff',
    100: '#f0d3fc',
    200: '#ebbaf9',
    300: '#dd94ea',
    400: '#c962d4',
    500: '#b130b3',
    600: '#960f97',
    700: '#810c80',
    800: '#6b0e69',
    900: '#581355',
  },
  pink: {
    50: '#ffe6f9',
    100: '#ffd0f5',
    200: '#ffb5ee',
    300: '#f588d6',
    400: '#de56af',
    500: '#bc2f86',
    600: '#a01868',
    700: '#881354',
    800: '#701445',
    900: '#5b1538',
  },
}
