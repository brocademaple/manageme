// 事项数据类型定义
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