<template>
  <div class="page-container">
    <div class="page-header">
      <h2>苏木管理</h2>
    </div>

    <div class="table-container">
      <div class="search-form">
        <el-form :inline="true" :model="searchForm">
          <el-form-item label="苏木名称">
            <el-input v-model="searchForm.name" placeholder="请输入苏木名称" clearable />
          </el-form-item>
          <el-form-item label="状态">
            <el-select v-model="searchForm.status" placeholder="请选择" clearable>
              <el-option label="启用" value="1" />
              <el-option label="禁用" value="0" />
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
          <el-icon><Plus /></el-icon>新增
        </el-button>
      </div>

      <el-table :data="tableData" style="width: 100%">
        <el-table-column prop="code" label="苏木编码" width="120" />
        <el-table-column prop="name" label="苏木名称" />
        <el-table-column prop="leader" label="负责人" width="100" />
        <el-table-column prop="phone" label="联系电话" width="140" />
        <el-table-column prop="farmerCount" label="养殖户数" width="100" />
        <el-table-column prop="status" label="状态" width="80">
          <template #default="{ row }">
            <el-tag :type="row.status === '启用' ? 'success' : 'danger'">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default>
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
  name: '',
  status: ''
})

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(50)

const tableData = ref([
  { code: 'SM001', name: '巴彦淖尔苏木', leader: '李明', phone: '13800138001', farmerCount: 256, status: '启用' },
  { code: 'SM002', name: '乌兰察布苏木', leader: '王芳', phone: '13800138002', farmerCount: 312, status: '启用' },
  { code: 'SM003', name: '锡林郭勒苏木', leader: '张伟', phone: '13800138003', farmerCount: 189, status: '启用' },
  { code: 'SM004', name: '呼伦贝尔苏木', leader: '刘洋', phone: '13800138004', farmerCount: 420, status: '启用' },
  { code: 'SM005', name: '兴安盟苏木', leader: '陈静', phone: '13800138005', farmerCount: 175, status: '禁用' }
])

const handleSearch = () => {
  console.log('搜索:', searchForm)
}

const handleReset = () => {
  searchForm.name = ''
  searchForm.status = ''
}

const handleAdd = () => {
  console.log('新增苏木')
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
