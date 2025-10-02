<template>
    <button class="button" :disabled="disabled" :type="type">{{ label }}</button>
</template>

<script lang="ts" setup>
withDefaults(defineProps<{
    label: string,
    disabled?: boolean,
    type?: "button" | "submit" | "reset"
}>(), {
  disabled: false,
  type: 'button'
})
</script>

<style lang="scss" scoped>
.button {
    padding: 12px 24px;
    background-color: $primary-color;
    border: 0;
    border-radius: 8px;
    color: $text-color;

    &:disabled {
        opacity: 0.5;
    }
}
</style>