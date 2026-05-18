---
title: "打造高效的终端开发环境"
date: "2026-04-25"
slug: "terminal-setup"
tags: ["工具", "效率"]
category: "开发工具"
excerpt: "配置 zsh、Starship 提示符和常用 CLI 工具，打造现代终端工作环境。"
---

## 终端模拟器

推荐 Windows Terminal 或 Warp，支持 GPU 加速渲染、多标签和分屏。

## Shell 选择

### Zsh + Oh My Zsh

```bash
# 安装插件
plugins=(
  git
  zsh-autosuggestions
  zsh-syntax-highlighting
  fzf
)
```

### Starship 提示符

轻量、快速、可定制：

```toml
# starship.toml
[nodejs]
format = "via [$symbol($version )]($style)"
```

## 必备 CLI 工具

| 工具 | 用途 |
|------|------|
| `fzf` | 模糊搜索 |
| `ripgrep` (rg) | 超快代码搜索 |
| `bat` | 语法高亮的 cat |
| `zoxide` | 智能 cd |
| `delta` | Git diff 增强 |
| `tldr` | 简化版 man 手册 |

## 别名

```bash
alias gs="git status"
alias ga="git add"
alias gc="git commit -m"
alias gp="git push"
alias nrd="npm run dev"
```
