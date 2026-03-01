<template>
  <div class="patrol-page">
    <van-nav-bar title="巡查" />

    <!-- 搜索 -->
    <van-search v-model="searchValue" placeholder="搜索区域/任务编号" />

    <!-- Tab切换 -->
    <van-tabs v-model:active="activeTab" sticky>
      <van-tab title="待巡查">
        <div class="task-list">
          <div class="task-item" v-for="task in pendingTasks" :key="task.id" @click="goToTask(task.id)">
            <div class="task-header">
              <span class="task-title">{{ task.area }}</span>
              <van-tag type="warning">待巡查</van-tag>
            </div>
            <div class="task-info">
              <p>巡查类型：{{ task.type }}</p>
              <p>预计养殖户数：{{ task.farmerCount }}户</p>
            </div>
            <div class="task-footer">
              <span class="task-time">计划日期：{{ task.planDate }}</span>
              <van-button type="primary" size="small">开始巡查</van-button>
            </div>
          </div>
        </div>
      </van-tab>
      <van-tab title="进行中">
        <div class="task-list">
          <div class="task-item" v-for="task in inProgressTasks" :key="task.id" @click="goToTask(task.id)">
            <div class="task-header">
              <span class="task-title">{{ task.area }}</span>
              <van-tag type="primary">巡查中</van-tag>
            </div>
            <div class="task-info">
              <p>巡查类型：{{ task.type }}</p>
              <p>已巡查：{{ task.checked }}/{{ task.total }}户</p>
            </div>
            <div class="task-footer">
              <span class="task-time">开始时间：{{ task.startTime }}</span>
              <van-button type="primary" size="small">继续巡查</van-button>
            </div>
          </div>
        </div>
      </van-tab>
      <van-tab title="已完成">
        <div class="task-list">
          <div class="task-item" v-for="task in completedTasks" :key="task.id" @click="goToTask(task.id)">
            <div class="task-header">
              <span class="task-title">{{ task.area }}</span>
              <van-tag type="success">已完成</van-tag>
            </div>
            <div class="task-info">
              <p>巡查类型：{{ task.type }}</p>
              <p>巡查户数：{{ task.total }}户 | 异常：{{ task.abnormal }}户</p>
            </div>
            <div class="task-footer">
              <span class="task-time">完成时间：{{ task.completeTime }}</span>
              <van-button plain size="small">查看报告</van-button>
            </div>
          </div>
        </div>
      </van-tab>
    </van-tabs>

    <!-- 新增按钮 -->
    <div class="fab-button" @click="goToReport">
      <van-icon name="plus" size="24" color="#fff" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const searchValue = ref('')
const activeTab = ref(0)

const pendingTasks = ref([
  { id: 1, area: '东营村', type: '日常巡查', farmerCount: 25, planDate: '2024-03-20' },
  { id: 2, area: '西营村', type: '专项巡查', farmerCount: 18, planDate: '2024-03-21' }
])

const inProgressTasks = ref([
  { id: 3, area: '北营村', type: '日常巡查', checked: 12, total: 20, startTime: '2024-03-18 09:00' }
])

const completedTasks = ref([
  { id: 4, area: '南营村', type: '日常巡查', total: 15, abnormal: 0, completeTime: '2024-03-17 16:30' },
  { id: 5, area: '中心村', type: '专项巡查', total: 30, abnormal: 2, completeTime: '2024-03-16 14:20' }
])

const goToTask = (id) => {
  router.push(`/patrol/task/${id}`)
}

const goToReport = () => {
  router.push('/patrol/report')
}
</script>

<style lang="scss" scoped>
.patrol-page {
  min-height: 100vh;
  background: #f7f8fa;
  padding-bottom: 80px;
}

.task-list {
  padding: 12px;
}

.task-item {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;

  .task-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;

    .task-title {
      font-size: 16px;
      font-weight: 500;
      color: #323233;
    }
  }

  .task-info {
    font-size: 13px;
    color: #969799;
    line-height: 1.8;
  }

  .task-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid #ebedf0;

    .task-time {
      font-size: 12px;
      color: #969799;
    }
  }
}

.fab-button {
  position: fixed;
  right: 20px;
  bottom: 80px;
  width: 56px;
  height: 56px;
  background: linear-gradient(135deg, #ff976a, #ffb38a);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(255, 151, 106, 0.4);
}
</style>
