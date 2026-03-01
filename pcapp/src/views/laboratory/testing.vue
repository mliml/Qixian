<template>
  <div class="page-container">
    <div class="page-header">
      <h2>实验室检测</h2>
    </div>

    <div class="table-container">
      <!-- 搜索筛选区 -->
      <div class="search-form">
        <el-form :inline="true" :model="searchForm">
          <el-form-item label="年份">
            <el-select v-model="searchForm.year" placeholder="请选择" clearable style="width: 100px">
              <el-option v-for="item in yearOptions" :key="item" :label="item" :value="item" />
            </el-select>
          </el-form-item>
          <el-form-item label="检测项目">
            <el-select v-model="searchForm.testProject" placeholder="请选择" clearable>
              <el-option v-for="item in testProjectOptions" :key="item" :label="item" :value="item" />
            </el-select>
          </el-form-item>
          <el-form-item label="检测结果">
            <el-select v-model="searchForm.testResult" placeholder="请选择" clearable>
              <el-option v-for="item in testResultOptions" :key="item" :label="item" :value="item" />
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
      <el-table :data="tableData" style="width: 100%" v-loading="loading">
        <el-table-column prop="township" label="苏木" min-width="100" />
        <el-table-column prop="village" label="嘎查" min-width="120" />
        <el-table-column prop="farmerName" label="牧户名" min-width="80" />
        <el-table-column prop="phone" label="联系方式" width="120" />
        <el-table-column prop="animalType" label="畜种" width="80" align="center" />
        <el-table-column prop="testMethod" label="检测方式" width="120" />
        <el-table-column prop="testCount" label="检测数量" width="90" align="center" />
        <el-table-column prop="testProject" label="检测项目" min-width="150" show-overflow-tooltip />
        <el-table-column prop="testDate" label="检测日期" width="100" align="center" />
        <el-table-column prop="testResult" label="检测结果" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getResultTagType(row.testResult)">{{ row.testResult }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="tester" label="检测人" min-width="80" />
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
      :title="isEdit ? '编辑检测记录' : '新增检测记录'"
      width="700px"
      :close-on-click-modal="false"
    >
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="苏木" prop="township">
              <el-select v-model="formData.township" placeholder="请选择" style="width: 100%">
                <el-option-group label="镇">
                  <el-option v-for="item in townOptions" :key="item" :label="item" :value="item" />
                </el-option-group>
                <el-option-group label="苏木">
                  <el-option v-for="item in sumuOptions" :key="item" :label="item" :value="item" />
                </el-option-group>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="嘎查" prop="village">
              <el-select v-model="formData.village" placeholder="请选择嘎查村落" style="width: 100%">
                <el-option v-for="item in villageOptions" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="牧户名" prop="farmerName">
              <el-input v-model="formData.farmerName" placeholder="请输入牧户名" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="联系方式" prop="phone">
              <el-input v-model="formData.phone" placeholder="请输入联系方式" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="畜种" prop="animalType">
              <el-select v-model="formData.animalType" placeholder="请选择" style="width: 100%">
                <el-option v-for="item in animalTypeOptions" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="检测方式" prop="testMethod">
              <el-select v-model="formData.testMethod" placeholder="请选择" style="width: 100%">
                <el-option v-for="item in testMethodOptions" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="检测数量" prop="testCount">
              <el-input-number v-model="formData.testCount" :min="1" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="检测项目" prop="testProject">
              <el-select v-model="formData.testProject" placeholder="请选择" style="width: 100%">
                <el-option v-for="item in testProjectOptions" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="检测日期" prop="testDate">
              <el-date-picker
                v-model="formData.testDate"
                type="date"
                placeholder="选择日期"
                value-format="YYYY-MM-DD"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="检测结果" prop="testResult">
              <el-select v-model="formData.testResult" placeholder="请选择" style="width: 100%">
                <el-option v-for="item in testResultOptions" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="检测人" prop="tester">
              <el-input v-model="formData.tester" placeholder="请输入检测人" />
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 签字确认 -->
        <div class="form-section" style="margin-top: 20px;">
          <div class="form-section-title">签字确认</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="检测员签字" prop="staffSign">
                <SignaturePad v-model="formData.staffSign" :width="300" :height="120" placeholder="检测员签字" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="复核人签字" prop="farmerSign">
                <SignaturePad v-model="formData.farmerSign" :width="300" :height="120" placeholder="复核人签字" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
      </el-form>
      <template #footer>
        <el-button @click="formDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 详情对话框 -->
    <el-dialog v-model="detailDialogVisible" title="检测记录详情" width="600px">
      <div class="detail-content" v-if="currentRow">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="苏木">{{ currentRow.township }}</el-descriptions-item>
          <el-descriptions-item label="嘎查">{{ currentRow.village || '-' }}</el-descriptions-item>
          <el-descriptions-item label="牧户名">{{ currentRow.farmerName }}</el-descriptions-item>
          <el-descriptions-item label="联系方式">{{ currentRow.phone || '-' }}</el-descriptions-item>
          <el-descriptions-item label="畜种">{{ currentRow.animalType }}</el-descriptions-item>
          <el-descriptions-item label="检测方式">{{ currentRow.testMethod || '-' }}</el-descriptions-item>
          <el-descriptions-item label="检测数量">{{ currentRow.testCount }}</el-descriptions-item>
          <el-descriptions-item label="检测项目">{{ currentRow.testProject }}</el-descriptions-item>
          <el-descriptions-item label="检测日期">{{ currentRow.testDate }}</el-descriptions-item>
          <el-descriptions-item label="检测结果">
            <el-tag :type="getResultTagType(currentRow.testResult)">{{ currentRow.testResult }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="检测人">{{ currentRow.tester }}</el-descriptions-item>
        </el-descriptions>

        <!-- 签字确认 -->
        <div class="detail-section" style="margin-top: 20px;">
          <div class="detail-section-title">签字确认</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <div class="sign-label">检测员签字：</div>
              <div class="sign-image">
                <img v-if="currentRow.staffSign" :src="currentRow.staffSign" alt="检测员签字" />
                <span v-else class="no-sign">未签字</span>
              </div>
            </el-col>
            <el-col :span="12">
              <div class="sign-label">复核人签字：</div>
              <div class="sign-image">
                <img v-if="currentRow.farmerSign" :src="currentRow.farmerSign" alt="复核人签字" />
                <span v-else class="no-sign">未签字</span>
              </div>
            </el-col>
          </el-row>
        </div>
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
import SignaturePad from '@/components/SignaturePad.vue'

// 数据字典
const testProjectOptions = [
  '布病集中检测',
  '布病双向流调检测',
  '布病常规检测',
  '口蹄疫血清学检测',
  '口蹄疫病原学检测',
  '小反刍血清学检测',
  '小反刍病原学检测',
  '马属动物检测',
  '奶牛两病检测',
  '新城疫血清学检测',
  '新城疫病原学检测',
  '禽流感血清学检测',
  '禽流感病原学检测',
  '结核病血清学检测',
  '其他'
]

const testResultOptions = ['阴性', '阳性', '可疑', '其他']

const testMethodOptions = ['血清学检测', '病原学检测', '分子生物学检测', '其他']

const animalTypeOptions = ['牛', '羊', '猪', '骆驼', '马', '禽类']

// 苏木乡镇选项
const townOptions = [
  '乌里雅斯太镇',
  '道特淖尔镇',
  '嘎达布其镇',
  '额吉淖尔镇',
  '满都胡宝拉格镇'
]

const sumuOptions = [
  '萨麦苏木',
  '呼热图淖尔苏木',
  '嘎海乐苏木',
  '阿拉坦合力苏木'
]

// 嘎查村落选项
const villageOptions = [
  '恩格尔社区',
  '达日罕社区',
  '宝拉格社区',
  '舒盖图社区',
  '巴彦哈日阿图嘎查',
  '萨如拉塔拉嘎查',
  '巴彦温都尔嘎查',
  '奈日木德勒嘎查',
  '乌兰格日勒嘎查',
  '巴彦淖尔嘎查',
  '巴彦杭盖嘎查',
  '达日罕嘎查'
]

// 年份选项
const currentYear = new Date().getFullYear()
const yearOptions = Array.from({ length: 10 }, (_, i) => currentYear - i)

// 获取检测结果标签类型
const getResultTagType = (result) => {
  if (result === '阴性') return 'success'
  if (result === '阳性') return 'danger'
  if (result === '可疑') return 'warning'
  return 'info'
}

// 搜索表单
const searchForm = reactive({
  year: '',
  testProject: '',
  testResult: ''
})

// 分页
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(100)
const loading = ref(false)

// 表格数据
const tableData = ref([
  {
    id: 1,
    township: '乌里雅斯太镇',
    village: '巴彦哈日阿图嘎查',
    farmerName: '巴特尔',
    phone: '13800138001',
    animalType: '牛',
    testMethod: '血清学检测',
    testCount: 50,
    testProject: '口蹄疫血清学检测',
    testDate: '2025-03-20',
    tester: '张伟',
    testResult: '阴性'
  },
  {
    id: 2,
    township: '萨麦苏木',
    village: '萨如拉塔拉嘎查',
    farmerName: '阿古达木',
    phone: '13900139002',
    animalType: '羊',
    testMethod: '血清学检测',
    testCount: 100,
    testProject: '布病集中检测',
    testDate: '2025-03-18',
    tester: '李娜',
    testResult: '阳性'
  },
  {
    id: 3,
    township: '道特淖尔镇',
    village: '巴彦温都尔嘎查',
    farmerName: '乌力吉',
    phone: '13700137003',
    animalType: '羊',
    testMethod: '分子生物学检测',
    testCount: 80,
    testProject: '小反刍血清学检测',
    testDate: '2025-03-15',
    tester: '王强',
    testResult: '阴性'
  }
])

// 表单相关
const formDialogVisible = ref(false)
const formRef = ref(null)
const isEdit = ref(false)
const formData = reactive({
  id: null,
  township: '',
  village: '',
  farmerName: '',
  phone: '',
  animalType: '',
  testMethod: '',
  testCount: null,
  testProject: '',
  testDate: '',
  tester: '',
  testResult: '',
  staffSign: '',
  farmerSign: ''
})

const formRules = {
  township: [{ required: true, message: '请选择苏木', trigger: 'change' }],
  village: [{ required: true, message: '请选择嘎查', trigger: 'change' }],
  farmerName: [{ required: true, message: '请输入牧户名', trigger: 'blur' }],
  animalType: [{ required: true, message: '请选择畜种', trigger: 'change' }],
  testMethod: [{ required: true, message: '请选择检测方式', trigger: 'change' }],
  testCount: [{ required: true, message: '请输入检测数量', trigger: 'blur' }],
  testProject: [{ required: true, message: '请选择检测项目', trigger: 'change' }],
  testDate: [{ required: true, message: '请选择检测日期', trigger: 'change' }],
  tester: [{ required: true, message: '请输入检测人', trigger: 'blur' }],
  testResult: [{ required: true, message: '请选择检测结果', trigger: 'change' }],
  staffSign: [{ required: true, message: '请签名', trigger: 'change' }],
  farmerSign: [{ required: true, message: '请签名', trigger: 'change' }]
}

// 详情相关
const detailDialogVisible = ref(false)
const currentRow = ref(null)

// 搜索
const handleSearch = () => {
  currentPage.value = 1
  console.log('搜索:', searchForm)
}

// 重置搜索
const handleReset = () => {
  searchForm.year = ''
  searchForm.testProject = ''
  searchForm.testResult = ''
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
  Object.assign(formData, row)
  formDialogVisible.value = true
}

// 查看详情
const handleView = (row) => {
  currentRow.value = row
  detailDialogVisible.value = true
}

// 删除
const handleDelete = (row) => {
  ElMessageBox.confirm('确定要删除该记录吗？', '提示', {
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
  formData.township = ''
  formData.village = ''
  formData.farmerName = ''
  formData.phone = ''
  formData.animalType = ''
  formData.testMethod = ''
  formData.testCount = null
  formData.testProject = ''
  formData.testDate = ''
  formData.tester = ''
  formData.testResult = ''
  formData.staffSign = ''
  formData.farmerSign = ''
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

.form-section {
  .form-section-title {
    font-size: 14px;
    font-weight: 600;
    color: #303133;
    padding-bottom: 10px;
    margin-bottom: 15px;
    border-bottom: 1px solid #ebeef5;
  }
}

.detail-content {
  :deep(.el-descriptions) {
    .el-descriptions__label {
      width: 100px;
    }
  }

  .detail-section {
    .detail-section-title {
      font-size: 14px;
      font-weight: 600;
      color: #303133;
      padding-bottom: 10px;
      margin-bottom: 15px;
      border-bottom: 1px solid #ebeef5;
    }
  }

  .sign-label {
    font-size: 14px;
    color: #606266;
    margin-bottom: 8px;
  }

  .sign-image {
    border: 1px solid #ebeef5;
    border-radius: 4px;
    padding: 10px;
    min-height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #fafafa;

    img {
      max-width: 100%;
      max-height: 100px;
    }

    .no-sign {
      color: #c0c4cc;
      font-size: 14px;
    }
  }
}
</style>
