/* 第 9 章 曲线积分与曲面积分 */
(window.HG = window.HG || { chapters: [] }).chapters.push({
  num: 9,
  title: `曲线积分与曲面积分`,
  brief: `沿曲线与曲面累加：两类积分、格林公式、高斯公式`,
  intro: `曲线积分与曲面积分把「区间上的累加」推广到曲线与曲面上，是场论与物理应用（环流、通量）的数学语言。本章区分两类积分：对弧长/面积的（与方向无关）与对坐标的（有方向）。核心工具是格林公式、高斯公式与斯托克斯公式——它们把边界上的积分转化为区域内部的积分。`,
  hours: 20,
  advice: `先分清「第一类」与「第二类」：前者与方向无关，后者换向变号。计算题的通用套路是「参数化 → 代入 → 定限」。三个公式（格林、高斯、斯托克斯）要记清前提条件与方向约定，尤其是「取正向/外侧」这一条。`,

  sections: [
    { no: `9.1`, title: `第一类曲线积分`, brief: `对弧长的曲线积分：概念、性质与参数化计算。` },
    { no: `9.2`, title: `第二类曲线积分`, brief: `对坐标的曲线积分：方向性、计算与两类积分的联系。` },
    { no: `9.3`, title: `格林公式及其应用`, brief: `格林公式、路径无关条件、全微分求原函数。` },
    { no: `9.4`, title: `第一类曲面积分`, brief: `对面积的曲面积分：概念与投影法计算。` },
    { no: `9.5`, title: `第二类曲面积分`, brief: `对坐标的曲面积分：定向、投影法与两类积分的联系。` },
    { no: `9.6`, title: `高斯公式与斯托克斯公式`, brief: `通量与散度、环量与旋度，公式的条件与用法。` }
  ],

  structure: {
    title: `曲线积分与曲面积分`,
    branches: [
      { title: `第一类（无方向）`, leaves: [`对弧长 $\\int_L f\\,\\mathrm{d}s$`, `对面积 $\\iint_\\Sigma f\\,\\mathrm{d}S$`, `参数化 · 投影法`] },
      { title: `第二类（有方向）`, leaves: [`对坐标 $\\int_L P\\mathrm{d}x+Q\\mathrm{d}y$`, `对坐标 $\\iint_\\Sigma P\\mathrm{d}y\\mathrm{d}z+\\cdots$`, `换向变号`] },
      { title: `平面上的工具`, leaves: [`格林公式`, `路径无关条件`, `全微分求原函数`] },
      { title: `空间中的工具`, leaves: [`高斯公式（通量）`, `斯托克斯公式（环流）`] }
    ],
    note: `统一视角：第一类是无方向的「密度×长度/面积」，第二类是「场×有向微元」。格林/高斯/斯托克斯把边界积分与内部积分互换。`
  },

  keypoints: [
    {
      title: `第一类曲线积分：与方向无关`,
      level: `重点`,
      body: `<p>$\\int_L f(x,y)\\,\\mathrm{d}s$ 中 $\\mathrm{d}s$ 是弧长微元，积分值与 $L$ 的方向无关（$\\int_{AB}=\\int_{BA}$）。计算时把 $L$ 参数化：$x=x(t)$，$y=y(t)$，$\\alpha\\le t\\le\\beta$，则</p>
      <p>$$\\int_L f\\,\\mathrm{d}s=\\int_\\alpha^\\beta f\\left(x(t),y(t)\\right)\\sqrt{x'^{2}(t)+y'^{2}(t)}\\,\\mathrm{d}t.$$</p>
      <p>若 $L$ 由 $y=y(x)$ 给出，则 $\\mathrm{d}s=\\sqrt{1+y'^{2}}\\,\\mathrm{d}x$，且 $\\alpha<\\beta$ 恒成立（下限小于上限）。</p>`,
      example: `求 $\\int_L (x+y)\\,\\mathrm{d}s$，$L$ 为连接 $(0,0)$ 与 $(1,1)$ 的直线段。<br>参数化：$x=t$，$y=t$，$0\\le t\\le1$，$\\mathrm{d}s=\\sqrt2\\,\\mathrm{d}t$。<br>$$\\int_0^1 2t\\sqrt2\\,\\mathrm{d}t=\\sqrt2.$$`,
      pitfall: `第一类积分与方向无关，下限必须小于上限；若写成 $\\int_1^0$ 会得到相反符号，这是概念性错误。`
    },
    {
      title: `第二类曲线积分与方向`,
      level: `难点`,
      body: `<p>$\\int_L P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$ 是有方向的：沿 $L$ 从 $A$ 到 $B$，若反向则积分变号。参数化后</p>
      <p>$$\\int_L P\\mathrm{d}x+Q\\mathrm{d}y=\\int_\\alpha^\\beta\\left[P x'(t)+Q y'(t)\\right]\\mathrm{d}t,$$</p>
      <p>此时 $\\alpha,\\beta$ 分别对应起点与终点的参数，<b>不要求 $\\alpha<\\beta$</b>。</p>
      <p>物理意义是力场 $\\vec F=(P,Q)$ 沿曲线做的功。若 $L$ 是闭合曲线，正向为逆时针（区域在其左侧）。</p>`,
      example: `求 $\\int_L y\\,\\mathrm{d}x+x\\,\\mathrm{d}y$，$L$ 为从 $(0,0)$ 到 $(1,1)$ 的直线段。<br>参数化 $x=t,y=t$，$0\\to1$：<br>$$\\int_0^1(t+t)\\,\\mathrm{d}t=\\int_0^1 2t\\,\\mathrm{d}t=1.$$<br>注意被积式恰为 $\\mathrm{d}(xy)$，故结果 $=\\left.xy\\right|_{(0,0)}^{(1,1)}=1$。`,
      pitfall: `把第二类积分当第一类算（漏掉 $x'(t),y'(t)$ 因子）是最常见的错误；另外方向反了要变号，闭合曲线要说明正向。`
    },
    {
      title: `格林公式：边界与内部的桥梁`,
      level: `重点`,
      body: `<p>设 $D$ 是由分段光滑闭曲线 $L$ 围成的平面区域，$P,Q$ 在 $D$ 上有一阶连续偏导，$L$ 取正向，则</p>
      <p>$$\\oint_L P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)\\mathrm{d}\\sigma.$$</p>
      <p>用法有两种方向：① 把复杂的曲线积分化为二重积分；② 反过来用它求区域面积 $A=\\dfrac12\\oint_L x\\,\\mathrm{d}y-y\\,\\mathrm{d}x$。</p>
      <p>若 $L$ 不闭合，可补一条辅助线使之闭合，再用格林公式，最后减去辅助线上的积分。<b>若 $P,Q$ 在区域内某点无定义（如原点），需「挖洞」：用一个小圆把奇点挖去。</b></p>`,
      example: `求 $\\oint_L x\\,\\mathrm{d}y$，$L$ 为圆 $x^{2}+y^{2}=1$ 取正向。<br>$P=0$，$Q=x$，$Q_x-P_y=1$，故<br>$$\\oint_L x\\,\\mathrm{d}y=\\iint_D 1\\,\\mathrm{d}\\sigma=\\pi.$$`,
      pitfall: `忘记验证「$L$ 取正向」与「$P,Q$ 在 $D$ 内有一阶连续偏导」这两个前提。奇点未挖洞直接用格林公式会得出错误结果。`
    },
    {
      title: `路径无关与全微分求原函数`,
      level: `重点`,
      body: `<p>在单连通区域 $G$ 内，以下四条等价：① $\\int_L P\\mathrm{d}x+Q\\mathrm{d}y$ 与路径无关；② 沿 $G$ 内任意闭曲线积分为 $0$；③ $\\dfrac{\\partial P}{\\partial y}=\\dfrac{\\partial Q}{\\partial x}$；④ $P\\mathrm{d}x+Q\\mathrm{d}y$ 是某函数的全微分。</p>
      <p>若 $\\mathrm{d}u=P\\mathrm{d}x+Q\\mathrm{d}y$，则可用折线积分求 $u$：$u(x,y)=\\int_{x_0}^{x}P(t,y_0)\\mathrm{d}t+\\int_{y_0}^{y}Q(x,t)\\mathrm{d}t$。</p>
      <p>「单连通」不可忽略：$\\left(-\\dfrac{y}{x^{2}+y^{2}},\\dfrac{x}{x^{2}+y^{2}}\\right)$ 在挖去原点的区域满足 $P_y=Q_x$，但绕原点的闭曲线积分不为零。</p>`,
      example: `验证 $(2x+y)\\mathrm{d}x+(x+2y)\\mathrm{d}y$ 是某函数的全微分，并求 $u$。<br>$P_y=1=Q_x$，故与路径无关。沿折线 $(0,0)\\to(x,0)\\to(x,y)$：<br>$$u=\\int_0^x 2t\\,\\mathrm{d}t+\\int_0^y(x+2t)\\,\\mathrm{d}t=x^{2}+xy+y^{2}+C.$$`,
      pitfall: `只验证 $P_y=Q_x$ 就断言路径无关，忽略「单连通区域」这一条件，是典型的概念漏洞。`
    },
    {
      title: `第二类曲面积分与定向`,
      level: `难点`,
      body: `<p>$\\iint_\\Sigma P\\,\\mathrm{d}y\\mathrm{d}z+Q\\,\\mathrm{d}z\\mathrm{d}x+R\\,\\mathrm{d}x\\mathrm{d}y$ 中，曲面必须指定侧（法向量方向）。上侧取正、下侧取负；换侧变号。</p>
      <p>投影法：若 $\\Sigma:z=z(x,y)$ 取上侧，则 $\\mathrm{d}x\\mathrm{d}y$ 项化为 $\\iint_{D_{xy}}R(x,y,z(x,y))\\,\\mathrm{d}\\sigma$，另两项需分别投影到 $yOz$、$zOx$ 面，并注意各自的符号。</p>
      <p>更常用的做法是化为第一类：$\\iint_\\Sigma\\vec F\\cdot\\vec n\\,\\mathrm{d}S$，其中 $\\vec n$ 为单位法向量。或用高斯公式整体处理。</p>`,
      example: `求 $\\iint_\\Sigma z\\,\\mathrm{d}x\\mathrm{d}y$，$\\Sigma$ 为平面 $z=1$ 在 $x^{2}+y^{2}\\le1$ 上方的部分，取上侧。<br>$z=1$，$\\mathrm{d}x\\mathrm{d}y$ 项为 $\\iint_{D}1\\,\\mathrm{d}\\sigma=\\pi$。`,
      pitfall: `「取上侧」对应 $\\mathrm{d}x\\mathrm{d}y$ 取正号；若取下侧则变号。投影到不同坐标面时符号规则不同，容易混淆，建议统一转成第一类或高斯公式。`
    },
    {
      title: `高斯公式与斯托克斯公式`,
      level: `重点`,
      body: `<p><b>高斯公式</b>：$\\Omega$ 由闭曲面 $\\Sigma$（取外侧）围成，则</p>
      <p>$$\\oiint_\\Sigma P\\,\\mathrm{d}y\\mathrm{d}z+Q\\,\\mathrm{d}z\\mathrm{d}x+R\\,\\mathrm{d}x\\mathrm{d}y=\\iiint_\\Omega\\left(P_x+Q_y+R_z\\right)\\mathrm{d}V.$$</p>
      <p>它是「通量 = 散度的体积分」，也是格林公式在三维的推广。曲面不闭合时补面，奇点处挖小球。</p>
      <p><b>斯托克斯公式</b>：$\\oint_\\Gamma P\\mathrm{d}x+Q\\mathrm{d}y+R\\mathrm{d}z=\\iint_\\Sigma(\\nabla\\times\\vec F)\\cdot\\vec n\\,\\mathrm{d}S$，把空间闭曲线积分化为以它为边界的曲面积分，方向按右手法则匹配。</p>`,
      example: `求 $\\oiint_\\Sigma x\\,\\mathrm{d}y\\mathrm{d}z+y\\,\\mathrm{d}z\\mathrm{d}x+z\\,\\mathrm{d}x\\mathrm{d}y$，$\\Sigma$ 为单位球面外侧。<br>$P_x+Q_y+R_z=1+1+1=3$，故<br>$$\\text{原式}=3\\iiint_\\Omega\\mathrm{d}V=3\\cdot\\frac{4\\pi}{3}=4\\pi.$$`,
      pitfall: `高斯公式要求曲面闭合且取外侧。若给的是内侧，结果要变号；若不闭合，必须补面后再减去补面上的积分。`
    }
  ],

  formulas: [
    { name: `第一类曲线积分`, tex: `\\int_L f(x,y)\\,\\mathrm{d}s=\\int_\\alpha^\\beta f(x(t),y(t))\\sqrt{x'^{2}+y'^{2}}\\,\\mathrm{d}t`, note: `与方向无关，$\\alpha<\\beta$；$\\mathrm{d}s$ 为弧长微元。`, tags: [`第一类`] },
    { name: `第二类曲线积分`, tex: `\\int_L P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=\\int_\\alpha^\\beta\\left[Px'(t)+Qy'(t)\\right]\\mathrm{d}t`, note: `有方向，反向变号；$\\alpha,\\beta$ 对应起点与终点。`, tags: [`第二类`] },
    { name: `两类曲线积分的联系`, tex: `\\int_L P\\mathrm{d}x+Q\\mathrm{d}y=\\int_L(P\\cos\\alpha+Q\\cos\\beta)\\,\\mathrm{d}s`, note: `$(\\cos\\alpha,\\cos\\beta)$ 为曲线切向量的方向余弦。`, tags: [`联系`] },
    { name: `格林公式`, tex: `\\oint_L P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)\\mathrm{d}\\sigma`, note: `$L$ 取正向（逆时针），$P,Q$ 在 $D$ 上有一阶连续偏导。`, tags: [`格林`] },
    { name: `路径无关的条件`, tex: `\\frac{\\partial P}{\\partial y}=\\frac{\\partial Q}{\\partial x}\\ (\\text{单连通区域内})`, note: `等价于沿任意闭曲线积分为零，也等价于存在原函数。`, tags: [`路径无关`] },
    { name: `全微分求原函数`, tex: `u(x,y)=\\int_{x_0}^{x}P(t,y_0)\\mathrm{d}t+\\int_{y_0}^{y}Q(x,t)\\mathrm{d}t`, note: `沿折线积分，结果加任意常数。`, tags: [`路径无关`] },
    { name: `用曲线积分求面积`, tex: `A=\\frac12\\oint_L x\\,\\mathrm{d}y-y\\,\\mathrm{d}x`, note: `$L$ 为区域边界取正向。`, tags: [`格林`, `应用`] },
    { name: `第一类曲面积分`, tex: `\\iint_\\Sigma f(x,y,z)\\,\\mathrm{d}S=\\iint_{D_{xy}}f(x,y,z(x,y))\\sqrt{1+z_x^{2}+z_y^{2}}\\,\\mathrm{d}\\sigma`, note: `与侧无关；$\\mathrm{d}S$ 为面积微元。`, tags: [`第一类`] },
    { name: `第二类曲面积分`, tex: `\\iint_\\Sigma R\\,\\mathrm{d}x\\mathrm{d}y=\\pm\\iint_{D_{xy}}R(x,y,z(x,y))\\,\\mathrm{d}\\sigma`, note: `上侧取正、下侧取负；另两项需投影到相应坐标面。`, tags: [`第二类`] },
    { name: `高斯公式`, tex: `\\oiint_\\Sigma P\\,\\mathrm{d}y\\mathrm{d}z+Q\\,\\mathrm{d}z\\mathrm{d}x+R\\,\\mathrm{d}x\\mathrm{d}y=\\iiint_\\Omega\\left(P_x+Q_y+R_z\\right)\\mathrm{d}V`, note: `$\\Sigma$ 为闭曲面取外侧。`, tags: [`高斯`] },
    { name: `斯托克斯公式`, tex: `\\oint_\\Gamma P\\mathrm{d}x+Q\\mathrm{d}y+R\\mathrm{d}z=\\iint_\\Sigma\\begin{vmatrix}\\mathrm{d}y\\mathrm{d}z&\\mathrm{d}z\\mathrm{d}x&\\mathrm{d}x\\mathrm{d}y\\\\ \\partial_x&\\partial_y&\\partial_z\\\\ P&Q&R\\end{vmatrix}`, note: `$\\Gamma$ 与 $\\Sigma$ 的方向按右手法则匹配。`, tags: [`斯托克斯`] }
  ],

  exercises: [
    {
      id: `9-1`, type: `fill`, tag: `格林公式`, hint: `填含 π 的表达式`,
      stem: `设 $L$ 为圆 $x^{2}+y^{2}=1$ 取正向，则 $\\oint_L x\\,\\mathrm{d}y-y\\,\\mathrm{d}x=$ ________`,
      answer: [`2π`, `2pi`],
      solution: `<p class="step">$P=-y$，$Q=x$，则 $Q_x=1$，$P_y=-1$，$Q_x-P_y=2$。</p>
      <p class="step">由格林公式：</p>
      <p class="step">$$\\oint_L x\\mathrm{d}y-y\\mathrm{d}x=\\iint_D 2\\,\\mathrm{d}\\sigma=2\\pi.$$</p>
      <p class="step">也可直接用面积公式 $A=\\dfrac12\\oint x\\mathrm{d}y-y\\mathrm{d}x$：积分值 $=2A=2\\pi$。</p>`
    },
    {
      id: `9-2`, type: `choice`, tag: `第一类`,
      stem: `设 $L$ 为从 $(0,0)$ 到 $(2,0)$ 的直线段，则 $\\int_L 1\\,\\mathrm{d}s=$`,
      options: [`$0$`, `$1$`, `$2$`, `$4$`],
      answer: 2,
      solution: `<p class="step">$\\int_L 1\\,\\mathrm{d}s$ 就是曲线的弧长。</p>
      <p class="step">线段长度为 $2$，故积分为 $2$。参数化验证：$x=t,y=0$，$\\mathrm{d}s=\\mathrm{d}t$，$\\int_0^2\\mathrm{d}t=2$。</p>`
    },
    {
      id: `9-3`, type: `choice`, tag: `格林公式`,
      stem: `设 $L$ 为圆 $x^{2}+y^{2}=1$ 取正向，则 $\\oint_L x\\,\\mathrm{d}y=$`,
      options: [`$0$`, `$\\dfrac{\\pi}{2}$`, `$\\pi$`, `$2\\pi$`],
      answer: 2,
      solution: `<p class="step">$P=0$，$Q=x$，故 $Q_x-P_y=1-0=1$。</p>
      <p class="step">由格林公式：</p>
      <p class="step">$$\\oint_L x\\,\\mathrm{d}y=\\iint_D 1\\,\\mathrm{d}\\sigma=\\pi.$$</p>
      <p class="step">也可参数化：$x=\\cos t$，$y=\\sin t$，$\\mathrm{d}y=\\cos t\\,\\mathrm{d}t$，得 $\\int_0^{2\\pi}\\cos^{2}t\\,\\mathrm{d}t=\\pi$。</p>`
    },
    {
      id: `9-4`, type: `judge`, tag: `方向`,
      stem: `第二类曲线积分改变曲线的方向，积分值变号。`,
      answer: true,
      solution: `<p class="step">正确。第二类曲线积分是对坐标的积分，方向是定义的一部分：</p>
      <p class="step">$$\\int_{AB}P\\mathrm{d}x+Q\\mathrm{d}y=-\\int_{BA}P\\mathrm{d}x+Q\\mathrm{d}y.$$</p>
      <p class="step">而第一类曲线积分（对弧长）与方向无关：$\\int_{AB}f\\,\\mathrm{d}s=\\int_{BA}f\\,\\mathrm{d}s$。</p>`
    },
    {
      id: `9-5`, type: `choice`, tag: `路径无关`,
      stem: `在单连通区域内，曲线积分 $\\int_L P\\mathrm{d}x+Q\\mathrm{d}y$ 与路径无关的充要条件是`,
      options: [`$P_x=Q_y$`, `$P_y=Q_x$`, `$P=Q$`, `$P_x+Q_y=0$`],
      answer: 1,
      solution: `<p class="step">充要条件是 $\\dfrac{\\partial P}{\\partial y}=\\dfrac{\\partial Q}{\\partial x}$ 在区域内恒成立。</p>
      <p class="step">此时存在函数 $u$ 使 $\\mathrm{d}u=P\\mathrm{d}x+Q\\mathrm{d}y$，积分只与起点、终点有关：</p>
      <p class="step">$$\\int_A^B P\\mathrm{d}x+Q\\mathrm{d}y=u(B)-u(A).$$</p>
      <p class="step">注意 $P_y=Q_x$ 与 $P_x=Q_y$ 是两回事，不能写反。</p>`
    },
    {
      id: `9-6`, type: `fill`, tag: `高斯公式`, hint: `填含 π 的表达式`,
      stem: `设 $\\Sigma$ 为单位球面取外侧，则 $\\oiint_\\Sigma x\\,\\mathrm{d}y\\mathrm{d}z+y\\,\\mathrm{d}z\\mathrm{d}x+z\\,\\mathrm{d}x\\mathrm{d}y=$ ________`,
      answer: [`4π`, `4pi`],
      solution: `<p class="step">$P=x$，$Q=y$，$R=z$，$P_x+Q_y+R_z=3$。</p>
      <p class="step">由高斯公式：</p>
      <p class="step">$$\\oiint_\\Sigma =3\\iiint_\\Omega\\mathrm{d}V=3\\cdot\\frac{4\\pi}{3}=4\\pi.$$</p>
      <p class="step">几何意义：位置向量场 $\\vec F=(x,y,z)$ 穿过单位球面的通量等于 $3$ 倍体积。</p>`
    },
    {
      id: `9-7`, type: `choice`, tag: `第一类曲面`,
      stem: `设 $\\Sigma$ 为球面 $x^{2}+y^{2}+z^{2}=1$，则 $\\iint_\\Sigma 1\\,\\mathrm{d}S=$`,
      options: [`$\\pi$`, `$2\\pi$`, `$4\\pi$`, `$\\dfrac{4\\pi}{3}$`],
      answer: 2,
      solution: `<p class="step">$\\iint_\\Sigma 1\\,\\mathrm{d}S$ 就是曲面面积。半径为 $1$ 的球面面积</p>
      <p class="step">$$S=4\\pi R^{2}=4\\pi.$$</p>
      <p class="step">注意与球的体积 $\\dfrac{4\\pi}{3}$ 区分：第一类曲面积分给的是面积，三重积分给的是体积。</p>`
    }
  ]
});
