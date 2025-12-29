<template>
  <div class="dashboard-layout-col">
    <header class="dashboard-header">
      <button class="menu-btn" aria-label="Menu" @click="sidebarOpen = true">
        <span class="menu-icon">
          <span class="menu-bar"></span>
          <span class="menu-bar"></span>
          <span class="menu-bar"></span>
        </span>
      </button>
      <div class="dashboard-header-titles">
        <div class="dashboard-header-title">Municipality of Naawan</div>
        <div class="dashboard-header-sub">Tourism Promotion and Destination System</div>
      </div>
      <div class="dashboard-header-right">
        <div class="dashboard-header-notif">
          <span class="notif-icon"></span>
          <span class="notif-badge">5</span>
        </div>
        <div class="dashboard-header-user">
          <span class="user-circle">MS</span>
          <div class="user-info">
            <div class="user-name">Maria Santos</div>
            <div class="user-role">Tourism Officer</div>
          </div>
        </div>
      </div>
    </header>
    <div class="dashboard-main-row">
      <!-- Sidebar overlay -->
      <div :class="['sidebar', { open: sidebarOpen }]">
        <div class="sidebar-header">
          <img src='https://tse1.mm.bing.net/th/id/OIP.mlSOFlCtf6pVgrzqSG8IHgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3' class="sidebar-logo" />
          <div>
            <div class="sidebar-title">Naawan</div>
            <div class="sidebar-sub">Tourism</div>
          </div>
          <button class="sidebar-close" @click="sidebarOpen = false">&times;</button>
        </div>
        <nav class="sidebar-menu">
          <a class="sidebar-link" :class="{active: $route.path === '/dashboard'}" @click.prevent="goTo('/dashboard')"><span class="sidebar-icon">&#128200;</span> Dashboard</a>
          <a class="sidebar-link" :class="{active: $route.path === '/tourist-spots'}" @click.prevent="goTo('/tourist-spots')"><span class="sidebar-icon">&#128205;</span> Tourist Spots</a>
          <a class="sidebar-link" :class="{active: $route.path === '/visitor-records'}" @click.prevent="goTo('/visitor-records')"><span class="sidebar-icon">&#128221;</span> Visitor Records</a>
          <a class="sidebar-link"><span class="sidebar-icon">&#128273;</span> QR Codes</a>
          <a class="sidebar-link"><span class="sidebar-icon">&#128172;</span> Feedback & Reviews</a>
          <a class="sidebar-link"><span class="sidebar-icon">&#128279;</span> Tourism Circuit</a>
          <a class="sidebar-link"><span class="sidebar-icon">&#128196;</span> Reports</a>
          <a class="sidebar-link"><span class="sidebar-icon">&#8505;</span> About & Contact</a>
        </nav>
      </div>
      <div :class="['sidebar-backdrop', { show: sidebarOpen }]" @click="sidebarOpen = false"></div>
      <!-- Main content below header, full width when sidebar closed -->
      <div class="dashboard-main-content">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
const sidebarOpen = ref(false)
const router = useRouter()
const route = useRoute()
function goTo(path) {
  sidebarOpen.value = false
  router.push(path)
}
</script>

<style scoped>
.dashboard-layout-col {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
.dashboard-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 32px 10px 32px;
  border-bottom: 1px solid #ececec;
  background: #fff;
  z-index: 10;
  position: relative;
}
.dashboard-header-titles {
  display: flex;
  flex-direction: column;
}
.dashboard-header-title {
  font-weight: 700;
  font-size: 1.25rem;
  color: #222;
}
.dashboard-header-sub {
  font-size: 0.95rem;
  color: #666;
}
.dashboard-header-right {
  display: flex;
  align-items: center;
  gap: 18px;
}
.dashboard-header-notif {
  position: relative;
}
.notif-icon {
  display: inline-block;
  width: 22px;
  height: 22px;
  background: url('data:image/svg+xml;utf8,<svg width="22" height="22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11 2a6 6 0 0 1 6 6v3.5c0 .38.21.73.55.9l1.45.72a1 1 0 0 1-.45 1.9H3a1 1 0 0 1-.45-1.9l1.45-.72A1 1 0 0 0 5 11.5V8a6 6 0 0 1 6-6Z" fill="%23666"/><circle cx="11" cy="18" r="2" fill="%23666"/></svg>') center/cover no-repeat;
}
.notif-badge {
  position: absolute;
  top: -6px;
  right: -8px;
  background: #e53e3e;
  color: #fff;
  font-size: 0.8rem;
  font-weight: 700;
  border-radius: 50%;
  padding: 2px 7px;
}
.dashboard-header-user {
  display: flex;
  align-items: center;
  gap: 10px;
}
.user-circle {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #f3f3f3;
  color: #222;
  font-weight: 700;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #ccc;
}
.user-info {
  display: flex;
  flex-direction: column;
}
.user-name {
  font-weight: 600;
  color: #222;
}
.user-role {
  font-size: 0.9rem;
  color: #666;
}
.dashboard-main-row {
  display: flex;
  flex: 1 1 auto;
  min-height: 0;
}
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  width: 320px;
  height: 100vh;
  background: #fff;
  box-shadow: 2px 0 16px rgba(0,0,0,0.08);
  z-index: 100;
  transform: translateX(-100%);
  transition: transform 0.2s;
  display: flex;
  flex-direction: column;
}
.sidebar.open {
  transform: translateX(0);
}
.sidebar-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 18px 18px 10px 18px;
  border-bottom: 1px solid #ececec;
}
.sidebar-logo {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #fff;
  object-fit: cover;
  border: 2px solid #eee;
}
.sidebar-title {
  font-weight: 700;
  font-size: 1.1rem;
  color: #222;
}
.sidebar-sub {
  font-size: 0.95rem;
  color: #666;
}
.sidebar-close {
  margin-left: auto;
  background: none;
  border: none;
  font-size: 2rem;
  color: #222;
  cursor: pointer;
}
.sidebar-menu {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 18px 0 0 0;
}
.sidebar-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  color: #222;
  font-size: 1.05rem;
  border-radius: 10px;
  text-decoration: none;
  font-weight: 500;
  transition: background 0.15s, color 0.15s;
}
.sidebar-link.active, .sidebar-link:hover {
  background: #e6f0ff;
  color: #2563eb;
}
.sidebar-icon {
  font-size: 1.25rem;
  width: 24px;
  text-align: center;
}
.sidebar-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.18);
  z-index: 99;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s;
}
.sidebar-backdrop.show {
  opacity: 1;
  pointer-events: auto;
}
.dashboard-main-content {
  flex: 1 1 auto;
  min-width: 0;
  padding: 32px 32px 0 32px;
  background: #fff;
}
/* Hamburger menu icon styles */
.menu-icon {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 28px;
  height: 28px;
}
.menu-bar {
  width: 22px;
  height: 3px;
  background: #222;
  border-radius: 2px;
  margin: 2px 0;
  display: block;
}
</style>
