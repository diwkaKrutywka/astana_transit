import { createRouter, createWebHistory } from "vue-router";
import WelcomeScreen from "../views/WelcomeScreen.vue";
import AppealsScreen from "../views/AppealsScreen.vue";
import AppealDetails from "../views/AppealDetails.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "welcome",
      component: WelcomeScreen,
    },
    {
      path: "/appeals",
      name: "appeals",
      component: AppealsScreen,
    },
    {
      path: "/docmuents/:id",
      name: "appealDetails",
      component: AppealDetails,
    },
  ],
});

export default router;
