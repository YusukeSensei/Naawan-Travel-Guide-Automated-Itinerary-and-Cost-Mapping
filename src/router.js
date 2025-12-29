import { createRouter, createWebHistory } from 'vue-router'


import Home from './views/Home.vue'
import Dashboard from './views/Dashboard.vue'
import TouristSpots from './views/TouristSpots.vue'
import VisitorRecords from './views/VisitorRecords.vue'
import DashboardLayout from './layouts/DashboardLayout.vue'

const routes = [
  { path: '/', component: Home },
  {
    path: '/',
    component: DashboardLayout,
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'tourist-spots', component: TouristSpots },
      { path: 'visitor-records', component: VisitorRecords }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
