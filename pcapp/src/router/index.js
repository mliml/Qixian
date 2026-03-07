import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/components/Layout.vue'

const routes = [
  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [
      // 数字大屏
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '数字大屏', icon: 'Monitor' }
      },
      // 数据分析
      {
        path: 'analysis',
        name: 'Analysis',
        component: () => import('@/views/analysis/index.vue'),
        meta: { title: '数据分析', icon: 'DataAnalysis' }
      },
      // 系统应用
      {
        path: 'system',
        name: 'System',
        meta: { title: '系统应用', icon: 'Setting' },
        children: [
          {
            path: 'center',
            name: 'CenterManage',
            component: () => import('@/views/system/center.vue'),
            meta: { title: '中心管理' }
          },
          {
            path: 'sumu',
            name: 'SumuManage',
            component: () => import('@/views/system/sumu.vue'),
            meta: { title: '苏木管理' }
          },
          {
            path: 'third-party',
            name: 'ThirdPartyManage',
            component: () => import('@/views/system/third-party.vue'),
            meta: { title: '第三方管理' }
          },
          {
            path: 'farmer',
            name: 'FarmerManage',
            component: () => import('@/views/system/farmer.vue'),
            meta: { title: '养殖户管理' }
          },
          {
            path: 'dict',
            name: 'DictManage',
            component: () => import('@/views/system/dict.vue'),
            meta: { title: '字典管理' }
          },
          {
            path: 'user',
            name: 'UserManage',
            component: () => import('@/views/system/user.vue'),
            meta: { title: '人员管理' }
          },
          {
            path: 'notice',
            name: 'NoticeManage',
            component: () => import('@/views/system/notice.vue'),
            meta: { title: '通知公告' }
          }
        ]
      },
      // 01-免疫应用
      {
        path: 'immunity',
        name: 'Immunity',
        meta: { title: '01-免疫应用', icon: 'FirstAidKit' },
        children: [
          {
            path: 'mandatory',
            name: 'MandatoryImmunity',
            component: () => import('@/views/immunity/mandatory.vue'),
            meta: { title: '强制免疫' }
          },
          {
            path: 'supplement',
            name: 'SupplementImmunity',
            component: () => import('@/views/immunity/supplement.vue'),
            meta: { title: '补免' }
          },
          {
            path: 'booster',
            name: 'BoosterImmunity',
            component: () => import('@/views/immunity/booster.vue'),
            meta: { title: '加强免疫' }
          },
          {
            path: 'reaction',
            name: 'ImmunityReaction',
            component: () => import('@/views/immunity/reaction.vue'),
            meta: { title: '副反应鉴定表' }
          }
        ]
      },
      // 02-消毒灭源管理
      {
        path: 'disinfect',
        name: 'Disinfect',
        meta: { title: '02-消毒灭源管理', icon: 'Brush' },
        children: [
          {
            path: 'sumu',
            name: 'SumuDisinfect',
            component: () => import('@/views/disinfect/sumu.vue'),
            meta: { title: '苏木镇消毒' }
          },
          {
            path: 'third-party',
            name: 'ThirdPartyDisinfect',
            component: () => import('@/views/disinfect/third-party.vue'),
            meta: { title: '第三方消毒' }
          }
        ]
      },
      // 03-动物防疫监督
      {
        path: 'supervision',
        name: 'Supervision',
        meta: { title: '03-动物防疫监督', icon: 'View' },
        children: [
          {
            path: 'brucellosis',
            name: 'BrucellosisSurvey',
            component: () => import('@/views/supervision/brucellosis.vue'),
            meta: { title: '布病流调' }
          },
          {
            path: 'routine',
            name: 'RoutineSurvey',
            component: () => import('@/views/supervision/routine.vue'),
            meta: { title: '常规流调' }
          },
          {
            path: 'special',
            name: 'SpecialSurvey',
            component: () => import('@/views/supervision/special.vue'),
            meta: { title: '专项流调' }
          }
        ]
      },
      // 04-动物检疫管理
      {
        path: 'quarantine',
        name: 'Quarantine',
        meta: { title: '04-动物检疫管理', icon: 'Stamp' },
        children: [
          {
            path: 'animal-tag',
            name: 'AnimalTag',
            component: () => import('@/views/quarantine/animal-tag.vue'),
            meta: { title: '动物免疫标识佩戴登记表' }
          },
          {
            path: 'origin',
            name: 'OriginQuarantine',
            component: () => import('@/views/quarantine/origin.vue'),
            meta: { title: '产地检疫' }
          },
          {
            path: 'slaughter',
            name: 'SlaughterQuarantine',
            component: () => import('@/views/quarantine/slaughter.vue'),
            meta: { title: '屠宰检疫' }
          },
          {
            path: 'echinococcosis',
            name: 'Echinococcosis',
            component: () => import('@/views/quarantine/echinococcosis.vue'),
            meta: { title: '包虫病集中屠宰溯源登记表' }
          }
        ]
      },
      // 05-兽医实验室
      {
        path: 'laboratory',
        name: 'Laboratory',
        meta: { title: '05-兽医实验室', icon: 'Help' },
        children: [
          {
            path: 'submission',
            name: 'LabSubmission',
            component: () => import('@/views/laboratory/submission.vue'),
            meta: { title: '化验室检验样品送检单' }
          },
          {
            path: 'sampling',
            name: 'LabSampling',
            component: () => import('@/views/laboratory/sampling.vue'),
            meta: { title: '实验室采样' }
          },
          {
            path: 'testing',
            name: 'LabTesting',
            component: () => import('@/views/laboratory/testing.vue'),
            meta: { title: '实验室检测' }
          },
          {
            path: 'equipment',
            name: 'LabEquipment',
            component: () => import('@/views/laboratory/equipment.vue'),
            meta: { title: '仪器设备管理' }
          }
        ]
      },
      // 06-无害化处理
      {
        path: 'harmless',
        name: 'Harmless',
        meta: { title: '06-无害化处理', icon: 'Delete' },
        children: [
          {
            path: 'dead-animal',
            name: 'DeadAnimalProcess',
            component: () => import('@/views/harmless/dead-animal.vue'),
            meta: { title: '病死畜无害化处理' }
          },
          {
            path: 'medical-waste',
            name: 'MedicalWasteProcess',
            component: () => import('@/views/harmless/medical-waste.vue'),
            meta: { title: '医疗垃圾无害化处理' }
          }
        ]
      },
      // 07-边境动物疫情监测站
      {
        path: 'border',
        name: 'Border',
        meta: { title: '07-边境动物疫情监测站', icon: 'MapLocation' },
        children: [
          {
            path: 'patrol',
            name: 'BorderPatrol',
            component: () => import('@/views/border/patrol.vue'),
            meta: { title: '边境动物疫情观察点巡查记录表' }
          }
        ]
      },
      // 08-农畜产品监测站
      {
        path: 'agri-monitor',
        name: 'AgriMonitor',
        meta: { title: '08-农畜产品监测站', icon: 'Food' },
        children: [
          {
            path: 'rapid',
            name: 'RapidTest',
            component: () => import('@/views/agri-monitor/rapid.vue'),
            meta: { title: '快速检测' }
          },
          {
            path: 'supervision',
            name: 'AgriSupervision',
            component: () => import('@/views/agri-monitor/supervision.vue'),
            meta: { title: '监督抽检' }
          },
          {
            path: 'routine',
            name: 'AgriRoutine',
            component: () => import('@/views/agri-monitor/routine.vue'),
            meta: { title: '例行监测' }
          }
        ]
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
