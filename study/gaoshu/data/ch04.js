/* 第 4 章 不定积分 */
(window.HG = window.HG || { chapters: [] }).chapters.push({
  num: 4,
  title: `不定积分`,
  brief: `求导的逆运算：原函数、换元、分部与特殊类型积分`,
  intro: `不定积分是求导的逆运算：已知导数，反求原来的函数。本章先建立原函数与不定积分的概念和基本积分表，再讲第一类换元（凑微分）、第二类换元（三角代换、根式代换）与分部积分三大方法，最后处理有理函数、三角有理式与简单无理式。积分没有万能公式，方法的选择靠题型识别与练习积累。`,
  hours: 18,
  advice: `先背熟基本积分表（约 14 条），这是所有积分的地基。然后按题型建立「条件反射」：看到复合结构想凑微分，看到根式想代换，看到乘积想分部，看到有理分式想拆项。每类练 5—8 题，比盲目刷题有效得多。`,

  sections: [
    { no: `4.1`, title: `不定积分的概念与性质`, brief: `原函数、不定积分、基本积分表、线性性质。` },
    { no: `4.2`, title: `换元积分法`, brief: `第一类换元（凑微分）、第二类换元（三角代换与根式代换）。` },
    { no: `4.3`, title: `分部积分法`, brief: `$\\int u\\,\\mathrm{d}v=uv-\\int v\\,\\mathrm{d}u$，$u$ 的选取原则与循环积分。` },
    { no: `4.4`, title: `几种特殊类型函数的积分`, brief: `有理函数的部分分式分解、三角有理式、简单无理式。` },
    { no: `4.5`, title: `积分表的使用`, brief: `查表方法与线性化技巧。` }
  ],

  structure: {
    title: `不定积分`,
    branches: [
      { title: `概念与性质`, leaves: [`原函数`, `不定积分 $\\int f\\,\\mathrm{d}x=F+C$`, `基本积分表`, `线性性质`] },
      { title: `换元积分法`, leaves: [`第一类：凑微分`, `第二类：$x=\\psi(t)$`, `三角代换`, `根式代换`] },
      { title: `分部积分法`, leaves: [`$u$ 的选取（反对幂指三）`, `循环积分`, `递推公式`] },
      { title: `特殊类型`, leaves: [`有理函数部分分式`, `三角有理式`, `简单无理式`] },
      { title: `积分表`, leaves: [`按类型查表`, `先变形再查表`] }
    ],
    note: `一条主线：所有积分方法都在把「不会积的」化成「积分表里的」。凑微分靠观察，代换靠换元，分部靠降次。`
  },

  keypoints: [
    {
      title: `原函数与不定积分的关系`,
      level: `重点`,
      body: `<p>若 $F'(x)=f(x)$，则 $F$ 是 $f$ 的一个原函数。连续函数一定有原函数；原函数不唯一，任意两个原函数之差为常数，故全部原函数构成族 $F(x)+C$，记作 $\\int f(x)\\,\\mathrm{d}x=F(x)+C$。</p>
      <p>求导与积分互为逆运算：$\\dfrac{\\mathrm{d}}{\\mathrm{d}x}\\int f(x)\\,\\mathrm{d}x=f(x)$，而 $\\int F'(x)\\,\\mathrm{d}x=F(x)+C$。后者提醒我们：<b>积分结果必须带 $+C$</b>。</p>
      <p>不定积分有线性性质：$\\int[\\alpha f+\\beta g]\\,\\mathrm{d}x=\\alpha\\int f\\,\\mathrm{d}x+\\beta\\int g\\,\\mathrm{d}x$，但<b>没有</b>乘积与商的积分公式。</p>`,
      example: `验证 $\\int x\\,\\mathrm{d}x=\\dfrac{x^{2}}{2}+C$：因为 $\\left(\\dfrac{x^{2}}{2}+C\\right)'=x$。<br>再如 $\\int\\cos x\\,\\mathrm{d}x=\\sin x+C$，而 $\\int\\sin x\\,\\mathrm{d}x=-\\cos x+C$（符号是最容易错的地方）。`,
      pitfall: `漏写 $+C$ 是最常见的失分点；另外 $\\int\\dfrac{1}{x}\\,\\mathrm{d}x=\\ln|x|+C$ 中的绝对值不能省，因为 $x<0$ 时 $(\\ln x)'$ 无意义。`
    },
    {
      title: `第一类换元：凑微分`,
      level: `重点`,
      body: `<p>若 $\\int f(u)\\,\\mathrm{d}u=F(u)+C$，则 $\\int f(\\varphi(x))\\varphi'(x)\\,\\mathrm{d}x=F(\\varphi(x))+C$。本质是把 $\\varphi'(x)\\,\\mathrm{d}x$ 凑成 $\\mathrm{d}\\varphi(x)$，所以叫凑微分。</p>
      <p>常用凑法：$x\\,\\mathrm{d}x=\\dfrac12\\mathrm{d}(x^{2})$，$\\dfrac{\\mathrm{d}x}{x}=\\mathrm{d}\\ln|x|$，$e^{x}\\,\\mathrm{d}x=\\mathrm{d}e^{x}$，$\\dfrac{\\mathrm{d}x}{\\sqrt{x}}=2\\,\\mathrm{d}\\sqrt{x}$，$\\sec^{2}x\\,\\mathrm{d}x=\\mathrm{d}\\tan x$，$\\dfrac{\\mathrm{d}x}{1+x^{2}}=\\mathrm{d}\\arctan x$。</p>
      <p>做题时先观察被积函数里有没有「某个函数的导数因子」，有就凑。</p>`,
      example: `求 $\\int x e^{x^{2}}\\,\\mathrm{d}x$。<br>$x\\,\\mathrm{d}x=\\dfrac12\\mathrm{d}(x^{2})$，故<br>$$\\int x e^{x^{2}}\\mathrm{d}x=\\frac12\\int e^{x^{2}}\\mathrm{d}(x^{2})=\\frac12 e^{x^{2}}+C.$$`,
      pitfall: `凑微分时系数要配平。如 $\\int e^{2x}\\,\\mathrm{d}x=\\dfrac12e^{2x}+C$，漏掉 $\\dfrac12$ 就错了；验证方法是把结果求导看是否还原。`
    },
    {
      title: `第二类换元与三角代换`,
      level: `难点`,
      body: `<p>令 $x=\\psi(t)$（$\\psi$ 单调可导、$\\psi'\\ne0$），则 $\\int f(x)\\,\\mathrm{d}x=\\int f(\\psi(t))\\psi'(t)\\,\\mathrm{d}t$，积完以后<b>必须回代</b> $t=\\psi^{-1}(x)$。</p>
      <p>含根式时按形状选代换：$\\sqrt{a^{2}-x^{2}}$ 令 $x=a\\sin t$；$\\sqrt{a^{2}+x^{2}}$ 令 $x=a\\tan t$；$\\sqrt{x^{2}-a^{2}}$ 令 $x=a\\sec t$。含 $\\sqrt[n]{ax+b}$ 时令 $t=\\sqrt[n]{ax+b}$，可直接去掉根号。</p>
      <p>回代时画一个直角三角形，用边角关系把 $\\sin t,\\cos t,\\tan t$ 换回 $x$，比硬套反三角更快。</p>`,
      example: `求 $\\int\\dfrac{\\mathrm{d}x}{1+\\sqrt{x}}$。<br>令 $t=\\sqrt{x}$，$x=t^{2}$，$\\mathrm{d}x=2t\\,\\mathrm{d}t$：<br>$$\\int\\frac{2t}{1+t}\\mathrm{d}t=2\\int\\left(1-\\frac{1}{1+t}\\right)\\mathrm{d}t=2\\left(t-\\ln(1+t)\\right)+C.$$<br>回代得 $2\\sqrt{x}-2\\ln(1+\\sqrt{x})+C$。`,
      pitfall: `三角代换最后忘记回代，或回代时把 $\\arcsin\\frac{x}{a}$ 写成 $\\arcsin x$。另外 $\\mathrm{d}x=a\\cos t\\,\\mathrm{d}t$ 的系数常被漏掉。`
    },
    {
      title: `分部积分：$u$ 与 $\\mathrm{d}v$ 怎么选`,
      level: `重点`,
      body: `<p>$\\int u\\,\\mathrm{d}v=uv-\\int v\\,\\mathrm{d}u$。它的作用是把「难积的 $u$」换成「好积的 $\\mathrm{d}u$」，所以要让 $u$ 求导后变简单、$\\mathrm{d}v$ 容易积出来。</p>
      <p>选取顺序可记作<b>「反对幂指三」</b>：反三角、对数、幂函数、指数、三角，排在前面的优先取作 $u$。例如 $\\int x\\cos x\\,\\mathrm{d}x$ 取 $u=x$；$\\int x\\ln x\\,\\mathrm{d}x$ 取 $u=\\ln x$。</p>
      <p>遇到 $\\int e^{x}\\sin x\\,\\mathrm{d}x$ 这类「循环型」，两次分部后原积分重新出现，移项解出即可。</p>`,
      example: `求 $\\int x e^{x}\\,\\mathrm{d}x$。<br>取 $u=x$，$\\mathrm{d}v=e^{x}\\mathrm{d}x$，则 $\\mathrm{d}u=\\mathrm{d}x$，$v=e^{x}$：<br>$$\\int xe^{x}\\mathrm{d}x=xe^{x}-\\int e^{x}\\mathrm{d}x=e^{x}(x-1)+C.$$`,
      pitfall: `$u$ 选错会导致越积越复杂（如 $\\int x\\ln x\\,\\mathrm{d}x$ 中把 $u$ 取成 $x$）。若发现积分比原来更难，立刻换一个 $u$ 重来。`
    },
    {
      title: `有理函数的部分分式分解`,
      level: `难点`,
      body: `<p>真分式 $\\dfrac{P(x)}{Q(x)}$（分子次数低于分母）总可以拆成三类简单分式之和：$\\dfrac{A}{x-a}$、$\\dfrac{A}{(x-a)^{k}}$、$\\dfrac{Bx+C}{x^{2}+px+q}$。先对分母因式分解，再待定系数。</p>
      <p>分解后逐项积分：$\\int\\dfrac{\\mathrm{d}x}{x-a}=\\ln|x-a|+C$；$\\int\\dfrac{\\mathrm{d}x}{(x-a)^{k}}=\\dfrac{(x-a)^{1-k}}{1-k}+C$；二次不可约因式则配方后用 $\\arctan$ 或对数。</p>
      <p>若是假分式（分子次数不低于分母），先做多项式除法，分出多项式部分再处理余式。</p>`,
      example: `求 $\\int\\dfrac{x+3}{x^{2}-5x+6}\\,\\mathrm{d}x$。<br>分母 $=(x-2)(x-3)$，设 $\\dfrac{x+3}{(x-2)(x-3)}=\\dfrac{A}{x-2}+\\dfrac{B}{x-3}$，解得 $A=-5$，$B=6$。<br>故原式 $=-5\\ln|x-2|+6\\ln|x-3|+C$。`,
      pitfall: `分解前先确认是真分式；待定系数时只比较分子会漏项，应通分后比较同次幂系数，或代入特殊值求系数。`
    }
  ],

  formulas: [
    { name: `不定积分的定义`, tex: `\\int f(x)\\,\\mathrm{d}x=F(x)+C\\iff F'(x)=f(x)`, note: `$C$ 为任意常数，不可省略；$f$ 连续则原函数必存在。`, tags: [`定义`] },
    { name: `线性性质`, tex: `\\int\\left[\\alpha f(x)+\\beta g(x)\\right]\\mathrm{d}x=\\alpha\\int f\\,\\mathrm{d}x+\\beta\\int g\\,\\mathrm{d}x`, note: `没有乘积与商的积分公式，只能靠换元或分部。`, tags: [`性质`] },
    { name: `基本积分表（一）`, tex: `\\begin{aligned}\\int x^{\\alpha}\\mathrm{d}x&=\\frac{x^{\\alpha+1}}{\\alpha+1}+C\\ (\\alpha\\ne-1)\\\\ \\int\\frac{\\mathrm{d}x}{x}&=\\ln|x|+C\\\\ \\int e^{x}\\mathrm{d}x&=e^{x}+C,\\quad \\int a^{x}\\mathrm{d}x=\\frac{a^{x}}{\\ln a}+C\\\\ \\int\\frac{\\mathrm{d}x}{1+x^{2}}&=\\arctan x+C\\end{aligned}`, note: `幂函数、指数、对数型、反三角型。`, tags: [`公式表`] },
    { name: `基本积分表（二）`, tex: `\\begin{aligned}\\int\\sin x\\,\\mathrm{d}x&=-\\cos x+C,\\quad \\int\\cos x\\,\\mathrm{d}x=\\sin x+C\\\\ \\int\\sec^{2}x\\,\\mathrm{d}x&=\\tan x+C,\\quad \\int\\csc^{2}x\\,\\mathrm{d}x=-\\cot x+C\\\\ \\int\\frac{\\mathrm{d}x}{\\sqrt{1-x^{2}}}&=\\arcsin x+C\\\\ \\int\\frac{\\mathrm{d}x}{a^{2}+x^{2}}&=\\frac1a\\arctan\\frac xa+C\\end{aligned}`, note: `三角函数的符号要特别小心。`, tags: [`公式表`] },
    { name: `第一类换元（凑微分）`, tex: `\\int f(\\varphi(x))\\varphi'(x)\\,\\mathrm{d}x=F(\\varphi(x))+C`, note: `把 $\\varphi'(x)\\mathrm{d}x$ 凑成 $\\mathrm{d}\\varphi(x)$。`, tags: [`换元`] },
    { name: `常用凑微分`, tex: `\\begin{aligned}x\\,\\mathrm{d}x&=\\tfrac12\\mathrm{d}(x^{2}),\\quad \\frac{\\mathrm{d}x}{x}=\\mathrm{d}\\ln|x|\\\\ e^{x}\\mathrm{d}x&=\\mathrm{d}e^{x},\\quad \\frac{\\mathrm{d}x}{\\sqrt{x}}=2\\,\\mathrm{d}\\sqrt{x}\\\\ \\sec^{2}x\\,\\mathrm{d}x&=\\mathrm{d}\\tan x\\end{aligned}`, note: `看到导数因子就配平系数。`, tags: [`换元`, `技巧`] },
    { name: `第二类换元`, tex: `\\int f(x)\\,\\mathrm{d}x=\\int f(\\psi(t))\\psi'(t)\\,\\mathrm{d}t,\\quad t=\\psi^{-1}(x)`, note: `须回代；$\\psi$ 单调可导且 $\\psi'\\ne0$。`, tags: [`换元`] },
    { name: `三角代换`, tex: `\\begin{aligned}\\sqrt{a^{2}-x^{2}}&:\\ x=a\\sin t\\\\ \\sqrt{a^{2}+x^{2}}&:\\ x=a\\tan t\\\\ \\sqrt{x^{2}-a^{2}}&:\\ x=a\\sec t\\end{aligned}`, note: `回代时画直角三角形最快。`, tags: [`换元`, `三角`] },
    { name: `分部积分公式`, tex: `\\int u\\,\\mathrm{d}v=uv-\\int v\\,\\mathrm{d}u`, note: `$u$ 按「反对幂指三」顺序选取；循环型移项求解。`, tags: [`分部`] },
    { name: `有理函数积分`, tex: `\\int\\frac{P(x)}{Q(x)}\\mathrm{d}x=\\sum\\int\\frac{A_i}{(x-a_i)^{k}}\\mathrm{d}x+\\sum\\int\\frac{Bx+C}{x^{2}+px+q}\\mathrm{d}x`, note: `先因式分解、再部分分式、逐项积分。`, tags: [`有理函数`] },
    { name: `三角有理式万能代换`, tex: `t=\\tan\\frac x2:\\quad \\sin x=\\frac{2t}{1+t^{2}},\\ \\cos x=\\frac{1-t^{2}}{1+t^{2}},\\ \\mathrm{d}x=\\frac{2\\,\\mathrm{d}t}{1+t^{2}}`, note: `万能但计算量大，优先考虑其他变形。`, tags: [`三角`, `代换`] }
  ],

  exercises: [
    {
      id: `4-1`, type: `choice`, tag: `分部积分`,
      stem: `$\\int xe^{x}\\,\\mathrm{d}x=$`,
      options: [`$e^{x}(x-1)+C$`, `$e^{x}(x+1)+C$`, `$xe^{x}+C$`, `$\\dfrac{x^{2}}{2}e^{x}+C$`],
      answer: 0,
      solution: `<p class="step">取 $u=x$，$\\mathrm{d}v=e^{x}\\mathrm{d}x$，则 $\\mathrm{d}u=\\mathrm{d}x$，$v=e^{x}$。</p>
      <p class="step">$$\\int xe^{x}\\mathrm{d}x=xe^{x}-\\int e^{x}\\mathrm{d}x=xe^{x}-e^{x}+C=e^{x}(x-1)+C.$$</p>
      <p class="step">验证：$\\left[e^{x}(x-1)\\right]'=e^{x}(x-1)+e^{x}=xe^{x}$，正确。</p>`
    },
    {
      id: `4-2`, type: `choice`, tag: `三角积分`,
      stem: `$\\int\\sin^{2}x\\,\\mathrm{d}x=$`,
      options: [`$\\dfrac{x}{2}-\\dfrac{\\sin 2x}{4}+C$`, `$\\dfrac{x}{2}+\\dfrac{\\sin 2x}{4}+C$`, `$-\\dfrac{\\sin^{3}x}{3}+C$`, `$\\dfrac{\\sin^{2}x}{2}+C$`],
      answer: 0,
      solution: `<p class="step">用降幂公式 $\\sin^{2}x=\\dfrac{1-\\cos 2x}{2}$：</p>
      <p class="step">$$\\int\\sin^{2}x\\,\\mathrm{d}x=\\frac12\\int(1-\\cos 2x)\\mathrm{d}x=\\frac{x}{2}-\\frac{\\sin 2x}{4}+C.$$</p>
      <p class="step">正弦、余弦的偶次幂都用降幂；奇次幂则凑微分（如 $\\int\\sin^{3}x\\,\\mathrm{d}x$ 拆出一个 $\\sin x$）。</p>`
    },
    {
      id: `4-3`, type: `choice`, tag: `公式表`,
      stem: `$\\int\\dfrac{\\mathrm{d}x}{x^{2}-a^{2}}\\ (a>0)=$`,
      options: [`$\\dfrac{1}{2a}\\ln\\left|\\dfrac{x-a}{x+a}\\right|+C$`, `$\\dfrac{1}{2a}\\ln\\left|\\dfrac{x+a}{x-a}\\right|+C$`, `$\\dfrac1a\\arctan\\dfrac xa+C$`, `$\\ln|x^{2}-a^{2}|+C$`],
      answer: 0,
      solution: `<p class="step">部分分式分解：$\\dfrac{1}{x^{2}-a^{2}}=\\dfrac{1}{2a}\\left(\\dfrac{1}{x-a}-\\dfrac{1}{x+a}\\right)$。</p>
      <p class="step">逐项积分：</p>
      <p class="step">$$\\int\\frac{\\mathrm{d}x}{x^{2}-a^{2}}=\\frac{1}{2a}\\left(\\ln|x-a|-\\ln|x+a|\\right)+C=\\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right|+C.$$</p>
      <p class="step">注意与 $\\int\\dfrac{\\mathrm{d}x}{x^{2}+a^{2}}=\\dfrac1a\\arctan\\dfrac xa+C$ 区分：分母是和还是差，结果完全不同。</p>`
    },
    {
      id: `4-4`, type: `choice`, tag: `分部积分`,
      stem: `$\\int\\ln x\\,\\mathrm{d}x=$`,
      options: [`$x\\ln x-x+C$`, `$x\\ln x+x+C$`, `$\\dfrac1x+C$`, `$\\dfrac{\\ln^{2}x}{2}+C$`],
      answer: 0,
      solution: `<p class="step">取 $u=\\ln x$，$\\mathrm{d}v=\\mathrm{d}x$，则 $\\mathrm{d}u=\\dfrac{\\mathrm{d}x}{x}$，$v=x$。</p>
      <p class="step">$$\\int\\ln x\\,\\mathrm{d}x=x\\ln x-\\int x\\cdot\\frac{\\mathrm{d}x}{x}=x\\ln x-x+C.$$</p>
      <p class="step">「只有对数」时把 $\\mathrm{d}v$ 取成 $\\mathrm{d}x$，是分部积分的典型用法。</p>`
    },
    {
      id: `4-5`, type: `judge`, tag: `概念辨析`,
      stem: `同一函数的任意两个原函数之差为常数。`,
      answer: true,
      solution: `<p class="step">正确。设 $F_1'=F_2'=f$，令 $G=F_1-F_2$，则</p>
      <p class="step">$$G'=F_1'-F_2'=f-f=0.$$</p>
      <p class="step">导数恒为零的函数为常数，故 $F_1-F_2=C$。这正是「不定积分写成 $F(x)+C$」的依据。</p>`
    },
    {
      id: `4-6`, type: `choice`, tag: `凑微分`,
      stem: `$\\int\\dfrac{x}{1+x^{2}}\\,\\mathrm{d}x=$`,
      options: [`$\\dfrac12\\ln(1+x^{2})+C$`, `$\\ln(1+x^{2})+C$`, `$\\dfrac12\\arctan x+C$`, `$\\dfrac{1}{2(1+x^{2})^{2}}+C$`],
      answer: 0,
      solution: `<p class="step">注意到 $(1+x^{2})'=2x$，把 $x\\,\\mathrm{d}x$ 凑成 $\\dfrac12\\mathrm{d}(1+x^{2})$：</p>
      <p class="step">$$\\int\\frac{x}{1+x^{2}}\\mathrm{d}x=\\frac12\\int\\frac{\\mathrm{d}(1+x^{2})}{1+x^{2}}=\\frac12\\ln(1+x^{2})+C.$$</p>
      <p class="step">$1+x^{2}>0$，故绝对值可省略。</p>`
    },
    {
      id: `4-7`, type: `judge`, tag: `概念辨析`,
      stem: `$\\int f'(x)\\,\\mathrm{d}x=f(x)$。`,
      answer: false,
      solution: `<p class="step">不正确，漏了任意常数。正确写法是</p>
      <p class="step">$$\\int f'(x)\\,\\mathrm{d}x=f(x)+C.$$</p>
      <p class="step">因为 $f(x)$ 与 $f(x)+C$ 的导数相同，都是 $f'(x)$，所以积分结果必须写成函数族。</p>`
    },
    {
      id: `4-8`, type: `fill`, tag: `概念`, hint: `填数值`,
      stem: `设 $\\int f(x)\\,\\mathrm{d}x=x^{2}+C$，则 $f'(x)=$ ________`,
      answer: [`2`],
      solution: `<p class="step">两边求导：$f(x)=\\left(x^{2}\\right)'=2x$。</p>
      <p class="step">再求导：$f'(x)=2$。</p>
      <p class="step">这类题考查「积分与求导互逆」，注意顺序：先还原 $f$，再求 $f'$。</p>`
    }
  ]
});
