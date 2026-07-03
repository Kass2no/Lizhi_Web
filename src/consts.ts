// ========== 网站基本信息 ==========
// 修改这里的内容会更新到整个网站的标题、描述等位置

// 网站标题，显示在浏览器标签栏和导航栏顶部
export const SITE_TITLE = "李志的学习空间";

// 网站描述，用于搜索引擎结果和分享链接时的简介
export const SITE_DESCRIPTION = "记录我做过的项目和学习过程中的思考与收获";

// ========== 导航菜单 ==========
// 在这里添加或删除导航栏的选项
// href: 链接地址，label: 菜单上显示的文字
export const NAV_ITEMS = [
  { href: "/", label: "首页" },
  { href: "/projects", label: "项目" },
  { href: "/notes", label: "学习笔记" },
  { href: "/about", label: "关于我" },
] as const;
