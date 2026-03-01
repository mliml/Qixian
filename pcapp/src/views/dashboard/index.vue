<template>
  <div class="dashboard-container">
    <div class="page-header">
      <h2>数字大屏</h2>
    </div>

    <!-- 统计卡片 -->
    <div class="stat-cards">
      <div class="stat-card primary">
        <div class="stat-title">养殖户总数</div>
        <div class="stat-value">{{ stats.farmerCount }}</div>
        <div class="stat-desc">较上月增加 12%</div>
      </div>
      <div class="stat-card success">
        <div class="stat-title">本月免疫数</div>
        <div class="stat-value">{{ stats.immunityCount }}</div>
        <div class="stat-desc">完成率 85%</div>
      </div>
      <div class="stat-card warning">
        <div class="stat-title">消毒作业数</div>
        <div class="stat-value">{{ stats.disinfectCount }}</div>
        <div class="stat-desc">本周新增 156 次</div>
      </div>
      <div class="stat-card danger">
        <div class="stat-title">待处理事项</div>
        <div class="stat-value">{{ stats.pendingCount }}</div>
        <div class="stat-desc">请及时处理</div>
      </div>
    </div>

    <el-row :gutter="20">
      <!-- 部门信息 -->
      <el-col :span="12">
        <div class="card-container">
          <div class="card-header">
            <span class="card-title">部门信息</span>
          </div>
          <el-table :data="departments" style="width: 100%">
            <el-table-column prop="name" label="部门名称" />
            <el-table-column prop="leader" label="负责人" />
            <el-table-column prop="staffCount" label="人员数量" />
            <el-table-column prop="phone" label="联系电话" />
          </el-table>
        </div>
      </el-col>

      <!-- 防疫员信息 -->
      <el-col :span="12">
        <div class="card-container">
          <div class="card-header">
            <span class="card-title">防疫员信息</span>
          </div>
          <el-table :data="staffList" style="width: 100%">
            <el-table-column prop="name" label="姓名" />
            <el-table-column prop="department" label="所属部门" />
            <el-table-column prop="taskCount" label="本月任务数" />
            <el-table-column prop="status" label="状态">
              <template #default="{ row }">
                <el-tag :type="row.status === '在岗' ? 'success' : 'info'">
                  {{ row.status }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-col>
    </el-row>

    <!-- 通知列表 -->
    <div class="card-container">
      <div class="card-header">
        <span class="card-title">通知公告</span>
        <el-button type="primary" link>查看更多</el-button>
      </div>
      <el-table :data="notices" style="width: 100%">
        <el-table-column prop="title" label="标题" />
        <el-table-column prop="type" label="类型" width="100">
          <template #default="{ row }">
            <el-tag :type="getNoticeType(row.type)">{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="publisher" label="发布人" width="120" />
        <el-table-column prop="publishTime" label="发布时间" width="180" />
      </el-table>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const stats = reactive({
  farmerCount: '2,856',
  immunityCount: '12,458',
  disinfectCount: '3,256',
  pendingCount: '28'
})

const departments = ref([
  { name: '防疫一科', leader: '张三', staffCount: 12, phone: '0471-1234567' },
  { name: '防疫二科', leader: '李四', staffCount: 8, phone: '0471-2345678' },
  { name: '检疫科', leader: '王五', staffCount: 6, phone: '0471-3456789' },
  { name: '实验室', leader: '赵六', staffCount: 5, phone: '0471-4567890' }
])

const staffList = ref([
  { name: '张伟', department: '防疫一科', taskCount: 45, status: '在岗' },
  { name: '李娜', department: '防疫一科', taskCount: 38, status: '在岗' },
  { name: '王强', department: '防疫二科', taskCount: 42, status: '外出' },
  { name: '刘洋', department: '检疫科', taskCount: 35, status: '在岗' }
])

const notices = ref([
  { title: '关于开展2024年春季动物防疫工作的通知', type: '通知', publisher: '管理员', publishTime: '2024-03-15 10:00' },
  { title: '口蹄疫疫苗到货通知', type: '公告', publisher: '防疫科', publishTime: '2024-03-14 14:30' },
  { title: '消毒灭源工作规范更新', type: '规范', publisher: '管理员', publishTime: '2024-03-13 09:00' },
  { title: '关于加强布病防控的紧急通知', type: '紧急', publisher: '管理员', publishTime: '2024-03-12 16:00' }
])

const getNoticeType = (type) => {
  const types = {
    '通知': '',
    '公告': 'success',
    '规范': 'warning',
    '紧急': 'danger'
  }
  return types[type] || ''
}
</script>

<style lang="scss" scoped>
.dashboard-container {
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
}
</style>
