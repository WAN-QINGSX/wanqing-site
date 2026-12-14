/* 第 6 章 储能元件 */
(window.DL = window.DL || { chapters: [] }).chapters.push({
  num: 6,
  title: '储能元件',
  brief: '电容与电感的伏安关系、储能公式、串并联等效与「状态不能突变」',
  intro: '前面几章的元件都只消耗或提供能量，本章引入两类<b>储能元件</b>：电容储存电场能量，电感储存磁场能量。它们的特点是电压与电流之间是微分或积分关系，因此电路方程从代数方程变成微分方程，这正是动态电路分析的起点。同时要牢牢记住两条「不能突变」的规律：电容电压不能突变、电感电流不能突变。',
  hours: 8,
  advice: '把电容和电感的 VAR 写成「积分形式」和「微分形式」两种，并记清哪个量不能突变。串并联等效公式可以用「电容与电导对偶、电感与电阻同构」来记忆：电感串并联与电阻相同，电容串并联与电阻相反。',

  sections: [
    { no: '6.1', title: '电容元件', brief: '$q=Cu$、$i=C\\,\\mathrm{d}u/\\mathrm{d}t$、储能 $w=\\frac12Cu^2$，电容电压不能突变。' },
    { no: '6.2', title: '电感元件', brief: '$\\psi=Li$、$u=L\\,\\mathrm{d}i/\\mathrm{d}t$、储能 $w=\\frac12Li^2$，电感电流不能突变。' },
    { no: '6.3', title: '电容、电感元件的串联与并联', brief: '等效电容与等效电感的串并联公式。' }
  ],

  structure: {
    title: '储能元件',
    branches: [
      { title: '电容元件', leaves: ['电荷 $q=Cu$', '$i=C\\,\\mathrm{d}u/\\mathrm{d}t$', '$u=\\frac1C\\int i\\,\\mathrm{d}t+u(0)$', '储能 $w=\\frac12Cu^{2}$', '电压不能突变'] },
      { title: '电感元件', leaves: ['磁链 $\\psi=Li$', '$u=L\\,\\mathrm{d}i/\\mathrm{d}t$', '$i=\\frac1L\\int u\\,\\mathrm{d}t+i(0)$', '储能 $w=\\frac12Li^{2}$', '电流不能突变'] },
      { title: '串并联等效', leaves: ['电感串联 $L=\\sum L_k$', '电感并联 $1/L=\\sum 1/L_k$', '电容串联 $1/C=\\sum 1/C_k$', '电容并联 $C=\\sum C_k$'] }
    ],
    note: '主线：储能元件的 VAR 是微积分关系，决定了电路方程的阶数；「不能突变」则是求解初始条件的依据（换路定则）。'
  },

  keypoints: [
    {
      title: '电容：电流与电压的变化率成正比',
      level: '重点',
      body: `<p>线性电容 $q=Cu$，由 $i=\\mathrm{d}q/\\mathrm{d}t$ 得</p>
      <p>$$i=C\\frac{\\mathrm{d}u}{\\mathrm{d}t},\\qquad u(t)=\\frac{1}{C}\\int_{0}^{t}i(\\tau)\\,\\mathrm{d}\\tau+u(0)$$</p>
      <p>含义：<b>电压变化越快，电流越大</b>；直流稳态时 $\\mathrm{d}u/\\mathrm{d}t=0$，电容相当于<b>开路</b>。</p>
      <p>储能 $w=\\dfrac{1}{2}Cu^{2}\\ge 0$，电容本身不消耗能量，只储存与释放。</p>`,
      example: `$C=2\\,\\mu\\mathrm{F}$，电压在 $1\\,\\mathrm{ms}$ 内从 $0$ 线性升到 $10\\,\\mathrm{V}$，则 $i=C\\cdot\\Delta u/\\Delta t=2\\times10^{-6}\\times10/10^{-3}=20\\,\\mathrm{mA}$。`,
      pitfall: '把电容电流写成与电压成正比（像电阻一样）是典型错误；电容电流取决于电压的<b>变化率</b>，电压恒定时电流为零。'
    },
    {
      title: '电感：电压与电流的变化率成正比',
      level: '重点',
      body: `<p>线性电感 $\\psi=Li$，由 $u=\\mathrm{d}\\psi/\\mathrm{d}t$ 得</p>
      <p>$$u=L\\frac{\\mathrm{d}i}{\\mathrm{d}t},\\qquad i(t)=\\frac{1}{L}\\int_{0}^{t}u(\\tau)\\,\\mathrm{d}\\tau+i(0)$$</p>
      <p>含义：<b>电流变化越快，电压越大</b>；直流稳态时 $\\mathrm{d}i/\\mathrm{d}t=0$，电感相当于<b>短路</b>。</p>
      <p>储能 $w=\\dfrac{1}{2}Li^{2}\\ge 0$。</p>`,
      example: `$L=0.5\\,\\mathrm{H}$，电流在 $0.1\\,\\mathrm{s}$ 内从 $0$ 均匀升到 $2\\,\\mathrm{A}$，则 $u=L\\cdot\\Delta i/\\Delta t=0.5\\times2/0.1=10\\,\\mathrm{V}$。`,
      pitfall: '电感电压取决于电流的变化率，电流恒定时电压为零；不要把电感当成电阻用 $u=Li$。'
    },
    {
      title: '换路定则：谁是「不能突变的量」',
      level: '重点',
      body: `<p>由于 $i=C\\,\\mathrm{d}u/\\mathrm{d}t$，若电容电压突变则电流为无穷大，实际不可能，故 <b>$u_C(0_+)=u_C(0_-)$</b>。</p>
      <p>同理，电感电流不能突变：<b>$i_L(0_+)=i_L(0_-)$</b>。</p>
      <p>推论：电容电流、电感电压<b>可以</b>突变；电阻上的电压电流也可以突变。求初始值时，先从换路前的稳态求出 $u_C(0_-)$ 与 $i_L(0_-)$，再按换路定则得到 $u_C(0_+)$、$i_L(0_+)$。</p>`,
      example: `开关断开前电容已充电到 $10\\,\\mathrm{V}$，断开瞬间 $u_C(0_+)=10\\,\\mathrm{V}$ 不变；而电容电流可能从 $0$ 突变为某个值。`,
      pitfall: '误以为「电容电流不能突变」或「电感电压不能突变」是最常见的错误。判断依据：储能 $w=\\frac12Cu^2$、$w=\\frac12Li^2$ 中出现的量不能突变。'
    },
    {
      title: '串并联等效：电感像电阻，电容像电导',
      level: '重点',
      body: `<p>电感串并联公式与电阻完全相同：串联 $L=\\sum L_k$，并联 $\\dfrac{1}{L}=\\sum\\dfrac{1}{L_k}$。</p>
      <p>电容串并联公式与电阻<b>相反</b>：并联 $C=\\sum C_k$，串联 $\\dfrac{1}{C}=\\sum\\dfrac{1}{C_k}$。</p>
      <p>记忆方法：把电容的 $i=C\\,\\mathrm{d}u/\\mathrm{d}t$ 与电阻的 $i=Gu$ 对照，电容在串并联中的地位相当于电导。</p>`,
      example: `$C_1=2\\,\\mu\\mathrm{F}$ 与 $C_2=3\\,\\mu\\mathrm{F}$ 串联，等效 $C=\\dfrac{2\\times3}{2+3}=1.2\\,\\mu\\mathrm{F}$；并联则 $C=5\\,\\mu\\mathrm{F}$。`,
      pitfall: '把电容串联公式与电阻串联公式混用；注意串联电容等效值小于任一个分电容，并联电感等效值也小于任一个分电感。'
    }
  ],

  formulas: [
    { name: '电容的 VAR', tex: 'i=C\\frac{\\mathrm{d}u}{\\mathrm{d}t}', note: '电流与电压变化率成正比；直流时电容开路。', tags: ['电容', '重点'] },
    { name: '电容电压（积分形式）', tex: 'u(t)=\\frac{1}{C}\\int_{0}^{t}i(\\tau)\\,\\mathrm{d}\\tau+u(0)', note: '$u(0)$ 为初始电压；体现电容「记忆」作用。', tags: ['电容', 'VAR'] },
    { name: '电容储能', tex: 'w_{C}=\\frac{1}{2}Cu^{2}', note: '恒为非负；电容不消耗能量。', tags: ['电容', '能量'] },
    { name: '电感的 VAR', tex: 'u=L\\frac{\\mathrm{d}i}{\\mathrm{d}t}', note: '电压与电流变化率成正比；直流时电感短路。', tags: ['电感', '重点'] },
    { name: '电感电流（积分形式）', tex: 'i(t)=\\frac{1}{L}\\int_{0}^{t}u(\\tau)\\,\\mathrm{d}\\tau+i(0)', note: '$i(0)$ 为初始电流。', tags: ['电感', 'VAR'] },
    { name: '电感储能', tex: 'w_{L}=\\frac{1}{2}Li^{2}', note: '恒为非负；电感不消耗能量。', tags: ['电感', '能量'] },
    { name: '电感串并联', tex: 'L_{\\mathrm{s}}=\\sum_{k}L_{k},\\qquad \\frac{1}{L_{\\mathrm{p}}}=\\sum_{k}\\frac{1}{L_{k}}', note: '与电阻串并联公式相同。', tags: ['电感', '等效'] },
    { name: '电容串并联', tex: 'C_{\\mathrm{p}}=\\sum_{k}C_{k},\\qquad \\frac{1}{C_{\\mathrm{s}}}=\\sum_{k}\\frac{1}{C_{k}}', note: '与电阻串并联公式相反；串联等效值小于任一分电容。', tags: ['电容', '等效'] },
    { name: '换路定则', tex: 'u_{C}(0_{+})=u_{C}(0_{-}),\\qquad i_{L}(0_{+})=i_{L}(0_{-})', note: '电容电压、电感电流不能突变；其余量可以突变。', tags: ['换路定则', '重点'] }
  ],

  exercises: [
    {
      id: '6-1', type: 'choice', tag: '电容',
      stem: '直流稳态电路中的理想电容相当于',
      options: ['短路', '开路', '电阻', '电压源'],
      answer: 1,
      solution: `<p class="step">直流稳态时电压不随时间变化，$\\mathrm{d}u/\\mathrm{d}t=0$。</p>
      <p class="step">由 $i=C\\,\\mathrm{d}u/\\mathrm{d}t=0$，电容相当于<b>开路</b>。</p>`
    },
    {
      id: '6-2', type: 'choice', tag: '电感',
      stem: '直流稳态电路中的理想电感相当于',
      options: ['短路', '开路', '电流源', '无穷大电阻'],
      answer: 0,
      solution: `<p class="step">直流稳态时电流不变，$\\mathrm{d}i/\\mathrm{d}t=0$。</p>
      <p class="step">由 $u=L\\,\\mathrm{d}i/\\mathrm{d}t=0$，电感相当于<b>短路</b>。</p>`
    },
    {
      id: '6-3', type: 'fill', tag: '电容电流', hint: '填数值，单位为 mA',
      stem: '$C=2\\,\\mu\\mathrm{F}$ 的电容，电压在 $1\\,\\mathrm{ms}$ 内由 $0$ 线性升至 $10\\,\\mathrm{V}$，则电流为 ________ mA',
      answer: ['20'],
      solution: `<p class="step">线性变化时 $\\mathrm{d}u/\\mathrm{d}t=\\Delta u/\\Delta t=10/10^{-3}=10^{4}\\,\\mathrm{V/s}$。</p>
      <p class="step">$$i=C\\frac{\\mathrm{d}u}{\\mathrm{d}t}=2\\times10^{-6}\\times10^{4}=20\\,\\mathrm{mA}.$$</p>`
    },
    {
      id: '6-4', type: 'fill', tag: '电容串联', hint: '填数值，单位为 μF',
      stem: '$C_1=2\\,\\mu\\mathrm{F}$ 与 $C_2=3\\,\\mu\\mathrm{F}$ 串联，等效电容为 ________ μF',
      answer: ['1.2'],
      solution: `<p class="step">电容串联与电阻并联形式相同：</p>
      <p class="step">$$C=\\frac{C_1C_2}{C_1+C_2}=\\frac{2\\times3}{2+3}=1.2\\,\\mu\\mathrm{F}.$$</p>`
    },
    {
      id: '6-5', type: 'judge', tag: '换路定则',
      stem: '电路发生换路（开关动作）的瞬间，电容电流和电感电压都不能突变。',
      answer: false,
      solution: `<p class="step">不正确。不能突变的是<b>电容电压</b>与<b>电感电流</b>。</p>
      <p class="step">电容电流 $i=C\\,\\mathrm{d}u/\\mathrm{d}t$ 与电感电压 $u=L\\,\\mathrm{d}i/\\mathrm{d}t$ 取决于变化率，换路瞬间完全可以突变。</p>`
    },
    {
      id: '6-6', type: 'choice', tag: '储能',
      stem: '$C=4\\,\\mu\\mathrm{F}$ 的电容充电到 $u=10\\,\\mathrm{V}$，其储能为',
      options: ['$0.2\\,\\mathrm{mJ}$', '$0.4\\,\\mathrm{mJ}$', '$2\\,\\mathrm{mJ}$', '$40\\,\\mathrm{mJ}$'],
      answer: 0,
      solution: `<p class="step">电容储能：</p>
      <p class="step">$$w=\\frac12Cu^{2}=\\frac12\\times4\\times10^{-6}\\times100=2\\times10^{-4}\\,\\mathrm{J}=0.2\\,\\mathrm{mJ}.$$</p>`
    },
    {
      id: '6-7', type: 'choice', tag: '电感并联',
      stem: '两个 $L_1=2\\,\\mathrm{H}$、$L_2=2\\,\\mathrm{H}$ 的电感并联，等效电感为',
      options: ['$4\\,\\mathrm{H}$', '$2\\,\\mathrm{H}$', '$1\\,\\mathrm{H}$', '$0.5\\,\\mathrm{H}$'],
      answer: 2,
      solution: `<p class="step">电感并联与电阻并联公式相同：</p>
      <p class="step">$$L=\\frac{L_1L_2}{L_1+L_2}=\\frac{2\\times2}{2+2}=1\\,\\mathrm{H}.$$</p>`
    },
    {
      id: '6-8', type: 'judge', tag: '元件性质',
      stem: '理想电容和理想电感都是不消耗能量的储能元件。',
      answer: true,
      solution: `<p class="step">正确。电容储能 $w=\\frac12Cu^2$、电感储能 $w=\\frac12Li^2$，都只储存和释放能量。</p>
      <p class="step">实际元件存在损耗（电容的漏电、电感的导线电阻），但理想模型中不消耗能量。</p>`
    }
  ]
});
