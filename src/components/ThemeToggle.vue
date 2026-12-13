<script setup>
import { useTheme } from '../composables/useTheme'

const { theme, toggleTheme } = useTheme()
</script>

<template>
  <button
    class="w-9 h-9 rounded-lg border border-line flex items-center justify-center text-muted hover:bg-surface hover:text-fg transition-colors"
    :title="theme === 'dark' ? '切换到浅色主题' : '切换到深色主题'"
    :aria-label="theme === 'dark' ? '切换到浅色主题' : '切换到深色主题'"
    @click="toggleTheme"
  >
    <i :class="theme === 'dark' ? 'bx bx-sun' : 'bx bx-moon'" class="text-lg leading-none"></i>
  </button>
</template>
