<template>
  <div class="page-container">
    <div class="page-header">
      <h2>第三方管理</h2>
    </div>

    <div class="table-container">
      <div class="search-form">
        <el-form :inline="true" :model="searchForm">
          <el-form-item label="机构名称">
            <el-input v-model="searchForm.name" placeholder="请输入机构名称" clearable />
          </el-form-item>
          <el-form-item label="服务类型">
            <el-select v-model="searchForm.type" placeholder="请选择" clearable>
              <el-option label="消毒服务" value="disinfect" />
              <el-option label="检测服务" value="test" />
              <el-option label="处理服务" value="process" />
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
        <el-table-column prop="name" label="机构名称" />
        <el-table-column prop="type" label="服务类型" width="100" />
        <el-table-column prop="contact" label="联系人" width="100" />
        <el-table-column prop="phone" label="联系电话" width="140" />
        <el-table-column prop="address" label="地址" />
        <el-table-column prop="status" label="状态" width="80">
          <template #default="{ row }">
            <el-tag :type="row.status === '合作中' ? 'success' : 'info'">{{ row.status }}</el-tag>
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
  type: ''
})

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(20)

const tableData = ref([
  { name: 'XX消毒服务公司', type: '消毒服务', contact: '张经理', phone: '13900139001', address: 'XX市XX区XX路1号', status: '合作中' },
  { name: 'XX检测中心', type: '检测服务', contact: '李主任', phone: '13900139002', address: 'XX市XX区XX路2号', status: '合作中' },
  { name: 'XX无害化处理厂', type: '处理服务', contact: '王厂长', phone: '13900139003', address: 'XX市XX区XX路3号', status: '合作中' },
  { name: 'XX环保科技公司', type: '处理服务', contact: '刘总', phone: '13900139004', address: 'XX市XX区XX路4号', status: '暂停' }
])

const handleSearch = () => {
  console.log('搜索:', searchForm)
}

const handleReset = () => {
  searchForm.name = ''
  searchForm.type = ''
}

const handleAdd = () => {
  console.log('新增第三方机构')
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
