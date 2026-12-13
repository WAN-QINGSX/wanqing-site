/* 第 11 章 微分方程 */
(window.HG = window.HG || { chapters: [] }).chapters.push({
  num: 11,
  title: `微分方程`,
  brief: `从可分离变量到二阶常系数线性方程`,
  intro: `微分方程是含未知函数及其导数的方程，解方程就是「由变化率反求函数」。本章按类型展开：可分离变量方程、齐次方程、一阶线性方程、可降阶的高阶方程，最后是二阶常系数线性方程——它的解法完全由特征方程的根决定。`,
  hours: 16,
  advice: `先学会「识别类型」：能分离变量就先分离；一阶线性的标准形是 $y'+P(x)y=Q(x)$，套公式比推导快；二阶常系数题先写特征方程，再按两根的情形写通解。别忘了用初始条件定常数。`,

  sections: [
    { no: `11.1`, title: `微分方程的基本概念`, brief: `阶、通解、特解、初始条件、积分曲线。` },
    { no: `11.2`, title: `可分离变量的微分方程`, brief: `分离变量与积分，齐次方程的变量代换。` },
    { no: `11.3`, title: `一阶线性微分方程`, brief: `标准形、常数变易法、通解公式。` },
    { no: `11.4`, title: `可降阶的高阶微分方程`, brief: `$y^{(n)}=f(x)$、$y''=f(x,y')$、$y''=f(y,y')$ 三种类型。` },
    { no: `11.5`, title: `二阶常系数线性微分方程`, brief: `齐次方程的特征根法、非齐次方程的特解形式、叠加原理。` }
  ],

  structure: {
    title: `微分方程`,
    branches: [
      { title: `基本概念`, leaves: [`阶`, `通解与特解`, `初始条件`, `积分曲线`] },
      { title: `一阶方程`, leaves: [`可分离变量`, `齐次方程（$u=y/x$）`, `一阶线性（公式法）`, `伯努利方程`] },
      { title: `可降阶方程`, leaves: [`$y^{(n)}=f(x)$`, `$y''=f(x,y')$（缺 $y$）`, `$y''=f(y,y')$（缺 $x$）`] },
      { title: `二阶常系数线性`, leaves: [`特征方程`, `两相异实根 · 重根 · 共轭复根`, `非齐次特解形式`, `叠加原理`] }
    ],
    note: `解方程的主线：识别类型 → 化标准形 → 套对应方法 → 用初始条件定常数。`
  },

  keypoints: [
    {
      title: `通解、特解与初始条件`,
      level: `重点`,
      body: `<p>微分方程中未知函数导数的最高阶数称为<b>阶</b>。$n$ 阶方程的通解含 $n$ 个独立的任意常数；给出一组初始条件（如 $y(x_0)=y_0$，$y'(x_0)=y_0'$）可确定这些常数，得到<b>特解</b>。</p>
      <p>通解的几何意义是一族积分曲线，初始条件则从中挑出经过某点（且某切线方向）的那一条。</p>
      <p>验证一个函数是否为解，直接代入方程看是否恒成立；验证通解还要看任意常数是否独立（不能合并成一个）。</p>`,
      example: `$y'=2x$ 的通解为 $y=x^{2}+C$（一族抛物线）；加上 $y(0)=1$ 得 $C=1$，特解 $y=x^{2}+1$。`,
      pitfall: `$n$ 阶方程的通解必须含 $n$ 个任意常数，少了就只是特解。另外初始条件个数要与阶数匹配。`
    },
    {
      title: `可分离变量与齐次方程`,
      level: `重点`,
      body: `<p>形如 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=f(x)g(y)$ 的方程，把 $y$ 的项移到一边、$x$ 的项移到另一边：$\\dfrac{\\mathrm{d}y}{g(y)}=f(x)\\mathrm{d}x$，两边积分即可。</p>
      <p>齐次方程 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=\\varphi\\left(\\dfrac yx\\right)$，令 $u=\\dfrac yx$（即 $y=ux$，$y'=u+xu'$），化为可分离变量方程。</p>
      <p>分离变量时除以 $g(y)$ 可能丢失 $g(y)=0$ 对应的常数解，最后要单独检查。</p>`,
      example: `解 $y'=2xy$。<br>分离变量：$\\dfrac{\\mathrm{d}y}{y}=2x\\,\\mathrm{d}x$，积分得 $\\ln|y|=x^{2}+C_1$，<br>故 $y=Ce^{x^{2}}$（$C$ 可正可负，$C=0$ 对应零解）。`,
      pitfall: `分离时把 $\\mathrm{d}x$ 与 $\\mathrm{d}y$ 当普通因子随意乘除，不检查 $g(y)=0$ 的解，会漏掉常数解 $y\\equiv0$。`
    },
    {
      title: `一阶线性方程：公式与常数变易`,
      level: `重点`,
      body: `<p>标准形 $y'+P(x)y=Q(x)$。通解公式为</p>
      <p>$$y=e^{-\\int P\\mathrm{d}x}\\left(\\int Q\\,e^{\\int P\\mathrm{d}x}\\,\\mathrm{d}x+C\\right).$$</p>
      <p>记忆方法：先求齐次方程 $y'+Py=0$ 的解 $y=Ce^{-\\int P}$，再把常数 $C$ 换成函数 $C(x)$（常数变易法），代回原方程解出 $C(x)$。</p>
      <p>使用前必须把方程化成标准形，即 $y'$ 的系数为 $1$；否则 $P,Q$ 会取错。</p>`,
      example: `解 $y'+y=e^{-x}$。<br>$P=1$，$\\int P\\mathrm{d}x=x$，故<br>$$y=e^{-x}\\left(\\int e^{-x}\\cdot e^{x}\\,\\mathrm{d}x+C\\right)=e^{-x}(x+C).$$`,
      pitfall: `没化标准形就直接套公式（如方程写成 $2y'+2y=e^{-x}$ 时把 $P$ 当成 $2y$ 的系数）是最常见的错误。`
    },
    {
      title: `可降阶的三种类型`,
      level: `难点`,
      body: `<p>① $y^{(n)}=f(x)$：连续积分 $n$ 次。<br>② $y''=f(x,y')$（缺 $y$）：令 $p=y'$，则 $y''=p'$，方程降为一阶 $p'=f(x,p)$。<br>③ $y''=f(y,y')$（缺 $x$）：令 $p=y'$，把 $p$ 看作 $y$ 的函数，$y''=p\\dfrac{\\mathrm{d}p}{\\mathrm{d}y}$，方程变为 $p\\dfrac{\\mathrm{d}p}{\\mathrm{d}y}=f(y,p)$。</p>
      <p>关键区别：缺 $y$ 时 $p$ 是 $x$ 的函数；缺 $x$ 时 $p$ 是 $y$ 的函数。选错会导致方程更复杂。</p>`,
      example: `解 $y''=y'$。<br>缺 $y$，令 $p=y'$，得 $p'=p$，故 $p=Ce^{x}$，即 $y'=Ce^{x}$。<br>再积分：$y=Ce^{x}+C_2$，即 $y=C_1e^{x}+C_2$。`,
      pitfall: `类型②与类型③的代换方式不同，尤其 $y''=p\\dfrac{\\mathrm{d}p}{\\mathrm{d}y}$ 这一式子容易记成 $p'$。`
    },
    {
      title: `二阶常系数齐次：看特征根`,
      level: `重点`,
      body: `<p>方程 $y''+py'+qy=0$ 的特征方程为 $r^{2}+pr+q=0$，其根决定通解形式：</p>
      <p>① 两个相异实根 $r_1,r_2$：$y=C_1e^{r_1x}+C_2e^{r_2x}$；<br>② 二重实根 $r$：$y=(C_1+C_2x)e^{rx}$；<br>③ 共轭复根 $\\alpha\\pm\\beta i$：$y=e^{\\alpha x}\\left(C_1\\cos\\beta x+C_2\\sin\\beta x\\right)$。</p>
      <p>非齐次方程 $y''+py'+qy=f(x)$ 的通解 = 齐次通解 + 一个特解。当 $f$ 为 $P_m(x)e^{\\lambda x}$ 型时，设特解 $y^*=x^{k}Q_m(x)e^{\\lambda x}$，$k$ 为 $\\lambda$ 作为特征根的重数（不是根取 $0$，单根取 $1$，重根取 $2$）。</p>`,
      example: `解 $y''-3y'+2y=0$。<br>特征方程 $r^{2}-3r+2=0$，根 $r_1=1,r_2=2$，<br>故 $y=C_1e^{x}+C_2e^{2x}$。`,
      pitfall: `二重根时写成 $C_1e^{rx}+C_2e^{rx}$（两个常数合并成一个，实际只剩一个独立常数）；非齐次特解忘记乘 $x^{k}$。`
    }
  ],

  formulas: [
    { name: `可分离变量方程`, tex: `\\frac{\\mathrm{d}y}{\\mathrm{d}x}=f(x)g(y)\\ \\Rightarrow\\ \\int\\frac{\\mathrm{d}y}{g(y)}=\\int f(x)\\,\\mathrm{d}x+C`, note: `注意检查 $g(y)=0$ 是否给出额外解。`, tags: [`一阶`] },
    { name: `齐次方程`, tex: `y'=\\varphi\\left(\\frac yx\\right),\\quad u=\\frac yx:\\ y'=u+xu'`, note: `代换后化为可分离变量方程。`, tags: [`一阶`] },
    { name: `一阶线性方程的通解`, tex: `y=e^{-\\int P\\mathrm{d}x}\\left(\\int Q\\,e^{\\int P\\mathrm{d}x}\\mathrm{d}x+C\\right)`, note: `标准形 $y'+P(x)y=Q(x)$；先化标准形再套公式。`, tags: [`一阶线性`] },
    { name: `齐次方程的通解（线性）`, tex: `y'+P(x)y=0\\ \\Rightarrow\\ y=Ce^{-\\int P(x)\\mathrm{d}x}`, note: `常数变易法的基础。`, tags: [`一阶线性`] },
    { name: `可降阶类型（缺 $y$）`, tex: `y''=f(x,y'):\\quad p=y',\\ y''=p'`, note: `$p$ 视为 $x$ 的函数。`, tags: [`降阶`] },
    { name: `可降阶类型（缺 $x$）`, tex: `y''=f(y,y'):\\quad p=y',\\ y''=p\\frac{\\mathrm{d}p}{\\mathrm{d}y}`, note: `$p$ 视为 $y$ 的函数。`, tags: [`降阶`] },
    { name: `特征方程`, tex: `y''+py'+qy=0\\ \\Rightarrow\\ r^{2}+pr+q=0`, note: `特征根决定通解形式。`, tags: [`二阶`] },
    { name: `两相异实根`, tex: `r_1\\ne r_2:\\quad y=C_1e^{r_1x}+C_2e^{r_2x}`, note: `两个独立常数。`, tags: [`二阶`] },
    { name: `二重实根`, tex: `r_1=r_2=r:\\quad y=(C_1+C_2x)e^{rx}`, note: `重根时补一个 $x$ 因子。`, tags: [`二阶`] },
    { name: `共轭复根`, tex: `r=\\alpha\\pm\\beta i:\\quad y=e^{\\alpha x}\\left(C_1\\cos\\beta x+C_2\\sin\\beta x\\right)`, note: `$\\beta>0$；实部进指数，虚部进三角。`, tags: [`二阶`] },
    { name: `非齐次特解的形式`, tex: `f(x)=P_m(x)e^{\\lambda x}\\ \\Rightarrow\\ y^*=x^{k}Q_m(x)e^{\\lambda x}`, note: `$k$ 为 $\\lambda$ 作为特征根的重数（$0,1,2$）。`, tags: [`二阶`] },
    { name: `叠加原理`, tex: `f=f_1+f_2\\ \\Rightarrow\\ y^*=y_1^*+y_2^*`, note: `分别求特解再相加。`, tags: [`二阶`] }
  ],

  exercises: [
    {
      id: `11-1`, type: `choice`, tag: `可分离变量`,
      stem: `微分方程 $y'=2xy$ 的通解为`,
      options: [`$y=Ce^{x^{2}}$`, `$y=Ce^{2x}$`, `$y=x^{2}+C$`, `$y=Ce^{-x^{2}}$`],
      answer: 0,
      solution: `<p class="step">分离变量：$\\dfrac{\\mathrm{d}y}{y}=2x\\,\\mathrm{d}x$。</p>
      <p class="step">两边积分：$\\ln|y|=x^{2}+C_1$，故 $|y|=e^{C_1}e^{x^{2}}$，写成 $y=Ce^{x^{2}}$。</p>
      <p class="step">验证：$y'=C\\cdot2xe^{x^{2}}=2xy$，成立。$C=0$ 给出零解。</p>`
    },
    {
      id: `11-2`, type: `fill`, tag: `初值问题`, hint: `填数值或 e 的表达式`,
      stem: `微分方程 $y'=y$ 满足 $y(0)=1$ 的特解在 $x=1$ 处的值为 ________`,
      answer: [`e`],
      solution: `<p class="step">$y'=y$ 分离变量得 $y=Ce^{x}$。</p>
      <p class="step">由 $y(0)=1$ 得 $C=1$，故 $y=e^{x}$。</p>
      <p class="step">于是 $y(1)=e\\approx2.718$。</p>`
    },
    {
      id: `11-3`, type: `choice`, tag: `二阶常系数`,
      stem: `微分方程 $y''-3y'+2y=0$ 的通解为`,
      options: [`$y=C_1e^{x}+C_2e^{2x}$`, `$y=C_1e^{-x}+C_2e^{-2x}$`, `$y=(C_1+C_2x)e^{x}$`, `$y=e^{x}\\left(C_1\\cos x+C_2\\sin x\\right)$`],
      answer: 0,
      solution: `<p class="step">特征方程 $r^{2}-3r+2=0$，分解得 $(r-1)(r-2)=0$，故 $r_1=1$，$r_2=2$。</p>
      <p class="step">两个相异实根，通解为</p>
      <p class="step">$$y=C_1e^{x}+C_2e^{2x}.$$</p>
      <p class="step">代回验证：$y''-3y'+2y=C_1e^{x}(1-3+2)+C_2e^{2x}(4-6+2)=0$。</p>`
    },
    {
      id: `11-4`, type: `choice`, tag: `共轭复根`,
      stem: `微分方程 $y''+y=0$ 的通解为`,
      options: [`$y=C_1\\cos x+C_2\\sin x$`, `$y=C_1e^{x}+C_2e^{-x}$`, `$y=(C_1+C_2x)e^{x}$`, `$y=C_1\\cos 2x+C_2\\sin 2x$`],
      answer: 0,
      solution: `<p class="step">特征方程 $r^{2}+1=0$，根 $r=\\pm i$，即 $\\alpha=0$，$\\beta=1$。</p>
      <p class="step">由共轭复根公式：</p>
      <p class="step">$$y=e^{0\\cdot x}\\left(C_1\\cos x+C_2\\sin x\\right)=C_1\\cos x+C_2\\sin x.$$</p>
      <p class="step">这类方程描述简谐振动，通解也可写成 $y=A\\cos(x+\\varphi)$。</p>`
    },
    {
      id: `11-5`, type: `judge`, tag: `线性方程`,
      stem: `二阶线性齐次方程任意两个解的线性组合仍是该方程的解。`,
      answer: true,
      solution: `<p class="step">正确。设 $y_1,y_2$ 都是 $y''+py'+qy=0$ 的解，令 $y=C_1y_1+C_2y_2$，则</p>
      <p class="step">$$y''+py'+qy=C_1\\left(y_1''+py_1'+qy_1\\right)+C_2\\left(y_2''+py_2'+qy_2\\right)=0.$$</p>
      <p class="step">这就是线性齐次方程的叠加原理，也是通解可以写成 $C_1y_1+C_2y_2$ 的依据（要求 $y_1,y_2$ 线性无关）。</p>`
    },
    {
      id: `11-6`, type: `choice`, tag: `降阶`,
      stem: `微分方程 $y''=6x$ 的通解为`,
      options: [`$y=x^{3}+C_1x+C_2$`, `$y=3x^{2}+C_1x+C_2$`, `$y=x^{3}+C$`, `$y=6x+C_1$`],
      answer: 0,
      solution: `<p class="step">连续积分两次：</p>
      <p class="step">$$y'=\\int 6x\\,\\mathrm{d}x=3x^{2}+C_1,$$</p>
      <p class="step">$$y=\\int(3x^{2}+C_1)\\mathrm{d}x=x^{3}+C_1x+C_2.$$</p>
      <p class="step">二阶方程的通解含两个独立常数，这一条可用于快速排除错误选项。</p>`
    },
    {
      id: `11-7`, type: `fill`, tag: `初值问题`, hint: `填数值`,
      stem: `微分方程 $y'=3x^{2}$ 满足 $y(0)=1$ 的特解，在 $x=1$ 处的值为 ________`,
      answer: [`2`],
      solution: `<p class="step">积分得 $y=x^{3}+C$。</p>
      <p class="step">由 $y(0)=1$ 得 $C=1$，故 $y=x^{3}+1$。</p>
      <p class="step">于是 $y(1)=1+1=2$。</p>`
    }
  ]
});
