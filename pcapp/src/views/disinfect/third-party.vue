<template>
  <div class="page-container">
    <div class="page-header">
      <h2>第三方消毒灭源管理</h2>
    </div>

    <div class="table-container">
      <!-- Tab 切换 -->
      <el-tabs v-model="activeTab" @tab-change="handleTabChange">
        <el-tab-pane label="常规消毒" name="routine" />
        <el-tab-pane label="布病消毒" name="brucellosis" />
        <el-tab-pane label="紧急消毒" name="emergency" />
      </el-tabs>

      <!-- 搜索筛选区 -->
      <div class="search-form">
        <el-form :inline="true" :model="searchForm">
          <el-form-item label="年份">
            <el-select v-model="searchForm.year" placeholder="请选择" clearable style="width: 100px">
              <el-option v-for="item in yearOptions" :key="item" :label="item" :value="item" />
            </el-select>
          </el-form-item>
          <el-form-item label="苏木镇">
            <el-select v-model="searchForm.township" placeholder="请选择" clearable>
              <el-option-group label="镇">
                <el-option v-for="item in townOptions" :key="item" :label="item" :value="item" />
              </el-option-group>
              <el-option-group label="苏木">
                <el-option v-for="item in sumuOptions" :key="item" :label="item" :value="item" />
              </el-option-group>
            </el-select>
          </el-form-item>
          <el-form-item label="嘎查">
            <el-select v-model="searchForm.village" placeholder="请选择" clearable>
              <el-option v-for="item in villageOptions" :key="item" :label="item" :value="item" />
            </el-select>
          </el-form-item>
          <el-form-item label="消毒时间">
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
      <el-table :data="filteredTableData" style="width: 100%" v-loading="loading">
        <el-table-column prop="township" label="苏木镇" min-width="100" />
        <el-table-column prop="village" label="嘎查" min-width="130" />
        <el-table-column prop="farmerName" label="牧户名" min-width="80" />
        <el-table-column v-if="activeTab === 'brucellosis'" prop="outbreakType" label="疫点类型" min-width="80">
          <template #default="{ row }">
            {{ row.outbreakType === 'new' ? '新疫点' : row.outbreakType === 'old' ? '旧疫点' : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="sheepCount" label="羊（只）" width="80" align="right" />
        <el-table-column prop="cattleCount" label="牛（头）" width="80" align="right" />
        <el-table-column prop="disinfectPlace" label="消毒场所" min-width="120">
          <template #default="{ row }">
            {{ row.disinfectPlace?.join('、') || '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="drugUsage" label="消毒药使用量（瓶/袋）" width="120" align="right" />
        <el-table-column prop="staffName" label="消毒员" min-width="80" />
        <el-table-column prop="disinfectTime" label="消毒时间" width="100" align="center" />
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
      :title="isEdit ? '编辑第三方消毒记录' : '新增第三方消毒记录'"
      width="800px"
      :close-on-click-modal="false"
    >
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="150px">
        <!-- 基本信息 -->
        <div class="form-section">
          <div class="form-section-title">基本信息</div>
          <!-- 布病消毒：疫点类型 -->
          <el-row v-if="activeTab === 'brucellosis'" :gutter="20">
            <el-col :span="12">
              <el-form-item label="疫点类型" prop="outbreakType">
                <el-radio-group v-model="formData.outbreakType">
                  <el-radio value="new">新疫点</el-radio>
                  <el-radio value="old">旧疫点</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="苏木镇" prop="township">
                <el-select v-model="formData.township" placeholder="请选择苏木镇" style="width: 100%">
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
                <el-select v-model="formData.village" placeholder="请选择嘎查" style="width: 100%">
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
          </el-row>
        </div>

        <!-- 牲畜信息 -->
        <div class="form-section">
          <div class="form-section-title">牲畜信息</div>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="羊（只）" prop="sheepCount">
                <el-input-number v-model="formData.sheepCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="牛（头）" prop="cattleCount">
                <el-input-number v-model="formData.cattleCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="其他(种类数量)" prop="otherStock">
                <el-input v-model="formData.otherStock" placeholder="如：马5匹" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="发病时间" prop="diseaseTime">
                <el-date-picker v-model="formData.diseaseTime" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 消毒信息 -->
        <div class="form-section">
          <div class="form-section-title">消毒信息</div>
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item label="消毒场所" prop="disinfectPlace">
                <el-checkbox-group v-model="formData.disinfectPlace">
                  <el-checkbox v-for="item in placeOptions" :key="item" :label="item">{{ item }}</el-checkbox>
                </el-checkbox-group>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="棚圈面积(㎡)" prop="penArea">
                <el-input-number v-model="formData.penArea" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="圈舍面积(㎡)" prop="shedArea">
                <el-input-number v-model="formData.shedArea" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="消毒药使用量（瓶/袋）" prop="drugUsage">
                <el-input-number v-model="formData.drugUsage" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="消毒时间" prop="disinfectTime">
                <el-date-picker v-model="formData.disinfectTime" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="消毒员姓名" prop="staffName">
                <el-input v-model="formData.staffName" placeholder="请输入消毒员姓名" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 备注 -->
        <div class="form-section">
          <div class="form-section-title">备注</div>
          <el-row>
            <el-col :span="24">
              <el-form-item label="备注" prop="remark">
                <el-input v-model="formData.remark" type="textarea" :rows="2" placeholder="请输入备注信息" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 签字确认 -->
        <div class="form-section">
          <div class="form-section-title">签字确认</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="牧户签字" prop="farmerSign">
                <SignaturePad v-model="formData.farmerSign" :width="300" :height="120" placeholder="牧户签字" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="消毒员签字" prop="staffSign">
                <SignaturePad v-model="formData.staffSign" :width="300" :height="120" placeholder="消毒员签字" />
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
      </el-form>
      <template #footer>
        <el-button @click="formDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 详情对话框 -->
    <el-dialog v-model="detailDialogVisible" title="第三方消毒记录详情" width="700px">
      <div class="detail-content" v-if="currentRow">
        <!-- 基本信息 -->
        <div class="detail-section">
          <div class="detail-section-title">基本信息</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="苏木镇">{{ currentRow.township }}</el-descriptions-item>
            <el-descriptions-item label="嘎查">{{ currentRow.village }}</el-descriptions-item>
            <el-descriptions-item label="牧户名">{{ currentRow.farmerName }}</el-descriptions-item>
            <el-descriptions-item v-if="activeTab === 'brucellosis'" label="疫点类型">{{ currentRow.outbreakType === 'new' ? '新疫点' : currentRow.outbreakType === 'old' ? '旧疫点' : '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 牲畜信息 -->
        <div class="detail-section">
          <div class="detail-section-title">牲畜信息</div>
          <el-descriptions :column="3" border>
            <el-descriptions-item label="羊（只）">{{ currentRow.sheepCount || '-' }}</el-descriptions-item>
            <el-descriptions-item label="牛（头）">{{ currentRow.cattleCount || '-' }}</el-descriptions-item>
            <el-descriptions-item label="其他">{{ currentRow.otherStock || '-' }}</el-descriptions-item>
            <el-descriptions-item label="发病时间">{{ currentRow.diseaseTime || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 消毒信息 -->
        <div class="detail-section">
          <div class="detail-section-title">消毒信息</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="消毒场所">{{ currentRow.disinfectPlace?.join('、') || '-' }}</el-descriptions-item>
            <el-descriptions-item label="棚圈面积(㎡)">{{ currentRow.penArea || '-' }}</el-descriptions-item>
            <el-descriptions-item label="圈舍面积(㎡)">{{ currentRow.shedArea || '-' }}</el-descriptions-item>
            <el-descriptions-item label="消毒药使用量">{{ currentRow.drugUsage ? currentRow.drugUsage + ' 瓶/袋' : '-' }}</el-descriptions-item>
            <el-descriptions-item label="消毒时间">{{ currentRow.disinfectTime }}</el-descriptions-item>
            <el-descriptions-item label="消毒员">{{ currentRow.staffName }}</el-descriptions-item>
            <el-descriptions-item label="备注" :span="2">{{ currentRow.remark || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 签字确认 -->
        <div class="detail-section">
          <div class="detail-section-title">签字确认</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <div class="sign-label">牧户签字：</div>
              <div class="sign-image">
                <img v-if="currentRow.farmerSign" :src="currentRow.farmerSign" alt="牧户签字" />
                <span v-else class="no-sign">未签字</span>
              </div>
            </el-col>
            <el-col :span="12">
              <div class="sign-label">消毒员签字：</div>
              <div class="sign-image">
                <img v-if="currentRow.staffSign" :src="currentRow.staffSign" alt="消毒员签字" />
                <span v-else class="no-sign">未签字</span>
              </div>
            </el-col>
          </el-row>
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
          <div v-else class="no-photo">暂无图片</div>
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
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import SignaturePad from '@/components/SignaturePad.vue'

// Tab 切换
const activeTab = ref('routine')

// 数据字典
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

const placeOptions = ['棚圈', '圈舍', '其他（设施设备）']

// 年份选项
const currentYear = new Date().getFullYear()
const yearOptions = Array.from({ length: 10 }, (_, i) => currentYear - i)

// 搜索表单
const searchForm = reactive({
  year: '',
  township: '',
  village: '',
  dateRange: []
})

// 分页
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(50)
const loading = ref(false)

// 表格数据
const tableData = ref([
  {
    id: 1,
    type: 'routine',
    township: '嘎达布其镇',
    village: '恩格尔社区',
    farmerName: '苏日图',
    sheepCount: 180,
    cattleCount: 25,
    otherStock: '',
    diseaseTime: '2025-03-08',
    penArea: 180,
    shedArea: 90,
    remark: '',
    disinfectTime: '2025-03-12',
    disinfectPlace: ['棚圈', '圈舍'],
    drugUsage: 6,
    staffName: '第三方消毒员A',
    farmerSign: '',
    staffSign: '',
    photos: []
  },
  {
    id: 2,
    type: 'brucellosis',
    outbreakType: 'new',
    township: '额吉淖尔镇',
    village: '达日罕社区',
    farmerName: '哈斯巴根',
    sheepCount: 150,
    cattleCount: 40,
    otherStock: '骆驼2头',
    diseaseTime: '',
    penArea: 120,
    shedArea: null,
    remark: '',
    disinfectTime: '2025-03-15',
    disinfectPlace: ['圈舍'],
    drugUsage: 4,
    staffName: '第三方消毒员B',
    farmerSign: '',
    staffSign: '',
    photos: []
  },
  {
    id: 3,
    type: 'emergency',
    township: '呼热图淖尔苏木',
    village: '宝拉格社区',
    farmerName: '德力格尔',
    sheepCount: 220,
    cattleCount: 18,
    otherStock: '',
    diseaseTime: '2025-03-10',
    penArea: null,
    shedArea: 250,
    remark: '第三方紧急消毒',
    disinfectTime: '2025-03-14',
    disinfectPlace: ['棚圈', '其他（设施设备）'],
    drugUsage: 7,
    staffName: '第三方消毒员C',
    farmerSign: '',
    staffSign: '',
    photos: []
  },
  {
    id: 4,
    type: 'brucellosis',
    outbreakType: 'old',
    township: '满都胡宝拉格镇',
    village: '舒盖图社区',
    farmerName: '朝鲁门',
    sheepCount: 100,
    cattleCount: 20,
    otherStock: '',
    diseaseTime: '2025-03-05',
    penArea: 150,
    shedArea: 80,
    remark: '旧疫点复查消毒',
    disinfectTime: '2025-03-06',
    disinfectPlace: ['棚圈', '圈舍', '其他（设施设备）'],
    drugUsage: 12,
    staffName: '第三方消毒员A',
    farmerSign: '',
    staffSign: '',
    photos: []
  },
  {
    id: 5,
    type: 'routine',
    township: '阿拉坦合力苏木',
    village: '巴彦杭盖嘎查',
    farmerName: '额尔敦',
    sheepCount: 60,
    cattleCount: 45,
    otherStock: '',
    diseaseTime: '',
    penArea: null,
    shedArea: 180,
    remark: '',
    disinfectTime: '2025-03-11',
    disinfectPlace: ['圈舍'],
    drugUsage: 10,
    staffName: '第三方消毒员C',
    farmerSign: '',
    staffSign: '',
    photos: []
  },
  {
    id: 6,
    type: 'emergency',
    township: '嘎海乐苏木',
    village: '乌兰格日勒嘎查',
    farmerName: '那仁巴图',
    sheepCount: 180,
    cattleCount: 35,
    otherStock: '马2匹',
    diseaseTime: '2025-03-07',
    penArea: 200,
    shedArea: 120,
    remark: '紧急消毒',
    disinfectTime: '2025-03-09',
    disinfectPlace: ['棚圈', '圈舍'],
    drugUsage: 15,
    staffName: '第三方消毒员B',
    farmerSign: '',
    staffSign: '',
    photos: []
  }
])

// 按 tab 过滤数据
const filteredTableData = computed(() => {
  return tableData.value.filter(item => item.type === activeTab.value)
})

// Tab 切换
const handleTabChange = () => {
  currentPage.value = 1
}

// 表单相关
const formDialogVisible = ref(false)
const formRef = ref(null)
const isEdit = ref(false)
const formData = reactive({
  id: null,
  type: '',
  township: '',
  village: '',
  farmerName: '',
  outbreakType: '',
  sheepCount: null,
  cattleCount: null,
  otherStock: '',
  diseaseTime: '',
  penArea: null,
  shedArea: null,
  remark: '',
  disinfectTime: '',
  disinfectPlace: [],
  drugUsage: null,
  staffName: '',
  farmerSign: '',
  staffSign: '',
  photos: []
})

const formRules = {
  township: [{ required: true, message: '请选择苏木镇', trigger: 'change' }],
  village: [{ required: true, message: '请选择嘎查', trigger: 'change' }],
  farmerName: [{ required: true, message: '请输入牧户名', trigger: 'blur' }],
  disinfectTime: [{ required: true, message: '请选择消毒时间', trigger: 'change' }],
  disinfectPlace: [{ required: true, message: '请选择消毒场所', trigger: 'change' }],
  staffName: [{ required: true, message: '请输入消毒员姓名', trigger: 'blur' }],
  farmerSign: [{ required: true, message: '请签名', trigger: 'change' }],
  staffSign: [{ required: true, message: '请签名', trigger: 'change' }]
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

// 新增
const handleAdd = () => {
  isEdit.value = false
  resetForm()
  formData.type = activeTab.value
  formDialogVisible.value = true
}

// 编辑
const handleEdit = (row) => {
  isEdit.value = true
  Object.assign(formData, {
    ...row,
    disinfectPlace: row.disinfectPlace ? [...row.disinfectPlace] : [],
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
  formData.type = ''
  formData.township = ''
  formData.village = ''
  formData.farmerName = ''
  formData.outbreakType = ''
  formData.sheepCount = null
  formData.cattleCount = null
  formData.otherStock = ''
  formData.diseaseTime = ''
  formData.penArea = null
  formData.shedArea = null
  formData.remark = ''
  formData.disinfectTime = ''
  formData.disinfectPlace = []
  formData.drugUsage = null
  formData.staffName = ''
  formData.farmerSign = ''
  formData.staffSign = ''
  formData.photos = []
}

// 图片上传预览
const handlePreview = (file) => {
  previewUrl.value = file.url
  previewVisible.value = true
}

// 图片移除
const handleRemove = (file) => {
  console.log('移除图片:', file)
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
