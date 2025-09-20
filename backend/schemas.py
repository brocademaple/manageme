from pydantic import BaseModel
from typing import Dict, Optional

class TaskBase(BaseModel):
    task: str
    level1: str
    level2: str
    progress: Optional[str] = ""
    dates: Optional[Dict[str, str]] = {}

class TaskCreate(TaskBase):
    pass

class TaskUpdate(TaskBase):
    pass

class TaskItem(TaskBase):
    id: str

    class Config:
        from_attributes = True  # 在pydantic v2中，orm_mode已重命名为from_attributes

class AddTaskForm(BaseModel):
    task: str
    level1: str
    level2: str
    date: str