// 首页特性演示数据：以下 6 段代码均用 xen（本机构建）原样执行验证过，output 是真实 stdout。
// code 中的 token 用 span 标记：c 注释 / k 关键字 / f 函数 / n 数字 / s 字符串 / b 内建 / t 类型

export const featureTabs = [
  {
    key: 'syntax',
    icon: 'bx-code-alt',
    title: '缩进块与模式匹配',
    short: 'match / 推导式',
    desc: '缩进块、match/case 模式匹配与列表推导式；解析、字节码与对象模型均为 x-lang 自有实现。',
    file: 'match.x',
    output: 'pair: 1, 2\n[0, 4, 16, 36]',
    code: `<span class="c"># 模式匹配 + 推导式</span>
<span class="k">def</span> <span class="f">describe</span>(v):
    <span class="k">match</span> v:
        <span class="k">case</span> [a, b]:
            <span class="k">return</span> <span class="s">f"pair: {a}, {b}"</span>
        <span class="k">case</span> {<span class="s">"name"</span>: n}:
            <span class="k">return</span> <span class="s">f"user: {n}"</span>
        <span class="k">case</span> _:
            <span class="k">return</span> <span class="s">"unknown"</span>

<span class="b">print</span>(<span class="f">describe</span>([<span class="n">1</span>, <span class="n">2</span>]))
sq = [n * n <span class="k">for</span> n <span class="k">in</span> <span class="b">range</span>(<span class="n">8</span>) <span class="k">if</span> n % <span class="n">2</span> == <span class="n">0</span>]
<span class="b">print</span>(sq)`,
  },
  {
    key: 'concurrency',
    icon: 'bx-git-branch',
    title: '内建通道并发',
    short: 'chan / go',
    desc: 'make(chan int, 4) 建立带缓冲通道，go 启动并发任务，<-ch 接收；原语内建于运行时，无需第三方库。',
    file: 'chan.x',
    output: 'sum = 30',
    code: `<span class="k">def</span> <span class="f">worker</span>(ch, n):
    ch &lt;- n * n

ch = <span class="f">make</span>(<span class="t">chan</span> <span class="t">int</span>, <span class="n">4</span>)
<span class="k">for</span> i <span class="k">in</span> <span class="b">range</span>(<span class="n">1</span>, <span class="n">5</span>):
    <span class="k">go</span> <span class="f">worker</span>(ch, i)
total = <span class="n">0</span>
<span class="k">for</span> i <span class="k">in</span> <span class="b">range</span>(<span class="n">4</span>):
    total += &lt;-ch
<span class="b">print</span>(<span class="s">"sum ="</span>, total)`,
  },
  {
    key: 'types',
    icon: 'bx-shape-square',
    title: '编译期接口校验',
    short: 'interface / class',
    desc: 'interface 在编译期核对方法签名；实现缺失于编译阶段报错，不留至运行时。',
    file: 'shape.x',
    output: '12.56',
    code: `<span class="k">interface</span> <span class="t">Shape</span>:
    <span class="k">def</span> <span class="f">area</span>(self) -&gt; <span class="t">float</span>: <span class="k">pass</span>

<span class="k">class</span> <span class="t">Circle</span>(<span class="t">Shape</span>):
    <span class="k">def</span> <span class="f">__init__</span>(self, r: <span class="t">float</span>):
        self.r = r
    <span class="k">def</span> <span class="f">area</span>(self) -&gt; <span class="t">float</span>:
        <span class="k">return</span> <span class="n">3.14</span> * self.r ** <span class="n">2</span>

c = <span class="t">Circle</span>(<span class="n">2.0</span>)
<span class="b">print</span>(<span class="s">f"{c.area()}"</span>)`,
  },
  {
    key: 'jit',
    icon: 'bx-chip',
    title: '热点函数机器码编译',
    short: 'SLJIT 后端',
    desc: '达到阈值的热点函数由 SLJIT 生成 x86_64 / aarch64 / armv7 / x86 机器码，不依赖外部解释器。',
    file: 'fib.x',
    output: '6765',
    code: `<span class="k">def</span> <span class="f">fib</span>(n: <span class="t">int</span>) -&gt; <span class="t">int</span>:
    <span class="k">if</span> n &lt; <span class="n">2</span>:
        <span class="k">return</span> n
    <span class="k">return</span> <span class="f">fib</span>(n - <span class="n">1</span>) + <span class="f">fib</span>(n - <span class="n">2</span>)

<span class="b">print</span>(<span class="f">fib</span>(<span class="n">20</span>))`,
  },
  {
    key: 'sql',
    icon: 'bx-data',
    title: '内嵌 SQLite',
    short: 'sql 标准库模块',
    desc: 'sql 模块内置 SQLite amalgamation，内存库、建表与参数化查询无需额外依赖。',
    file: 'db.x',
    output: 'jit',
    code: `<span class="k">from</span> sql <span class="k">import</span> open <span class="k">as</span> sql_open

db = <span class="f">sql_open</span>(<span class="s">":memory:"</span>)
db.<span class="f">exec</span>(<span class="s">"create table t(name text, n int)"</span>)
db.<span class="f">exec</span>(<span class="s">"insert into t values('lexer', 12), ('jit', 3)"</span>)
rows = db.<span class="f">query</span>(<span class="s">"select name from t where n &lt; 10"</span>)
<span class="b">print</span>(rows[<span class="n">0</span>][<span class="s">"name"</span>])
db.<span class="f">close</span>()`,
  },
  {
    key: 'json',
    icon: 'bx-brackets',
    title: '内置标准库',
    short: '35 个模块',
    desc: 'json、re、hashlib、pathlib、collections、sql 等 35 个模块随 xen 一并交付。',
    file: 'json_demo.x',
    output: '["jit"]',
    code: `<span class="k">import</span> json

jobs = [{<span class="s">"name"</span>: <span class="s">"lexer"</span>, <span class="s">"ms"</span>: <span class="n">12</span>}, {<span class="s">"name"</span>: <span class="s">"jit"</span>, <span class="s">"ms"</span>: <span class="n">3</span>}]
hot = [j[<span class="s">"name"</span>] <span class="k">for</span> j <span class="k">in</span> jobs <span class="k">if</span> j[<span class="s">"ms"</span>] &lt; <span class="n">10</span>]
<span class="b">print</span>(json.<span class="f">dumps</span>(hot))`,
  },
]
