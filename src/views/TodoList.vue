<template>
<h2>Todo List</h2>
<div class="todo-filters">
    <Select v-model="filters.userId" :options="usersOptions" name="users" placeholder="User" class="w-30" />
    <Select v-model="filters.completed" :options="statusesOptions" name="completed" placeholder="Status" class="w-30" />
    <div class="w-30">
        <TextInput v-model="search" name="search" placeholder="Search by Title" />
    </div>
</div>
<AddTodoForm />
<TodoTable :todos="fullTodos" @toggle-favourite="toggleFavourite" />
</template>

<script lang="ts" setup>
import { onMounted, computed, reactive, watch, ref } from 'vue'
import { useTodoStore } from '@/store/todo';
import { useUsersStore } from '@/store/users'
import TodoTable from '@/components/TodoTable.vue';
import type { FullTodo, Todo } from '@/types/todos';
import AddTodoForm from '@/components/AddTodoForm.vue';

const todoStore = useTodoStore()
const usersStore = useUsersStore()

const search = ref('')
const favourites = ref<number[]>([])

const users = computed(() => usersStore.users)
const todos = computed<Todo[]>(() => todoStore.todos)

// cant find in API filter for `title` field (
const filteredTodos = computed<Todo[]>(() => todos.value.filter((todo) => todo.title.includes(search.value.toLowerCase())))
const favouriteTodo = computed(() => favourites.value)

const fullTodos = computed<FullTodo[]>(() => {
    const todos = filteredTodos.value.map((todo) => {
        const user = users.value.find((user) => user.id == todo.userId)
        const isFavourite = favouriteTodo.value && favouriteTodo.value.includes(todo.id)
        return { ...todo, user, isFavourite }
    })

    if (filters.completed === 'favorites') {
        const todosFavourite = todos.filter((todo) => todo.isFavourite)
        return todosFavourite
    }

    return todos
})

const usersOptions = computed(() => {
    const users = usersStore.users.map((user) => ({ value: user.id, label: user.username }))
    return [{ value: 0, label: 'All' }, ...users]
})

const statusesOptions = [
    {
        value: '',
        label: 'All'
    },
    {
        value: true,
        label: 'Completed'
    },
    {
        value: false,
        label: 'Uncompleted'
    },
    {
        value: 'favorites',
        label: 'Favorites'
    }
]

const filters = reactive({
    userId: 0,
    completed: ''
})

onMounted(async () => {
    await todoStore.getTodoList()
    await usersStore.getUsers()
    const storedFav = localStorage.getItem('favourites')
    if (storedFav) {
        favourites.value = JSON.parse(storedFav)
    }
})

const toggleFavourite = (id: number) => {
    const index = favourites.value.findIndex((element) => element === id)
    if (index < 0) {
        favourites.value.push(id)
    } else {
        favourites.value.splice(index, 1)
    }

    localStorage.setItem('favourites', JSON.stringify(favourites.value))
}

watch(filters, async () => {
    await todoStore.getTodoList(filters)
})
</script>

<style lang="scss" scoped>
.todo-filters {
    display: flex;
    justify-content: space-between;
}

.w-30 {
    width: 30%;
}
</style>