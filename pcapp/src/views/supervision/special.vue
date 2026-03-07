<template>
  <div class="page-container">
    <div class="page-header">
      <h2>专项流调</h2>
    </div>

    <div class="table-container">
      <el-tabs v-model="activeTab">
        <!-- Tab 1: 流调表 -->
        <el-tab-pane label="流调表" name="survey">
          <!-- 搜索筛选区 -->
          <div class="search-form">
            <el-form :inline="true" :model="surveySearch">
              <el-form-item label="年份">
                <el-select v-model="surveySearch.year" placeholder="请选择" clearable style="width: 100px">
                  <el-option v-for="item in yearOptions" :key="item" :label="item" :value="item" />
                </el-select>
              </el-form-item>
              <el-form-item label="苏木乡镇">
                <el-select v-model="surveySearch.township" placeholder="请选择" clearable>
                  <el-option-group label="镇">
                    <el-option v-for="item in townOptions" :key="item" :label="item" :value="item" />
                  </el-option-group>
                  <el-option-group label="苏木">
                    <el-option v-for="item in sumuOptions" :key="item" :label="item" :value="item" />
                  </el-option-group>
                </el-select>
              </el-form-item>
              <el-form-item label="嘎查">
                <el-select v-model="surveySearch.village" placeholder="请选择" clearable>
                  <el-option v-for="item in villageOptions" :key="item" :label="item" :value="item" />
                </el-select>
              </el-form-item>
              <el-form-item label="日期范围">
                <el-date-picker
                  v-model="surveySearch.dateRange"
                  type="daterange"
                  range-separator="至"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                  value-format="YYYY-MM-DD"
                />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleSurveySearch">
                  <el-icon><Search /></el-icon>查询
                </el-button>
                <el-button @click="handleSurveyReset">
                  <el-icon><Refresh /></el-icon>重置
                </el-button>
              </el-form-item>
            </el-form>
          </div>

          <!-- 操作按钮 -->
          <div class="table-toolbar">
            <el-button type="primary" @click="handleSurveyAdd">
              <el-icon><Plus /></el-icon>新增流调
            </el-button>
            <el-button type="success" @click="handleExport">
              <el-icon><Download /></el-icon>导出
            </el-button>
          </div>

          <!-- 数据表格 -->
          <el-table :data="surveyTableData" style="width: 100%" v-loading="surveyLoading">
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
                <el-button type="primary" link size="small" @click="handleSurveyView(row)">查看</el-button>
                <el-button type="primary" link size="small" @click="handleSurveyEdit(row)">编辑</el-button>
                <el-button type="danger" link size="small" @click="handleSurveyDelete(row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>

          <!-- 分页 -->
          <div class="pagination-container">
            <el-pagination
              v-model:current-page="surveyCurrentPage"
              v-model:page-size="surveyPageSize"
              :page-sizes="[10, 20, 50, 100]"
              :total="surveyTotal"
              layout="total, sizes, prev, pager, next, jumper"
              @size-change="(val) => { surveyPageSize = val; handleSurveySearch() }"
              @current-change="(val) => { surveyCurrentPage = val }"
            />
          </div>
        </el-tab-pane>

        <!-- Tab 2: 采样表 -->
        <el-tab-pane label="采样表" name="sampling">
          <!-- 搜索筛选区 -->
          <div class="search-form">
            <el-form :inline="true" :model="samplingSearch">
              <el-form-item label="年份">
                <el-select v-model="samplingSearch.year" placeholder="请选择" clearable style="width: 100px">
                  <el-option v-for="item in yearOptions" :key="item" :label="item" :value="item" />
                </el-select>
              </el-form-item>
              <el-form-item label="苏木乡镇">
                <el-select v-model="samplingSearch.township" placeholder="请选择" clearable>
                  <el-option-group label="镇">
                    <el-option v-for="item in townOptions" :key="item" :label="item" :value="item" />
                  </el-option-group>
                  <el-option-group label="苏木">
                    <el-option v-for="item in sumuOptions" :key="item" :label="item" :value="item" />
                  </el-option-group>
                </el-select>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleSamplingSearch">
                  <el-icon><Search /></el-icon>查询
                </el-button>
                <el-button @click="handleSamplingReset">
                  <el-icon><Refresh /></el-icon>重置
                </el-button>
              </el-form-item>
            </el-form>
          </div>

          <!-- 操作按钮 -->
          <div class="table-toolbar">
            <el-button type="primary" @click="handleSamplingAdd">
              <el-icon><Plus /></el-icon>新增采样记录
            </el-button>
            <el-button type="success" @click="handleExport">
              <el-icon><Download /></el-icon>导出
            </el-button>
          </div>

          <!-- 采样表格 -->
          <el-table :data="samplingTableData" style="width: 100%" v-loading="samplingLoading">
            <el-table-column prop="township" label="苏木乡镇" min-width="100" />
            <el-table-column prop="village" label="嘎查" min-width="100" />
            <el-table-column prop="farmName" label="场名" min-width="100" />
            <el-table-column prop="stockCount" label="存栏数量" width="90" align="right" />
            <el-table-column prop="sampleCount" label="采样数量" width="90" align="right" />
            <el-table-column prop="siteType" label="场点类型" width="90" />
            <el-table-column prop="sampler" label="采样人" min-width="80" />
            <el-table-column prop="sampleTime" label="采样时间" width="110" align="center" />
            <el-table-column label="操作" width="150" fixed="right" align="center">
              <template #default="{ row }">
                <el-button type="primary" link size="small" @click="handleSamplingView(row)">查看</el-button>
                <el-button type="primary" link size="small" @click="handleSamplingEdit(row)">编辑</el-button>
                <el-button type="danger" link size="small" @click="handleSamplingDelete(row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>

          <!-- 分页 -->
          <div class="pagination-container">
            <el-pagination
              v-model:current-page="samplingCurrentPage"
              v-model:page-size="samplingPageSize"
              :page-sizes="[10, 20, 50, 100]"
              :total="samplingTotal"
              layout="total, sizes, prev, pager, next, jumper"
              @size-change="(val) => { samplingPageSize = val; handleSamplingSearch() }"
              @current-change="(val) => { samplingCurrentPage = val }"
            />
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>

    <!-- ========== 流调表 对话框 ========== -->
    <!-- 新增/编辑 -->
    <el-dialog
      v-model="surveyFormVisible"
      :title="surveyIsEdit ? '编辑专项流调记录' : '新增专项流调记录'"
      width="900px"
      :close-on-click-modal="false"
    >
      <el-form ref="surveyFormRef" :model="surveyForm" :rules="surveyFormRules" label-width="100px">
        <!-- 基本信息 -->
        <div class="form-section">
          <div class="form-section-title">基本信息</div>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="填报单位" prop="reportUnit">
                <el-input v-model="surveyForm.reportUnit" placeholder="请输入填报单位" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="填表人" prop="reporter">
                <el-input v-model="surveyForm.reporter" placeholder="请输入填表人" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="审核人" prop="reviewer">
                <el-input v-model="surveyForm.reviewer" placeholder="请输入审核人" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="联系电话" prop="phone">
                <el-input v-model="surveyForm.phone" placeholder="请输入联系电话" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="日期" prop="reportDate">
                <el-date-picker v-model="surveyForm.reportDate" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="苏木乡镇" prop="township">
                <el-select v-model="surveyForm.township" placeholder="请选择苏木乡镇" style="width: 100%">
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
                <el-select v-model="surveyForm.village" placeholder="请选择嘎查" style="width: 100%">
                  <el-option v-for="item in villageOptions" :key="item" :label="item" :value="item" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="牧户" prop="farmerName">
                <el-input v-model="surveyForm.farmerName" placeholder="请输入牧户" />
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
                <el-input-number v-model="surveyForm.cattleCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="羊" prop="sheepCount">
                <el-input-number v-model="surveyForm.sheepCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="骆驼" prop="camelCount">
                <el-input-number v-model="surveyForm.camelCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="马" prop="horseCount">
                <el-input-number v-model="surveyForm.horseCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="6">
              <el-form-item label="犬" prop="dogCount">
                <el-input-number v-model="surveyForm.dogCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="鸡" prop="chickenCount">
                <el-input-number v-model="surveyForm.chickenCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="鸭" prop="duckCount">
                <el-input-number v-model="surveyForm.duckCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="鹅" prop="gooseCount">
                <el-input-number v-model="surveyForm.gooseCount" :min="0" style="width: 100%" />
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
                <el-switch v-model="surveyForm.foreignCattle" active-text="有" inactive-text="无" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="外来羊" prop="foreignSheep">
                <el-switch v-model="surveyForm.foreignSheep" active-text="有" inactive-text="无" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="其他外来动物" prop="foreignOther">
                <el-input v-model="surveyForm.foreignOther" placeholder="请输入其他外来动物" />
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
                <el-checkbox-group v-model="surveyForm.diseaseTypes">
                  <el-checkbox v-for="item in diseaseTypeOptions" :key="item" :label="item">{{ item }}</el-checkbox>
                </el-checkbox-group>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="发病数量" prop="sickCount">
                <el-input-number v-model="surveyForm.sickCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="病死数量" prop="deathCount">
                <el-input-number v-model="surveyForm.deathCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item label="备注" prop="remark">
                <el-input v-model="surveyForm.remark" type="textarea" :rows="3" placeholder="请输入备注" />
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
                <SignaturePad v-model="surveyForm.staffSign" :width="300" :height="120" placeholder="调查员签字" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="被调查人签字" prop="farmerSign">
                <SignaturePad v-model="surveyForm.farmerSign" :width="300" :height="120" placeholder="被调查人签字" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
      </el-form>
      <template #footer>
        <el-button @click="surveyFormVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSurveySubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 流调详情 -->
    <el-dialog v-model="surveyDetailVisible" title="专项流调记录详情" width="800px">
      <div class="detail-content" v-if="surveyCurrentRow">
        <div class="detail-section">
          <div class="detail-section-title">基本信息</div>
          <el-descriptions :column="3" border>
            <el-descriptions-item label="填报单位">{{ surveyCurrentRow.reportUnit || '-' }}</el-descriptions-item>
            <el-descriptions-item label="填表人">{{ surveyCurrentRow.reporter || '-' }}</el-descriptions-item>
            <el-descriptions-item label="审核人">{{ surveyCurrentRow.reviewer || '-' }}</el-descriptions-item>
            <el-descriptions-item label="联系电话">{{ surveyCurrentRow.phone || '-' }}</el-descriptions-item>
            <el-descriptions-item label="日期">{{ surveyCurrentRow.reportDate || '-' }}</el-descriptions-item>
            <el-descriptions-item label="苏木乡镇">{{ surveyCurrentRow.township || '-' }}</el-descriptions-item>
            <el-descriptions-item label="嘎查">{{ surveyCurrentRow.village || '-' }}</el-descriptions-item>
            <el-descriptions-item label="牧户">{{ surveyCurrentRow.farmerName || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>
        <div class="detail-section">
          <div class="detail-section-title">存栏数</div>
          <el-descriptions :column="4" border>
            <el-descriptions-item label="牛">{{ surveyCurrentRow.cattleCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="羊">{{ surveyCurrentRow.sheepCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="骆驼">{{ surveyCurrentRow.camelCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="马">{{ surveyCurrentRow.horseCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="犬">{{ surveyCurrentRow.dogCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="鸡">{{ surveyCurrentRow.chickenCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="鸭">{{ surveyCurrentRow.duckCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="鹅">{{ surveyCurrentRow.gooseCount ?? '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>
        <div class="detail-section">
          <div class="detail-section-title">外来动物情况</div>
          <el-descriptions :column="3" border>
            <el-descriptions-item label="外来牛">{{ surveyCurrentRow.foreignCattle ? '有' : '无' }}</el-descriptions-item>
            <el-descriptions-item label="外来羊">{{ surveyCurrentRow.foreignSheep ? '有' : '无' }}</el-descriptions-item>
            <el-descriptions-item label="其他外来动物">{{ surveyCurrentRow.foreignOther || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>
        <div class="detail-section">
          <div class="detail-section-title">疫情情况</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="疫情类型" :span="2">{{ surveyCurrentRow.diseaseTypes?.join('、') || '-' }}</el-descriptions-item>
            <el-descriptions-item label="发病数量">{{ surveyCurrentRow.sickCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="病死数量">{{ surveyCurrentRow.deathCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="备注" :span="2">{{ surveyCurrentRow.remark || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>
        <div class="detail-section">
          <div class="detail-section-title">签字确认</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <div class="sign-label">调查员签字：</div>
              <div class="sign-image">
                <img v-if="surveyCurrentRow.staffSign" :src="surveyCurrentRow.staffSign" alt="调查员签字" />
                <span v-else class="no-sign">未签字</span>
              </div>
            </el-col>
            <el-col :span="12">
              <div class="sign-label">被调查人签字：</div>
              <div class="sign-image">
                <img v-if="surveyCurrentRow.farmerSign" :src="surveyCurrentRow.farmerSign" alt="被调查人签字" />
                <span v-else class="no-sign">未签字</span>
              </div>
            </el-col>
          </el-row>
        </div>
      </div>
      <template #footer>
        <el-button @click="surveyDetailVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <!-- ========== 采样表 对话框 ========== -->
    <!-- 新增/编辑 -->
    <el-dialog
      v-model="samplingFormVisible"
      :title="samplingIsEdit ? '编辑采样记录' : '新增采样记录'"
      width="950px"
      :close-on-click-modal="false"
    >
      <el-form ref="samplingFormRef" :model="samplingForm" :rules="samplingFormRules" label-width="110px">
        <!-- 基本信息 -->
        <div class="form-section">
          <div class="form-section-title">基本信息</div>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="苏木乡镇" prop="township">
                <el-select v-model="samplingForm.township" placeholder="请选择" style="width: 100%">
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
                <el-select v-model="samplingForm.village" placeholder="请选择" style="width: 100%">
                  <el-option v-for="item in villageOptions" :key="item" :label="item" :value="item" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="场名" prop="farmName">
                <el-input v-model="samplingForm.farmName" placeholder="请输入场名" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="6">
              <el-form-item label="存栏数量" prop="stockCount">
                <el-input-number v-model="samplingForm.stockCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="采样数量" prop="sampleCount">
                <el-input-number v-model="samplingForm.sampleCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="流调数" prop="surveyCount">
                <el-input-number v-model="samplingForm.surveyCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="联系电话" prop="phone">
                <el-input v-model="samplingForm.phone" placeholder="请输入" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="场点类型" prop="siteType">
                <el-radio-group v-model="samplingForm.siteType">
                  <el-radio label="规模场">规模场</el-radio>
                  <el-radio label="散养户">散养户</el-radio>
                  <el-radio label="其他">其他</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="动物品种" prop="animalBreed">
                <el-input v-model="samplingForm.animalBreed" placeholder="请输入动物品种" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 动物种类 -->
        <div class="form-section">
          <div class="form-section-title">动物种类</div>
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item label="动物种类" prop="animalTypes">
                <el-checkbox-group v-model="samplingForm.animalTypes">
                  <el-checkbox v-for="item in animalTypeOptions" :key="item" :label="item">{{ item }}</el-checkbox>
                </el-checkbox-group>
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 免疫与定位 -->
        <div class="form-section">
          <div class="form-section-title">免疫与定位</div>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="免疫档案" prop="immuneRecord">
                <el-radio-group v-model="samplingForm.immuneRecord">
                  <el-radio label="有">有</el-radio>
                  <el-radio label="无">无</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="经度" prop="longitude">
                <el-input v-model="samplingForm.longitude" placeholder="请输入经度" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="纬度" prop="latitude">
                <el-input v-model="samplingForm.latitude" placeholder="请输入纬度" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 免疫情况（第一组） -->
        <div class="form-section">
          <div class="form-section-title">免疫情况（一）</div>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="疫苗名称" prop="vaccine1Name">
                <el-input v-model="samplingForm.vaccine1Name" placeholder="请输入疫苗名称" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="免疫时间" prop="vaccine1Time">
                <el-date-picker v-model="samplingForm.vaccine1Time" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="免疫剂量" prop="vaccine1Dose">
                <el-input v-model="samplingForm.vaccine1Dose" placeholder="请输入免疫剂量" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="接种途径" prop="vaccine1Route">
                <el-input v-model="samplingForm.vaccine1Route" placeholder="请输入接种途径" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="疫苗批号" prop="vaccine1Batch">
                <el-input v-model="samplingForm.vaccine1Batch" placeholder="请输入疫苗批号" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="生产厂家" prop="vaccine1Manufacturer">
                <el-input v-model="samplingForm.vaccine1Manufacturer" placeholder="请输入生产厂家" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 免疫情况（第二组） -->
        <div class="form-section">
          <div class="form-section-title">免疫情况（二）</div>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="疫苗名称" prop="vaccine2Name">
                <el-input v-model="samplingForm.vaccine2Name" placeholder="请输入疫苗名称" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="免疫时间" prop="vaccine2Time">
                <el-date-picker v-model="samplingForm.vaccine2Time" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="免疫剂量" prop="vaccine2Dose">
                <el-input v-model="samplingForm.vaccine2Dose" placeholder="请输入免疫剂量" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="接种途径" prop="vaccine2Route">
                <el-input v-model="samplingForm.vaccine2Route" placeholder="请输入接种途径" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="疫苗批号" prop="vaccine2Batch">
                <el-input v-model="samplingForm.vaccine2Batch" placeholder="请输入疫苗批号" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="生产厂家" prop="vaccine2Manufacturer">
                <el-input v-model="samplingForm.vaccine2Manufacturer" placeholder="请输入生产厂家" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 地区与调运 -->
        <div class="form-section">
          <div class="form-section-title">地区与调运</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="地区类型" prop="areaType">
                <el-radio-group v-model="samplingForm.areaType">
                  <el-radio label="核心区">核心区</el-radio>
                  <el-radio label="保护区">保护区</el-radio>
                  <el-radio label="强化监测区">强化监测区</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="牲畜调运情况" prop="transportStatus">
                <el-radio-group v-model="samplingForm.transportStatus">
                  <el-radio label="自繁自养">自繁自养</el-radio>
                  <el-radio label="调入">调入</el-radio>
                  <el-radio label="调出">调出</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 样品采集情况 -->
        <div class="form-section">
          <div class="form-section-title">样品采集情况</div>
          <el-table :data="samplingForm.samples" style="width: 100%" border>
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column prop="animalAge" label="畜龄" width="100">
              <template #default="{ row }">
                <el-input v-model="row.animalAge" placeholder="畜龄" size="small" />
              </template>
            </el-table-column>
            <el-table-column prop="earTag" label="耳标号" width="120">
              <template #default="{ row }">
                <el-input v-model="row.earTag" placeholder="耳标号" size="small" />
              </template>
            </el-table-column>
            <el-table-column prop="species" label="种类" width="100">
              <template #default="{ row }">
                <el-input v-model="row.species" placeholder="种类" size="small" />
              </template>
            </el-table-column>
            <el-table-column prop="sampleInfo" label="样品信息" min-width="250">
              <template #default="{ row }">
                <el-checkbox-group v-model="row.sampleInfo" size="small">
                  <el-checkbox v-for="item in sampleInfoOptions" :key="item" :label="item">{{ item }}</el-checkbox>
                </el-checkbox-group>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="80" align="center">
              <template #default="{ $index }">
                <el-button type="danger" link size="small" @click="removeSampleRow($index)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
          <el-button type="primary" link @click="addSampleRow" style="margin-top: 10px">
            <el-icon><Plus /></el-icon>添加一行
          </el-button>
        </div>

        <!-- 签字信息 -->
        <div class="form-section">
          <div class="form-section-title">签字信息</div>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="采样人" prop="sampler">
                <el-input v-model="samplingForm.sampler" placeholder="请输入采样人" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="养殖户主" prop="owner">
                <el-input v-model="samplingForm.owner" placeholder="请输入养殖户主" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="采样时间" prop="sampleTime">
                <el-date-picker v-model="samplingForm.sampleTime" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
      </el-form>
      <template #footer>
        <el-button @click="samplingFormVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSamplingSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 采样详情 -->
    <el-dialog v-model="samplingDetailVisible" title="采样记录详情" width="900px">
      <div class="detail-content" v-if="samplingCurrentRow">
        <div class="detail-section">
          <div class="detail-section-title">基本信息</div>
          <el-descriptions :column="3" border>
            <el-descriptions-item label="苏木乡镇">{{ samplingCurrentRow.township || '-' }}</el-descriptions-item>
            <el-descriptions-item label="嘎查">{{ samplingCurrentRow.village || '-' }}</el-descriptions-item>
            <el-descriptions-item label="场名">{{ samplingCurrentRow.farmName || '-' }}</el-descriptions-item>
            <el-descriptions-item label="存栏数量">{{ samplingCurrentRow.stockCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="采样数量">{{ samplingCurrentRow.sampleCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="流调数">{{ samplingCurrentRow.surveyCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="联系电话">{{ samplingCurrentRow.phone || '-' }}</el-descriptions-item>
            <el-descriptions-item label="场点类型">{{ samplingCurrentRow.siteType || '-' }}</el-descriptions-item>
            <el-descriptions-item label="动物品种">{{ samplingCurrentRow.animalBreed || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>
        <div class="detail-section">
          <div class="detail-section-title">动物种类</div>
          <el-descriptions :column="1" border>
            <el-descriptions-item label="动物种类">{{ samplingCurrentRow.animalTypes?.join('、') || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>
        <div class="detail-section">
          <div class="detail-section-title">免疫与定位</div>
          <el-descriptions :column="3" border>
            <el-descriptions-item label="免疫档案">{{ samplingCurrentRow.immuneRecord || '-' }}</el-descriptions-item>
            <el-descriptions-item label="经度">{{ samplingCurrentRow.longitude || '-' }}</el-descriptions-item>
            <el-descriptions-item label="纬度">{{ samplingCurrentRow.latitude || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>
        <div class="detail-section">
          <div class="detail-section-title">免疫情况（一）</div>
          <el-descriptions :column="3" border>
            <el-descriptions-item label="疫苗名称">{{ samplingCurrentRow.vaccine1Name || '-' }}</el-descriptions-item>
            <el-descriptions-item label="免疫时间">{{ samplingCurrentRow.vaccine1Time || '-' }}</el-descriptions-item>
            <el-descriptions-item label="免疫剂量">{{ samplingCurrentRow.vaccine1Dose || '-' }}</el-descriptions-item>
            <el-descriptions-item label="接种途径">{{ samplingCurrentRow.vaccine1Route || '-' }}</el-descriptions-item>
            <el-descriptions-item label="疫苗批号">{{ samplingCurrentRow.vaccine1Batch || '-' }}</el-descriptions-item>
            <el-descriptions-item label="生产厂家">{{ samplingCurrentRow.vaccine1Manufacturer || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>
        <div class="detail-section">
          <div class="detail-section-title">免疫情况（二）</div>
          <el-descriptions :column="3" border>
            <el-descriptions-item label="疫苗名称">{{ samplingCurrentRow.vaccine2Name || '-' }}</el-descriptions-item>
            <el-descriptions-item label="免疫时间">{{ samplingCurrentRow.vaccine2Time || '-' }}</el-descriptions-item>
            <el-descriptions-item label="免疫剂量">{{ samplingCurrentRow.vaccine2Dose || '-' }}</el-descriptions-item>
            <el-descriptions-item label="接种途径">{{ samplingCurrentRow.vaccine2Route || '-' }}</el-descriptions-item>
            <el-descriptions-item label="疫苗批号">{{ samplingCurrentRow.vaccine2Batch || '-' }}</el-descriptions-item>
            <el-descriptions-item label="生产厂家">{{ samplingCurrentRow.vaccine2Manufacturer || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>
        <div class="detail-section">
          <div class="detail-section-title">地区与调运</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="地区类型">{{ samplingCurrentRow.areaType || '-' }}</el-descriptions-item>
            <el-descriptions-item label="牲畜调运情况">{{ samplingCurrentRow.transportStatus || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>
        <div class="detail-section" v-if="samplingCurrentRow.samples?.length">
          <div class="detail-section-title">样品采集情况</div>
          <el-table :data="samplingCurrentRow.samples" style="width: 100%" border>
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column prop="animalAge" label="畜龄" width="100" />
            <el-table-column prop="earTag" label="耳标号" width="120" />
            <el-table-column prop="species" label="种类" width="100" />
            <el-table-column prop="sampleInfo" label="样品信息" min-width="200">
              <template #default="{ row }">
                {{ row.sampleInfo?.join('、') || '-' }}
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="detail-section">
          <div class="detail-section-title">签字信息</div>
          <el-descriptions :column="3" border>
            <el-descriptions-item label="采样人">{{ samplingCurrentRow.sampler || '-' }}</el-descriptions-item>
            <el-descriptions-item label="养殖户主">{{ samplingCurrentRow.owner || '-' }}</el-descriptions-item>
            <el-descriptions-item label="采样时间">{{ samplingCurrentRow.sampleTime || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>
      </div>
      <template #footer>
        <el-button @click="samplingDetailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import SignaturePad from '@/components/SignaturePad.vue'

// Tab
const activeTab = ref('survey')

// ========== 公共数据字典 ==========
const townOptions = [
  '乌里雅斯太镇', '道特淖尔镇', '嘎达布其镇', '额吉淖尔镇', '满都胡宝拉格镇'
]
const sumuOptions = [
  '萨麦苏木', '呼热图淖尔苏木', '嘎海乐苏木', '阿拉坦合力苏木'
]
const villageOptions = [
  '恩格尔社区', '达日罕社区', '宝拉格社区', '舒盖图社区',
  '巴彦哈日阿图嘎查', '萨如拉塔拉嘎查', '巴彦温都尔嘎查', '奈日木德勒嘎查',
  '乌兰格日勒嘎查', '巴彦淖尔嘎查', '巴彦杭盖嘎查', '达日罕嘎查'
]
const diseaseTypeOptions = ['口蹄疫', '禽流感', '布病', '小反刍', '非洲猪瘟', '羊痘（山羊/绵羊痘）', '牛结节性皮肤病', '狂犬病', '羊五联', '炭疽', '猪瘟', '新城疫', '牛结核病', '伪狂犬病', '棘球蚴病', '马传贫', '马鼻疽', '沙门氏菌马流产', '羊传染性胸膜肺炎', '其他']
const animalTypeOptions = ['牛', '奶牛', '种牛', '羊', '种羊', '猪', '马', '骆驼', '禽', '犬', '其他']
const sampleInfoOptions = ['血清', '全血', '组织', '拭子', '奶样', '其他']

const currentYear = new Date().getFullYear()
const yearOptions = Array.from({ length: 10 }, (_, i) => currentYear - i)

// ========== 流调表 ==========
const surveySearch = reactive({ year: '', township: '', village: '', dateRange: [] })
const surveyCurrentPage = ref(1)
const surveyPageSize = ref(10)
const surveyTotal = ref(100)
const surveyLoading = ref(false)

const surveyTableData = ref([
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
    cattleCount: 30, sheepCount: 120, camelCount: 5, horseCount: 3,
    dogCount: 2, chickenCount: 0, duckCount: 0, gooseCount: 0,
    foreignCattle: false, foreignSheep: false, foreignOther: '',
    diseaseTypes: [],
    sickCount: 0, deathCount: 0,
    remark: '牲畜健康状况良好，无异常',
    staffSign: '', farmerSign: ''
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
    cattleCount: 15, sheepCount: 200, camelCount: 10, horseCount: 5,
    dogCount: 3, chickenCount: 20, duckCount: 0, gooseCount: 0,
    foreignCattle: true, foreignSheep: true, foreignOther: '',
    diseaseTypes: ['口蹄疫', '布病'],
    sickCount: 3, deathCount: 1,
    remark: '发现疑似口蹄疫症状，已上报处理',
    staffSign: '', farmerSign: ''
  }
])

const surveyFormVisible = ref(false)
const surveyFormRef = ref(null)
const surveyIsEdit = ref(false)
const surveyDetailVisible = ref(false)
const surveyCurrentRow = ref(null)

const surveyForm = reactive({
  id: null,
  reportUnit: '', reporter: '', reviewer: '', phone: '', reportDate: '',
  township: '', village: '', farmerName: '',
  cattleCount: null, sheepCount: null, camelCount: null, horseCount: null,
  dogCount: null, chickenCount: null, duckCount: null, gooseCount: null,
  foreignCattle: false, foreignSheep: false, foreignOther: '',
  diseaseTypes: [],
  sickCount: null, deathCount: null, remark: '',
  staffSign: '', farmerSign: ''
})

const surveyFormRules = {
  reporter: [{ required: true, message: '请输入填表人', trigger: 'blur' }],
  reportDate: [{ required: true, message: '请选择日期', trigger: 'change' }],
  village: [{ required: true, message: '请选择嘎查', trigger: 'change' }],
  farmerName: [{ required: true, message: '请输入牧户', trigger: 'blur' }],
  staffSign: [{ required: true, message: '请签名', trigger: 'change' }],
  farmerSign: [{ required: true, message: '请签名', trigger: 'change' }]
}

const resetSurveyForm = () => {
  surveyForm.id = null
  surveyForm.reportUnit = ''
  surveyForm.reporter = ''
  surveyForm.reviewer = ''
  surveyForm.phone = ''
  surveyForm.reportDate = ''
  surveyForm.township = ''
  surveyForm.village = ''
  surveyForm.farmerName = ''
  surveyForm.cattleCount = null
  surveyForm.sheepCount = null
  surveyForm.camelCount = null
  surveyForm.horseCount = null
  surveyForm.dogCount = null
  surveyForm.chickenCount = null
  surveyForm.duckCount = null
  surveyForm.gooseCount = null
  surveyForm.foreignCattle = false
  surveyForm.foreignSheep = false
  surveyForm.foreignOther = ''
  surveyForm.diseaseTypes = []
  surveyForm.sickCount = null
  surveyForm.deathCount = null
  surveyForm.remark = ''
  surveyForm.staffSign = ''
  surveyForm.farmerSign = ''
}

const handleSurveySearch = () => { surveyCurrentPage.value = 1 }
const handleSurveyReset = () => {
  surveySearch.year = ''
  surveySearch.township = ''
  surveySearch.village = ''
  surveySearch.dateRange = []
  handleSurveySearch()
}

const handleSurveyAdd = () => {
  surveyIsEdit.value = false
  resetSurveyForm()
  surveyFormVisible.value = true
}

const handleSurveyEdit = (row) => {
  surveyIsEdit.value = true
  Object.assign(surveyForm, { ...row, diseaseTypes: row.diseaseTypes ? [...row.diseaseTypes] : [] })
  surveyFormVisible.value = true
}

const handleSurveyView = (row) => {
  surveyCurrentRow.value = row
  surveyDetailVisible.value = true
}

const handleSurveyDelete = (row) => {
  ElMessageBox.confirm('确定要删除该记录吗？', '提示', {
    confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning'
  }).then(() => {
    const idx = surveyTableData.value.findIndex(i => i.id === row.id)
    if (idx > -1) surveyTableData.value.splice(idx, 1)
    ElMessage.success('删除成功')
  }).catch(() => {})
}

const handleSurveySubmit = () => {
  surveyFormRef.value.validate((valid) => {
    if (valid) {
      if (surveyIsEdit.value) {
        const idx = surveyTableData.value.findIndex(i => i.id === surveyForm.id)
        if (idx > -1) surveyTableData.value[idx] = { ...surveyForm }
        ElMessage.success('更新成功')
      } else {
        surveyTableData.value.unshift({ ...surveyForm, id: Date.now() })
        ElMessage.success('新增成功')
      }
      surveyFormVisible.value = false
    }
  })
}

// ========== 采样表 ==========
const samplingSearch = reactive({ year: '', township: '' })
const samplingCurrentPage = ref(1)
const samplingPageSize = ref(10)
const samplingTotal = ref(50)
const samplingLoading = ref(false)

const samplingTableData = ref([
  {
    id: 1,
    township: '乌里雅斯太镇',
    village: '巴彦哈日阿图嘎查',
    farmName: '巴特尔牧场',
    stockCount: 150,
    sampleCount: 30,
    surveyCount: 1,
    phone: '13800138001',
    siteType: '散养户',
    animalBreed: '苏尼特羊',
    animalTypes: ['羊', '牛'],
    immuneRecord: '有',
    longitude: '113.6534',
    latitude: '43.9825',
    vaccine1Name: '口蹄疫O型灭活疫苗',
    vaccine1Time: '2024-03-01',
    vaccine1Dose: '1ml',
    vaccine1Route: '肌肉注射',
    vaccine1Batch: '202401A',
    vaccine1Manufacturer: '中牧实业',
    vaccine2Name: '',
    vaccine2Time: '',
    vaccine2Dose: '',
    vaccine2Route: '',
    vaccine2Batch: '',
    vaccine2Manufacturer: '',
    areaType: '核心区',
    transportStatus: '自繁自养',
    samples: [
      { animalAge: '2岁', earTag: 'SN20220001', species: '羊', sampleInfo: ['血清'] },
      { animalAge: '3岁', earTag: 'SN20210015', species: '羊', sampleInfo: ['血清', '全血'] }
    ],
    sampler: '张三',
    owner: '巴特尔',
    sampleTime: '2024-03-15'
  },
  {
    id: 2,
    township: '萨麦苏木',
    village: '萨如拉塔拉嘎查',
    farmName: '阿古达木养殖场',
    stockCount: 250,
    sampleCount: 50,
    surveyCount: 2,
    phone: '13800138002',
    siteType: '规模场',
    animalBreed: '西门塔尔牛',
    animalTypes: ['牛', '奶牛'],
    immuneRecord: '有',
    longitude: '113.2145',
    latitude: '44.1253',
    vaccine1Name: '口蹄疫O型灭活疫苗',
    vaccine1Time: '2024-02-15',
    vaccine1Dose: '2ml',
    vaccine1Route: '肌肉注射',
    vaccine1Batch: '202401B',
    vaccine1Manufacturer: '中牧实业',
    vaccine2Name: 'A19布病活疫苗',
    vaccine2Time: '2024-02-20',
    vaccine2Dose: '1ml',
    vaccine2Route: '皮下注射',
    vaccine2Batch: '202401C',
    vaccine2Manufacturer: '金宇保灵',
    areaType: '保护区',
    transportStatus: '调入',
    samples: [
      { animalAge: '4岁', earTag: 'CN20200102', species: '牛', sampleInfo: ['血清', '奶样'] },
      { animalAge: '2岁', earTag: 'CN20220045', species: '牛', sampleInfo: ['血清'] },
      { animalAge: '3岁', earTag: 'CN20210078', species: '奶牛', sampleInfo: ['血清', '奶样'] }
    ],
    sampler: '李四',
    owner: '阿古达木',
    sampleTime: '2024-03-10'
  }
])

const samplingFormVisible = ref(false)
const samplingFormRef = ref(null)
const samplingIsEdit = ref(false)
const samplingDetailVisible = ref(false)
const samplingCurrentRow = ref(null)

const samplingForm = reactive({
  id: null,
  township: '', village: '', farmName: '',
  stockCount: null, sampleCount: null, surveyCount: null,
  phone: '', siteType: '', animalBreed: '',
  animalTypes: [],
  immuneRecord: '', longitude: '', latitude: '',
  vaccine1Name: '', vaccine1Time: '', vaccine1Dose: '', vaccine1Route: '', vaccine1Batch: '', vaccine1Manufacturer: '',
  vaccine2Name: '', vaccine2Time: '', vaccine2Dose: '', vaccine2Route: '', vaccine2Batch: '', vaccine2Manufacturer: '',
  areaType: '', transportStatus: '',
  samples: [{ animalAge: '', earTag: '', species: '', sampleInfo: [] }],
  sampler: '', owner: '', sampleTime: ''
})

const samplingFormRules = {
  township: [{ required: true, message: '请选择苏木乡镇', trigger: 'change' }],
  village: [{ required: true, message: '请选择嘎查', trigger: 'change' }],
  farmName: [{ required: true, message: '请输入场名', trigger: 'blur' }],
  sampler: [{ required: true, message: '请输入采样人', trigger: 'blur' }],
  sampleTime: [{ required: true, message: '请选择采样时间', trigger: 'change' }]
}

const resetSamplingForm = () => {
  samplingForm.id = null
  samplingForm.township = ''
  samplingForm.village = ''
  samplingForm.farmName = ''
  samplingForm.stockCount = null
  samplingForm.sampleCount = null
  samplingForm.surveyCount = null
  samplingForm.phone = ''
  samplingForm.siteType = ''
  samplingForm.animalBreed = ''
  samplingForm.animalTypes = []
  samplingForm.immuneRecord = ''
  samplingForm.longitude = ''
  samplingForm.latitude = ''
  samplingForm.vaccine1Name = ''
  samplingForm.vaccine1Time = ''
  samplingForm.vaccine1Dose = ''
  samplingForm.vaccine1Route = ''
  samplingForm.vaccine1Batch = ''
  samplingForm.vaccine1Manufacturer = ''
  samplingForm.vaccine2Name = ''
  samplingForm.vaccine2Time = ''
  samplingForm.vaccine2Dose = ''
  samplingForm.vaccine2Route = ''
  samplingForm.vaccine2Batch = ''
  samplingForm.vaccine2Manufacturer = ''
  samplingForm.areaType = ''
  samplingForm.transportStatus = ''
  samplingForm.samples = [{ animalAge: '', earTag: '', species: '', sampleInfo: [] }]
  samplingForm.sampler = ''
  samplingForm.owner = ''
  samplingForm.sampleTime = ''
}

const addSampleRow = () => {
  samplingForm.samples.push({ animalAge: '', earTag: '', species: '', sampleInfo: [] })
}

const removeSampleRow = (index) => {
  if (samplingForm.samples.length > 1) {
    samplingForm.samples.splice(index, 1)
  } else {
    ElMessage.warning('至少保留一行')
  }
}

const handleSamplingSearch = () => { samplingCurrentPage.value = 1 }
const handleSamplingReset = () => {
  samplingSearch.year = ''
  samplingSearch.township = ''
  handleSamplingSearch()
}

const handleSamplingAdd = () => {
  samplingIsEdit.value = false
  resetSamplingForm()
  samplingFormVisible.value = true
}

const handleSamplingEdit = (row) => {
  samplingIsEdit.value = true
  Object.assign(samplingForm, {
    ...row,
    animalTypes: row.animalTypes ? [...row.animalTypes] : [],
    samples: row.samples ? row.samples.map(s => ({ ...s, sampleInfo: s.sampleInfo ? [...s.sampleInfo] : [] })) : [{ animalAge: '', earTag: '', species: '', sampleInfo: [] }]
  })
  samplingFormVisible.value = true
}

const handleSamplingView = (row) => {
  samplingCurrentRow.value = row
  samplingDetailVisible.value = true
}

const handleSamplingDelete = (row) => {
  ElMessageBox.confirm('确定要删除该记录吗？', '提示', {
    confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning'
  }).then(() => {
    const idx = samplingTableData.value.findIndex(i => i.id === row.id)
    if (idx > -1) samplingTableData.value.splice(idx, 1)
    ElMessage.success('删除成功')
  }).catch(() => {})
}

const handleSamplingSubmit = () => {
  samplingFormRef.value.validate((valid) => {
    if (valid) {
      if (samplingIsEdit.value) {
        const idx = samplingTableData.value.findIndex(i => i.id === samplingForm.id)
        if (idx > -1) samplingTableData.value[idx] = { ...samplingForm, samples: samplingForm.samples.map(s => ({ ...s, sampleInfo: [...s.sampleInfo] })) }
        ElMessage.success('更新成功')
      } else {
        samplingTableData.value.unshift({ ...samplingForm, id: Date.now(), samples: samplingForm.samples.map(s => ({ ...s, sampleInfo: [...s.sampleInfo] })) })
        ElMessage.success('新增成功')
      }
      samplingFormVisible.value = false
    }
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
