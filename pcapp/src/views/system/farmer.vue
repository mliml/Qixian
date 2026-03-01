<template>
  <div class="page-container">
    <div class="page-header">
      <h2>养殖户管理</h2>
    </div>

    <div class="table-container">
      <div class="search-form">
        <el-form :inline="true" :model="searchForm">
          <el-form-item label="养殖户姓名">
            <el-input v-model="searchForm.name" placeholder="请输入姓名" clearable />
          </el-form-item>
          <el-form-item label="所属苏木">
            <el-select v-model="searchForm.sumu" placeholder="请选择" clearable>
              <el-option label="巴彦淖尔苏木" value="SM001" />
              <el-option label="乌兰察布苏木" value="SM002" />
              <el-option label="锡林郭勒苏木" value="SM003" />
            </el-select>
          </el-form-item>
          <el-form-item label="养殖类型">
            <el-select v-model="searchForm.animalType" placeholder="请选择" clearable>
              <el-option label="牛" value="cattle" />
              <el-option label="羊" value="sheep" />
              <el-option label="猪" value="pig" />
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
        <el-button type="success" @click="handleExport">
          <el-icon><Download /></el-icon>导出
        </el-button>
      </div>

      <el-table :data="tableData" style="width: 100%">
        <el-table-column prop="code" label="养殖户编码" width="120" />
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="phone" label="联系电话" width="140" />
        <el-table-column prop="sumu" label="所属苏木" width="120" />
        <el-table-column prop="animalType" label="养殖类型" width="100" />
        <el-table-column prop="animalCount" label="存栏数" width="80" />
        <el-table-column prop="address" label="养殖地址" />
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
  name: '',
  sumu: '',
  animalType: ''
})

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(200)

const tableData = ref([
  { code: 'YZH001', name: '巴特尔', phone: '13800001001', sumu: '巴彦淖尔苏木', animalType: '牛', animalCount: 120, address: '巴彦淖尔苏木东营村' },
  { code: 'YZH002', name: '阿古达木', phone: '13800001002', sumu: '巴彦淖尔苏木', animalType: '羊', animalCount: 350, address: '巴彦淖尔苏木西营村' },
  { code: 'YZH003', name: '乌力吉', phone: '13800001003', sumu: '乌兰察布苏木', animalType: '牛', animalCount: 85, address: '乌兰察布苏木北营村' },
  { code: 'YZH004', name: '其木格', phone: '13800001004', sumu: '锡林郭勒苏木', animalType: '羊', animalCount: 520, address: '锡林郭勒苏木南营村' },
  { code: 'YZH005', name: '苏和', phone: '13800001005', sumu: '呼伦贝尔苏木', animalType: '猪', animalCount: 200, address: '呼伦贝尔苏木中心村' }
])

const handleSearch = () => {
  console.log('搜索:', searchForm)
}

const handleReset = () => {
  searchForm.name = ''
  searchForm.sumu = ''
  searchForm.animalType = ''
}

const handleAdd = () => {
  console.log('新增养殖户')
}

const handleExport = () => {
  console.log('导出数据')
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
