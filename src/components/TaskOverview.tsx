import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, DatePicker, Select } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import type { TaskItem, AddTaskForm } from '../types';

const { Option } = Select;

interface TaskOverviewProps {
  tasks: TaskItem[];
  onAddTask: (task: AddTaskForm) => void;
}

const TaskOverview: React.FC<TaskOverviewProps> = ({ tasks, onAddTask }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [expandedTask, setExpandedTask] = useState<string | null>(null);
  const [filteredTasks, setFilteredTasks] = useState<TaskItem[]>(tasks);
  const [allTasks, setAllTasks] = useState<string[]>([]);

  // 提取所有存在的事项，用于模糊匹配
  useEffect(() => {
    const taskNames = [...new Set(tasks.map(task => task.task))];
    setAllTasks(taskNames);
  }, [tasks]);

  // 过滤当前显示的任务
  useEffect(() => {
    if (expandedTask) {
      const filtered = tasks.filter(task => task.task === expandedTask);
      setFilteredTasks(filtered);
    } else {
      setFilteredTasks(tasks);
    }
  }, [tasks, expandedTask]);

  // 获取所有唯一的日期列
  const getDateColumns = () => {
    const allDates = new Set<string>();
    tasks.forEach(task => {
      Object.keys(task.dates).forEach(date => allDates.add(date));
    });
    return Array.from(allDates).sort();
  };

  // 处理事项输入变化，实现模糊匹配
  const handleTaskInputChange = (_value: string) => {
    // 这里可以实现模糊匹配的逻辑
  };

  // 处理事项选择变化
  const handleTaskSelectChange = (value: string) => {
    // 展开或收起一级事项和二级事项
    setExpandedTask(expandedTask === value ? null : value);
  };

  // 显示添加事项模态框
  const showModal = () => {
    setIsModalVisible(true);
  };

  // 处理表单提交
  const handleOk = () => {
    form.validateFields()
      .then(values => {
        onAddTask(values);
        form.resetFields();
        setIsModalVisible(false);
        setExpandedTask(null);
      })
      .catch(info => {
        console.log('表单验证失败:', info);
      });
  };

  // 处理取消
  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };

  // 构建表格列
  const columns = [
    {
      title: '事项',
      dataIndex: 'task',
      key: 'task',
      render: (text: string) => (
        <div>
          {text}
          <PlusOutlined 
            style={{ marginLeft: 8, cursor: 'pointer' }} 
            onClick={() => handleTaskSelectChange(text)}
          />
        </div>
      ),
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
    },
    // 添加日期列
    ...getDateColumns().map(date => ({
      title: date,
      dataIndex: ['dates', date],
      key: date,
      render: (value: string) => value || '',
    })),
  ];

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ marginBottom: 20, textAlign: 'center' }}>个人事项总览表</h1>
      <Table 
        columns={columns} 
        dataSource={filteredTasks} 
        rowKey="id" 
        pagination={false}
      />
      <div style={{ position: 'fixed', top: 20, right: 20 }}>
        <Button 
          type="primary" 
          shape="circle" 
          size="large"
          onClick={showModal}
          style={{ backgroundColor: '#FF6B6B' }}
        >
          <PlusOutlined />
        </Button>
      </div>

      <Modal
        title="添加事项"
        open={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="确定"
        cancelText="取消"
        centered
        width={500}
      >
        <Form
          form={form}
          layout="vertical"
          initialValues={{}}
        >
          <Form.Item
            name="task"
            label="事项"
            rules={[{ required: true, message: '请输入或选择事项' }]}
          >
            <Select
              showSearch
              placeholder="输入或选择事项"
              onChange={handleTaskSelectChange}
              onSearch={handleTaskInputChange}
              filterOption={(input, option) => {
                if (!option || typeof option.label !== 'string') {
                  return false;
                }
                return option.label.toLowerCase().includes(input.toLowerCase());
              }}
              notFoundContent="无匹配事项"
            >
              {allTasks.map(task => (
                <Option key={task} value={task}>{task}</Option>
              ))}
            </Select>
          </Form.Item>

          {(expandedTask || form.getFieldValue('task')) && (
            <>
              <Form.Item
                name="level1"
                label="一级事项"
                rules={[{ required: true, message: '请输入一级事项' }]}
              >
                <Input placeholder="输入一级事项" />
              </Form.Item>

              <Form.Item
                name="level2"
                label="二级事项"
                rules={[{ required: true, message: '请输入二级事项' }]}
              >
                <Input placeholder="输入二级事项" />
              </Form.Item>
            </>
          )}

          <Form.Item
            name="date"
            label="日期"
            rules={[{ required: true, message: '请选择日期' }]}
          >
            <DatePicker 
              style={{ width: '100%' }} 
              placeholder="选择日期" 
              format="YYYY-MM-DD"
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default TaskOverview;