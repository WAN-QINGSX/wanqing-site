/* 第 7 章 多元函数微分法及其应用 */
(window.HG = window.HG || { chapters: [] }).chapters.push({
  num: 7,
  title: `多元函数微分法及其应用`,
  brief: `偏导数、全微分、链式法则、梯度与条件极值`,
  intro: `多元函数把「一个变量决定一个值」扩展为「多个变量共同决定一个值」。本章先建立多元极限与连续的概念，再定义偏导数与全微分，重点掌握复合函数与隐函数的求导法则，然后用于空间曲线、曲面的切线与切平面，最后讨论方向导数、梯度与条件极值。`,
  hours: 20,
  advice: `多元的难点在「变量之间的关系」。做题前先画变量关系图（谁是谁的函数），再决定用偏导还是全导。全微分与可微性的判定要背清「偏导连续 ⇒ 可微 ⇒ 偏导存在」这条链，并记住反例。`,

  sections: [
    { no: `7.1`, title: `多元函数的基本概念`, brief: `平面点集、多元函数、二重极限、多元函数的连续性。` },
    { no: `7.2`, title: `偏导数`, brief: `偏导数定义与计算、高阶偏导数。` },
    { no: `7.3`, title: `全微分`, brief: `全微分定义、可微的必要与充分条件、近似计算。` },
    { no: `7.4`, title: `多元复合函数的微分法`, brief: `链式法则、变量关系图、全微分形式不变性。` },
    { no: `7.5`, title: `隐函数的微分法`, brief: `一个方程与方程组确定的隐函数求导。` },
    { no: `7.6`, title: `多元微分学在几何上的应用`, brief: `空间曲线的切线与法平面、曲面的切平面与法线。` },
    { no: `7.7`, title: `方向导数与梯度`, brief: `方向导数的定义与计算、梯度的意义。` },
    { no: `7.8`, title: `多元函数的极值`, brief: `无条件极值、条件极值与拉格朗日乘数法。` }
  ],

  structure: {
    title: `多元函数微分法及其应用`,
    branches: [
      { title: `基本概念`, leaves: [`平面点集 · 邻域`, `二重极限（路径无关）`, `连续`] },
      { title: `微分`, leaves: [`偏导数`, `高阶偏导数`, `全微分`, `可微的判定`] },
      { title: `求导法则`, leaves: [`复合函数链式法则`, `隐函数求导`, `全微分形式不变性`] },
      { title: `几何应用`, leaves: [`曲线切线与法平面`, `曲面切平面与法线`] },
      { title: `方向与极值`, leaves: [`方向导数`, `梯度`, `无条件极值`, `拉格朗日乘数法`] }
    ],
    note: `与一元的最大差别：偏导存在推不出连续，更推不出可微；多元极限要求「沿任意路径」都趋于同一值。`
  },

  keypoints: [
    {
      title: `二重极限与连续：路径必须任意`,
      level: `难点`,
      body: `<p>$\\lim\\limits_{(x,y)\\to(x_0,y_0)}f(x,y)=A$ 要求点 $(x,y)$ 以<b>任意方式</b>趋于 $(x_0,y_0)$ 时 $f$ 都趋于 $A$。因此，若能找到两条路径给出不同极限，即可断定极限不存在。</p>
      <p>常用路径：沿坐标轴（$y=0$ 或 $x=0$）、沿直线 $y=kx$、沿抛物线 $y=kx^{2}$。例如 $f=\\dfrac{xy}{x^{2}+y^{2}}$ 沿 $y=kx$ 趋于 $\\dfrac{k}{1+k^{2}}$，随 $k$ 变化，故极限不存在。</p>
      <p>多元函数连续的定义与一元相同：$\\lim f=f(x_0,y_0)$。但要注意：<b>偏导数存在不能推出连续</b>，这与一元情形完全不同。</p>`,
      example: `讨论 $f(x,y)=\\dfrac{xy}{x^{2}+y^{2}}$ 在 $(0,0)$ 处的极限。<br>沿 $y=kx$：$f=\\dfrac{kx^{2}}{x^{2}(1+k^{2})}=\\dfrac{k}{1+k^{2}}$，随 $k$ 改变，故极限不存在。`,
      pitfall: `只验证一条路径（如先令 $y=0$ 再令 $x=0$）就断言极限存在，是最典型的错误。除非能给出「任意路径」的统一估计（如夹逼），否则必须怀疑。`
    },
    {
      title: `偏导数、全微分与可微性`,
      level: `重点`,
      body: `<p>偏导数 $f_x$ 是把 $y$ 固定、只对 $x$ 求导，几何上表示曲面被平面 $y=y_0$ 截出的曲线在该点的切线斜率。</p>
      <p>全微分 $\\mathrm{d}z=f_x\\,\\mathrm{d}x+f_y\\,\\mathrm{d}y$ 存在，等价于 $\\Delta z=f_x\\Delta x+f_y\\Delta y+o(\\rho)$，其中 $\\rho=\\sqrt{\\Delta x^{2}+\\Delta y^{2}}$。</p>
      <p>关系链：<b>偏导数连续 ⇒ 可微 ⇒ 连续且偏导数存在</b>。反之均不成立。判断可微的标准步骤：先算 $f_x,f_y$（尤其分界点要用定义），再验证 $\\lim\\limits_{\\rho\\to0}\\dfrac{\\Delta z-f_x\\Delta x-f_y\\Delta y}{\\rho}=0$。</p>`,
      example: `设 $z=x^{2}y+e^{xy}$，求 $\\mathrm{d}z$。<br>$z_x=2xy+ye^{xy}$，$z_y=x^{2}+xe^{xy}$，故<br>$$\\mathrm{d}z=\\left(2xy+ye^{xy}\\right)\\mathrm{d}x+\\left(x^{2}+xe^{xy}\\right)\\mathrm{d}y.$$`,
      pitfall: `把「偏导数存在」当作「可微」。经典反例 $f=\\dfrac{xy}{\\sqrt{x^{2}+y^{2}}}$（补充 $f(0,0)=0$）在原点偏导都为 $0$，但不可微。`
    },
    {
      title: `复合函数求导：先画变量关系图`,
      level: `重点`,
      body: `<p>设 $z=f(u,v)$，$u=u(x,y)$，$v=v(x,y)$，则 $\\dfrac{\\partial z}{\\partial x}=\\dfrac{\\partial f}{\\partial u}\\dfrac{\\partial u}{\\partial x}+\\dfrac{\\partial f}{\\partial v}\\dfrac{\\partial v}{\\partial x}$。规则：<b>有几条路径到 $x$，就有几项相加；每条路径上逐段相乘</b>。</p>
      <p>若 $z=f(u,v)$ 而 $u,v$ 都是一元函数 $u=u(t),v=v(t)$，则 $z$ 对 $t$ 的导数是<b>全导数</b>：$\\dfrac{\\mathrm{d}z}{\\mathrm{d}t}=f_u u'+f_v v'$，用 $\\mathrm{d}$ 而不是 $\\partial$。</p>
      <p>抽象函数求二阶偏导时，注意 $f_u,f_v$ 仍是 $u,v$ 的函数，对 $x$ 再求导还要用一次链式法则。</p>`,
      example: `设 $z=f(x^{2}y,\\ xy^{2})$，求 $z_x$。<br>令 $u=x^{2}y$，$v=xy^{2}$，则<br>$$z_x=f_u\\cdot 2xy+f_v\\cdot y^{2}.$$<br>其中 $f_u,f_v$ 仍在 $(u,v)$ 处取值。`,
      pitfall: `抽象函数二阶导时把 $f_u$ 当成常数。实际上 $\\dfrac{\\partial}{\\partial x}f_u=f_{uu}u_x+f_{uv}v_x$，还要再走一遍链式法则。`
    },
    {
      title: `隐函数求导：公式与直接法`,
      level: `重点`,
      body: `<p>由 $F(x,y,z)=0$ 确定 $z=z(x,y)$，若 $F_z\\ne0$，则</p>
      <p>$$\\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z},\\qquad \\frac{\\partial z}{\\partial y}=-\\frac{F_y}{F_z}.$$</p>
      <p>也可以直接两边对 $x$ 求偏导（把 $z$ 看作 $x,y$ 的函数），再解出 $z_x$。两种方法结果一致，公式法更快但要记牢负号。</p>
      <p>方程组情形（如 $F(x,y,u,v)=0$，$G(x,y,u,v)=0$ 确定 $u,v$）用雅可比行列式，或对两个方程分别求偏导后解线性方程组。</p>`,
      example: `设 $x^{2}+y^{2}+z^{2}=1$，求 $z_x$。<br>令 $F=x^{2}+y^{2}+z^{2}-1$，$F_x=2x$，$F_z=2z$，故 $z_x=-\\dfrac{x}{z}$。`,
      pitfall: `公式中的负号最容易漏；另外要确认 $F_z\\ne0$，否则该点不能确定隐函数。求二阶导时别忘了 $z$ 仍是 $x,y$ 的函数。`
    },
    {
      title: `方向导数与梯度`,
      level: `重点`,
      body: `<p>方向导数 $\\dfrac{\\partial f}{\\partial l}=f_x\\cos\\alpha+f_y\\cos\\beta$，其中 $(\\cos\\alpha,\\cos\\beta)$ 是方向 $l$ 的单位向量。它表示沿该方向的变化率。</p>
      <p>梯度 $\\operatorname{grad}f=(f_x,f_y)$ 是一个向量：它的方向是函数增长最快的方向，模是最大变化率。因此 $\\dfrac{\\partial f}{\\partial l}\\le|\\operatorname{grad}f|$，等号在 $l$ 与梯度同向时成立。</p>
      <p>梯度与等值线（等值面）垂直，这一性质在几何与优化中都很常用。</p>`,
      example: `设 $f(x,y)=x^{2}+y^{2}$，求在点 $(1,1)$ 处沿方向 $\\vec l=(1,0)$ 的方向导数。<br>$\\nabla f=(2x,2y)=(2,2)$，$\\vec l$ 的单位向量为 $(1,0)$，故方向导数为 $2$。沿梯度方向则为 $|\\nabla f|=2\\sqrt2$，是最大变化率。`,
      pitfall: `方向导数公式中的方向向量必须是<b>单位向量</b>，直接用 $(1,1)$ 会算大 $\\sqrt2$ 倍。`
    },
    {
      title: `极值与拉格朗日乘数法`,
      level: `难点`,
      body: `<p><b>无条件极值</b>：必要条件 $f_x=f_y=0$（驻点）。充分条件：令 $A=f_{xx}$，$B=f_{xy}$，$C=f_{yy}$，则 $AC-B^{2}>0$ 时有极值（$A>0$ 极小、$A<0$ 极大）；$AC-B^{2}<0$ 时无极值；$=0$ 时需另作判断。</p>
      <p><b>条件极值</b>：求 $f(x,y)$ 在约束 $\\varphi(x,y)=0$ 下的极值，构造 $L=f+\\lambda\\varphi$，解方程组 $L_x=L_y=L_\\lambda=0$。多个约束就引入多个乘数。</p>
      <p>应用问题中通常只需比较各候选点的函数值，不必逐一判定极大极小。</p>`,
      example: `求 $f(x,y)=x^{2}+y^{2}-2x$ 的极值。<br>$f_x=2x-2=0$，$f_y=2y=0$，得驻点 $(1,0)$。$A=2,B=0,C=2$，$AC-B^{2}=4>0$ 且 $A>0$，故为极小值 $f(1,0)=-1$。`,
      pitfall: `忘记检验 $AC-B^{2}$ 就断言极值；条件极值中把约束方程写错（如把 $x+y=1$ 写成 $x+y$）会导致乘数法失效。`
    }
  ],

  formulas: [
    { name: `全微分`, tex: `\\mathrm{d}z=\\frac{\\partial z}{\\partial x}\\mathrm{d}x+\\frac{\\partial z}{\\partial y}\\mathrm{d}y`, note: `可微的等价说法：$\\Delta z=f_x\\Delta x+f_y\\Delta y+o(\\rho)$。`, tags: [`全微分`] },
    { name: `可微的必要条件`, tex: `f\\ \\text{在}\\ P_0\\ \\text{可微}\\ \\Rightarrow\\ f_x(P_0),\\ f_y(P_0)\\ \\text{存在且}\\ f\\ \\text{连续}`, note: `反之不成立。`, tags: [`可微`] },
    { name: `可微的充分条件`, tex: `f_x,\\ f_y\\ \\text{在}\\ P_0\\ \\text{的某邻域内存在且连续}\\ \\Rightarrow\\ f\\ \\text{在}\\ P_0\\ \\text{可微}`, note: `考试中常用这条判断可微。`, tags: [`可微`] },
    { name: `复合函数链式法则`, tex: `\\frac{\\partial z}{\\partial x}=\\frac{\\partial z}{\\partial u}\\frac{\\partial u}{\\partial x}+\\frac{\\partial z}{\\partial v}\\frac{\\partial v}{\\partial x}`, note: `有几条路径就有几项；抽象函数二阶导要继续用链式法则。`, tags: [`链式法则`] },
    { name: `全导数`, tex: `z=f(u,v),\\ u=u(t),\\ v=v(t)\\ \\Rightarrow\\ \\frac{\\mathrm{d}z}{\\mathrm{d}t}=f_u u'+f_v v'`, note: `一元复合用 $\\mathrm{d}$，多元偏导用 $\\partial$。`, tags: [`链式法则`] },
    { name: `隐函数求导`, tex: `F(x,y,z)=0,\\ F_z\\ne0\\ \\Rightarrow\\ z_x=-\\frac{F_x}{F_z},\\quad z_y=-\\frac{F_y}{F_z}`, note: `负号不可漏；也可两边直接求偏导。`, tags: [`隐函数`] },
    { name: `方向导数`, tex: `\\frac{\\partial f}{\\partial l}=f_x\\cos\\alpha+f_y\\cos\\beta`, note: `$(\\cos\\alpha,\\cos\\beta)$ 为方向的单位向量。`, tags: [`方向导数`] },
    { name: `梯度`, tex: `\\operatorname{grad}f=\\nabla f=(f_x,f_y),\\qquad \\left|\\nabla f\\right|=\\sqrt{f_x^{2}+f_y^{2}}`, note: `方向为增长最快方向，模为最大变化率。`, tags: [`梯度`] },
    { name: `极值的充分条件`, tex: `A=f_{xx},\\ B=f_{xy},\\ C=f_{yy}:\\quad AC-B^{2}>0\\Rightarrow\\text{有极值}`, note: `$A>0$ 极小，$A<0$ 极大；$AC-B^{2}<0$ 无极值。`, tags: [`极值`] },
    { name: `拉格朗日乘数法`, tex: `L=f(x,y)+\\lambda\\varphi(x,y),\\quad L_x=L_y=L_\\lambda=0`, note: `约束 $\\varphi=0$；多个约束引入多个乘数。`, tags: [`条件极值`] },
    { name: `空间曲线的切线`, tex: `\\frac{x-x_0}{x'(t_0)}=\\frac{y-y_0}{y'(t_0)}=\\frac{z-z_0}{z'(t_0)}`, note: `切向量为 $(x',y',z')$；法平面与之垂直。`, tags: [`几何应用`] },
    { name: `曲面的切平面`, tex: `F_x(P_0)(x-x_0)+F_y(P_0)(y-y_0)+F_z(P_0)(z-z_0)=0`, note: `法向量 $\\nabla F(P_0)$；$z=f(x,y)$ 时法向量为 $(f_x,f_y,-1)$。`, tags: [`几何应用`] }
  ],

  exercises: [
    {
      id: `7-1`, type: `fill`, tag: `偏导数`, hint: `填数值`,
      stem: `设 $z=x^{2}y$，则 $\\left.z_x\\right|_{(1,2)}=$ ________`,
      answer: [`4`],
      solution: `<p class="step">对 $x$ 求偏导时把 $y$ 当常数：$z_x=2xy$。</p>
      <p class="step">代入 $(x,y)=(1,2)$ 得 $z_x=2\\cdot1\\cdot2=4$。</p>
      <p class="step">相应地 $z_y=x^{2}=1$。偏导数的几何意义是沿坐标轴方向的切线斜率。</p>`
    },
    {
      id: `7-2`, type: `choice`, tag: `全微分`,
      stem: `设 $z=e^{xy}$，则 $\\mathrm{d}z=$`,
      options: [`$e^{xy}(y\\,\\mathrm{d}x+x\\,\\mathrm{d}y)$`, `$e^{xy}(x\\,\\mathrm{d}x+y\\,\\mathrm{d}y)$`, `$e^{xy}\\,\\mathrm{d}x\\mathrm{d}y$`, `$e^{xy}(\\mathrm{d}x+\\mathrm{d}y)$`],
      answer: 0,
      solution: `<p class="step">$z_x=e^{xy}\\cdot y$，$z_y=e^{xy}\\cdot x$。</p>
      <p class="step">$$\\mathrm{d}z=z_x\\mathrm{d}x+z_y\\mathrm{d}y=e^{xy}\\left(y\\,\\mathrm{d}x+x\\,\\mathrm{d}y\\right).$$</p>
      <p class="step">可用全微分形式不变性验证：$\\mathrm{d}(xy)=y\\mathrm{d}x+x\\mathrm{d}y$，故 $\\mathrm{d}e^{xy}=e^{xy}\\mathrm{d}(xy)$。</p>`
    },
    {
      id: `7-3`, type: `fill`, tag: `隐函数`, hint: `填表达式，如 -x/z`,
      stem: `由 $x^{2}+y^{2}+z^{2}=1$ 确定 $z=z(x,y)$，则 $\\dfrac{\\partial z}{\\partial x}=$ ________`,
      answer: [`-x/z`, `-x/z `],
      solution: `<p class="step">令 $F=x^{2}+y^{2}+z^{2}-1$，则 $F_x=2x$，$F_z=2z$。</p>
      <p class="step">$$\\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z}=-\\frac{2x}{2z}=-\\frac{x}{z}.$$</p>
      <p class="step">也可两边对 $x$ 求偏导：$2x+2zz_x=0$，同样得 $z_x=-\\dfrac{x}{z}$。</p>`
    },
    {
      id: `7-4`, type: `choice`, tag: `梯度`,
      stem: `函数 $f(x,y)=x^{2}+y^{2}$ 在点 $(1,1)$ 处的梯度为`,
      options: [`$(2,2)$`, `$(1,1)$`, `$(2,0)$`, `$(0,2)$`],
      answer: 0,
      solution: `<p class="step">$f_x=2x$，$f_y=2y$，在 $(1,1)$ 处均为 $2$。</p>
      <p class="step">故 $\\nabla f(1,1)=(2,2)$，其模为 $2\\sqrt2$，即该点处方向导数的最大值。</p>
      <p class="step">梯度方向 $(1,1)$ 正是函数增长最快的方向（沿射线 $y=x$ 远离原点）。</p>`
    },
    {
      id: `7-5`, type: `choice`, tag: `方向导数`,
      stem: `$f(x,y)=x^{2}+y^{2}$ 在点 $(1,1)$ 处方向导数的最大值为`,
      options: [`$2$`, `$\\sqrt2$`, `$2\\sqrt2$`, `$4$`],
      answer: 2,
      solution: `<p class="step">方向导数的最大值等于梯度的模：</p>
      <p class="step">$$\\left|\\nabla f(1,1)\\right|=\\sqrt{2^{2}+2^{2}}=2\\sqrt2.$$</p>
      <p class="step">取到最大值的条件是方向 $l$ 与梯度同向，即沿 $(1,1)$ 方向。</p>`
    },
    {
      id: `7-6`, type: `choice`, tag: `极值`,
      stem: `$f(x,y)=x^{2}+y^{2}-2x$ 的极小值为`,
      options: [`$-1$`, `$0$`, `$1$`, `$-2$`],
      answer: 0,
      solution: `<p class="step">$f_x=2x-2=0$，$f_y=2y=0$，得驻点 $(1,0)$。</p>
      <p class="step">$A=f_{xx}=2$，$B=f_{xy}=0$，$C=f_{yy}=2$，$AC-B^{2}=4>0$ 且 $A>0$，故为极小值点。</p>
      <p class="step">$$f(1,0)=1+0-2=-1.$$</p>
      <p class="step">配方也可看出：$f=(x-1)^{2}+y^{2}-1\\ge-1$。</p>`
    },
    {
      id: `7-7`, type: `judge`, tag: `概念辨析`,
      stem: `若 $f(x,y)$ 在点 $P_0$ 处偏导数都存在，则 $f$ 在 $P_0$ 处可微。`,
      answer: false,
      solution: `<p class="step">不正确。偏导数存在只保证沿坐标轴方向的变化率存在，不能保证沿任意方向线性逼近。</p>
      <p class="step">反例：$f(x,y)=\\dfrac{xy}{\\sqrt{x^{2}+y^{2}}}$（$f(0,0)=0$）。可算得 $f_x(0,0)=f_y(0,0)=0$，但</p>
      <p class="step">$$\\frac{f(x,y)-0}{\\sqrt{x^{2}+y^{2}}}=\\frac{xy}{x^{2}+y^{2}}$$</p>
      <p class="step">沿 $y=x$ 趋于 $\\dfrac12\\ne0$，故不可微。</p>`
    },
    {
      id: `7-8`, type: `choice`, tag: `切平面`,
      stem: `曲面 $z=x^{2}+y^{2}$ 在点 $(1,1,2)$ 处的法向量为`,
      options: [`$(2,2,-1)$`, `$(2,2,1)$`, `$(1,1,2)$`, `$(-2,-2,1)$`],
      answer: 0,
      solution: `<p class="step">令 $F=x^{2}+y^{2}-z=0$，则 $\\nabla F=(2x,2y,-1)$。</p>
      <p class="step">在 $(1,1,2)$ 处法向量为 $(2,2,-1)$。</p>
      <p class="step">切平面：$2(x-1)+2(y-1)-(z-2)=0$，即 $2x+2y-z=2$。也可用 $z=f(x,y)$ 的法向量 $(f_x,f_y,-1)$ 直接写出。</p>`
    }
  ]
});
