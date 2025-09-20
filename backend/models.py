from sqlalchemy import Column, String, Text, JSON
from database import Base

class TaskItem(Base):
    __tablename__ = "task_items"

    id = Column(String, primary_key=True, index=True)
    task = Column(String, index=True)
    level1 = Column(String, index=True)
    level2 = Column(String, index=True)
    progress = Column(Text)
    dates = Column(JSON)  # 使用JSON类型存储日期和进展的映射