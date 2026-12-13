/* 第 2 章 导数与微分 */
(window.HG = window.HG || { chapters: [] }).chapters.push({
  num: 2,
  title: `导数与微分`,
  brief: `从瞬时变化率到求导法则，再到微分与线性近似`,
  intro: `导数刻画「瞬时变化率」，是把非线性问题线性化的第一件工具。本章从定义出发，建立四则、复合、反函数三条求导法则与基本公式表，再讨论高阶导数、隐函数与参数方程求导，最后用微分给出函数增量的线性近似。`,
  hours: 16,
  advice: `求导是基本功，必须做到「看到就会」。建议把基本导数公式表背到条件反射，然后集中练复合函数（尤其是多层嵌套）、隐函数、参数方程三类题型各 5 题。定义类题目别丢分：分段点、绝对值点、$x_0$ 处的可导性都要回到定义。`,

  sections: [
    { no: `2.1`, title: `导数概念`, brief: `引例、导数定义、几何意义、可导与连续的关系、左右导数。` },
    { no: `2.2`, title: `求导法则与基本公式`, brief: `四则运算、反函数、复合函数链式法则，基本导数公式表。` },
    { no: `2.3`, title: `高阶导数`, brief: `二阶及 $n$ 阶导数定义、常用 $n$ 阶导数公式、莱布尼茨公式。` },
    { no: `2.4`, title: `隐函数与参数方程求导`, brief: `隐函数两边求导、对数求导法、参数方程一阶与二阶导数、相关变化率。` },
    { no: `2.5`, title: `函数的微分`, brief: `微分定义、基本微分公式与运算法则、几何意义、近似计算。` }
  ],

  structure: {
    title: `导数与微分`,
    branches: [
      { title: `导数概念`, leaves: [`瞬时速度与切线斜率`, `导数定义 $f'(x_0)=\\lim\\frac{\\Delta y}{\\Delta x}$`, `左导数与右导数`, `可导 $\\Rightarrow$ 连续`] },
      { title: `求导方法`, leaves: [`四则运算法则`, `反函数求导法则`, `复合函数链式法则`, `基本导数公式表`] },
      { title: `高阶导数`, leaves: [`二阶导数`, `$n$ 阶导数`, `常用 $n$ 阶公式`, `莱布尼茨公式`] },
      { title: `隐函数与参数方程`, leaves: [`两边对 $x$ 求导`, `对数求导法`, `$\\dfrac{dy}{dx}=\\dfrac{y'(t)}{x'(t)}$`, `相关变化率`] },
      { title: `微分`, leaves: [`$\\mathrm{d}y=f'(x)\\mathrm{d}x$`, `形式不变性`, `近似计算 $f(x_0+\\Delta x)\\approx f(x_0)+f'(x_0)\\Delta x$`] }
    ],
    note: `导数与微分是同一件事的两种说法：$f'(x_0)$ 是「变化率」，$\\mathrm{d}y=f'(x_0)\\mathrm{d}x$ 是「增量的线性主部」。`
  },

  keypoints: [
    {
      title: `导数的定义与可导性判定`,
      level: `重点`,
      body: `<p>导数定义为增量比的极限：$f'(x_0)=\\lim\\limits_{\\Delta x\\to0}\\dfrac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$，也可写为 $\\lim\\limits_{x\\to x_0}\\dfrac{f(x)-f(x_0)}{x-x_0}$。它同时给出两个信息：变化快慢（瞬时速度）与切线斜率（几何意义）。</p>
      <p>左右导数都存在且相等，才叫可导。<b>可导必连续，连续未必可导</b>：$f(x)=|x|$ 在 $0$ 处连续，但左导数为 $-1$、右导数为 $1$，故不可导。</p>
      <p>判断分段函数在分界点是否可导，标准做法是分别用定义算左右导数，不能直接对两段求导后代入。</p>`,
      example: `设 $f(x)=x^{2}$，用定义求 $f'(1)$。<br>$$f'(1)=\\lim_{x\\to1}\\frac{x^{2}-1}{x-1}=\\lim_{x\\to1}(x+1)=2.$$<br>再设 $f(x)=|x|$，则 $f'(0^-)=-1$，$f'(0^+)=1$，故 $f'(0)$ 不存在。`,
      pitfall: `看到 $\\lim\\limits_{h\\to0}\\dfrac{f(x_0+2h)-f(x_0)}{h}$ 这类题，先凑成标准形式：它等于 $2f'(x_0)$，不要漏掉倍率。`
    },
    {
      title: `复合函数求导：链式法则逐层剥`,
      level: `重点`,
      body: `<p>若 $y=f(u)$，$u=g(x)$ 都可导，则 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=f'(u)\\cdot g'(x)$。操作要领：<b>由外向内，逐层求导，每层乘以内层导数</b>，直到最内层是 $x$。</p>
      <p>多层嵌套时可以先写出「链条」再求导，例如 $y=\\ln\\sin(2x)$ 的链条是 $y=\\ln u$，$u=\\sin v$，$v=2x$，于是 $y'=\\dfrac1u\\cdot\\cos v\\cdot 2$。</p>
      <p>幂指函数 $u(x)^{v(x)}$ 不能直接用幂函数或指数函数公式，应改写为 $e^{v\\ln u}$，或两边取对数后求导。</p>`,
      example: `求 $y=\\ln\\sin 2x$ 的导数。<br>$$y'=\\frac{1}{\\sin 2x}\\cdot\\cos 2x\\cdot 2=2\\cot 2x.$$<br>再如 $y=(1+x^{2})^{10}$，则 $y'=10(1+x^{2})^{9}\\cdot 2x=20x(1+x^{2})^{9}$。`,
      pitfall: `最常见的漏项是忘记乘最内层导数（如把 $(\\sin 2x)'$ 写成 $\\cos 2x$）。第二个常见错误是把 $\\ln\\sin 2x$ 求导成 $\\frac{1}{\\sin 2x}$ 就停手。`
    },
    {
      title: `隐函数与参数方程求导`,
      level: `难点`,
      body: `<p><b>隐函数</b>：方程 $F(x,y)=0$ 确定了 $y=y(x)$，把 $y$ 看作 $x$ 的函数，两边对 $x$ 求导（遇到 $y$ 用链式法则乘 $y'$），再解出 $y'$。结果中允许同时含 $x$ 与 $y$。</p>
      <p><b>参数方程</b>：$x=x(t)$，$y=y(t)$，则 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=\\dfrac{y'(t)}{x'(t)}$。求二阶导时，注意再对 $x$ 求导要除以 $x'(t)$：$\\dfrac{\\mathrm{d}^{2}y}{\\mathrm{d}x^{2}}=\\dfrac{\\mathrm{d}}{\\mathrm{d}t}\\left(\\dfrac{y'}{x'}\\right)\\cdot\\dfrac{1}{x'(t)}$。</p>
      <p><b>对数求导法</b>：对 $y=u^{v}$ 或连乘连除式，先取对数把乘除化为加减，再求导，能显著减少运算量。</p>`,
      example: `（1）$x^{2}+y^{2}=1$ 两边对 $x$ 求导：$2x+2yy'=0$，得 $y'=-\\dfrac{x}{y}$。<br>（2）$x=t^{2}$，$y=t^{3}$，则 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=\\dfrac{3t^{2}}{2t}=\\dfrac{3t}{2}$，在 $t=1$ 处为 $\\dfrac32$。`,
      pitfall: `对 $y^{2}$ 求导要得 $2yy'$，不能写成 $2y$；求参数方程二阶导时，直接用 $\\dfrac{y''(t)}{x''(t)}$ 是错的，必须对一阶导数再对 $t$ 求导后除以 $x'(t)$。`
    },
    {
      title: `高阶导数与常用 $n$ 阶公式`,
      level: `重点`,
      body: `<p>$f''=(f')'$，$f^{(n)}=(f^{(n-1)})'$。二阶导数的意义是「变化率的变化率」，在几何上决定曲线凹凸性，在物理上是加速度。</p>
      <p>求 $n$ 阶导通常先算前几阶找规律，再用归纳法验证。必须熟记：$(e^{ax})^{(n)}=a^{n}e^{ax}$，$(\\sin x)^{(n)}=\\sin\\left(x+\\dfrac{n\\pi}{2}\\right)$，$(x^{n})^{(n)}=n!$，$\\left(\\dfrac{1}{1+x}\\right)^{(n)}=\\dfrac{(-1)^{n}n!}{(1+x)^{n+1}}$。</p>
      <p>两个函数乘积的 $n$ 阶导用<b>莱布尼茨公式</b>，形式与二项式展开一致。</p>`,
      example: `设 $y=x^{2}e^{x}$，求 $y^{(10)}$。用莱布尼茨公式，由于 $x^{2}$ 的三阶以上导数为零，只剩三项：<br>$$y^{(10)}=x^{2}e^{x}+10\\cdot 2xe^{x}+\\frac{10\\cdot9}{2}\\cdot 2e^{x}=e^{x}\\left(x^{2}+20x+90\\right).$$`,
      pitfall: `$y=x^{2}e^{x}$ 求高阶导时，忘记 $(x^{2})''=2$ 这一项，或把组合数 $C_{10}^{2}=45$ 算错。`
    },
    {
      title: `微分：增量的线性主部`,
      level: `重点`,
      body: `<p>若 $\\Delta y=f'(x_0)\\Delta x+o(\\Delta x)$，则称 $f$ 在 $x_0$ 可微，且 $\\mathrm{d}y=f'(x_0)\\Delta x=f'(x_0)\\mathrm{d}x$。可微与可导等价（一元函数）。</p>
      <p>几何意义：用切线的纵坐标增量代替曲线的纵坐标增量，误差是比 $\\Delta x$ 高阶的无穷小。</p>
      <p>近似计算：$f(x_0+\\Delta x)\\approx f(x_0)+f'(x_0)\\Delta x$。由此得一批常用近似：$(1+x)^{\\alpha}\\approx1+\\alpha x$，$\\sin x\\approx x$，$e^{x}\\approx1+x$，$\\ln(1+x)\\approx x$（$|x|$ 很小时）。</p>`,
      example: `求 $\\sqrt{1.02}$ 的近似值。取 $f(x)=\\sqrt{x}$，$x_0=1$，$\\Delta x=0.02$，$f'(1)=\\dfrac12$：<br>$$\\sqrt{1.02}\\approx1+\\frac12\\times0.02=1.01.$$`,
      pitfall: `微分 $\\mathrm{d}y$ 与增量 $\\Delta y$ 不是一回事：$\\mathrm{d}y$ 是线性主部，$\\Delta y=\\mathrm{d}y+o(\\Delta x)$。另外 $\\mathrm{d}x$ 与 $\\Delta x$ 相等，但 $\\mathrm{d}y\\ne\\Delta y$（一般情形）。`
    }
  ],

  formulas: [
    { name: `导数定义`, tex: `\\begin{aligned}f'(x_0)&=\\lim_{\\Delta x\\to0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}\\\\ &=\\lim_{x\\to x_0}\\frac{f(x)-f(x_0)}{x-x_0}\\end{aligned}`, note: `增量比的极限；分段点、绝对值点必须回到定义。`, tags: [`导数`, `定义`] },
    { name: `导数的几何意义`, tex: `k=\\tan\\alpha=f'(x_0)`, note: `切线方程 $y-f(x_0)=f'(x_0)(x-x_0)$；法线斜率为 $-1/f'(x_0)$。`, tags: [`导数`, `几何`] },
    { name: `可导与连续`, tex: `f\\ \\text{在}\\ x_0\\ \\text{可导}\\ \\Rightarrow\\ f\\ \\text{在}\\ x_0\\ \\text{连续}`, note: `反之不成立，如 $|x|$ 在 $0$ 处连续但不可导。`, tags: [`导数`, `连续`] },
    { name: `四则运算法则`, tex: `\\begin{aligned}(u\\pm v)'&=u'\\pm v'\\\\ (uv)'&=u'v+uv'\\\\ \\left(\\frac{u}{v}\\right)'&=\\frac{u'v-uv'}{v^{2}}\\end{aligned}`, note: `商的法则分子顺序不能颠倒。`, tags: [`求导`, `法则`] },
    { name: `链式法则`, tex: `\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac{\\mathrm{d}y}{\\mathrm{d}u}\\cdot\\frac{\\mathrm{d}u}{\\mathrm{d}x}`, note: `由外向内逐层求导，别漏最内层。`, tags: [`求导`, `法则`] },
    { name: `反函数求导`, tex: `\\left[f^{-1}(y)\\right]'=\\frac{1}{f'(x)},\\qquad \\frac{\\mathrm{d}x}{\\mathrm{d}y}=\\frac{1}{\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}}`, note: `要求 $f'(x)\\ne0$；用于推导反三角函数公式。`, tags: [`求导`, `法则`] },
    { name: `基本导数公式（一）`, tex: `\\begin{aligned}(x^{\\alpha})'&=\\alpha x^{\\alpha-1}\\\\ (a^{x})'&=a^{x}\\ln a,\\quad (e^{x})'=e^{x}\\\\ (\\log_a x)'&=\\frac{1}{x\\ln a},\\quad (\\ln x)'=\\frac1x\\end{aligned}`, note: `幂、指数、对数三大类，是所有求导的基础。`, tags: [`公式表`] },
    { name: `基本导数公式（二）`, tex: `\\begin{aligned}(\\sin x)'&=\\cos x,&(\\cos x)'&=-\\sin x\\\\ (\\tan x)'&=\\sec^{2}x,&(\\cot x)'&=-\\csc^{2}x\\\\ (\\arcsin x)'&=\\frac{1}{\\sqrt{1-x^{2}}},&(\\arccos x)'&=-\\frac{1}{\\sqrt{1-x^{2}}}\\\\ (\\arctan x)'&=\\frac{1}{1+x^{2}},&(\\operatorname{arccot}x)'&=-\\frac{1}{1+x^{2}}\\end{aligned}`, note: `反三角函数的导数符号成对记：$\\arcsin$ 正、$\\arccos$ 负，$\\arctan$ 正、$\\operatorname{arccot}$ 负。`, tags: [`公式表`] },
    { name: `微分定义`, tex: `\\mathrm{d}y=f'(x)\\mathrm{d}x,\\qquad \\Delta y=\\mathrm{d}y+o(\\Delta x)`, note: `$\\mathrm{d}y$ 是 $\\Delta y$ 的线性主部，$\\mathrm{d}x=\\Delta x$。`, tags: [`微分`] },
    { name: `常用 $n$ 阶导数`, tex: `\\begin{aligned}(e^{ax})^{(n)}&=a^{n}e^{ax}\\\\ (\\sin x)^{(n)}&=\\sin\\left(x+\\tfrac{n\\pi}{2}\\right)\\\\ (x^{n})^{(n)}&=n!\\\\ \\left(\\frac{1}{1+x}\\right)^{(n)}&=\\frac{(-1)^{n}n!}{(1+x)^{n+1}}\\end{aligned}`, note: `先算前三阶找规律，再用归纳法证明。`, tags: [`高阶导数`] },
    { name: `莱布尼茨公式`, tex: `(uv)^{(n)}=\\sum_{k=0}^{n}\\binom{n}{k}u^{(k)}v^{(n-k)}`, note: `与二项式展开结构相同；常见于多项式乘指数或三角函数。`, tags: [`高阶导数`] },
    { name: `隐函数求导（示例）`, tex: `\\begin{aligned}x^{2}+y^{2}=1&\\ \\Rightarrow\\ 2x+2yy'=0\\\\ &\\Rightarrow\\ y'=-\\frac{x}{y}\\end{aligned}`, note: `把 $y$ 看作 $x$ 的函数，遇到 $y$ 的函数就乘 $y'$。`, tags: [`隐函数`] },
    { name: `参数方程求导`, tex: `\\begin{aligned}\\frac{\\mathrm{d}y}{\\mathrm{d}x}&=\\frac{y'(t)}{x'(t)}\\\\ \\frac{\\mathrm{d}^{2}y}{\\mathrm{d}x^{2}}&=\\frac{y''(t)x'(t)-y'(t)x''(t)}{\\left[x'(t)\\right]^{3}}\\end{aligned}`, note: `二阶导不要直接写成 $y''/x''$。`, tags: [`参数方程`] },
    { name: `微分近似公式`, tex: `f(x_0+\\Delta x)\\approx f(x_0)+f'(x_0)\\Delta x`, note: `常用：$\\sin x\\approx x$，$e^{x}\\approx1+x$，$\\ln(1+x)\\approx x$，$(1+x)^{\\alpha}\\approx1+\\alpha x$。`, tags: [`微分`, `近似`] }
  ],

  exercises: [
    {
      id: `2-1`, type: `fill`, tag: `幂指函数`, hint: `填数值`,
      stem: `设 $y=x^{x}\\ (x>0)$，则 $y'(1)=$ ________`,
      answer: [`1`],
      solution: `<p class="step">幂指函数先取对数：$\\ln y=x\\ln x$。</p>
      <p class="step">两边对 $x$ 求导（左边用链式法则）：$\\dfrac{y'}{y}=\\ln x+1$。</p>
      <p class="step">故 $y'=x^{x}(\\ln x+1)$，代入 $x=1$ 得 $y'(1)=1\\cdot(0+1)=1$。</p>
      <p class="step">也可写成 $y'=e^{x\\ln x}(\\ln x+1)$，结果相同。</p>`
    },
    {
      id: `2-2`, type: `choice`, tag: `二阶导数`,
      stem: `设 $y=\\ln(1+x^{2})$，则 $y''=$`,
      options: [`$\\dfrac{2x}{(1+x^{2})^{2}}$`, `$\\dfrac{2(1-x^{2})}{(1+x^{2})^{2}}$`, `$\\dfrac{2(1+x^{2})}{(1+x^{2})^{2}}$`, `$\\dfrac{-2x}{(1+x^{2})^{2}}$`],
      answer: 1,
      solution: `<p class="step">一阶导：$y'=\\dfrac{1}{1+x^{2}}\\cdot 2x=\\dfrac{2x}{1+x^{2}}$。</p>
      <p class="step">再用商的法则：</p>
      <p class="step">$$y''=\\frac{2(1+x^{2})-2x\\cdot 2x}{(1+x^{2})^{2}}=\\frac{2+2x^{2}-4x^{2}}{(1+x^{2})^{2}}=\\frac{2(1-x^{2})}{(1+x^{2})^{2}}.$$</p>`
    },
    {
      id: `2-3`, type: `fill`, tag: `参数方程`, hint: `填数值或分数`,
      stem: `设 $\\begin{cases}x=t^{2}\\\\ y=t^{3}\\end{cases}$，则 $\\left.\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}\\right|_{t=1}=$ ________`,
      answer: [`3/2`, `1.5`],
      solution: `<p class="step">$x'(t)=2t$，$y'(t)=3t^{2}$。</p>
      <p class="step">$$\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac{3t^{2}}{2t}=\\frac{3t}{2}.$$</p>
      <p class="step">令 $t=1$，得 $\\dfrac32$。</p>`
    },
    {
      id: `2-4`, type: `choice`, tag: `可导性`,
      stem: `$f(x)=|x|$ 在 $x=0$ 处`,
      options: [`既连续又可导`, `连续但不可导`, `可导但不连续`, `既不连续也不可导`],
      answer: 1,
      solution: `<p class="step">连续性：$\\lim\\limits_{x\\to0}|x|=0=f(0)$，故连续。</p>
      <p class="step">可导性：左导数 $f'(0^-)=\\lim\\limits_{x\\to0^-}\\dfrac{|x|-0}{x}=-1$；右导数 $f'(0^+)=\\lim\\limits_{x\\to0^+}\\dfrac{x}{x}=1$。</p>
      <p class="step">左右导数存在但不相等，故不可导。这说明「连续」推不出「可导」。</p>`
    },
    {
      id: `2-5`, type: `fill`, tag: `隐函数`, hint: `填数值`,
      stem: `由 $x^{2}+y^{2}=1$ 确定的隐函数在点 $(0,1)$ 处的导数 $y'=$ ________`,
      answer: [`0`],
      solution: `<p class="step">两边对 $x$ 求导，注意 $y$ 是 $x$ 的函数：</p>
      <p class="step">$$2x+2yy'=0\\ \\Rightarrow\\ y'=-\\frac{x}{y}.$$</p>
      <p class="step">代入 $(x,y)=(0,1)$ 得 $y'=0$。几何上，圆在点 $(0,1)$ 处的切线水平。</p>`
    },
    {
      id: `2-6`, type: `judge`, tag: `概念辨析`,
      stem: `若 $f$ 在 $x_0$ 处可导，则 $f$ 在 $x_0$ 处必连续。`,
      answer: true,
      solution: `<p class="step">正确。由可导定义，</p>
      <p class="step">$$\\lim_{x\\to x_0}\\left[f(x)-f(x_0)\\right]=\\lim_{x\\to x_0}\\frac{f(x)-f(x_0)}{x-x_0}\\cdot(x-x_0)=f'(x_0)\\cdot0=0,$$</p>
      <p class="step">即 $\\lim\\limits_{x\\to x_0}f(x)=f(x_0)$，故连续。</p>
      <p class="step">逆命题不成立：$|x|$ 在 $0$ 处连续但不可导。</p>`
    },
    {
      id: `2-7`, type: `fill`, tag: `几何意义`, hint: `填数值`,
      stem: `曲线 $y=x^{3}$ 在点 $(1,1)$ 处的切线斜率为 ________`,
      answer: [`3`],
      solution: `<p class="step">切线斜率等于该点导数：$y'=3x^{2}$，故 $k=y'(1)=3$。</p>
      <p class="step">切线方程：$y-1=3(x-1)$，即 $y=3x-2$。</p>`
    },
    {
      id: `2-8`, type: `choice`, tag: `微分`,
      stem: `$\\mathrm{d}(\\arctan x)=$`,
      options: [`$\\dfrac{1}{1+x^{2}}\\,\\mathrm{d}x$`, `$\\dfrac{1}{\\sqrt{1-x^{2}}}\\,\\mathrm{d}x$`, `$-\\dfrac{1}{1+x^{2}}\\,\\mathrm{d}x$`, `$\\arctan x\\,\\mathrm{d}x$`],
      answer: 0,
      solution: `<p class="step">由微分定义 $\\mathrm{d}y=f'(x)\\mathrm{d}x$，而 $(\\arctan x)'=\\dfrac{1}{1+x^{2}}$，故</p>
      <p class="step">$$\\mathrm{d}(\\arctan x)=\\frac{1}{1+x^{2}}\\,\\mathrm{d}x.$$</p>
      <p class="step">注意与 $\\arcsin x$ 的导数 $\\dfrac{1}{\\sqrt{1-x^{2}}}$ 区分。</p>`
    },
    {
      id: `2-9`, type: `fill`, tag: `近似计算`, hint: `填小数`,
      stem: `用微分近似计算：$\\sqrt{1.02}\\approx$ ________`,
      answer: [`1.01`],
      solution: `<p class="step">取 $f(x)=\\sqrt{x}$，$x_0=1$，$\\Delta x=0.02$。$f'(x)=\\dfrac{1}{2\\sqrt{x}}$，$f'(1)=\\dfrac12$。</p>
      <p class="step">$$f(1.02)\\approx f(1)+f'(1)\\Delta x=1+\\frac12\\times0.02=1.01.$$</p>
      <p class="step">误差为 $o(\\Delta x)$，量级约 $10^{-4}$，故保留三位小数是可靠的。</p>`
    },
    {
      id: `2-10`, type: `judge`, tag: `概念辨析`,
      stem: `若 $f$ 在 $x_0$ 处连续，则 $f$ 在 $x_0$ 处必可导。`,
      answer: false,
      solution: `<p class="step">不正确。连续只保证函数值不断裂，不保证曲线有唯一切线。</p>
      <p class="step">反例：$f(x)=|x|$ 在 $0$ 处连续，但左导数为 $-1$、右导数为 $1$，导数不存在。</p>
      <p class="step">正确的蕴含关系是单向的：可导 $\\Rightarrow$ 连续。</p>`
    }
  ]
});
