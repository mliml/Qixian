<template>
  <div class="page-container">
    <div class="page-header">
      <h2>人员管理</h2>
    </div>

    <div class="table-container">
      <div class="search-form">
        <el-form :inline="true" :model="searchForm">
          <el-form-item label="姓名">
            <el-input v-model="searchForm.name" placeholder="请输入姓名" clearable />
          </el-form-item>
          <el-form-item label="角色">
            <el-select v-model="searchForm.role" placeholder="请选择" clearable>
              <el-option label="管理员" value="admin" />
              <el-option label="防疫员" value="staff" />
              <el-option label="普通用户" value="user" />
            </el-select>
          </el-form-item>
          <el-form-item label="状态">
            <el-select v-model="searchForm.status" placeholder="请选择" clearable>
              <el-option label="正常" value="1" />
              <el-option label="停用" value="0" />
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
        <el-table-column prop="username" label="用户名" width="120" />
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="phone" label="手机号" width="140" />
        <el-table-column prop="role" label="角色" width="100" />
        <el-table-column prop="department" label="部门" />
        <el-table-column prop="status" label="状态" width="80">
          <template #default="{ row }">
            <el-tag :type="row.status === '正常' ? 'success' : 'danger'">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default>
            <el-button type="primary" link size="small">编辑</el-button>
            <el-button type="warning" link size="small">重置密码</el-button>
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
  role: '',
  status: ''
})

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(50)

const tableData = ref([
  { username: 'admin', name: '管理员', phone: '13800000001', role: '管理员', department: '系统管理', status: '正常', createTime: '2024-01-01 10:00:00' },
  { username: 'zhangwei', name: '张伟', phone: '13800000002', role: '防疫员', department: '防疫一科', status: '正常', createTime: '2024-01-15 14:30:00' },
  { username: 'lina', name: '李娜', phone: '13800000003', role: '防疫员', department: '防疫一科', status: '正常', createTime: '2024-02-01 09:00:00' },
  { username: 'wangqiang', name: '王强', phone: '13800000004', role: '防疫员', department: '防疫二科', status: '停用', createTime: '2024-02-15 16:00:00' },
  { username: 'liuyang', name: '刘洋', phone: '13800000005', role: '普通用户', department: '检疫科', status: '正常', createTime: '2024-03-01 11:00:00' }
])

const handleSearch = () => {
  console.log('搜索:', searchForm)
}

const handleReset = () => {
  searchForm.name = ''
  searchForm.role = ''
  searchForm.status = ''
}

const handleAdd = () => {
  console.log('新增用户')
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
