// ========== 内容集合配置 ==========
// 定义网站上有哪几类内容（学习笔记、项目），以及每类内容需要填哪些信息

import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// ---- 学习笔记（blog）----
// 笔记文件存放在 src/content/blog/ 目录下
const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  // 每篇笔记的"文件头"需要填写以下字段
  schema: ({ image }) =>
    z.object({
      title: z.string(), // 笔记标题
      description: z.string(), // 一句话简介
      pubDate: z.coerce.date(), // 发布日期
      updatedDate: z.coerce.date().optional(), // 更新日期（可选）
      heroImage: z.optional(image()), // 封面图片（可选）
      tags: z.array(z.string()).optional().default([]), // 标签列表（可选）
    }),
});

// ---- 项目（projects）----
// 项目文件存放在 src/content/projects/ 目录下
const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.{md,mdx}" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(), // 项目名称
      description: z.string(), // 项目简介
      pubDate: z.coerce.date(), // 完成日期
      techStack: z.array(z.string()).default([]), // 用到的技术（如 ["Python","React"]）
      githubUrl: z.string().optional(), // GitHub 仓库链接（可选）
      demoUrl: z.string().optional(), // 在线演示链接（可选）
      featured: z.boolean().default(false), // 是否在首页精选展示
      heroImage: z.optional(image()), // 项目封面图（可选）
    }),
});

// 导出所有内容集合，Astro 会自动读取
export const collections = { blog, projects };
