# 个人事项管理系统 - 后端文档

## 技术栈
- **语言**: Python
- **Web框架**: FastAPI
- **数据库**: PostgreSQL
- **ORM**: SQLAlchemy
- **数据验证**: Pydantic

## 项目结构
```
backend/
├── requirements.txt   # Python依赖包列表
├── database.py        # 数据库配置和会话管理
├── models.py          # 数据库模型定义
├── schemas.py         # 请求和响应数据模型
├── crud.py            # 数据库操作函数
├── main.py            # FastAPI应用入口和路由定义
└── README_backend.md  # 后端文档
```

## 环境搭建

### 安装依赖
```bash
cd backend
pip install -r requirements.txt
```

### 配置数据库
1. 安装PostgreSQL数据库
2. 创建数据库和用户
```sql
CREATE DATABASE manageme_db;
CREATE USER username WITH PASSWORD 'password';
GRANT ALL PRIVILEGES ON DATABASE manageme_db TO username;
```
3. 修改`database.py`中的数据库连接URL

## 运行应用
```bash
cd backend
uvicorn main:app --reload
```

应用将运行在 http://127.0.0.1:8000/

## API文档
FastAPI自动生成交互式API文档：
- Swagger UI: http://127.0.0.1:8000/docs
- ReDoc: http://127.0.0.1:8000/redoc

## 主要功能
1. **任务管理**
   - 获取所有任务
   - 获取单个任务
   - 创建新任务
   - 更新任务
   - 删除任务
2. **任务进展管理**
   - 添加任务进展

## 注意事项
- 在生产环境中，应该从环境变量中读取数据库连接信息
- 应该配置具体的CORS允许源，而不是使用通配符`*`
- 考虑添加用户认证和授权功能
- 考虑添加请求限流和日志记录功能