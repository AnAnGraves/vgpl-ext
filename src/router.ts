import { createRouter, createWebHistory } from "vue-router";

import IndexPage from "@/pages/IndexPage.vue";
import PanelPage from "./pages/PanelPage.vue";
import ConfigPage from "./pages/ConfigPage.vue";

const routes = [
  {
    path: "/",
    component: IndexPage,
    meta: {
      title: "VGPL Twitch",
    },
  },
  {
    path: "/panel",
    component: PanelPage,
    meta: {
      title: "VGPL Twitch",
    },
  },
  {
    path: "/config",
    component: ConfigPage,
    meta: {
      title: "VGPL Twitch",
    },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
