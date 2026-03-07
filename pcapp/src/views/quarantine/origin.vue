<template>
  <div class="page-container">
    <div class="page-header">
      <h2>动物产地检疫工作情况日汇总表</h2>
    </div>

    <div class="table-container">
      <!-- 搜索筛选区 -->
      <div class="search-form">
        <el-form :inline="true" :model="searchForm">
          <el-form-item label="检疫日期">
            <el-date-picker
              v-model="searchForm.dateRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="YYYY-MM-DD"
              style="width: 260px"
            />
          </el-form-item>
          <el-form-item label="检疫机构">
            <el-input v-model="searchForm.orgName" placeholder="请输入机构名称" style="width: 260px" />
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
      <el-table :data="tableData" style="width: 100%" v-loading="loading" border>
        <el-table-column prop="owner" label="畜主" width="100" />
        <el-table-column prop="declarationNo" label="申报单编号" width="140" />
        <el-table-column prop="animalType" label="动物种类" width="100" />
        <el-table-column prop="quarantineCount" label="检疫数量" width="90" align="center" />
        <el-table-column prop="quarantinePlace" label="检疫地点" width="120" show-overflow-tooltip />
        <el-table-column prop="qualifiedCount" label="合格数" width="80" align="center" />
        <el-table-column prop="certificateNo" label="《动物检疫合格证明》编号" width="200" show-overflow-tooltip />
        <el-table-column prop="unqualifiedCount" label="不合格数" width="80" align="center" />
        <el-table-column prop="treatmentNoticeNo" label="《检疫处理通知单》编号" width="200" show-overflow-tooltip />
        <el-table-column prop="destination" label="目的地" width="120" show-overflow-tooltip />
        <el-table-column prop="vehicleNo" label="运载工具牌号" width="120" />
        <el-table-column prop="vetName" label="官方兽医姓名" width="120" />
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
      :title="isEdit ? '编辑产地检疫记录' : '新增产地检疫记录'"
      width="800px"
      :close-on-click-modal="false"
    >
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="160px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="畜主" prop="owner">
              <el-input v-model="formData.owner" placeholder="请输入畜主" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="申报单编号" prop="declarationNo">
              <el-input v-model="formData.declarationNo" placeholder="请输入申报单编号" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="动物种类" prop="animalType">
              <el-select v-model="formData.animalType" placeholder="请选择动物种类" style="width: 100%">
                <el-option v-for="item in animalTypeOptions" :key="item" :label="item" :value="item" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="检疫数量" prop="quarantineCount">
              <el-input-number v-model="formData.quarantineCount" :min="0" style="width: 100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="检疫地点" prop="quarantinePlace">
              <el-input v-model="formData.quarantinePlace" placeholder="请输入检疫地点" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="合格数" prop="qualifiedCount">
              <el-input-number v-model="formData.qualifiedCount" :min="0" style="width: 100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="检疫合格证明编号" prop="certificateNo">
              <el-input v-model="formData.certificateNo" placeholder="请输入《动物检疫合格证明》编号" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="不合格数" prop="unqualifiedCount">
              <el-input-number v-model="formData.unqualifiedCount" :min="0" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="目的地" prop="destination">
              <el-input v-model="formData.destination" placeholder="请输入目的地" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="检疫处理通知单编号" prop="treatmentNoticeNo">
              <el-input v-model="formData.treatmentNoticeNo" placeholder="请输入《检疫处理通知单》编号" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="运载工具牌号" prop="vehicleNo">
              <el-input v-model="formData.vehicleNo" placeholder="请输入运载工具牌号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="官方兽医姓名" prop="vetName">
              <el-input v-model="formData.vetName" placeholder="请输入官方兽医姓名" />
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
    <el-dialog v-model="detailDialogVisible" title="产地检疫详情" width="700px">
      <div class="detail-content" v-if="currentRow">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="畜主">{{ currentRow.owner }}</el-descriptions-item>
          <el-descriptions-item label="申报单编号">{{ currentRow.declarationNo }}</el-descriptions-item>
          <el-descriptions-item label="动物种类">{{ currentRow.animalType }}</el-descriptions-item>
          <el-descriptions-item label="检疫数量">{{ currentRow.quarantineCount }}</el-descriptions-item>
          <el-descriptions-item label="检疫地点">{{ currentRow.quarantinePlace }}</el-descriptions-item>
          <el-descriptions-item label="合格数">{{ currentRow.qualifiedCount }}</el-descriptions-item>
          <el-descriptions-item label="《动物检疫合格证明》编号" :span="2">{{ currentRow.certificateNo || '-' }}</el-descriptions-item>
          <el-descriptions-item label="不合格数">{{ currentRow.unqualifiedCount }}</el-descriptions-item>
          <el-descriptions-item label="目的地">{{ currentRow.destination || '-' }}</el-descriptions-item>
          <el-descriptions-item label="《检疫处理通知单》编号" :span="2">{{ currentRow.treatmentNoticeNo || '-' }}</el-descriptions-item>
          <el-descriptions-item label="运载工具牌号">{{ currentRow.vehicleNo || '-' }}</el-descriptions-item>
          <el-descriptions-item label="官方兽医姓名">{{ currentRow.vetName }}</el-descriptions-item>
          <el-descriptions-item label="备注" :span="2">{{ currentRow.remark || '-' }}</el-descriptions-item>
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

// 动物种类选项
const animalTypeOptions = ['牛', '羊', '猪', '马', '骆驼', '家禽', '其他']

// 搜索表单
const searchForm = reactive({
  dateRange: [],
  orgName: '苏尼特左旗动物卫生监督所'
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
    owner: '巴特尔',
    declarationNo: 'SB2025030001',
    animalType: '牛',
    quarantineCount: 30,
    quarantinePlace: '乌里雅斯太镇',
    qualifiedCount: 28,
    certificateNo: 'JYHG-150525-2025-0001',
    unqualifiedCount: 2,
    treatmentNoticeNo: 'CLTZ-150525-2025-0001',
    destination: '锡林浩特市',
    vehicleNo: '蒙H·12345',
    vetName: '张建国',
    remark: ''
  },
  {
    id: 2,
    owner: '阿古达木',
    declarationNo: 'SB2025030002',
    animalType: '羊',
    quarantineCount: 200,
    quarantinePlace: '萨麦苏木',
    qualifiedCount: 200,
    certificateNo: 'JYHG-150525-2025-0002',
    unqualifiedCount: 0,
    treatmentNoticeNo: '',
    destination: '二连浩特市',
    vehicleNo: '蒙H·67890',
    vetName: '李明',
    remark: '春季集中出栏'
  },
  {
    id: 3,
    owner: '苏和',
    declarationNo: 'SB2025030003',
    animalType: '马',
    quarantineCount: 5,
    quarantinePlace: '嘎达布其镇',
    qualifiedCount: 5,
    certificateNo: 'JYHG-150525-2025-0003',
    unqualifiedCount: 0,
    treatmentNoticeNo: '',
    destination: '呼和浩特市',
    vehicleNo: '蒙H·11223',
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
  owner: '',
  declarationNo: '',
  animalType: '',
  quarantineCount: null,
  quarantinePlace: '',
  qualifiedCount: null,
  certificateNo: '',
  unqualifiedCount: null,
  treatmentNoticeNo: '',
  destination: '',
  vehicleNo: '',
  vetName: '',
  remark: ''
})

const formRules = {
  owner: [{ required: true, message: '请输入畜主', trigger: 'blur' }],
  declarationNo: [{ required: true, message: '请输入申报单编号', trigger: 'blur' }],
  animalType: [{ required: true, message: '请选择动物种类', trigger: 'change' }],
  quarantineCount: [{ required: true, message: '请输入检疫数量', trigger: 'blur' }],
  quarantinePlace: [{ required: true, message: '请输入检疫地点', trigger: 'blur' }],
  vetName: [{ required: true, message: '请输入官方兽医姓名', trigger: 'blur' }]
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
  searchForm.dateRange = []
  searchForm.orgName = '苏尼特左旗动物卫生监督所'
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
  Object.keys(formData).forEach(key => {
    formData[key] = key === 'quarantineCount' || key === 'qualifiedCount' || key === 'unqualifiedCount' ? null : ''
  })
  formData.id = null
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
