<template>
  <div class="page-container">
    <div class="page-header">
      <h2>实验室送检</h2>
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
          <el-form-item label="送检单位">
            <el-input v-model="searchForm.submitUnit" placeholder="请输入送检单位" clearable />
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
        <el-table-column prop="clientUnit" label="委托单位" min-width="150" show-overflow-tooltip />
        <el-table-column prop="submitUnit" label="送检单位" min-width="150" show-overflow-tooltip />
        <el-table-column prop="farmerName" label="牧户名" min-width="80" />
        <el-table-column prop="phone" label="联系方式" width="120" />
        <el-table-column prop="sampleType" label="样品种类" width="120" />
        <el-table-column prop="testCount" label="送检数量" width="90" align="center" />
        <el-table-column prop="testProject" label="检测项目" min-width="150" show-overflow-tooltip />
        <el-table-column prop="submitDate" label="送检日期" width="100" align="center" />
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
      :title="isEdit ? '编辑送检记录' : '新增送检记录'"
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
          <el-col :span="8">
            <el-form-item label="编号" prop="submitNo">
              <el-input v-model="formData.submitNo" placeholder="请输入编号" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="业务员" prop="operator">
              <el-input v-model="formData.operator" placeholder="请输入业务员" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="送样人" prop="sender">
              <el-input v-model="formData.sender" placeholder="请输入送样人" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="委托单位" prop="clientUnit">
              <el-input v-model="formData.clientUnit" placeholder="请输入委托单位" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="送检单位" prop="submitUnit">
              <el-input v-model="formData.submitUnit" placeholder="请输入送检单位" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="地址" prop="address">
              <el-input v-model="formData.address" placeholder="请输入地址" />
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
            <el-form-item label="样品种类" prop="sampleType">
              <el-select v-model="formData.sampleType" placeholder="请选择" style="width: 100%">
                <el-option v-for="item in sampleTypeOptions" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="品种类备注" prop="sampleRemark">
              <el-input v-model="formData.sampleRemark" placeholder="请输入品种类备注" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="何时要报告" prop="reportTime">
              <el-input v-model="formData.reportTime" placeholder="请输入何时要报告" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="送检数量" prop="testCount">
              <el-input v-model="formData.testCount" placeholder="如：疑似6份、死亡1份" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="到样数量" prop="arrivedCount">
              <el-input-number v-model="formData.arrivedCount" :min="0" style="width: 100%" />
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
          <el-col :span="24">
            <el-form-item label="耳标号" prop="earTagNo">
              <el-input
                v-model="formData.earTagNo"
                type="textarea"
                :rows="2"
                placeholder="请输入耳标号，多个耳标号可换行或用逗号分隔"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="送达方式" prop="deliveryMethod">
              <el-select v-model="formData.deliveryMethod" placeholder="请选择" style="width: 100%">
                <el-option v-for="item in deliveryMethodOptions" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="送检日期" prop="submitDate">
              <el-date-picker
                v-model="formData.submitDate"
                type="date"
                placeholder="选择日期"
                value-format="YYYY-MM-DD"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="检测单位" prop="testUnit">
              <el-input v-model="formData.testUnit" placeholder="请输入检测单位" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="牧户名" prop="farmerName">
              <el-input v-model="formData.farmerName" placeholder="请输入牧户名" />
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

        <!-- 签字确认 -->
        <div class="form-section" style="margin-top: 20px;">
          <div class="form-section-title">签字确认</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="送检人签字" prop="staffSign">
                <SignaturePad v-model="formData.staffSign" :width="300" :height="120" placeholder="送检人签字" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="接收人签字" prop="farmerSign">
                <SignaturePad v-model="formData.farmerSign" :width="300" :height="120" placeholder="接收人签字" />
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
    <el-dialog v-model="detailDialogVisible" title="送检记录详情" width="700px">
      <div class="detail-content" v-if="currentRow">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="编号">{{ currentRow.submitNo || '-' }}</el-descriptions-item>
          <el-descriptions-item label="业务员">{{ currentRow.operator || '-' }}</el-descriptions-item>
          <el-descriptions-item label="送样人">{{ currentRow.sender || '-' }}</el-descriptions-item>
          <el-descriptions-item label="苏木">{{ currentRow.township || '-' }}</el-descriptions-item>
          <el-descriptions-item label="嘎查">{{ currentRow.village || '-' }}</el-descriptions-item>
          <el-descriptions-item label="委托单位">{{ currentRow.clientUnit || '-' }}</el-descriptions-item>
          <el-descriptions-item label="送检单位">{{ currentRow.submitUnit }}</el-descriptions-item>
          <el-descriptions-item label="地址">{{ currentRow.address || '-' }}</el-descriptions-item>
          <el-descriptions-item label="联系方式">{{ currentRow.phone || '-' }}</el-descriptions-item>
          <el-descriptions-item label="样品种类">{{ currentRow.sampleType || '-' }}</el-descriptions-item>
          <el-descriptions-item label="品种类备注">{{ currentRow.sampleRemark || '-' }}</el-descriptions-item>
          <el-descriptions-item label="何时要报告">{{ currentRow.reportTime || '-' }}</el-descriptions-item>
          <el-descriptions-item label="送检数量">{{ currentRow.testCount }}</el-descriptions-item>
          <el-descriptions-item label="到样数量">{{ currentRow.arrivedCount || '-' }}</el-descriptions-item>
          <el-descriptions-item label="检测项目">{{ currentRow.testProject }}</el-descriptions-item>
          <el-descriptions-item label="耳标号" :span="2">{{ currentRow.earTagNo || '-' }}</el-descriptions-item>
          <el-descriptions-item label="送达方式">{{ currentRow.deliveryMethod || '-' }}</el-descriptions-item>
          <el-descriptions-item label="送检日期">{{ currentRow.submitDate }}</el-descriptions-item>
          <el-descriptions-item label="检测单位">{{ currentRow.testUnit || '-' }}</el-descriptions-item>
          <el-descriptions-item label="牧户名">{{ currentRow.farmerName || '-' }}</el-descriptions-item>
          <el-descriptions-item label="备注" :span="2">{{ currentRow.remark || '-' }}</el-descriptions-item>
        </el-descriptions>

        <!-- 签字确认 -->
        <div class="detail-section" style="margin-top: 20px;">
          <div class="detail-section-title">签字确认</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <div class="sign-label">送检人签字：</div>
              <div class="sign-image">
                <img v-if="currentRow.staffSign" :src="currentRow.staffSign" alt="送检人签字" />
                <span v-else class="no-sign">未签字</span>
              </div>
            </el-col>
            <el-col :span="12">
              <div class="sign-label">接收人签字：</div>
              <div class="sign-image">
                <img v-if="currentRow.farmerSign" :src="currentRow.farmerSign" alt="接收人签字" />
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
  '马鼻疽',
  '马传贫',
  '其他'
]

const sampleTypeOptions = [
  '全血',
  '组织',
  '血清',
  '环境拭子',
  '羊鼻拭子/咽拭子'
]

const deliveryMethodOptions = ['快递', '专车']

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

// 搜索表单
const searchForm = reactive({
  year: '',
  submitUnit: ''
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
    submitNo: '202547',
    operator: '闫文清',
    sender: '乃日格其',
    township: '乌里雅斯太镇',
    village: '巴彦哈日阿图嘎查',
    clientUnit: '苏尼特左旗动物疫病预防控制中心',
    submitUnit: '巴彦乌拉苏木巴彦塔拉嘎查',
    address: '乌里雅斯太镇XX路XX号',
    phone: '13800138001',
    sampleType: '血清',
    sampleRemark: '牛血清样品',
    reportTime: '3个工作日内',
    testCount: '疑似6份、死亡1份',
    arrivedCount: 7,
    testProject: '口蹄疫血清学检测',
    earTagNo: '15XXXX00001\n15XXXX00002\n15XXXX00003',
    deliveryMethod: '快递',
    submitDate: '2025-03-20',
    testUnit: '盟中心疫控',
    farmerName: '李明',
    remark: '运费到付，检测费自费'
  },
  {
    id: 2,
    submitNo: '202548',
    operator: '唐龙',
    sender: '鹏飞',
    township: '萨麦苏木',
    village: '萨如拉塔拉嘎查',
    clientUnit: '萨麦苏木政府',
    submitUnit: '萨麦苏木兽医站',
    address: '萨麦苏木政府所在地',
    phone: '13900139002',
    sampleType: '全血',
    sampleRemark: '',
    reportTime: '5个工作日内',
    testCount: '常规监测30份',
    arrivedCount: 30,
    testProject: '布病集中检测',
    earTagNo: '',
    deliveryMethod: '专车',
    submitDate: '2025-03-18',
    testUnit: '三方检测',
    farmerName: '赵六',
    remark: ''
  },
  {
    id: 3,
    submitNo: '202549',
    operator: '闫文清',
    sender: '乃日格其',
    township: '道特淖尔镇',
    village: '巴彦温都尔嘎查',
    clientUnit: '道特淖尔镇政府',
    submitUnit: '道特淖尔镇兽医站',
    address: '道特淖尔镇中心',
    phone: '13700137003',
    sampleType: '羊鼻拭子/咽拭子',
    sampleRemark: '疑似病例样品',
    reportTime: '紧急，当日出结果',
    testCount: '疑似10份',
    arrivedCount: 10,
    testProject: '小反刍病原学检测',
    earTagNo: '15XXXX00010\n15XXXX00011',
    deliveryMethod: '快递',
    submitDate: '2025-03-15',
    testUnit: '盟中心疫控',
    farmerName: '陈静',
    remark: '附表采样单2份'
  }
])

// 表单相关
const formDialogVisible = ref(false)
const formRef = ref(null)
const isEdit = ref(false)
const formData = reactive({
  id: null,
  submitNo: '',
  operator: '',
  sender: '',
  township: '',
  village: '',
  clientUnit: '',
  submitUnit: '',
  address: '',
  phone: '',
  sampleType: '',
  sampleRemark: '',
  reportTime: '',
  testCount: '',
  arrivedCount: null,
  testProject: '',
  earTagNo: '',
  deliveryMethod: '',
  submitDate: '',
  testUnit: '',
  farmerName: '',
  remark: '',
  staffSign: '',
  farmerSign: ''
})

const formRules = {
  township: [{ required: true, message: '请选择苏木', trigger: 'change' }],
  village: [{ required: true, message: '请选择嘎查', trigger: 'change' }],
  submitUnit: [{ required: true, message: '请输入送检单位', trigger: 'blur' }],
  phone: [{ required: true, message: '请输入联系方式', trigger: 'blur' }],
  sampleType: [{ required: true, message: '请选择样品种类', trigger: 'change' }],
  testCount: [{ required: true, message: '请输入送检数量', trigger: 'blur' }],
  testProject: [{ required: true, message: '请选择检测项目', trigger: 'change' }],
  submitDate: [{ required: true, message: '请选择送检日期', trigger: 'change' }],
  deliveryMethod: [{ required: true, message: '请选择送达方式', trigger: 'change' }],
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
  searchForm.submitUnit = ''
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
  formData.submitNo = ''
  formData.operator = ''
  formData.sender = ''
  formData.township = ''
  formData.village = ''
  formData.clientUnit = ''
  formData.submitUnit = ''
  formData.address = ''
  formData.phone = ''
  formData.sampleType = ''
  formData.sampleRemark = ''
  formData.reportTime = ''
  formData.testCount = ''
  formData.arrivedCount = null
  formData.testProject = ''
  formData.earTagNo = ''
  formData.deliveryMethod = ''
  formData.submitDate = ''
  formData.testUnit = ''
  formData.farmerName = ''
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
