<script setup>
import { computed } from 'vue'
const year = new Date().getFullYear()
const daysAlive = computed(() => Math.max(1, Math.floor((Date.now() - Date.UTC(2026, 11, 8)) / 86400000)))
</script>

<template>
  <footer class="border-t border-line relative overflow-hidden mt-10" style="background: var(--glass-bg)">
    <div class="wrap pt-14 pb-8 relative z-10">
      <div class="grid md:grid-cols-[1.3fr_1fr_1fr_1fr] gap-8 mb-12">
        <div>
          <div class="flex items-center gap-2.5 font-black text-xl text-fg mb-3">
            <img src="/assets/logo-512.png" alt="" class="w-8 h-8 rounded-lg" />
            x-lang
            <span class="text-[10px] font-mono text-success px-2 py-0.5 rounded bg-success-muted">未满月 · 第 {{ daysAlive }} 天</span>
          </div>
          <p class="text-muted text-sm leading-relaxed max-w-xs m-0">
            2026-12-08 写下第一行代码。出生才十几天，正在猛长。MIT 开源，随便用、随便改、欢迎来挑刺。
          </p>
        </div>
        <div>
          <div class="text-xs font-mono font-bold text-fg mb-3 uppercase tracking-widest">语言</div>
          <ul class="list-none p-0 m-0 space-y-2 text-sm">
            <li><a href="/docs/" class="text-muted hover:text-link">文档中心</a></li>
            <li><a href="/docs/#api/LANGUAGE" class="text-muted hover:text-link">语言参考</a></li>
            <li><a href="/docs/#PERF" class="text-muted hover:text-link">性能测试记录</a></li>
            <li><a href="/fqa/" class="text-muted hover:text-link">问题与边界</a></li>
          </ul>
        </div>
        <div>
          <div class="text-xs font-mono font-bold text-fg mb-3 uppercase tracking-widest">生态</div>
          <ul class="list-none p-0 m-0 space-y-2 text-sm">
            <li><a href="https://registry.rtcnnavext.de5.net" target="_blank" rel="noopener" class="text-muted hover:text-link">包仓库 ↗</a></li>
            <li><a href="/registry/" class="text-muted hover:text-link">Registry 协议</a></li>
            <li><a href="https://github.com/rxlang/socket" target="_blank" rel="noopener" class="text-muted hover:text-link">socket 原生库 ↗</a></li>
            <li><a href="https://github.com/rxlang/x-lang-syntax" target="_blank" rel="noopener" class="text-muted hover:text-link">编辑器高亮插件 ↗</a></li>
          </ul>
        </div>
        <div>
          <div class="text-xs font-mono font-bold text-fg mb-3 uppercase tracking-widest">源码与反馈</div>
          <ul class="list-none p-0 m-0 space-y-2 text-sm">
            <li><a href="https://github.com/rxlang/x-lang" target="_blank" rel="noopener" class="text-muted hover:text-link">GitHub ↗</a></li>
            <li><a href="https://gitee.com/gitrtcn/x-lang" target="_blank" rel="noopener" class="text-muted hover:text-link">Gitee 镜像 ↗</a></li>
            <li><a href="https://github.com/rxlang/x-lang/issues" target="_blank" rel="noopener" class="text-muted hover:text-link">提 Issue 喷 bug ↗</a></li>
            <li><a href="https://github.com/rxlang/x-lang/blob/master/CHANGELOG.md" target="_blank" rel="noopener" class="text-muted hover:text-link">CHANGELOG ↗</a></li>
          </ul>
        </div>
      </div>

      <div class="watermark font-black select-none pointer-events-none text-center leading-none mb-6" aria-hidden="true">x-lang</div>

      <div class="flex flex-wrap justify-between items-center gap-3 pt-6 border-t border-line text-xs text-muted font-mono">
        <span>© {{ year }} rxlang · MIT License</span>
        <span>born 2026-12-08 · built with too much coffee</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.watermark {
  font-size: clamp(5rem, 20vw, 15rem);
  letter-spacing: -0.06em;
  background: linear-gradient(180deg, rgba(139,92,246,.28), rgba(34,211,238,.02));
  -webkit-background-clip: text; background-clip: text; color: transparent;
  margin-bottom: -1.2rem;
}
[data-color-mode='light'] .watermark {
  background: linear-gradient(180deg, rgba(124,58,237,.18), rgba(8,145,178,.02));
  -webkit-background-clip: text; background-clip: text;
}
</style>
