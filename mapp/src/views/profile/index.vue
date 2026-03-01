<template>
  <div class="profile-page">
    <!-- 用户信息头部 -->
    <div class="user-header">
      <div class="user-info">
        <img src="@/assets/logo.svg" alt="avatar" class="user-avatar" />
        <div class="user-detail">
          <div class="user-name">张伟</div>
          <div class="user-dept">防疫一科 · {{ roleLabel }}</div>
        </div>
      </div>
      <div class="work-stats">
        <div class="stat-item">
          <div class="stat-value">156</div>
          <div class="stat-label">本月任务</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">142</div>
          <div class="stat-label">已完成</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">91%</div>
          <div class="stat-label">完成率</div>
        </div>
      </div>
    </div>

    <!-- 功能菜单 -->
    <van-cell-group inset class="menu-group">
      <van-cell title="我的任务" icon="todo-list-o" is-link to="/immunity" />
      <van-cell title="工作统计" icon="bar-chart-o" is-link />
      <van-cell title="消息通知" icon="bell" is-link>
        <template #right-icon>
          <van-badge :content="3" max="99">
            <van-icon name="arrow" />
          </van-badge>
        </template>
      </van-cell>
    </van-cell-group>

    <van-cell-group inset class="menu-group">
      <van-cell title="个人信息" icon="user-o" is-link />
      <van-cell title="修改密码" icon="lock" is-link />
      <van-cell title="系统设置" icon="setting-o" is-link />
    </van-cell-group>

    <!-- 角色切换（演示用） -->
    <van-cell-group inset title="角色切换（演示用）" class="menu-group">
      <van-radio-group v-model="currentRole" @change="onRoleChange">
        <van-cell
          v-for="role in allRoles"
          :key="role.key"
          :title="role.label"
          clickable
          @click="currentRole = role.key"
        >
          <template #right-icon>
            <van-radio :name="role.key" />
          </template>
        </van-cell>
      </van-radio-group>
    </van-cell-group>

    <van-cell-group inset class="menu-group">
      <van-cell title="帮助中心" icon="question-o" is-link />
      <van-cell title="意见反馈" icon="comment-o" is-link />
      <van-cell title="关于我们" icon="info-o" is-link />
    </van-cell-group>

    <!-- 退出登录按钮 -->
    <div class="logout-button">
      <van-button plain block type="danger" @click="handleLogout">退出登录</van-button>
    </div>

    <!-- 版本信息 -->
    <div class="version-info">
      <p>数字防疫中心 v1.0.0</p>
    </div>
  </div>
</template>

<script setup>
import { showDialog } from 'vant'
import { useRouter } from 'vue-router'
import { useRole } from '@/composables/useRole'

const router = useRouter()
const { currentRole, setRole, roleLabel, allRoles } = useRole()

const onRoleChange = (role) => {
  setRole(role)
  router.replace('/home')
}

const handleLogout = () => {
  showDialog({
    title: '提示',
    message: '确定要退出登录吗？',
    showCancelButton: true
  }).then(() => {
    // 退出登录逻辑
    console.log('退出登录')
  }).catch(() => {
    // 取消
  })
}
</script>

<style lang="scss" scoped>
.profile-page {
  min-height: 100vh;
  background: #f7f8fa;
  padding-bottom: 80px;
}

.user-header {
  background: linear-gradient(135deg, #1989fa, #4dabff);
  padding: 30px 20px 40px;
  color: #fff;

  .user-info {
    display: flex;
    align-items: center;
    margin-bottom: 24px;

    .user-avatar {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      border: 3px solid rgba(255, 255, 255, 0.3);
      margin-right: 16px;
      background: #fff;
    }

    .user-detail {
      .user-name {
        font-size: 20px;
        font-weight: 500;
        margin-bottom: 4px;
      }

      .user-dept {
        font-size: 14px;
        opacity: 0.8;
      }
    }
  }

  .work-stats {
    display: flex;
    justify-content: space-around;
    background: rgba(255, 255, 255, 0.15);
    border-radius: 12px;
    padding: 16px;

    .stat-item {
      text-align: center;

      .stat-value {
        font-size: 22px;
        font-weight: 600;
      }

      .stat-label {
        font-size: 12px;
        opacity: 0.8;
        margin-top: 4px;
      }
    }
  }
}

.menu-group {
  margin-top: 12px;
}

.logout-button {
  padding: 20px 16px 0;
}

.version-info {
  text-align: center;
  padding: 20px;
  color: #969799;
  font-size: 12px;
}
</style>
