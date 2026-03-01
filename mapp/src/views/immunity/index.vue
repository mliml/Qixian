<template>
  <div class="immunity-page">
    <van-nav-bar title="免疫" />

    <van-tabs v-model:active="activeTab" sticky>
      <van-tab title="强制免疫">
        <div class="record-list">
          <template v-if="mandatoryRecords.length > 0">
            <div class="record-card" v-for="record in mandatoryRecords" :key="record.id" @click="viewRecord(record.id)">
              <div class="card-header">
                <span class="card-title">{{ record.farmerName }}</span>
                <van-tag type="primary">{{ record.animalType }}</van-tag>
              </div>
              <div class="card-body">
                <p>防疫项目：{{ record.project }}</p>
                <p>防疫头数：{{ record.immuneCount }}</p>
              </div>
              <div class="card-footer">
                <span>{{ record.immuneDate }}</span>
              </div>
            </div>
          </template>
          <van-empty v-else description="暂无记录" />
        </div>
      </van-tab>
      <van-tab title="补充免疫">
        <div class="record-list">
          <template v-if="supplementRecords.length > 0">
            <div class="record-card" v-for="record in supplementRecords" :key="record.id" @click="viewRecord(record.id)">
              <div class="card-header">
                <span class="card-title">{{ record.farmerName }}</span>
                <van-tag type="primary">{{ record.animalType }}</van-tag>
              </div>
              <div class="card-body">
                <p>防疫项目：{{ record.project }}</p>
                <p>防疫头数：{{ record.immuneCount }}</p>
              </div>
              <div class="card-footer">
                <span>{{ record.immuneDate }}</span>
              </div>
            </div>
          </template>
          <van-empty v-else description="暂无记录" />
        </div>
      </van-tab>
      <van-tab title="紧急免疫">
        <div class="record-list">
          <template v-if="emergencyRecords.length > 0">
            <div class="record-card" v-for="record in emergencyRecords" :key="record.id" @click="viewRecord(record.id)">
              <div class="card-header">
                <span class="card-title">{{ record.farmerName }}</span>
                <van-tag type="primary">{{ record.animalType }}</van-tag>
              </div>
              <div class="card-body">
                <p>防疫项目：{{ record.project }}</p>
                <p>防疫头数：{{ record.immuneCount }}</p>
              </div>
              <div class="card-footer">
                <span>{{ record.immuneDate }}</span>
              </div>
            </div>
          </template>
          <van-empty v-else description="暂无记录" />
        </div>
      </van-tab>
      <van-tab title="免疫副反应">
        <div class="record-list">
          <van-empty description="暂无记录" />
        </div>
      </van-tab>
    </van-tabs>

    <div class="fab-button" @click="goToRecord">
      <van-icon name="plus" size="24" color="#fff" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const activeTab = ref(0)

const mandatoryRecords = ref([
  { id: 1, farmerName: '巴特尔', animalType: '牛', project: '2025春防', immuneCount: 120, immuneDate: '2025-03-20' },
  { id: 2, farmerName: '阿古达木', animalType: '羊', project: '2025春防', immuneCount: 350, immuneDate: '2025-03-18' },
  { id: 3, farmerName: '乌力吉', animalType: '牛', project: '口蹄疫强制免疫', immuneCount: 85, immuneDate: '2025-03-19' }
])

const supplementRecords = ref([
  { id: 4, farmerName: '其木格', animalType: '羊', project: '布病补充免疫', immuneCount: 200, immuneDate: '2025-03-15' }
])

const emergencyRecords = ref([
  { id: 5, farmerName: '苏和', animalType: '牛', project: '口蹄疫紧急免疫', immuneCount: 60, immuneDate: '2025-03-12' }
])

const viewRecord = (id) => {
  router.push(`/immunity/record?mode=view&id=${id}`)
}

const goToRecord = () => {
  router.push('/immunity/record')
}
</script>

<style lang="scss" scoped>
.immunity-page {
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
  background: linear-gradient(135deg, #1989fa, #4dabff);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(25, 137, 250, 0.4);
  z-index: 10;
}
</style>
