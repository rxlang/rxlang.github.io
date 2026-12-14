<script setup>
import { ref } from 'vue'
import ThemeToggle from './ThemeToggle.vue'

defineProps({
  // 当前高亮项：home / docs / fqa / registry
  active: { type: String, default: '' },
})

const menuOpen = ref(false)

const links = [
  { key: 'home', label: '首页', href: '/' },
  { key: 'docs', label: '文档', href: '/docs/' },
  { key: 'registry', label: 'Registry', href: '/registry/' },
  { key: 'fqa', label: '常见问题', href: '/fqa/' },
  { key: 'github', label: 'GitHub', href: 'https://github.com/rxlang/x-lang' },
]
</script>

<template>
  <nav class="sticky top-0 z-50 bg-canvas border-b border-line">
    <div class="wrap flex items-center justify-between h-16">
      <a href="/" class="flex items-center gap-2.5 font-bold text-lg text-fg no-underline hover:no-underline">
        <img src="/assets/logo-512.png" alt="x-lang logo" class="w-7 h-7 rounded-md" />
        <span>x-lang</span>
      </a>

      <div class="hidden md:flex items-center gap-6 text-sm">
        <a
          v-for="l in links"
          :key="l.key"
          :href="l.href"
          class="text-fg no-underline hover:text-link transition-colors"
          :class="active === l.key ? 'text-link font-semibold' : ''"
        >{{ l.label }}</a>
        <ThemeToggle />
        <a
          href="https://github.com/rxlang/x-lang/releases/tag/v1.0.0"
          class="btn-primary !py-1.5 !px-3.5"
        ><i class="bx bx-download"></i> 下载 v1.0.0</a>
      </div>

      <div class="flex md:hidden items-center gap-2">
        <ThemeToggle />
        <button
          class="w-9 h-9 rounded-lg border border-line text-fg flex items-center justify-center"
          aria-label="打开菜单"
          @click="menuOpen = !menuOpen"
        >
          <i :class="menuOpen ? 'bx bx-x' : 'bx bx-menu'" class="text-xl leading-none"></i>
        </button>
      </div>
    </div>

    <div v-if="menuOpen" class="md:hidden border-t border-line bg-canvas px-6 py-3 flex flex-col gap-1 text-sm">
      <a
        v-for="l in links"
        :key="l.key"
        :href="l.href"
        class="py-2 text-fg no-underline"
        :class="active === l.key ? 'text-link font-semibold' : ''"
        @click="menuOpen = false"
      >{{ l.label }}</a>
      <a
        href="https://github.com/rxlang/x-lang/releases/tag/v1.0.0"
        class="py-2 text-success no-underline font-semibold"
        @click="menuOpen = false"
      ><i class="bx bx-download mr-1"></i> 下载 v1.0.0</a>
    </div>
  </nav>
</template>
