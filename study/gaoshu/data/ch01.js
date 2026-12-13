/* 第 1 章 函数与极限 */
(window.HG = window.HG || { chapters: [] }).chapters.push({
  num: 1,
  title: '函数与极限',
  brief: '函数是研究对象，极限是基本工具，连续是极限的落脚点',
  intro: '本章是全书的起点。先把函数的基本性质理清，再用 $\\varepsilon$-$N$ 与 $\\varepsilon$-$\\delta$ 语言严格定义极限，导出运算法则与两个重要极限，最后用极限刻画连续性。后面的导数、积分、级数，都建立在同一套极限语言之上。',
  hours: 18,
  advice: '这一章的概念比计算更重要。建议先弄清「极限存在」到底在说什么，再练 20 道左右的极限计算，把等价无穷小、两个重要极限、有理式极限三条主线练熟；最后用零点定理做两道证明题。',

  sections: [
    { no: '1.1', title: '函数', brief: '集合与区间、函数概念、有界性 · 单调性 · 奇偶性 · 周期性、反函数与复合函数、初等函数。' },
    { no: '1.2', title: '数列的极限', brief: '数列极限的 $\\varepsilon$-$N$ 定义，收敛数列的唯一性、有界性、保号性。' },
    { no: '1.3', title: '函数的极限', brief: '$x\\to x_0$ 与 $x\\to\\infty$ 两种情形的 $\\varepsilon$-$\\delta$ 定义、左右极限、极限的性质。' },
    { no: '1.4', title: '无穷小与无穷大', brief: '无穷小的定义与运算，无穷大与无穷小的倒数关系。' },
    { no: '1.5', title: '极限运算法则', brief: '四则运算法则、复合函数极限、有理分式在无穷远处的极限。' },
    { no: '1.6', title: '极限存在准则 · 两个重要极限', brief: '夹逼准则、单调有界准则，以及 $\\frac{\\sin x}{x}$ 与 $(1+\\frac1x)^x$。' },
    { no: '1.7', title: '无穷小的比较', brief: '高阶、低阶、同阶、等价无穷小，等价替换的使用条件。' },
    { no: '1.8', title: '函数的连续性与间断点', brief: '连续的定义、左右连续，间断点的分类与判定。' },
    { no: '1.9', title: '连续函数的运算与初等函数', brief: '连续函数的四则运算、复合与反函数，初等函数在其定义区间内连续。' },
    { no: '1.10', title: '闭区间上连续函数的性质', brief: '有界性定理、最值定理、介值定理与零点定理。' }
  ],

  structure: {
    title: '函数与极限',
    branches: [
      { title: '函数（研究对象）', leaves: ['集合 · 区间 · 邻域', '函数概念与表示', '有界性 · 单调性 · 奇偶性 · 周期性', '反函数与复合函数', '基本初等函数与初等函数'] },
      { title: '极限（基本工具）', leaves: ['数列极限 $\\varepsilon$-$N$ 定义', '函数极限 $\\varepsilon$-$\\delta$ 定义', '左右极限', '无穷小与无穷大', '四则运算法则', '夹逼准则 · 单调有界准则', '两个重要极限', '无穷小的比较'] },
      { title: '连续（极限的落脚点）', leaves: ['连续的定义', '间断点及其分类', '初等函数的连续性', '闭区间上连续函数的性质'] }
    ],
    note: '主线：以函数为对象、以极限为工具、以连续为特例。判断一切问题的出发点都是「极限是否存在、等于什么」。'
  },

  keypoints: [
    {
      title: '极限的严格定义：量词顺序是关键',
      level: '难点',
      body: `<p>数列极限：对任意 $\\varepsilon>0$，总存在 $N$，当 $n>N$ 时 $|a_n-a|<\\varepsilon$，则称 $\\{a_n\\}$ 收敛于 $a$。函数极限：对任意 $\\varepsilon>0$，总存在 $\\delta>0$，当 $0<|x-x_0|<\\delta$ 时 $|f(x)-A|<\\varepsilon$。</p>
      <p>「任意—存在」的顺序不能交换：$\\varepsilon$ 是先给定的、任意的误差标准，$N$（或 $\\delta$）是随后找到的、依赖于 $\\varepsilon$ 的响应。$\\delta$ 可以很小，但必须存在；$0<|x-x_0|$ 说明极限与 $f(x_0)$ 是否有定义、取什么值无关。</p>
      <p>几何意义：无论把水平带形 $(A-\\varepsilon,A+\\varepsilon)$ 取得多窄，总能在 $x_0$ 附近找到一个去心邻域，使函数图象整体落入带形内。</p>`,
      example: `证明 $\\lim\\limits_{x\\to 2}(3x-1)=5$。<br>任给 $\\varepsilon>0$，要使 $|(3x-1)-5|=3|x-2|<\\varepsilon$，只需 $|x-2|<\\varepsilon/3$。取 $\\delta=\\varepsilon/3$，则当 $0<|x-2|<\\delta$ 时恒有 $|(3x-1)-5|<\\varepsilon$，故极限为 $5$。`,
      pitfall: '不要把 $\\delta$ 写成依赖于 $x$ 的量，也不要用具体数字（如「取 $\\delta=0.1$」）代替「对任意 $\\varepsilon$ 都能找到」。证明题里必须先有「任给 $\\varepsilon>0$」，后有「取 $\\delta=\\cdots$」。'
    },
    {
      title: '两个重要极限与 $1^{\\infty}$ 型极限',
      level: '重点',
      body: `<p>第一个重要极限 $\\lim\\limits_{x\\to0}\\dfrac{\\sin x}{x}=1$ 的本质是「$x\\to0$ 时 $\\sin x\\sim x$」，它把三角函数在原点附近线性化，是三角极限的计算基础。</p>
      <p>第二个重要极限 $\\lim\\limits_{x\\to\\infty}\\left(1+\\dfrac1x\\right)^x=e$ 与 $\\lim\\limits_{x\\to0}(1+x)^{1/x}=e$ 刻画了「$1^{\\infty}$」型极限。处理这类题的标准三步：① 写成 $(1+u)^{1/u}$ 的形式；② 指数凑成 $u\\cdot\\frac{1}{u}$；③ 用 $\\lim(1+u)^{1/u}=e$ 收尾。</p>`,
      example: `求 $\\lim\\limits_{x\\to\\infty}\\left(1+\\dfrac{2}{x}\\right)^{3x}$。<br>原式 $=\\left[\\left(1+\\dfrac{2}{x}\\right)^{x/2}\\right]^{6}\\to e^{6}$。<br>又求 $\\lim\\limits_{x\\to0}(1-x)^{1/x}$：令 $u=-x\\to0$，得 $\\left[(1+u)^{1/u}\\right]^{-1}\\to e^{-1}$。`,
      pitfall: '底数不趋于 $1$、或指数不趋于无穷时，不能硬套第二个重要极限。$1^{\\infty}$ 是未定式，结果不一定是 $e$，要先化成标准形再算指数。'
    },
    {
      title: '等价无穷小替换：能换什么、不能换什么',
      level: '重点',
      body: `<p>若 $\\alpha,\\beta$ 都是同一过程下的无穷小且 $\\lim\\frac{\\alpha}{\\beta}=1$，记 $\\alpha\\sim\\beta$。乘除因子可以直接替换，这是因为 $\\lim\\frac{\\alpha\\gamma}{\\beta\\gamma}=1$ 型的约分不改变极限。</p>
      <p><b>加减法要格外小心</b>：若两项都是无穷小且替换后可能相互抵消，就不能分别替换。此时应保留到足够高阶的项（泰勒展开），或先做恒等变形、通分、有理化。</p>
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>$x\\to0$ 时的等价关系</th><th>常用变形</th></tr></thead><tbody>
      <tr><td>$\\sin x\\sim x$，$\\tan x\\sim x$，$\\arcsin x\\sim x$，$\\arctan x\\sim x$</td><td>$\\ln(1+x)\\sim x$，$e^x-1\\sim x$</td></tr>
      <tr><td>$1-\\cos x\\sim\\dfrac{x^2}{2}$</td><td>$(1+x)^{\\alpha}-1\\sim\\alpha x$</td></tr>
      <tr><td>$x-\\sin x\\sim\\dfrac{x^3}{6}$</td><td>$\\tan x-x\\sim\\dfrac{x^3}{3}$</td></tr>
      </tbody></table></div>`,
      example: `求 $\\lim\\limits_{x\\to0}\\dfrac{\\tan x-\\sin x}{x^{3}}$。<br>分子 $=\\tan x\\,(1-\\cos x)$，是乘积形式，可分别替换：$\\tan x\\sim x$，$1-\\cos x\\sim\\dfrac{x^{2}}{2}$。于是原式 $=\\lim\\dfrac{x\\cdot x^{2}/2}{x^{3}}=\\dfrac12$。<br>注意：若把 $\\tan x-\\sin x$ 中的两项都换成 $x$，会得到 $0$ 的错误结论——这正是「加减不能随意替换」的典型例子。`,
      pitfall: '看到「$\\tan x-\\sin x$」「$x-\\sin x$」「$1-\\cos x$」这类差式，先因式分解或通分，再决定能否替换；否则容易把非零极限算成 $0$。'
    },
    {
      title: '间断点的分类与判定',
      level: '难点',
      body: `<p>$f$ 在 $x_0$ 的某去心邻域内有定义。若 $\\lim\\limits_{x\\to x_0}f(x)=f(x_0)$（即左、右极限存在且都等于函数值），则连续；否则 $x_0$ 为间断点。</p>
      <p><b>第一类间断点</b>：左、右极限都存在。若二者相等但不等于（或没有）函数值，是<b>可去间断点</b>；若二者不等，是<b>跳跃间断点</b>。<b>第二类间断点</b>：左、右极限至少有一个不存在。常见的是<b>无穷间断点</b>（如 $\\frac1x$ 在 $0$）与<b>振荡间断点</b>（如 $\\sin\\frac1x$ 在 $0$）。</p>
      <p>判定流程：先算 $f(x_0)$ 是否有意义，再分别算左极限 $f(x_0^-)$ 与右极限 $f(x_0^+)$，最后按定义归类。</p>`,
      example: `讨论 $f(x)=\\dfrac{x^{2}-1}{x-1}$ 在 $x=1$ 处的连续性。<br>$f$ 在 $x=1$ 无定义；但 $x\\ne1$ 时 $f(x)=x+1$，故 $\\lim\\limits_{x\\to1}f(x)=2$。极限存在而函数值不存在，属<b>可去间断点</b>，补充定义 $f(1)=2$ 即可连续。`,
      pitfall: '「极限存在」不等于「连续」：连续要求极限值恰好等于函数值。可去间断点最容易漏掉「函数在该点无定义」这一情况。'
    },
    {
      title: '闭区间上连续函数的三大定理',
      level: '重点',
      body: `<p>设 $f\\in C[a,b]$，则：<b>有界性定理</b>——$f$ 在 $[a,b]$ 上有界；<b>最值定理</b>——$f$ 在 $[a,b]$ 上必取得最大值与最小值；<b>介值定理</b>——对介于 $f(a)$ 与 $f(b)$ 之间的任何数 $\\mu$，存在 $\\xi\\in[a,b]$ 使 $f(\\xi)=\\mu$。</p>
      <p>最常用的是<b>零点定理</b>（介值定理的推论）：若 $f(a)f(b)<0$，则存在 $\\xi\\in(a,b)$ 使 $f(\\xi)=0$。它是证明「方程有根」「根在某个区间内」的标准工具。</p>
      <p>三条定理都依赖两个条件：<b>闭区间</b>与<b>连续</b>，缺一不可。例如 $f(x)=\\frac1x$ 在 $(0,1]$ 上连续但无界。</p>`,
      example: `证明方程 $x^{3}-4x+1=0$ 在区间 $(0,1)$ 内至少有一个根。<br>令 $f(x)=x^{3}-4x+1$，$f$ 在 $[0,1]$ 上连续，且 $f(0)=1>0$，$f(1)=-2<0$。由零点定理，存在 $\\xi\\in(0,1)$ 使 $f(\\xi)=0$，即方程在 $(0,1)$ 内至少有一个根。`,
      pitfall: '零点定理只保证「存在」，不保证「唯一」；要证唯一，还需说明 $f$ 在该区间上严格单调（如 $f\'(x)=3x^2-4<0$ 在 $(0,1)$ 上恒成立）。'
    }
  ],

  formulas: [
    { name: '数列极限的 $\\varepsilon$-$N$ 定义', tex: '\\lim_{n\\to\\infty}a_n=a\\iff\\forall\\varepsilon>0,\\ \\exists N\\in\\mathbb{N},\\ \\forall n>N:\\ |a_n-a|<\\varepsilon', note: '先给误差标准 $\\varepsilon$，再找起点 $N$；$N$ 可以依赖于 $\\varepsilon$。', tags: ['极限', '定义'] },
    { name: '函数极限的 $\\varepsilon$-$\\delta$ 定义', tex: '\\lim_{x\\to x_0}f(x)=A\\iff\\forall\\varepsilon>0,\\ \\exists\\delta>0,\\ 0<|x-x_0|<\\delta\\Rightarrow|f(x)-A|<\\varepsilon', note: '去心邻域：极限与 $f(x_0)$ 的值无关。', tags: ['极限', '定义'] },
    { name: '$x\\to\\infty$ 时的极限', tex: '\\lim_{x\\to\\infty}f(x)=A\\iff\\forall\\varepsilon>0,\\ \\exists X>0,\\ |x|>X\\Rightarrow|f(x)-A|<\\varepsilon', note: '相应的「$\\varepsilon$-$X$」语言。', tags: ['极限', '定义'] },
    { name: '极限的四则运算', tex: '\\lim(f\\pm g)=\\lim f\\pm\\lim g,\\quad \\lim(fg)=\\lim f\\cdot\\lim g,\\quad \\lim\\frac{f}{g}=\\frac{\\lim f}{\\lim g}\\ (\\lim g\\ne0)', note: '前提是两个极限都存在；分母极限为零时不能直接用。', tags: ['极限', '运算'] },
    { name: '复合函数的极限', tex: '\\lim_{x\\to x_0}g(x)=u_0,\\ \\lim_{u\\to u_0}f(u)=A\\ \\Rightarrow\\ \\lim_{x\\to x_0}f(g(x))=A', note: '需 $g$ 在去心邻域内不取 $u_0$，或 $f$ 在 $u_0$ 连续。', tags: ['极限', '复合'] },
    { name: '第一个重要极限', tex: '\\lim_{x\\to0}\\frac{\\sin x}{x}=1', note: '由此得 $x\\to0$ 时 $\\sin x\\sim x$、$\\tan x\\sim x$。', tags: ['重要极限', '三角'] },
    { name: '第二个重要极限', tex: '\\lim_{x\\to\\infty}\\left(1+\\frac1x\\right)^{x}=e,\\qquad \\lim_{x\\to0}(1+x)^{\\frac1x}=e', note: '处理 $1^{\\infty}$ 型：凑成 $(1+u)^{1/u}$。', tags: ['重要极限', 'e'] },
    { name: '夹逼准则', tex: 'g(x)\\le f(x)\\le h(x),\\ \\lim g=\\lim h=A\\ \\Rightarrow\\ \\lim f=A', note: '常用于含 $n$ 项和、含取整函数、含振荡因子的极限。', tags: ['存在准则'] },
    { name: '常用等价无穷小（$x\\to0$）', tex: '\\begin{aligned}\\sin x&\\sim x\\sim\\tan x\\sim\\arcsin x\\sim\\arctan x\\\\ 1-\\cos x&\\sim\\tfrac{x^{2}}{2}\\\\ \\ln(1+x)&\\sim x,\\quad e^{x}-1\\sim x\\\\ (1+x)^{\\alpha}&-1\\sim\\alpha x\\end{aligned}', note: '仅在乘除因子中可替换；加减需谨慎。', tags: ['无穷小', '等价'] },
    { name: '无穷小与无穷大的关系', tex: 'f\\ \\text{为无穷大}\\iff \\frac1f\\ \\text{为无穷小}\\quad(f\\ne0)', note: '两者描述的是「绝对值无限增大 / 无限趋近于零」。', tags: ['无穷小'] },
    { name: '有理分式在无穷远处的极限', tex: '\\lim_{x\\to\\infty}\\frac{a_nx^{n}+\\cdots+a_0}{b_mx^{m}+\\cdots+b_0}=\\begin{cases}\\dfrac{a_n}{b_m},&n=m\\\\ 0,&n<m\\\\ \\infty,&n>m\\end{cases}', note: '「看最高次」：同次取系数比，分母次数高则为 0。', tags: ['极限', '计算'] },
    { name: '连续的定义', tex: 'f\\in C(x_0)\\iff \\lim_{\\Delta x\\to0}\\Delta y=0\\iff \\lim_{x\\to x_0}f(x)=f(x_0)', note: '等价说法：左连续且右连续。', tags: ['连续'] },
    { name: '零点定理', tex: 'f\\in C[a,b],\\ f(a)f(b)<0\\ \\Rightarrow\\ \\exists\\xi\\in(a,b),\\ f(\\xi)=0', note: '证明方程根的存在性；唯一性需再加单调性。', tags: ['连续', '定理'] },
    { name: '介值定理', tex: 'f\\in C[a,b],\\ \\mu\\in\\big[\\min\\{f(a),f(b)\\},\\max\\{f(a),f(b)\\}\\big]\\ \\Rightarrow\\ \\exists\\xi\\in[a,b],\\ f(\\xi)=\\mu', note: '最值定理的推论之一。', tags: ['连续', '定理'] }
  ],

  exercises: [
    {
      id: '1-1', type: 'choice', tag: '重要极限',
      stem: '$\\lim\\limits_{x\\to0}\\dfrac{\\sin 3x}{x}=$',
      options: ['$0$', '$1$', '$3$', '$\\dfrac13$'],
      answer: 2,
      solution: `<p class="step">由 $\\lim\\limits_{t\\to0}\\dfrac{\\sin t}{t}=1$，令 $t=3x$，则 $x\\to0$ 时 $t\\to0$：</p>
      <p class="step">$$\\lim_{x\\to0}\\frac{\\sin 3x}{x}=\\lim_{x\\to0}\\frac{\\sin 3x}{3x}\\cdot 3=1\\cdot 3=3.$$</p>
      <p class="step">也可直接用等价无穷小 $\\sin 3x\\sim 3x$。</p>`
    },
    {
      id: '1-2', type: 'choice', tag: '$1^\\infty$ 型',
      stem: '$\\lim\\limits_{x\\to\\infty}\\left(1+\\dfrac{2}{x}\\right)^{3x}=$',
      options: ['$e^{2}$', '$e^{3}$', '$e^{6}$', '$e^{2/3}$'],
      answer: 2,
      solution: `<p class="step">把指数凑成 $\\dfrac{x}{2}$ 的倍数：</p>
      <p class="step">$$\\left(1+\\frac2x\\right)^{3x}=\\left[\\left(1+\\frac2x\\right)^{\\frac{x}{2}}\\right]^{6}.$$</p>
      <p class="step">令 $u=\\dfrac2x\\to0$，内层极限为 $\\lim\\limits_{u\\to0}(1+u)^{1/u}=e$，故原式 $=e^{6}$。</p>`
    },
    {
      id: '1-3', type: 'fill', tag: '等价无穷小', hint: '填数值，如 1/2 或 0.5',
      stem: '$\\lim\\limits_{x\\to0}\\dfrac{1-\\cos x}{x^{2}}=$ ________',
      answer: ['1/2', '0.5'],
      solution: `<p class="step">由半角公式 $1-\\cos x=2\\sin^{2}\\dfrac{x}{2}$，且 $\\sin\\dfrac{x}{2}\\sim\\dfrac{x}{2}$：</p>
      <p class="step">$$1-\\cos x\\sim 2\\cdot\\left(\\frac{x}{2}\\right)^{2}=\\frac{x^{2}}{2}.$$</p>
      <p class="step">故原式 $=\\lim\\limits_{x\\to0}\\dfrac{x^{2}/2}{x^{2}}=\\dfrac12$。</p>`
    },
    {
      id: '1-4', type: 'choice', tag: '间断点',
      stem: '$f(x)=\\dfrac{x^{2}-1}{x-1}$ 在 $x=1$ 处',
      options: ['连续', '可去间断点', '跳跃间断点', '无穷间断点'],
      answer: 1,
      solution: `<p class="step">$f$ 在 $x=1$ 处无定义，先看极限。当 $x\\ne1$ 时</p>
      <p class="step">$$f(x)=\\frac{(x-1)(x+1)}{x-1}=x+1,$$</p>
      <p class="step">故 $\\lim\\limits_{x\\to1}f(x)=2$ 存在。极限存在但函数值不存在，属可去间断点；补充定义 $f(1)=2$ 后即连续。</p>`
    },
    {
      id: '1-5', type: 'fill', tag: '等价无穷小', hint: '结果为分数',
      stem: '$\\lim\\limits_{x\\to0}\\dfrac{\\tan x-\\sin x}{x^{3}}=$ ________',
      answer: ['1/2', '0.5'],
      solution: `<p class="step">先因式分解，把差变成积：</p>
      <p class="step">$$\\tan x-\\sin x=\\tan x\\left(1-\\cos x\\right).$$</p>
      <p class="step">乘积中可分别用等价无穷小：$\\tan x\\sim x$，$1-\\cos x\\sim\\dfrac{x^{2}}{2}$。</p>
      <p class="step">$$\\lim_{x\\to0}\\frac{\\tan x(1-\\cos x)}{x^{3}}=\\lim_{x\\to0}\\frac{x\\cdot x^{2}/2}{x^{3}}=\\frac12.$$</p>`
    },
    {
      id: '1-6', type: 'judge', tag: '概念辨析',
      stem: '若 $\\lim\\limits_{x\\to x_0}f(x)$ 存在，则 $f$ 在 $x_0$ 处连续。',
      answer: false,
      solution: `<p class="step">不正确。连续要求更强：极限值必须等于函数值 $f(x_0)$。</p>
      <p class="step">反例：$f(x)=\\begin{cases}x,&x\\ne0\\\\ 1,&x=0\\end{cases}$。$\\lim\\limits_{x\\to0}f(x)=0$ 存在，但 $f(0)=1\\ne0$，故在 $0$ 处不连续（是可去间断点）。</p>
      <p class="step">另一个方向是对的：若 $f$ 在 $x_0$ 连续，则 $\\lim\\limits_{x\\to x_0}f(x)$ 必存在且等于 $f(x_0)$。</p>`
    },
    {
      id: '1-7', type: 'choice', tag: '无穷小比较',
      stem: '当 $x\\to0$ 时，$x^{2}$ 是 $x$ 的',
      options: ['高阶无穷小', '低阶无穷小', '同阶但不等价的无穷小', '等价无穷小'],
      answer: 0,
      solution: `<p class="step">计算比值极限：</p>
      <p class="step">$$\\lim_{x\\to0}\\frac{x^{2}}{x}=\\lim_{x\\to0}x=0.$$</p>
      <p class="step">比值为 $0$，说明 $x^{2}$ 趋于 $0$ 更快，故 $x^{2}$ 是 $x$ 的高阶无穷小，记作 $x^{2}=o(x)$。</p>`
    },
    {
      id: '1-8', type: 'fill', tag: '数列极限',
      stem: '$\\lim\\limits_{n\\to\\infty}\\dfrac{1+2+\\cdots+n}{n^{2}}=$ ________',
      answer: ['1/2', '0.5'],
      solution: `<p class="step">先求和：$1+2+\\cdots+n=\\dfrac{n(n+1)}{2}$。</p>
      <p class="step">$$\\lim_{n\\to\\infty}\\frac{n(n+1)/2}{n^{2}}=\\lim_{n\\to\\infty}\\frac{n^{2}+n}{2n^{2}}=\\frac12.$$</p>
      <p class="step">这是「看最高次」的典型：分子分母同为二次，取最高次项系数之比。</p>`
    },
    {
      id: '1-9', type: 'judge', tag: '连续',
      stem: '若 $f$ 在 $x_0$ 处连续，则 $|f|$ 在 $x_0$ 处也连续。',
      answer: true,
      solution: `<p class="step">正确。由绝对值不等式</p>
      <p class="step">$$\\big||f(x)|-|f(x_0)|\\big|\\le|f(x)-f(x_0)|.$$</p>
      <p class="step">$f$ 连续使右端趋于 $0$，故左端也趋于 $0$，即 $|f|$ 连续。</p>
      <p class="step">反之不成立：$f(x)=\\begin{cases}1,&x\\ge0\\\\-1,&x<0\\end{cases}$，$|f|\\equiv1$ 连续，但 $f$ 在 $0$ 处跳跃。</p>`
    },
    {
      id: '1-10', type: 'choice', tag: '概念辨析',
      stem: '关于无穷小量，下列说法正确的是',
      options: ['无穷小量是一个很小的数', '无穷小量是以 $0$ 为极限的变量', '无穷小量就是负数', '无穷小量是绝对值可以忽略的数'],
      answer: 1,
      solution: `<p class="step">无穷小是<b>变量</b>在某种变化过程中的状态，不是固定的数，也不是「很小」这种模糊说法。</p>
      <p class="step">定义：若 $\\lim\\limits_{x\\to x_0}\\alpha(x)=0$，则称 $\\alpha(x)$ 当 $x\\to x_0$ 时为无穷小。</p>
      <p class="step">注意 $0$ 是唯一可视为无穷小的常数；而 $10^{-9}$ 这样的常数（非零）不是无穷小。</p>`
    }
  ]
});
