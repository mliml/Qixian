<template>
  <div class="task-detail-page">
    <van-nav-bar title="巡查任务详情" left-arrow @click-left="goBack" />

    <div class="task-content">
      <!-- 任务状态 -->
      <div class="status-card">
        <div class="status-icon">
          <van-icon name="search" size="40" color="#ff976a" />
        </div>
        <div class="status-info">
          <div class="status-text">待巡查</div>
          <div class="status-desc">计划执行日期：2024-03-20</div>
        </div>
      </div>

      <!-- 基本信息 -->
      <van-cell-group inset title="基本信息">
        <van-cell title="任务编号" value="XC2024031501" />
        <van-cell title="巡查区域" value="东营村" />
        <van-cell title="巡查类型" value="日常巡查" />
        <van-cell title="预计养殖户" value="25户" />
      </van-cell-group>

      <!-- 巡查要求 -->
      <van-cell-group inset title="巡查要求">
        <van-cell title="巡查内容" label="检查牲畜健康状况、圈舍卫生、免疫记录等" />
        <van-cell title="重点关注" label="新生牲畜、外购牲畜、疫病高发户" />
      </van-cell-group>

      <!-- 养殖户列表 -->
      <van-cell-group inset title="养殖户列表">
        <van-cell
          v-for="farmer in farmers"
          :key="farmer.id"
          :title="farmer.name"
          :label="`${farmer.animalType} ${farmer.count}头`"
          is-link
        >
          <template #right-icon>
            <van-tag v-if="farmer.checked" type="success" size="medium">已巡查</van-tag>
            <van-tag v-else type="warning" size="medium">未巡查</van-tag>
          </template>
        </van-cell>
      </van-cell-group>
    </div>

    <!-- 底部按钮 -->
    <div class="bottom-button">
      <van-button type="warning" block size="large" @click="startTask">开始巡查</van-button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'

const router = useRouter()

const farmers = ref([
  { id: 1, name: '巴特尔', animalType: '牛', count: 120, checked: false },
  { id: 2, name: '阿古达木', animalType: '羊', count: 350, checked: false },
  { id: 3, name: '乌力吉', animalType: '牛', count: 85, checked: false },
  { id: 4, name: '其木格', animalType: '羊', count: 520, checked: false },
  { id: 5, name: '苏和', animalType: '猪', count: 200, checked: false }
])

const goBack = () => {
  router.back()
}

const startTask = () => {
  showToast('开始执行巡查任务')
  router.push('/patrol/report')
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
      color: #ff976a;
    }

    .status-desc {
      font-size: 13px;
      color: #969799;
      margin-top: 4px;
    }
  }
}
</style>
