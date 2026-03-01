<template>
  <div class="layout">
    <router-view />
    <van-tabbar v-model="active" route>
      <van-tabbar-item
        v-for="tab in tabs"
        :key="tab.path"
        replace
        :to="tab.path"
        :icon="tab.icon"
      >{{ tab.label }}</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRole } from '@/composables/useRole'

const active = ref(0)
const { tabs } = useRole()
</script>

<style lang="scss" scoped>
.layout {
  min-height: 100vh;
  padding-bottom: 50px;
}
</style>
