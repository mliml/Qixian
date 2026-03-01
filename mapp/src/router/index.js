import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/components/Layout.vue'

const routes = [
  {
    path: '/',
    component: Layout,
    redirect: '/home',
    children: [
      {
        path: 'home',
        name: 'Home',
        component: () => import('@/views/home/index.vue'),
        meta: { title: '首页', icon: 'home-o' }
      },
      {
        path: 'immunity',
        name: 'Immunity',
        component: () => import('@/views/immunity/index.vue'),
        meta: { title: '免疫', icon: 'shield-o' }
      },
      {
        path: 'disinfect',
        name: 'Disinfect',
        component: () => import('@/views/disinfect/index.vue'),
        meta: { title: '消毒', icon: 'spray' }
      },
      {
        path: 'supervision',
        name: 'Supervision',
        component: () => import('@/views/supervision/index.vue'),
        meta: { title: '防疫监督', icon: 'shield-o' }
      },
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('@/views/profile/index.vue'),
        meta: { title: '我的', icon: 'user-o' }
      },
      {
        path: 'sampling',
        name: 'Sampling',
        component: () => import('@/views/sampling/index.vue'),
        meta: { title: '采样' }
      },
      {
        path: 'laboratory',
        name: 'Laboratory',
        component: () => import('@/views/laboratory/index.vue'),
        meta: { title: '实验室' }
      },
      {
        path: 'harmless',
        name: 'Harmless',
        component: () => import('@/views/harmless/index.vue'),
        meta: { title: '无害处理' }
      }
    ]
  },
  // 二级页面 - 免疫
  {
    path: '/immunity/record',
    name: 'ImmunityRecord',
    component: () => import('@/views/immunity/record.vue'),
    meta: { title: '免疫记录' }
  },
  // 二级页面 - 消毒
  {
    path: '/disinfect/record',
    name: 'DisinfectRecord',
    component: () => import('@/views/disinfect/record.vue'),
    meta: { title: '消毒记录' }
  },
  // 二级页面 - 防疫监督
  {
    path: '/supervision/brucellosis',
    name: 'SupervisionBrucellosis',
    component: () => import('@/views/supervision/record-brucellosis.vue'),
    meta: { title: '布病流调记录' }
  },
  {
    path: '/supervision/routine',
    name: 'SupervisionRoutine',
    component: () => import('@/views/supervision/record-routine.vue'),
    meta: { title: '常规流调记录' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
