<script setup>
import { ref, computed } from 'vue'
import ThemeToggle from './ThemeToggle.vue'

defineProps({
  active: { type: String, default: '' },
})

const menuOpen = ref(false)
const daysAlive = computed(() => Math.max(1, Math.floor((Date.now() - Date.UTC(2026, 11, 8)) / 86400000)))

const links = [
  { key: 'home', label: '首页', href: '/' },
  { key: 'docs', label: '文档', href: '/docs/' },
  { key: 'registry', label: 'Registry 协议', href: '/registry/' },
  { key: 'fqa', label: '问题与边界', href: '/fqa/' },
  { key: 'hub', label: '包仓库 ↗', href: 'https://registry.rtcnnavext.de5.net' },
]
</script>

<template>
  <nav class="glass-nav sticky top-0 z-50">
    <div class="wrap flex items-center justify-between h-16 gap-3">
      <a href="/" class="logo-link flex items-center gap-2.5 font-black text-lg text-fg no-underline hover:no-underline shrink-0">
        <img src="/assets/logo-512.png" alt="x-lang logo" class="logo-img w-8 h-8 rounded-lg" />
        <span class="tracking-tight">x-lang</span>
        <span class="hidden sm:inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded-md day-badge">DAY {{ daysAlive }}</span>
      </a>

      <div class="hidden md:flex items-center gap-1 text-sm">
        <a
          v-for="l in links"
          :key="l.key"
          :href="l.href"
          class="px-3.5 py-1.5 rounded-lg no-underline transition-all"
          :class="active === l.key ? 'nav-on text-fg font-bold' : 'text-muted hover:text-fg hover:bg-white/5'"
        >{{ l.label }}</a>
      </div>

      <div class="hidden md:flex items-center gap-2.5">
        <ThemeToggle />
        <a href="/#quickstart" class="btn-primary !py-2 !px-4 text-xs whitespace-nowrap">
          <i class="bx bx-bolt text-base"></i> 一分钟开跑
        </a>
      </div>

      <div class="flex md:hidden items-center gap-2">
        <ThemeToggle />
        <button
          class="w-9 h-9 rounded-xl border border-line text-fg flex items-center justify-center bg-surface cursor-pointer"
          aria-label="打开菜单"
          @click="menuOpen = !menuOpen"
        >
          <i :class="menuOpen ? 'bx bx-x' : 'bx bx-menu'" class="text-xl leading-none"></i>
        </button>
      </div>
    </div>

    <Transition name="fade">
      <div v-if="menuOpen" class="md:hidden border-t border-line glass-nav px-5 py-3 flex flex-col gap-1 text-sm">
        <a
          v-for="l in links"
          :key="l.key"
          :href="l.href"
          class="py-2.5 px-2 rounded-lg text-fg no-underline"
          :class="active === l.key ? 'bg-accent-muted font-bold' : ''"
          @click="menuOpen = false"
        >{{ l.label }}</a>
        <a href="/#quickstart" class="py-2.5 text-link no-underline font-bold" @click="menuOpen = false">
          <i class="bx bx-bolt mr-1"></i> 一分钟开跑
        </a>
      </div>
    </Transition>
  </nav>
</template>

<style scoped>
.logo-img { transition: transform .4s cubic-bezier(.22,1,.36,1), box-shadow .3s; }
.logo-link:hover .logo-img { transform: rotate(-10deg) scale(1.08); box-shadow: 0 0 22px rgba(139,92,246,.5); }
.day-badge {
  color: var(--fgColor-success);
  background: var(--bgColor-success-muted);
  border: 1px solid var(--borderColor-success-muted);
}
.nav-on { background: var(--bgColor-accent-muted); }
</style>
