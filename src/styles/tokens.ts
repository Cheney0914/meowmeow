export const designTokens = {
  name: "Pastel Pixel Cat Town",
  colors: {
    bgCream: "#FFF2DF", bgBlush: "#FFD6E7", bgLavender: "#DCD0FF", bgDreamPurple: "#7A35F4", bgNightPurple: "#4A3A8F",
    surfaceCream: "#FFF8E8", surfacePeach: "#FFD7B8", surfacePink: "#FFB6D1", surfaceSoftPink: "#F8C7DE", surfaceLilac: "#CFC4E8", surfaceBlueLilac: "#B7BCE5", surfaceMint: "#B8F3D4", surfaceAqua: "#A8E6E3", surfaceSky: "#B9EFFF", surfaceYellow: "#FFE88A",
    coral: "#F47C7C", salmon: "#FF9A8B", hotPink: "#F45CA0", candyPink: "#FF8FC8", lilac: "#A98BE0", purple: "#7B4DD8", vividPurple: "#6B0DFF", mint: "#64DCA0", teal: "#34B3C2", skyBlue: "#78DDF2", butterYellow: "#FFD96A",
    ink: "#3A2855", deepPurple: "#4B2C7A", wineOutline: "#6F2F48", brownOutline: "#7D5530", softInk: "#765F8F", mutedInk: "#927380",
    success: "#64DCA0", warning: "#FFD96A", danger: "#F47C7C", info: "#78DDF2",
    catCream: "#F4E3C1", catOrange: "#D9893D", catBrown: "#7D5530", catGray: "#8EA0A3", catDark: "#4A3426", catWhite: "#FFF8E8",
  },
  typography: {
    display: '"Pixelify Sans", "Press Start 2P", "VT323", monospace',
    body: '"Inter", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif',
    mono: '"Pixelify Sans", "VT323", monospace',
    sizes: { xs: "10px", sm: "12px", base: "14px", md: "16px", lg: "20px", xl: "28px", xxl: "36px" },
    lineHeights: { tight: "1.1", normal: "1.5", relaxed: "1.7" },
    weights: { regular: 400, medium: 500, bold: 700 },
  },
  spacing: { px: "1px", 1: "4px", 2: "8px", 3: "12px", 4: "16px", 5: "20px", 6: "24px", 8: "32px", 10: "40px", 12: "48px", 16: "64px" },
  radius: { none: "0px", pixel: "2px", sm: "4px", md: "8px" },
  borders: { thin: "2px solid var(--color-ink)", normal: "3px solid var(--color-ink)", thick: "4px solid var(--color-ink)", map: "3px solid var(--color-deep-purple)" },
  shadows: { none: "none", pixelSm: "2px 2px 0 var(--color-deep-purple)", pixelMd: "4px 4px 0 var(--color-deep-purple)", pixelLg: "6px 6px 0 var(--color-deep-purple)", peach: "4px 4px 0 #F47C7C", mint: "4px 4px 0 #34B3C2", lilac: "4px 4px 0 #7B4DD8" },
  zIndex: { base: 1, nav: 20, modal: 50 },
} as const;

export type DesignTokens = typeof designTokens;
