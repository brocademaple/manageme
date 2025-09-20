from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# 数据库URL配置
# 注意：在实际部署时，应该从环境变量中读取数据库连接信息
# DATABASE_URL = "postgresql://username:password@localhost/manageme_db"
# 使用默认的postgres用户，通常具有更高权限
DATABASE_URL = "postgresql+psycopg2://postgres:postgres@localhost:5432/manageme_db"


# 创建数据库引擎
engine = create_engine(DATABASE_URL)

# 创建会话工厂
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# 创建模型基类
Base = declarative_base()

# 依赖项：获取数据库会话
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()