<template>
  <div class="page-container">
    <div class="page-header">
      <h2>通知公告</h2>
    </div>

    <div class="table-container">
      <div class="search-form">
        <el-form :inline="true" :model="searchForm">
          <el-form-item label="标题">
            <el-input v-model="searchForm.title" placeholder="请输入标题" clearable />
          </el-form-item>
          <el-form-item label="类型">
            <el-select v-model="searchForm.type" placeholder="请选择" clearable>
              <el-option label="通知" value="notice" />
              <el-option label="公告" value="announcement" />
              <el-option label="紧急" value="urgent" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">
              <el-icon><Search /></el-icon>查询
            </el-button>
            <el-button @click="handleReset">
              <el-icon><Refresh /></el-icon>重置
            </el-button>
          </el-form-item>
        </el-form>
      </div>

      <div class="table-toolbar">
        <el-button type="primary" @click="handleAdd">
          <el-icon><Plus /></el-icon>发布通知
        </el-button>
      </div>

      <el-table :data="tableData" style="width: 100%">
        <el-table-column prop="title" label="标题" />
        <el-table-column prop="type" label="类型" width="80">
          <template #default="{ row }">
            <el-tag :type="getTypeTag(row.type)">{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="publisher" label="发布人" width="100" />
        <el-table-column prop="publishTime" label="发布时间" width="180" />
        <el-table-column prop="status" label="状态" width="80">
          <template #default="{ row }">
            <el-tag :type="row.status === '已发布' ? 'success' : 'info'">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default>
            <el-button type="primary" link size="small">查看</el-button>
            <el-button type="primary" link size="small">编辑</el-button>
            <el-button type="danger" link size="small">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const searchForm = reactive({
  title: '',
  type: ''
})

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(30)

const tableData = ref([
  { title: '关于开展2024年春季动物防疫工作的通知', type: '通知', publisher: '管理员', publishTime: '2024-03-15 10:00:00', status: '已发布' },
  { title: '口蹄疫疫苗到货通知', type: '公告', publisher: '防疫科', publishTime: '2024-03-14 14:30:00', status: '已发布' },
  { title: '消毒灭源工作规范更新', type: '通知', publisher: '管理员', publishTime: '2024-03-13 09:00:00', status: '已发布' },
  { title: '关于加强布病防控的紧急通知', type: '紧急', publisher: '管理员', publishTime: '2024-03-12 16:00:00', status: '已发布' },
  { title: '五一假期值班安排', type: '通知', publisher: '办公室', publishTime: '2024-03-10 11:00:00', status: '草稿' }
])

const getTypeTag = (type) => {
  const types = {
    '通知': '',
    '公告': 'success',
    '紧急': 'danger'
  }
  return types[type] || ''
}

const handleSearch = () => {
  console.log('搜索:', searchForm)
}

const handleReset = () => {
  searchForm.title = ''
  searchForm.type = ''
}

const handleAdd = () => {
  console.log('发布通知')
}
</script>

<style lang="scss" scoped>
.table-toolbar {
  margin-bottom: 15px;
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
