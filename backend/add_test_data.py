import requests
import json

# API基础URL
BASE_URL = "http://localhost:8000"

# 测试数据
TEST_TASKS = [
    {
        "task": "日报填写",
        "level1": "日常工作",
        "level2": "每日汇报",
        "date": "2025-09-12"
    },
    {
        "task": "产品体验和调研",
        "level1": "语鲸",
        "level2": "Web端体验",
        "date": "2025-09-12"
    },
    {
        "task": "AI理论学习",
        "level1": "LLM",
        "level2": "基础原理",
        "date": "2025-09-13"
    }
]

def add_test_data():
    """添加测试数据到数据库"""
    print("开始添加测试数据...")
    
    for task in TEST_TASKS:
        try:
            response = requests.post(
                f"{BASE_URL}/tasks/add-progress/",
                headers={"Content-Type": "application/json"},
                data=json.dumps(task)
            )
            
            if response.status_code == 200:
                print(f"成功添加任务: {task['task']}")
            else:
                print(f"添加任务失败: {task['task']}, 状态码: {response.status_code}")
                print(f"错误信息: {response.text}")
        except Exception as e:
            print(f"添加任务时发生异常: {task['task']}, 异常: {str(e)}")
    
    print("测试数据添加完成。")
    
    # 验证数据是否添加成功
    try:
        response = requests.get(f"{BASE_URL}/tasks/")
        if response.status_code == 200:
            tasks = response.json()
            print(f"\n数据库中的任务数量: {len(tasks)}")
            print("前两个任务:")
            for task in tasks[:2]:
                print(f"- {task['task']} ({task['level1']} / {task['level2']})")
        else:
            print("获取任务列表失败")
    except Exception as e:
        print(f"获取任务列表时发生异常: {str(e)}")

if __name__ == "__main__":
    add_test_data()