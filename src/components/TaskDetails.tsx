import React from 'react';
import { Table, Card, Empty } from 'antd';
import type { TaskItem } from '../types';

interface TaskDetailsProps {
  tasks: TaskItem[];
  selectedTask?: string;
}

const TaskDetails: React.FC<TaskDetailsProps> = ({ tasks, selectedTask }) => {
  // 根据选择的事项过滤数据
  const filteredTasks = selectedTask 
    ? tasks.filter(task => task.task === selectedTask)
    : tasks;

  // 如果没有数据，显示空状态
  if (filteredTasks.length === 0) {
    return (
      <div style={{ padding: 20, textAlign: 'center' }}>
        <Empty description="暂无事项数据" />
      </div>
    );
  }

  // 获取所有唯一的日期列
  const getDateColumns = () => {
    const allDates = new Set<string>();
    tasks.forEach(task => {
      Object.keys(task.dates).forEach(date => allDates.add(date));
    });
    return Array.from(allDates).sort();
  };

  // 构建表格列
  const columns = [
    {
      title: '事项',
      dataIndex: 'task',
      key: 'task',
    },
    {
      title: '一级事项',
      dataIndex: 'level1',
      key: 'level1',
    },
    {
      title: '二级事项',
      dataIndex: 'level2',
      key: 'level2',
    },
    {
      title: '最新进展/风险',
      dataIndex: 'progress',
      key: 'progress',
      render: (text: string) => (
        <div style={{ wordBreak: 'break-word' }}>{text}</div>
      ),
    },
    // 添加日期列
    ...getDateColumns().map(date => ({
      title: date,
      dataIndex: ['dates', date],
      key: date,
      render: (value: string) => (
        <div style={{ wordBreak: 'break-word' }}>{value || ''}</div>
      ),
    })),
  ];

  return (
    <div style={{ padding: 20 }}>
      <Card 
        title={selectedTask ? `${selectedTask} - 事项详情` : '事项详情'} 
        bordered={false}
        style={{ marginBottom: 20 }}
      >
        <Table 
          columns={columns} 
          dataSource={filteredTasks} 
          rowKey="id" 
          pagination={false}
          size="small"
          scroll={{ x: 'max-content' }}
        />
      </Card>
    </div>
  );
};

export default TaskDetails;