import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeComponent from '../views/HomeComponent.vue'
import { setPageRoute } from '../i18n'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'HomeComponent',
    component: HomeComponent
  },
  {
    path: '/practices',
    name: 'PracticesComponent',
    component: () => import('../views/PracticesComponent.vue')
  },
  {
    path: '/projects',
    name: 'ProjectsComponent',
    component: () => import('../views/ProjectsComponent.vue')
  },
  // Atypikhouse was removed from the site (2026-11-09): send old links to the project list
  {
    path: '/project/3',
    redirect: '/projects'
  },
  {
    path: "/project/:id",
    name: "ProjectDetailComponent",
    props: true,
    component: () => import('../views/ProjectDetailComponent.vue')
  },
  {
    path: '/politique',
    name: 'PolitiqueComponent',
    component: () => import('../views/PolitiqueComponent.vue')
  },
  // Must stay last: any unknown URL shows the 404 page
  {
    path: '*',
    name: 'NotFoundComponent',
    component: () => import('../views/NotFoundComponent.vue')
  }
]

function reduceMotion() {
  return Boolean(window.matchMedia) && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Keyboard and screen reader users continue from the section they picked, not from the top of the page
function focusSection(hash) {
  const section = document.getElementById(hash.slice(1))
  if (!section) return
  const target = section.querySelector('h2') || section
  target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })
}

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      // Wait for the page to render before scrolling to the section
      return new Promise(resolve => {
        setTimeout(() => {
          focusSection(to.hash)
          resolve({ selector: to.hash, offset: { x: 0, y: 96 }, behavior: reduceMotion() ? 'auto' : 'smooth' })
        }, 100)
      })
    }
    return savedPosition || { x: 0, y: 0 }
  }
})

// Each page gets its own tab title (see setPageRoute in src/i18n)
router.afterEach(to => setPageRoute(to))

export default router
