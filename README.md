# wanqing.eu.cc

个人站点源码。当前上线「学习 / 高等数学」学习模块，按课程组织，便于继续追加其他内容。

## 目录结构

```
.
├─ index.html                 个人主页
├─ study/
│  ├─ index.html              学习目录（课程入口 + 高等数学章节索引）
│  └─ gaoshu/                 高等数学学习中心（独立单页应用）
│     ├─ index.html
│     ├─ assets/              样式、脚本、离线 KaTeX
│     ├─ data/ch01–ch11.js    11 章内容数据
│     └─ tools/validate.js    数据与公式校验脚本
├─ assets/site.css            主页与学习目录共用样式
├─ CNAME                      GitHub Pages 自定义域名
└─ .github/workflows/pages.yml
```

## 本地预览

站点是纯静态的，可直接双击 `index.html` 打开；使用本地服务器更接近线上环境：

```bash
python -m http.server 8000
# 打开 http://127.0.0.1:8000/
```

## 维护内容

### 新增一门课程

1. 在 `study/` 下建立目录（例如 `study/linear-algebra/`），放入该课程的 `index.html` 与资源。
2. 在 `study/index.html` 的「课程」卡片区加入入口。
3. 在 `index.html` 的「学习」区块按需添加入口。

### 新增一章（高等数学）

1. 新建 `study/gaoshu/data/ch12.js`，照现有文件的字段结构编写。
2. 在 `study/gaoshu/index.html` 中按顺序加入 `<script src="data/ch12.js"></script>`。
3. 运行校验：

```bash
node study/gaoshu/tools/validate.js
```

章节号、侧边栏、搜索索引、进度统计都会自动生成。

### 数据书写约定

- 字符串中的 LaTeX 反斜杠要写两次（`\\frac`），渲染后为 `\frac`。
- 含撇号（`'`）的字符串一律用反引号包裹，避免 JS 解析中断。
- 数学里的 `<` 由页面统一转义后再交给 KaTeX，数据里照常写即可。
- 小节锚点由节号生成：`1.10` → `sec-1-10`，支持 `#/ch/1/overview/sec-1-10` 深链。
- 路由异常（章号不存在、分区拼写错误、小节缺失）会显示提示条并纠正地址。

## 部署

仓库推送 `main` 后，GitHub Actions 会自动发布到 GitHub Pages（见 `.github/workflows/pages.yml`），`CNAME` 已指定 `wanqing.eu.cc`。

首次启用需要在仓库 **Settings → Pages** 把 Source 设为 **GitHub Actions**，并在域名服务商配置：

| 类型 | 主机记录 | 值 |
|---|---|---|
| A | @ | 185.199.108.153 / 185.199.109.153 / 185.199.110.153 / 185.199.111.153 |
| CNAME | www | `<用户名>.github.io` |

然后在 Pages 中勾选 Enforce HTTPS。

## 说明

- 学习模块的讲解、公式与习题为依据教材章节体系整理的配套材料，不替代教材原文。
- 学习进度保存在浏览器 localStorage，不跨设备同步。
