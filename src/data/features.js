// 首页特性演示数据：以下 6 段代码均用 xen（本机构建）原样执行验证过，output 是真实 stdout。
// code 中的 token 用 span 标记：c 注释 / k 关键字 / f 函数 / n 数字 / s 字符串 / b 内建 / t 类型

export const featureTabs = [
  {
    key: 'syntax',
    icon: 'bx-code-alt',
    title: '会点 Python 就会写',
    short: 'match / 推导式',
    desc: '缩进块、match/case 模式匹配、列表推导式。长得像 Python，底下走的是自家字节码。',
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
    title: '并发就加个 go',
    short: 'chan / go 通道',
    desc: 'make(chan int, 4) 建带缓冲的通道，go 起并发任务，<-ch 收结果。不用 callback 套娃。',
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
    title: '接口敢写就敢查',
    short: 'interface / class',
    desc: 'interface 在编译期校验方法签名，class 少实现一个方法直接报错，不靠运行时踩雷。',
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
    title: '递归直接吃机器码',
    short: 'SLJIT 热点编译',
    desc: '热点函数交给 SLJIT 生成 x86_64 / aarch64 / armv7 / x86 机器码，不靠外部解释器。',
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
    title: 'SQLite 直接内置',
    short: 'sql 内嵌数据库',
    desc: 'sql 模块内嵌 SQLite amalgamation，开内存库、建表、参数化查询不用额外装依赖。',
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
    title: '标准库不整虚的',
    short: '35 个内置模块',
    desc: 'json、re、hashlib、pathlib、collections、sql、registry……35 个内置模块开箱即用。',
    file: 'json_demo.x',
    output: '["jit"]',
    code: `<span class="k">import</span> json

jobs = [{<span class="s">"name"</span>: <span class="s">"lexer"</span>, <span class="s">"ms"</span>: <span class="n">12</span>}, {<span class="s">"name"</span>: <span class="s">"jit"</span>, <span class="s">"ms"</span>: <span class="n">3</span>}]
hot = [j[<span class="s">"name"</span>] <span class="k">for</span> j <span class="k">in</span> jobs <span class="k">if</span> j[<span class="s">"ms"</span>] &lt; <span class="n">10</span>]
<span class="b">print</span>(json.<span class="f">dumps</span>(hot))`,
  },
]
