# 畜牧行业数字防疫中心

一个畜牧行业数字防疫中心的前端展示Demo，包含PC端和移动端两个部分。

## 技术栈

- **框架**: Vue3 + Vite
- **PC端UI组件库**: Element Plus
- **移动端UI组件库**: Vant
- **样式**: SCSS
- **路由**: Vue Router

## 项目结构

```
Qixian/
├── PRD.md                    # 产品需求文档
├── README.md                 # 项目说明
├── pcapp/                    # PC端webapp
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── main.js
│       ├── App.vue
│       ├── router/
│       ├── views/
│       ├── components/
│       ├── assets/
│       └── mock/
└── mapp/                     # 移动端webapp
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.js
        ├── App.vue
        ├── router/
        ├── views/
        ├── components/
        ├── assets/
        └── mock/
```

## 快速开始

### PC端

```bash
cd pcapp
npm install
npm run dev
```

启动后访问 http://localhost:5173

### 移动端

```bash
cd mapp
npm install
npm run dev
```

启动后访问 http://localhost:5174 (建议使用浏览器开发者工具的移动端模式)

## 功能模块

### PC端菜单

1. 数字大屏
2. 数据分析
3. 系统应用（中心管理、苏木管理、第三方管理、养殖户管理、字典管理、人员管理、通知公告）
4. 免疫应用（强制免疫、补充免疫、紧急免疫、免疫副反应）
5. 消毒灭源管理（苏木镇消毒灭源管理、第三方消毒灭源管理、紧急消杀）
6. 动物防疫监督（专项流调、布病流调、常规流调）
7. 动物检疫管理（动物免疫标识、屠宰企业标识）
8. 兽医实验室（实验室采样、实验室检测、实验室送检）
9. 无害化处理（病死畜无害化处理、医疗垃圾无害化处理）

### 移动端导航

- 首页
- 防疫
- 消毒
- 巡查
- 我的
