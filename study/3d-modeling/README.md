# 3D 建模

`study/3d-modeling/` 存放可在浏览器里直接运行的交互式三维场景。约定：**一个场景一个目录**，目录名用英文小写加短横线，入口固定为 `index.html`。

## 目录结构

```
study/3d-modeling/
├─ index.html                 目录页（场景入口，新增场景时在这里加一张卡片）
├─ README.md                  本说明
├─ changsha-wuyi-rain-night/  长沙 · 五一商圈雨夜漫游
│  ├─ index.html              场景页面
│  ├─ dist/app.js             构建产物（由源码仓库生成，不要手改）
│  └─ preview.jpg             目录页缩略图（960×540）
└─ fuji-sunset-drift/         富士山下 · 傍晚漂移
   ├─ index.html              场景页面
   ├─ dist/app.js             构建产物
   └─ preview.jpg             目录页缩略图（960×540）
```

## 新增一个场景

1. 在本目录下新建场景目录，放入 `index.html` 和它引用的静态资源（相对路径引用，不要依赖外部网络）。
2. 放一张 960×540 的 `preview.jpg` 作为缩略图（可选）。
3. 在 `index.html` 的「场景」卡片区复制一张卡片，改标题、说明、缩略图和链接。
4. 场景页面如果是全屏显示、自身没有返回入口，在链接后面加 `?back=../index.html`，场景页左上角会出现「← 返回」。

## 更新已有场景

场景源码在独立仓库 `WAN-QINGSX/wanqing-3d`（私有），这里只放构建产物。改完源码、重新构建后，把两个文件覆盖到场景目录，再提交推送：

| 场景目录 | 源码位置（wanqing-3d 仓库内） |
|---|---|
| `changsha-wuyi-rain-night/` | 仓库根目录 |
| `fuji-sunset-drift/` | `dungeon-drift/` |

```powershell
# 在源码仓库里对应场景的目录执行
npm run build
Copy-Item index.html, dist\app.js <站点仓库>\study\3d-modeling\<场景目录>\ -Force
```

缩略图 `preview.jpg` 用场景仓库里的截图脚本生成（960×540 的 JPEG）。

`index.html` 是页面骨架，`dist/app.js` 是打包后的全部脚本，两个文件都覆盖即可，场景目录里不需要保留源码。
