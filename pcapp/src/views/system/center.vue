<template>
  <div class="page-container">
    <div class="page-header">
      <h2>中心管理</h2>
    </div>

    <div class="card-container">
      <el-form :model="centerInfo" label-width="120px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="中心名称">
              <el-input v-model="centerInfo.name" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="中心编码">
              <el-input v-model="centerInfo.code" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="负责人">
              <el-input v-model="centerInfo.leader" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="联系电话">
              <el-input v-model="centerInfo.phone" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="中心地址">
              <el-input v-model="centerInfo.address" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="中心简介">
              <el-input v-model="centerInfo.description" type="textarea" :rows="4" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item>
          <el-button type="primary">保存修改</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const centerInfo = reactive({
  name: '旗县动物疫病预防控制中心',
  code: 'FYCY-001',
  leader: '张主任',
  phone: '0471-1234567',
  address: '内蒙古自治区XX市XX旗XX路XX号',
  description: '负责全旗动物疫病预防控制、动物卫生监督、畜牧业技术推广等工作。'
})
</script>
