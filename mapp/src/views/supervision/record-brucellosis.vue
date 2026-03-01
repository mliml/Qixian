<template>
  <div class="record-page">
    <van-nav-bar :title="isView ? '布病流调详情' : '新增布病流调'" left-arrow @click-left="goBack" />

    <div class="form-container">
      <van-form @submit="onSubmit" :readonly="isView">
        <!-- 基本信息 -->
        <van-cell-group inset title="基本信息">
          <van-field v-model="form.county" label="旗县" placeholder="请输入旗县" />
          <van-field
            v-model="form.township"
            label="苏木乡镇"
            placeholder="请选择"
            readonly
            is-link
            @click="openPicker('township')"
          />
          <van-field
            v-model="form.village"
            label="嘎查村"
            placeholder="请选择"
            readonly
            is-link
            @click="openPicker('village')"
          />
          <van-field v-model="form.group" label="组" placeholder="请输入组" />
          <van-field v-model="form.ownerName" label="畜主姓名" placeholder="请输入畜主或养殖场负责人" />
          <van-field v-model="form.phone" label="联系电话" placeholder="请输入联系电话" type="tel" />
        </van-cell-group>

        <!-- 饲养动物 -->
        <van-cell-group inset title="饲养动物">
          <van-field v-model="form.sheepCount" label="羊(只)" placeholder="请输入" type="number" />
          <van-field v-model="form.cattleCount" label="牛(头)" placeholder="请输入" type="number" />
          <van-field v-model="form.pigCount" label="猪(口)" placeholder="请输入" type="number" />
          <van-field v-model="form.otherAnimals" label="其它动物" placeholder="请输入" />
          <van-field
            v-model="form.breedingType"
            label="养殖形式"
            placeholder="请选择"
            readonly
            is-link
            @click="openPicker('breedingType')"
          />
        </van-cell-group>

        <!-- 人员情况 -->
        <van-cell-group inset title="人员情况">
          <van-field v-model="form.familyPopulation" label="家庭人口(人)" placeholder="请输入" type="number" />
          <van-field v-model="form.patientName" label="患者姓名" placeholder="请输入" />
          <van-field v-model="form.patientPhone" label="患者电话" placeholder="请输入" type="tel" />
          <van-field
            v-model="form.diseaseTime"
            label="发病时间"
            placeholder="请选择"
            readonly
            is-link
            @click="openDatePicker('diseaseTime')"
          />
          <van-field v-model="form.farmStaff" label="养殖场人员(人)" placeholder="请输入" type="number" />
          <van-field v-model="form.farmPatientName" label="场内患者姓名" placeholder="请输入" />
          <van-field v-model="form.farmPatientPhone" label="场内患者电话" placeholder="请输入" type="tel" />
          <van-field
            v-model="form.farmDiseaseTime"
            label="场内发病时间"
            placeholder="请选择"
            readonly
            is-link
            @click="openDatePicker('farmDiseaseTime')"
          />
        </van-cell-group>

        <!-- 免疫情况 -->
        <van-cell-group inset title="免疫情况">
          <van-field v-model="form.brucellaVaccine" label="布病免疫疫苗" placeholder="请输入疫苗名称" />
          <van-field
            v-model="form.immuneMethod"
            label="免疫方式"
            placeholder="请选择"
            readonly
            is-link
            @click="openPicker('immuneMethod')"
          />
          <van-field
            v-model="form.immuneTime"
            label="免疫时间"
            placeholder="请选择"
            readonly
            is-link
            @click="openDatePicker('immuneTime')"
          />
          <van-field v-model="form.recentImmuneStatus" label="近3年免疫" type="textarea" rows="2" placeholder="请输入最近3年免疫情况" />
        </van-cell-group>

        <!-- 流产空怀情况 -->
        <van-cell-group inset title="流产空怀情况">
          <van-field
            v-model="form.firstAbortionTime"
            label="最初流产时间"
            placeholder="请选择"
            readonly
            is-link
            @click="openDatePicker('firstAbortionTime')"
          />
          <van-field v-model="form.femaleSheepCount" label="适龄母羊数" placeholder="近3年" type="number" />
          <van-field v-model="form.sheepAbortionCount" label="母羊流产数" placeholder="请输入" type="number" />
          <van-field v-model="form.femaleCattleCount" label="适龄母牛数" placeholder="近3年" type="number" />
          <van-field v-model="form.cattleAbortionCount" label="母牛流产数" placeholder="请输入" type="number" />
        </van-cell-group>

        <!-- 动物流动 -->
        <van-cell-group inset title="动物流动">
          <van-field v-model="form.animalImportStatus" label="动物引入情况" type="textarea" rows="2" placeholder="最近5年动物引入情况" />
          <van-cell title="引入是否检疫">
            <van-radio-group v-model="form.isQuarantined" direction="horizontal">
              <van-radio name="是">是</van-radio>
              <van-radio name="否">否</van-radio>
            </van-radio-group>
          </van-cell>
          <van-field v-model="form.animalExportStatus" label="动物外调情况" type="textarea" rows="2" placeholder="请输入动物外调情况" />
          <van-cell title="外调是否检疫">
            <van-radio-group v-model="form.exportQuarantined" direction="horizontal">
              <van-radio name="是">是</van-radio>
              <van-radio name="否">否</van-radio>
            </van-radio-group>
          </van-cell>
          <van-field v-model="form.abortionAnimalHandling" label="流产病畜处理" type="textarea" rows="2" placeholder="请输入" />
          <van-field v-model="form.placentaHandling" label="胎儿胎盘处理" type="textarea" rows="2" placeholder="请输入" />
          <van-field v-model="form.abortionDisinfection" label="流产环境消毒" type="textarea" rows="2" placeholder="请输入" />
        </van-cell-group>

        <!-- 监测情况 -->
        <van-cell-group inset title="监测情况">
          <van-cell title="是否进行过布病监测">
            <van-radio-group v-model="form.hasBrucellaMonitor" direction="horizontal">
              <van-radio name="是">是</van-radio>
              <van-radio name="否">否</van-radio>
            </van-radio-group>
          </van-cell>
          <van-field
            v-model="form.monitorTime"
            label="监测时间"
            placeholder="请选择"
            readonly
            is-link
            @click="openDatePicker('monitorTime')"
          />
          <van-cell title="布病防控知识了解程度">
            <van-radio-group v-model="form.knowledgeLevel" direction="horizontal">
              <van-radio name="了解">了解</van-radio>
              <van-radio name="基本了解">基本了解</van-radio>
              <van-radio name="不了解">不了解</van-radio>
            </van-radio-group>
          </van-cell>
          <van-cell title="人员是否布病检测">
            <van-radio-group v-model="form.hasHumanTest" direction="horizontal">
              <van-radio name="是">是</van-radio>
              <van-radio name="否">否</van-radio>
            </van-radio-group>
          </van-cell>
          <van-field
            v-model="form.humanTestTime"
            label="人员检测时间"
            placeholder="请选择"
            readonly
            is-link
            @click="openDatePicker('humanTestTime')"
          />
          <van-field v-model="form.preliminaryResult" label="初步流调结果" type="textarea" rows="3" placeholder="请输入初步流调结果" />
        </van-cell-group>

        <!-- 调查信息 -->
        <van-cell-group inset title="调查信息">
          <van-field v-model="form.surveyor" label="防疫员" placeholder="请输入防疫员" />
          <van-field
            v-model="form.surveyTime"
            label="调查时间"
            placeholder="请选择"
            readonly
            is-link
            @click="openDatePicker('surveyTime')"
          />
        </van-cell-group>

        <!-- 签字确认 -->
        <van-cell-group inset title="签字确认">
          <van-field v-model="form.staffSign" label="调查员签字" placeholder="请输入签名" />
          <van-field v-model="form.farmerSign" label="被调查人签字" placeholder="请输入签名" />
        </van-cell-group>

        <div class="submit-button" v-if="!isView">
          <van-button type="warning" block size="large" native-type="submit">
            提交记录
          </van-button>
        </div>
      </van-form>
    </div>

    <!-- 选择器 -->
    <van-popup v-model:show="pickerVisible" position="bottom">
      <van-picker
        :columns="currentPickerColumns"
        @confirm="onPickerConfirm"
        @cancel="pickerVisible = false"
      />
    </van-popup>

    <van-popup v-model:show="datePickerVisible" position="bottom">
      <van-date-picker
        v-model="selectedDate"
        @confirm="onDateConfirm"
        @cancel="datePickerVisible = false"
      />
    </van-popup>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { showToast } from 'vant'

const router = useRouter()
const route = useRoute()

const isView = computed(() => route.query.mode === 'view')

const form = reactive({
  county: '苏尼特左旗',
  township: '',
  village: '',
  group: '',
  ownerName: '',
  phone: '',
  sheepCount: '',
  cattleCount: '',
  pigCount: '',
  otherAnimals: '',
  breedingType: '',
  familyPopulation: '',
  patientName: '',
  patientPhone: '',
  diseaseTime: '',
  farmStaff: '',
  farmPatientName: '',
  farmPatientPhone: '',
  farmDiseaseTime: '',
  brucellaVaccine: '',
  immuneMethod: '',
  immuneTime: '',
  recentImmuneStatus: '',
  firstAbortionTime: '',
  femaleSheepCount: '',
  sheepAbortionCount: '',
  femaleCattleCount: '',
  cattleAbortionCount: '',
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

const townshipOptions = ['乌里雅斯太镇', '道特淖尔镇', '嘎达布其镇', '额吉淖尔镇', '满都胡宝拉格镇', '萨麦苏木', '呼热图淖尔苏木', '嘎海乐苏木', '阿拉坦合力苏木']
const villageOptions = ['恩格尔社区', '达日罕社区', '宝拉格社区', '舒盖图社区', '巴彦哈日阿图嘎查', '萨如拉塔拉嘎查', '巴彦温都尔嘎查', '奈日木德勒嘎查', '乌兰格日勒嘎查', '巴彦淖尔嘎查', '巴彦杭盖嘎查', '达日罕嘎查']
const breedingTypeOptions = ['散养', '规模化养殖', '半舍饲']
const immuneMethodOptions = ['皮下注射', '肌肉注射', '口服']

const pickerMap = {
  township: townshipOptions,
  village: villageOptions,
  breedingType: breedingTypeOptions,
  immuneMethod: immuneMethodOptions
}

const pickerVisible = ref(false)
const currentPickerField = ref('')
const currentPickerColumns = ref([])
const datePickerVisible = ref(false)
const currentDateField = ref('')
const selectedDate = ref(['2025', '03', '20'])

const openPicker = (field) => {
  if (isView.value) return
  currentPickerField.value = field
  currentPickerColumns.value = pickerMap[field]
  pickerVisible.value = true
}

const onPickerConfirm = ({ selectedOptions }) => {
  form[currentPickerField.value] = selectedOptions[0].text
  pickerVisible.value = false
}

const openDatePicker = (field) => {
  if (isView.value) return
  currentDateField.value = field
  datePickerVisible.value = true
}

const onDateConfirm = ({ selectedValues }) => {
  form[currentDateField.value] = selectedValues.join('-')
  datePickerVisible.value = false
}

const goBack = () => {
  router.back()
}

const onSubmit = () => {
  showToast('提交成功')
  setTimeout(() => {
    router.back()
  }, 1500)
}
</script>

<style lang="scss" scoped>
.record-page {
  min-height: 100vh;
  background: #f7f8fa;
}

.form-container {
  padding: 12px 0;
}

.submit-button {
  padding: 20px 16px;
}
</style>
