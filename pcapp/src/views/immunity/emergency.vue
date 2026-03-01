<template>
  <div class="page-container">
    <div class="page-header">
      <h2>紧急免疫</h2>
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
          <el-form-item label="苏木乡镇">
            <el-select v-model="searchForm.township" placeholder="请选择" clearable>
              <el-option-group label="镇">
                <el-option v-for="item in townOptions" :key="item" :label="item" :value="item" />
              </el-option-group>
              <el-option-group label="苏木">
                <el-option v-for="item in sumuOptions" :key="item" :label="item" :value="item" />
              </el-option-group>
            </el-select>
          </el-form-item>
          <el-form-item label="畜种">
            <el-select v-model="searchForm.animalType" placeholder="请选择" clearable>
              <el-option v-for="item in animalTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="防疫项目">
            <el-select v-model="searchForm.project" placeholder="请选择" clearable>
              <el-option v-for="item in projectOptions" :key="item" :label="item" :value="item" />
            </el-select>
          </el-form-item>
          <el-form-item label="防疫时间">
            <el-date-picker
              v-model="searchForm.dateRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="YYYY-MM-DD"
            />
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
        <el-table-column prop="township" label="苏木乡镇" min-width="100" />
        <el-table-column prop="village" label="嘎查村落" min-width="130" />
        <el-table-column prop="farmerName" label="牧户名" min-width="80" />
        <el-table-column prop="animalType" label="畜种" width="80" align="center">
          <template #default="{ row }">
            {{ getAnimalTypeLabel(row.animalType) }}
          </template>
        </el-table-column>
        <el-table-column prop="project" label="防疫项目" min-width="100" />
        <el-table-column prop="reason" label="紧急免疫原因" min-width="120" show-overflow-tooltip />
        <el-table-column prop="staffName" label="防疫员" min-width="80" />
        <el-table-column prop="actualCount" label="实有头数" width="80" align="right" />
        <el-table-column prop="immuneCount" label="防疫头数" width="80" align="right" />
        <el-table-column prop="medicine" label="药品名" min-width="120" show-overflow-tooltip />
        <el-table-column prop="immuneDate" label="防疫时间" width="100" align="center" />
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
      :title="isEdit ? '编辑紧急免疫记录' : '新增紧急免疫记录'"
      width="800px"
      :close-on-click-modal="false"
    >
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="120px">
        <!-- 基本信息 -->
        <div class="form-section">
          <div class="form-section-title">基本信息</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="苏木乡镇" prop="township">
                <el-select v-model="formData.township" placeholder="请选择苏木乡镇" style="width: 100%">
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
              <el-form-item label="嘎查村落" prop="village">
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
              <el-form-item label="防疫项目" prop="project">
                <el-select v-model="formData.project" placeholder="请选择防疫项目" style="width: 100%">
                  <el-option v-for="item in projectOptions" :key="item" :label="item" :value="item" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="防疫员姓名" prop="staffName">
                <el-input v-model="formData.staffName" placeholder="自动填充" readonly />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item label="紧急免疫原因" prop="reason">
                <el-input v-model="formData.reason" placeholder="请输入紧急免疫原因" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 牲畜信息 -->
        <div class="form-section">
          <div class="form-section-title">牲畜信息</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="畜种" prop="animalType">
                <el-select v-model="formData.animalType" placeholder="请选择畜种" style="width: 100%">
                  <el-option v-for="item in animalTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="耳标号" prop="earTag">
                <el-input v-model="formData.earTag" placeholder="请输入耳标号" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="佩戴数" prop="tagCount">
                <el-input-number v-model="formData.tagCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="佩戴时间" prop="tagDate">
                <el-date-picker v-model="formData.tagDate" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="实有头数" prop="actualCount">
                <el-input-number v-model="formData.actualCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="防疫头数" prop="immuneCount">
                <el-input-number v-model="formData.immuneCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 药品信息 -->
        <div class="form-section">
          <div class="form-section-title">药品信息</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="使用药品名" prop="medicine">
                <el-select
                  v-model="formData.medicine"
                  filterable
                  allow-create
                  placeholder="请选择或输入药品名"
                  style="width: 100%"
                >
                  <el-option v-for="item in medicineOptions" :key="item" :label="item" :value="item" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="厂家" prop="manufacturer">
                <el-input v-model="formData.manufacturer" placeholder="请输入厂家" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="批号" prop="batchNo">
                <el-input v-model="formData.batchNo" placeholder="请输入批号" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="剂量" prop="dosage">
                <el-input v-model="formData.dosage" placeholder="请输入剂量" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="防疫时间" prop="immuneDate">
                <el-date-picker v-model="formData.immuneDate" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 照片上传 -->
        <div class="form-section">
          <div class="form-section-title">照片上传</div>
          <el-row>
            <el-col :span="24">
              <el-form-item label="照片(限3张)" prop="photos">
                <el-upload
                  v-model:file-list="formData.photos"
                  action="#"
                  list-type="picture-card"
                  :auto-upload="false"
                  :on-preview="handlePreview"
                  :on-remove="handleRemove"
                  accept="image/*"
                  :limit="3"
                >
                  <el-icon><Plus /></el-icon>
                </el-upload>
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 签字确认 -->
        <div class="form-section">
          <div class="form-section-title">签字确认</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="防疫人员签字" prop="staffSign">
                <SignaturePad v-model="formData.staffSign" :width="300" :height="120" placeholder="防疫人员签字" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="畜主签名" prop="ownerSign">
                <SignaturePad v-model="formData.ownerSign" :width="300" :height="120" placeholder="畜主签名" />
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
    <el-dialog v-model="detailDialogVisible" title="紧急免疫记录详情" width="700px">
      <div class="detail-content" v-if="currentRow">
        <!-- 基本信息 -->
        <div class="detail-section">
          <div class="detail-section-title">基本信息</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="苏木乡镇">{{ currentRow.township }}</el-descriptions-item>
            <el-descriptions-item label="嘎查村落">{{ currentRow.village }}</el-descriptions-item>
            <el-descriptions-item label="牧户名">{{ currentRow.farmerName }}</el-descriptions-item>
            <el-descriptions-item label="联系方式">{{ currentRow.phone }}</el-descriptions-item>
            <el-descriptions-item label="防疫项目">{{ currentRow.project }}</el-descriptions-item>
            <el-descriptions-item label="防疫员姓名">{{ currentRow.staffName }}</el-descriptions-item>
            <el-descriptions-item label="紧急免疫原因" :span="2">{{ currentRow.reason }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 牲畜信息 -->
        <div class="detail-section">
          <div class="detail-section-title">牲畜信息</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="畜种">{{ getAnimalTypeLabel(currentRow.animalType) }}</el-descriptions-item>
            <el-descriptions-item label="耳标号">{{ currentRow.earTag || '-' }}</el-descriptions-item>
            <el-descriptions-item label="佩戴数">{{ currentRow.tagCount || '-' }}</el-descriptions-item>
            <el-descriptions-item label="佩戴时间">{{ currentRow.tagDate || '-' }}</el-descriptions-item>
            <el-descriptions-item label="实有头数">{{ currentRow.actualCount }}</el-descriptions-item>
            <el-descriptions-item label="防疫头数">{{ currentRow.immuneCount }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 药品信息 -->
        <div class="detail-section">
          <div class="detail-section-title">药品信息</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="使用药品名">{{ currentRow.medicine }}</el-descriptions-item>
            <el-descriptions-item label="厂家">{{ currentRow.manufacturer || '-' }}</el-descriptions-item>
            <el-descriptions-item label="批号">{{ currentRow.batchNo || '-' }}</el-descriptions-item>
            <el-descriptions-item label="剂量">{{ currentRow.dosage || '-' }}</el-descriptions-item>
            <el-descriptions-item label="防疫时间" :span="2">{{ currentRow.immuneDate }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 照片 -->
        <div class="detail-section">
          <div class="detail-section-title">照片</div>
          <div class="photo-list" v-if="currentRow.photos && currentRow.photos.length > 0">
            <el-image
              v-for="(photo, index) in currentRow.photos"
              :key="index"
              :src="photo.url || photo"
              :preview-src-list="currentRow.photos.map(p => p.url || p)"
              :initial-index="index"
              fit="cover"
              class="photo-item"
            />
          </div>
          <div v-else class="no-photo">暂无照片</div>
        </div>

        <!-- 签字确认 -->
        <div class="detail-section">
          <div class="detail-section-title">签字确认</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <div class="sign-label">防疫人员签字：</div>
              <div class="sign-image">
                <img v-if="currentRow.staffSign" :src="currentRow.staffSign" alt="防疫人员签字" />
                <span v-else class="no-sign">未签字</span>
              </div>
            </el-col>
            <el-col :span="12">
              <div class="sign-label">畜主签名：</div>
              <div class="sign-image">
                <img v-if="currentRow.ownerSign" :src="currentRow.ownerSign" alt="畜主签名" />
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

    <!-- 图片预览 -->
    <el-dialog v-model="previewVisible" title="图片预览" width="600px">
      <img :src="previewUrl" style="width: 100%;" />
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import SignaturePad from '@/components/SignaturePad.vue'

// 数据字典
const animalTypeOptions = [
  { value: 'cattle', label: '牛' },
  { value: 'sheep', label: '羊' },
  { value: 'pig', label: '猪' },
  { value: 'horse', label: '马' },
  { value: 'camel', label: '骆驼' },
  { value: 'poultry', label: '禽类' }
]

const projectOptions = [
  '2025春防',
  '2025秋防',
  '口蹄疫强制免疫',
  '小反刍兽疫强制免疫',
  '布病强制免疫'
]

const medicineOptions = [
  '口蹄疫O型灭活疫苗',
  '口蹄疫O型-A型二价灭活疫苗',
  '小反刍兽疫活疫苗',
  '布鲁氏菌病活疫苗(S2株)',
  '猪瘟活疫苗',
  '高致病性禽流感灭活疫苗'
]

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

const getAnimalTypeLabel = (value) => {
  const item = animalTypeOptions.find(opt => opt.value === value)
  return item ? item.label : value
}

// 搜索表单
// 年份选项
const currentYear = new Date().getFullYear()
const yearOptions = Array.from({ length: 10 }, (_, i) => currentYear - i)

const searchForm = reactive({
  year: '',
  township: '',
  animalType: '',
  project: '',
  dateRange: []
})

// 分页
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(20)
const loading = ref(false)

// 表格数据
const tableData = ref([
  {
    id: 1,
    township: '乌里雅斯太镇',
    village: '巴彦哈日阿图嘎查',
    farmerName: '巴特尔',
    phone: '13800138001',
    project: '口蹄疫强制免疫',
    reason: '发现疑似口蹄疫病例，需紧急免疫',
    staffName: '张伟',
    animalType: 'cattle',
    earTag: '15XXXX00100',
    tagCount: 200,
    tagDate: '2025-03-01',
    actualCount: 200,
    immuneCount: 200,
    medicine: '口蹄疫O型灭活疫苗',
    manufacturer: 'XX生物制品公司',
    batchNo: '202503010',
    dosage: '2ml',
    immuneDate: '2025-03-02',
    photos: [],
    staffSign: '',
    ownerSign: ''
  },
  {
    id: 2,
    township: '萨麦苏木',
    village: '萨如拉塔拉嘎查',
    farmerName: '阿古达木',
    phone: '13900139002',
    project: '小反刍兽疫强制免疫',
    reason: '周边地区发生小反刍兽疫疫情',
    staffName: '李娜',
    animalType: 'sheep',
    earTag: '15XXXX00200',
    tagCount: 500,
    tagDate: '2025-03-03',
    actualCount: 500,
    immuneCount: 500,
    medicine: '小反刍兽疫活疫苗',
    manufacturer: 'YY生物技术公司',
    batchNo: '202503020',
    dosage: '1ml',
    immuneDate: '2025-03-04',
    photos: [],
    staffSign: '',
    ownerSign: ''
  },
  {
    id: 3,
    township: '道特淖尔镇',
    village: '巴彦温都尔嘎查',
    farmerName: '乌力吉',
    phone: '13700137003',
    project: '布病强制免疫',
    reason: '检测发现布病阳性，启动紧急免疫',
    staffName: '王强',
    animalType: 'cattle',
    earTag: '15XXXX00300',
    tagCount: 150,
    tagDate: '2025-03-05',
    actualCount: 150,
    immuneCount: 150,
    medicine: '布鲁氏菌病活疫苗(S2株)',
    manufacturer: 'ZZ制药厂',
    batchNo: '202503030',
    dosage: '2ml',
    immuneDate: '2025-03-06',
    photos: [],
    staffSign: '',
    ownerSign: ''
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
  project: '',
  reason: '',
  staffName: '',
  animalType: '',
  earTag: '',
  tagCount: null,
  tagDate: '',
  actualCount: null,
  immuneCount: null,
  medicine: '',
  manufacturer: '',
  batchNo: '',
  dosage: '',
  immuneDate: '',
  photos: [],
  staffSign: '',
  ownerSign: ''
})

const formRules = {
  township: [{ required: true, message: '请选择苏木乡镇', trigger: 'change' }],
  village: [{ required: true, message: '请选择嘎查村落', trigger: 'change' }],
  farmerName: [{ required: true, message: '请输入牧户名', trigger: 'blur' }],
  phone: [{ required: true, message: '请输入联系方式', trigger: 'blur' }],
  project: [{ required: true, message: '请选择防疫项目', trigger: 'change' }],
  reason: [{ required: true, message: '请输入紧急免疫原因', trigger: 'blur' }],
  animalType: [{ required: true, message: '请选择畜种', trigger: 'change' }],
  actualCount: [{ required: true, message: '请输入实有头数', trigger: 'blur' }],
  immuneCount: [{ required: true, message: '请输入防疫头数', trigger: 'blur' }],
  medicine: [{ required: true, message: '请选择或输入药品名', trigger: 'change' }],
  immuneDate: [{ required: true, message: '请选择防疫时间', trigger: 'change' }],
  staffSign: [{ required: true, message: '请签名', trigger: 'change' }],
  ownerSign: [{ required: true, message: '请签名', trigger: 'change' }]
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
  searchForm.township = ''
  searchForm.animalType = ''
  searchForm.project = ''
  searchForm.dateRange = []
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

// 图片预览
const previewVisible = ref(false)
const previewUrl = ref('')

const handlePreview = (file) => {
  previewUrl.value = file.url
  previewVisible.value = true
}

const handleRemove = (file) => {
  console.log('移除图片:', file)
}

// 新增
const handleAdd = () => {
  isEdit.value = false
  resetForm()
  // 自动填充防疫员姓名（模拟从当前登录用户获取）
  formData.staffName = '当前登录用户'
  formDialogVisible.value = true
}

// 编辑
const handleEdit = (row) => {
  isEdit.value = true
  Object.assign(formData, {
    ...row,
    photos: row.photos ? [...row.photos] : []
  })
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
  formData.project = ''
  formData.reason = ''
  formData.staffName = ''
  formData.animalType = ''
  formData.earTag = ''
  formData.tagCount = null
  formData.tagDate = ''
  formData.actualCount = null
  formData.immuneCount = null
  formData.medicine = ''
  formData.manufacturer = ''
  formData.batchNo = ''
  formData.dosage = ''
  formData.immuneDate = ''
  formData.photos = []
  formData.staffSign = ''
  formData.ownerSign = ''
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
  margin-bottom: 20px;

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
  .detail-section {
    margin-bottom: 20px;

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

  .photo-list {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;

    .photo-item {
      width: 100px;
      height: 100px;
      border-radius: 4px;
      cursor: pointer;
    }
  }

  .no-photo {
    color: #c0c4cc;
    font-size: 14px;
    text-align: center;
    padding: 20px;
  }
}
</style>
