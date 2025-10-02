import { createRouter, createWebHistory } from 'vue-router';

import Login from '@/views/Login.vue';
import TodoList from '@/views/TodoList.vue';

const routes = [
  { path: '/', component: TodoList },
  { path: '/login', component: Login },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;