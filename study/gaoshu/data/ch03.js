/* 第 3 章 微分中值定理与导数的应用 */
(window.HG = window.HG || { chapters: [] }).chapters.push({
  num: 3,
  title: `微分中值定理与导数的应用`,
  brief: `用中值定理把函数值与导数连起来，再用导数研究图形`,
  intro: `导数只描述一点附近的变化，中值定理则把区间上的整体变化与某一点的导数联系起来，是证明题的核心工具。本章依次讨论罗尔、拉格朗日、柯西中值定理与泰勒公式，再用导数判定单调性、极值、凹凸性与拐点，最后给出作图步骤与曲率公式。`,
  hours: 18,
  advice: `这一章的证明题几乎都靠「构造辅助函数」。建议把罗尔定理的三种常见构造（把结论移项、乘积分因子、作差）各练两道；计算题则重点练洛必达与泰勒求极限，并养成先判断类型、再选择工具的习惯。`,

  sections: [
    { no: `3.1`, title: `微分中值定理`, brief: `费马引理、罗尔定理、拉格朗日中值定理、柯西中值定理及其应用。` },
    { no: `3.2`, title: `泰勒公式`, brief: `带佩亚诺余项与拉格朗日余项的泰勒公式，麦克劳林展开。` },
    { no: `3.3`, title: `洛必达法则`, brief: `$\\frac00$ 与 $\\frac{\\infty}{\\infty}$ 型，其他未定式的转化。` },
    { no: `3.4`, title: `单调性与凹凸性`, brief: `用 $f'$ 判定单调区间，用 $f''$ 判定凹凸性与拐点。` },
    { no: `3.5`, title: `极值与最值`, brief: `极值的必要与充分条件，闭区间上求最值。` },
    { no: `3.6`, title: `函数图形的描绘`, brief: `三类渐近线，结合单调性、凹凸性、极值作图。` },
    { no: `3.7`, title: `曲率`, brief: `弧微分、曲率与曲率半径、曲率圆。` }
  ],

  structure: {
    title: `微分中值定理与导数的应用`,
    branches: [
      { title: `中值定理`, leaves: [`费马引理`, `罗尔定理`, `拉格朗日中值定理`, `柯西中值定理`] },
      { title: `泰勒公式`, leaves: [`佩亚诺余项`, `拉格朗日余项`, `麦克劳林展开`] },
      { title: `极限工具`, leaves: [`洛必达法则`, `未定式转化`, `泰勒展开求极限`] },
      { title: `图形研究`, leaves: [`单调性`, `极值与最值`, `凹凸性与拐点`, `渐近线`, `函数作图`] },
      { title: `曲率`, leaves: [`弧微分`, `曲率公式`, `曲率半径与曲率圆`] }
    ],
    note: `逻辑顺序：中值定理给出「存在某点」的理论保证 → 泰勒公式给出定量逼近 → 导数符号决定图形形状 → 曲率度量弯曲程度。`
  },

  keypoints: [
    {
      title: `三大中值定理与辅助函数的构造`,
      level: `难点`,
      body: `<p><b>罗尔定理</b>：$f$ 在 $[a,b]$ 连续、在 $(a,b)$ 可导、$f(a)=f(b)$，则存在 $\\xi\\in(a,b)$ 使 $f'(\\xi)=0$。<b>拉格朗日中值定理</b>去掉了端点等高的条件，结论变为 $f(b)-f(a)=f'(\\xi)(b-a)$。<b>柯西中值定理</b>把两个函数的变化率联系起来。</p>
      <p>证明题的关键是<b>构造辅助函数</b>，使要证的结论变成「某函数导数为零」。三种常见套路：① 把结论移项成 $F'(\\xi)=0$ 的形式；② 乘积分因子（如要证 $f'(\\xi)+f(\\xi)=0$，取 $F=e^{x}f(x)$）；③ 对含两个中值的结论，分别对两个区间用拉格朗日定理。</p>
      <p>拉格朗日定理还有两个常用推论：导数恒为零则函数为常数；导数同号则函数严格单调。许多不等式（如 $|\\sin x-\\sin y|\\le|x-y|$）都由它推出。</p>`,
      example: `证明：当 $x>0$ 时 $\\ln(1+x)<x$。<br>设 $f(t)=\\ln(1+t)$，在 $[0,x]$ 上用拉格朗日中值定理，存在 $\\xi\\in(0,x)$ 使 $\\ln(1+x)-\\ln1=\\dfrac{x}{1+\\xi}$。因 $\\xi>0$，故 $\\dfrac{1}{1+\\xi}<1$，于是 $\\ln(1+x)<x$。`,
      pitfall: `构造出的辅助函数必须满足罗尔定理的三个条件，尤其是「端点值相等」。写完 $F(x)$ 后要立刻验证 $F(a)=F(b)$，很多解答就是漏了这一步。`
    },
    {
      title: `洛必达法则：什么时候能用、什么时候失效`,
      level: `重点`,
      body: `<p>只有 $\\dfrac00$ 与 $\\dfrac{\\infty}{\\infty}$ 两种基本型可以直接用洛必达法则；$0\\cdot\\infty$、$\\infty-\\infty$、$1^{\\infty}$、$0^{0}$、$\\infty^{0}$ 必须先化成基本型（通分、取对数、取倒数）。</p>
      <p>使用前必须确认：分子分母同时趋于 $0$ 或同时趋于 $\\infty$，且求导后的极限存在（或为 $\\infty$）。如果求导后极限不存在但原极限存在（如 $\\dfrac{x+\\sin x}{x}$ 在 $x\\to\\infty$），洛必达法则失效，要改用其他方法。</p>
      <p>连续多次使用时要每次都检查型，不能一路求导到底；出现循环（如 $\\frac{e^x\\sin x}{e^x}$ 类）时说明应换方法。</p>`,
      example: `求 $\\lim\\limits_{x\\to0}\\dfrac{e^{x}-1-x}{x^{2}}$。<br>属 $\\dfrac00$ 型，用两次洛必达：<br>$$\\lim\\frac{e^{x}-1}{2x}=\\lim\\frac{e^{x}}{2}=\\frac12.$$<br>若用泰勒：$e^{x}=1+x+\\dfrac{x^{2}}{2}+o(x^{2})$，同样得 $\\dfrac12$。`,
      pitfall: `不是 $\\frac00$ 或 $\\frac{\\infty}{\\infty}$ 就套洛必达，是最常见的错误。例如 $\\lim\\limits_{x\\to0}\\dfrac{\\sin x}{x+1}$ 直接代入即可，求导反而出错。`
    },
    {
      title: `泰勒公式：把函数换成多项式`,
      level: `难点`,
      body: `<p>$f(x)=\\sum\\limits_{k=0}^{n}\\dfrac{f^{(k)}(x_0)}{k!}(x-x_0)^{k}+R_n(x)$。余项有两种：佩亚诺余项 $o((x-x_0)^{n})$ 适合求极限，拉格朗日余项 $\\dfrac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1}$ 适合估计误差。</p>
      <p>在 $x_0=0$ 处展开即麦克劳林公式。务必熟记 $e^{x}$、$\\sin x$、$\\cos x$、$\\ln(1+x)$、$(1+x)^{\\alpha}$ 的展开式，它们是求极限与判断阶数的利器。</p>
      <p>用泰勒求极限时，展开到「分子分母最低次非零项」所在阶即可，不必多展。</p>`,
      example: `求 $\\lim\\limits_{x\\to0}\\dfrac{x-\\sin x}{x^{3}}$。<br>$\\sin x=x-\\dfrac{x^{3}}{6}+o(x^{3})$，故分子 $=\\dfrac{x^{3}}{6}+o(x^{3})$，极限为 $\\dfrac16$。<br>若用洛必达则需三次求导，泰勒更省力。`,
      pitfall: `展开阶数不够会得到 $0/0$ 的错误结论。例如求 $\\dfrac{\\tan x-\\sin x}{x^{3}}$ 时只展开到 $x$ 项，分子变成 $0$，必须展开到 $x^{3}$。`
    },
    {
      title: `单调性、极值与凹凸性`,
      level: `重点`,
      body: `<p><b>单调性</b>：在区间 $I$ 上 $f'(x)>0$ 则严格递增，$f'(x)<0$ 则严格递减。求单调区间的方法：求 $f'$ 的零点与不存在的点，用它们把定义域分段，逐段判断符号。</p>
      <p><b>极值</b>：必要条件 $f'(x_0)=0$（或不可导）；第一充分条件看 $f'$ 在 $x_0$ 两侧是否变号；第二充分条件看 $f''(x_0)$ 的符号（$f''>0$ 极小，$f''<0$ 极大，$f''=0$ 时失效）。</p>
      <p><b>凹凸性</b>：$f''>0$ 为凹（开口向上），$f''<0$ 为凸；$f''$ 变号的点（且在曲线上）是拐点。注意拐点是曲线上的点 $(x_0,f(x_0))$，不是 $x_0$。</p>`,
      example: `求 $f(x)=x^{3}-3x$ 的单调区间与极值。<br>$f'(x)=3x^{2}-3=3(x-1)(x+1)$，零点 $x=\\pm1$。<br>$x<-1$ 时 $f'>0$，$-1<x<1$ 时 $f'<0$，$x>1$ 时 $f'>0$。<br>故极大值 $f(-1)=2$，极小值 $f(1)=-2$。`,
      pitfall: `把「$f'(x_0)=0$」当成极值的充分条件。反例：$f(x)=x^{3}$ 在 $0$ 处导数为零，但两侧同号，不是极值点。`
    },
    {
      title: `渐近线与曲率`,
      level: `重点`,
      body: `<p><b>渐近线</b>三类：① 垂直渐近线 $x=x_0$，当 $x\\to x_0$ 时 $f\\to\\infty$；② 水平渐近线 $y=b$，当 $x\\to\\infty$ 时 $f\\to b$；③ 斜渐近线 $y=kx+b$，其中 $k=\\lim\\limits_{x\\to\\infty}\\dfrac{f(x)}{x}$，$b=\\lim\\limits_{x\\to\\infty}[f(x)-kx]$。</p>
      <p><b>曲率</b>刻画曲线弯曲程度：$K=\\dfrac{|y''|}{(1+y'^{2})^{3/2}}$，曲率半径 $R=\\dfrac1K$。直线曲率为 $0$，圆的曲率处处等于半径的倒数。</p>
      <p>参数方程情形：$K=\\dfrac{|x'y''-y'x''|}{(x'^{2}+y'^{2})^{3/2}}$，可用它验证公式。</p>`,
      example: `求 $y=x^{2}$ 在 $x=0$ 处的曲率。<br>$y'=2x$，$y''=2$，在 $x=0$ 处 $y'=0$，故 $K=\\dfrac{2}{(1+0)^{3/2}}=2$，曲率半径 $R=\\dfrac12$。`,
      pitfall: `求斜渐近线时先算 $k$ 再算 $b$，顺序不能反；$x\\to+\\infty$ 与 $x\\to-\\infty$ 可能要分别讨论，两侧的渐近线可以不同。`
    }
  ],

  formulas: [
    { name: `罗尔定理`, tex: `\\begin{gathered}f\\in C[a,b],\\ f\\ \\text{在}\\ (a,b)\\ \\text{可导},\\ f(a)=f(b)\\\\ \\Rightarrow\\ \\exists\\xi\\in(a,b):\\ f'(\\xi)=0\\end{gathered}`, note: `三个条件缺一不可；常用于证明导函数有零点。`, tags: [`中值定理`] },
    { name: `拉格朗日中值定理`, tex: `f(b)-f(a)=f'(\\xi)(b-a),\\quad \\xi\\in(a,b)`, note: `也叫微分中值定理；可写为 $\\dfrac{f(b)-f(a)}{b-a}=f'(\\xi)$。`, tags: [`中值定理`] },
    { name: `柯西中值定理`, tex: `\\frac{f(b)-f(a)}{g(b)-g(a)}=\\frac{f'(\\xi)}{g'(\\xi)},\\quad \\xi\\in(a,b)`, note: `要求 $g'(x)\\ne0$；用于证明两个函数变化率的比。`, tags: [`中值定理`] },
    { name: `泰勒公式（拉格朗日余项）`, tex: `f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^{k}+\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1}`, note: `$\\xi$ 介于 $x_0$ 与 $x$ 之间；$x_0=0$ 时为麦克劳林公式。`, tags: [`泰勒`] },
    { name: `常用麦克劳林展开`, tex: `\\begin{aligned}e^{x}&=1+x+\\frac{x^{2}}{2!}+\\cdots+\\frac{x^{n}}{n!}+o(x^{n})\\\\ \\sin x&=x-\\frac{x^{3}}{3!}+\\frac{x^{5}}{5!}-\\cdots+(-1)^{n}\\frac{x^{2n+1}}{(2n+1)!}+o(x^{2n+1})\\\\ \\cos x&=1-\\frac{x^{2}}{2!}+\\frac{x^{4}}{4!}-\\cdots+o(x^{2n})\\\\ \\ln(1+x)&=x-\\frac{x^{2}}{2}+\\frac{x^{3}}{3}-\\cdots+o(x^{n})\\\\ (1+x)^{\\alpha}&=1+\\alpha x+\\frac{\\alpha(\\alpha-1)}{2!}x^{2}+o(x^{2})\\end{aligned}`, note: `求极限时展开到最低非零阶即可。`, tags: [`泰勒`, `公式表`] },
    { name: `洛必达法则（$\\frac00$ 型）`, tex: `\\lim_{x\\to x_0}\\frac{f(x)}{g(x)}=\\lim_{x\\to x_0}\\frac{f'(x)}{g'(x)}`, note: `需 $f,g\\to0$、在去心邻域可导、$g'\\ne0$，且右端极限存在。`, tags: [`洛必达`] },
    { name: `单调性判定`, tex: `f'(x)>0\\ (x\\in I)\\Rightarrow f\\ \\text{在}\\ I\\ \\text{严格递增}`, note: `$f'<0$ 则严格递减；先求驻点与不可导点分区间讨论。`, tags: [`单调性`] },
    { name: `极值的第一充分条件`, tex: `f'(x)\\ \\text{在}\\ x_0\\ \\text{两侧变号}\\Rightarrow x_0\\ \\text{为极值点}`, note: `左正右负为极大，左负右正为极小。`, tags: [`极值`] },
    { name: `极值的第二充分条件`, tex: `f'(x_0)=0,\\ f''(x_0)>0\\Rightarrow\\text{极小};\quad f''(x_0)<0\\Rightarrow\\text{极大}`, note: `$f''(x_0)=0$ 时失效，需回到第一条件。`, tags: [`极值`] },
    { name: `凹凸性与拐点`, tex: `f''(x)>0\\Rightarrow\\text{凹（开口向上）};\quad f''(x)<0\\Rightarrow\\text{凸}`, note: `$f''$ 变号且 $f$ 连续的点是拐点。`, tags: [`凹凸性`] },
    { name: `三类渐近线`, tex: `\\begin{aligned}\\text{垂直：}&\\lim_{x\\to x_0}f(x)=\\infty\\\\ \\text{水平：}&\\lim_{x\\to\\infty}f(x)=b\\\\ \\text{斜：}&k=\\lim_{x\\to\\infty}\\frac{f(x)}{x},\\ b=\\lim_{x\\to\\infty}(f(x)-kx)\\end{aligned}`, note: `斜渐近线 $y=kx+b$，$k\\ne0$ 时才有意义。`, tags: [`渐近线`] },
    { name: `曲率公式`, tex: `K=\\frac{|y''|}{\\left(1+y'^{2}\\right)^{3/2}},\\qquad R=\\frac1K`, note: `参数方程：$K=\\dfrac{|x'y''-y'x''|}{(x'^{2}+y'^{2})^{3/2}}$。`, tags: [`曲率`] },
    { name: `弧微分`, tex: `\\mathrm{d}s=\\sqrt{1+y'^{2}}\\,\\mathrm{d}x=\\sqrt{x'^{2}(t)+y'^{2}(t)}\\,\\mathrm{d}t`, note: `弧长 $s=\\int_a^b\\sqrt{1+y'^{2}}\\,\\mathrm{d}x$。`, tags: [`曲率`, `弧长`] }
  ],

  exercises: [
    {
      id: `3-1`, type: `choice`, tag: `洛必达`,
      stem: `$\\lim\\limits_{x\\to0}\\dfrac{e^{x}-1-x}{x^{2}}=$`,
      options: [`$0$`, `$\\dfrac12$`, `$1$`, `$2$`],
      answer: 1,
      solution: `<p class="step">属 $\\dfrac00$ 型，连续用两次洛必达：</p>
      <p class="step">$$\\lim_{x\\to0}\\frac{e^{x}-1-x}{x^{2}}=\\lim_{x\\to0}\\frac{e^{x}-1}{2x}=\\lim_{x\\to0}\\frac{e^{x}}{2}=\\frac12.$$</p>
      <p class="step">泰勒法：$e^{x}=1+x+\\dfrac{x^{2}}{2}+o(x^{2})$，分子 $\\sim\\dfrac{x^{2}}{2}$，同样得 $\\dfrac12$。</p>`
    },
    {
      id: `3-2`, type: `fill`, tag: `泰勒`, hint: `填分数`,
      stem: `$\\lim\\limits_{x\\to0}\\dfrac{x-\\sin x}{x^{3}}=$ ________`,
      answer: [`1/6`],
      solution: `<p class="step">用麦克劳林展开：$\\sin x=x-\\dfrac{x^{3}}{6}+o(x^{3})$。</p>
      <p class="step">$$x-\\sin x=\\frac{x^{3}}{6}+o(x^{3}),$$</p>
      <p class="step">故原式 $=\\lim\\limits_{x\\to0}\\dfrac{x^{3}/6+o(x^{3})}{x^{3}}=\\dfrac16$。</p>
      <p class="step">若用洛必达需三次求导，泰勒显然更快。</p>`
    },
    {
      id: `3-3`, type: `choice`, tag: `极值`,
      stem: `$f(x)=x^{3}-3x$ 的极大值为`,
      options: [`$0$`, `$2$`, `$-2$`, `$1$`],
      answer: 1,
      solution: `<p class="step">$f'(x)=3x^{2}-3=3(x-1)(x+1)$，驻点 $x=\\pm1$。</p>
      <p class="step">$x<-1$ 时 $f'>0$，$-1<x<1$ 时 $f'<0$，故 $x=-1$ 为极大值点。</p>
      <p class="step">$$f(-1)=(-1)^{3}-3(-1)=-1+3=2.$$</p>
      <p class="step">同理 $f(1)=-2$ 为极小值。</p>`
    },
    {
      id: `3-4`, type: `fill`, tag: `拐点`, hint: `填数值`,
      stem: `曲线 $y=x^{3}-3x^{2}$ 的拐点横坐标为 $x=$ ________`,
      answer: [`1`],
      solution: `<p class="step">$y'=3x^{2}-6x$，$y''=6x-6=6(x-1)$。</p>
      <p class="step">$y''=0$ 得 $x=1$，且在 $x=1$ 两侧 $y''$ 变号（左负右正），故 $x=1$ 是拐点横坐标。</p>
      <p class="step">拐点坐标为 $(1,-2)$。注意拐点是曲线上的点，答 $x=1$ 只是横坐标。</p>`
    },
    {
      id: `3-5`, type: `choice`, tag: `曲率`,
      stem: `曲线 $y=x^{2}$ 在 $x=0$ 处的曲率为`,
      options: [`$0$`, `$1$`, `$2$`, `$\\dfrac12$`],
      answer: 2,
      solution: `<p class="step">$y'=2x$，$y''=2$。在 $x=0$ 处 $y'=0$。</p>
      <p class="step">$$K=\\frac{|y''|}{(1+y'^{2})^{3/2}}=\\frac{2}{1}=2.$$</p>
      <p class="step">曲率半径 $R=\\dfrac1K=\\dfrac12$，即在顶点处的最贴近圆半径为 $0.5$。</p>`
    },
    {
      id: `3-6`, type: `fill`, tag: `渐近线`, hint: `填形如 y=x 的方程`,
      stem: `曲线 $y=\\dfrac{x^{2}+1}{x}$ 的斜渐近线为 ________`,
      answer: [`y=x`, `y=x `],
      solution: `<p class="step">先算斜率：</p>
      <p class="step">$$k=\\lim_{x\\to\\infty}\\frac{f(x)}{x}=\\lim_{x\\to\\infty}\\frac{x^{2}+1}{x^{2}}=1.$$</p>
      <p class="step">再算截距：</p>
      <p class="step">$$b=\\lim_{x\\to\\infty}\\left(f(x)-x\\right)=\\lim_{x\\to\\infty}\\left(x+\\frac1x-x\\right)=0.$$</p>
      <p class="step">故斜渐近线为 $y=x$。另外 $x=0$ 是垂直渐近线。</p>`
    },
    {
      id: `3-7`, type: `judge`, tag: `概念辨析`,
      stem: `若 $f'(x_0)=0$，则 $x_0$ 一定是 $f$ 的极值点。`,
      answer: false,
      solution: `<p class="step">不正确。$f'(x_0)=0$ 只是极值的必要条件。</p>
      <p class="step">反例：$f(x)=x^{3}$，$f'(x)=3x^{2}$，$f'(0)=0$；但 $x<0$ 与 $x>0$ 时导数都为正，函数单调递增，$x=0$ 不是极值点。</p>
      <p class="step">判断极值要看导数在两侧是否变号（或二阶导数的符号）。</p>`
    },
    {
      id: `3-8`, type: `choice`, tag: `单调性`,
      stem: `函数 $y=x-\\ln x$ 的单调递减区间是`,
      options: [`$(0,1)$`, `$(1,+\\infty)$`, `$(-\\infty,1)$`, `$(0,+\\infty)$`],
      answer: 0,
      solution: `<p class="step">定义域 $x>0$。$y'=1-\\dfrac1x=\\dfrac{x-1}{x}$。</p>
      <p class="step">当 $0<x<1$ 时 $x-1<0$，$y'<0$，函数递减；当 $x>1$ 时 $y'>0$，函数递增。</p>
      <p class="step">故递减区间为 $(0,1)$，$x=1$ 处取极小值 $y=1$。</p>`
    },
    {
      id: `3-9`, type: `fill`, tag: `洛必达`, hint: `填数值`,
      stem: `$\\lim\\limits_{x\\to0}\\dfrac{e^{2x}-1-2x}{x^{2}}=$ ________`,
      answer: [`2`],
      solution: `<p class="step">属 $\\dfrac00$ 型，两次洛必达：</p>
      <p class="step">$$\\lim_{x\\to0}\\frac{e^{2x}-1-2x}{x^{2}}=\\lim_{x\\to0}\\frac{2e^{2x}-2}{2x}=\\lim_{x\\to0}\\frac{4e^{2x}}{2}=2.$$</p>
      <p class="step">等价地，由 $e^{2x}=1+2x+2x^{2}+o(x^{2})$ 立得结果。</p>`
    }
  ]
});
