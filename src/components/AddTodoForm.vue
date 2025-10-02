<template>
    <Form :rules="rules" :on-submit="createTodo" v-slot="{ isValid }" class="create-todo">
        <h2>Create Todo</h2>
        <Select v-model="todo.userId" :options="usersOptions" name="userId" placeholder="Select User" class="w-30" />
        <div class="w-30">
            <TextInput v-model="todo.title" name="title" placeholder="Enter Title" />
        </div>
        <Button label="Create" type="submit" :disabled="!isValid" />
    </Form>
</template>

<script lang="ts" setup>
import { reactive, computed } from 'vue';
import { useUsersStore } from '@/store/users'
import { useTodoStore } from '@/store/todo';

const usersStore = useUsersStore()
const todoStore = useTodoStore()
const usersOptions = computed(() => usersStore.users.map((user) => ({ value: user.id, label: user.username })))

const rules = {
  userId: (v: number) => (!v ? 'User is required' : null),
  title: (v: string): string | null => (!v ? 'Title is required' : null)
}

const todo = reactive({
    userId: 0,
    title: ''
})

const createTodo = () => {
    todoStore.createTodo(todo)
}
</script>

<style lang="scss" scoped>
.create-todo {
    display: flex;
    padding: 8px;
    border-radius: 8px;
    border: 1px solid;
    justify-content: space-between;
    align-items: center;
    margin: 20px 0;
}

.w-30 {
    width: 30%;
}
</style>