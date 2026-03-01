<template>
  <div class="page-container">
    <div class="page-header">
      <h2>实验室采样</h2>
    </div>

    <div class="placeholder-container">
      <el-empty description="等待详细需求对齐" :image-size="200">
        <template #description>
          <div class="placeholder-text">
            <p class="main-text">等待详细需求对齐</p>
            <p class="sub-text">实验室采样涉及多种专项采样表（布病专项屠宰场/交易市场、通用专项采样等），表单结构复杂，需进一步对齐需求后再开发。</p>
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
