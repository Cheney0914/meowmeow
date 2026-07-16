/** Tamagotchi pixel system, extracted from the supplied reference. */
export const tamagotchiTokens = {
  color: {
    black: "#111111",
    pink: "#ff0080",
    yellow: "#ffff00",
    sky: "#7eb6e0",
    skyLight: "#e0f2fe",
    white: "#ffffff",
    mist: "#bacbd8",
  },
  grid: 4,
  border: "4px solid #111111",
  shadow: "4px 4px 0 #111111",
  typography: {
    display: '"Press Start 2P", "VT323", monospace',
    body: '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif',
  },
} as const;
