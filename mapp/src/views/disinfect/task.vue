<template>
  <div class="task-detail-page">
    <van-nav-bar title="消毒任务详情" left-arrow @click-left="goBack" />

    <div class="task-content">
      <!-- 任务状态 -->
      <div class="status-card">
        <div class="status-icon">
          <van-icon name="fire-o" size="40" color="#07c160" />
        </div>
        <div class="status-info">
          <div class="status-text">待执行</div>
          <div class="status-desc">计划执行日期：2024-03-20</div>
        </div>
      </div>

      <!-- 基本信息 -->
      <van-cell-group inset title="基本信息">
        <van-cell title="任务编号" value="XD2024031501" />
        <van-cell title="消毒地点" value="东营村养殖小区" />
        <van-cell title="消毒类型" value="日常消毒" />
        <van-cell title="消毒面积" value="5000㎡" />
      </van-cell-group>

      <!-- 消毒要求 -->
      <van-cell-group inset title="消毒要求">
        <van-cell title="消毒方式" value="喷洒" />
        <van-cell title="消毒药品" value="过氧乙酸" />
        <van-cell title="配比浓度" value="0.2%" />
        <van-cell title="消毒次数" value="2次" />
      </van-cell-group>

      <!-- 备注 -->
      <van-cell-group inset title="备注">
        <van-cell>
          <template #value>
            <div class="remark-text">重点对养殖圈舍、粪污处理区域进行消毒，注意个人防护。</div>
          </template>
        </van-cell>
      </van-cell-group>
    </div>

    <!-- 底部按钮 -->
    <div class="bottom-button">
      <van-button type="success" block size="large" @click="startTask">开始消毒</van-button>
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

const startTask = () => {
  showToast('开始执行消毒任务')
  router.push('/disinfect/record')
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
      color: #07c160;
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
