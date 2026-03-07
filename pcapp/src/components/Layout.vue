<template>
  <el-container class="layout-container">
    <!-- 侧边栏 -->
    <el-aside :width="isCollapse ? '64px' : '220px'" class="sidebar">
      <div class="logo">
        <img src="@/assets/logo.svg" alt="logo" class="logo-img" />
        <span v-show="!isCollapse" class="logo-text">数字防疫中心</span>
      </div>
      <el-scrollbar>
        <el-menu
          :default-active="activeMenu"
          class="sidebar-menu"
          background-color="#304156"
          text-color="#bfcbd9"
          active-text-color="#409eff"
          :collapse="isCollapse"
          :collapse-transition="false"
          router
        >
          <!-- 数字大屏 -->
          <el-menu-item index="/dashboard">
            <el-icon><Monitor /></el-icon>
            <template #title>数字大屏</template>
          </el-menu-item>

          <!-- 数据分析 -->
          <el-menu-item index="/analysis">
            <el-icon><DataAnalysis /></el-icon>
            <template #title>数据分析</template>
          </el-menu-item>

          <!-- 系统应用 -->
          <el-sub-menu index="system">
            <template #title>
              <el-icon><Setting /></el-icon>
              <span>系统应用</span>
            </template>
            <el-menu-item index="/system/center">中心管理</el-menu-item>
            <el-menu-item index="/system/sumu">苏木管理</el-menu-item>
            <el-menu-item index="/system/third-party">第三方管理</el-menu-item>
            <el-menu-item index="/system/farmer">养殖户管理</el-menu-item>
            <el-menu-item index="/system/dict">字典管理</el-menu-item>
            <el-menu-item index="/system/user">人员管理</el-menu-item>
            <el-menu-item index="/system/notice">通知公告</el-menu-item>
          </el-sub-menu>

          <!-- 01-免疫应用 -->
          <el-sub-menu index="immunity">
            <template #title>
              <el-icon><FirstAidKit /></el-icon>
              <span>01-免疫应用</span>
            </template>
            <el-menu-item index="/immunity/mandatory">强制免疫</el-menu-item>
            <el-menu-item index="/immunity/supplement">补免</el-menu-item>
            <el-menu-item index="/immunity/booster">加强免疫</el-menu-item>
            <el-menu-item index="/immunity/reaction">副反应鉴定表</el-menu-item>
          </el-sub-menu>

          <!-- 02-消毒灭源管理 -->
          <el-sub-menu index="disinfect">
            <template #title>
              <el-icon><Brush /></el-icon>
              <span>02-消毒灭源管理</span>
            </template>
            <el-menu-item index="/disinfect/sumu">苏木镇消毒</el-menu-item>
            <el-menu-item index="/disinfect/third-party">第三方消毒</el-menu-item>
          </el-sub-menu>

          <!-- 03-动物防疫监督 -->
          <el-sub-menu index="supervision">
            <template #title>
              <el-icon><View /></el-icon>
              <span>03-动物防疫监督</span>
            </template>
            <el-menu-item index="/supervision/brucellosis">布病流调</el-menu-item>
            <el-menu-item index="/supervision/routine">常规流调</el-menu-item>
            <el-menu-item index="/supervision/special">专项流调</el-menu-item>
          </el-sub-menu>

          <!-- 04-动物检疫管理 -->
          <el-sub-menu index="quarantine">
            <template #title>
              <el-icon><Stamp /></el-icon>
              <span>04-动物检疫管理</span>
            </template>
            <el-menu-item index="/quarantine/animal-tag">动物免疫标识佩戴登记表</el-menu-item>
            <el-menu-item index="/quarantine/origin">产地检疫</el-menu-item>
            <el-menu-item index="/quarantine/slaughter">屠宰检疫</el-menu-item>
            <el-menu-item index="/quarantine/echinococcosis">包虫病集中屠宰溯源登记表</el-menu-item>
          </el-sub-menu>

          <!-- 05-兽医实验室 -->
          <el-sub-menu index="laboratory">
            <template #title>
              <el-icon><FirstAidKit /></el-icon>
              <span>05-兽医实验室</span>
            </template>
            <el-menu-item index="/laboratory/submission">化验室检验样品送检单</el-menu-item>
            <el-menu-item index="/laboratory/sampling">实验室采样</el-menu-item>
            <el-menu-item index="/laboratory/testing">实验室检测</el-menu-item>
            <el-menu-item index="/laboratory/equipment">仪器设备管理</el-menu-item>
          </el-sub-menu>

          <!-- 06-无害化处理 -->
          <el-sub-menu index="harmless">
            <template #title>
              <el-icon><Delete /></el-icon>
              <span>06-无害化处理</span>
            </template>
            <el-menu-item index="/harmless/dead-animal">病死畜无害化处理</el-menu-item>
            <el-menu-item index="/harmless/medical-waste">医疗垃圾无害化处理</el-menu-item>
          </el-sub-menu>

          <!-- 07-边境动物疫情监测站 -->
          <el-sub-menu index="border">
            <template #title>
              <el-icon><MapLocation /></el-icon>
              <span>07-边境动物疫情监测站</span>
            </template>
            <el-menu-item index="/border/patrol">边境动物疫情观察点巡查记录表</el-menu-item>
          </el-sub-menu>

          <!-- 08-农畜产品监测站 -->
          <el-sub-menu index="agri-monitor">
            <template #title>
              <el-icon><Food /></el-icon>
              <span>08-农畜产品监测站</span>
            </template>
            <el-menu-item index="/agri-monitor/rapid">快速检测</el-menu-item>
            <el-menu-item index="/agri-monitor/supervision">监督抽检</el-menu-item>
            <el-menu-item index="/agri-monitor/routine">例行监测</el-menu-item>
          </el-sub-menu>
        </el-menu>
      </el-scrollbar>
    </el-aside>

    <el-container class="main-container">
      <!-- 顶部导航栏 -->
      <el-header class="header">
        <div class="header-left">
          <el-icon class="collapse-btn" @click="toggleSidebar">
            <Fold v-if="!isCollapse" />
            <Expand v-else />
          </el-icon>
          <el-breadcrumb separator="/">
            <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
            <el-breadcrumb-item v-for="item in breadcrumbs" :key="item.path">
              {{ item.title }}
            </el-breadcrumb-item>
          </el-breadcrumb>
        </div>
        <div class="header-right">
          <el-dropdown>
            <span class="user-dropdown">
              <el-avatar :size="32" src="" />
              <span class="username">管理员</span>
              <el-icon><ArrowDown /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item>个人中心</el-dropdown-item>
                <el-dropdown-item>修改密码</el-dropdown-item>
                <el-dropdown-item divided>退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>

      <!-- 主内容区 -->
      <el-main class="main-content">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isCollapse = ref(false)

const activeMenu = computed(() => route.path)

const breadcrumbs = computed(() => {
  const matched = route.matched.filter(item => item.meta && item.meta.title)
  return matched.map(item => ({
    path: item.path,
    title: item.meta.title
  }))
})

const toggleSidebar = () => {
  isCollapse.value = !isCollapse.value
}
</script>

<style lang="scss" scoped>
.layout-container {
  height: 100vh;
}

.sidebar {
  background-color: #304156;
  transition: width 0.3s;
  overflow: hidden;

  .logo {
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #263445;

    .logo-img {
      width: 32px;
      height: 32px;
    }

    .logo-text {
      color: #fff;
      font-size: 16px;
      font-weight: 600;
      margin-left: 10px;
      white-space: nowrap;
    }
  }

  .sidebar-menu {
    border-right: none;

    &:not(.el-menu--collapse) {
      width: 220px;
    }
  }
}

.main-container {
  display: flex;
  flex-direction: column;
}

.header {
  height: 60px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);

  .header-left {
    display: flex;
    align-items: center;

    .collapse-btn {
      font-size: 20px;
      cursor: pointer;
      margin-right: 20px;

      &:hover {
        color: #409eff;
      }
    }
  }

  .header-right {
    .user-dropdown {
      display: flex;
      align-items: center;
      cursor: pointer;

      .username {
        margin: 0 8px;
        font-size: 14px;
      }
    }
  }
}

.main-content {
  background: #f5f7fa;
  padding: 20px;
  overflow-y: auto;
}
</style>
