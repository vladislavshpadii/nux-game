import api from '@/api/api'
import { defineStore } from 'pinia'
import type { User } from '@/types/user'

export const useUsersStore = defineStore('users', {
    state: () => ({
        users: [] as User[]
    }),
    actions: {
        async getUsers() {
            try {
                const { data }  = await api.get('/users')
                this.users = data
            } catch(e) {
                console.log('error', e)
            }
        }
    }
}) 