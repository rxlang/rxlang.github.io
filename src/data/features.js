// 特性演示数据 —— 数据驱动，直接改这里即可更新首页「一门语言，应有尽有」区
// 每项：key 标识 / icon 图标 / title 标题 / desc 说明 / file 代码窗口文件名 / code 高亮后的 HTML
// code 中的 token 用 span 标记：c 注释 / k 关键字 / f 函数 / n 数字 / s 字符串 / b 内建 / t 类型

export const featureTabs = [
  {
    key: 'syntax',
    icon: 'bx-code-alt',
    title: '现代语法',
    desc: '缩进块、模式匹配、推导式、生成器、闭包与异常体系。',
    file: 'syntax.x',
    code: `<span class="c"># 模式匹配：值 / 序列 / 映射 / 通配</span>
<span class="k">def</span> <span class="f">describe</span>(v):
    <span class="k">match</span> v:
        <span class="k">case</span> [a, b]:
            <span class="k">return</span> <span class="s">f"pair: {a}, {b}"</span>
        <span class="k">case</span> {<span class="s">"name"</span>: n}:
            <span class="k">return</span> <span class="s">f"user: {n}"</span>
        <span class="k">case</span> _:
            <span class="k">return</span> <span class="s">"unknown"</span>

<span class="b">print</span>(<span class="f">describe</span>([<span class="n">1</span>, <span class="n">2</span>]))   <span class="c"># pair: 1, 2</span>

<span class="c"># 推导式</span>
sq = [n*n <span class="k">for</span> n <span class="k">in</span> <span class="f">range</span>(<span class="n">6</span>) <span class="k">if</span> n % <span class="n">2</span> == <span class="n">0</span>]
<span class="b">print</span>(sq)   <span class="c"># [0, 4, 16]</span>`,
  },
  {
    key: 'types',
    icon: 'bx-shape-square',
    title: '类型系统',
    desc: 'class / interface、类型注解与泛型、联合与可选类型。',
    file: 'types.x',
    code: `<span class="k">interface</span> <span class="t">Shape</span>:
    <span class="k">def</span> <span class="f">area</span>(self) -&gt; <span class="t">float</span>: <span class="k">pass</span>

<span class="k">class</span> <span class="t">Circle</span>(<span class="t">Shape</span>):
    <span class="k">def</span> <span class="f">__init__</span>(self, r: <span class="t">float</span>):
        self.r = r
    <span class="k">def</span> <span class="f">area</span>(self) -&gt; <span class="t">float</span>:
        <span class="k">return</span> <span class="n">3.14</span> * self.r ** <span class="n">2</span>

<span class="k">def</span> <span class="f">total</span>(shapes: [<span class="t">Shape</span>]) -&gt; <span class="t">float</span>:
    <span class="k">return</span> <span class="f">sum</span>(s.<span class="f">area</span>() <span class="k">for</span> s <span class="k">in</span> shapes)

<span class="b">print</span>(<span class="f">total</span>([<span class="t">Circle</span>(<span class="n">1.0</span>), <span class="t">Circle</span>(<span class="n">2.0</span>)]))`,
  },
  {
    key: 'concurrency',
    icon: 'bx-git-branch',
    title: '并发原语',
    desc: 'async/await 协程、go 任务、chan 通道、select 与 defer。',
    file: 'concurrent.x',
    code: `ch = <span class="f">make</span>(<span class="t">chan</span> <span class="t">int</span>, <span class="n">2</span>)

<span class="c"># go 返回可 join 的任务句柄</span>
t = <span class="k">go</span> <span class="k">lambda</span>: ch &lt;- <span class="n">42</span>

<span class="b">print</span>(&lt;-ch)   <span class="c"># 42</span>
t.<span class="f">join</span>()

<span class="k">defer</span> <span class="b">print</span>(<span class="s">"cleanup"</span>)

<span class="c"># async / await</span>
<span class="k">async def</span> <span class="f">load</span>(url):
    <span class="k">return await</span> <span class="f">fetch</span>(url)`,
  },
  {
    key: 'jit',
    icon: 'bx-chip',
    title: '原生速度',
    desc: '四平台函数级 JIT，热点自动编译；内联缓存与 Shape 优化。',
    file: 'bench.x',
    code: `<span class="k">def</span> <span class="f">fib</span>(n: <span class="t">int</span>) -&gt; <span class="t">int</span>:
    <span class="k">if</span> n &lt; <span class="n">2</span>:
        <span class="k">return</span> n
    <span class="k">return</span> <span class="f">fib</span>(n-<span class="n">1</span>) + <span class="f">fib</span>(n-<span class="n">2</span>)

<span class="c"># 循环感知 JIT：热点函数首次调用即编译为机器码</span>
<span class="b">print</span>(<span class="f">fib</span>(<span class="n">30</span>))   <span class="c"># 832040</span>

<span class="c"># xen ast bench.x --disasm  查看 IR / 机器码</span>`,
  },
  {
    key: 'stdlib',
    icon: 'bx-library',
    title: '标准库',
    desc: '30 个内置模块：满血 JSON、哈希编码，以及内嵌 SQLite 的 sql 与 registry。',
    file: 'stdlib.x',
    code: `<span class="k">from</span> sql <span class="k">import</span> open <span class="k">as</span> sql_open

db = <span class="f">sql_open</span>(<span class="s">":memory:"</span>)
db.<span class="f">exec</span>(<span class="s">"create table t(name text, n int)"</span>)
db.<span class="f">exec</span>(<span class="s">"insert into t values('a', 1)"</span>)

<span class="k">for</span> row <span class="k">in</span> db.<span class="f">query</span>(<span class="s">"select name, n from t"</span>):
    <span class="b">print</span>(row[<span class="s">"name"</span>], row[<span class="s">"n"</span>])
db.<span class="f">close</span>()`,
  },
  {
    key: 'tooling',
    icon: 'bx-cog',
    title: '工程化',
    desc: '统一 CLI xen：包管理、import 2、单文件打包与 C/C++ 扩展 ABI。',
    file: 'main.x',
    code: `<span class="c"># import 2：按路径导入模块</span>
<span class="k">import</span> <span class="s">"lib/util.x"</span> <span class="k">as</span> util

<span class="b">print</span>(util.<span class="f">double</span>(<span class="n">21</span>))   <span class="c"># 42</span>

<span class="c"># 打包为独立可执行（无需 xen）</span>
<span class="c">#   xen build main.x -o app</span>
<span class="c">#   ./app</span>

<span class="c"># 依赖内嵌进 .xe 包</span>
<span class="c">#   xen pkg pack</span>`,
  },
]
