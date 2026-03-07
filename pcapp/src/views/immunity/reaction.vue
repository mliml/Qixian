<template>
  <div class="page-container">
    <div class="page-header">
      <h2>副反应鉴定表</h2>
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
          <el-form-item label="时间">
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
        <el-table-column prop="farmerName" label="畜主姓名" min-width="80" />
        <el-table-column prop="animalType" label="畜种" width="80" align="center">
          <template #default="{ row }">
            {{ getAnimalTypeLabel(row.animalType) }}
          </template>
        </el-table-column>
        <el-table-column prop="medicine" label="疫苗名称" min-width="120" />
        <el-table-column prop="deathTime" label="死亡时间" width="120" align="center" />
        <el-table-column prop="abortionTime" label="流产时间" width="120" align="center" />
        <el-table-column prop="estimatedValue" label="评估金额(万元)" width="120" align="right">
          <template #default="{ row }">
            {{ row.estimatedValue ? row.estimatedValue.toFixed(2) : '-' }}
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
      :title="isEdit ? '编辑免疫副反应鉴定表' : '新增免疫副反应鉴定表'"
      width="900px"
      :close-on-click-modal="false"
    >
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="130px">
        <!-- 基本信息 -->
        <div class="form-section">
          <div class="form-section-title">基本信息</div>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="制表单位" prop="reportUnit">
                <el-input v-model="formData.reportUnit" placeholder="请输入制表单位" />
              </el-form-item>
            </el-col>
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
              <el-form-item label="嘎查村落" prop="village">
                <el-select v-model="formData.village" placeholder="请选择嘎查村落" style="width: 100%">
                  <el-option v-for="item in villageOptions" :key="item" :label="item" :value="item" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="畜主姓名" prop="farmerName">
                <el-input v-model="formData.farmerName" placeholder="请输入畜主姓名" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="地址" prop="address">
                <el-input v-model="formData.address" placeholder="请输入地址" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="畜主电话" prop="ownerPhone">
                <el-input v-model="formData.ownerPhone" placeholder="请输入畜主电话" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 动物信息 -->
        <div class="form-section">
          <div class="form-section-title">动物信息</div>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="畜种" prop="animalType">
                <el-select v-model="formData.animalType" placeholder="请选择畜种" style="width: 100%">
                  <el-option v-for="item in animalTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="品种" prop="breed">
                <el-input v-model="formData.breed" placeholder="请输入品种" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="岁（月）龄" prop="age">
                <el-input v-model="formData.age" placeholder="请输入岁（月）龄" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="动物评估金额(万元)" prop="estimatedValue" label-width="160px">
                <el-input-number v-model="formData.estimatedValue" :min="0" :precision="2" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 药品信息 -->
        <div class="form-section">
          <div class="form-section-title">药品信息</div>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="疫苗名称" prop="medicine">
                <el-select
                  v-model="formData.medicine"
                  filterable
                  allow-create
                  placeholder="请选择或输入疫苗名称"
                  style="width: 100%"
                >
                  <el-option v-for="item in medicineOptions" :key="item" :label="item" :value="item" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="生产厂家" prop="manufacturer">
                <el-input v-model="formData.manufacturer" placeholder="请输入生产厂家" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="疫苗批号" prop="batchNo">
                <el-input v-model="formData.batchNo" placeholder="请输入疫苗批号" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="注射计量" prop="dosage">
                <el-input v-model="formData.dosage" placeholder="请输入注射计量" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="免疫时间" prop="immuneTime">
                <el-date-picker v-model="formData.immuneTime" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 副反应情况 -->
        <div class="form-section">
          <div class="form-section-title">副反应情况</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="死亡时间" prop="deathTime">
                <el-date-picker v-model="formData.deathTime" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="流产时间" prop="abortionTime">
                <el-date-picker v-model="formData.abortionTime" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item label="临床症状" prop="symptoms">
                <el-input v-model="formData.symptoms" type="textarea" :rows="3" placeholder="请输入临床症状" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item label="病理解剖" prop="pathology">
                <el-input v-model="formData.pathology" type="textarea" :rows="3" placeholder="请输入病理解剖情况" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item label="鉴定结果" prop="conclusion">
                <el-input v-model="formData.conclusion" type="textarea" :rows="3" placeholder="请输入鉴定结果" />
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
              <el-form-item label="畜主签字" prop="ownerSign">
                <SignaturePad v-model="formData.ownerSign" :width="300" :height="120" placeholder="畜主签字" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="防疫员签字" prop="staffSign">
                <SignaturePad v-model="formData.staffSign" :width="300" :height="120" placeholder="防疫员签字" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="畜主电话" prop="ownerPhone">
                <el-input v-model="formData.ownerPhone" placeholder="请输入畜主电话" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="防疫员电话" prop="staffPhone">
                <el-input v-model="formData.staffPhone" placeholder="请输入防疫员电话" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="鉴定人签字" prop="appraiserSign">
                <SignaturePad v-model="formData.appraiserSign" :width="300" :height="120" placeholder="鉴定人签字" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="鉴定日期" prop="appraisalDate">
                <el-date-picker v-model="formData.appraisalDate" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="负责人签字" prop="leaderSign">
                <SignaturePad v-model="formData.leaderSign" :width="300" :height="120" placeholder="负责人签字" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="苏木镇场章" prop="sumuStamp">
                <el-input v-model="formData.sumuStamp" placeholder="请输入苏木镇场章" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="负责人日期" prop="leaderDate">
                <el-date-picker v-model="formData.leaderDate" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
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
    <el-dialog v-model="detailDialogVisible" title="免疫副反应鉴定表详情" width="800px">
      <div class="detail-content" v-if="currentRow">
        <!-- 基本信息 -->
        <div class="detail-section">
          <div class="detail-section-title">基本信息</div>
          <el-descriptions :column="3" border>
            <el-descriptions-item label="制表单位">{{ currentRow.reportUnit || '-' }}</el-descriptions-item>
            <el-descriptions-item label="苏木乡镇">{{ currentRow.township }}</el-descriptions-item>
            <el-descriptions-item label="嘎查村落">{{ currentRow.village }}</el-descriptions-item>
            <el-descriptions-item label="畜主姓名">{{ currentRow.farmerName }}</el-descriptions-item>
            <el-descriptions-item label="地址">{{ currentRow.address || '-' }}</el-descriptions-item>
            <el-descriptions-item label="畜主电话">{{ currentRow.ownerPhone || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 动物信息 -->
        <div class="detail-section">
          <div class="detail-section-title">动物信息</div>
          <el-descriptions :column="3" border>
            <el-descriptions-item label="畜种">{{ getAnimalTypeLabel(currentRow.animalType) }}</el-descriptions-item>
            <el-descriptions-item label="品种">{{ currentRow.breed || '-' }}</el-descriptions-item>
            <el-descriptions-item label="岁（月）龄">{{ currentRow.age || '-' }}</el-descriptions-item>
            <el-descriptions-item label="动物评估金额(万元)">{{ currentRow.estimatedValue ? currentRow.estimatedValue + ' 万元' : '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 药品信息 -->
        <div class="detail-section">
          <div class="detail-section-title">药品信息</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="疫苗名称">{{ currentRow.medicine }}</el-descriptions-item>
            <el-descriptions-item label="生产厂家">{{ currentRow.manufacturer || '-' }}</el-descriptions-item>
            <el-descriptions-item label="疫苗批号">{{ currentRow.batchNo || '-' }}</el-descriptions-item>
            <el-descriptions-item label="注射计量">{{ currentRow.dosage || '-' }}</el-descriptions-item>
            <el-descriptions-item label="免疫时间">{{ currentRow.immuneTime || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 副反应情况 -->
        <div class="detail-section">
          <div class="detail-section-title">副反应情况</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="死亡时间">{{ currentRow.deathTime || '-' }}</el-descriptions-item>
            <el-descriptions-item label="流产时间">{{ currentRow.abortionTime || '-' }}</el-descriptions-item>
            <el-descriptions-item label="临床症状" :span="2">{{ currentRow.symptoms || '-' }}</el-descriptions-item>
            <el-descriptions-item label="病理解剖" :span="2">{{ currentRow.pathology || '-' }}</el-descriptions-item>
            <el-descriptions-item label="鉴定结果" :span="2">{{ currentRow.conclusion || '-' }}</el-descriptions-item>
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
              <div class="sign-block">
                <div class="sign-label">畜主签字：</div>
                <div class="sign-image">
                  <img v-if="currentRow.ownerSign" :src="currentRow.ownerSign" alt="畜主签字" />
                  <span v-else class="no-sign">未签字</span>
                </div>
                <div class="sign-info">畜主电话：{{ currentRow.ownerPhone || '-' }}</div>
              </div>
            </el-col>
            <el-col :span="12">
              <div class="sign-block">
                <div class="sign-label">防疫员签字：</div>
                <div class="sign-image">
                  <img v-if="currentRow.staffSign" :src="currentRow.staffSign" alt="防疫员签字" />
                  <span v-else class="no-sign">未签字</span>
                </div>
                <div class="sign-info">防疫员电话：{{ currentRow.staffPhone || '-' }}</div>
              </div>
            </el-col>
          </el-row>
          <el-row :gutter="20" style="margin-top: 15px;">
            <el-col :span="12">
              <div class="sign-block">
                <div class="sign-label">鉴定人签字：</div>
                <div class="sign-image">
                  <img v-if="currentRow.appraiserSign" :src="currentRow.appraiserSign" alt="鉴定人签字" />
                  <span v-else class="no-sign">未签字</span>
                </div>
                <div class="sign-info">鉴定日期：{{ currentRow.appraisalDate || '-' }}</div>
              </div>
            </el-col>
            <el-col :span="12">
              <div class="sign-block">
                <div class="sign-label">负责人签字：</div>
                <div class="sign-image">
                  <img v-if="currentRow.leaderSign" :src="currentRow.leaderSign" alt="负责人签字" />
                  <span v-else class="no-sign">未签字</span>
                </div>
                <div class="sign-info">苏木镇场章：{{ currentRow.sumuStamp || '-' }}</div>
                <div class="sign-info">负责人日期：{{ currentRow.leaderDate || '-' }}</div>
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
  dateRange: []
})

// 分页
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(30)
const loading = ref(false)

// 表格数据
const tableData = ref([
  {
    id: 1,
    reportUnit: '苏尼特左旗动物疫病预防控制中心',
    township: '乌里雅斯太镇',
    village: '巴彦哈日阿图嘎查',
    farmerName: '巴特尔',
    address: '乌里雅斯太镇巴彦哈日阿图嘎查东侧',
    ownerPhone: '13800138001',
    animalType: 'cattle',
    breed: '西门塔尔牛',
    age: '3岁',
    estimatedValue: 1.5,
    medicine: '口蹄疫O型灭活疫苗',
    manufacturer: 'XX生物制品公司',
    batchNo: '202503001',
    dosage: '2ml',
    immuneTime: '2025-03-10',
    deathTime: '2025-03-15',
    abortionTime: '',
    symptoms: '注射部位肿胀，体温升高至41.5℃，精神萎靡，食欲下降',
    pathology: '肺部充血，肝脏肿大，心肌有出血点',
    conclusion: '确认为疫苗副反应导致死亡',
    photos: [],
    staffSign: '',
    staffPhone: '15800158001',
    ownerSign: '',
    appraiserSign: '',
    appraisalDate: '2025-03-20',
    leaderSign: '',
    sumuStamp: '乌里雅斯太镇',
    leaderDate: '2025-03-20'
  },
  {
    id: 2,
    reportUnit: '苏尼特左旗动物疫病预防控制中心',
    township: '萨麦苏木',
    village: '萨如拉塔拉嘎查',
    farmerName: '阿古达木',
    address: '萨麦苏木萨如拉塔拉嘎查北侧',
    ownerPhone: '13900139002',
    animalType: 'sheep',
    breed: '苏尼特羊',
    age: '2岁',
    estimatedValue: 0.8,
    medicine: '小反刍兽疫活疫苗',
    manufacturer: 'YY生物技术公司',
    batchNo: '202503002',
    dosage: '1ml',
    immuneTime: '2025-03-12',
    deathTime: '',
    abortionTime: '2025-03-18',
    symptoms: '注射后24小时出现流产症状，精神萎靡',
    pathology: '',
    conclusion: '疑似疫苗副反应导致流产，待进一步鉴定',
    photos: [],
    staffSign: '',
    staffPhone: '15800158002',
    ownerSign: '',
    appraiserSign: '',
    appraisalDate: '2025-03-22',
    leaderSign: '',
    sumuStamp: '萨麦苏木',
    leaderDate: '2025-03-22'
  },
  {
    id: 3,
    reportUnit: '苏尼特左旗动物疫病预防控制中心',
    township: '道特淖尔镇',
    village: '巴彦温都尔嘎查',
    farmerName: '乌力吉',
    address: '道特淖尔镇巴彦温都尔嘎查西侧',
    ownerPhone: '13700137003',
    animalType: 'cattle',
    breed: '蒙古牛',
    age: '4岁',
    estimatedValue: 2.0,
    medicine: '布鲁氏菌病活疫苗(S2株)',
    manufacturer: 'ZZ制药厂',
    batchNo: '202503003',
    dosage: '2ml',
    immuneTime: '2025-03-13',
    deathTime: '2025-03-17',
    abortionTime: '',
    symptoms: '注射后4小时出现严重过敏反应，呼吸困难，口鼻流沫',
    pathology: '气管及支气管充血，肺部水肿',
    conclusion: '确认为疫苗过敏反应导致急性死亡',
    photos: [],
    staffSign: '',
    staffPhone: '15800158003',
    ownerSign: '',
    appraiserSign: '',
    appraisalDate: '2025-03-21',
    leaderSign: '',
    sumuStamp: '道特淖尔镇',
    leaderDate: '2025-03-21'
  }
])

// 表单相关
const formDialogVisible = ref(false)
const formRef = ref(null)
const isEdit = ref(false)
const formData = reactive({
  id: null,
  reportUnit: '',
  township: '',
  village: '',
  farmerName: '',
  address: '',
  ownerPhone: '',
  animalType: '',
  breed: '',
  age: '',
  estimatedValue: null,
  medicine: '',
  manufacturer: '',
  batchNo: '',
  dosage: '',
  immuneTime: '',
  deathTime: '',
  abortionTime: '',
  symptoms: '',
  pathology: '',
  conclusion: '',
  photos: [],
  staffSign: '',
  staffPhone: '',
  ownerSign: '',
  appraiserSign: '',
  appraisalDate: '',
  leaderSign: '',
  sumuStamp: '',
  leaderDate: ''
})

const formRules = {
  township: [{ required: true, message: '请选择苏木乡镇', trigger: 'change' }],
  village: [{ required: true, message: '请选择嘎查村落', trigger: 'change' }],
  farmerName: [{ required: true, message: '请输入畜主姓名', trigger: 'blur' }],
  ownerPhone: [{ required: true, message: '请输入畜主电话', trigger: 'blur' }],
  animalType: [{ required: true, message: '请选择畜种', trigger: 'change' }],
  medicine: [{ required: true, message: '请选择或输入疫苗名称', trigger: 'change' }],
  staffSign: [{ required: true, message: '请签名', trigger: 'change' }],
  ownerSign: [{ required: true, message: '请签名', trigger: 'change' }],
  appraiserSign: [{ required: true, message: '请签名', trigger: 'change' }],
  leaderSign: [{ required: true, message: '请签名', trigger: 'change' }]
}

// 详情相关
const detailDialogVisible = ref(false)
const currentRow = ref(null)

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
  formData.reportUnit = ''
  formData.township = ''
  formData.village = ''
  formData.farmerName = ''
  formData.address = ''
  formData.ownerPhone = ''
  formData.animalType = ''
  formData.breed = ''
  formData.age = ''
  formData.estimatedValue = null
  formData.medicine = ''
  formData.manufacturer = ''
  formData.batchNo = ''
  formData.dosage = ''
  formData.immuneTime = ''
  formData.deathTime = ''
  formData.abortionTime = ''
  formData.symptoms = ''
  formData.pathology = ''
  formData.conclusion = ''
  formData.photos = []
  formData.staffSign = ''
  formData.staffPhone = ''
  formData.ownerSign = ''
  formData.appraiserSign = ''
  formData.appraisalDate = ''
  formData.leaderSign = ''
  formData.sumuStamp = ''
  formData.leaderDate = ''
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

  .sign-block {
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
      margin-bottom: 8px;

      img {
        max-width: 100%;
        max-height: 100px;
      }

      .no-sign {
        color: #c0c4cc;
        font-size: 14px;
      }
    }

    .sign-info {
      font-size: 13px;
      color: #606266;
      margin-bottom: 4px;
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
