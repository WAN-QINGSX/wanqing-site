/* 第 5 章 定积分及其应用 */
(window.HG = window.HG || { chapters: [] }).chapters.push({
  num: 5,
  title: `定积分及其应用`,
  brief: `从曲边梯形面积到牛顿-莱布尼茨公式，再到几何与物理应用`,
  intro: `定积分把一个区间上的整体量（面积、路程、功）拆成无限多个微小部分再累加，结果是一个确定的数。本章建立定积分的定义与性质，用微积分基本公式把它转化为原函数求值，再讲换元、分部、广义积分，最后用元素法处理面积、体积、弧长与物理量。`,
  hours: 20,
  advice: `定积分的关键有三处：① 变上限积分求导；② 换元时「换元必换限」；③ 用元素法写面积/体积的式子。建议把几何应用的四类公式（面积、旋转体体积、弧长、平均值）整理成一张卡片，做题时先画图再定限。`,

  sections: [
    { no: `5.1`, title: `定积分的概念与性质`, brief: `引例、黎曼和定义、几何意义、线性与保号性、估值与中值定理。` },
    { no: `5.2`, title: `微积分学基本公式`, brief: `积分上限函数及其导数、牛顿-莱布尼茨公式。` },
    { no: `5.3`, title: `换元法与分部积分法`, brief: `定积分换元要换限，分部积分的定积分形式。` },
    { no: `5.4`, title: `广义积分`, brief: `无穷限广义积分与无界函数广义积分，敛散性判定。` },
    { no: `5.5`, title: `元素法及其应用`, brief: `面积、旋转体体积、弧长，以及变力做功等物理应用。` }
  ],

  structure: {
    title: `定积分及其应用`,
    branches: [
      { title: `概念与性质`, leaves: [`曲边梯形面积`, `黎曼和定义`, `定积分是数`, `线性 · 区间可加 · 保号 · 估值 · 中值`] },
      { title: `基本公式`, leaves: [`积分上限函数`, `变上限求导`, `牛顿-莱布尼茨公式`] },
      { title: `计算`, leaves: [`换元（换限）`, `分部积分`, `奇偶对称性`] },
      { title: `广义积分`, leaves: [`无穷限`, `无界函数`, `敛散性判定`] },
      { title: `应用（元素法）`, leaves: [`平面面积`, `旋转体体积`, `弧长`, `变力做功 · 平均值`] }
    ],
    note: `核心是牛顿-莱布尼茨公式：它把「求极限的和」变成「求原函数的差」，是微积分第一基本定理。`
  },

  keypoints: [
    {
      title: `定积分的概念与几何意义`,
      level: `重点`,
      body: `<p>把 $[a,b]$ 分成 $n$ 份，在每份上任取 $\\xi_i$，作和 $\\sum\\limits_{i=1}^{n}f(\\xi_i)\\Delta x_i$，当最大区间长度趋于零时若极限存在且与分法、取法无关，则称此极限为 $f$ 在 $[a,b]$ 上的定积分 $\\int_a^b f(x)\\,\\mathrm{d}x$。</p>
      <p>几何意义是「带符号的面积」：$x$ 轴上方取正、下方取负。定积分的结果是一个<b>数</b>，与积分变量记号无关：$\\int_a^b f(x)\\mathrm{d}x=\\int_a^b f(t)\\mathrm{d}t$。</p>
      <p>可积的充分条件：$f$ 在 $[a,b]$ 上连续，或只有有限个第一类间断点。</p>`,
      example: `用定义计算 $\\int_0^1 x\\,\\mathrm{d}x$：等分后取右端点，和式为 $\\dfrac{1}{n^{2}}(1+2+\\cdots+n)=\\dfrac{n+1}{2n}\\to\\dfrac12$，故积分值为 $\\dfrac12$。`,
      pitfall: `不要把 $\\int_a^b f(x)\\mathrm{d}x$ 与不定积分混淆：前者是数，后者是函数族。另外 $\\int_a^b$ 与 $\\int_b^a$ 差一个负号。`
    },
    {
      title: `变上限积分求导`,
      level: `难点`,
      body: `<p>设 $\\Phi(x)=\\int_a^x f(t)\\,\\mathrm{d}t$，若 $f$ 连续，则 $\\Phi'(x)=f(x)$。这是微积分基本定理的第一部分，说明「连续函数的变上限积分是其原函数」。</p>
      <p>复合情形要用链式法则：$\\dfrac{\\mathrm{d}}{\\mathrm{d}x}\\int_a^{\\varphi(x)}f(t)\\,\\mathrm{d}t=f(\\varphi(x))\\varphi'(x)$。若上下限都含 $x$，则拆成两段再求导：$\\dfrac{\\mathrm{d}}{\\mathrm{d}x}\\int_{\\psi(x)}^{\\varphi(x)}f=f(\\varphi)\\varphi'-f(\\psi)\\psi'$。</p>
      <p>被积函数含参数 $x$ 时（如 $\\int_0^x tf(x-t)\\mathrm{d}t$），必须先换元把 $x$ 移出被积函数，再求导。</p>`,
      example: `设 $F(x)=\\int_0^{x^{2}}\\sin t\\,\\mathrm{d}t$，求 $F'(x)$。<br>$$F'(x)=\\sin(x^{2})\\cdot 2x=2x\\sin(x^{2}).$$<br>若求 $\\lim\\limits_{x\\to0}\\dfrac{F(x)}{x^{3}}$，用洛必达得 $\\lim\\dfrac{2x\\sin x^{2}}{3x^{2}}=\\dfrac23$。`,
      pitfall: `忘记乘上限的导数是最常见的错误；上下限都含 $x$ 时漏掉下限那一项也会错。被积函数含 $x$ 时直接求导是概念性错误。`
    },
    {
      title: `牛顿-莱布尼茨公式与换元换限`,
      level: `重点`,
      body: `<p>若 $F$ 是 $f$ 在 $[a,b]$ 上的原函数，则 $\\int_a^b f(x)\\,\\mathrm{d}x=F(b)-F(a)$，记作 $\\left.F(x)\\right|_a^b$。</p>
      <p>定积分换元：$\\int_a^b f(x)\\mathrm{d}x=\\int_{\\alpha}^{\\beta}f(\\varphi(t))\\varphi'(t)\\mathrm{d}t$，其中 $\\alpha=\\varphi^{-1}(a)$，$\\beta=\\varphi^{-1}(b)$。<b>换元必换限，且不必回代</b>——这是定积分比不定积分省事的地方。</p>
      <p>对称区间上：奇函数积分为 $0$，偶函数积分为 $2\\int_0^a$。这个性质能省掉大量计算。</p>`,
      example: `求 $\\int_0^1 xe^{x^{2}}\\mathrm{d}x$。<br>令 $u=x^{2}$，$\\mathrm{d}u=2x\\mathrm{d}x$；$x=0$ 时 $u=0$，$x=1$ 时 $u=1$：<br>$$\\int_0^1 xe^{x^{2}}\\mathrm{d}x=\\frac12\\int_0^1 e^{u}\\mathrm{d}u=\\frac12(e-1).$$`,
      pitfall: `换元后仍用原来的上下限（忘记换限）是定积分最常见的错误；若坚持用原变量，则必须回代，两者不能混用。`
    },
    {
      title: `广义积分：先算再判敛散`,
      level: `难点`,
      body: `<p><b>无穷限</b>：$\\int_a^{+\\infty}f(x)\\mathrm{d}x=\\lim\\limits_{b\\to+\\infty}\\int_a^b f(x)\\mathrm{d}x$，极限存在则收敛。<b>无界函数</b>：若 $f$ 在 $b$ 附近无界，则 $\\int_a^b f=\\lim\\limits_{\\varepsilon\\to0^+}\\int_a^{b-\\varepsilon}f$。</p>
      <p>常用结论：$\\int_1^{+\\infty}\\dfrac{\\mathrm{d}x}{x^{p}}$ 当 $p>1$ 收敛、$p\\le1$ 发散；$\\int_0^1\\dfrac{\\mathrm{d}x}{x^{p}}$ 当 $p<1$ 收敛、$p\\ge1$ 发散。它们是比较判别的基准。</p>
      <p>计算时先用 N-L 公式求原函数，再对上限（或奇点）取极限；若极限不存在即发散。</p>`,
      example: `求 $\\int_1^{+\\infty}\\dfrac{\\mathrm{d}x}{x^{2}}$。<br>$$\\int_1^{b}\\frac{\\mathrm{d}x}{x^{2}}=1-\\frac1b\\to1\\quad(b\\to\\infty),$$<br>故收敛且值为 $1$。而 $\\int_1^{+\\infty}\\dfrac{\\mathrm{d}x}{x}=\\ln b\\to\\infty$，发散。`,
      pitfall: `把广义积分当普通定积分直接代上下限，会得到「$\\ln 0$」这类无意义结果。必须先写极限，再判断是否存在。`
    },
    {
      title: `元素法：面积与旋转体体积`,
      level: `重点`,
      body: `<p>元素法的四步：① 选积分变量并定范围；② 在小区间上取「微元」$\\mathrm{d}A$ 或 $\\mathrm{d}V$；③ 写出积分式；④ 计算。</p>
      <p><b>面积</b>：由 $y=f(x)$ 与 $x$ 轴、$x=a,b$ 围成，$A=\\int_a^b|f(x)|\\mathrm{d}x$；两曲线之间 $A=\\int_a^b|f-g|\\mathrm{d}x$，通常先求交点定上下限。</p>
      <p><b>旋转体体积</b>：绕 $x$ 轴 $V=\\pi\\int_a^b f^{2}(x)\\mathrm{d}x$；绕 $y$ 轴（柱壳法）$V=2\\pi\\int_a^b x|f(x)|\\mathrm{d}x$。弧长 $s=\\int_a^b\\sqrt{1+y'^{2}}\\,\\mathrm{d}x$。</p>`,
      example: `求 $y=x^{2}$ 与 $y=x$ 围成的面积。<br>交点 $x=0,1$，在 $(0,1)$ 上 $x>x^{2}$：<br>$$A=\\int_0^1(x-x^{2})\\mathrm{d}x=\\frac12-\\frac13=\\frac16.$$<br>若把该区域绕 $x$ 轴旋转，则 $V=\\pi\\int_0^1(x^{2}-x^{4})\\mathrm{d}x=\\pi\\left(\\dfrac13-\\dfrac15\\right)=\\dfrac{2\\pi}{15}$。`,
      pitfall: `不画图就定限，容易把上下曲线弄反（结果变负）。两曲线围成的区域若有多个交点，要分段积分。`
    }
  ],

  formulas: [
    { name: `定积分的定义`, tex: `\\int_a^b f(x)\\,\\mathrm{d}x=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(\\xi_i)\\Delta x_i`, note: `$\\lambda$ 为最大子区间长度；结果与分法、取法无关。`, tags: [`定义`] },
    { name: `定积分的性质`, tex: `\\begin{aligned}&\\int_a^b(\\alpha f+\\beta g)=\\alpha\\int_a^b f+\\beta\\int_a^b g\\\\ &\\int_a^b f=\\int_a^c f+\\int_c^b f\\\\ &f\\ge0\\Rightarrow\\int_a^b f\\ge0\\end{aligned}`, note: `还有估值定理与积分中值定理 $\\int_a^b f=f(\\xi)(b-a)$。`, tags: [`性质`] },
    { name: `积分上限函数的导数`, tex: `\\Phi(x)=\\int_a^x f(t)\\,\\mathrm{d}t\\ \\Rightarrow\\ \\Phi'(x)=f(x)`, note: `复合情形：$\\dfrac{\\mathrm{d}}{\\mathrm{d}x}\\int_a^{\\varphi(x)}f=f(\\varphi(x))\\varphi'(x)$。`, tags: [`基本公式`] },
    { name: `牛顿-莱布尼茨公式`, tex: `\\int_a^b f(x)\\,\\mathrm{d}x=F(b)-F(a)=\\left.F(x)\\right|_a^b`, note: `要求 $F'=f$ 且 $f$ 在 $[a,b]$ 上可积。`, tags: [`基本公式`] },
    { name: `定积分的换元`, tex: `\\int_a^b f(x)\\,\\mathrm{d}x=\\int_{\\alpha}^{\\beta}f(\\varphi(t))\\varphi'(t)\\,\\mathrm{d}t,\\quad \\alpha=\\varphi^{-1}(a),\\ \\beta=\\varphi^{-1}(b)`, note: `换元必换限，不必回代。`, tags: [`计算`] },
    { name: `定积分的分部积分`, tex: `\\int_a^b u\\,\\mathrm{d}v=\\left.uv\\right|_a^b-\\int_a^b v\\,\\mathrm{d}u`, note: `边界项必须代入上下限。`, tags: [`计算`] },
    { name: `对称区间上的积分`, tex: `\\int_{-a}^{a}f(x)\\mathrm{d}x=\\begin{cases}0,&f\\ \\text{为奇函数}\\\\ 2\\int_0^a f(x)\\mathrm{d}x,&f\\ \\text{为偶函数}\\end{cases}`, note: `先用奇偶性再计算，能省一半工作。`, tags: [`技巧`] },
    { name: `无穷限广义积分`, tex: `\\int_a^{+\\infty}f(x)\\mathrm{d}x=\\lim_{b\\to+\\infty}\\int_a^b f(x)\\mathrm{d}x`, note: `极限存在则收敛；$\\int_1^\\infty x^{-p}$ 在 $p>1$ 时收敛。`, tags: [`广义积分`] },
    { name: `无界函数广义积分`, tex: `\\int_a^b f(x)\\mathrm{d}x=\\lim_{\\varepsilon\\to0^+}\\int_a^{b-\\varepsilon}f(x)\\mathrm{d}x`, note: `奇点在 $a$ 端时改为 $\\lim\\limits_{\\varepsilon\\to0^+}\\int_{a+\\varepsilon}^b$。`, tags: [`广义积分`] },
    { name: `平面图形面积`, tex: `A=\\int_a^b\\left|f(x)-g(x)\\right|\\mathrm{d}x`, note: `先求交点确定上下限与上下曲线。`, tags: [`应用`] },
    { name: `旋转体体积`, tex: `V_x=\\pi\\int_a^b f^{2}(x)\\,\\mathrm{d}x,\\qquad V_y=2\\pi\\int_a^b x\\,|f(x)|\\,\\mathrm{d}x`, note: `$V_y$ 为柱壳法；也可用 $V_y=\\pi\\int y^{2}\\,\\mathrm{d}y$。`, tags: [`应用`] },
    { name: `弧长与平均值`, tex: `s=\\int_a^b\\sqrt{1+y'^{2}}\\,\\mathrm{d}x,\\qquad \\bar f=\\frac{1}{b-a}\\int_a^b f(x)\\,\\mathrm{d}x`, note: `参数方程用 $\\sqrt{x'^{2}+y'^{2}}\\,\\mathrm{d}t$。`, tags: [`应用`] }
  ],

  exercises: [
    {
      id: `5-1`, type: `fill`, tag: `基本公式`, hint: `填分数`,
      stem: `$\\int_0^1 x^{2}\\,\\mathrm{d}x=$ ________`,
      answer: [`1/3`],
      solution: `<p class="step">原函数为 $\\dfrac{x^{3}}{3}$，由牛顿-莱布尼茨公式：</p>
      <p class="step">$$\\int_0^1 x^{2}\\mathrm{d}x=\\left.\\frac{x^{3}}{3}\\right|_0^1=\\frac13-0=\\frac13.$$</p>`
    },
    {
      id: `5-2`, type: `fill`, tag: `基本公式`, hint: `填数值`,
      stem: `$\\int_0^{\\frac{\\pi}{2}}\\sin x\\,\\mathrm{d}x=$ ________`,
      answer: [`1`],
      solution: `<p class="step">$\\sin x$ 的原函数是 $-\\cos x$：</p>
      <p class="step">$$\\int_0^{\\pi/2}\\sin x\\,\\mathrm{d}x=\\left[-\\cos x\\right]_0^{\\pi/2}=0-(-1)=1.$$</p>
      <p class="step">几何上这是正弦曲线在 $[0,\\frac{\\pi}{2}]$ 下方面积，恰为 $1$。</p>`
    },
    {
      id: `5-3`, type: `choice`, tag: `换元`,
      stem: `$\\int_0^1 xe^{x^{2}}\\,\\mathrm{d}x=$`,
      options: [`$\\dfrac{e-1}{2}$`, `$e-1$`, `$\\dfrac{e}{2}$`, `$e$`],
      answer: 0,
      solution: `<p class="step">令 $u=x^{2}$，$\\mathrm{d}u=2x\\mathrm{d}x$，上下限仍为 $0$ 到 $1$：</p>
      <p class="step">$$\\int_0^1 xe^{x^{2}}\\mathrm{d}x=\\frac12\\int_0^1 e^{u}\\mathrm{d}u=\\frac12\\left[e^{u}\\right]_0^1=\\frac{e-1}{2}.$$</p>`
    },
    {
      id: `5-4`, type: `fill`, tag: `广义积分`, hint: `填数值`,
      stem: `$\\int_1^{+\\infty}\\dfrac{\\mathrm{d}x}{x^{2}}=$ ________`,
      answer: [`1`],
      solution: `<p class="step">按定义先积到 $b$ 再取极限：</p>
      <p class="step">$$\\int_1^{b}\\frac{\\mathrm{d}x}{x^{2}}=\\left[-\\frac1x\\right]_1^b=1-\\frac1b\\to1\\quad(b\\to+\\infty).$$</p>
      <p class="step">故广义积分收敛，值为 $1$。</p>`
    },
    {
      id: `5-5`, type: `choice`, tag: `对称性`,
      stem: `$\\int_{-1}^{1}\\dfrac{x^{3}}{1+x^{2}}\\,\\mathrm{d}x=$`,
      options: [`$0$`, `$\\dfrac{\\pi}{2}$`, `$1$`, `$\\ln 2$`],
      answer: 0,
      solution: `<p class="step">被积函数 $f(x)=\\dfrac{x^{3}}{1+x^{2}}$ 满足</p>
      <p class="step">$$f(-x)=\\frac{-x^{3}}{1+x^{2}}=-f(x),$$</p>
      <p class="step">是奇函数，积分区间 $[-1,1]$ 关于原点对称，故积分为 $0$。</p>
      <p class="step">先看奇偶性，可以省去复杂的换元计算。</p>`
    },
    {
      id: `5-6`, type: `choice`, tag: `面积`,
      stem: `曲线 $y=x^{2}$ 与直线 $y=x$ 围成的图形面积为`,
      options: [`$\\dfrac16$`, `$\\dfrac13$`, `$\\dfrac12$`, `$\\dfrac23$`],
      answer: 0,
      solution: `<p class="step">交点：$x^{2}=x$ 得 $x=0,1$。在 $(0,1)$ 上 $x>x^{2}$，故</p>
      <p class="step">$$A=\\int_0^1(x-x^{2})\\mathrm{d}x=\\left[\\frac{x^{2}}{2}-\\frac{x^{3}}{3}\\right]_0^1=\\frac12-\\frac13=\\frac16.$$</p>
      <p class="step">定积分前先判断哪条曲线在上方，否则会得到负数。</p>`
    },
    {
      id: `5-7`, type: `fill`, tag: `旋转体`, hint: `填含 π 的表达式，如 π/2`,
      stem: `曲线 $y=\\sqrt{x}$ 在 $[0,1]$ 上绕 $x$ 轴旋转所得旋转体体积 $V=$ ________`,
      answer: [`π/2`, `pi/2`, `0.5π`],
      solution: `<p class="step">用圆盘法：</p>
      <p class="step">$$V=\\pi\\int_0^1\\left(\\sqrt{x}\\right)^{2}\\mathrm{d}x=\\pi\\int_0^1 x\\,\\mathrm{d}x=\\pi\\cdot\\frac12=\\frac{\\pi}{2}.$$</p>
      <p class="step">这是「底面半径 $1$、高 $1$ 的抛物面体」，体积为同底等高圆柱的一半。</p>`
    },
    {
      id: `5-8`, type: `choice`, tag: `变上限`,
      stem: `$\\dfrac{\\mathrm{d}}{\\mathrm{d}x}\\displaystyle\\int_0^{x^{2}}\\sin t\\,\\mathrm{d}t=$`,
      options: [`$\\sin(x^{2})$`, `$2x\\sin(x^{2})$`, `$2x\\cos(x^{2})$`, `$\\cos(x^{2})$`],
      answer: 1,
      solution: `<p class="step">令 $\\varphi(x)=x^{2}$，由复合的变上限求导公式：</p>
      <p class="step">$$\\frac{\\mathrm{d}}{\\mathrm{d}x}\\int_0^{\\varphi(x)}\\sin t\\,\\mathrm{d}t=\\sin\\varphi(x)\\cdot\\varphi'(x)=\\sin(x^{2})\\cdot 2x.$$</p>
      <p class="step">上限不是 $x$ 而是 $x^{2}$，链式法则的因子 $2x$ 不能漏。</p>`
    },
    {
      id: `5-9`, type: `judge`, tag: `概念辨析`,
      stem: `定积分的值一定是非负数。`,
      answer: false,
      solution: `<p class="step">不正确。定积分是「带符号的面积」，$x$ 轴下方的部分计为负。</p>
      <p class="step">例如 $\\int_0^{\\pi}\\sin x\\,\\mathrm{d}x=2>0$，但 $\\int_{\\pi}^{2\\pi}\\sin x\\,\\mathrm{d}x=-2<0$。</p>
      <p class="step">只有当 $f(x)\\ge0$ 在区间上恒成立时，积分才非负。</p>`
    }
  ]
});
