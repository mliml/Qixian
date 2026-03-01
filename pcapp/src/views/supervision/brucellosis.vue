<template>
  <div class="page-container">
    <div class="page-header">
      <h2>布病流调</h2>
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
          <el-form-item label="调查时间">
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
          <el-icon><Plus /></el-icon>新增流调记录
        </el-button>
        <el-button type="success" @click="handleExport">
          <el-icon><Download /></el-icon>导出
        </el-button>
      </div>

      <!-- 数据表格 -->
      <el-table :data="tableData" style="width: 100%" v-loading="loading">
        <el-table-column prop="township" label="苏木乡镇" min-width="100" />
        <el-table-column prop="village" label="嘎查村" min-width="120" />
        <el-table-column prop="ownerName" label="畜主姓名" min-width="80" />
        <el-table-column prop="sheepCount" label="羊(只)" width="80" align="right" />
        <el-table-column prop="cattleCount" label="牛(头)" width="80" align="right" />
        <el-table-column prop="preliminaryResult" label="初步流调结果" min-width="200" show-overflow-tooltip />
        <el-table-column prop="surveyor" label="防疫员" min-width="80" />
        <el-table-column prop="surveyTime" label="调查时间" width="120" align="center" />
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
      :title="isEdit ? '编辑布病流调记录' : '新增布病流调记录'"
      width="900px"
      :close-on-click-modal="false"
    >
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="140px">
        <!-- 基本信息 -->
        <div class="form-section">
          <div class="form-section-title">基本信息</div>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="旗县" prop="county">
                <el-input v-model="formData.county" placeholder="请输入旗县" />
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
              <el-form-item label="嘎查村" prop="village">
                <el-select v-model="formData.village" placeholder="请选择嘎查村" style="width: 100%">
                  <el-option v-for="item in villageOptions" :key="item" :label="item" :value="item" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="组" prop="group">
                <el-input v-model="formData.group" placeholder="请输入组" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="畜主姓名" prop="ownerName">
                <el-input v-model="formData.ownerName" placeholder="请输入畜主或养殖场负责人" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="联系电话" prop="phone">
                <el-input v-model="formData.phone" placeholder="请输入联系电话" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 饲养动物 -->
        <div class="form-section">
          <div class="form-section-title">饲养动物</div>
          <el-row :gutter="20">
            <el-col :span="6">
              <el-form-item label="羊(只)" prop="sheepCount">
                <el-input-number v-model="formData.sheepCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="牛(头)" prop="cattleCount">
                <el-input-number v-model="formData.cattleCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="猪(口)" prop="pigCount">
                <el-input-number v-model="formData.pigCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="其它动物" prop="otherAnimals">
                <el-input v-model="formData.otherAnimals" placeholder="请输入" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="养殖形式" prop="breedingType">
                <el-select v-model="formData.breedingType" placeholder="请选择养殖形式" style="width: 100%">
                  <el-option v-for="item in breedingTypeOptions" :key="item" :label="item" :value="item" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 人员情况 -->
        <div class="form-section">
          <div class="form-section-title">人员情况</div>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="家庭人口(人)" prop="familyPopulation">
                <el-input-number v-model="formData.familyPopulation" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="患者姓名" prop="patientName">
                <el-input v-model="formData.patientName" placeholder="请输入患者姓名" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="患者电话" prop="patientPhone">
                <el-input v-model="formData.patientPhone" placeholder="请输入患者电话" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="发病时间" prop="diseaseTime">
                <el-date-picker v-model="formData.diseaseTime" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="养殖场人员(人)" prop="farmStaff">
                <el-input-number v-model="formData.farmStaff" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="场内患者姓名" prop="farmPatientName">
                <el-input v-model="formData.farmPatientName" placeholder="请输入养殖场患者姓名" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="场内患者电话" prop="farmPatientPhone">
                <el-input v-model="formData.farmPatientPhone" placeholder="请输入养殖场患者电话" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="场内发病时间" prop="farmDiseaseTime">
                <el-date-picker v-model="formData.farmDiseaseTime" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 免疫情况 -->
        <div class="form-section">
          <div class="form-section-title">免疫情况</div>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="布病免疫疫苗" prop="brucellaVaccine">
                <el-input v-model="formData.brucellaVaccine" placeholder="请输入疫苗名称" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="免疫方式" prop="immuneMethod">
                <el-select v-model="formData.immuneMethod" placeholder="请选择免疫方式" style="width: 100%">
                  <el-option v-for="item in immuneMethodOptions" :key="item" :label="item" :value="item" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="免疫时间" prop="immuneTime">
                <el-date-picker v-model="formData.immuneTime" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item label="最近3年免疫情况" prop="recentImmuneStatus">
                <el-input v-model="formData.recentImmuneStatus" type="textarea" :rows="2" placeholder="请输入最近3年免疫情况" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 流产空怀情况 -->
        <div class="form-section">
          <div class="form-section-title">流产空怀情况</div>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="最初发生流产时间" prop="firstAbortionTime">
                <el-date-picker v-model="formData.firstAbortionTime" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="最近3年适龄母羊数" prop="femaleSheepCount">
                <el-input-number v-model="formData.femaleSheepCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="母羊流产数量" prop="sheepAbortionCount">
                <el-input-number v-model="formData.sheepAbortionCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="最近3年适龄母牛数" prop="femaleCattleCount">
                <el-input-number v-model="formData.femaleCattleCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="母牛流产数量" prop="cattleAbortionCount">
                <el-input-number v-model="formData.cattleAbortionCount" :min="0" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 动物流动 -->
        <div class="form-section">
          <div class="form-section-title">动物流动</div>
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item label="最近5年动物引入情况" prop="animalImportStatus">
                <el-input v-model="formData.animalImportStatus" type="textarea" :rows="2" placeholder="请输入最近5年动物引入情况" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="引入是否检疫" prop="isQuarantined">
                <el-radio-group v-model="formData.isQuarantined">
                  <el-radio label="是">是</el-radio>
                  <el-radio label="否">否</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item label="动物外调情况" prop="animalExportStatus">
                <el-input v-model="formData.animalExportStatus" type="textarea" :rows="2" placeholder="请输入动物外调情况" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="外调是否检疫" prop="exportQuarantined">
                <el-radio-group v-model="formData.exportQuarantined">
                  <el-radio label="是">是</el-radio>
                  <el-radio label="否">否</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item label="流产病畜处理情况" prop="abortionAnimalHandling">
                <el-input v-model="formData.abortionAnimalHandling" type="textarea" :rows="2" placeholder="请输入流产病畜处理情况" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item label="胎儿胎盘处理方式" prop="placentaHandling">
                <el-input v-model="formData.placentaHandling" type="textarea" :rows="2" placeholder="请输入胎儿胎盘处理方式" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item label="流产环境消毒情况" prop="abortionDisinfection">
                <el-input v-model="formData.abortionDisinfection" type="textarea" :rows="2" placeholder="请输入流产环境消毒情况" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 监测情况 -->
        <div class="form-section">
          <div class="form-section-title">监测情况</div>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="是否进行过布病监测" prop="hasBrucellaMonitor">
                <el-radio-group v-model="formData.hasBrucellaMonitor">
                  <el-radio label="是">是</el-radio>
                  <el-radio label="否">否</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="监测时间" prop="monitorTime">
                <el-date-picker v-model="formData.monitorTime" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="布病防控知识了解程度" prop="knowledgeLevel">
                <el-radio-group v-model="formData.knowledgeLevel">
                  <el-radio v-for="item in knowledgeLevelOptions" :key="item" :label="item">{{ item }}</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="人员是否进行过布病检测" prop="hasHumanTest">
                <el-radio-group v-model="formData.hasHumanTest">
                  <el-radio label="是">是</el-radio>
                  <el-radio label="否">否</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="人员检测时间" prop="humanTestTime">
                <el-date-picker v-model="formData.humanTestTime" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="24">
              <el-form-item label="初步流调结果" prop="preliminaryResult">
                <el-input v-model="formData.preliminaryResult" type="textarea" :rows="3" placeholder="请输入初步流调结果" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 调查信息 -->
        <div class="form-section">
          <div class="form-section-title">调查信息</div>
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="防疫员" prop="surveyor">
                <el-input v-model="formData.surveyor" placeholder="请输入防疫员" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="调查时间" prop="surveyTime">
                <el-date-picker v-model="formData.surveyTime" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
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
    <el-dialog v-model="detailDialogVisible" title="布病流调记录详情" width="850px">
      <div class="detail-content" v-if="currentRow">
        <!-- 基本信息 -->
        <div class="detail-section">
          <div class="detail-section-title">基本信息</div>
          <el-descriptions :column="3" border>
            <el-descriptions-item label="旗县">{{ currentRow.county || '-' }}</el-descriptions-item>
            <el-descriptions-item label="苏木乡镇">{{ currentRow.township || '-' }}</el-descriptions-item>
            <el-descriptions-item label="嘎查村">{{ currentRow.village || '-' }}</el-descriptions-item>
            <el-descriptions-item label="组">{{ currentRow.group || '-' }}</el-descriptions-item>
            <el-descriptions-item label="畜主姓名">{{ currentRow.ownerName || '-' }}</el-descriptions-item>
            <el-descriptions-item label="联系电话">{{ currentRow.phone || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 饲养动物 -->
        <div class="detail-section">
          <div class="detail-section-title">饲养动物</div>
          <el-descriptions :column="3" border>
            <el-descriptions-item label="羊(只)">{{ currentRow.sheepCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="牛(头)">{{ currentRow.cattleCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="猪(口)">{{ currentRow.pigCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="其它动物">{{ currentRow.otherAnimals || '-' }}</el-descriptions-item>
            <el-descriptions-item label="养殖形式">{{ currentRow.breedingType || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 人员情况 -->
        <div class="detail-section">
          <div class="detail-section-title">人员情况</div>
          <el-descriptions :column="3" border>
            <el-descriptions-item label="家庭人口(人)">{{ currentRow.familyPopulation ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="患者姓名">{{ currentRow.patientName || '-' }}</el-descriptions-item>
            <el-descriptions-item label="患者电话">{{ currentRow.patientPhone || '-' }}</el-descriptions-item>
            <el-descriptions-item label="发病时间">{{ currentRow.diseaseTime || '-' }}</el-descriptions-item>
            <el-descriptions-item label="养殖场人员(人)">{{ currentRow.farmStaff ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="场内患者姓名">{{ currentRow.farmPatientName || '-' }}</el-descriptions-item>
            <el-descriptions-item label="场内患者电话">{{ currentRow.farmPatientPhone || '-' }}</el-descriptions-item>
            <el-descriptions-item label="场内发病时间">{{ currentRow.farmDiseaseTime || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 免疫情况 -->
        <div class="detail-section">
          <div class="detail-section-title">免疫情况</div>
          <el-descriptions :column="3" border>
            <el-descriptions-item label="布病免疫疫苗">{{ currentRow.brucellaVaccine || '-' }}</el-descriptions-item>
            <el-descriptions-item label="免疫方式">{{ currentRow.immuneMethod || '-' }}</el-descriptions-item>
            <el-descriptions-item label="免疫时间">{{ currentRow.immuneTime || '-' }}</el-descriptions-item>
            <el-descriptions-item label="最近3年免疫情况" :span="3">{{ currentRow.recentImmuneStatus || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 流产空怀情况 -->
        <div class="detail-section">
          <div class="detail-section-title">流产空怀情况</div>
          <el-descriptions :column="3" border>
            <el-descriptions-item label="最初发生流产时间">{{ currentRow.firstAbortionTime || '-' }}</el-descriptions-item>
            <el-descriptions-item label="最近3年适龄母羊数">{{ currentRow.femaleSheepCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="母羊流产数量">{{ currentRow.sheepAbortionCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="最近3年适龄母牛数">{{ currentRow.femaleCattleCount ?? '-' }}</el-descriptions-item>
            <el-descriptions-item label="母牛流产数量">{{ currentRow.cattleAbortionCount ?? '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 动物流动 -->
        <div class="detail-section">
          <div class="detail-section-title">动物流动</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="最近5年动物引入情况" :span="2">{{ currentRow.animalImportStatus || '-' }}</el-descriptions-item>
            <el-descriptions-item label="引入是否检疫">{{ currentRow.isQuarantined || '-' }}</el-descriptions-item>
            <el-descriptions-item label="动物外调情况" :span="2">{{ currentRow.animalExportStatus || '-' }}</el-descriptions-item>
            <el-descriptions-item label="外调是否检疫">{{ currentRow.exportQuarantined || '-' }}</el-descriptions-item>
            <el-descriptions-item label="流产病畜处理情况" :span="2">{{ currentRow.abortionAnimalHandling || '-' }}</el-descriptions-item>
            <el-descriptions-item label="胎儿胎盘处理方式" :span="2">{{ currentRow.placentaHandling || '-' }}</el-descriptions-item>
            <el-descriptions-item label="流产环境消毒情况" :span="2">{{ currentRow.abortionDisinfection || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 监测情况 -->
        <div class="detail-section">
          <div class="detail-section-title">监测情况</div>
          <el-descriptions :column="3" border>
            <el-descriptions-item label="是否进行过布病监测">{{ currentRow.hasBrucellaMonitor || '-' }}</el-descriptions-item>
            <el-descriptions-item label="监测时间">{{ currentRow.monitorTime || '-' }}</el-descriptions-item>
            <el-descriptions-item label="布病防控知识了解程度">{{ currentRow.knowledgeLevel || '-' }}</el-descriptions-item>
            <el-descriptions-item label="人员是否进行过布病检测">{{ currentRow.hasHumanTest || '-' }}</el-descriptions-item>
            <el-descriptions-item label="人员检测时间">{{ currentRow.humanTestTime || '-' }}</el-descriptions-item>
            <el-descriptions-item label="初步流调结果" :span="3">{{ currentRow.preliminaryResult || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <!-- 调查信息 -->
        <div class="detail-section">
          <div class="detail-section-title">调查信息</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="防疫员">{{ currentRow.surveyor || '-' }}</el-descriptions-item>
            <el-descriptions-item label="调查时间">{{ currentRow.surveyTime || '-' }}</el-descriptions-item>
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

const breedingTypeOptions = ['散养', '规模化养殖', '半舍饲']
const immuneMethodOptions = ['皮下注射', '肌肉注射', '口服']
const knowledgeLevelOptions = ['基本了解', '了解', '不了解']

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
    county: '苏尼特左旗',
    township: '乌里雅斯太镇',
    village: '巴彦哈日阿图嘎查',
    group: '一组',
    ownerName: '巴特尔',
    phone: '13800138001',
    sheepCount: 120,
    cattleCount: 30,
    pigCount: 0,
    otherAnimals: '',
    breedingType: '散养',
    familyPopulation: 4,
    patientName: '',
    patientPhone: '',
    diseaseTime: '',
    farmStaff: null,
    farmPatientName: '',
    farmPatientPhone: '',
    farmDiseaseTime: '',
    brucellaVaccine: 'A19疫苗',
    immuneMethod: '皮下注射',
    immuneTime: '2024-03-01',
    recentImmuneStatus: '每年春季进行免疫接种',
    firstAbortionTime: '',
    femaleSheepCount: 60,
    sheepAbortionCount: 0,
    femaleCattleCount: 15,
    cattleAbortionCount: 0,
    animalImportStatus: '无外来引入',
    isQuarantined: '是',
    animalExportStatus: '无',
    exportQuarantined: '',
    abortionAnimalHandling: '无',
    placentaHandling: '无',
    abortionDisinfection: '无',
    hasBrucellaMonitor: '是',
    monitorTime: '2024-02-15',
    knowledgeLevel: '了解',
    hasHumanTest: '是',
    humanTestTime: '2024-02-20',
    preliminaryResult: '养殖户布病防控情况良好，无异常发现',
    surveyor: '张三',
    surveyTime: '2024-03-15'
  },
  {
    id: 2,
    county: '苏尼特左旗',
    township: '萨麦苏木',
    village: '萨如拉塔拉嘎查',
    group: '',
    ownerName: '阿古达木',
    phone: '13800138002',
    sheepCount: 200,
    cattleCount: 15,
    pigCount: 0,
    otherAnimals: '骆驼5峰',
    breedingType: '半舍饲',
    familyPopulation: 5,
    patientName: '阿古达木',
    patientPhone: '13800138002',
    diseaseTime: '2024-01-10',
    farmStaff: null,
    farmPatientName: '',
    farmPatientPhone: '',
    farmDiseaseTime: '',
    brucellaVaccine: '',
    immuneMethod: '',
    immuneTime: '',
    recentImmuneStatus: '未进行免疫',
    firstAbortionTime: '2023-12-20',
    femaleSheepCount: 100,
    sheepAbortionCount: 5,
    femaleCattleCount: 8,
    cattleAbortionCount: 1,
    animalImportStatus: '2023年从外地购入羊50只',
    isQuarantined: '否',
    animalExportStatus: '无',
    exportQuarantined: '',
    abortionAnimalHandling: '深埋处理',
    placentaHandling: '焚烧处理',
    abortionDisinfection: '使用消毒药喷洒',
    hasBrucellaMonitor: '是',
    monitorTime: '2024-01-20',
    knowledgeLevel: '基本了解',
    hasHumanTest: '是',
    humanTestTime: '2024-01-25',
    preliminaryResult: '养殖户存在布病感染风险，需加强监测和防控',
    surveyor: '李四',
    surveyTime: '2024-02-10'
  },
  {
    id: 3,
    county: '苏尼特左旗',
    township: '道特淖尔镇',
    village: '巴彦温都尔嘎查',
    group: '二组',
    ownerName: '乌力吉',
    phone: '13800138003',
    sheepCount: 80,
    cattleCount: 50,
    pigCount: 10,
    otherAnimals: '',
    breedingType: '规模化养殖',
    familyPopulation: 3,
    patientName: '',
    patientPhone: '',
    diseaseTime: '',
    farmStaff: 2,
    farmPatientName: '',
    farmPatientPhone: '',
    farmDiseaseTime: '',
    brucellaVaccine: 'S2疫苗',
    immuneMethod: '口服',
    immuneTime: '2024-02-20',
    recentImmuneStatus: '按时进行免疫接种，记录完整',
    firstAbortionTime: '',
    femaleSheepCount: 40,
    sheepAbortionCount: 0,
    femaleCattleCount: 25,
    cattleAbortionCount: 0,
    animalImportStatus: '无',
    isQuarantined: '是',
    animalExportStatus: '2023年出售牛20头，均有检疫证明',
    exportQuarantined: '是',
    abortionAnimalHandling: '无',
    placentaHandling: '无',
    abortionDisinfection: '无',
    hasBrucellaMonitor: '是',
    monitorTime: '2024-03-01',
    knowledgeLevel: '了解',
    hasHumanTest: '是',
    humanTestTime: '2024-03-05',
    preliminaryResult: '规模化养殖场管理规范，布病防控措施到位',
    surveyor: '王五',
    surveyTime: '2024-03-10'
  }
])

// 表单相关
const formDialogVisible = ref(false)
const formRef = ref(null)
const isEdit = ref(false)
const formData = reactive({
  id: null,
  county: '苏尼特左旗',
  township: '',
  village: '',
  group: '',
  ownerName: '',
  phone: '',
  sheepCount: null,
  cattleCount: null,
  pigCount: null,
  otherAnimals: '',
  breedingType: '',
  familyPopulation: null,
  patientName: '',
  patientPhone: '',
  diseaseTime: '',
  farmStaff: null,
  farmPatientName: '',
  farmPatientPhone: '',
  farmDiseaseTime: '',
  brucellaVaccine: '',
  immuneMethod: '',
  immuneTime: '',
  recentImmuneStatus: '',
  firstAbortionTime: '',
  femaleSheepCount: null,
  sheepAbortionCount: null,
  femaleCattleCount: null,
  cattleAbortionCount: null,
  animalImportStatus: '',
  isQuarantined: '',
  animalExportStatus: '',
  exportQuarantined: '',
  abortionAnimalHandling: '',
  placentaHandling: '',
  abortionDisinfection: '',
  hasBrucellaMonitor: '',
  monitorTime: '',
  knowledgeLevel: '',
  hasHumanTest: '',
  humanTestTime: '',
  preliminaryResult: '',
  surveyor: '',
  surveyTime: '',
  staffSign: '',
  farmerSign: ''
})

const formRules = {
  township: [{ required: true, message: '请选择苏木乡镇', trigger: 'change' }],
  village: [{ required: true, message: '请选择嘎查村', trigger: 'change' }],
  ownerName: [{ required: true, message: '请输入畜主姓名', trigger: 'blur' }],
  phone: [{ required: true, message: '请输入联系电话', trigger: 'blur' }],
  surveyor: [{ required: true, message: '请输入调查人', trigger: 'blur' }],
  surveyTime: [{ required: true, message: '请选择调查时间', trigger: 'change' }],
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
  formData.county = '苏尼特左旗'
  formData.township = ''
  formData.village = ''
  formData.group = ''
  formData.ownerName = ''
  formData.phone = ''
  formData.sheepCount = null
  formData.cattleCount = null
  formData.pigCount = null
  formData.otherAnimals = ''
  formData.breedingType = ''
  formData.familyPopulation = null
  formData.patientName = ''
  formData.patientPhone = ''
  formData.diseaseTime = ''
  formData.farmStaff = null
  formData.farmPatientName = ''
  formData.farmPatientPhone = ''
  formData.farmDiseaseTime = ''
  formData.brucellaVaccine = ''
  formData.immuneMethod = ''
  formData.immuneTime = ''
  formData.recentImmuneStatus = ''
  formData.firstAbortionTime = ''
  formData.femaleSheepCount = null
  formData.sheepAbortionCount = null
  formData.femaleCattleCount = null
  formData.cattleAbortionCount = null
  formData.animalImportStatus = ''
  formData.isQuarantined = ''
  formData.animalExportStatus = ''
  formData.exportQuarantined = ''
  formData.abortionAnimalHandling = ''
  formData.placentaHandling = ''
  formData.abortionDisinfection = ''
  formData.hasBrucellaMonitor = ''
  formData.monitorTime = ''
  formData.knowledgeLevel = ''
  formData.hasHumanTest = ''
  formData.humanTestTime = ''
  formData.preliminaryResult = ''
  formData.surveyor = ''
  formData.surveyTime = ''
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
