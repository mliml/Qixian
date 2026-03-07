<template>
  <div class="page-container">
    <div class="page-header">
      <h2>屠宰检疫工作情况日记录表</h2>
    </div>

    <div class="table-container">
      <!-- 搜索筛选区 -->
      <div class="search-form">
        <el-form :inline="true" :model="searchForm">
          <el-form-item label="检疫日期">
            <el-date-picker
              v-model="searchForm.date"
              type="date"
              placeholder="选择日期"
              value-format="YYYY-MM-DD"
              style="width: 160px"
            />
          </el-form-item>
          <el-form-item label="检疫机构">
            <el-input v-model="searchForm.orgName" placeholder="请输入机构名称" style="width: 260px" />
          </el-form-item>
          <el-form-item label="屠宰场">
            <el-select v-model="searchForm.slaughterhouse" placeholder="请选择" clearable style="width: 200px">
              <el-option v-for="item in slaughterhouseOptions" :key="item" :label="item" :value="item" />
            </el-select>
          </el-form-item>
          <el-form-item label="屠宰动物种类">
            <el-select v-model="searchForm.animalType" placeholder="请选择" clearable style="width: 120px">
              <el-option v-for="item in animalTypeOptions" :key="item" :label="item" :value="item" />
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

      <!-- 数据表格（多级表头） -->
      <el-table :data="tableData" style="width: 100%" v-loading="loading" border>
        <el-table-column prop="applicant" label="申报人" width="100" />
        <el-table-column prop="origin" label="产地" width="120" show-overflow-tooltip />
        <el-table-column prop="entryCount" label="入场数量" width="100" align="center" />
        <el-table-column label="入场监督查验">
          <el-table-column prop="clinicalStatus" label="临床情况" width="100" show-overflow-tooltip />
          <el-table-column prop="hasTag" label="是否佩戴规定的畜禽标识" width="100" align="center" />
          <el-table-column prop="recycledCertNo" label="回收《动物检疫合格证明》编号" width="200" show-overflow-tooltip />
        </el-table-column>
        <el-table-column label="宰前检查">
          <el-table-column prop="preQualified" label="合格数" width="80" align="center" />
          <el-table-column prop="preUnqualified" label="不合格数" width="80" align="center" />
        </el-table-column>
        <el-table-column label="同步检疫">
          <el-table-column prop="syncQualified" label="合格数" width="80" align="center" />
          <el-table-column prop="issuedCertNo" label="出具《动物检疫合格证明》编号" width="200" show-overflow-tooltip />
          <el-table-column prop="syncUnqualified" label="不合格并处理数" width="100" align="center" />
        </el-table-column>
        <el-table-column prop="vetName" label="官方兽医名字" width="120" />
        <el-table-column prop="remark" label="备注" min-width="150" show-overflow-tooltip />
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
      :title="isEdit ? '编辑屠宰检疫记录' : '新增屠宰检疫记录'"
      width="800px"
      :close-on-click-modal="false"
    >
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="160px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="申报人" prop="applicant">
              <el-input v-model="formData.applicant" placeholder="请输入申报人" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="产地" prop="origin">
              <el-input v-model="formData.origin" placeholder="请输入产地" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="入场数量" prop="entryCount">
              <el-input-number v-model="formData.entryCount" :min="0" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="临床情况" prop="clinicalStatus">
              <el-input v-model="formData.clinicalStatus" placeholder="请输入临床情况" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="是否佩戴畜禽标识" prop="hasTag">
              <el-radio-group v-model="formData.hasTag">
                <el-radio label="是">是</el-radio>
                <el-radio label="否">否</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="回收证明编号" prop="recycledCertNo">
              <el-input v-model="formData.recycledCertNo" placeholder="请输入回收证明编号" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider content-position="left">宰前检查</el-divider>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="合格数" prop="preQualified">
              <el-input-number v-model="formData.preQualified" :min="0" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="不合格数" prop="preUnqualified">
              <el-input-number v-model="formData.preUnqualified" :min="0" style="width: 100%" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider content-position="left">同步检疫</el-divider>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="合格数" prop="syncQualified">
              <el-input-number v-model="formData.syncQualified" :min="0" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="不合格并处理数" prop="syncUnqualified">
              <el-input-number v-model="formData.syncUnqualified" :min="0" style="width: 100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="出具证明编号" prop="issuedCertNo">
              <el-input v-model="formData.issuedCertNo" placeholder="请输入出具《动物检疫合格证明》编号" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider />
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="官方兽医名字" prop="vetName">
              <el-input v-model="formData.vetName" placeholder="请输入官方兽医名字" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="备注" prop="remark">
              <el-input v-model="formData.remark" placeholder="请输入备注" />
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
    <el-dialog v-model="detailDialogVisible" title="屠宰检疫详情" width="700px">
      <div class="detail-content" v-if="currentRow">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="申报人">{{ currentRow.applicant }}</el-descriptions-item>
          <el-descriptions-item label="产地">{{ currentRow.origin }}</el-descriptions-item>
          <el-descriptions-item label="入场数量">{{ currentRow.entryCount }}</el-descriptions-item>
          <el-descriptions-item label="临床情况">{{ currentRow.clinicalStatus || '-' }}</el-descriptions-item>
          <el-descriptions-item label="是否佩戴畜禽标识">{{ currentRow.hasTag }}</el-descriptions-item>
          <el-descriptions-item label="回收证明编号">{{ currentRow.recycledCertNo || '-' }}</el-descriptions-item>
        </el-descriptions>

        <div class="detail-section">
          <div class="section-title">宰前检查</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="合格数">{{ currentRow.preQualified }}</el-descriptions-item>
            <el-descriptions-item label="不合格数">{{ currentRow.preUnqualified }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <div class="detail-section">
          <div class="section-title">同步检疫</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="合格数">{{ currentRow.syncQualified }}</el-descriptions-item>
            <el-descriptions-item label="不合格并处理数">{{ currentRow.syncUnqualified }}</el-descriptions-item>
            <el-descriptions-item label="出具《动物检疫合格证明》编号" :span="2">{{ currentRow.issuedCertNo || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <el-descriptions :column="2" border style="margin-top: 16px">
          <el-descriptions-item label="官方兽医名字">{{ currentRow.vetName }}</el-descriptions-item>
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

// 选项数据
const animalTypeOptions = ['牛', '羊', '猪', '马', '骆驼', '家禽', '其他']
const slaughterhouseOptions = [
  '苏尼特左旗肉联厂',
  '额吉淖尔镇定点屠宰场',
  '道特淖尔镇畜禽屠宰点',
  '满都胡宝拉格镇屠宰场'
]

// 搜索表单
const searchForm = reactive({
  date: '',
  orgName: '苏尼特左旗动物卫生监督所',
  slaughterhouse: '',
  animalType: ''
})

// 分页
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(3)
const loading = ref(false)

// 表格数据
const tableData = ref([
  {
    id: 1,
    applicant: '苏尼特左旗肉联厂',
    origin: '乌里雅斯太镇',
    entryCount: 50,
    clinicalStatus: '正常',
    hasTag: '是',
    recycledCertNo: 'JYHG-150525-2025-0101',
    preQualified: 48,
    preUnqualified: 2,
    syncQualified: 48,
    issuedCertNo: 'TZHG-150525-2025-0001',
    syncUnqualified: 0,
    vetName: '张建国',
    remark: ''
  },
  {
    id: 2,
    applicant: '额吉淖尔镇定点屠宰场',
    origin: '萨麦苏木',
    entryCount: 120,
    clinicalStatus: '正常',
    hasTag: '是',
    recycledCertNo: 'JYHG-150525-2025-0102',
    preQualified: 120,
    preUnqualified: 0,
    syncQualified: 118,
    issuedCertNo: 'TZHG-150525-2025-0002',
    syncUnqualified: 2,
    vetName: '李明',
    remark: '羊肉加工出口批次'
  },
  {
    id: 3,
    applicant: '道特淖尔镇畜禽屠宰点',
    origin: '道特淖尔镇',
    entryCount: 30,
    clinicalStatus: '正常',
    hasTag: '是',
    recycledCertNo: 'JYHG-150525-2025-0103',
    preQualified: 30,
    preUnqualified: 0,
    syncQualified: 30,
    issuedCertNo: 'TZHG-150525-2025-0003',
    syncUnqualified: 0,
    vetName: '王志强',
    remark: ''
  }
])

// 表单相关
const formDialogVisible = ref(false)
const formRef = ref(null)
const isEdit = ref(false)
const formData = reactive({
  id: null,
  applicant: '',
  origin: '',
  entryCount: null,
  clinicalStatus: '',
  hasTag: '是',
  recycledCertNo: '',
  preQualified: null,
  preUnqualified: null,
  syncQualified: null,
  issuedCertNo: '',
  syncUnqualified: null,
  vetName: '',
  remark: ''
})

const formRules = {
  applicant: [{ required: true, message: '请输入申报人', trigger: 'blur' }],
  origin: [{ required: true, message: '请输入产地', trigger: 'blur' }],
  entryCount: [{ required: true, message: '请输入入场数量', trigger: 'blur' }],
  hasTag: [{ required: true, message: '请选择是否佩戴标识', trigger: 'change' }],
  vetName: [{ required: true, message: '请输入官方兽医名字', trigger: 'blur' }]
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
  searchForm.date = ''
  searchForm.orgName = '苏尼特左旗动物卫生监督所'
  searchForm.slaughterhouse = ''
  searchForm.animalType = ''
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
        const newItem = { ...formData, id: Date.now() }
        tableData.value.unshift(newItem)
        ElMessage.success('新增成功')
      }
      formDialogVisible.value = false
    }
  })
}

// 重置表单
const resetForm = () => {
  const numberFields = ['entryCount', 'preQualified', 'preUnqualified', 'syncQualified', 'syncUnqualified']
  Object.keys(formData).forEach(key => {
    if (key === 'id') formData[key] = null
    else if (key === 'hasTag') formData[key] = '是'
    else if (numberFields.includes(key)) formData[key] = null
    else formData[key] = ''
  })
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

.detail-section {
  margin-top: 16px;

  .section-title {
    font-size: 14px;
    font-weight: bold;
    color: #303133;
    margin-bottom: 10px;
    padding-bottom: 8px;
    border-bottom: 1px solid #ebeef5;
  }
}
</style>
