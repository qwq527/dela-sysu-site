# Dela 中大版官网

正式地址：https://delasysu.netlify.app

静态站点，无构建步骤；GitHub Pages 那份作为备份。
## 本地预览

```powershell
cd dela-mobile\site
python -m http.server 8082
```

打开 http://127.0.0.1:8082 。

## 部署到 GitHub Pages

1. 在 GitHub 新建仓库，例如 `dela-sysu-site`，可见性选 Public；
2. 把本目录里的文件全部上传到仓库根目录（`index.html` 与仓库根同级）；
3. 仓库 **Settings → Pages**：
   - Source 选 **Deploy from a branch**；
   - Branch 选 **main**，目录选 **/ (root)**；
   - 保存；
4. 等 1–2 分钟，访问：

```
https://<你的用户名>.github.io/dela-sysu-site/
```

仓库名如果直接叫 `<你的用户名>.github.io`，地址就是 `https://<你的用户名>.github.io/`。

## 自定义域名（可选）

1. **Settings → Pages → Custom domain** 填域名，例如 `dela-sysu.cn`；
2. 到域名服务商添加 DNS：
   - 根域名：`A` 记录指向 GitHub Pages 的四个 IP，或使用 `ALIAS/ANAME`；
   - `www`：`CNAME` 指向 `<你的用户名>.github.io`；
3. 回 Pages 勾选 **Enforce HTTPS**；
4. 等待证书签发（几分钟到几小时）。

## 下载链接

`index.html` 里的安装包链接是相对路径：

```
./downloads/Dela-SYSU-v3-1.0.0-win-x64.exe
./downloads/Dela-SYSU-v3-source.zip
```

二选一：

- 在仓库里建 `downloads/` 目录并上传安装包与源码包；
- 或把链接改成 GitHub Releases 地址，例如：

```
https://github.com/<用户名>/<仓库>/releases/download/v1.0.0/Dela-SYSU-v3-1.0.0-win-x64.exe
```

## 文件说明

| 文件 | 用途 |
| --- | --- |
| `index.html` | 页面结构与文案 |
| `styles.css` | 样式 |
| `app.js` | 标签切换、自动回放、SHA 复制 |
| `assets/` | 界面截图 |
| `.nojekyll` | 关闭 GitHub Pages 的 Jekyll 处理 |
| `check.mjs` | 本地截图脚本，可不部署 |
| `shot-*.png` | 本地预览截图，可不部署 |


