<template>
  <div class="page-container">
    <div class="page-header">
      <h2>专项流调</h2>
    </div>

    <div class="placeholder-container">
      <el-empty description="等待详细需求解释" :image-size="200">
        <template #description>
          <div class="placeholder-text">
            <p class="main-text">该模块正在等待详细需求解释</p>
            <p class="sub-text">专项流调涉及多种不同类型的调查表（马沙门氏菌、山羊传胸、羊支原体、马属动物疫病等），需进一步明确具体需求后再开发。</p>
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
