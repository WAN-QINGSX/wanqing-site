/* 第 8 章 相量法 */
(window.DL = window.DL || { chapters: [] }).chapters.push({
  num: 8,
  title: '相量法',
  brief: '用复数表示正弦量，把微分方程化为代数方程：相量与相量形式的电路定律',
  intro: '正弦稳态下，线性电路的响应仍是同频率的正弦量，区别只在幅值和相位。相量法用复数把「幅值 + 相位」打包成一个数，从而把微分运算变成乘以 $\\mathrm{j}\\omega$ 的代数运算，KCL、KVL 与元件的伏安关系都可以写成相量形式。本章是后续正弦稳态分析、频率响应、三相电路的共同基础。',
  hours: 10,
  advice: '先把复数的四种表示形式与互化练熟，再理解「相量只表示正弦量的幅值与相位，不表示时间函数」这一本质。写相量时统一采用有效值相量，避免与幅值相量混用。',

  sections: [
    { no: '8.1', title: '复数', brief: '代数式、三角式、指数式与极坐标式，欧拉公式及复数运算。' },
    { no: '8.2', title: '正弦量', brief: '三要素：幅值、角频率、初相位；有效值、周期与相位差。' },
    { no: '8.3', title: '相量法的基础', brief: '相量的定义、相量图与同频率正弦量的加减。' },
    { no: '8.4', title: '电路定律的相量形式', brief: '电阻、电感、电容的相量 VAR 以及 KCL、KVL 的相量形式。' }
  ],

  structure: {
    title: '相量法',
    branches: [
      { title: '复数工具', leaves: ['代数式 $a+\\mathrm{j}b$', '极坐标式 $r\\angle\\varphi$', '欧拉公式 $e^{\\mathrm{j}\\varphi}$', '乘除化为模与辐角运算', '加减用直角坐标'] },
      { title: '正弦量', leaves: ['$u(t)=U_m\\cos(\\omega t+\\varphi)$', '有效值 $U=U_m/\\sqrt2$', '角频率 $\\omega=2\\pi f$', '相位差 $\\varphi_u-\\varphi_i$', '超前 / 滞后'] },
      { title: '相量', leaves: ['$\\dot U=U\\angle\\varphi$', '相量图', '同频正弦量加减 → 相量加减', '微分 → 乘 $\\mathrm{j}\\omega$', '积分 → 除 $\\mathrm{j}\\omega$'] },
      { title: '相量形式的定律', leaves: ['$\\dot U=R\\dot I$', '$\\dot U=\\mathrm{j}\\omega L\\dot I$', '$\\dot I=\\mathrm{j}\\omega C\\dot U$', 'KCL / KVL 相量形式'] }
    ],
    note: '主线：正弦量 → 相量（去掉时间因子）→ 用相量形式的 VAR 与 KCL/KVL 解代数方程 → 结果还原为时间函数。'
  },

  keypoints: [
    {
      title: '复数的表示与运算规则',
      level: '重点',
      body: `<p>复数有四种等价表示：代数式 $a+\\mathrm{j}b$、三角式 $r(\\cos\\varphi+\\mathrm{j}\\sin\\varphi)$、指数式 $re^{\\mathrm{j}\\varphi}$、极坐标式 $r\\angle\\varphi$。欧拉公式 $e^{\\mathrm{j}\\varphi}=\\cos\\varphi+\\mathrm{j}\\sin\\varphi$ 是互化的桥梁。</p>
      <p><b>加减</b>用直角坐标（实部、虚部分别相加）；<b>乘除</b>用极坐标（模相乘除、辐角相加减）。</p>
      <p>$|z|=\\sqrt{a^{2}+b^{2}}$，$\\varphi=\\arctan(b/a)$（注意象限）。</p>`,
      example: `$3+\\mathrm{j}4=5\\angle53.13^{\\circ}$；$(2\\angle30^{\\circ})(3\\angle45^{\\circ})=6\\angle75^{\\circ}$。`,
      pitfall: '加减时误用极坐标直接相加是常见错误；用 $\\arctan(b/a)$ 求辐角时必须结合象限判断，$a<0$ 时要加 $180^{\\circ}$。'
    },
    {
      title: '正弦量的三要素与有效值',
      level: '重点',
      body: `<p>正弦电压 $u(t)=U_m\\cos(\\omega t+\\varphi)$ 的三要素是<b>幅值 $U_m$</b>、<b>角频率 $\\omega$</b>、<b>初相位 $\\varphi$</b>。</p>
      <p>有效值 $U=U_m/\\sqrt{2}$（正弦量）；周期 $T=2\\pi/\\omega$，频率 $f=1/T$。</p>
      <p>两个同频正弦量的<b>相位差</b> $\\varphi=\\varphi_u-\\varphi_i$：$\\varphi>0$ 表示 $u$ 超前 $i$；$\\varphi<0$ 表示 $u$ 滞后 $i$。相位差与时间原点的选取无关。</p>`,
      example: `$u(t)=10\\sqrt{2}\\cos(100t+30^{\\circ})\\,\\mathrm{V}$，$i(t)=2\\sqrt{2}\\cos(100t-30^{\\circ})\\,\\mathrm{A}$，则 $U=10\\,\\mathrm{V}$、$I=2\\,\\mathrm{A}$，相位差 $60^{\\circ}$，$u$ 超前 $i$。`,
      pitfall: '把有效值与幅值混用；相位差必须是<b>同频率</b>正弦量之间才有意义。'
    },
    {
      title: '相量的本质：只保留幅值与相位',
      level: '重点',
      body: `<p>正弦量 $u(t)=U_m\\cos(\\omega t+\\varphi)$ 可写成 $u(t)=\\mathrm{Re}[\\dot U_m e^{\\mathrm{j}\\omega t}]$，其中 $\\dot U_m=U_m\\angle\\varphi$。工程上常用<b>有效值相量</b> $\\dot U=U\\angle\\varphi$。</p>
      <p>相量是一个复数，<b>不包含时间</b>；它与正弦量一一对应，但相量本身不是时间函数。</p>
      <p>关键运算：微分 $\\dfrac{\\mathrm{d}}{\\mathrm{d}t}\\to \\mathrm{j}\\omega$，积分 $\\int\\to \\dfrac{1}{\\mathrm{j}\\omega}$。同频正弦量相加减对应相量相加减。</p>`,
      example: `$u(t)=10\\cos(\\omega t+30^{\\circ})\\,\\mathrm{V}$ 的有效值相量为 $\\dot U=\\dfrac{10}{\\sqrt2}\\angle30^{\\circ}\\approx7.07\\angle30^{\\circ}\\,\\mathrm{V}$。`,
      pitfall: '把相量直接当成「复数形式的电压瞬时值」；不同频率的正弦量不能直接做相量加减（必须先化成时间函数）。'
    },
    {
      title: '元件的相量伏安关系',
      level: '重点',
      body: `<p>电阻：$\\dot U=R\\dot I$，电压与电流<b>同相</b>。</p>
      <p>电感：$\\dot U=\\mathrm{j}\\omega L\\dot I=\\mathrm{j}X_L\\dot I$，电压<b>超前</b>电流 $90^{\\circ}$，$X_L=\\omega L$。</p>
      <p>电容：$\\dot I=\\mathrm{j}\\omega C\\dot U$，即 $\\dot U=\\dfrac{\\dot I}{\\mathrm{j}\\omega C}=-\\mathrm{j}X_C\\dot I$，电流<b>超前</b>电压 $90^{\\circ}$，$X_C=\\dfrac{1}{\\omega C}$。</p>
      <p>KCL、KVL 在相量域同样成立：$\\sum\\dot I=0$、$\\sum\\dot U=0$。</p>`,
      example: `$L=0.1\\,\\mathrm{H}$、$\\omega=100\\,\\mathrm{rad/s}$ 时 $X_L=\\omega L=10\\,\\Omega$；$C=100\\,\\mu\\mathrm{F}$ 时 $X_C=1/(\\omega C)=100\\,\\Omega$。`,
      pitfall: '把电容写成 $\\dot U=\\mathrm{j}X_C\\dot I$（漏掉负号）是最常见错误；电感电压超前电流、电容电流超前电压要记牢。'
    }
  ],

  formulas: [
    { name: '欧拉公式', tex: 'e^{\\mathrm{j}\\varphi}=\\cos\\varphi+\\mathrm{j}\\sin\\varphi', note: '复数指数式与三角式互化的桥梁。', tags: ['复数', '重点'] },
    { name: '复数的模与辐角', tex: 'r=\\sqrt{a^{2}+b^{2}},\\qquad \\varphi=\\arctan\\frac{b}{a}', note: '求辐角需判断象限；$a<0$ 时加 $180^{\\circ}$。', tags: ['复数'] },
    { name: '正弦量与三要素', tex: 'u(t)=U_{m}\\cos(\\omega t+\\varphi),\\qquad U=\\frac{U_{m}}{\\sqrt{2}},\\qquad \\omega=2\\pi f', note: '有效值仅对正弦量成立；$T=2\\pi/\\omega$。', tags: ['正弦量', '重点'] },
    { name: '相位差', tex: '\\varphi=\\varphi_{u}-\\varphi_{i}', note: '$\\varphi>0$：$u$ 超前 $i$；$\\varphi<0$：$u$ 滞后 $i$。', tags: ['正弦量', '相位'] },
    { name: '有效值相量', tex: '\\dot{U}=U\\angle\\varphi=\\frac{U_{m}}{\\sqrt{2}}\\angle\\varphi', note: '与时间因子 $e^{\\mathrm{j}\\omega t}$ 配合使用。', tags: ['相量', '重点'] },
    { name: '微分与积分的相量对应', tex: '\\frac{\\mathrm{d}}{\\mathrm{d}t}\\ \\longrightarrow\\ \\mathrm{j}\\omega,\\qquad \\int\\ \\longrightarrow\\ \\frac{1}{\\mathrm{j}\\omega}', note: '把微分方程化为代数方程的关键。', tags: ['相量', '重点'] },
    { name: '电阻的相量 VAR', tex: '\\dot{U}=R\\dot{I}', note: '电压与电流同相，$Z_R=R$。', tags: ['相量', '电阻'] },
    { name: '电感的相量 VAR', tex: '\\dot{U}=\\mathrm{j}\\omega L\\dot{I}=\\mathrm{j}X_{L}\\dot{I},\\qquad X_{L}=\\omega L', note: '电压超前电流 $90^{\\circ}$。', tags: ['相量', '电感'] },
    { name: '电容的相量 VAR', tex: '\\dot{I}=\\mathrm{j}\\omega C\\dot{U},\\qquad \\dot{U}=\\frac{\\dot{I}}{\\mathrm{j}\\omega C}=-\\mathrm{j}X_{C}\\dot{I},\\qquad X_{C}=\\frac{1}{\\omega C}', note: '电流超前电压 $90^{\\circ}$；注意负号。', tags: ['相量', '电容'] },
    { name: '相量形式的 KCL / KVL', tex: '\\sum_{k}\\dot{I}_{k}=0,\\qquad \\sum_{k}\\dot{U}_{k}=0', note: '形式与时域完全相同，但各项均为复数。', tags: ['相量', '定律'] }
  ],

  exercises: [
    {
      id: '8-1', type: 'choice', tag: '复数',
      stem: '复数 $3+\\mathrm{j}4$ 的极坐标形式为',
      options: ['$5\\angle53.13^{\\circ}$', '$7\\angle53.13^{\\circ}$', '$5\\angle36.87^{\\circ}$', '$5\\angle-53.13^{\\circ}$'],
      answer: 0,
      solution: `<p class="step">模：$r=\\sqrt{3^{2}+4^{2}}=5$。</p>
      <p class="step">辐角：$\\varphi=\\arctan(4/3)\\approx53.13^{\\circ}$。</p>
      <p class="step">故 $3+\\mathrm{j}4=5\\angle53.13^{\\circ}$。</p>`
    },
    {
      id: '8-2', type: 'fill', tag: '有效值', hint: '填数值，单位为 V',
      stem: '$u(t)=10\\sqrt{2}\\cos(\\omega t+30^{\\circ})\\,\\mathrm{V}$ 的有效值为 ________ V',
      answer: ['10'],
      solution: `<p class="step">幅值 $U_m=10\\sqrt{2}\\,\\mathrm{V}$，有效值：</p>
      <p class="step">$$U=\\frac{U_m}{\\sqrt2}=10\\,\\mathrm{V}.$$</p>
      <p class="step">对应的有效值相量为 $\\dot U=10\\angle30^{\\circ}\\,\\mathrm{V}$。</p>`
    },
    {
      id: '8-3', type: 'choice', tag: '相位差',
      stem: '已知 $u(t)=10\\cos(\\omega t+60^{\\circ})$，$i(t)=5\\cos(\\omega t+20^{\\circ})$，则',
      options: ['$u$ 超前 $i$ $40^{\\circ}$', '$u$ 滞后 $i$ $40^{\\circ}$', '$u$ 超前 $i$ $80^{\\circ}$', '二者同相'],
      answer: 0,
      solution: `<p class="step">相位差 $\\varphi=\\varphi_u-\\varphi_i=60^{\\circ}-20^{\\circ}=40^{\\circ}$。</p>
      <p class="step">$\\varphi>0$，故 $u$ <b>超前</b> $i$ $40^{\\circ}$。</p>`
    },
    {
      id: '8-4', type: 'fill', tag: '感抗', hint: '填数值，单位为 Ω',
      stem: '$L=0.1\\,\\mathrm{H}$、$\\omega=100\\,\\mathrm{rad/s}$ 时，感抗 $X_L=$ ________ $\\Omega$',
      answer: ['10'],
      solution: `<p class="step">感抗 $X_L=\\omega L$：</p>
      <p class="step">$$X_L=100\\times0.1=10\\,\\Omega.$$</p>`
    },
    {
      id: '8-5', type: 'choice', tag: '相量关系',
      stem: '正弦稳态下，电感元件的电压与电流的相位关系是',
      options: ['电压超前电流 $90^{\\circ}$', '电压滞后电流 $90^{\\circ}$', '同相', '反相'],
      answer: 0,
      solution: `<p class="step">$\\dot U=\\mathrm{j}\\omega L\\dot I$，乘以 $\\mathrm{j}$ 相当于相位超前 $90^{\\circ}$。</p>
      <p class="step">故电感电压<b>超前</b>电流 $90^{\\circ}$；电容则相反，电流超前电压 $90^{\\circ}$。</p>`
    },
    {
      id: '8-6', type: 'judge', tag: '相量本质',
      stem: '相量是一个复数，它表示正弦量的幅值与相位，本身不包含时间信息。',
      answer: true,
      solution: `<p class="step">正确。相量只保留正弦量的幅值（有效值）与初相位，时间因子 $e^{\\mathrm{j}\\omega t}$ 在相量运算中被略去。</p>
      <p class="step">因此不同频率的正弦量不能直接做相量加减运算。</p>`
    },
    {
      id: '8-7', type: 'choice', tag: '电容相量',
      stem: '电容元件的相量伏安关系为',
      options: ['$\\dot U=\\mathrm{j}X_C\\dot I$', '$\\dot U=-\\mathrm{j}X_C\\dot I$', '$\\dot U=X_C\\dot I$', '$\\dot U=\\mathrm{j}\\omega C\\dot I$'],
      answer: 1,
      solution: `<p class="step">$\\dot I=\\mathrm{j}\\omega C\\dot U$，故 $\\dot U=\\dfrac{\\dot I}{\\mathrm{j}\\omega C}=-\\mathrm{j}X_C\\dot I$。</p>
      <p class="step">注意负号，它体现了电流超前电压 $90^{\\circ}$。</p>`
    },
    {
      id: '8-8', type: 'judge', tag: '相量运算',
      stem: '两个不同频率的正弦量可以直接用相量相加得到合成正弦量。',
      answer: false,
      solution: `<p class="step">不正确。相量运算只在<b>同频率</b>正弦量之间进行。</p>
      <p class="step">不同频率的正弦量必须先化回时间函数再叠加，或用第 13 章的非正弦周期电流分析方法处理。</p>`
    }
  ]
});
