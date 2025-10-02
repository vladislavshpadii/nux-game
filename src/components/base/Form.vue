<template>
    <form @submit.prevent="onSubmit">
        <slot :is-valid="isValid" />
    </form>
</template>

<script setup lang="ts">
import { reactive, computed, provide } from 'vue'
import type { FormContext, FormFieldValidatorFn } from '@/types/base/Form'; 

const props = defineProps<{
    rules: Record<string, FormFieldValidatorFn>
    onSubmit?: (values: Record<string, string>) => void
}>()

const values = reactive<Record<string, string>>({})
const errors = reactive<Record<string, string | null>>({})

const registerField = (name: string) => {
  if (!(name in values)) values[name] = ''
}

const validateField = (name: string) => {
  const rule = props.rules[name] || null
  const value = values[name] as string
  errors[name] = rule ? rule(value) : null
}

const updateValue = (name: string, value: string) => {
  values[name] = value
  validateField(name)
}

const isValid = computed(() => Object.values(errors).every((err) => !err))

const onSubmit = () => {
    if (isValid.value && props.onSubmit) {
        props.onSubmit(values)
    } else {
        Object.keys(values).forEach(validateField)
    }
}

provide<FormContext>('form', { registerField, updateValue, errors })
</script>
