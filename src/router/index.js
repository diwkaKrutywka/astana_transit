import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../stores/auth";
import WelcomeScreen from "../views/WelcomeScreen.vue";
import AppealsScreen from "../views/AppealsScreen.vue";
import AppealDetails from "../views/AppealDetails.vue";
import LoginPage from "../views/LoginPage.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/login",
      name: "login",
      component: LoginPage,
      meta: { requiresGuest: true }
    },
    {
      path: "/",
      name: "welcome",
      component: WelcomeScreen,
      meta: { requiresAuth: true }
    },
    {
      path: "/appeals",
      name: "appeals",
      component: AppealsScreen,
      meta: { requiresAuth: true }
    },
    {
      path: "/docmuents/:id",
      name: "appealDetails",
      component: AppealDetails,
      meta: { requiresAuth: true }
    },
  ],
});

// Навигационная защита
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore();
  
  // Восстанавливаем данные аутентификации при первом запуске
  if (!authStore.isAuthenticated) {
    authStore.restoreAuthData();
  }

  // Если маршрут требует аутентификации
  if (to.meta.requiresAuth) {
    if (authStore.isLoggedIn) {
      next();
    } else {
      next('/login');
    }
  }
  // Если маршрут только для гостей (например, логин)
  else if (to.meta.requiresGuest) {
    if (authStore.isLoggedIn) {
      next('/');
    } else {
      next();
    }
  }
  // Обычные маршруты
  else {
    next();
  }
});

export default router;
