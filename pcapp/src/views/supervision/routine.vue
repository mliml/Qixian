<template>
  <div class="page-container">
    <div class="page-header">
      <h2>常规流调</h2>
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
          <el-form-item label="嘎查">
            <el-select v-model="searchForm.village" placeholder="请选择" clearable>
              <el-option v-for="item in villageOptions" :key="item" :label="item" :value="item" />
            </el-select>
          </el-form-item>
          <el-form-item label="日期范围">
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
          <el-icon><Plus /></el-icon>新增流调
        </el-button>
        <el-button type="success" @click="handleExport">
          <el-icon><Download /></el-icon>导出
        </el-button>
      </div>

      <!-- 数据表格 -->
      <el-table :data="tableData" style="width: 100%" v-loading="loading">
        <el-table-column prop="township" label="苏木乡镇" min-width="100" />
        <el-table-column prop="village" label="嘎查" min-width="120" />
        <el-table-column prop="farmerName" label="牧户" min-width="80" />
        <el-table-column prop="cattleCount" label="牛" width="70" align="right" />
        <el-table-column prop="sheepCount" label="羊" width="70" align="right" />
        <el-table-column prop="diseaseTypes" label="疫情类型" min-width="150">
          <template #default="{ row }">
            {{ row.diseaseTypes?.join('、') || '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="sickCount" label="发病数量" width="70" align="right" />
        <el-table-column prop="deathCount" label="病死数量" width="70" align="right" />
        <el-table-column prop="reporter" label="填表人" min-width="80" />
        <el-table-column prop="reportDate" label="日期" width="100" align="center" />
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
      :title="isEdit ? '编辑常规流调记录' : '新增常规流调记录'"
      width="900px"
      :close-on-click-modal="false"
    >
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <!-- 基本信息 -->
        <div class="form-section">
          <div class="form-section-title">基本信息</div>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="填报单位" prop="reportUnit">
                <el-input v-model="formData.reportUnit" placeholder="请输入填报单位" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="填表人" prop="reporter">
                <el-input v-model="formData.reporter" placeholder="请输入填表人" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="审核人" prop="reviewer">
                <el-input v-model="formData.reviewer" placeholder="请输入审核人" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="联系电话" prop="phone">
                <el-input v-model="formData.phone" placeholder="请输入联系电话" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="日期" prop="reportDate">
                <el-date-picker v-model="formData.reportDate" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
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
            <el-col :span="8">
              <el-form-item label="嘎查" prop="village">
                <el-select v-model="formData.village" placeholder="请选择嘎查" style="width: 100%">
                  <el-option v-for="item in villageOptions" :key="item" :label="item" :value="item" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="牧户" prop="farmerName">
                <el-input v-model="formData.farmerName" placeholder="请输入牧户" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 存栏数 -->
        <div class="form-section">
          <div class="form-section-title">存栏数</div>
          <el-row :gutter="20">
            <el-col :span="6">
              <el-form-item label="牛" prop="cattleCount">
                <el-input-number v-model="formData.cattleCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="羊" prop="sheepCount">
                <el-input-number v-model="formData.sheepCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="骆驼" prop="camelCount">
                <el-input-number v-model="formData.camelCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="马" prop="horseCount">
                <el-input-number v-model="formData.horseCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="6">
              <el-form-item label="犬" prop="dogCount">
                <el-input-number v-model="formData.dogCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="鸡" prop="chickenCount">
                <el-input-number v-model="formData.chickenCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="鸭" prop="duckCount">
                <el-input-number v-model="formData.duckCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="鹅" prop="gooseCount">
                <el-input-number v-model="formData.gooseCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 外来动物情况 -->
        <div class="form-section">
          <div class="form-section-title">外来动物情况</div>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="外来牛" prop="foreignCattle">
                <el-switch v-model="formData.foreignCattle" active-text="有" inactive-text="无" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="外来羊" prop="foreignSheep">
                <el-switch v-model="formData.foreignSheep" active-text="有" inactive-text="无" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="其他外来动物" prop="foreignOther">
                <el-input v-model="formData.foreignOther" placeholder="请输入其他外来动物" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 疫情情况 -->
        <div class="form-section">
          <div class="form-section-title">疫情情况</div>
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item label="疫情类型" prop="diseaseTypes">
                <el-checkbox-group v-model="formData.diseaseTypes">
                  <el-checkbox v-for="item in diseaseTypeOptions" :key="item" :label="item">{{ item }}</el-checkbox>
                </el-checkbox-group>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="发病数量" prop="sickCount">
                <el-input-number v-model="formData.sickCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="病死数量" prop="deathCount">
                <el-input-number v-model="formData.deathCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item label="备注" prop="remark">
                <el-input v-model="formData.remark" type="textarea" :rows="3" placeholder="请输入备注" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 签字确认 -->
        <div class="form-section">
          <div class="form-section-title">签字确认</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="调查员签字" prop="staffSign">
                <SignaturePad v-model="formData.staffSign" :width="300" :height="120" placeholder="调查员签字" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="被调查人签字" prop="farmerSign">
                <SignaturePad v-model="formData.farmerSign" :width="300" :height="120" placeholder="被调查人签字" />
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
    <el-dialog v-model="detailDialogVisible" title="常规流调记录详情" width="800px">
      <div class="detail-content" v-if="currentRow">
        <!-- 基本信息 -->
        <div class="detail-section">
          <div class="detail-section-title">基本信息</div>
          <el-descriptions :column="3" border>
            <el-descriptions-item label="填报单位">{{ currentRow.reportUnit || '-' }}</el-descriptions-item>
            <el-descriptions-item label="填表人">{{ currentRow.reporter || '-' }}</el-descriptions-item>
            <el-descriptions-item label="审核人">{{ currentRow.reviewer || '-' }}</el-descriptions-item>
            <el-descriptions-item label="联系电话">{{ currentRow.phone || '-' }}</el-descriptions-item>
            <el-descriptions-item label="日期">{{ currentRow.reportDate || '-' }}</el-descriptions-item>
            <el-descriptions-item label="苏木乡镇">{{ currentRow.township || '-' }}</el-descriptions-item>
            <el-descriptions-item label="嘎查">{{ currentRow.village || '-' }}</el-descriptions-item>
            <el-descriptions-item label="牧户">{{ currentRow.farmerName || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 存栏数 -->
        <div class="detail-section">
          <div class="detail-section-title">存栏数</div>
          <el-descriptions :column="4" border>
            <el-descriptions-item label="牛">{{ currentRow.cattleCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="羊">{{ currentRow.sheepCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="骆驼">{{ currentRow.camelCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="马">{{ currentRow.horseCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="犬">{{ currentRow.dogCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="鸡">{{ currentRow.chickenCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="鸭">{{ currentRow.duckCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="鹅">{{ currentRow.gooseCount ?? '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 外来动物情况 -->
        <div class="detail-section">
          <div class="detail-section-title">外来动物情况</div>
          <el-descriptions :column="3" border>
            <el-descriptions-item label="外来牛">{{ currentRow.foreignCattle ? '有' : '无' }}</el-descriptions-item>
            <el-descriptions-item label="外来羊">{{ currentRow.foreignSheep ? '有' : '无' }}</el-descriptions-item>
            <el-descriptions-item label="其他外来动物">{{ currentRow.foreignOther || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 疫情情况 -->
        <div class="detail-section">
          <div class="detail-section-title">疫情情况</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="疫情类型" :span="2">{{ currentRow.diseaseTypes?.join('、') || '-' }}</el-descriptions-item>
            <el-descriptions-item label="发病数量">{{ currentRow.sickCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="病死数量">{{ currentRow.deathCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="备注" :span="2">{{ currentRow.remark || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 签字确认 -->
        <div class="detail-section">
          <div class="detail-section-title">签字确认</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <div class="sign-label">调查员签字：</div>
              <div class="sign-image">
                <img v-if="currentRow.staffSign" :src="currentRow.staffSign" alt="调查员签字" />
                <span v-else class="no-sign">未签字</span>
              </div>
            </el-col>
            <el-col :span="12">
              <div class="sign-label">被调查人签字：</div>
              <div class="sign-image">
                <img v-if="currentRow.farmerSign" :src="currentRow.farmerSign" alt="被调查人签字" />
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

const diseaseTypeOptions = ['口蹄疫', '禽流感', '布病', '小反刍', '非洲猪瘟', '羊痘（山羊/绵羊痘）', '牛结节性皮肤病', '狂犬病', '羊五联', '炭疽', '猪瘟', '新城疫', '牛结核病', '伪狂犬病', '棘球蚴病', '马传贫', '马鼻疽', '沙门氏菌马流产', '羊传染性胸膜肺炎', '其他']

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
const total = ref(100)
const loading = ref(false)

// 表格数据
const tableData = ref([
  {
    id: 1,
    reportUnit: '苏尼特左旗动物疫病预防控制中心',
    reporter: '张三',
    reviewer: '李主任',
    phone: '13800138001',
    reportDate: '2024-03-15',
    township: '乌里雅斯太镇',
    village: '巴彦哈日阿图嘎查',
    farmerName: '巴特尔',
    cattleCount: 30,
    sheepCount: 120,
    camelCount: 5,
    horseCount: 3,
    dogCount: 2,
    chickenCount: 0,
    duckCount: 0,
    gooseCount: 0,
    foreignCattle: false,
    foreignSheep: false,
    foreignOther: '',
    diseaseTypes: [],
    sickCount: 0,
    deathCount: 0,
    remark: '牲畜健康状况良好，无异常'
  },
  {
    id: 2,
    reportUnit: '苏尼特左旗动物疫病预防控制中心',
    reporter: '李四',
    reviewer: '李主任',
    phone: '13800138002',
    reportDate: '2024-03-14',
    township: '萨麦苏木',
    village: '萨如拉塔拉嘎查',
    farmerName: '阿古达木',
    cattleCount: 15,
    sheepCount: 200,
    camelCount: 10,
    horseCount: 5,
    dogCount: 3,
    chickenCount: 20,
    duckCount: 0,
    gooseCount: 0,
    foreignCattle: true,
    foreignSheep: true,
    foreignOther: '',
    diseaseTypes: ['口蹄疫', '布病'],
    sickCount: 3,
    deathCount: 1,
    remark: '发现疑似口蹄疫症状，已上报处理'
  },
  {
    id: 3,
    reportUnit: '苏尼特左旗动物疫病预防控制中心',
    reporter: '王五',
    reviewer: '李主任',
    phone: '13800138003',
    reportDate: '2024-03-13',
    township: '道特淖尔镇',
    village: '巴彦温都尔嘎查',
    farmerName: '乌力吉',
    cattleCount: 50,
    sheepCount: 80,
    camelCount: 0,
    horseCount: 2,
    dogCount: 1,
    chickenCount: 50,
    duckCount: 30,
    gooseCount: 20,
    foreignCattle: false,
    foreignSheep: false,
    foreignOther: '外来鸡10只',
    diseaseTypes: ['羊痘'],
    sickCount: 5,
    deathCount: 0,
    remark: '部分羊只出现羊痘症状，已隔离观察'
  }
])

// 表单相关
const formDialogVisible = ref(false)
const formRef = ref(null)
const isEdit = ref(false)
const formData = reactive({
  id: null,
  reportUnit: '',
  reporter: '',
  reviewer: '',
  phone: '',
  reportDate: '',
  township: '',
  village: '',
  farmerName: '',
  cattleCount: null,
  sheepCount: null,
  camelCount: null,
  horseCount: null,
  dogCount: null,
  chickenCount: null,
  duckCount: null,
  gooseCount: null,
  foreignCattle: false,
  foreignSheep: false,
  foreignOther: '',
  diseaseTypes: [],
  sickCount: null,
  deathCount: null,
  remark: '',
  staffSign: '',
  farmerSign: ''
})

const formRules = {
  reporter: [{ required: true, message: '请输入填表人', trigger: 'blur' }],
  reportDate: [{ required: true, message: '请选择日期', trigger: 'change' }],
  village: [{ required: true, message: '请选择嘎查', trigger: 'change' }],
  farmerName: [{ required: true, message: '请输入牧户', trigger: 'blur' }],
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
  formDialogVisible.value = true
}

// 编辑
const handleEdit = (row) => {
  isEdit.value = true
  Object.assign(formData, {
    ...row,
    diseaseTypes: row.diseaseTypes ? [...row.diseaseTypes] : []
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
  formData.reportUnit = ''
  formData.reporter = ''
  formData.reviewer = ''
  formData.phone = ''
  formData.reportDate = ''
  formData.township = ''
  formData.village = ''
  formData.farmerName = ''
  formData.cattleCount = null
  formData.sheepCount = null
  formData.camelCount = null
  formData.horseCount = null
  formData.dogCount = null
  formData.chickenCount = null
  formData.duckCount = null
  formData.gooseCount = null
  formData.foreignCattle = false
  formData.foreignSheep = false
  formData.foreignOther = ''
  formData.diseaseTypes = []
  formData.sickCount = null
  formData.deathCount = null
  formData.remark = ''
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
}
</style>
