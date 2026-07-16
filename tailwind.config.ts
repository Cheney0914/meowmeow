import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/pages/**/*.{js,ts,jsx,tsx,mdx}", "./src/components/**/*.{js,ts,jsx,tsx,mdx}", "./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        theme: {
          lavender: { bg: "#F5EBF4", surface: "#FFFFFF", 100: "#F5EBF4", 300: "#E1C2DE", 500: "#BC78B5", ink: "#674264", text: "#382436", accent: "#6E11F8" },
          peach: { bg: "#FAF2EA", surface: "#FEFDF5", 100: "#FAF2EA", 300: "#F1D8C0", 500: "#E0A974", ink: "#7B5D40", text: "#433323", accent: "#E88771" },
          forest: { bg: "#D9F3EF", surface: "#FFFFFF", 100: "#D9F3EF", 300: "#8DDBD0", 500: "#02AE96", ink: "#016052", text: "#01342D", accent: "#BE4766" },
          cat: { bg: "#F8F3ED", surface: "#FFFFFF", 100: "#F8F3ED", 300: "#EBDCC8", 500: "#D2B184", ink: "#746149", text: "#3F3528", accent: "#8A5A3A" },
        },
        bg: { cream: "#FFF2DF", blush: "#FFD6E7", lavender: "#DCD0FF", dreamPurple: "#7A35F4", nightPurple: "#4A3A8F" },
        surface: { cream: "#FFF8E8", peach: "#FFD7B8", pink: "#FFB6D1", softPink: "#F8C7DE", lilac: "#CFC4E8", blueLilac: "#B7BCE5", mint: "#B8F3D4", aqua: "#A8E6E3", sky: "#B9EFFF", yellow: "#FFE88A" },
        cat: { cream: "#F4E3C1", orange: "#D9893D", brown: "#7D5530", gray: "#8EA0A3", dark: "#4A3426", white: "#FFF8E8" },
        coral: "#F47C7C", salmon: "#FF9A8B", hotPink: "#F45CA0", candyPink: "#FF8FC8", lilac: "#A98BE0", purple: "#7B4DD8", vividPurple: "#6B0DFF", mint: "#64DCA0", teal: "#34B3C2", skyBlue: "#78DDF2", butterYellow: "#FFD96A", ink: "#3A2855", deepPurple: "#4B2C7A", wineOutline: "#6F2F48", brownOutline: "#7D5530", softInk: "#765F8F", mutedInk: "#927380",
      },
      fontFamily: { display: ["Pixelify Sans", "Press Start 2P", "VT323", "monospace"], body: ["Inter", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", "sans-serif"], pixel: ["Pixelify Sans", "VT323", "monospace"] },
      boxShadow: { pixelSm: "2px 2px 0 #4B2C7A", pixelMd: "4px 4px 0 #4B2C7A", pixelLg: "6px 6px 0 #4B2C7A", pixelCoral: "4px 4px 0 #F47C7C", pixelMint: "4px 4px 0 #34B3C2", pixelLilac: "4px 4px 0 #7B4DD8" },
      borderWidth: { 3: "3px", 5: "5px" }, borderRadius: { pixel: "2px", chunky: "10px", chunkyLg: "16px" },
      backgroundImage: { "pixel-grid": "linear-gradient(rgba(75,44,122,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(75,44,122,.08) 1px, transparent 1px)", "tiny-stars": "radial-gradient(circle, rgba(255,255,255,.9) 1px, transparent 1px)", "flower-dots": "radial-gradient(circle, rgba(255,143,200,.8) 2px, transparent 2px)" },
      backgroundSize: { pixel: "16px 16px", stars: "24px 24px", flowers: "32px 32px" },
    },
  },
  plugins: [],
};

export default config;
