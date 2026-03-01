<template>
  <div class="page-container">
    <div class="page-header">
      <h2>屠宰企业标识</h2>
    </div>

    <div class="placeholder-container">
      <el-empty description="等待接入检疫标签平台" :image-size="200">
        <template #description>
          <div class="placeholder-text">
            <p class="main-text">等待接入检疫标签平台</p>
            <p class="sub-text">屠宰企业标识管理功能需要对接检疫标签平台，待平台接口就绪后进行开发。</p>
          </div>
        </template>
      </el-empty>
    </div>
  </div>
</template>

<script setup>
</script>

<style lang="scss" scoped>
.placeholder-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 500px;
  background: #fff;
  border-radius: 8px;
  padding: 40px;

  .placeholder-text {
    text-align: center;

    .main-text {
      font-size: 18px;
      font-weight: 600;
      color: #303133;
      margin-bottom: 12px;
    }

    .sub-text {
      font-size: 14px;
      color: #909399;
      line-height: 1.8;
      max-width: 500px;
    }
  }
}
</style>
