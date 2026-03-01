<template>
  <div class="supervision-page">
    <van-nav-bar title="防疫监督" />

    <van-tabs v-model:active="activeTab" sticky>
      <van-tab title="专项流调">
        <div class="record-list">
          <van-empty description="功能开发中" />
        </div>
      </van-tab>
      <van-tab title="布病流调">
        <div class="record-list">
          <div class="record-card" v-for="record in brucellosisRecords" :key="record.id" @click="viewBrucellosis(record.id)">
            <div class="card-header">
              <span class="card-title">{{ record.ownerName }}</span>
              <van-tag type="warning">布病流调</van-tag>
            </div>
            <div class="card-body">
              <p>羊：{{ record.sheepCount }}只 | 牛：{{ record.cattleCount }}头</p>
              <p>初步结果：{{ record.preliminaryResult }}</p>
            </div>
            <div class="card-footer">
              <span>{{ record.surveyTime }}</span>
            </div>
          </div>
          <van-empty v-if="brucellosisRecords.length === 0" description="暂无记录" />
        </div>
      </van-tab>
      <van-tab title="常规流调">
        <div class="record-list">
          <div class="record-card" v-for="record in routineRecords" :key="record.id" @click="viewRoutine(record.id)">
            <div class="card-header">
              <span class="card-title">{{ record.farmerName }}</span>
              <van-tag v-if="record.diseaseTypes?.length" type="danger">{{ record.diseaseTypes.join('、') }}</van-tag>
              <van-tag v-else type="success">正常</van-tag>
            </div>
            <div class="card-body">
              <p>牛：{{ record.cattleCount ?? 0 }} | 羊：{{ record.sheepCount ?? 0 }}</p>
              <p v-if="record.sickCount">发病：{{ record.sickCount }} | 病死：{{ record.deathCount }}</p>
            </div>
            <div class="card-footer">
              <span>{{ record.reportDate }}</span>
            </div>
          </div>
          <van-empty v-if="routineRecords.length === 0" description="暂无记录" />
        </div>
      </van-tab>
    </van-tabs>

    <div class="fab-button" @click="goToRecord" v-if="activeTab !== 0">
      <van-icon name="plus" size="24" color="#fff" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const activeTab = ref(1)

const brucellosisRecords = ref([
  { id: 1, ownerName: '巴特尔', sheepCount: 120, cattleCount: 30, preliminaryResult: '养殖户布病防控情况良好，无异常发现', surveyTime: '2024-03-15' },
  { id: 2, ownerName: '阿古达木', sheepCount: 200, cattleCount: 15, preliminaryResult: '养殖户存在布病感染风险，需加强监测和防控', surveyTime: '2024-02-10' },
  { id: 3, ownerName: '乌力吉', sheepCount: 80, cattleCount: 50, preliminaryResult: '规模化养殖场管理规范，布病防控措施到位', surveyTime: '2024-03-10' }
])

const routineRecords = ref([
  { id: 1, farmerName: '巴特尔', cattleCount: 30, sheepCount: 120, diseaseTypes: [], sickCount: 0, deathCount: 0, reportDate: '2024-03-15' },
  { id: 2, farmerName: '阿古达木', cattleCount: 15, sheepCount: 200, diseaseTypes: ['口蹄疫', '布病'], sickCount: 3, deathCount: 1, reportDate: '2024-03-14' },
  { id: 3, farmerName: '乌力吉', cattleCount: 50, sheepCount: 80, diseaseTypes: ['羊痘'], sickCount: 5, deathCount: 0, reportDate: '2024-03-13' }
])

const viewBrucellosis = (id) => {
  router.push(`/supervision/brucellosis?mode=view&id=${id}`)
}

const viewRoutine = (id) => {
  router.push(`/supervision/routine?mode=view&id=${id}`)
}

const goToRecord = () => {
  if (activeTab.value === 1) {
    router.push('/supervision/brucellosis')
  } else if (activeTab.value === 2) {
    router.push('/supervision/routine')
  }
}
</script>

<style lang="scss" scoped>
.supervision-page {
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
  background: linear-gradient(135deg, #ff976a, #ffb74d);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(255, 151, 106, 0.4);
  z-index: 10;
}
</style>
