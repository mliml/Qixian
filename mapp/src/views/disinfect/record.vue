<template>
  <div class="record-page">
    <van-nav-bar :title="isView ? '消毒记录详情' : '新增消毒记录'" left-arrow @click-left="goBack" />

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
          <van-field v-model="form.address" label="地址" placeholder="请输入详细地址" />
        </van-cell-group>

        <!-- 牲畜信息 -->
        <van-cell-group inset title="牲畜信息">
          <van-field v-model="form.sheepCount" label="存栏羊(只)" placeholder="请输入" type="number" />
          <van-field v-model="form.cattleCount" label="存栏牛(头)" placeholder="请输入" type="number" />
          <van-field v-model="form.otherStock" label="其他" placeholder="如：马5匹" />
          <van-field
            v-model="form.diseaseTime"
            label="发病时间"
            placeholder="请选择"
            readonly
            is-link
            @click="showDiseaseDatePicker = true"
          />
        </van-cell-group>

        <!-- 消毒信息 -->
        <van-cell-group inset title="消毒信息">
          <van-cell title="消毒场所">
            <van-checkbox-group v-model="form.disinfectPlace" direction="horizontal">
              <van-checkbox v-for="item in placeOptions" :key="item" :name="item" shape="square">{{ item }}</van-checkbox>
            </van-checkbox-group>
          </van-cell>
          <van-field v-model="form.penArea" label="棚圈面积(㎡)" placeholder="请输入" type="number" />
          <van-field v-model="form.shedArea" label="圈舍面积(㎡)" placeholder="请输入" type="number" />
          <van-field v-model="form.drugUsage" label="消毒药用量" placeholder="瓶/袋" type="number" />
          <van-field
            v-model="form.disinfectTime"
            label="消毒时间"
            placeholder="请选择"
            readonly
            is-link
            @click="showDatePicker = true"
          />
          <van-field v-model="form.staffName" label="消毒员姓名" placeholder="请输入" />
        </van-cell-group>

        <!-- 备注 -->
        <van-cell-group inset title="备注">
          <van-field v-model="form.remark" type="textarea" placeholder="请输入备注信息" rows="3" />
        </van-cell-group>

        <!-- 签字确认 -->
        <van-cell-group inset title="签字确认">
          <van-field v-model="form.farmerSign" label="牧户签字" placeholder="请输入签名" />
          <van-field v-model="form.staffSign" label="消毒员签字" placeholder="请输入签名" />
        </van-cell-group>

        <!-- 照片上传 -->
        <van-cell-group inset title="现场照片(限3张)">
          <van-cell>
            <van-uploader v-model="form.photos" multiple :max-count="3" :disabled="isView" />
          </van-cell>
        </van-cell-group>

        <div class="submit-button" v-if="!isView">
          <van-button type="success" block size="large" native-type="submit">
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

    <van-popup v-model:show="showDiseaseDatePicker" position="bottom">
      <van-date-picker
        v-model="selectedDiseaseDate"
        @confirm="onDiseaseDateConfirm"
        @cancel="showDiseaseDatePicker = false"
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
  address: '',
  sheepCount: '',
  cattleCount: '',
  otherStock: '',
  diseaseTime: '',
  disinfectPlace: [],
  penArea: '',
  shedArea: '',
  drugUsage: '',
  disinfectTime: '',
  staffName: '',
  remark: '',
  farmerSign: '',
  staffSign: '',
  photos: []
})

const placeOptions = ['棚圈', '圈舍', '其他（工具、场所）']

const townshipOptions = ['乌里雅斯太镇', '道特淖尔镇', '嘎达布其镇', '额吉淖尔镇', '满都胡宝拉格镇', '萨麦苏木', '呼热图淖尔苏木', '嘎海乐苏木', '阿拉坦合力苏木']
const villageOptions = ['恩格尔社区', '达日罕社区', '宝拉格社区', '舒盖图社区', '巴彦哈日阿图嘎查', '萨如拉塔拉嘎查', '巴彦温都尔嘎查', '奈日木德勒嘎查', '乌兰格日勒嘎查', '巴彦淖尔嘎查', '巴彦杭盖嘎查', '达日罕嘎查']

const pickerMap = {
  township: townshipOptions,
  village: villageOptions
}

const pickerVisible = ref(false)
const currentPickerField = ref('')
const currentPickerColumns = ref([])
const showDatePicker = ref(false)
const showDiseaseDatePicker = ref(false)
const selectedDate = ref(['2025', '03', '20'])
const selectedDiseaseDate = ref(['2025', '03', '15'])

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
  form.disinfectTime = selectedValues.join('-')
  showDatePicker.value = false
}

const onDiseaseDateConfirm = ({ selectedValues }) => {
  form.diseaseTime = selectedValues.join('-')
  showDiseaseDatePicker.value = false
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
