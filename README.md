# 个人事项管理系统

一个完整的个人事项管理系统，使用React + TypeScript + Ant Design构建前端，Python + FastAPI + PostgreSQL构建后端，帮助用户有效管理和跟踪个人工作事项和进展。

## 项目结构
```
manageme/
├── backend/               # 后端代码
│   ├── requirements.txt   # Python依赖包列表
│   ├── database.py        # 数据库配置和会话管理
│   ├── models.py          # 数据库模型定义
│   ├── schemas.py         # 请求和响应数据模型
│   ├── crud.py            # 数据库操作函数
│   ├── main.py            # FastAPI应用入口和路由定义
│   ├── add_test_data.py   # 测试数据添加脚本
│   └── README_backend.md  # 后端文档
├── src/                   # 前端代码
│   ├── components/        # React组件
│   │   ├── TaskOverview.tsx  # 事项总览表组件
│   │   └── TaskDetails.tsx   # 事项详情组件
│   ├── types.ts           # TypeScript类型定义
│   ├── App.tsx            # 主应用组件
│   ├── App.css            # 应用样式
│   ├── index.css          # 全局样式
│   └── main.tsx           # 入口文件
├── public/                # 静态资源
├── dist/                  # 构建输出目录
├── package.json           # 前端依赖包
├── package-lock.json      # 依赖版本锁定
├── vite.config.ts         # Vite配置
├── tsconfig.json          # TypeScript配置
├── tsconfig.app.json      # TypeScript应用配置
├── tsconfig.node.json     # TypeScript Node配置
└── README.md              # 项目文档
```

## 技术栈

### 前端
- **框架**: React 18
- **语言**: TypeScript
- **UI组件库**: Ant Design
- **构建工具**: Vite
- **路由**: React Router

### 后端安装与运行
- **语言**: Python 3.10+
- **Web框架**: FastAPI
- **数据库**: PostgreSQL
- **ORM**: SQLAlchemy
- **数据验证**: Pydantic

## 功能特性

### 1. 事项管理
- **添加新事项**: 支持三级事项分类（事项、一级事项、二级事项）
- **查看所有事项**: 通过总览页面查看所有事项及其进展
- **按日期记录进展**: 可以为每个事项在不同日期记录进展情况
- **事项详情查看**: 点击事项可查看详细信息

### 2. 数据可视化
- **事项总览表格**: 以表格形式展示所有事项及其进展
- **动态列展示**: 根据记录的日期自动生成动态列
- **层级展示**: 通过展开/折叠功能查看事项的层级关系

### 3. 搜索与筛选
- **模糊搜索**: 支持对事项名称进行模糊搜索
- **精确筛选**: 可以按事项名称进行精确筛选
- **展开/折叠控制**: 可以控制表格的展开/折叠状态

## 环境搭建

### 前置要求
- 安装Node.js（推荐16.x或更高版本）
- 安装Python（推荐3.10或更高版本）
- 安装PostgreSQL数据库

### 前端安装与运行
1. 安装依赖
```bash
npm install
```

2. 运行开发服务器
```bash
npm run dev
```

3. 构建生产版本
```bash
npm run build
```

前端应用将运行在 http://localhost:5173/

### 后端
1. 安装依赖
```bash
cd backend
pip install -r requirements.txt
```

2. 配置PostgreSQL数据库
   - 安装PostgreSQL
   - 创建数据库和用户
   - 修改`backend/database.py`中的数据库连接URL

3. 运行后端服务器
```bash
cd backend
uvicorn main:app --reload
```

后端API将运行在 http://localhost:8000/

## 添加测试数据

项目提供了测试数据添加脚本，用于快速填充示例数据到数据库中：

1. 确保后端服务器已启动
2. 运行测试数据添加脚本
```bash
cd backend
python add_test_data.py
```

该脚本会添加以下测试数据：
- 日报填写（日常工作/每日汇报）
- 产品体验和调研（语鲸/Web端体验）
- AI理论学习（LLM/基础原理）

## API文档

FastAPI自动生成交互式API文档：
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## 主要API端点

- `GET /tasks/` - 获取所有任务
- `GET /tasks/{task_id}` - 获取单个任务
- `POST /tasks/` - 创建新任务
- `PUT /tasks/{task_id}` - 更新任务
- `DELETE /tasks/{task_id}` - 删除任务
- `POST /tasks/add-progress/` - 添加任务进展

## 数据模型

### 前端数据模型（TypeScript接口）

```typescript
// 任务项数据结构
export interface TaskItem {
  id: string;
  task: string; // 事项
  level1: string; // 一级事项
  level2: string; // 二级事项
  progress: string; // 最新进展/风险
  dates: Record<string, string>; // 日期对应的进展
}

// 添加事项的表单数据类型
export interface AddTaskForm {
  task: string;
  level1: string;
  level2: string;
  date: string;
}
```

## 使用指南

### 查看事项总览
1. 启动前端和后端服务器
2. 访问 http://localhost:5173/
3. 在左侧导航菜单点击"事项总览"
4. 表格将显示所有事项及其按日期的进展

### 添加新事项
1. 在事项总览页面，点击右上角的"添加事项"按钮
2. 在弹出的模态框中：
   - 选择或输入事项名称
   - 输入一级事项和二级事项
   - 选择日期
3. 点击"确定"按钮完成添加

### 查看事项详情
1. 在事项总览页面，点击任意事项行
2. 系统将跳转到详情页面，显示该事项的完整信息

## 注意事项

1. **安全考虑**
   - 在生产环境中，应该从环境变量中读取数据库连接信息
   - 前端应该配置具体的API基础URL，而不是硬编码
   - 考虑添加用户认证和授权功能

2. **数据管理**
   - 考虑添加数据备份和恢复功能
   - 定期维护数据库以确保性能

3. **功能扩展**
   - 考虑添加更丰富的数据分析和可视化功能
   - 考虑添加提醒功能
   - 考虑支持导出数据为Excel或PDF格式

## 项目开发流程

作为初学者，您可以按照以下步骤开始项目开发：

1. **熟悉项目结构**：了解前后端代码组织方式
2. **环境配置**：按照环境搭建部分配置开发环境
3. **运行项目**：启动前后端服务器，查看基础功能
4. **添加测试数据**：使用提供的脚本添加测试数据
5. **功能调试**：通过浏览器开发者工具和后端日志调试功能
6. **扩展开发**：根据需求添加新功能或修改现有功能

## 开发者提示

- 前端开发时可以使用模拟数据进行独立开发
- 后端开发时可以通过Swagger UI直接测试API
- 代码风格保持一致，遵循TypeScript和Python的最佳实践
- 定期提交代码，使用有意义的提交信息

## 联系方式

如有任何问题或建议，请联系项目维护者。
