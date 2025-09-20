import { useState, useEffect } from 'react';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Layout, Menu, message } from 'antd';
import { TableOutlined, FileTextOutlined } from '@ant-design/icons';
import TaskOverview from './components/TaskOverview';
import TaskDetails from './components/TaskDetails';
import type { TaskItem, AddTaskForm } from './types';
import dayjs from 'dayjs';
import './App.css';

const { Header, Content, Footer } = Layout;

function App() {
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // 从后端获取任务数据
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:8000/tasks/');
        if (!response.ok) {
          throw new Error('获取任务数据失败');
        }
        const data = await response.json();
        setTasks(data);
      } catch (error) {
        console.error('获取任务数据错误:', error);
        message.error('获取任务数据失败，使用模拟数据');
        // 使用模拟数据
        setTasks([
          {
            id: '1',
            task: '日报填写',
            level1: '/',
            level2: '/',
            progress: '日报/周报',
            dates: {
              '2025-09-12': 'done',
              '2025-09-13': 'done',
              '2025-09-14': 'done',
            },
          },
          {
            id: '2',
            task: '不同类型的产品体验和调研',
            level1: '语鲸',
            level2: '语鲸-Web端地址',
            progress: '语鲸-产品体验报告',
            dates: {
              '2025-09-12': '语鲸产品体验报告已完成80%',
            },
          },
          {
            id: '3',
            task: '岗位解析',
            level1: '九竑科技-AI产品(实习)',
            level2: '主要产品: https://hx.ai/ (300)',
            progress: '模拟是没戏了，不管了先',
            dates: {},
          },
          {
            id: '4',
            task: 'AI理论知识学习',
            level1: 'happy-llm',
            level2: '第一章学习',
            progress: '',
            dates: {
              '2025-09-12': 'done',
            },
          },
          {
            id: '5',
            task: 'AI理论知识学习',
            level1: 'Stable Diffusion',
            level2: 'AI生成-原理&实践',
            progress: '完成理论部分学习，但是应用和深入理解还差',
            dates: {},
          },
          {
            id: '6',
            task: 'AI理论知识学习',
            level1: 'GAN',
            level2: 'AI生成-原理&实践',
            progress: '完成理论部分学习，但是应用和深入理解还差',
            dates: {},
          },
          {
            id: '7',
            task: 'AI理论知识学习',
            level1: 'VAE',
            level2: 'AI生成-原理&实践',
            progress: '完成理论部分学习，但是应用和深入理解还差',
            dates: {},
          },
          {
            id: '8',
            task: 'AI理论知识学习',
            level1: 'Diffusion',
            level2: 'AI生成-原理&实践',
            progress: '完成理论部分学习，但是应用和深入理解还差',
            dates: {},
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  // 添加新事项的处理函数
  const handleAddTask = async (formData: AddTaskForm) => {
    try {
      const response = await fetch('http://localhost:8000/tasks/add-progress/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('添加事项失败');
      }

      const updatedTask = await response.json();
      
      // 更新本地任务列表
      const existingTaskIndex = tasks.findIndex(
        task => task.task === formData.task && 
                task.level1 === formData.level1 && 
                task.level2 === formData.level2
      );

      if (existingTaskIndex !== -1) {
        // 如果已存在，更新该事项
        const updatedTasks = [...tasks];
        updatedTasks[existingTaskIndex] = updatedTask;
        setTasks(updatedTasks);
      } else {
        // 如果不存在，添加新事项
        setTasks([...tasks, updatedTask]);
      }

      message.success('添加事项成功');
    } catch (error) {
      console.error('添加事项错误:', error);
      message.error('添加事项失败，请稍后重试');
      
      // 降级处理：使用本地状态更新
      const taskDate = dayjs(formData.date).format('YYYY-MM-DD');
      const existingTaskIndex = tasks.findIndex(
        task => task.task === formData.task && 
                task.level1 === formData.level1 && 
                task.level2 === formData.level2
      );

      if (existingTaskIndex !== -1) {
        const updatedTasks = [...tasks];
        updatedTasks[existingTaskIndex].dates[taskDate] = '进行中';
        updatedTasks[existingTaskIndex].progress = '进行中';
        setTasks(updatedTasks);
      } else {
        const newTask: TaskItem = {
          id: Date.now().toString(),
          task: formData.task,
          level1: formData.level1,
          level2: formData.level2,
          progress: '进行中',
          dates: {
            [taskDate]: '进行中',
          },
        };
        setTasks([...tasks, newTask]);
      }
    }
  }

  return (
    <ConfigProvider locale={zhCN}>
      <Router>
        <Layout className="layout">
          <Header>
            <div className="logo" style={{ float: 'left', color: 'white', fontSize: '18px', lineHeight: '64px', padding: '0 24px' }}>
              个人事项管理系统
            </div>
            <Menu
              theme="dark"
              mode="horizontal"
              defaultSelectedKeys={['overview']}
              style={{ lineHeight: '64px' }}
              items={[
                {
                  key: 'overview',
                  icon: <TableOutlined />,
                  label: <Link to="/">事项总览</Link>
                },
                {
                  key: 'details',
                  icon: <FileTextOutlined />,
                  label: <Link to="/details">事项详情</Link>
                }
              ]}
            />
          </Header>
          <Content style={{ padding: '0 50px', marginTop: 24, minHeight: 280 }}>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>加载中...</div>
            ) : (
              <Routes>
                <Route path="/" element={<TaskOverview tasks={tasks} onAddTask={handleAddTask} />} />
                <Route path="/details" element={<TaskDetails tasks={tasks} />} />
              </Routes>
            )}
          </Content>
          <Footer style={{ textAlign: 'center' }}>
            个人事项管理系统 ©{new Date().getFullYear()} Created by React + Ant Design
          </Footer>
        </Layout>
      </Router>
    </ConfigProvider>
  );
}

export default App;
