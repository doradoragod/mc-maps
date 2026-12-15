# Minecraft 地图库 · 静态站点

纯静态站点，无需后端。入口文件 `index.html`。

## 目录结构

```
index.html          首页（分类 TOP100）
mc_home.html        同上（保留以便直接打开）
mc_picks.html       精选 64 张（中文解读 + 推荐理由）
mc_maps_db.html     完整库 1420 张（搜索 / 筛选 / 分页）
mc_horror_maps.html 恐怖专页
mc_map_portal.html  站点导航
mc_favs.html        我的收藏（localStorage，可导出/导入）
fav.js              收藏逻辑（各页面共用）
mc_maps_img/        19 张分类占位图（地图预览图均通过来源站外链展示）
```

地图预览图均通过来源网站外链展示，`mc_maps_img/` 仅保留 19 张分类占位图作为加载失败时的兜底；仍建议整个目录一起部署。

## 收藏功能

各页面卡片右上角的 **☆** 可收藏；点顶部「★ 收藏」进入 `mc_favs.html` 统一查看。
数据存在浏览器 `localStorage`（键名 `mc_favs_v1`），支持导出 JSON 备份、导入合并、一键清空。

注意：localStorage 按域名隔离；用 `file://` 直接双击打开时部分浏览器会限制，建议部署后使用。

## 部署方式（任选其一）

### 1. Netlify Drop（最快，1 分钟）
1. 打开 https://app.netlify.com/drop
2. 把本目录（或 zip）拖进去
3. 得到 `https://xxx.netlify.app`，完成

### 2. Cloudflare Pages
Workers & Pages → Create → Pages → Upload assets → 拖入本目录 → Deploy

### 3. GitHub Pages
```bash
git init
git add .
git commit -m "init"
git branch -M main
git remote add origin https://github.com/<你>/<仓库>.git
git push -u origin main
```
仓库 Settings → Pages → Source 选 `main` / root → 保存，几分钟后得到 `https://<你>.github.io/<仓库>/`

### 4. 国内云（访问最快，需实名）
- 腾讯云 EdgeOne Pages：控制台上传，免费额度可用；绑自定义域名需 ICP 备案
- 阿里云 OSS / 腾讯云 COS：开「静态网站托管」，上传后可用默认域名访问

## 注意

- 境外托管（Netlify / Cloudflare / GitHub）**不需要 ICP 备案**；国内云 + 自定义域名需要。
- 数据与预览图整理自 MapCraft、9Minecraft、MCPEDL、MinecraftMaps 等公开页面，地图、预览图及相关资料的版权归原作者与来源网站所有；中文解读与推荐理由为本站原创。
  公开上线请保留页面底部的免责声明；若权利人有异议，请通过 GitHub Issues 联系删除。
- 首屏 `index.html` 约 910 KB（内嵌榜单数据），如需提速可把数据拆成外部 JSON 并开启 gzip。


## 免责声明

- 本项目（ZCG MAP）是个人非商业的 Minecraft 地图索引站点，与 Mojang Studios、Microsoft 没有任何关联，也未获得其认可或赞助。Minecraft 是 Mojang Synergies AB 的商标。
- 站内地图的名称、简介、作者信息、预览图及下载资源的版权归各自作者与来源网站所有。数据与预览图整理自 MapCraft、9Minecraft、MCPEDL、MinecraftMaps 等公开页面，仅供学习交流与索引展示。
- 本站不提供地图直链下载，所有下载入口均跳转至来源网站页面；地图预览图均通过来源网站外链展示，本站仅保留分类占位图与站点图标。如您认为本站内容侵犯了您的权益，请通过 [GitHub Issues](https://github.com/doradoragod/mc-maps/issues) 告知并提供相关链接，核实后会尽快删除或下架相关内容。
- 中文解读与推荐语为本站原创，转载请注明来源。

完整声明见 [DISCLAIMER.md](DISCLAIMER.md)。
