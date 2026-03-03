# 🌐 云解析DNS知识工坊

> 320个核心知识点，系统掌握云解析DNS，从原理到实战

## 简介

云解析DNS知识工坊是一个交互式知识学习网站，基于腾讯云云解析DNS产品文档与DNS协议标准，系统梳理了 **320个核心知识点**。从DNS基础协议到腾讯云DNSPod高级功能，全面覆盖域名解析、记录管理、安全防护与最佳实践。

## 功能特性

- **📖 系统学习** — 320个知识点按30大主题分类，循序渐进
- **🃏 闪卡复习** — 卡片式记忆法，高效巩固所学
- **📑 知识索引** — 按主题浏览，快速定位知识点
- **📊 学习进度** — 追踪学习状态，掌握学习节奏
- **📱 PWA支持** — 支持离线访问，随时随地学习

## 知识覆盖

涵盖 **30大主题分类**，包括：DNS基础原理、分线路解析、DNSSEC安全扩展、D监控宕机切换等核心方向，帮助云计算从业者全面掌握域名解析技术。

## 技术栈

- 纯前端实现（HTML + CSS + JavaScript）
- ES6 模块化架构
- PWA（Service Worker + Manifest）
- 响应式设计，适配移动端

## 快速开始

```bash
# 克隆项目
git clone https://github.com/bellchen/learn-dns.git

# 使用任意静态服务器启动
cd learn-dns
npx serve .
```

## 项目结构

```
learn-dns/
├── index.html          # 首页
├── learn.html          # 学习页
├── flashcard.html      # 闪卡复习页
├── roots.html          # 知识索引页
├── root-detail.html    # 索引详情页
├── progress.html       # 学习进度页
├── css/
│   └── minimal.css     # 样式文件
├── js/
│   ├── siteConfig.js   # 站点配置
│   ├── storage.js      # 本地存储管理
│   ├── wordData.js     # 数据入口
│   └── wordData_part*.js  # 知识点数据（8个分片）
├── knowledge.md        # 知识体系文档
├── manifest.json       # PWA配置
└── sw.js               # Service Worker
```

## 许可证

MIT
