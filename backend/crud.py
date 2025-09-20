from sqlalchemy.orm import Session
import models, schemas
import datetime

def get_task(db: Session, task_id: str):
    return db.query(models.TaskItem).filter(models.TaskItem.id == task_id).first()

def get_tasks(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.TaskItem).offset(skip).limit(limit).all()

def create_task(db: Session, task: schemas.TaskCreate):
    db_task = models.TaskItem(
        id=str(datetime.datetime.now().timestamp()),
        task=task.task,
        level1=task.level1,
        level2=task.level2,
        progress=task.progress,
        dates=task.dates
    )
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

def update_task(db: Session, task_id: str, task: schemas.TaskUpdate):
    db_task = get_task(db, task_id)
    if db_task:
        db_task.task = task.task
        db_task.level1 = task.level1
        db_task.level2 = task.level2
        db_task.progress = task.progress
        db_task.dates = task.dates
        db.commit()
        db.refresh(db_task)
    return db_task

def delete_task(db: Session, task_id: str):
    db_task = get_task(db, task_id)
    if db_task:
        db.delete(db_task)
        db.commit()
    return db_task

def add_task_progress(db: Session, form_data: schemas.AddTaskForm):
    # 检查是否已存在相同的事项、一级事项和二级事项的组合
    existing_task = db.query(models.TaskItem).filter(
        models.TaskItem.task == form_data.task,
        models.TaskItem.level1 == form_data.level1,
        models.TaskItem.level2 == form_data.level2
    ).first()

    if existing_task:
        # 如果已存在，更新该事项的日期进展
        existing_task.dates[form_data.date] = '进行中'
        existing_task.progress = '进行中'
        db.commit()
        db.refresh(existing_task)
        return existing_task
    else:
        # 如果不存在，创建新事项
        new_task = schemas.TaskCreate(
            task=form_data.task,
            level1=form_data.level1,
            level2=form_data.level2,
            progress='进行中',
            dates={form_data.date: '进行中'}
        )
        return create_task(db, new_task)