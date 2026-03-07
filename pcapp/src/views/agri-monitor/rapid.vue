<template>
  <div class="page-container">
    <div class="page-header">
      <h2>快速检测</h2>
    </div>

    <div class="table-container">
      <!-- 搜索筛选区 -->
      <div class="search-form">
        <el-form :inline="true" :model="searchForm">
          <el-form-item label="检测时间">
            <el-date-picker
              v-model="searchForm.dateRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="YYYY-MM-DD"
            />
          </el-form-item>
          <el-form-item label="样品名称">
            <el-input v-model="searchForm.sampleName" placeholder="请输入样品名称" clearable style="width: 180px" />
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

      <!-- 操作按钮 -->
      <div class="table-toolbar">
        <el-button type="primary" @click="handleAdd">
          <el-icon><Plus /></el-icon>新增
        </el-button>
        <el-button type="success" @click="handleExport">
          <el-icon><Download /></el-icon>导出
        </el-button>
      </div>

      <!-- 数据表格 -->
      <el-table :data="pagedTableData" style="width: 100%" v-loading="loading">
        <el-table-column prop="sampleName" label="样品名称" width="120" />
        <el-table-column prop="testUnit" label="检测单位" width="150" />
        <el-table-column prop="testedUnit" label="被检单位" width="150" />
        <el-table-column prop="testDate" label="检测时间" width="120" align="center" />
        <el-table-column prop="testItem" label="检测项目" width="120" />
        <el-table-column prop="testMethod" label="检测方法" width="100" />
        <el-table-column prop="conclusion" label="结论" width="80" align="center">
          <template #default="{ row }">
            <el-tag :type="row.conclusion === '合格' ? 'success' : 'danger'" size="small">
              {{ row.conclusion }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right" align="center">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
            <el-button type="primary" link size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="filteredTableData.length"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>

    <!-- 新增/编辑对话框 -->
    <el-dialog
      v-model="formDialogVisible"
      :title="isEdit ? '编辑快速检测记录' : '新增快速检测记录'"
      width="600px"
      :close-on-click-modal="false"
    >
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-form-item label="样品名称" prop="sampleName">
          <el-input v-model="formData.sampleName" placeholder="请输入样品名称" />
        </el-form-item>
        <el-form-item label="检测单位" prop="testUnit">
          <el-input v-model="formData.testUnit" placeholder="请输入检测单位" />
        </el-form-item>
        <el-form-item label="被检单位" prop="testedUnit">
          <el-input v-model="formData.testedUnit" placeholder="请输入被检单位" />
        </el-form-item>
        <el-form-item label="检测时间" prop="testDate">
          <el-date-picker v-model="formData.testDate" type="date" placeholder="请选择检测时间" value-format="YYYY-MM-DD" style="width: 100%" />
        </el-form-item>
        <el-form-item label="检测项目" prop="testItem">
          <el-select v-model="formData.testItem" placeholder="请选择检测项目" style="width: 100%">
            <el-option v-for="item in testItemOptions" :key="item" :label="item" :value="item" />
          </el-select>
        </el-form-item>
        <el-form-item label="检测方法" prop="testMethod">
          <el-select v-model="formData.testMethod" placeholder="请选择检测方法" style="width: 100%">
            <el-option v-for="item in testMethodOptions" :key="item" :label="item" :value="item" />
          </el-select>
        </el-form-item>
        <el-form-item label="结论" prop="conclusion">
          <el-select v-model="formData.conclusion" placeholder="请选择结论" style="width: 100%">
            <el-option label="合格" value="合格" />
            <el-option label="不合格" value="不合格" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 详情对话框 -->
    <el-dialog v-model="detailDialogVisible" title="快速检测详情" width="600px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="样品名称">{{ currentRow.sampleName }}</el-descriptions-item>
        <el-descriptions-item label="检测单位">{{ currentRow.testUnit }}</el-descriptions-item>
        <el-descriptions-item label="被检单位">{{ currentRow.testedUnit }}</el-descriptions-item>
        <el-descriptions-item label="检测时间">{{ currentRow.testDate }}</el-descriptions-item>
        <el-descriptions-item label="检测项目">{{ currentRow.testItem }}</el-descriptions-item>
        <el-descriptions-item label="检测方法">{{ currentRow.testMethod }}</el-descriptions-item>
        <el-descriptions-item label="结论">
          <el-tag :type="currentRow.conclusion === '合格' ? 'success' : 'danger'" size="small">
            {{ currentRow.conclusion }}
          </el-tag>
        </el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, Refresh, Plus, Download } from '@element-plus/icons-vue'

// 下拉选项
const testItemOptions = ['氟苯尼考', '恩诺沙星', '环丙沙星', '磺胺类', '喹诺酮类', '氯霉素', '孔雀石绿', '硝基呋喃类代谢物', '地西泮', '其他']
const testMethodOptions = ['胶体金法', '分光法']

// 搜索表单
const searchForm = reactive({
  dateRange: '',
  sampleName: ''
})

// 分页
const currentPage = ref(1)
const pageSize = ref(10)
const loading = ref(false)

// Mock数据
const tableData = ref([
  { id: 1, sampleName: '牛肉', testUnit: '苏尼特左旗农畜产品质量安全监测站', testedUnit: '满都拉图镇农贸市场', testDate: '2026-01-15', testItem: '氟苯尼考', testMethod: '胶体金法', conclusion: '合格' },
  { id: 2, sampleName: '羊肉', testUnit: '苏尼特左旗农畜产品质量安全监测站', testedUnit: '乌里雅斯太镇超市', testDate: '2026-02-10', testItem: '恩诺沙星', testMethod: '分光法', conclusion: '合格' },
  { id: 3, sampleName: '鸡蛋', testUnit: '苏尼特左旗农畜产品质量安全监测站', testedUnit: '萨麦苏木便民店', testDate: '2026-03-01', testItem: '氯霉素', testMethod: '胶体金法', conclusion: '不合格' }
])

// 筛选数据
const filteredTableData = computed(() => {
  return tableData.value.filter(row => {
    if (searchForm.sampleName && !row.sampleName.includes(searchForm.sampleName)) return false
    if (searchForm.dateRange && searchForm.dateRange.length === 2) {
      if (row.testDate < searchForm.dateRange[0] || row.testDate > searchForm.dateRange[1]) return false
    }
    return true
  })
})

const pagedTableData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredTableData.value.slice(start, start + pageSize.value)
})

// 表单相关
const formDialogVisible = ref(false)
const detailDialogVisible = ref(false)
const isEdit = ref(false)
const formRef = ref(null)
const currentRow = ref({})

const getEmptyForm = () => ({
  id: null, sampleName: '', testUnit: '', testedUnit: '', testDate: '', testItem: '', testMethod: '', conclusion: ''
})
const formData = reactive(getEmptyForm())

const formRules = {
  sampleName: [{ required: true, message: '请输入样品名称', trigger: 'blur' }],
  testUnit: [{ required: true, message: '请输入检测单位', trigger: 'blur' }],
  testedUnit: [{ required: true, message: '请输入被检单位', trigger: 'blur' }],
  testDate: [{ required: true, message: '请选择检测时间', trigger: 'change' }],
  testItem: [{ required: true, message: '请选择检测项目', trigger: 'change' }],
  testMethod: [{ required: true, message: '请选择检测方法', trigger: 'change' }],
  conclusion: [{ required: true, message: '请选择结论', trigger: 'change' }]
}

const handleSearch = () => { currentPage.value = 1 }
const handleReset = () => {
  searchForm.dateRange = ''
  searchForm.sampleName = ''
  currentPage.value = 1
}
const handleSizeChange = (val) => { pageSize.value = val; currentPage.value = 1 }
const handleCurrentChange = (val) => { currentPage.value = val }

const handleAdd = () => {
  isEdit.value = false
  Object.assign(formData, getEmptyForm())
  formDialogVisible.value = true
}

const handleEdit = (row) => {
  isEdit.value = true
  Object.assign(formData, { ...row })
  formDialogVisible.value = true
}

const handleView = (row) => {
  currentRow.value = { ...row }
  detailDialogVisible.value = true
}

const handleDelete = (row) => {
  ElMessageBox.confirm('确认删除该记录？', '提示', { type: 'warning' }).then(() => {
    const idx = tableData.value.findIndex(item => item.id === row.id)
    if (idx !== -1) tableData.value.splice(idx, 1)
    ElMessage.success('删除成功')
  }).catch(() => {})
}

const handleSubmit = () => {
  formRef.value.validate((valid) => {
    if (!valid) return
    if (isEdit.value) {
      const idx = tableData.value.findIndex(item => item.id === formData.id)
      if (idx !== -1) tableData.value.splice(idx, 1, { ...formData })
      ElMessage.success('编辑成功')
    } else {
      const newId = tableData.value.length ? Math.max(...tableData.value.map(d => d.id)) + 1 : 1
      tableData.value.push({ ...formData, id: newId })
      ElMessage.success('新增成功')
    }
    formDialogVisible.value = false
  })
}

const handleExport = () => { ElMessage.success('导出成功') }
</script>
