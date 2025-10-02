<template>
    <input 
        class="text-input"
        :value="modelValue"
        :type="type"
        :placeholder="placeholder"
        :readonly="readonly"
        :disabled="disabled"
        :maxlength="maxLength"
        :class="{ 'has-error': errorMessage }"
        @input="handleInput"
    />
    <p v-if="errorMessage" class="error-text">{{ errorMessage }}</p>
</template>

<script setup lang="ts">
import { onMounted, toRef, computed, inject } from 'vue'
import type { TextInputProps } from '@/types/base/TextInput'

const props = withDefaults(defineProps<TextInputProps>(), {
  type: 'text',
  placeholder: '',
  readonly: false,
  disabled: false,
  maxLength: Number.MAX_SAFE_INTEGER,
})

const emit = defineEmits<{
  'update:modelValue': [string];
  input: [Event]
}>()

const modelValue = toRef(props, 'modelValue');
const type = toRef(props, 'type', 'text');
const placeholder = toRef(props, 'placeholder');
const readonly = toRef(props, 'readonly');
const disabled = toRef(props, 'disabled');
const maxLength = toRef(props, 'maxLength', Number.MAX_SAFE_INTEGER);

const form = inject<any>('form', null)

const errorMessage = computed(() => form?.errors[props.name] ?? null)

onMounted(() => {
  form?.registerField(props.name)
})


const handleInput = (event: Event) => {
  const value = (event.target as HTMLInputElement).value
  emit('update:modelValue', value);
  emit('input', event);
  form?.updateValue(props.name, value)
};
</script>

<style lang="scss">
.text-input {
    border: 1px solid;
    padding: 8px;
    font-size: 16px;
    width: 100%;
    border-radius: 8px;
    box-sizing: border-box;

    &:focus {
        border-color: $primary-color;
    }
}

.has-error {
  border-color: $error-color;
}

.error-text {
    color: $error-color;
}
</style>