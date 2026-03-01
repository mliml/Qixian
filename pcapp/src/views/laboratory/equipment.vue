<template>
  <div class="page-container">
    <div class="page-header">
      <h2>仪器设备管理</h2>
    </div>

    <div class="table-container">
      <!-- 搜索筛选区 -->
      <div class="search-form">
        <el-form :inline="true" :model="searchForm">
          <el-form-item label="设备名称">
            <el-input v-model="searchForm.name" placeholder="请输入设备名称" clearable />
          </el-form-item>
          <el-form-item label="存放地点">
            <el-select v-model="searchForm.location" placeholder="请选择" clearable>
              <el-option v-for="item in locationOptions" :key="item" :label="item" :value="item" />
            </el-select>
          </el-form-item>
          <el-form-item label="检定方式">
            <el-select v-model="searchForm.calibrationType" placeholder="请选择" clearable>
              <el-option v-for="item in calibrationTypeOptions" :key="item" :label="item" :value="item" />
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
          <el-icon><Plus /></el-icon>新增设备
        </el-button>
        <el-button type="success" @click="handleExport">
          <el-icon><Download /></el-icon>导出
        </el-button>
      </div>

      <!-- 数据表格 -->
      <el-table :data="tableData" style="width: 100%" v-loading="loading">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="name" label="名称" min-width="140" />
        <el-table-column prop="manageNo" label="管理编号" width="120" />
        <el-table-column prop="model" label="规格型号" min-width="140" show-overflow-tooltip />
        <el-table-column prop="quantity" label="数量" width="60" align="center" />
        <el-table-column prop="manufacturer" label="生产厂家" min-width="120" show-overflow-tooltip />
        <el-table-column prop="purchaseDate" label="购入日期" width="110" align="center" />
        <el-table-column prop="calibrationType" label="检定方式" width="80" align="center" />
        <el-table-column prop="location" label="存放地点" min-width="120" show-overflow-tooltip />
        <el-table-column prop="manager" label="管理员" width="80" />
        <el-table-column prop="status" label="使用状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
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
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>

    <!-- 新增/编辑对话框 -->
    <el-dialog
      v-model="formDialogVisible"
      :title="isEdit ? '编辑设备信息' : '新增设备信息'"
      width="800px"
      :close-on-click-modal="false"
    >
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="名称" prop="name">
              <el-input v-model="formData.name" placeholder="请输入设备名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="管理编号" prop="manageNo">
              <el-input v-model="formData.manageNo" placeholder="请输入管理编号" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="规格型号" prop="model">
              <el-input v-model="formData.model" placeholder="请输入规格型号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="数量" prop="quantity">
              <el-input-number v-model="formData.quantity" :min="1" style="width: 100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="生产厂家" prop="manufacturer">
              <el-input v-model="formData.manufacturer" placeholder="请输入生产厂家" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="购入日期" prop="purchaseDate">
              <el-date-picker v-model="formData.purchaseDate" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="检定方式" prop="calibrationType">
              <el-select v-model="formData.calibrationType" placeholder="请选择" style="width: 100%">
                <el-option v-for="item in calibrationTypeOptions" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="存放地点" prop="location">
              <el-select v-model="formData.location" placeholder="请选择" style="width: 100%">
                <el-option v-for="item in locationOptions" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="管理员" prop="manager">
              <el-input v-model="formData.manager" placeholder="请输入管理员" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="使用状态" prop="status">
              <el-select v-model="formData.status" placeholder="请选择" style="width: 100%">
                <el-option v-for="item in statusOptions" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="校准日期" prop="calibrationDate">
              <el-date-picker v-model="formData.calibrationDate" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="验证周期" prop="verifyPeriod">
              <el-select v-model="formData.verifyPeriod" placeholder="请选择" style="width: 100%">
                <el-option label="半年" value="半年" />
                <el-option label="一年" value="一年" />
                <el-option label="两年" value="两年" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="使用期限" prop="serviceLife">
              <el-input v-model="formData.serviceLife" placeholder="请输入使用期限" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input v-model="formData.remark" type="textarea" :rows="2" placeholder="请输入备注" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button @click="formDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 详情对话框 -->
    <el-dialog v-model="detailDialogVisible" title="设备详情" width="700px">
      <div class="detail-content" v-if="currentRow">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="名称">{{ currentRow.name }}</el-descriptions-item>
          <el-descriptions-item label="管理编号">{{ currentRow.manageNo || '-' }}</el-descriptions-item>
          <el-descriptions-item label="规格型号">{{ currentRow.model || '-' }}</el-descriptions-item>
          <el-descriptions-item label="数量">{{ currentRow.quantity }}</el-descriptions-item>
          <el-descriptions-item label="生产厂家">{{ currentRow.manufacturer || '-' }}</el-descriptions-item>
          <el-descriptions-item label="购入日期">{{ currentRow.purchaseDate || '-' }}</el-descriptions-item>
          <el-descriptions-item label="检定方式">{{ currentRow.calibrationType || '-' }}</el-descriptions-item>
          <el-descriptions-item label="存放地点">{{ currentRow.location || '-' }}</el-descriptions-item>
          <el-descriptions-item label="管理员">{{ currentRow.manager || '-' }}</el-descriptions-item>
          <el-descriptions-item label="使用状态">
            <el-tag :type="getStatusType(currentRow.status)">{{ currentRow.status }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="校准日期">{{ currentRow.calibrationDate || '-' }}</el-descriptions-item>
          <el-descriptions-item label="验证周期">{{ currentRow.verifyPeriod || '-' }}</el-descriptions-item>
          <el-descriptions-item label="使用期限">{{ currentRow.serviceLife || '-' }}</el-descriptions-item>
          <el-descriptions-item label="备注">{{ currentRow.remark || '-' }}</el-descriptions-item>
        </el-descriptions>
      </div>
      <template #footer>
        <el-button @click="detailDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 数据字典
const calibrationTypeOptions = ['校准', '自检']
const statusOptions = ['在用', '停用', '报废']
const locationOptions = [
  '血清学实验室',
  '病原学实验室',
  'PCR室',
  '血清学前处理室',
  '洗消间',
  '试剂耗材室',
  '解剖室',
  '样品接收室'
]

// 搜索表单
const searchForm = reactive({
  name: '',
  location: '',
  calibrationType: ''
})

// 分页
const currentPage = ref(1)
const pageSize = ref(20)
const total = ref(55)
const loading = ref(false)

// 表格数据
const tableData = ref([
  {
    id: 1,
    name: '酶标仪',
    manageNo: 'DSYK-A01',
    model: 'Multiskan SkyHigh',
    quantity: 1,
    manufacturer: '赛默飞世尔',
    purchaseDate: '2023-12-18',
    calibrationType: '校准',
    location: '血清学实验室',
    manager: '唐龙',
    status: '在用',
    calibrationDate: '',
    verifyPeriod: '一年',
    serviceLife: '一年',
    remark: ''
  },
  {
    id: 2,
    name: '台式低速离心机',
    manageNo: 'DSYK-A02',
    model: 'TDZ5-WS',
    quantity: 1,
    manufacturer: '湖南赫西',
    purchaseDate: '2023-12-18',
    calibrationType: '校准',
    location: '血清学实验室',
    manager: '唐龙',
    status: '在用',
    calibrationDate: '',
    verifyPeriod: '一年',
    serviceLife: '一年',
    remark: ''
  },
  {
    id: 3,
    name: '生物安全柜（高效过滤器）',
    manageNo: 'DSYK-A06',
    model: 'BSC-1500IIA2-X',
    quantity: 1,
    manufacturer: '济南鑫贝西',
    purchaseDate: '2024-06-07',
    calibrationType: '校准',
    location: '病原学实验室',
    manager: '唐龙',
    status: '在用',
    calibrationDate: '',
    verifyPeriod: '一年',
    serviceLife: '一年',
    remark: ''
  },
  {
    id: 4,
    name: '荧光定量PCR仪',
    manageNo: 'DSYK-A12',
    model: 'Q2000C',
    quantity: 1,
    manufacturer: '杭州朗基',
    purchaseDate: '2024-04-14',
    calibrationType: '校准',
    location: 'PCR室',
    manager: '唐龙',
    status: '在用',
    calibrationDate: '',
    verifyPeriod: '一年',
    serviceLife: '一年',
    remark: ''
  },
  {
    id: 5,
    name: '全自动核酸提取仪',
    manageNo: 'DSYK-A13',
    model: 'GeneRotex96',
    quantity: 1,
    manufacturer: '西安天隆',
    purchaseDate: '2023-12-18',
    calibrationType: '校准',
    location: 'PCR室',
    manager: '唐龙',
    status: '在用',
    calibrationDate: '',
    verifyPeriod: '一年',
    serviceLife: '一年',
    remark: ''
  },
  {
    id: 6,
    name: '立式压力蒸汽灭菌器',
    manageNo: 'DSYK-A10-1',
    model: 'BKQ-B50II',
    quantity: 1,
    manufacturer: '山东博科',
    purchaseDate: '2024-06-07',
    calibrationType: '校准',
    location: '血清学前处理室',
    manager: '唐龙',
    status: '在用',
    calibrationDate: '',
    verifyPeriod: '一年',
    serviceLife: '一年',
    remark: ''
  },
  {
    id: 7,
    name: '高速冷冻离心机',
    manageNo: 'DSYK-A16',
    model: 'DH18R',
    quantity: 1,
    manufacturer: '湖南多恒',
    purchaseDate: '2024-06-07',
    calibrationType: '校准',
    location: '血清学实验室',
    manager: '唐龙',
    status: '在用',
    calibrationDate: '',
    verifyPeriod: '一年',
    serviceLife: '一年',
    remark: ''
  },
  {
    id: 8,
    name: 'UTP系列（超）纯水机',
    manageNo: 'DSYK-A11',
    model: 'UTP-II-20L',
    quantity: 1,
    manufacturer: '四川优普',
    purchaseDate: '2025-03-26',
    calibrationType: '校准',
    location: '洗消间',
    manager: '唐龙',
    status: '在用',
    calibrationDate: '',
    verifyPeriod: '一年',
    serviceLife: '一年',
    remark: ''
  },
  {
    id: 9,
    name: '紫外消毒车',
    manageNo: 'DSYK-A15',
    model: 'MF-II-ZW30S19W',
    quantity: 1,
    manufacturer: '迈福（山东）科学仪器',
    purchaseDate: '2024-06-07',
    calibrationType: '自检',
    location: '血清学实验室',
    manager: '唐龙',
    status: '在用',
    calibrationDate: '',
    verifyPeriod: '一年',
    serviceLife: '一年',
    remark: ''
  },
  {
    id: 10,
    name: '电子天平',
    manageNo: 'DSYK-A04',
    model: 'BCE2201-1CCN',
    quantity: 1,
    manufacturer: '赛多利斯',
    purchaseDate: '2024-04-14',
    calibrationType: '校准',
    location: '血清学实验室',
    manager: '唐龙',
    status: '在用',
    calibrationDate: '',
    verifyPeriod: '一年',
    serviceLife: '一年',
    remark: ''
  }
])

// 表单相关
const formDialogVisible = ref(false)
const formRef = ref(null)
const isEdit = ref(false)
const formData = reactive({
  id: null,
  name: '',
  manageNo: '',
  model: '',
  quantity: 1,
  manufacturer: '',
  purchaseDate: '',
  calibrationType: '',
  location: '',
  manager: '',
  status: '在用',
  calibrationDate: '',
  verifyPeriod: '一年',
  serviceLife: '',
  remark: ''
})

const formRules = {
  name: [{ required: true, message: '请输入设备名称', trigger: 'blur' }],
  manageNo: [{ required: true, message: '请输入管理编号', trigger: 'blur' }],
  quantity: [{ required: true, message: '请输入数量', trigger: 'blur' }],
  calibrationType: [{ required: true, message: '请选择检定方式', trigger: 'change' }],
  location: [{ required: true, message: '请选择存放地点', trigger: 'change' }],
  manager: [{ required: true, message: '请输入管理员', trigger: 'blur' }],
  status: [{ required: true, message: '请选择使用状态', trigger: 'change' }]
}

// 详情相关
const detailDialogVisible = ref(false)
const currentRow = ref(null)

// 状态标签类型
const getStatusType = (status) => {
  if (status === '在用') return 'success'
  if (status === '停用') return 'warning'
  if (status === '报废') return 'danger'
  return 'info'
}

// 搜索
const handleSearch = () => {
  currentPage.value = 1
  console.log('搜索:', searchForm)
}

// 重置搜索
const handleReset = () => {
  searchForm.name = ''
  searchForm.location = ''
  searchForm.calibrationType = ''
  handleSearch()
}

// 分页
const handleSizeChange = (val) => {
  pageSize.value = val
  handleSearch()
}

const handleCurrentChange = (val) => {
  currentPage.value = val
}

// 新增
const handleAdd = () => {
  isEdit.value = false
  resetForm()
  formDialogVisible.value = true
}

// 编辑
const handleEdit = (row) => {
  isEdit.value = true
  Object.assign(formData, { ...row })
  formDialogVisible.value = true
}

// 查看详情
const handleView = (row) => {
  currentRow.value = row
  detailDialogVisible.value = true
}

// 删除
const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该设备吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    const index = tableData.value.findIndex(item => item.id === row.id)
    if (index > -1) {
      tableData.value.splice(index, 1)
    }
    ElMessage.success('删除成功')
  }).catch(() => {})
}

// 提交表单
const handleSubmit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      if (isEdit.value) {
        const index = tableData.value.findIndex(item => item.id === formData.id)
        if (index > -1) {
          tableData.value[index] = { ...formData }
        }
        ElMessage.success('更新成功')
      } else {
        const newItem = {
          ...formData,
          id: Date.now()
        }
        tableData.value.unshift(newItem)
        ElMessage.success('新增成功')
      }
      formDialogVisible.value = false
    }
  })
}

// 重置表单
const resetForm = () => {
  formData.id = null
  formData.name = ''
  formData.manageNo = ''
  formData.model = ''
  formData.quantity = 1
  formData.manufacturer = ''
  formData.purchaseDate = ''
  formData.calibrationType = ''
  formData.location = ''
  formData.manager = ''
  formData.status = '在用'
  formData.calibrationDate = ''
  formData.verifyPeriod = '一年'
  formData.serviceLife = ''
  formData.remark = ''
}

// 导出
const handleExport = () => {
  ElMessage.info('导出功能开发中')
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

.detail-content {
  padding: 10px 0;
}
</style>
