<template>
  <div class="page-container">
    <div class="page-header">
      <h2>例行监测</h2>
    </div>

    <div class="table-container">
      <!-- 搜索筛选区 -->
      <div class="search-form">
        <el-form :inline="true" :model="searchForm">
          <el-form-item label="检验类别">
            <el-select v-model="searchForm.inspectionType" placeholder="请选择" clearable style="width: 140px">
              <el-option v-for="item in inspectionTypeOptions" :key="item" :label="item" :value="item" />
            </el-select>
          </el-form-item>
          <el-form-item label="样品名称">
            <el-select v-model="searchForm.sampleName" placeholder="请选择" clearable style="width: 140px">
              <el-option v-for="item in sampleNameOptions" :key="item" :label="item" :value="item" />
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
        <el-table-column prop="inspectionType" label="检验类别" width="100" />
        <el-table-column prop="sampleName" label="样品名称" width="100" />
        <el-table-column prop="samplingUnit" label="抽样单位" width="150" />
        <el-table-column prop="sampledUnit" label="被抽样单位" width="150" />
        <el-table-column prop="samplingCount" label="抽样数量" width="90" align="right" />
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
      :title="isEdit ? '编辑例行监测记录' : '新增例行监测记录'"
      width="600px"
      :close-on-click-modal="false"
    >
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-form-item label="检验类别" prop="inspectionType">
          <el-select v-model="formData.inspectionType" placeholder="请选择检验类别" style="width: 100%">
            <el-option v-for="item in inspectionTypeOptions" :key="item" :label="item" :value="item" />
          </el-select>
        </el-form-item>
        <el-form-item label="样品名称" prop="sampleName">
          <el-select v-model="formData.sampleName" placeholder="请选择样品名称" style="width: 100%">
            <el-option v-for="item in sampleNameOptions" :key="item" :label="item" :value="item" />
          </el-select>
        </el-form-item>
        <el-form-item label="抽样单位" prop="samplingUnit">
          <el-input v-model="formData.samplingUnit" placeholder="请输入抽样单位" />
        </el-form-item>
        <el-form-item label="被抽样单位" prop="sampledUnit">
          <el-input v-model="formData.sampledUnit" placeholder="请输入被抽样单位" />
        </el-form-item>
        <el-form-item label="抽样数量" prop="samplingCount">
          <el-input-number v-model="formData.samplingCount" :min="0" style="width: 100%" />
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
    <el-dialog v-model="detailDialogVisible" title="例行监测详情" width="600px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="检验类别">{{ currentRow.inspectionType }}</el-descriptions-item>
        <el-descriptions-item label="样品名称">{{ currentRow.sampleName }}</el-descriptions-item>
        <el-descriptions-item label="抽样单位">{{ currentRow.samplingUnit }}</el-descriptions-item>
        <el-descriptions-item label="被抽样单位">{{ currentRow.sampledUnit }}</el-descriptions-item>
        <el-descriptions-item label="抽样数量">{{ currentRow.samplingCount }}</el-descriptions-item>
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
const inspectionTypeOptions = ['监督抽检', '例行监测', '其他']
const sampleNameOptions = ['原奶', '鸡蛋', '牛肉', '羊肉', '水产品', '其他']

// 搜索表单
const searchForm = reactive({
  inspectionType: '',
  sampleName: ''
})

// 分页
const currentPage = ref(1)
const pageSize = ref(10)
const loading = ref(false)

// Mock数据
const tableData = ref([
  { id: 1, inspectionType: '例行监测', sampleName: '鸡蛋', samplingUnit: '苏尼特左旗农畜产品质量安全监测站', sampledUnit: '满都拉图镇养殖场', samplingCount: 6, conclusion: '合格' },
  { id: 2, inspectionType: '例行监测', sampleName: '原奶', samplingUnit: '苏尼特左旗农畜产品质量安全监测站', sampledUnit: '道特淖尔镇奶站', samplingCount: 4, conclusion: '合格' },
  { id: 3, inspectionType: '例行监测', sampleName: '水产品', samplingUnit: '苏尼特左旗农畜产品质量安全监测站', sampledUnit: '乌里雅斯太镇水产店', samplingCount: 2, conclusion: '不合格' }
])

// 筛选数据
const filteredTableData = computed(() => {
  return tableData.value.filter(row => {
    if (searchForm.inspectionType && row.inspectionType !== searchForm.inspectionType) return false
    if (searchForm.sampleName && row.sampleName !== searchForm.sampleName) return false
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
  id: null, inspectionType: '', sampleName: '', samplingUnit: '', sampledUnit: '', samplingCount: 0, conclusion: ''
})
const formData = reactive(getEmptyForm())

const formRules = {
  inspectionType: [{ required: true, message: '请选择检验类别', trigger: 'change' }],
  sampleName: [{ required: true, message: '请选择样品名称', trigger: 'change' }],
  samplingUnit: [{ required: true, message: '请输入抽样单位', trigger: 'blur' }],
  sampledUnit: [{ required: true, message: '请输入被抽样单位', trigger: 'blur' }],
  samplingCount: [{ required: true, message: '请输入抽样数量', trigger: 'blur' }],
  conclusion: [{ required: true, message: '请选择结论', trigger: 'change' }]
}

const handleSearch = () => { currentPage.value = 1 }
const handleReset = () => {
  searchForm.inspectionType = ''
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
