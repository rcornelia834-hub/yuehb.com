# YueHB 的博客

[博客首页](https://yuehb.com/) · [管理文章](_posts/) · [修改自我介绍](about.md) · [查看发布进度](https://github.com/rcornelia834-hub/yuehb.com/actions)

通过 GitHub Pages 和 Jekyll 发布。日常写作只用浏览器即可。

## 在网页上写文章

[进入写作空间](https://yuehb.com/login/) · [写新文章](https://app.pagescms.org/github/rcornelia834-hub/yuehb.com/main/collection/posts/new) · [管理文章](https://app.pagescms.org/github/rcornelia834-hub/yuehb.com/main/collection/posts)

1. 在 Pages CMS 选择 **Sign in with GitHub**。首次安装时选 **Only select repositories**，仅授权此仓库。选择 `main` 分支，配置已存放在 `.pages.yml`，不需要自动生成。
2. 点「文章管理 → 写新文章」。输入标题、分类、正文。正文输入 `/` 可以插入图片或小标题。首页摘要可以留空，封面可以直接上传，文件名自动生成。
3. 检查文章时间和「发布到博客」开关。开启后点 **Create entry** 或 **Save**，GitHub Pages 会自动更新。关闭开关再保存可从博客隐藏文章。
4. 修改个人简介请点「关于我」。如需撤销 Pages CMS 权限，在 GitHub 的 **Settings → Applications → Installed GitHub Apps** 中找到 Pages CMS 管理授权。

**草稿和隐私**　未提交的草稿暂存在当前浏览器的 **Overview → Drafts**，不跨设备同步。上传图片或保存文章都会写入公开仓库，即使关掉「发布到博客」也不能保密。请勿提交私人内容。免费版可以在可视化编辑器查看排版，网站实时预览属于付费功能。

## 也可以在 GitHub 网页上写文章

1. 打开 [文章文件夹](_posts/)，点右上方的 **Add file → Create new file**（新建文件）。
2. 文件名填当天日期、短横线和英文名，例如 `2026-12-30-my-day.md`。月份和日期都写两位，别和已有文章重名。英文名也是网址的一部分，发布后尽量保留。
3. 复制下面这一整段，保留两行 `---` 和英文冒号后的空格，换成自己的内容。

```markdown
---
title: 我的一天
summary: 写一句话，介绍这篇文章。
category: 生活
cover: path
---

今天出门的时候……

## 路上的发现

这里是下一段。两段之间留一个空行。
```

4. 点右上角 **Commit changes…**（保存更改），选择直接提交到 `main`，再点 **Commit changes**。等几分钟，刷新博客首页即可。日期请填今天或过去的日子，未来日期的文章需等到该日期后再次提交才会发布。

**封面**可填 `desk`（书桌）、`path`（小路）或 `books`（书本）。也可以把自己的 WebP 图片上传至 [assets](assets/) 文件夹，例如 `sea.webp`，再写 `cover: sea`。

**分类**每篇填一个。除了「生活」「阅读」「随笔」，也可以填新分类，首页会自动添加筛选按钮。

## 修改已有内容

- 修改文章时打开 [文章文件夹](_posts/)，选择文件，点铅笔图标。这里的三篇文章是示例，可以直接替换。
- 修改自我介绍时打开 [about.md](about.md)，保留顶部两行 `---` 及其之间的设置，只改下面的正文。
- 修改名字和首页简介时打开 [_config.yml](_config.yml)，改开头的 `title` 和 `description` 两行。
- 如果保存后发现写错了，打开文件，点 **History** 找到上个版本，复制旧内容重新保存。

这是公开仓库。提交的内容和历史版本都能被别人看到。请将私人草稿、密码和验证码保存在自己的设备上。

## 发布设置

在仓库的 **Settings → Pages** 中，发布来源为 **Deploy from a branch**，分支为 `main`，目录为 `/ (root)`。绑定域名后保留 GitHub 生成的 `CNAME` 文件。证书签发后开启 **Enforce HTTPS**。日常发文不需要调整这些设置。

如果首页没有更新，先打开 [Actions](https://github.com/rcornelia834-hub/yuehb.com/actions) 查看最新一次发布的结果。黄色表示正在处理，红色表示出错。可以把报错文字发给助手排查。

本地开发可用 Ruby 3.2，安装 `jekyll` 3.10 和 `kramdown-parser-gfm` 后执行 `jekyll serve`。
