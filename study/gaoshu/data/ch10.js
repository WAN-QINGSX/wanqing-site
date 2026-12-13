/* 第 10 章 无穷级数 */
(window.HG = window.HG || { chapters: [] }).chapters.push({
  num: 10,
  title: `无穷级数`,
  brief: `收敛判别、幂级数与傅里叶级数`,
  intro: `无穷级数把无限多个数或函数加起来，核心问题是「和是否存在」。本章先建立常数项级数收敛的定义与必要条件，再给出正项级数的比较、比值、根值审敛法，讨论交错级数与绝对收敛；然后把函数写成幂级数（泰勒级数），用于近似计算；最后介绍傅里叶级数，把周期函数分解为三角波。`,
  hours: 18,
  advice: `审敛法的选择有优先级：先看一般项是否趋于零，再对正项级数按「比值/根值 → 比较」的顺序尝试。幂级数部分要养成「先求收敛半径，再单独判端点」的习惯；展开函数时优先用间接法（借已知展开式做代换、求导、积分）。`,

  sections: [
    { no: `10.1`, title: `常数项级数的概念与性质`, brief: `收敛与发散、部分和数列、收敛的必要条件、线性性质。` },
    { no: `10.2`, title: `正项级数及其审敛法`, brief: `比较审敛法、比值审敛法、根值审敛法、$p$ 级数。` },
    { no: `10.3`, title: `交错级数与任意项级数`, brief: `莱布尼茨判别法、绝对收敛与条件收敛。` },
    { no: `10.4`, title: `幂级数`, brief: `收敛半径与收敛域、幂级数的运算与性质。` },
    { no: `10.5`, title: `函数展开成幂级数`, brief: `泰勒级数、间接展开法、近似计算。` },
    { no: `10.6`, title: `傅里叶级数`, brief: `三角级数、傅里叶系数、狄利克雷收敛定理。` }
  ],

  structure: {
    title: `无穷级数`,
    branches: [
      { title: `常数项级数`, leaves: [`部分和与收敛`, `收敛的必要条件 $u_n\\to0$`, `几何级数 · $p$ 级数`] },
      { title: `审敛法`, leaves: [`比较判别`, `比值判别`, `根值判别`, `莱布尼茨（交错）`, `绝对收敛 · 条件收敛`] },
      { title: `幂级数`, leaves: [`收敛半径与收敛域`, `逐项求导 · 逐项积分`, `求幂级数的和函数`] },
      { title: `函数展开`, leaves: [`泰勒级数`, `间接展开法`, `近似计算`] },
      { title: `傅里叶级数`, leaves: [`傅里叶系数`, `狄利克雷定理`, `正弦级数 · 余弦级数`] }
    ],
    note: `两个层次：先判断「收不收敛」，再问「和是多少」。多数题目只要求前者，幂级数部分才求和函数。`
  },

  keypoints: [
    {
      title: `收敛的定义与必要条件`,
      level: `重点`,
      body: `<p>级数 $\\sum\\limits_{n=1}^{\\infty}u_n$ 的部分和 $S_n=u_1+\\cdots+u_n$，若 $\\{S_n\\}$ 收敛于 $S$，则称级数收敛，$S$ 为和；否则发散。</p>
      <p><b>必要条件</b>：收敛 $\\Rightarrow u_n\\to0$。逆否命题更常用：<b>若 $u_n$ 不趋于 $0$，级数必发散</b>。但 $u_n\\to0$ 只是必要而非充分——调和级数 $\\sum\\dfrac1n$ 的一般项趋于 $0$ 却发散。</p>
      <p>两个基准级数必须记住：几何级数 $\\sum aq^{n-1}$ 在 $|q|<1$ 时收敛（和为 $\\dfrac{a}{1-q}$）；$p$ 级数 $\\sum\\dfrac{1}{n^{p}}$ 在 $p>1$ 时收敛。</p>`,
      example: `判断 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{n}{2n+1}$ 的敛散性。<br>$u_n=\\dfrac{n}{2n+1}\\to\\dfrac12\\ne0$，一般项不趋于零，故级数发散。`,
      pitfall: `「一般项趋于零」只是必要条件。看到 $\\sum\\frac1n$ 这类不能因为 $\\frac1n\\to0$ 就判断收敛，必须用 $p$ 级数或比较法。`
    },
    {
      title: `正项级数的审敛法怎么选`,
      level: `重点`,
      body: `<p>正项级数的部分和单调递增，所以「有界即收敛」。常用的三个判别法：</p>
      <p><b>比较法</b>：与已知敛散性的级数（几何、$p$ 级数）比较，找同阶的「参照物」。<b>比值法</b>：$\\lim\\dfrac{u_{n+1}}{u_n}=\\rho$，$\\rho<1$ 收敛、$\\rho>1$ 发散、$\\rho=1$ 失效。<b>根值法</b>：$\\lim\\sqrt[n]{u_n}=\\rho$，结论同上。</p>
      <p>选择顺序：含阶乘、幂次、$n^{n}$ 的用比值法；含 $n$ 次方的用根值法；含分式且能估阶的用比较法。</p>`,
      example: `判断 $\\sum\\dfrac{n!}{n^{n}}$。<br>$$\\frac{u_{n+1}}{u_n}=\\frac{(n+1)!}{(n+1)^{n+1}}\\cdot\\frac{n^{n}}{n!}=\\left(\\frac{n}{n+1}\\right)^{n}\\to\\frac1e<1,$$<br>故级数收敛。`,
      pitfall: `比值法的极限为 $1$ 时不能下结论（如 $\\sum\\frac1n$ 与 $\\sum\\frac1{n^{2}}$ 都是 $\\rho=1$，但一个发散一个收敛），必须改用其他方法。`
    },
    {
      title: `交错级数与绝对收敛`,
      level: `难点`,
      body: `<p>交错级数 $\\sum(-1)^{n-1}u_n$（$u_n>0$）：若 $u_n$ 单调递减且 $u_n\\to0$，则级数收敛（莱布尼茨判别法），且余项满足 $|R_n|\\le u_{n+1}$。</p>
      <p>任意项级数先看 $\\sum|u_n|$：若收敛，称<b>绝对收敛</b>；若 $\\sum|u_n|$ 发散但 $\\sum u_n$ 收敛，称<b>条件收敛</b>。绝对收敛的级数一定收敛，反之不然。</p>
      <p>判定顺序：先判 $\\sum|u_n|$（用正项级数的方法），若绝对收敛就结束；否则再看是否满足莱布尼茨条件。</p>`,
      example: `判断 $\\sum\\dfrac{(-1)^{n-1}}{n}$。<br>$\\sum\\dfrac1n$ 是调和级数，发散，故不绝对收敛；但 $\\dfrac1n$ 单调递减趋于 $0$，由莱布尼茨判别法知原级数收敛。所以它是<b>条件收敛</b>。`,
      pitfall: `把「$\\sum|u_n|$ 发散」直接当成「原级数发散」。$\\sum\\frac{(-1)^{n-1}}{n}$ 就是反例。`
    },
    {
      title: `幂级数的收敛半径与收敛域`,
      level: `重点`,
      body: `<p>对 $\\sum a_n(x-x_0)^{n}$，若 $\\lim\\left|\\dfrac{a_{n+1}}{a_n}\\right|=\\rho$，则收敛半径 $R=\\dfrac1\\rho$（$\\rho=0$ 时 $R=\\infty$，$\\rho=\\infty$ 时 $R=0$）。收敛区间为 $(x_0-R,x_0+R)$。</p>
      <p>端点 $x=x_0\\pm R$ 必须<b>单独代入</b>原级数，判断所得常数项级数的敛散性，才能确定收敛域。</p>
      <p>幂级数在收敛区间内可以逐项求导、逐项积分，收敛半径不变（端点可能变化），这是求和函数的主要手段。</p>`,
      example: `求 $\\sum\\dfrac{x^{n}}{n}$ 的收敛域。<br>$\\rho=\\lim\\dfrac{n}{n+1}=1$，故 $R=1$，收敛区间 $(-1,1)$。<br>$x=1$ 时为调和级数，发散；$x=-1$ 时为交错调和级数，收敛。故收敛域为 $[-1,1)$。`,
      pitfall: `求出 $R$ 就写「收敛域为 $(-R,R)$」，漏判端点，是最常见的失分点。端点处要用常数项级数的方法重新判断。`
    },
    {
      title: `函数展开：优先用间接法`,
      level: `重点`,
      body: `<p>直接按泰勒系数公式计算往往很繁。更常用的是<b>间接展开</b>：借已知展开式，通过代换、四则运算、逐项求导或逐项积分得到新展开式。</p>
      <p>必须熟记 $\\dfrac{1}{1-x}=\\sum x^{n}$（$|x|<1$）、$e^{x}$、$\\sin x$、$\\cos x$、$\\ln(1+x)$、$(1+x)^{\\alpha}$ 的展开式。例如</p>
      <p>$$\\frac{1}{1+x}=\\frac{1}{1-(-x)}=\\sum(-1)^{n}x^{n},\\quad |x|<1.$$</p>
      <p>展开后要注明成立的区间，它由原展开式的收敛域经过变换后确定。</p>`,
      example: `把 $f(x)=\\dfrac{1}{x-2}$ 展开成 $x$ 的幂级数。<br>$$\\frac{1}{x-2}=-\\frac{1}{2}\\cdot\\frac{1}{1-\\frac x2}=-\\frac12\\sum_{n=0}^{\\infty}\\left(\\frac x2\\right)^{n}=-\\sum_{n=0}^{\\infty}\\frac{x^{n}}{2^{n+1}},\\quad |x|<2.$$`,
      pitfall: `忘记写收敛区间，或把 $\\dfrac{1}{x-2}$ 直接当成 $\\dfrac{1}{1-x}$ 套公式。必须先化成 $\\dfrac{1}{1-t}$ 的标准形。`
    },
    {
      title: `傅里叶级数`,
      level: `难点`,
      body: `<p>以 $2\\pi$ 为周期的函数 $f$ 可展开为 $\\dfrac{a_0}{2}+\\sum\\left(a_n\\cos nx+b_n\\sin nx\\right)$，系数由积分给出。狄利克雷定理：若 $f$ 在一个周期内连续或只有有限个第一类间断点，且只有有限个极值点，则级数收敛；在连续点收敛于 $f(x)$，在间断点收敛于 $\\dfrac{f(x^-)+f(x^+)}{2}$。</p>
      <p>奇函数的傅里叶级数只含正弦项（正弦级数），偶函数只含余弦项与常数项。这能减少一半计算。</p>
      <p>周期为 $2l$ 时把 $\\dfrac{n\\pi x}{l}$ 作为角频率，系数积分区间改为 $[-l,l]$。</p>`,
      example: `设 $f(x)=x$ 在 $(-\\pi,\\pi)$ 上，则它是奇函数，$a_n=0$，<br>$$b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}x\\sin nx\\,\\mathrm{d}x=\\frac{2(-1)^{n-1}}{n},$$<br>故 $x\\sim\\sum\\limits_{n=1}^{\\infty}\\dfrac{2(-1)^{n-1}}{n}\\sin nx$。`,
      pitfall: `在间断点处不能写「收敛于 $f(x)$」，而应写收敛于左右极限的平均值。奇偶性判断错误会导致整题白算。`
    }
  ],

  formulas: [
    { name: `收敛的必要条件`, tex: `\\sum_{n=1}^{\\infty}u_n\\ \\text{收敛}\\ \\Rightarrow\\ \\lim_{n\\to\\infty}u_n=0`, note: `逆否命题用于快速判断发散；反之不成立（调和级数）。`, tags: [`基本`] },
    { name: `几何级数`, tex: `\\sum_{n=0}^{\\infty}aq^{n}=\\frac{a}{1-q}\\ (|q|<1);\\quad |q|\\ge1\\ \\text{时发散}`, note: `最常用的比较基准。`, tags: [`基准`] },
    { name: `$p$ 级数`, tex: `\\sum_{n=1}^{\\infty}\\frac{1}{n^{p}}\\ \\text{收敛}\\iff p>1`, note: `$p=1$ 为调和级数，发散。`, tags: [`基准`] },
    { name: `比较审敛法`, tex: `u_n\\le v_n:\\quad \\sum v_n\\ \\text{收敛}\\Rightarrow\\sum u_n\\ \\text{收敛};\\quad \\sum u_n\\ \\text{发散}\\Rightarrow\\sum v_n\\ \\text{发散}`, note: `极限形式：若 $\\lim\\frac{u_n}{v_n}=c\\in(0,\\infty)$，则两级数同敛散。`, tags: [`正项级数`] },
    { name: `比值审敛法`, tex: `\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n}=\\rho:\\quad \\rho<1\\ \\text{收敛},\\ \\rho>1\\ \\text{发散}`, note: `$\\rho=1$ 时失效；适合含阶乘、$n^{n}$ 的级数。`, tags: [`正项级数`] },
    { name: `根值审敛法`, tex: `\\lim_{n\\to\\infty}\\sqrt[n]{u_n}=\\rho:\\quad \\rho<1\\ \\text{收敛},\\ \\rho>1\\ \\text{发散}`, note: `适合含 $n$ 次方的级数。`, tags: [`正项级数`] },
    { name: `莱布尼茨判别法`, tex: `u_n\\searrow0\\ \\Rightarrow\\ \\sum_{n=1}^{\\infty}(-1)^{n-1}u_n\\ \\text{收敛}`, note: `余项估计 $|R_n|\\le u_{n+1}$。`, tags: [`交错级数`] },
    { name: `绝对收敛与条件收敛`, tex: `\\sum|u_n|\\ \\text{收敛}\\Rightarrow\\sum u_n\\ \\text{收敛（绝对收敛）}`, note: `若 $\\sum|u_n|$ 发散而 $\\sum u_n$ 收敛，则为条件收敛。`, tags: [`任意项级数`] },
    { name: `收敛半径`, tex: `\\rho=\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|,\\qquad R=\\frac1\\rho`, note: `$\\rho=0$ 时 $R=\\infty$；$\\rho=\\infty$ 时 $R=0$；端点需单独判断。`, tags: [`幂级数`] },
    { name: `常用幂级数展开`, tex: `\\begin{aligned}\\frac{1}{1-x}&=\\sum_{n=0}^{\\infty}x^{n}\\ (|x|<1)\\\\ e^{x}&=\\sum_{n=0}^{\\infty}\\frac{x^{n}}{n!}\\ (|x|<\\infty)\\\\ \\sin x&=\\sum_{n=0}^{\\infty}\\frac{(-1)^{n}x^{2n+1}}{(2n+1)!}\\\\ \\cos x&=\\sum_{n=0}^{\\infty}\\frac{(-1)^{n}x^{2n}}{(2n)!}\\\\ \\ln(1+x)&=\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}x^{n}}{n}\\ (-1<x\\le1)\\end{aligned}`, note: `间接展开的基础，务必熟记。`, tags: [`展开`] },
    { name: `傅里叶系数`, tex: `a_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,\\mathrm{d}x,\\quad b_n=\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,\\mathrm{d}x`, note: `$a_0$ 前的系数为 $\\frac{a_0}{2}$；奇函数 $a_n=0$，偶函数 $b_n=0$。`, tags: [`傅里叶`] }
  ],

  exercises: [
    {
      id: `10-1`, type: `choice`, tag: `p 级数`,
      stem: `级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{1}{n^{2}}$`,
      options: [`发散`, `条件收敛`, `绝对收敛`, `无法判断`],
      answer: 2,
      solution: `<p class="step">这是 $p$ 级数，$p=2>1$，故收敛。</p>
      <p class="step">由于各项均为正，收敛即绝对收敛，且其和为 $\\dfrac{\\pi^{2}}{6}$（欧拉结果）。</p>
      <p class="step">对照：$\\sum\\dfrac1n$（$p=1$）发散，$\\sum\\dfrac{1}{n^{1/2}}$（$p=\\frac12$）也发散。</p>`
    },
    {
      id: `10-2`, type: `choice`, tag: `比值法`,
      stem: `级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{n!}{n^{n}}$`,
      options: [`收敛`, `发散`, `条件收敛`, `无法判断`],
      answer: 0,
      solution: `<p class="step">用比值审敛法：</p>
      <p class="step">$$\\frac{u_{n+1}}{u_n}=\\frac{(n+1)!}{(n+1)^{n+1}}\\cdot\\frac{n^{n}}{n!}=\\frac{n^{n}}{(n+1)^{n}}=\\left(\\frac{n}{n+1}\\right)^{n}.$$</p>
      <p class="step">而 $\\left(1-\\dfrac{1}{n+1}\\right)^{n}\\to\\dfrac1e<1$，故级数收敛。</p>`
    },
    {
      id: `10-3`, type: `choice`, tag: `条件收敛`,
      stem: `级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{(-1)^{n-1}}{n}$`,
      options: [`绝对收敛`, `条件收敛`, `发散`, `和为 $0$`],
      answer: 1,
      solution: `<p class="step">先看绝对值级数 $\\sum\\dfrac1n$，它是调和级数，发散，故不绝对收敛。</p>
      <p class="step">再看原级数：$u_n=\\dfrac1n$ 单调递减且趋于 $0$，由莱布尼茨判别法知交错级数收敛。</p>
      <p class="step">既收敛又不绝对收敛，故为条件收敛。其和为 $\\ln2$。</p>`
    },
    {
      id: `10-4`, type: `fill`, tag: `收敛半径`, hint: `填数值`,
      stem: `幂级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{x^{n}}{n}$ 的收敛半径为 ________`,
      answer: [`1`],
      solution: `<p class="step">$a_n=\\dfrac1n$，由</p>
      <p class="step">$$\\rho=\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|=\\lim\\frac{n}{n+1}=1$$</p>
      <p class="step">得 $R=\\dfrac1\\rho=1$。收敛区间为 $(-1,1)$；端点 $x=1$ 发散、$x=-1$ 收敛，故收敛域为 $[-1,1)$。</p>`
    },
    {
      id: `10-5`, type: `fill`, tag: `几何级数`, hint: `填数值`,
      stem: `$\\sum\\limits_{n=0}^{\\infty}\\dfrac{1}{2^{n}}=$ ________`,
      answer: [`2`],
      solution: `<p class="step">这是公比 $q=\\dfrac12$ 的几何级数，首项 $a=1$：</p>
      <p class="step">$$\\sum_{n=0}^{\\infty}\\left(\\frac12\\right)^{n}=\\frac{1}{1-\\frac12}=2.$$</p>
      <p class="step">部分和 $S_n=\\dfrac{1-\\left(\\frac12\\right)^{n}}{1-\\frac12}\\to2$，可直接验证。</p>`
    },
    {
      id: `10-6`, type: `judge`, tag: `概念辨析`,
      stem: `若 $\\lim\\limits_{n\\to\\infty}u_n=0$，则级数 $\\sum u_n$ 必收敛。`,
      answer: false,
      solution: `<p class="step">不正确。$u_n\\to0$ 只是收敛的必要条件，不是充分条件。</p>
      <p class="step">反例：调和级数 $\\sum\\dfrac1n$，虽然 $\\dfrac1n\\to0$，但</p>
      <p class="step">$$S_{2n}-S_n=\\frac{1}{n+1}+\\cdots+\\frac{1}{2n}>\\frac{n}{2n}=\\frac12,$$</p>
      <p class="step">部分和趋于无穷，级数发散。</p>`
    },
    {
      id: `10-7`, type: `choice`, tag: `和函数`,
      stem: `幂级数 $\\sum\\limits_{n=0}^{\\infty}\\dfrac{x^{n}}{n!}$ 的和函数为`,
      options: [`$e^{x}$`, `$\\sin x$`, `$\\dfrac{1}{1-x}$`, `$\\ln(1+x)$`],
      answer: 0,
      solution: `<p class="step">这是指数函数的麦克劳林展开，收敛域为 $(-\\infty,+\\infty)$：</p>
      <p class="step">$$\\sum_{n=0}^{\\infty}\\frac{x^{n}}{n!}=1+x+\\frac{x^{2}}{2!}+\\cdots=e^{x}.$$</p>
      <p class="step">可逐项求导验证：和函数的导数仍为自身，且 $S(0)=1$，故 $S=e^{x}$。</p>`
    }
  ]
});
