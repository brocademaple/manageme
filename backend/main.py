from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import crud, models, schemas
from database import SessionLocal, engine, get_db

# 创建数据库表
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="个人事项管理系统 API")

# 添加CORS中间件，允许前端访问
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 在生产环境中应该指定具体的前端域名
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 根路由
@app.get("/")
def read_root():
    return {"message": "欢迎使用个人事项管理系统 API"}

# 获取所有任务
@app.get("/tasks/", response_model=list[schemas.TaskItem])
def read_tasks(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    tasks = crud.get_tasks(db, skip=skip, limit=limit)
    return tasks

# 获取单个任务
@app.get("/tasks/{task_id}", response_model=schemas.TaskItem)
def read_task(task_id: str, db: Session = Depends(get_db)):
    db_task = crud.get_task(db, task_id=task_id)
    if db_task is None:
        raise HTTPException(status_code=404, detail="任务不存在")
    return db_task

# 创建新任务
@app.post("/tasks/", response_model=schemas.TaskItem)
def create_task(task: schemas.TaskCreate, db: Session = Depends(get_db)):
    return crud.create_task(db=db, task=task)

# 更新任务
@app.put("/tasks/{task_id}", response_model=schemas.TaskItem)
def update_task(task_id: str, task: schemas.TaskUpdate, db: Session = Depends(get_db)):
    db_task = crud.update_task(db=db, task_id=task_id, task=task)
    if db_task is None:
        raise HTTPException(status_code=404, detail="任务不存在")
    return db_task

# 删除任务
@app.delete("/tasks/{task_id}", response_model=schemas.TaskItem)
def delete_task(task_id: str, db: Session = Depends(get_db)):
    db_task = crud.delete_task(db=db, task_id=task_id)
    if db_task is None:
        raise HTTPException(status_code=404, detail="任务不存在")
    return db_task

# 添加任务进展
@app.post("/tasks/add-progress/", response_model=schemas.TaskItem)
def add_task_progress(form_data: schemas.AddTaskForm, db: Session = Depends(get_db)):
    return crud.add_task_progress(db=db, form_data=form_data)