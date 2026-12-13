/* 第 6 章 空间解析几何初步 */
(window.HG = window.HG || { chapters: [] }).chapters.push({
  num: 6,
  title: `空间解析几何初步`,
  brief: `向量运算、平面与直线方程、曲面与曲线`,
  intro: `本章为多元微积分准备几何语言。先从空间直角坐标与向量出发，用数量积、向量积、混合积把握夹角、面积与体积；再建立平面与直线的方程，讨论它们的位置关系；最后认识常见曲面（球面、柱面、旋转曲面、二次曲面）与空间曲线。`,
  hours: 14,
  advice: `重点在「用向量算几何」：判断垂直、求夹角、找法向量，都靠向量的三种乘积。平面与直线的方程不必死记，记住「点 + 法向量」「点 + 方向向量」就能现场写出来。`,

  sections: [
    { no: `6.1`, title: `空间直角坐标系`, brief: `点的坐标、两点间距离、八个卦限。` },
    { no: `6.2`, title: `向量代数`, brief: `向量的线性运算、坐标表示、投影、数量积、向量积、混合积。` },
    { no: `6.3`, title: `空间的平面与直线`, brief: `平面方程、直线方程、点线面位置关系、距离与夹角。` },
    { no: `6.4`, title: `空间的曲面与曲线`, brief: `曲面方程、常见曲面、二次曲面、空间曲线及其投影。` }
  ],

  structure: {
    title: `空间解析几何初步`,
    branches: [
      { title: `坐标与向量`, leaves: [`空间直角坐标`, `两点距离`, `向量线性运算`, `坐标表示与投影`] },
      { title: `向量的三种乘积`, leaves: [`数量积：夹角 · 投影`, `向量积：法向量 · 面积`, `混合积：体积 · 共面判定`] },
      { title: `平面与直线`, leaves: [`平面点法式`, `平面一般式`, `直线对称式 · 参数式`, `夹角 · 距离 · 位置关系`] },
      { title: `曲面与曲线`, leaves: [`球面`, `柱面`, `旋转曲面`, `二次曲面`, `曲线在坐标面的投影`] }
    ],
    note: `一条暗线：几何问题 → 向量代数。找法向量定平面，找方向向量定直线，找交线定曲线。`
  },

  keypoints: [
    {
      title: `三种向量乘积的几何意义`,
      level: `重点`,
      body: `<p><b>数量积</b> $\\vec a\\cdot\\vec b=|\\vec a||\\vec b|\\cos\\theta$，结果是数，用来算夹角与投影：$\\vec a\\cdot\\vec b=0$ 表示垂直。</p>
      <p><b>向量积</b> $\\vec a\\times\\vec b$，结果是向量，方向由右手法则确定，模等于以二者为邻边的平行四边形面积。它与两向量都垂直，所以是求平面法向量的利器：$\\vec a\\parallel\\vec b\\iff\\vec a\\times\\vec b=\\vec 0$。</p>
      <p><b>混合积</b> $[\\vec a\\,\\vec b\\,\\vec c]=(\\vec a\\times\\vec b)\\cdot\\vec c$，绝对值等于平行六面体体积；混合积为零表示三向量共面。四个点共面的判定就靠它。</p>`,
      example: `设 $\\vec a=(1,0,0)$，$\\vec b=(0,1,0)$，则 $\\vec a\\cdot\\vec b=0$（垂直），$\\vec a\\times\\vec b=(0,0,1)$，$|[\\vec a,\\vec b,\\vec c]|=1$（若 $\\vec c=(0,0,1)$，则为单位正方体体积）。`,
      pitfall: `数量积得数、向量积得向量，二者不能混淆。求平面方程时用法向量（向量积），求夹角时用数量积。`
    },
    {
      title: `平面方程：点法式是根本`,
      level: `重点`,
      body: `<p>过点 $M_0(x_0,y_0,z_0)$、以 $\\vec n=(A,B,C)$ 为法向量的平面：$A(x-x_0)+B(y-y_0)+C(z-z_0)=0$，展开即一般式 $Ax+By+Cz+D=0$。</p>
      <p>求平面方程的三种常见情形：① 已知三点——用两点作向量，叉乘得法向量；② 已知一点与一条直线——取直线上一点与方向向量，与已知点连线叉乘；③ 已知两平面——可用平面束 $F_1+\\lambda F_2=0$。</p>
      <p>截距式 $\\dfrac xa+\\dfrac yb+\\dfrac zc=1$ 中 $a,b,c$ 分别是三个坐标轴上的截距，便于快速作图。</p>`,
      example: `求过点 $A(1,0,0)$、$B(0,1,0)$、$C(0,0,1)$ 的平面。<br>$\\vec{AB}=(-1,1,0)$，$\\vec{AC}=(-1,0,1)$，$\\vec n=\\vec{AB}\\times\\vec{AC}=(1,1,1)$。<br>故平面为 $(x-1)+y+z=0$，即 $x+y+z=1$。`,
      pitfall: `法向量与平面垂直，不是平行；用三点求法向量时两个向量的起点必须相同。代入点求 $D$ 时符号容易错，写完把点代回去验证。`
    },
    {
      title: `直线方程与位置关系`,
      level: `重点`,
      body: `<p>过 $M_0$、方向向量 $\\vec s=(m,n,p)$ 的直线，对称式（点向式）为 $\\dfrac{x-x_0}{m}=\\dfrac{y-y_0}{n}=\\dfrac{z-z_0}{p}$，参数式为 $x=x_0+mt,\\ y=y_0+nt,\\ z=z_0+pt$。参数式在求交点、判断位置时更好用。</p>
      <p>位置关系判定：直线与平面——比较 $\\vec s$ 与 $\\vec n$，平行则 $\\vec s\\cdot\\vec n=0$，垂直则 $\\vec s\\parallel\\vec n$；两直线——先看方向向量是否平行，再看是否共面（混合积为零）。</p>
      <p>夹角公式：线线 $\\cos\\theta=\\dfrac{|\\vec s_1\\cdot\\vec s_2|}{|\\vec s_1||\\vec s_2|}$；线面 $\\sin\\theta=\\dfrac{|\\vec s\\cdot\\vec n|}{|\\vec s||\\vec n|}$（注意是正弦）。</p>`,
      example: `直线 $L:\\dfrac{x-1}{2}=\\dfrac{y}{1}=\\dfrac{z+1}{-1}$ 与平面 $\\Pi: x+y+z=0$ 的关系：<br>$\\vec s=(2,1,-1)$，$\\vec n=(1,1,1)$，$\\vec s\\cdot\\vec n=2+1-1=2\\ne0$，故相交；又 $\\vec s$ 与 $\\vec n$ 不成比例，不垂直。`,
      pitfall: `线面夹角用 $\\sin$ 而不是 $\\cos$，因为方向向量与法向量垂直时直线平行于平面、夹角为 $0$。求直线与平面的交点时用参数式最省事。`
    },
    {
      title: `曲面方程与旋转曲面`,
      level: `难点`,
      body: `<p>曲面方程 $F(x,y,z)=0$；柱面的特征是「缺一个变量」，如 $x^{2}+y^{2}=R^{2}$ 是母线平行于 $z$ 轴的圆柱面。</p>
      <p><b>旋转曲面</b>的写法：$yOz$ 面上的曲线 $f(y,z)=0$ 绕 $z$ 轴旋转，得 $f\\left(\\pm\\sqrt{x^{2}+y^{2}},\\ z\\right)=0$。口诀：<b>绕谁转，谁不变，另一个变量换成两变量平方和的平方根</b>。</p>
      <p>常见二次曲面：椭球面 $\\dfrac{x^{2}}{a^{2}}+\\dfrac{y^{2}}{b^{2}}+\\dfrac{z^{2}}{c^{2}}=1$；单叶双曲面、双叶双曲面；椭圆抛物面 $z=\\dfrac{x^{2}}{a^{2}}+\\dfrac{y^{2}}{b^{2}}$；锥面 $z^{2}=x^{2}+y^{2}$。识别方法是用截痕法：用坐标面去截，看截线是什么曲线。</p>`,
      example: `$yOz$ 面上的抛物线 $z=y^{2}$ 绕 $z$ 轴旋转，得旋转抛物面 $z=x^{2}+y^{2}$。<br>若把 $x^{2}+y^{2}=1$ 绕 $z$ 轴旋转，仍是 $x^{2}+y^{2}=1$（圆柱面）。`,
      pitfall: `旋转曲面方程中，被替换的是「与旋转轴垂直的平面内的那个变量」，不要替换旋转轴对应的变量。例如绕 $z$ 轴转时 $z$ 保持不变。`
    }
  ],

  formulas: [
    { name: `两点间距离`, tex: `d=\\sqrt{(x_2-x_1)^{2}+(y_2-y_1)^{2}+(z_2-z_1)^{2}}`, note: `向量 $\\vec{M_1M_2}$ 的模。`, tags: [`坐标`] },
    { name: `数量积`, tex: `\\vec a\\cdot\\vec b=|\\vec a||\\vec b|\\cos\\theta=a_xb_x+a_yb_y+a_zb_z`, note: `$\\vec a\\cdot\\vec b=0\\iff\\vec a\\perp\\vec b$；用于求夹角与投影。`, tags: [`向量`] },
    { name: `向量积`, tex: `\\vec a\\times\\vec b=\\begin{vmatrix}\\vec i&\\vec j&\\vec k\\\\ a_x&a_y&a_z\\\\ b_x&b_y&b_z\\end{vmatrix}`, note: `$|\\vec a\\times\\vec b|$ 为平行四边形面积；$\\vec a\\times\\vec b=\\vec0\\iff\\vec a\\parallel\\vec b$。`, tags: [`向量`] },
    { name: `混合积`, tex: `[\\vec a\\,\\vec b\\,\\vec c]=(\\vec a\\times\\vec b)\\cdot\\vec c=\\begin{vmatrix}a_x&a_y&a_z\\\\ b_x&b_y&b_z\\\\ c_x&c_y&c_z\\end{vmatrix}`, note: `绝对值为平行六面体体积；为零则三向量共面。`, tags: [`向量`] },
    { name: `平面方程（点法式）`, tex: `A(x-x_0)+B(y-y_0)+C(z-z_0)=0`, note: `$(A,B,C)$ 为法向量，$M_0(x_0,y_0,z_0)$ 为平面上一点。`, tags: [`平面`] },
    { name: `平面一般式与截距式`, tex: `Ax+By+Cz+D=0;\\qquad \\frac xa+\\frac yb+\\frac zc=1`, note: `截距式中 $a,b,c$ 为三个轴上的截距（均非零）。`, tags: [`平面`] },
    { name: `直线方程`, tex: `\\frac{x-x_0}{m}=\\frac{y-y_0}{n}=\\frac{z-z_0}{p};\\quad \\begin{cases}x=x_0+mt\\\\ y=y_0+nt\\\\ z=z_0+pt\\end{cases}`, note: `左为对称式，右为参数式；$(m,n,p)$ 是方向向量。`, tags: [`直线`] },
    { name: `夹角公式`, tex: `\\cos\\theta=\\frac{|\\vec s_1\\cdot\\vec s_2|}{|\\vec s_1||\\vec s_2|}\\ (\\text{线线});\\qquad \\sin\\theta=\\frac{|\\vec s\\cdot\\vec n|}{|\\vec s||\\vec n|}\\ (\\text{线面})`, note: `两平面夹角用两法向量，公式同线线。`, tags: [`夹角`] },
    { name: `点到平面的距离`, tex: `d=\\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^{2}+B^{2}+C^{2}}}`, note: `平面 $Ax+By+Cz+D=0$，点 $M_0(x_0,y_0,z_0)$。`, tags: [`距离`] },
    { name: `球面方程`, tex: `(x-x_0)^{2}+(y-y_0)^{2}+(z-z_0)^{2}=R^{2}`, note: `展开后形如 $x^{2}+y^{2}+z^{2}+Dx+Ey+Fz+G=0$。`, tags: [`曲面`] },
    { name: `旋转曲面`, tex: `f(y,z)=0\\ \\text{绕}\\ z\\ \\text{轴}\\ \\Rightarrow\\ f\\left(\\pm\\sqrt{x^{2}+y^{2}},z\\right)=0`, note: `绕谁转谁不变，另一变量换成 $\\sqrt{x^{2}+y^{2}}$。`, tags: [`曲面`] },
    { name: `常见二次曲面`, tex: `\\begin{aligned}\\text{椭球面}&:\\ \\frac{x^{2}}{a^{2}}+\\frac{y^{2}}{b^{2}}+\\frac{z^{2}}{c^{2}}=1\\\\ \\text{椭圆抛物面}&:\\ z=\\frac{x^{2}}{a^{2}}+\\frac{y^{2}}{b^{2}}\\\\ \\text{锥面}&:\\ z^{2}=x^{2}+y^{2}\\end{aligned}`, note: `识别用截痕法：与坐标面相交看截线类型。`, tags: [`曲面`] }
  ],

  exercises: [
    {
      id: `6-1`, type: `fill`, tag: `向量积`, hint: `填数值`,
      stem: `设 $\\vec a=(1,0,0)$，$\\vec b=(0,1,0)$，则 $|\\vec a\\times\\vec b|=$ ________`,
      answer: [`1`],
      solution: `<p class="step">$$\\vec a\\times\\vec b=\\begin{vmatrix}\\vec i&\\vec j&\\vec k\\\\ 1&0&0\\\\ 0&1&0\\end{vmatrix}=(0,0,1).$$</p>
      <p class="step">故 $|\\vec a\\times\\vec b|=1$，等于以 $\\vec a,\\vec b$ 为邻边的正方形面积。</p>`
    },
    {
      id: `6-2`, type: `choice`, tag: `平面方程`,
      stem: `过点 $(1,0,0)$ 且以 $\\vec n=(1,1,1)$ 为法向量的平面方程为`,
      options: [`$x+y+z=1$`, `$x+y+z=0$`, `$x-y+z=1$`, `$x+y-z=1$`],
      answer: 0,
      solution: `<p class="step">由点法式：</p>
      <p class="step">$$1\\cdot(x-1)+1\\cdot(y-0)+1\\cdot(z-0)=0,$$</p>
      <p class="step">展开得 $x+y+z=1$。验证：点 $(1,0,0)$ 代入左边为 $1$，成立。</p>`
    },
    {
      id: `6-3`, type: `choice`, tag: `距离`,
      stem: `点 $(1,2,3)$ 到平面 $x+y+z=0$ 的距离为`,
      options: [`$\\sqrt3$`, `$2\\sqrt3$`, `$6$`, `$\\dfrac{\\sqrt3}{3}$`],
      answer: 1,
      solution: `<p class="step">由点到平面距离公式，$A=B=C=1$，$D=0$：</p>
      <p class="step">$$d=\\frac{|1+2+3|}{\\sqrt{1+1+1}}=\\frac{6}{\\sqrt3}=2\\sqrt3.$$</p>
      <p class="step">故距离为 $2\\sqrt3\\approx3.46$。</p>`
    },
    {
      id: `6-4`, type: `judge`, tag: `垂直判定`,
      stem: `若 $\\vec a\\cdot\\vec b=0$，则 $\\vec a\\perp\\vec b$。`,
      answer: true,
      solution: `<p class="step">正确（约定非零向量）。由 $\\vec a\\cdot\\vec b=|\\vec a||\\vec b|\\cos\\theta=0$，且 $|\\vec a|,|\\vec b|\\ne0$，得 $\\cos\\theta=0$，故 $\\theta=\\dfrac{\\pi}{2}$，即两向量垂直。</p>
      <p class="step">若允许零向量，则零向量与任何向量数量积为零，但它没有确定方向，讨论垂直时通常排除。</p>`
    },
    {
      id: `6-5`, type: `fill`, tag: `球面`, hint: `填数值`,
      stem: `球面 $x^{2}+y^{2}+z^{2}=4$ 的半径为 ________`,
      answer: [`2`],
      solution: `<p class="step">标准形为 $(x-0)^{2}+(y-0)^{2}+(z-0)^{2}=2^{2}$，球心在原点，半径 $R=2$。</p>
      <p class="step">一般式 $x^{2}+y^{2}+z^{2}+Dx+Ey+Fz+G=0$ 配方后即可读出球心与半径。</p>`
    },
    {
      id: `6-6`, type: `choice`, tag: `直线`,
      stem: `直线 $\\dfrac{x-1}{2}=\\dfrac{y}{1}=\\dfrac{z+1}{-1}$ 的方向向量为`,
      options: [`$(2,1,-1)$`, `$(1,0,-1)$`, `$(-2,1,1)$`, `$(2,-1,1)$`],
      answer: 0,
      solution: `<p class="step">对称式 $\\dfrac{x-x_0}{m}=\\dfrac{y-y_0}{n}=\\dfrac{z-z_0}{p}$ 中，分母即为方向向量的分量。</p>
      <p class="step">故 $\\vec s=(2,1,-1)$，直线过点 $(1,0,-1)$。方向向量可以任意伸缩，$(4,2,-2)$ 也是同一方向。</p>`
    },
    {
      id: `6-7`, type: `judge`, tag: `平行判定`,
      stem: `两非零向量平行，当且仅当它们的向量积为零向量。`,
      answer: true,
      solution: `<p class="step">正确。若 $\\vec a\\parallel\\vec b$，则夹角为 $0$ 或 $\\pi$，$|\\vec a\\times\\vec b|=|\\vec a||\\vec b|\\sin\\theta=0$，故向量积为零向量。</p>
      <p class="step">反之，若 $\\vec a\\times\\vec b=\\vec0$ 且二者非零，则 $\\sin\\theta=0$，故平行。</p>`
    },
    {
      id: `6-8`, type: `fill`, tag: `截距`, hint: `填数值`,
      stem: `平面 $\\dfrac{x}{2}+\\dfrac{y}{3}+z=1$ 在 $x$ 轴上的截距为 ________`,
      answer: [`2`],
      solution: `<p class="step">令 $y=z=0$，得 $\\dfrac{x}{2}=1$，即 $x=2$。</p>
      <p class="step">所以 $x$ 轴截距为 $2$；同理 $y$ 轴截距为 $3$，$z$ 轴截距为 $1$。</p>`
    }
  ]
});
