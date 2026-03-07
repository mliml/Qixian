<template>
  <div class="page-container">
    <div class="page-header">
      <h2>动物免疫标识佩戴登记表</h2>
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
          <el-form-item label="嘎查村">
            <el-select v-model="searchForm.village" placeholder="请选择" clearable>
              <el-option v-for="item in villageOptions" :key="item" :label="item" :value="item" />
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
        <el-table-column prop="address" label="地址" min-width="120" show-overflow-tooltip />
        <el-table-column prop="phone" label="联系方式" width="120" />
        <el-table-column prop="animalType" label="畜种" width="80" align="center" />
        <el-table-column prop="tagStartNo" label="耳标起始号" min-width="120" />
        <el-table-column prop="tagEndNo" label="耳标终止号" min-width="120" />
        <el-table-column prop="actualCount" label="实际头数" width="90" align="center" />
        <el-table-column prop="wearDate" label="佩戴日期" width="120" align="center" />
        <el-table-column prop="medicine" label="药品名" min-width="100" />
        <el-table-column prop="taskNo" label="任务号" width="120" />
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
      :title="isEdit ? '编辑动物免疫标识' : '新增动物免疫标识'"
      width="800px"
      :close-on-click-modal="false"
    >
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="苏木" prop="township">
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
              <el-input v-model="formData.farmerName" placeholder="请输入牧户名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="地址" prop="address">
              <el-input v-model="formData.address" placeholder="请输入详细地址" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="联系方式" prop="phone">
              <el-input v-model="formData.phone" placeholder="请输入联系方式" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="畜种" prop="animalType">
              <el-select v-model="formData.animalType" placeholder="请选择畜种" style="width: 100%">
                <el-option v-for="item in animalTypeOptions" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="耳标起始号" prop="tagStartNo">
              <el-input v-model="formData.tagStartNo" placeholder="请输入耳标起始号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="耳标终止号" prop="tagEndNo">
              <el-input v-model="formData.tagEndNo" placeholder="请输入耳标终止号" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="实际头数" prop="actualCount">
              <el-input-number v-model="formData.actualCount" :min="1" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="佩戴日期" prop="wearDate">
              <el-date-picker v-model="formData.wearDate" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="药品名" prop="medicine">
              <el-input v-model="formData.medicine" placeholder="请输入药品名" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="厂家名" prop="manufacturer">
              <el-input v-model="formData.manufacturer" placeholder="请输入厂家名" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="批号" prop="batchNo">
              <el-input v-model="formData.batchNo" placeholder="请输入批号" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="剂量" prop="dosage">
              <el-input v-model="formData.dosage" placeholder="请输入剂量" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="任务号" prop="taskNo">
              <el-input v-model="formData.taskNo" placeholder="请输入任务号" />
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 照片上传 -->
        <el-form-item label="照片" prop="photos">
          <el-upload
            v-model:file-list="formData.photos"
            action="#"
            list-type="picture-card"
            :auto-upload="false"
            :limit="3"
            :on-exceed="handleExceed"
            :on-preview="handlePreview"
          >
            <el-icon><Plus /></el-icon>
            <template #tip>
              <div class="el-upload__tip">最多上传3张照片</div>
            </template>
          </el-upload>
        </el-form-item>

        <!-- 签字区域 -->
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="佩戴人签字" prop="staffSign">
              <SignaturePad v-model="formData.staffSign" :width="300" :height="120" placeholder="佩戴人签字" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="牧户签字" prop="ownerSign">
              <SignaturePad v-model="formData.ownerSign" :width="300" :height="120" placeholder="牧户签字" />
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
    <el-dialog v-model="detailDialogVisible" title="动物免疫标识详情" width="700px">
      <div class="detail-content" v-if="currentRow">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="苏木">{{ currentRow.township }}</el-descriptions-item>
          <el-descriptions-item label="嘎查">{{ currentRow.village }}</el-descriptions-item>
          <el-descriptions-item label="牧户名">{{ currentRow.farmerName }}</el-descriptions-item>
          <el-descriptions-item label="地址">{{ currentRow.address || '-' }}</el-descriptions-item>
          <el-descriptions-item label="联系方式">{{ currentRow.phone || '-' }}</el-descriptions-item>
          <el-descriptions-item label="畜种">{{ currentRow.animalType }}</el-descriptions-item>
          <el-descriptions-item label="耳标起始号">{{ currentRow.tagStartNo || '-' }}</el-descriptions-item>
          <el-descriptions-item label="耳标终止号">{{ currentRow.tagEndNo || '-' }}</el-descriptions-item>
          <el-descriptions-item label="实际头数">{{ currentRow.actualCount || '-' }}</el-descriptions-item>
          <el-descriptions-item label="佩戴日期">{{ currentRow.wearDate || '-' }}</el-descriptions-item>
          <el-descriptions-item label="药品名">{{ currentRow.medicine || '-' }}</el-descriptions-item>
          <el-descriptions-item label="厂家名">{{ currentRow.manufacturer || '-' }}</el-descriptions-item>
          <el-descriptions-item label="批号">{{ currentRow.batchNo || '-' }}</el-descriptions-item>
          <el-descriptions-item label="剂量">{{ currentRow.dosage || '-' }}</el-descriptions-item>
          <el-descriptions-item label="任务号">{{ currentRow.taskNo || '-' }}</el-descriptions-item>
        </el-descriptions>

        <!-- 照片展示 -->
        <div class="detail-section" v-if="currentRow.photos && currentRow.photos.length > 0">
          <div class="section-title">照片</div>
          <div class="photo-list">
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
        </div>

        <!-- 签字展示 -->
        <div class="detail-section">
          <div class="section-title">签字</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <div class="sign-label">佩戴人签字：</div>
              <el-image v-if="currentRow.staffSign" :src="currentRow.staffSign" class="sign-image" />
              <span v-else>-</span>
            </el-col>
            <el-col :span="12">
              <div class="sign-label">牧户签字：</div>
              <el-image v-if="currentRow.ownerSign" :src="currentRow.ownerSign" class="sign-image" />
              <span v-else>-</span>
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
// 畜种选项
const animalTypeOptions = ['牛', '羊', '猪', '骆驼', '马']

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

// 年份选项（当前年份往前10年）
const currentYear = new Date().getFullYear()
const yearOptions = Array.from({ length: 10 }, (_, i) => currentYear - i)

// 搜索表单
const searchForm = reactive({
  year: '',
  township: '',
  village: ''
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
    address: '乌里雅斯太镇中心路12号',
    phone: '13800138001',
    animalType: '牛',
    tagStartNo: 'CN1501000001',
    tagEndNo: 'CN1501000050',
    actualCount: 50,
    wearDate: '2025-03-10',
    medicine: '口蹄疫O型灭活疫苗',
    manufacturer: '中牧股份',
    batchNo: 'BH202501001',
    dosage: '2ml/头',
    taskNo: 'RW2025001',
    photos: [],
    staffSign: '',
    ownerSign: ''
  },
  {
    id: 2,
    township: '萨麦苏木',
    village: '萨如拉塔拉嘎查',
    farmerName: '阿古达木',
    address: '萨麦苏木政府南路8号',
    phone: '13900139002',
    animalType: '羊',
    tagStartNo: 'CN1501100001',
    tagEndNo: 'CN1501100200',
    actualCount: 200,
    wearDate: '2025-03-12',
    medicine: '小反刍兽疫活疫苗',
    manufacturer: '金宇生物',
    batchNo: 'BH202501002',
    dosage: '1ml/只',
    taskNo: 'RW2025002',
    photos: [],
    staffSign: '',
    ownerSign: ''
  },
  {
    id: 3,
    township: '道特淖尔镇',
    village: '巴彦温都尔嘎查',
    farmerName: '乌力吉',
    address: '道特淖尔镇东街15号',
    phone: '13700137003',
    animalType: '牛',
    tagStartNo: 'CN1501200001',
    tagEndNo: 'CN1501200030',
    actualCount: 30,
    wearDate: '2025-03-15',
    medicine: '布病活疫苗',
    manufacturer: '普莱柯',
    batchNo: 'BH202501003',
    dosage: '1ml/头',
    taskNo: 'RW2025003',
    photos: [],
    staffSign: '',
    ownerSign: ''
  },
  {
    id: 4,
    township: '呼热图淖尔苏木',
    village: '乌兰格日勒嘎查',
    farmerName: '其木格',
    address: '呼热图淖尔苏木北路3号',
    phone: '13600136004',
    animalType: '骆驼',
    tagStartNo: 'CN1501300001',
    tagEndNo: 'CN1501300015',
    actualCount: 15,
    wearDate: '2025-03-18',
    medicine: '口蹄疫O型灭活疫苗',
    manufacturer: '中牧股份',
    batchNo: 'BH202501004',
    dosage: '3ml/峰',
    taskNo: 'RW2025004',
    photos: [],
    staffSign: '',
    ownerSign: ''
  },
  {
    id: 5,
    township: '嘎达布其镇',
    village: '巴彦淖尔嘎查',
    farmerName: '苏和',
    address: '嘎达布其镇西环路7号',
    phone: '13500135005',
    animalType: '马',
    tagStartNo: 'CN1501400001',
    tagEndNo: 'CN1501400008',
    actualCount: 8,
    wearDate: '2025-03-20',
    medicine: '马传贫疫苗',
    manufacturer: '哈药集团',
    batchNo: 'BH202501005',
    dosage: '2ml/匹',
    taskNo: 'RW2025005',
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
  address: '',
  phone: '',
  animalType: '',
  tagStartNo: '',
  tagEndNo: '',
  actualCount: null,
  wearDate: '',
  medicine: '',
  manufacturer: '',
  batchNo: '',
  dosage: '',
  taskNo: '',
  photos: [],
  staffSign: '',
  ownerSign: ''
})

const formRules = {
  township: [{ required: true, message: '请选择苏木', trigger: 'change' }],
  village: [{ required: true, message: '请选择嘎查', trigger: 'change' }],
  farmerName: [{ required: true, message: '请输入牧户名称', trigger: 'blur' }],
  animalType: [{ required: true, message: '请选择畜种', trigger: 'change' }],
  actualCount: [{ required: true, message: '请输入实际头数', trigger: 'blur' }]
}

// 详情相关
const detailDialogVisible = ref(false)
const currentRow = ref(null)

// 图片预览
const previewVisible = ref(false)
const previewUrl = ref('')

// 搜索
const handleSearch = () => {
  currentPage.value = 1
  console.log('搜索:', searchForm)
}

// 重置搜索
const handleReset = () => {
  searchForm.year = ''
  searchForm.township = ''
  searchForm.village = ''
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
          tableData.value[index] = { ...formData, photos: [...formData.photos] }
        }
        ElMessage.success('更新成功')
      } else {
        const newItem = {
          ...formData,
          id: Date.now(),
          photos: [...formData.photos]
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
  formData.address = ''
  formData.phone = ''
  formData.animalType = ''
  formData.tagStartNo = ''
  formData.tagEndNo = ''
  formData.actualCount = null
  formData.wearDate = ''
  formData.medicine = ''
  formData.manufacturer = ''
  formData.batchNo = ''
  formData.dosage = ''
  formData.taskNo = ''
  formData.photos = []
  formData.staffSign = ''
  formData.ownerSign = ''
}

// 导出
const handleExport = () => {
  ElMessage.info('导出功能开发中')
}

// 图片上传相关
const handleExceed = () => {
  ElMessage.warning('最多只能上传3张照片')
}

const handlePreview = (file) => {
  previewUrl.value = file.url
  previewVisible.value = true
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

.detail-section {
  margin-top: 20px;

  .section-title {
    font-size: 14px;
    font-weight: bold;
    color: #303133;
    margin-bottom: 10px;
    padding-bottom: 8px;
    border-bottom: 1px solid #ebeef5;
  }
}

.photo-list {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;

  .photo-item {
    width: 100px;
    height: 100px;
    border-radius: 4px;
  }
}

.sign-label {
  font-size: 13px;
  color: #606266;
  margin-bottom: 8px;
}

.sign-image {
  max-width: 200px;
  max-height: 100px;
  border: 1px solid #ebeef5;
  border-radius: 4px;
}
</style>
