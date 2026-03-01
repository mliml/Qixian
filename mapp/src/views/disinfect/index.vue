<template>
  <div class="disinfect-page">
    <van-nav-bar title="消毒" />

    <van-tabs v-model:active="activeTab" sticky>
      <van-tab v-for="tab in visibleTabs" :key="tab.key" :title="tab.title">
        <div class="record-list">
          <template v-if="tab.records.length > 0">
            <div class="record-card" v-for="record in tab.records" :key="record.id" @click="viewRecord(record.id)">
              <div class="card-header">
                <span class="card-title">{{ record.farmerName }}</span>
                <van-tag type="success">{{ tab.title }}</van-tag>
              </div>
              <div class="card-body">
                <p>地址：{{ record.address || '-' }}</p>
                <p>消毒场所：{{ record.disinfectPlace?.join('、') || '-' }}</p>
                <p>消毒药用量：{{ record.drugUsage }} 瓶/袋</p>
              </div>
              <div class="card-footer">
                <span>{{ record.disinfectTime }}</span>
              </div>
            </div>
          </template>
          <van-empty v-else description="暂无记录" />
        </div>
      </van-tab>
    </van-tabs>

    <div class="fab-button" @click="goToRecord">
      <van-icon name="plus" size="24" color="#fff" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useRole } from '@/composables/useRole'

const router = useRouter()
const { currentRole } = useRole()
const activeTab = ref(0)

// 苏木镇消毒记录
const sumuRecords = ref([
  { id: 1, farmerName: '巴特尔', address: 'XX路XX号', disinfectPlace: ['棚圈', '圈舍'], drugUsage: 5, disinfectTime: '2025-03-20' },
  { id: 2, farmerName: '阿古达木', address: '', disinfectPlace: ['棚圈'], drugUsage: 3, disinfectTime: '2025-03-18' }
])

// 紧急消杀记录
const emergencyRecords = ref([
  { id: 3, farmerName: '乌力吉', address: 'YY路YY号', disinfectPlace: ['圈舍', '其他（工具、场所）'], drugUsage: 8, disinfectTime: '2025-03-12' }
])

// 第三方消毒记录
const thirdpartyRecords = ref([
  { id: 4, farmerName: '苏和', address: '养殖小区', disinfectPlace: ['棚圈', '圈舍'], drugUsage: 10, disinfectTime: '2025-03-15' }
])

const visibleTabs = computed(() => {
  if (currentRole.value === 'thirdparty') {
    return [
      { key: 'thirdparty', title: '第三方消毒', records: thirdpartyRecords.value }
    ]
  }
  // 苏木角色
  return [
    { key: 'sumu', title: '苏木镇消毒', records: sumuRecords.value },
    { key: 'emergency', title: '紧急消杀', records: emergencyRecords.value }
  ]
})

const viewRecord = (id) => {
  router.push(`/disinfect/record?mode=view&id=${id}`)
}

const goToRecord = () => {
  router.push('/disinfect/record')
}
</script>

<style lang="scss" scoped>
.disinfect-page {
  min-height: 100vh;
  background: #f7f8fa;
  padding-bottom: 80px;
}

.record-list {
  padding: 12px;
}

.record-card {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;

    .card-title {
      font-size: 16px;
      font-weight: 500;
      color: #323233;
    }
  }

  .card-body {
    font-size: 13px;
    color: #969799;
    line-height: 1.8;
  }

  .card-footer {
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid #ebedf0;
    font-size: 12px;
    color: #969799;
  }
}

.fab-button {
  position: fixed;
  right: 20px;
  bottom: 80px;
  width: 56px;
  height: 56px;
  background: linear-gradient(135deg, #07c160, #4cd964);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(7, 193, 96, 0.4);
  z-index: 10;
}
</style>
