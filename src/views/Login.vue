<template>
    <div class="login-container">
        <div>
            <Form :rules="rules" :on-submit="handleSubmit" v-slot="{ isValid }" class="login-form">
                <TextInput v-model="userData.username" name="username" placeholder="Username" />
                <div class="my-4">
                    <TextInput v-model="userData.phoneNumber" name="phoneNumber" placeholder="Phone Number" />
                </div>

                <Button type="submit" :disabled="!isValid" label="Register" />
            </Form>
        </div>
    </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

import type { AuthRequestDTO } from '@/types/auth'
import { useAuthStore } from '@/store/auth'

const authStore = useAuthStore()

const userData = reactive<AuthRequestDTO>({
    username: '',
    phoneNumber: ''
})

const rules = {
  username: (v: string) => (!v ? 'Username is required' : null),
  phoneNumber: (v: string): string | null => {
    if (!v) return 'Phone number is required'
    if (!/^[+0-9\s\-()x]*$/.test(v)) return 'Invalid phone number'
    return null
  }
}

const handleSubmit = () => {
    authStore.login(userData)
}
</script>

<style lang="scss" scoped>
.login {
    &-container {
        display: flex;
        width: 100%;
        height: 100vh;
        justify-content: center;
        align-items: center;
    }

    &-form {
        width: 300px;
        text-align: center;
        padding: 20px;
        border: 1px solid;
        border-radius: 8px;
    }
}

.my-4 {
    margin: 16px 0;
}
</style>