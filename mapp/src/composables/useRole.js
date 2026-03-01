import { ref, computed } from 'vue'

const ROLE_TABS = {
  fangyi: {
    label: '防疫员',
    tabs: [
      { path: '/home', icon: 'home-o', label: '首页' },
      { path: '/immunity', icon: 'shield-o', label: '免疫' },
      { path: '/sampling', icon: 'filter-o', label: '采样' },
      { path: '/profile', icon: 'user-o', label: '我的' }
    ]
  },
  sumu: {
    label: '苏木工作人员',
    tabs: [
      { path: '/home', icon: 'home-o', label: '首页' },
      { path: '/disinfect', icon: 'fire-o', label: '消毒' },
      { path: '/supervision', icon: 'shield-o', label: '防疫' },
      { path: '/profile', icon: 'user-o', label: '我的' }
    ]
  },
  thirdparty: {
    label: '第三方员工',
    tabs: [
      { path: '/home', icon: 'home-o', label: '首页' },
      { path: '/disinfect', icon: 'fire-o', label: '消毒' },
      { path: '/profile', icon: 'user-o', label: '我的' }
    ]
  },
  center: {
    label: '中心人员',
    tabs: [
      { path: '/home', icon: 'home-o', label: '首页' },
      { path: '/laboratory', icon: 'eye-o', label: '实验室' },
      { path: '/harmless', icon: 'delete-o', label: '无害处理' },
      { path: '/profile', icon: 'user-o', label: '我的' }
    ]
  }
}

const stored = localStorage.getItem('currentRole')
const currentRole = ref(stored && ROLE_TABS[stored] ? stored : 'fangyi')

const allRoles = Object.entries(ROLE_TABS).map(([key, val]) => ({
  key,
  label: val.label
}))

export function useRole() {
  const tabs = computed(() => ROLE_TABS[currentRole.value].tabs)
  const roleLabel = computed(() => ROLE_TABS[currentRole.value].label)

  function setRole(role) {
    if (ROLE_TABS[role]) {
      currentRole.value = role
      localStorage.setItem('currentRole', role)
    }
  }

  return { currentRole, setRole, tabs, roleLabel, allRoles }
}
