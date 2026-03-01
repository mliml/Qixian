<template>
  <div class="page-container">
    <div class="page-header">
      <h2>医疗垃圾无害化处理</h2>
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
          <el-form-item label="苏木">
            <el-select v-model="searchForm.township" placeholder="请选择" clearable style="width: 160px">
              <el-option-group label="镇">
                <el-option v-for="item in townOptions" :key="item" :label="item" :value="item" />
              </el-option-group>
              <el-option-group label="苏木">
                <el-option v-for="item in sumuOptions" :key="item" :label="item" :value="item" />
              </el-option-group>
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

      <!-- 工具栏 -->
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
        <el-table-column prop="wasteName" label="废物名称" width="100" align="center" />
        <el-table-column prop="riskFeature" label="危险特征" width="90" align="center" />
        <el-table-column prop="form" label="形态" width="80" align="center" />
        <el-table-column prop="packMethod" label="包装方式" width="90" align="center" />
        <el-table-column prop="packCount" label="包装数量" width="90" align="center" />
        <el-table-column prop="weight" label="重量(kg)" width="90" align="right" />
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
      :title="dialogTitle"
      width="700px"
      :close-on-click-modal="false"
    >
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="110px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="苏木" prop="township">
              <el-select v-model="formData.township" placeholder="请选择苏木乡镇" style="width: 100%" :disabled="isView">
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
              <el-select v-model="formData.village" placeholder="请选择嘎查村落" style="width: 100%" :disabled="isView">
                <el-option v-for="item in villageOptions" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="废物名称" prop="wasteName">
              <el-select v-model="formData.wasteName" placeholder="请选择废物名称" style="width: 100%" :disabled="isView">
                <el-option v-for="item in wasteNameOptions" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="危险特征" prop="riskFeature">
              <el-select v-model="formData.riskFeature" placeholder="请选择危险特征" style="width: 100%" clearable :disabled="isView">
                <el-option v-for="item in riskFeatureOptions" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="形态" prop="form">
              <el-select v-model="formData.form" placeholder="请选择形态" style="width: 100%" :disabled="isView">
                <el-option v-for="item in formOptions" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="有害成分名称" prop="harmfulComponent">
              <el-input v-model="formData.harmfulComponent" placeholder="如：细菌、病毒等" :disabled="isView" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="包装方式" prop="packMethod">
              <el-select v-model="formData.packMethod" placeholder="请选择包装方式" style="width: 100%" :disabled="isView">
                <el-option v-for="item in packMethodOptions" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="包装数量" prop="packCount">
              <el-input-number v-model="formData.packCount" :min="1" style="width: 100%" :disabled="isView" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="垃圾重量(kg)" prop="weight">
              <el-input-number v-model="formData.weight" :min="0" :precision="2" style="width: 100%" :disabled="isView" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input
                v-model="formData.remark"
                type="textarea"
                :rows="2"
                placeholder="请输入备注"
                :disabled="isView"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="照片" prop="photos">
              <template v-if="isView">
                <div class="photo-list" v-if="formData.photos && formData.photos.length > 0">
                  <el-image
                    v-for="(photo, index) in formData.photos"
                    :key="index"
                    :src="photo.url || photo"
                    :preview-src-list="formData.photos.map(p => p.url || p)"
                    :initial-index="index"
                    fit="cover"
                    class="photo-item"
                  />
                </div>
                <span v-else>-</span>
              </template>
              <template v-else>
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
              </template>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="经办人签字" prop="handlerSign">
              <template v-if="isView">
                <el-image v-if="formData.handlerSign" :src="formData.handlerSign" class="sign-image" />
                <span v-else>-</span>
              </template>
              <template v-else>
                <SignaturePad v-model="formData.handlerSign" :width="400" :height="120" placeholder="经办人签字" />
              </template>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button @click="formDialogVisible = false">{{ isView ? '关闭' : '取消' }}</el-button>
        <el-button v-if="!isView" type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 图片预览 -->
    <el-dialog v-model="previewVisible" title="图片预览" width="600px">
      <img :src="previewUrl" style="width: 100%;" />
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import SignaturePad from '@/components/SignaturePad.vue'

// 年份选项（当前年份往前10年）
const currentYear = new Date().getFullYear()
const yearOptions = Array.from({ length: 10 }, (_, i) => currentYear - i)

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

// 数据字典
const wasteNameOptions = ['牲畜血液', '采血管', '注射器', '疫苗瓶', '医疗器械', '防护用品', '其他']
const riskFeatureOptions = ['感染性', '毒性', '腐蚀性', '其他']
const formOptions = ['固态', '液态', '半固态']
const packMethodOptions = ['垃圾袋', '周转箱', '其他']

// 搜索表单
const searchForm = reactive({
  year: '',
  township: ''
})

// 分页
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const loading = ref(false)

// 表格数据
const tableData = ref([
  {
    id: 1,
    township: '乌里雅斯太镇',
    village: '巴彦哈日阿图嘎查',
    wasteName: '注射器',
    riskFeature: '感染性',
    form: '固态',
    harmfulComponent: '细菌',
    packMethod: '垃圾袋',
    packCount: 3,
    weight: 5.5,
    remark: '日常医疗废物处理',
    photos: [],
    handlerSign: ''
  },
  {
    id: 2,
    township: '萨麦苏木',
    village: '萨如拉塔拉嘎查',
    wasteName: '采血管',
    riskFeature: '感染性',
    form: '固态',
    harmfulComponent: '血液病原体',
    packMethod: '周转箱',
    packCount: 5,
    weight: 3.2,
    remark: '',
    photos: [],
    handlerSign: ''
  },
  {
    id: 3,
    township: '嘎达布其镇',
    village: '巴彦淖尔嘎查',
    wasteName: '牲畜血液',
    riskFeature: '感染性',
    form: '液态',
    harmfulComponent: '病原微生物',
    packMethod: '周转箱',
    packCount: 2,
    weight: 3.0,
    remark: '紧急处理',
    photos: [],
    handlerSign: ''
  }
])

// 对话框相关
const formDialogVisible = ref(false)
const formRef = ref(null)
const isEdit = ref(false)
const isView = ref(false)
const editingId = ref(null)

// 图片预览
const previewVisible = ref(false)
const previewUrl = ref('')

const dialogTitle = computed(() => {
  if (isView.value) return '查看医疗垃圾无害化处理详情'
  return isEdit.value ? '编辑医疗垃圾无害化处理' : '新增医疗垃圾无害化处理'
})

// 表单数据
const formData = reactive({
  township: '',
  village: '',
  wasteName: '',
  riskFeature: '',
  form: '',
  harmfulComponent: '',
  packMethod: '',
  packCount: 1,
  weight: 0,
  remark: '',
  photos: [],
  handlerSign: ''
})

// 表单验证规则
const formRules = {
  township: [{ required: true, message: '请选择苏木', trigger: 'change' }],
  village: [{ required: true, message: '请选择嘎查', trigger: 'change' }],
  wasteName: [{ required: true, message: '请选择废物名称', trigger: 'change' }],
  form: [{ required: true, message: '请选择形态', trigger: 'change' }],
  packMethod: [{ required: true, message: '请选择包装方式', trigger: 'change' }],
  packCount: [{ required: true, message: '请输入包装数量', trigger: 'blur' }],
  weight: [{ required: true, message: '请输入垃圾重量', trigger: 'blur' }]
}

// 重置表单
const resetForm = () => {
  formData.township = ''
  formData.village = ''
  formData.wasteName = ''
  formData.riskFeature = ''
  formData.form = ''
  formData.harmfulComponent = ''
  formData.packMethod = ''
  formData.packCount = 1
  formData.weight = 0
  formData.remark = ''
  formData.photos = []
  formData.handlerSign = ''
}

// 搜索
const handleSearch = () => {
  currentPage.value = 1
  loadData()
}

// 重置搜索
const handleReset = () => {
  searchForm.year = ''
  searchForm.township = ''
  handleSearch()
}

// 加载数据
const loadData = () => {
  loading.value = true
  setTimeout(() => {
    total.value = tableData.value.length
    loading.value = false
  }, 300)
}

// 分页
const handleSizeChange = (val) => {
  pageSize.value = val
  loadData()
}

const handleCurrentChange = (val) => {
  currentPage.value = val
  loadData()
}

// 新增
const handleAdd = () => {
  isEdit.value = false
  isView.value = false
  editingId.value = null
  resetForm()
  formDialogVisible.value = true
}

// 查看
const handleView = (row) => {
  isEdit.value = false
  isView.value = true
  editingId.value = row.id
  Object.assign(formData, {
    township: row.township,
    village: row.village,
    wasteName: row.wasteName,
    riskFeature: row.riskFeature || '',
    form: row.form,
    harmfulComponent: row.harmfulComponent || '',
    packMethod: row.packMethod,
    packCount: row.packCount,
    weight: row.weight,
    remark: row.remark || '',
    photos: row.photos ? [...row.photos] : [],
    handlerSign: row.handlerSign || ''
  })
  formDialogVisible.value = true
}

// 编辑
const handleEdit = (row) => {
  isEdit.value = true
  isView.value = false
  editingId.value = row.id
  Object.assign(formData, {
    township: row.township,
    village: row.village,
    wasteName: row.wasteName,
    riskFeature: row.riskFeature || '',
    form: row.form,
    harmfulComponent: row.harmfulComponent || '',
    packMethod: row.packMethod,
    packCount: row.packCount,
    weight: row.weight,
    remark: row.remark || '',
    photos: row.photos ? [...row.photos] : [],
    handlerSign: row.handlerSign || ''
  })
  formDialogVisible.value = true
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
        const index = tableData.value.findIndex(item => item.id === editingId.value)
        if (index > -1) {
          tableData.value[index] = {
            ...tableData.value[index],
            township: formData.township,
            village: formData.village,
            wasteName: formData.wasteName,
            riskFeature: formData.riskFeature,
            form: formData.form,
            harmfulComponent: formData.harmfulComponent,
            packMethod: formData.packMethod,
            packCount: formData.packCount,
            weight: formData.weight,
            remark: formData.remark,
            photos: [...formData.photos],
            handlerSign: formData.handlerSign
          }
        }
        ElMessage.success('更新成功')
      } else {
        tableData.value.unshift({
          id: Date.now(),
          township: formData.township,
          village: formData.village,
          wasteName: formData.wasteName,
          riskFeature: formData.riskFeature,
          form: formData.form,
          harmfulComponent: formData.harmfulComponent,
          packMethod: formData.packMethod,
          packCount: formData.packCount,
          weight: formData.weight,
          remark: formData.remark,
          photos: [...formData.photos],
          handlerSign: formData.handlerSign
        })
        ElMessage.success('新增成功')
      }
      formDialogVisible.value = false
    }
  })
}

// 导出
const handleExport = () => {
  ElMessage.success('导出功能开发中...')
}

// 图片上传相关
const handleExceed = () => {
  ElMessage.warning('最多只能上传3张照片')
}

const handlePreview = (file) => {
  previewUrl.value = file.url
  previewVisible.value = true
}

// 初始化
total.value = tableData.value.length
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

.sign-image {
  max-width: 300px;
  max-height: 100px;
  border: 1px solid #ebeef5;
  border-radius: 4px;
}
</style>
