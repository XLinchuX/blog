---
title: "我的 Git 工作流程"
date: "2026-04-28"
slug: "git-workflow"
tags: ["Git", "工具"]
category: "开发工具"
excerpt: "分享我的日常 Git 工作流，包括分支策略、提交规范和实用命令。"
---

## 分支策略

我使用基于主干的开发方式：

```bash
# 从 main 创建功能分支
git checkout -b feat/my-feature

# 保持与 main 同步
git rebase main
```

## 提交规范

使用约定式提交格式：

```
feat: 添加文章搜索功能
fix: 修复移动端导航菜单闪烁
chore: 更新依赖版本
```

## 实用技巧

### 交互式暂存

```bash
git add -p  # 选择性地暂存修改
```

### 清理本地分支

```bash
git branch --merged | grep -v main | xargs git branch -d
```

### 找回丢失的提交

```bash
git reflog  # 查看所有 HEAD 变动历史
```

## 保持线性历史

```bash
git pull --rebase  # 默认 rebase 而非 merge
git config --global pull.rebase true
```
