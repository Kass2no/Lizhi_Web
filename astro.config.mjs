// ========== Astro 配置文件 ==========
// 这个文件控制整个网站的构建方式和功能插件

import mdx from "@astrojs/mdx"; // 支持 .mdx 格式（在 Markdown 里用组件）
import sitemap from "@astrojs/sitemap"; // 自动生成站点地图，帮助搜索引擎收录
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  // 部署后的网站域名，用于生成 RSS、站点地图等
  site: "https://lizhi-web-seven.vercel.app",
  // 加载的功能插件
  integrations: [mdx(), sitemap()],
  // ========== 字体配置 ==========
  fonts: [
    {
      provider: fontProviders.local(), // 使用本地字体文件
      name: "Atkinson", // 字体名称
      cssVariable: "--font-atkinson", // CSS 变量名，在样式文件中引用
      fallbacks: ["sans-serif"], // 如果字体加载失败，用什么替代
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/atkinson-regular.woff"], // 常规字重
            weight: 400,
            style: "normal",
            display: "swap", // 加载期间先用系统字体显示
          },
          {
            src: ["./src/assets/fonts/atkinson-bold.woff"], // 粗体字重
            weight: 700,
            style: "normal",
            display: "swap",
          },
        ],
      },
    },
  ],
});
