<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-line py-8 text-muted text-sm">
    <div class="wrap flex flex-wrap justify-between items-center gap-4">
      <div>© {{ year }} rxlang · x-lang 采用 MIT 许可证</div>
      <div class="flex flex-wrap gap-x-4 gap-y-1">
        <a href="/">首页</a>
        <a href="/docs/">文档</a>
        <a href="/registry/">Registry</a>
        <a href="https://registry.rtcnnavext.de5.net" target="_blank" rel="noopener">包仓库 ↗</a>
        <a href="/fqa/">常见问题</a>
        <a href="https://github.com/rxlang">GitHub</a>
        <a href="https://github.com/rxlang/x-lang/blob/master/CHANGELOG.md">CHANGELOG</a>
        <a href="https://gitee.com/gitrtcn/x-lang">Gitee</a>
      </div>
    </div>
  </footer>
</template>
