/* 第 8 章 重积分 */
(window.HG = window.HG || { chapters: [] }).chapters.push({
  num: 8,
  title: `重积分`,
  brief: `二重与三重积分：化为累次积分、极坐标、柱面与球面坐标`,
  intro: `重积分是定积分在平面区域与空间区域上的推广：把区域切成小块，用体积或质量累加。本章重点是「把重积分化为累次积分」——画出区域、正确写出积分限，是全部计算的起点；再掌握极坐标、柱面坐标、球面坐标三种变换，最后用于面积、体积、质心与转动惯量。`,
  hours: 18,
  advice: `重积分 90% 的错误都出在「定限」。建议每道题都先画区域草图，标明边界曲线与交点；X 型区域看竖条、Y 型区域看横条，选积分次序时优先选「不用分段」的那个。`,

  sections: [
    { no: `8.1`, title: `二重积分的概念与性质`, brief: `曲顶柱体体积、二重积分定义、线性与保号性、中值定理。` },
    { no: `8.2`, title: `二重积分的计算方法`, brief: `直角坐标下的 X 型与 Y 型区域、交换积分次序、极坐标。` },
    { no: `8.3`, title: `三重积分`, brief: `三重积分概念、先一后二与先二后一、柱面坐标与球面坐标。` },
    { no: `8.4`, title: `重积分的应用`, brief: `曲面面积、质心、转动惯量、引力。` }
  ],

  structure: {
    title: `重积分`,
    branches: [
      { title: `概念与性质`, leaves: [`曲顶柱体体积`, `二重积分定义`, `线性 · 保号 · 中值`, `对称性`] },
      { title: `二重积分计算`, leaves: [`X 型区域`, `Y 型区域`, `交换积分次序`, `极坐标`] },
      { title: `三重积分`, leaves: [`先一后二（投影法）`, `先二后一（截面法）`, `柱面坐标`, `球面坐标`] },
      { title: `应用`, leaves: [`曲面面积`, `体积`, `质心`, `转动惯量`] }
    ],
    note: `两条主线：直角坐标靠「定限」，极坐标/柱坐标/球坐标靠「换元 + 雅可比因子」。`
  },

  keypoints: [
    {
      title: `二重积分化为累次积分：定限是核心`,
      level: `重点`,
      body: `<p><b>X 型区域</b>：$a\\le x\\le b$，$\\varphi_1(x)\\le y\\le\\varphi_2(x)$，则</p>
      <p>$$\\iint_D f\\,\\mathrm{d}\\sigma=\\int_a^b\\mathrm{d}x\\int_{\\varphi_1(x)}^{\\varphi_2(x)}f(x,y)\\,\\mathrm{d}y.$$</p>
      <p><b>Y 型区域</b>：$c\\le y\\le d$，$\\psi_1(y)\\le x\\le\\psi_2(y)$，则先对 $x$ 后对 $y$ 积分。定限口诀：<b>外层限是常数，内层限是函数；先积的变量，其限含后积的变量</b>。</p>
      <p>若区域既不是 X 型也不是 Y 型，用平行于坐标轴的直线把它分成几块，分别积分再相加。</p>`,
      example: `计算 $\\iint_D xy\\,\\mathrm{d}\\sigma$，$D$ 为 $0\\le x\\le1$，$0\\le y\\le1$。<br>$$\\int_0^1\\mathrm{d}x\\int_0^1 xy\\,\\mathrm{d}y=\\int_0^1 x\\cdot\\frac12\\,\\mathrm{d}x=\\frac14.$$`,
      pitfall: `内层积分限写成常数、外层写成函数，是定限的典型错误。另一个常见错误是先积 $y$ 却把 $y$ 的限写成含 $y$ 的表达式。`
    },
    {
      title: `极坐标与面积元素`,
      level: `重点`,
      body: `<p>当区域是圆、扇形、圆环，或被积函数含 $x^{2}+y^{2}$ 时，用极坐标 $x=r\\cos\\theta$，$y=r\\sin\\theta$，面积元素 $\\mathrm{d}\\sigma=r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta$（<b>别忘了这个 $r$</b>）。</p>
      <p>圆域 $x^{2}+y^{2}\\le R^{2}$ 对应 $0\\le\\theta\\le2\\pi$，$0\\le r\\le R$；圆 $x^{2}+y^{2}\\le2x$ 即 $r\\le2\\cos\\theta$，$\\theta\\in\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]$。</p>
      <p>极坐标下的积分次序通常是先 $r$ 后 $\\theta$，因为 $r$ 的限往往只依赖 $\\theta$。</p>`,
      example: `求 $\\iint_D (x^{2}+y^{2})\\,\\mathrm{d}\\sigma$，$D:x^{2}+y^{2}\\le1$。<br>$$\\int_0^{2\\pi}\\mathrm{d}\\theta\\int_0^1 r^{2}\\cdot r\\,\\mathrm{d}r=2\\pi\\cdot\\frac14=\\frac{\\pi}{2}.$$`,
      pitfall: `漏写面积元素的 $r$，是最常见的错误，会让结果整体偏差一个量级；另外极坐标下被积函数中的 $x^{2}+y^{2}$ 要换成 $r^{2}$。`
    },
    {
      title: `交换积分次序`,
      level: `难点`,
      body: `<p>交换次序的本质是「换一种方式描述同一个区域」。步骤：① 由原累次积分写出区域的不等式；② 画出草图；③ 按新的积分次序重新定限。</p>
      <p>例如 $\\int_0^1\\mathrm{d}x\\int_x^1 f\\,\\mathrm{d}y$ 描述的是三角形 $0\\le x\\le1$，$x\\le y\\le1$。改写成先 $x$ 后 $y$：$0\\le y\\le1$，$0\\le x\\le y$，即 $\\int_0^1\\mathrm{d}y\\int_0^y f\\,\\mathrm{d}x$。</p>
      <p>交换次序常用于「内层积不出来」的情形，如 $\\int_0^1\\mathrm{d}x\\int_x^1 e^{y^{2}}\\mathrm{d}y$，交换后内层对 $x$ 积分即可。</p>`,
      example: `交换 $\\int_0^1\\mathrm{d}x\\int_{x^{2}}^{x}f(x,y)\\,\\mathrm{d}y$ 的次序。<br>区域为 $0\\le x\\le1$，$x^{2}\\le y\\le x$，即由 $y=x$ 与 $y=x^{2}$ 围成。<br>改为先 $x$：$0\\le y\\le1$，$y\\le x\\le\\sqrt{y}$，故<br>$$\\int_0^1\\mathrm{d}y\\int_{y}^{\\sqrt{y}}f(x,y)\\,\\mathrm{d}x.$$`,
      pitfall: `换序后忘记重新确定边界。原区域的边界曲线要反解成 $x$ 关于 $y$ 的表达式，不能直接照抄。`
    },
    {
      title: `三重积分：投影法与截面法`,
      level: `重点`,
      body: `<p><b>先一后二（投影法）</b>：把 $\\Omega$ 投影到 $xOy$ 面得 $D_{xy}$，若 $z$ 的范围是 $z_1(x,y)\\le z\\le z_2(x,y)$，则</p>
      <p>$$\\iiint_\\Omega f\\,\\mathrm{d}V=\\iint_{D_{xy}}\\mathrm{d}\\sigma\\int_{z_1(x,y)}^{z_2(x,y)}f(x,y,z)\\,\\mathrm{d}z.$$</p>
      <p><b>先二后一（截面法）</b>：固定 $z$，用平行于 $xOy$ 的平面截 $\\Omega$ 得截面 $D_z$，则 $\\iiint_\\Omega f\\,\\mathrm{d}V=\\int_{c}^{d}\\mathrm{d}z\\iint_{D_z}f\\,\\mathrm{d}\\sigma$。当截面面积容易求（如椭球、锥体）时特别好用。</p>
      <p>柱面坐标 $(r,\\theta,z)$：$\\mathrm{d}V=r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta\\,\\mathrm{d}z$；球面坐标 $(r,\\varphi,\\theta)$：$\\mathrm{d}V=r^{2}\\sin\\varphi\\,\\mathrm{d}r\\,\\mathrm{d}\\varphi\\,\\mathrm{d}\\theta$。</p>`,
      example: `求 $\\iiint_\\Omega z\\,\\mathrm{d}V$，$\\Omega$ 为球 $x^{2}+y^{2}+z^{2}\\le1$ 的上半部分。<br>用柱面坐标：$0\\le\\theta\\le2\\pi$，$0\\le r\\le1$，$0\\le z\\le\\sqrt{1-r^{2}}$，$\\mathrm{d}V=r\\,\\mathrm{d}z\\,\\mathrm{d}r\\,\\mathrm{d}\\theta$。<br>$$\\int_0^{2\\pi}\\mathrm{d}\\theta\\int_0^1 r\\,\\mathrm{d}r\\int_0^{\\sqrt{1-r^{2}}}z\\,\\mathrm{d}z=\\frac{\\pi}{4}.$$`,
      pitfall: `柱面坐标与球面坐标的体积元素混淆：前者是 $r\\,\\mathrm{d}r\\mathrm{d}\\theta\\mathrm{d}z$，后者是 $r^{2}\\sin\\varphi\\,\\mathrm{d}r\\mathrm{d}\\varphi\\mathrm{d}\\theta$。漏掉雅可比因子结果必错。`
    },
    {
      title: `对称性与几何应用`,
      level: `重点`,
      body: `<p><b>对称性</b>能大幅简化计算：若 $D$ 关于 $x$ 轴对称，则 $f$ 关于 $y$ 为奇函数时积分为 $0$，为偶函数时等于上半区域积分的 $2$ 倍。若 $D$ 关于 $y=x$ 对称（轮换对称），则 $\\iint f(x,y)=\\iint f(y,x)$。</p>
      <p><b>曲面面积</b>：$A=\\iint_{D}\\sqrt{1+z_x^{2}+z_y^{2}}\\,\\mathrm{d}\\sigma$。</p>
      <p><b>质心</b>：$\\bar x=\\dfrac{1}{A}\\iint_D x\\,\\mathrm{d}\\sigma$（密度均匀时）；<b>转动惯量</b> $I_x=\\iint_D y^{2}\\rho\\,\\mathrm{d}\\sigma$。</p>`,
      example: `求 $\\iint_D(x+y)\\,\\mathrm{d}\\sigma$，$D:x^{2}+y^{2}\\le1$。<br>由对称性，$\\iint_D x\\,\\mathrm{d}\\sigma=0$（关于 $y$ 轴对称且 $x$ 为奇函数），同理 $\\iint_D y=0$，故结果为 $0$。`,
      pitfall: `用对称性前必须先确认区域对称且被积函数具有相应的奇偶性，两个条件缺一不可。曲面面积别漏根号里的 $1$。`
    }
  ],

  formulas: [
    { name: `二重积分的定义`, tex: `\\iint_D f(x,y)\\,\\mathrm{d}\\sigma=\\lim_{\\lambda\\to0}\\sum_{i=1}^{n}f(\\xi_i,\\eta_i)\\Delta\\sigma_i`, note: `$\\mathrm{d}\\sigma$ 为面积元素；几何意义是曲顶柱体的体积（带符号）。`, tags: [`定义`] },
    { name: `二重积分的性质`, tex: `\\iint_D(\\alpha f+\\beta g)=\\alpha\\iint_D f+\\beta\\iint_D g;\\quad \\iint_D f=\\iint_{D_1}f+\\iint_{D_2}f`, note: `还有保号性、估值定理与中值定理。`, tags: [`性质`] },
    { name: `X 型区域的累次积分`, tex: `\\iint_D f\\,\\mathrm{d}\\sigma=\\int_a^b\\mathrm{d}x\\int_{\\varphi_1(x)}^{\\varphi_2(x)}f(x,y)\\,\\mathrm{d}y`, note: `外层限为常数，内层限为函数。`, tags: [`计算`] },
    { name: `Y 型区域的累次积分`, tex: `\\iint_D f\\,\\mathrm{d}\\sigma=\\int_c^d\\mathrm{d}y\\int_{\\psi_1(y)}^{\\psi_2(y)}f(x,y)\\,\\mathrm{d}x`, note: `选次序时优先选不用分段的那个。`, tags: [`计算`] },
    { name: `极坐标变换`, tex: `\\iint_D f(x,y)\\,\\mathrm{d}\\sigma=\\int_{\\alpha}^{\\beta}\\mathrm{d}\\theta\\int_{r_1(\\theta)}^{r_2(\\theta)}f(r\\cos\\theta,r\\sin\\theta)\\,r\\,\\mathrm{d}r`, note: `面积元素 $\\mathrm{d}\\sigma=r\\,\\mathrm{d}r\\mathrm{d}\\theta$，$r$ 不可漏。`, tags: [`极坐标`] },
    { name: `对称性`, tex: `D\\ \\text{关于}\\ y\\ \\text{轴对称}:\\ \\iint_D f=\\begin{cases}0,&f(-x,y)=-f(x,y)\\\\ 2\\iint_{D_1}f,&f(-x,y)=f(x,y)\\end{cases}`, note: `奇函数为零、偶函数折半，先看对称性能省大量计算。`, tags: [`技巧`] },
    { name: `柱面坐标`, tex: `\\iiint_\\Omega f\\,\\mathrm{d}V=\\iiint f(r\\cos\\theta,r\\sin\\theta,z)\\,r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta\\,\\mathrm{d}z`, note: `适用于旋转体、圆柱、锥体。`, tags: [`三重积分`] },
    { name: `球面坐标`, tex: `\\iiint_\\Omega f\\,\\mathrm{d}V=\\iiint f(r\\sin\\varphi\\cos\\theta,r\\sin\\varphi\\sin\\theta,r\\cos\\varphi)\\,r^{2}\\sin\\varphi\\,\\mathrm{d}r\\mathrm{d}\\varphi\\mathrm{d}\\theta`, note: `$\\varphi$ 是与 $z$ 轴正向的夹角，$0\\le\\varphi\\le\\pi$。`, tags: [`三重积分`] },
    { name: `曲面面积`, tex: `A=\\iint_{D_{xy}}\\sqrt{1+z_x^{2}+z_y^{2}}\\,\\mathrm{d}\\sigma`, note: `曲面 $z=z(x,y)$ 在 $xOy$ 面上的投影为 $D_{xy}$。`, tags: [`应用`] },
    { name: `质心与转动惯量`, tex: `\\bar x=\\frac{1}{M}\\iint_D x\\rho\\,\\mathrm{d}\\sigma,\\qquad I_y=\\iint_D x^{2}\\rho\\,\\mathrm{d}\\sigma`, note: `$M=\\iint_D\\rho\\,\\mathrm{d}\\sigma$；均匀薄片取 $\\rho=1$。`, tags: [`应用`] }
  ],

  exercises: [
    {
      id: `8-1`, type: `fill`, tag: `累次积分`, hint: `填分数`,
      stem: `设 $D=[0,1]\\times[0,1]$，则 $\\iint_D xy\\,\\mathrm{d}\\sigma=$ ________`,
      answer: [`1/4`, `0.25`],
      solution: `<p class="step">区域是单位正方形，可直接化为累次积分：</p>
      <p class="step">$$\\int_0^1\\mathrm{d}x\\int_0^1 xy\\,\\mathrm{d}y=\\int_0^1 x\\cdot\\frac12\\,\\mathrm{d}x=\\frac12\\cdot\\frac12=\\frac14.$$</p>
      <p class="step">被积函数可分离为 $x\\cdot y$，也可写成两个定积分之积：$\\int_0^1x\\mathrm{d}x\\cdot\\int_0^1y\\mathrm{d}y=\\dfrac14$。</p>`
    },
    {
      id: `8-2`, type: `choice`, tag: `极坐标`,
      stem: `$\\iint_{x^{2}+y^{2}\\le1}(x^{2}+y^{2})\\,\\mathrm{d}\\sigma=$`,
      options: [`$\\dfrac{\\pi}{2}$`, `$\\pi$`, `$2\\pi$`, `$\\dfrac{\\pi}{4}$`],
      answer: 0,
      solution: `<p class="step">用极坐标，$x^{2}+y^{2}=r^{2}$，$\\mathrm{d}\\sigma=r\\,\\mathrm{d}r\\mathrm{d}\\theta$，区域为 $0\\le\\theta\\le2\\pi$，$0\\le r\\le1$：</p>
      <p class="step">$$\\int_0^{2\\pi}\\mathrm{d}\\theta\\int_0^1 r^{2}\\cdot r\\,\\mathrm{d}r=2\\pi\\cdot\\frac14=\\frac{\\pi}{2}.$$</p>
      <p class="step">注意被积函数换成 $r^{2}$ 后还要再乘面积元素的 $r$，共 $r^{3}$。</p>`
    },
    {
      id: `8-3`, type: `choice`, tag: `交换次序`,
      stem: `交换积分次序：$\\int_0^1\\mathrm{d}x\\int_x^1 f(x,y)\\,\\mathrm{d}y=$`,
      options: [`$\\int_0^1\\mathrm{d}y\\int_0^y f\\,\\mathrm{d}x$`, `$\\int_0^1\\mathrm{d}y\\int_y^1 f\\,\\mathrm{d}x$`, `$\\int_0^1\\mathrm{d}y\\int_0^1 f\\,\\mathrm{d}x$`, `$\\int_0^1\\mathrm{d}x\\int_0^x f\\,\\mathrm{d}y$`],
      answer: 0,
      solution: `<p class="step">原区域：$0\\le x\\le1$，$x\\le y\\le1$，即由 $y=x$、$y=1$、$x=0$ 围成的三角形。</p>
      <p class="step">改写成先 $x$ 后 $y$：$0\\le y\\le1$，$0\\le x\\le y$。</p>
      <p class="step">$$\\int_0^1\\mathrm{d}y\\int_0^y f(x,y)\\,\\mathrm{d}x.$$</p>
      <p class="step">画图是换序的关键：同一区域换一种描述方式，限自然就出来了。</p>`
    },
    {
      id: `8-4`, type: `fill`, tag: `三重积分`, hint: `填含 π 的表达式`,
      stem: `单位球 $x^{2}+y^{2}+z^{2}\\le1$ 的体积为 ________`,
      answer: [`4π/3`, `4/3π`, `4pi/3`],
      solution: `<p class="step">用球面坐标，$0\\le r\\le1$，$0\\le\\varphi\\le\\pi$，$0\\le\\theta\\le2\\pi$：</p>
      <p class="step">$$V=\\int_0^{2\\pi}\\mathrm{d}\\theta\\int_0^{\\pi}\\sin\\varphi\\,\\mathrm{d}\\varphi\\int_0^1 r^{2}\\,\\mathrm{d}r=2\\pi\\cdot2\\cdot\\frac13=\\frac{4\\pi}{3}.$$</p>
      <p class="step">这是最基本的体积公式，可作为球面坐标变换的记忆锚点。</p>`
    },
    {
      id: `8-5`, type: `choice`, tag: `极坐标`,
      stem: `$\\iint_{x^{2}+y^{2}\\le1}e^{-(x^{2}+y^{2})}\\,\\mathrm{d}\\sigma=$`,
      options: [`$\\pi(1-e^{-1})$`, `$\\pi e^{-1}$`, `$2\\pi(1-e^{-1})$`, `$1-e^{-1}$`],
      answer: 0,
      solution: `<p class="step">极坐标下 $x^{2}+y^{2}=r^{2}$，积分化为</p>
      <p class="step">$$\\int_0^{2\\pi}\\mathrm{d}\\theta\\int_0^1 e^{-r^{2}}r\\,\\mathrm{d}r=2\\pi\\cdot\\left[-\\frac12e^{-r^{2}}\\right]_0^1=\\pi\\left(1-e^{-1}\\right).$$</p>
      <p class="step">内层积分用凑微分：$r\\,\\mathrm{d}r=-\\dfrac12\\mathrm{d}(-r^{2})$。</p>`
    },
    {
      id: `8-6`, type: `fill`, tag: `对称性`, hint: `填数值`,
      stem: `设 $D:x^{2}+y^{2}\\le1$，则 $\\iint_D(x+y)\\,\\mathrm{d}\\sigma=$ ________`,
      answer: [`0`],
      solution: `<p class="step">区域 $D$ 关于 $y$ 轴对称，而 $x$ 是关于 $x$ 的奇函数，故 $\\iint_D x\\,\\mathrm{d}\\sigma=0$。</p>
      <p class="step">同理 $D$ 关于 $x$ 轴对称，$y$ 为奇函数，故 $\\iint_D y\\,\\mathrm{d}\\sigma=0$。</p>
      <p class="step">因此原积分为 $0$。先看对称性，可以完全跳过计算。</p>`
    },
    {
      id: `8-7`, type: `judge`, tag: `概念辨析`,
      stem: `二重积分化为累次积分时，可以任意交换两个积分的次序而不改变积分限。`,
      answer: false,
      solution: `<p class="step">不正确。交换次序会改变区域的描述方式，积分限必须重新确定。</p>
      <p class="step">例如 $\\int_0^1\\mathrm{d}x\\int_x^1 f\\,\\mathrm{d}y$ 换序后是 $\\int_0^1\\mathrm{d}y\\int_0^y f\\,\\mathrm{d}x$，上下限都变了。</p>
      <p class="step">只有当区域是矩形（$a\\le x\\le b$，$c\\le y\\le d$）时，两个积分限才都保持常数、可以随意交换。</p>`
    },
    {
      id: `8-8`, type: `fill`, tag: `区域面积`, hint: `填分数`,
      stem: `设 $D$ 是由 $x+y=1$ 与两坐标轴围成的三角形区域，则 $\\iint_D 1\\,\\mathrm{d}\\sigma=$ ________`,
      answer: [`1/2`, `0.5`],
      solution: `<p class="step">$\\iint_D 1\\,\\mathrm{d}\\sigma$ 就是区域面积。三角形两直角边长均为 $1$，故</p>
      <p class="step">$$A=\\frac12\\times1\\times1=\\frac12.$$</p>
      <p class="step">用积分验证：$\\int_0^1\\mathrm{d}x\\int_0^{1-x}\\mathrm{d}y=\\int_0^1(1-x)\\mathrm{d}x=\\dfrac12$。</p>`
    }
  ]
});
