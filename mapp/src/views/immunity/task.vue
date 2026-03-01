<template>
  <div class="task-detail-page">
    <van-nav-bar title="免疫任务详情" left-arrow @click-left="goBack" />

    <div class="task-content">
      <!-- 任务状态 -->
      <div class="status-card">
        <div class="status-icon">
          <van-icon name="todo-list-o" size="40" color="#1989fa" />
        </div>
        <div class="status-info">
          <div class="status-text">待执行</div>
          <div class="status-desc">计划执行日期：2024-03-20</div>
        </div>
      </div>

      <!-- 基本信息 -->
      <van-cell-group inset title="基本信息">
        <van-cell title="任务编号" value="MY2024031501" />
        <van-cell title="养殖户" value="巴特尔" />
        <van-cell title="联系电话" value="13800138001" is-link @click="callPhone" />
        <van-cell title="养殖地址" value="巴彦淖尔苏木东营村" />
      </van-cell-group>

      <!-- 免疫信息 -->
      <van-cell-group inset title="免疫信息">
        <van-cell title="畜种" value="牛" />
        <van-cell title="免疫数量" value="120头" />
        <van-cell title="疫苗类型" value="口蹄疫疫苗" />
        <van-cell title="疫苗批号" value="202403001" />
        <van-cell title="免疫类型" value="强制免疫" />
      </van-cell-group>

      <!-- 备注 -->
      <van-cell-group inset title="备注">
        <van-cell>
          <template #value>
            <div class="remark-text">请携带足量疫苗，注意冷链保存。该养殖户牲畜较多，建议安排2人协助。</div>
          </template>
        </van-cell>
      </van-cell-group>
    </div>

    <!-- 底部按钮 -->
    <div class="bottom-button">
      <van-button type="primary" block size="large" @click="startTask">开始执行</van-button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { showToast } from 'vant'

const router = useRouter()

const goBack = () => {
  router.back()
}

const callPhone = () => {
  window.location.href = 'tel:13800138001'
}

const startTask = () => {
  showToast('开始执行任务')
  router.push('/immunity/record')
}
</script>

<style lang="scss" scoped>
.task-detail-page {
  min-height: 100vh;
  background: #f7f8fa;
  padding-bottom: 80px;
}

.task-content {
  padding: 12px 0;
}

.status-card {
  background: #fff;
  margin: 12px;
  border-radius: 8px;
  padding: 20px;
  display: flex;
  align-items: center;

  .status-icon {
    margin-right: 16px;
  }

  .status-info {
    .status-text {
      font-size: 18px;
      font-weight: 500;
      color: #1989fa;
    }

    .status-desc {
      font-size: 13px;
      color: #969799;
      margin-top: 4px;
    }
  }
}

.remark-text {
  font-size: 14px;
  color: #646566;
  line-height: 1.6;
}
</style>
