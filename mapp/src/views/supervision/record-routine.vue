<template>
  <div class="record-page">
    <van-nav-bar :title="isView ? '常规流调详情' : '新增常规流调'" left-arrow @click-left="goBack" />

    <div class="form-container">
      <van-form @submit="onSubmit" :readonly="isView">
        <!-- 基本信息 -->
        <van-cell-group inset title="基本信息">
          <van-field v-model="form.reportUnit" label="填报单位" placeholder="请输入填报单位" />
          <van-field v-model="form.reporter" label="防疫员" placeholder="请输入防疫员" />
          <van-field v-model="form.reviewer" label="审核人" placeholder="请输入审核人" />
          <van-field v-model="form.phone" label="联系电话" placeholder="请输入" type="tel" />
          <van-field
            v-model="form.reportDate"
            label="日期"
            placeholder="请选择"
            readonly
            is-link
            @click="openDatePicker('reportDate')"
          />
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
            label="嘎查"
            placeholder="请选择"
            readonly
            is-link
            @click="openPicker('village')"
          />
          <van-field v-model="form.farmerName" label="牧户" placeholder="请输入牧户" />
        </van-cell-group>

        <!-- 存栏数 -->
        <van-cell-group inset title="存栏数">
          <van-field v-model="form.cattleCount" label="牛" placeholder="请输入" type="number" />
          <van-field v-model="form.sheepCount" label="羊" placeholder="请输入" type="number" />
          <van-field v-model="form.camelCount" label="骆驼" placeholder="请输入" type="number" />
          <van-field v-model="form.horseCount" label="马" placeholder="请输入" type="number" />
          <van-field v-model="form.dogCount" label="犬" placeholder="请输入" type="number" />
          <van-field v-model="form.chickenCount" label="鸡" placeholder="请输入" type="number" />
          <van-field v-model="form.duckCount" label="鸭" placeholder="请输入" type="number" />
          <van-field v-model="form.gooseCount" label="鹅" placeholder="请输入" type="number" />
        </van-cell-group>

        <!-- 外来动物情况 -->
        <van-cell-group inset title="外来动物情况">
          <van-cell title="外来牛" center>
            <template #right-icon>
              <van-switch v-model="form.foreignCattle" size="24" />
            </template>
          </van-cell>
          <van-cell title="外来羊" center>
            <template #right-icon>
              <van-switch v-model="form.foreignSheep" size="24" />
            </template>
          </van-cell>
          <van-field v-model="form.foreignOther" label="其他外来" placeholder="请输入其他外来动物" />
        </van-cell-group>

        <!-- 疫情情况 -->
        <van-cell-group inset title="疫情情况">
          <van-cell title="疫情类型（多选）">
            <van-checkbox-group v-model="form.diseaseTypes" direction="vertical">
              <van-checkbox v-for="item in diseaseTypeOptions" :key="item" :name="item" shape="square" class="disease-checkbox">{{ item }}</van-checkbox>
            </van-checkbox-group>
          </van-cell>
          <van-field v-model="form.sickCount" label="发病数量" placeholder="请输入" type="number" />
          <van-field v-model="form.deathCount" label="病死数量" placeholder="请输入" type="number" />
          <van-field v-model="form.remark" label="备注" type="textarea" rows="3" placeholder="请输入备注" />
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
  reportUnit: '',
  reporter: '',
  reviewer: '',
  phone: '',
  reportDate: '',
  township: '',
  village: '',
  farmerName: '',
  cattleCount: '',
  sheepCount: '',
  camelCount: '',
  horseCount: '',
  dogCount: '',
  chickenCount: '',
  duckCount: '',
  gooseCount: '',
  foreignCattle: false,
  foreignSheep: false,
  foreignOther: '',
  diseaseTypes: [],
  sickCount: '',
  deathCount: '',
  remark: '',
  staffSign: '',
  farmerSign: ''
})

const diseaseTypeOptions = ['口蹄疫', '禽流感', '布病', '小反刍', '非洲猪瘟', '羊痘（山羊/绵羊痘）', '牛结节性皮肤病', '狂犬病', '羊五联', '炭疽', '猪瘟', '新城疫', '牛结核病', '伪狂犬病', '棘球蚴病', '马传贫', '马鼻疽', '沙门氏菌马流产', '羊传染性胸膜肺炎', '其他']

const townshipOptions = ['乌里雅斯太镇', '道特淖尔镇', '嘎达布其镇', '额吉淖尔镇', '满都胡宝拉格镇', '萨麦苏木', '呼热图淖尔苏木', '嘎海乐苏木', '阿拉坦合力苏木']
const villageOptions = ['恩格尔社区', '达日罕社区', '宝拉格社区', '舒盖图社区', '巴彦哈日阿图嘎查', '萨如拉塔拉嘎查', '巴彦温都尔嘎查', '奈日木德勒嘎查', '乌兰格日勒嘎查', '巴彦淖尔嘎查', '巴彦杭盖嘎查', '达日罕嘎查']

const pickerMap = {
  township: townshipOptions,
  village: villageOptions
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

.disease-checkbox {
  margin-bottom: 8px;
}
</style>
