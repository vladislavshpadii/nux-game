<template>
  <div class="table-wrapper">
    <table border="1" cellspacing="0" cellpadding="10" class="task-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Completed</th>
          <th>Username</th>
          <th>User ID</th>
          <th>Email</th>
          <th></th>
        </tr>
      </thead>
      <tbody class="task-table-body">
        <tr v-for="todo in todos" :key="todo.id">
          <td>{{ todo.id }}</td>
          <td>{{ todo.title }}</td>
          <td>
            <span :style="{ color: todo.completed ? 'green' : 'red' }">
              {{ todo.completed ? 'Yes' : 'No' }}
            </span>
          </td>
          <td>{{ todo.user?.username }}</td>
          <td>{{ todo.user?.id }}</td>
          <td>{{ todo.user?.email }}</td>
          <td>
            <Button @click="toggleFavourite(todo)" :label="todo.isFavourite ? 'Remove from Favourites' : 'Add to Favourites'" />
          </td>
        </tr>
        <tr v-if="!todos.length">
          Not Found
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script lang="ts" setup>
import type { FullTodo } from '@/types/todos';

defineProps<{
    todos: FullTodo[]
}>()

const emit = defineEmits<{
  'toggle-favourite': [number];
}>()

const toggleFavourite = (todo: FullTodo) => {
    emit('toggle-favourite', todo.id)
}
</script>

<style lang="scss" scoped>
.table-wrapper {
  max-height: 500px;
  overflow: auto;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.task-table {
  width: 100%;
  border-collapse: collapse;

  th, td {
    border: 1px solid #ddd;
    padding: 12px 16px;
    text-align: left;
  }
}

.task-table th {
  background: #f5f5f5;
  position: sticky;
  top: 0;
  z-index: 2;
}
</style>