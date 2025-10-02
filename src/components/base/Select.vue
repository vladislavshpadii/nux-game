<template>
    <div class="select-wrapper">
      <label v-if="label" class="select-label">{{ label }}</label>
  
      <select
        class="select-input"
        :value="modelValue"
        @change="onChange"
        :disabled="disabled"
      >
        <option value="" disabled v-if="placeholder">{{ placeholder }}</option>
        <option
          v-for="opt in options"
          :key="opt.value"
          :value="opt.value"
        >
          {{ opt.label }}
        </option>
      </select>
  
      <p v-if="error" class="error-text">{{ error }}</p>
    </div>
  </template>
  
  <script setup lang="ts">
  import { inject, onMounted, computed } from 'vue'
  
  const props = defineProps<{
    name: string
    modelValue: string | number | null
    options: any[]
    placeholder?: string
    label?: string
    disabled?: boolean
  }>()
  
  const emit = defineEmits<{ (e: 'update:modelValue', value: string | number | null): void }>()
  
  const form = inject<any>('form', null)
  
  onMounted(() => {
    form?.registerField(props.name)
  })
  
  const onChange = (e: Event) => {
    const val = (e.target as HTMLSelectElement).value || null
    emit('update:modelValue', val)
    form?.updateValue(props.name, val ?? '')
  }
  
  const error = computed(() => form?.errors[props.name] ?? null)
  </script>
  
  <style lang="scss" scoped>
  .select-wrapper {
    display: flex;
    flex-direction: column;
  }
  
  .select-label {
    font-size: 14px;
  }
  
  .select-input {
    padding: 8px;
    border-radius: 8px;
    border: 1px solid;
    font-size: 14px;
  
    &:focus {
      border-color: $primary-color;
      outline: none;
    }
  
    &:disabled {
      background: #f5f5f5;
      cursor: not-allowed;
    }
  }
  
  .error-text {
    color: $error-color;
    font-size: 12px;
    margin-top: 4px;
  }
  </style>
  