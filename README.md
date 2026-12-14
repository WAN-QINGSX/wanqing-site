# wanqing.eu.cc

个人站点源码。内容统一放在「学习」目录下：高等数学学习模块与 3D 建模场景，便于继续追加其他内容。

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
│  └─ 3d-modeling/            3D 建模（场景目录）
│     ├─ index.html           场景入口
│     ├─ README.md            目录约定与新增、更新步骤
│     └─ changsha-wuyi-rain-night/   长沙 · 五一商圈雨夜漫游（index.html + dist/app.js + preview.jpg）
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

### 新增或更新 3D 场景

1. 在 `study/3d-modeling/` 下建立场景目录，放入 `index.html` 与静态资源。
2. 在 `study/3d-modeling/index.html` 的「场景」卡片区加入入口；全屏场景在链接后加 `?back=../index.html` 会出现返回链接。
3. 现有场景的源码在独立私有仓库 `WAN-QINGSX/wanqing-3d`，站点只放构建产物；更新时重新构建后覆盖 `index.html` 与 `dist/app.js`。

详见 `study/3d-modeling/README.md`。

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

- 主地址：<https://wanqing.eu.cc/>（自定义域名，Let's Encrypt 证书，自动续期）
- 备用地址：<https://wan-qingsx.github.io/wanqing-site/>
- 仓库：`WAN-QINGSX/wanqing-site`，推送 `main` 后由 GitHub Actions 自动部署（`.github/workflows/pages.yml`）

### 域名与解析

`wanqing.eu.cc` 托管在 Gname，使用其默认 DNS（`a4.share-dns.com / b4.share-dns.net`）。当前记录：

| 类型 | 主机记录 | 值 |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | `wan-qingsx.github.io` |

`CNAME` 文件固定在仓库根目录（内容 `wanqing.eu.cc`），供 Pages 识别域名。域名设置入口：仓库 Settings → Pages → Custom domain。

> 注意：如果以后要更换域名，先把新域名的解析配好，再改 `CNAME` 与 Pages 设置；否则 `github.io` 地址会被重定向到不可用的域名。

## 说明

- 学习模块的讲解、公式与习题为依据教材章节体系整理的配套材料，不替代教材原文。
- 学习进度保存在浏览器 localStorage，不跨设备同步。
