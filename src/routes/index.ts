import { createRouter, createWebHistory } from "vue-router";
import CategoryCreateView from "../views/Books/CategoryCreateView.vue";

const routes = [
  { path: "/books", component: CategoryCreateView },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
