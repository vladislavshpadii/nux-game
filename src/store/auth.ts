import api from '@/api/api'
import { defineStore } from 'pinia'
import router from '@/router'

import type { AuthRequestDTO } from '@/types/auth'
import type { User } from '@/types/user'

export const useAuthStore = defineStore('auth', {
    actions: {
        async login(payload: AuthRequestDTO) {
            try {
                const { data }  = await api.get('/users')
                const user = data.find((user: User) => user.phone === payload.phoneNumber && user.username === payload.username)
                if (user) {
                    localStorage.setItem('token', user.id)
                    router.push('/')
                } else {
                    console.log('User not found')
                }
            } catch(e) {
                console.log('error', e)
            }
        }
    }
}) 