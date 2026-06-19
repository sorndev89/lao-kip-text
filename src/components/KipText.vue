<template>
  <span>{{ numberToKipText(number) }}</span>
</template>

<script setup lang="ts">
import { numberToKipText } from '../kip-text'

defineProps<{
  number: number
}>()
</script>
