<template>
  <div class="analysis-container">
    <div class="page-header">
      <h2>数据分析</h2>
    </div>

    <!-- 统计卡片 -->
    <div class="stat-cards">
      <div class="stat-card primary">
        <div class="stat-title">免疫完成率</div>
        <div class="stat-value">85.6%</div>
        <div class="stat-desc">较上月提升 3.2%</div>
      </div>
      <div class="stat-card success">
        <div class="stat-title">消毒覆盖率</div>
        <div class="stat-value">92.3%</div>
        <div class="stat-desc">达到目标值</div>
      </div>
      <div class="stat-card warning">
        <div class="stat-title">检疫合格率</div>
        <div class="stat-value">99.1%</div>
        <div class="stat-desc">保持良好水平</div>
      </div>
      <div class="stat-card danger">
        <div class="stat-title">疫情预警</div>
        <div class="stat-value">0</div>
        <div class="stat-desc">当前无预警</div>
      </div>
    </div>

    <el-row :gutter="20">
      <el-col :span="12">
        <div class="card-container">
          <div class="card-header">
            <span class="card-title">免疫趋势分析</span>
            <el-date-picker
              v-model="dateRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              size="small"
            />
          </div>
          <div class="chart-placeholder">
            <el-icon :size="48" color="#909399"><TrendCharts /></el-icon>
            <p>免疫数量趋势图</p>
            <p class="chart-desc">接入图表库后展示</p>
          </div>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="card-container">
          <div class="card-header">
            <span class="card-title">畜种分布统计</span>
          </div>
          <div class="chart-placeholder">
            <el-icon :size="48" color="#909399"><PieChart /></el-icon>
            <p>畜种分布饼图</p>
            <p class="chart-desc">接入图表库后展示</p>
          </div>
        </div>
      </el-col>
    </el-row>

    <el-row :gutter="20">
      <el-col :span="24">
        <div class="card-container">
          <div class="card-header">
            <span class="card-title">各苏木防疫完成情况</span>
          </div>
          <el-table :data="sumuStats" style="width: 100%">
            <el-table-column prop="name" label="苏木名称" />
            <el-table-column prop="farmerCount" label="养殖户数" />
            <el-table-column prop="animalCount" label="牲畜总数" />
            <el-table-column prop="immunityRate" label="免疫完成率">
              <template #default="{ row }">
                <el-progress :percentage="row.immunityRate" :status="getProgressStatus(row.immunityRate)" />
              </template>
            </el-table-column>
            <el-table-column prop="disinfectRate" label="消毒覆盖率">
              <template #default="{ row }">
                <el-progress :percentage="row.disinfectRate" :status="getProgressStatus(row.disinfectRate)" />
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const dateRange = ref([])

const sumuStats = ref([
  { name: '巴彦淖尔苏木', farmerCount: 256, animalCount: 15820, immunityRate: 92, disinfectRate: 88 },
  { name: '乌兰察布苏木', farmerCount: 312, animalCount: 18650, immunityRate: 85, disinfectRate: 90 },
  { name: '锡林郭勒苏木', farmerCount: 189, animalCount: 12300, immunityRate: 78, disinfectRate: 82 },
  { name: '呼伦贝尔苏木', farmerCount: 420, animalCount: 25600, immunityRate: 88, disinfectRate: 85 },
  { name: '兴安盟苏木', farmerCount: 175, animalCount: 9800, immunityRate: 95, disinfectRate: 92 }
])

const getProgressStatus = (rate) => {
  if (rate >= 90) return 'success'
  if (rate >= 70) return 'warning'
  return 'exception'
}
</script>

<style lang="scss" scoped>
.analysis-container {
  .card-container {
    background: #fff;
    border-radius: 4px;
    padding: 20px;
    margin-bottom: 20px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15px;
      padding-bottom: 15px;
      border-bottom: 1px solid #ebeef5;

      .card-title {
        font-size: 16px;
        font-weight: 500;
        color: #303133;
      }
    }
  }

  .chart-placeholder {
    height: 250px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: #f5f7fa;
    border-radius: 4px;
    color: #909399;

    p {
      margin-top: 10px;
      font-size: 14px;
    }

    .chart-desc {
      font-size: 12px;
      color: #c0c4cc;
    }
  }
}
</style>
