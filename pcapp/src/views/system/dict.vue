<template>
  <div class="page-container">
    <div class="page-header">
      <h2>字典管理</h2>
    </div>

    <div class="table-container">
      <div class="search-form">
        <el-form :inline="true" :model="searchForm">
          <el-form-item label="字典名称">
            <el-input v-model="searchForm.name" placeholder="请输入字典名称" clearable />
          </el-form-item>
          <el-form-item label="字典类型">
            <el-input v-model="searchForm.type" placeholder="请输入字典类型" clearable />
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
        <el-table-column prop="name" label="字典名称" />
        <el-table-column prop="type" label="字典类型" />
        <el-table-column prop="remark" label="备注" />
        <el-table-column prop="status" label="状态" width="80">
          <template #default="{ row }">
            <el-tag :type="row.status === '正常' ? 'success' : 'danger'">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default>
            <el-button type="primary" link size="small">字典数据</el-button>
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
const total = ref(30)

const tableData = ref([
  { name: '畜种类型', type: 'animal_type', remark: '牛、羊、猪等畜种分类', status: '正常' },
  { name: '免疫类型', type: 'immunity_type', remark: '强制免疫、补充免疫等', status: '正常' },
  { name: '任务状态', type: 'task_status', remark: '待执行、进行中、已完成等', status: '正常' },
  { name: '消毒方式', type: 'disinfect_method', remark: '喷洒、熏蒸等消毒方式', status: '正常' },
  { name: '检测项目', type: 'test_item', remark: '口蹄疫、布病等检测项目', status: '正常' }
])

const handleSearch = () => {
  console.log('搜索:', searchForm)
}

const handleReset = () => {
  searchForm.name = ''
  searchForm.type = ''
}

const handleAdd = () => {
  console.log('新增字典')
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
