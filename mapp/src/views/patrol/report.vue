<template>
  <div class="report-page">
    <van-nav-bar title="巡查上报" left-arrow @click-left="goBack" />

    <div class="form-container">
      <van-form @submit="onSubmit">
        <van-cell-group inset>
          <van-field
            v-model="form.farmer"
            label="养殖户"
            placeholder="请选择养殖户"
            readonly
            is-link
            @click="showFarmerPicker = true"
          />
          <van-field
            v-model="form.animalType"
            label="畜种"
            placeholder="请选择畜种"
            readonly
            is-link
            @click="showAnimalPicker = true"
          />
          <van-field
            v-model="form.count"
            type="number"
            label="存栏数量"
            placeholder="请输入存栏数量"
          />
          <van-field
            v-model="form.healthStatus"
            label="健康状况"
            placeholder="请选择健康状况"
            readonly
            is-link
            @click="showStatusPicker = true"
          />
        </van-cell-group>

        <van-cell-group inset title="检查项目">
          <van-cell title="牲畜健康">
            <template #right-icon>
              <van-switch v-model="form.checkItems.health" size="20" />
            </template>
          </van-cell>
          <van-cell title="圈舍卫生">
            <template #right-icon>
              <van-switch v-model="form.checkItems.hygiene" size="20" />
            </template>
          </van-cell>
          <van-cell title="免疫记录">
            <template #right-icon>
              <van-switch v-model="form.checkItems.immunity" size="20" />
            </template>
          </van-cell>
          <van-cell title="消毒记录">
            <template #right-icon>
              <van-switch v-model="form.checkItems.disinfect" size="20" />
            </template>
          </van-cell>
        </van-cell-group>

        <van-cell-group inset title="异常情况" v-if="form.healthStatus === '异常'">
          <van-field
            v-model="form.abnormalDesc"
            type="textarea"
            placeholder="请描述异常情况"
            rows="3"
          />
        </van-cell-group>

        <van-cell-group inset title="现场照片">
          <van-cell>
            <van-uploader v-model="form.photos" multiple :max-count="6" />
          </van-cell>
        </van-cell-group>

        <van-cell-group inset title="备注">
          <van-field
            v-model="form.remark"
            type="textarea"
            placeholder="请输入备注信息"
            rows="3"
          />
        </van-cell-group>

        <div class="submit-button">
          <van-button type="warning" block size="large" native-type="submit">
            提交上报
          </van-button>
        </div>
      </van-form>
    </div>

    <!-- 选择器 -->
    <van-popup v-model:show="showFarmerPicker" position="bottom">
      <van-picker
        :columns="farmerOptions"
        @confirm="onFarmerConfirm"
        @cancel="showFarmerPicker = false"
      />
    </van-popup>

    <van-popup v-model:show="showAnimalPicker" position="bottom">
      <van-picker
        :columns="animalOptions"
        @confirm="onAnimalConfirm"
        @cancel="showAnimalPicker = false"
      />
    </van-popup>

    <van-popup v-model:show="showStatusPicker" position="bottom">
      <van-picker
        :columns="statusOptions"
        @confirm="onStatusConfirm"
        @cancel="showStatusPicker = false"
      />
    </van-popup>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'

const router = useRouter()

const form = reactive({
  farmer: '',
  animalType: '',
  count: '',
  healthStatus: '',
  checkItems: {
    health: true,
    hygiene: true,
    immunity: true,
    disinfect: true
  },
  abnormalDesc: '',
  photos: [],
  remark: ''
})

const showFarmerPicker = ref(false)
const showAnimalPicker = ref(false)
const showStatusPicker = ref(false)

const farmerOptions = ['巴特尔', '阿古达木', '乌力吉', '其木格', '苏和']
const animalOptions = ['牛', '羊', '猪', '马', '禽类']
const statusOptions = ['正常', '异常']

const goBack = () => {
  router.back()
}

const onFarmerConfirm = ({ selectedOptions }) => {
  form.farmer = selectedOptions[0].text
  showFarmerPicker.value = false
}

const onAnimalConfirm = ({ selectedOptions }) => {
  form.animalType = selectedOptions[0].text
  showAnimalPicker.value = false
}

const onStatusConfirm = ({ selectedOptions }) => {
  form.healthStatus = selectedOptions[0].text
  showStatusPicker.value = false
}

const onSubmit = () => {
  showToast('上报成功')
  setTimeout(() => {
    router.back()
  }, 1500)
}
</script>

<style lang="scss" scoped>
.report-page {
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
