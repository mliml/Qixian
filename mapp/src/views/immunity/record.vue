<template>
  <div class="record-page">
    <van-nav-bar :title="isView ? '免疫记录详情' : '新增免疫记录'" left-arrow @click-left="goBack" />

    <div class="form-container">
      <van-form @submit="onSubmit" :readonly="isView">
        <!-- 基本信息 -->
        <van-cell-group inset title="基本信息">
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
            label="嘎查村落"
            placeholder="请选择"
            readonly
            is-link
            @click="openPicker('village')"
          />
          <van-field v-model="form.farmerName" label="牧户名" placeholder="请输入牧户名" />
          <van-field v-model="form.phone" label="联系方式" placeholder="请输入联系方式" type="tel" />
          <van-field
            v-model="form.project"
            label="防疫项目"
            placeholder="请选择"
            readonly
            is-link
            @click="openPicker('project')"
          />
          <van-field v-model="form.staffName" label="防疫员" placeholder="自动填充" readonly />
        </van-cell-group>

        <!-- 牲畜信息 -->
        <van-cell-group inset title="牲畜信息">
          <van-field
            v-model="form.animalType"
            label="畜种"
            placeholder="请选择"
            readonly
            is-link
            @click="openPicker('animalType')"
          />
          <van-field v-model="form.earTag" label="耳标号" placeholder="请输入耳标号" />
          <van-field v-model="form.stockCount" label="存栏数" placeholder="请输入" type="number" />
          <van-field v-model="form.actualCount" label="实有头数" placeholder="请输入" type="number" />
          <van-field v-model="form.immuneCount" label="防疫头数" placeholder="请输入" type="number" />
        </van-cell-group>

        <!-- 药品信息 -->
        <van-cell-group inset title="药品信息">
          <van-field
            v-model="form.medicine"
            label="药品名"
            placeholder="请选择"
            readonly
            is-link
            @click="openPicker('medicine')"
          />
          <van-field v-model="form.manufacturer" label="厂家" placeholder="请输入厂家" />
          <van-field v-model="form.batchNo" label="批号" placeholder="请输入批号" />
          <van-field v-model="form.dosage" label="剂量" placeholder="请输入剂量" />
          <van-field
            v-model="form.immuneDate"
            label="防疫时间"
            placeholder="请选择"
            readonly
            is-link
            @click="showDatePicker = true"
          />
        </van-cell-group>

        <!-- 照片上传 -->
        <van-cell-group inset title="现场照片(限3张)">
          <van-cell>
            <van-uploader v-model="form.photos" multiple :max-count="3" :disabled="isView" />
          </van-cell>
        </van-cell-group>

        <!-- 签字确认 -->
        <van-cell-group inset title="签字确认">
          <van-field v-model="form.staffSign" label="防疫人员" placeholder="请输入签名" />
          <van-field v-model="form.ownerSign" label="畜主签名" placeholder="请输入签名" />
        </van-cell-group>

        <div class="submit-button" v-if="!isView">
          <van-button type="primary" block size="large" native-type="submit">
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

    <van-popup v-model:show="showDatePicker" position="bottom">
      <van-date-picker
        v-model="selectedDate"
        @confirm="onDateConfirm"
        @cancel="showDatePicker = false"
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
  township: '',
  village: '',
  farmerName: '',
  phone: '',
  project: '',
  staffName: '当前登录用户',
  animalType: '',
  earTag: '',
  stockCount: '',
  actualCount: '',
  immuneCount: '',
  medicine: '',
  manufacturer: '',
  batchNo: '',
  dosage: '',
  immuneDate: '',
  photos: [],
  staffSign: '',
  ownerSign: ''
})

// 选择器数据
const townshipOptions = ['乌里雅斯太镇', '道特淖尔镇', '嘎达布其镇', '额吉淖尔镇', '满都胡宝拉格镇', '萨麦苏木', '呼热图淖尔苏木', '嘎海乐苏木', '阿拉坦合力苏木']
const villageOptions = ['恩格尔社区', '达日罕社区', '宝拉格社区', '舒盖图社区', '巴彦哈日阿图嘎查', '萨如拉塔拉嘎查', '巴彦温都尔嘎查', '奈日木德勒嘎查', '乌兰格日勒嘎查', '巴彦淖尔嘎查', '巴彦杭盖嘎查', '达日罕嘎查']
const projectOptions = ['2025春防', '2025秋防', '口蹄疫强制免疫', '小反刍兽疫强制免疫', '布病强制免疫']
const animalTypeOptions = ['牛', '羊', '猪', '马', '骆驼', '禽类']
const medicineOptions = ['口蹄疫O型灭活疫苗', '口蹄疫O型-A型二价灭活疫苗', '小反刍兽疫活疫苗', '布鲁氏菌病活疫苗(S2株)', '猪瘟活疫苗', '高致病性禽流感灭活疫苗']

const pickerMap = {
  township: townshipOptions,
  village: villageOptions,
  project: projectOptions,
  animalType: animalTypeOptions,
  medicine: medicineOptions
}

const pickerVisible = ref(false)
const currentPickerField = ref('')
const currentPickerColumns = ref([])
const showDatePicker = ref(false)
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

const onDateConfirm = ({ selectedValues }) => {
  form.immuneDate = selectedValues.join('-')
  showDatePicker.value = false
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
