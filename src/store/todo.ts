import api from '@/api/api'
import { defineStore } from 'pinia'
import type { Todo, AddTodoDTO } from '@/types/todos'

export const useTodoStore = defineStore('todo', {
    state: () => ({
        todos: [] as Todo[]
    }),
    actions: {
        async getTodoList(payload?: { userId: number, completed: string }) {
            const params: Record<string, string | number> = {}

            if (payload?.completed && payload.completed !== 'favorites') {
                params.completed = payload?.completed
            }

            if (payload?.userId && payload?.userId != 0) {
                params.userId = payload?.userId
            }

            try {
                const { data }  = await api.get('/todos', { params })
                this.todos = data
            } catch(e) {
                console.log('error', e)
            }
        },

        async createTodo(payload: AddTodoDTO) {
            try {
                const { data } = await api.post('/todos', { payload })
                console.log('data', data)
                this.todos.unshift({
                    id: data.id,
                    title: payload.title,
                    userId: payload.userId,
                    completed: false
                })
            } catch (e) {
                console.log('error', e)
            }
        }
    }
}) 