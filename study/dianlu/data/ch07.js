/* 第 7 章 一阶电路和二阶电路的时域分析 */
(window.DL = window.DL || { chapters: [] }).chapters.push({
  num: 7,
  title: '一阶电路和二阶电路的时域分析',
  brief: '三要素法求一阶响应，二阶电路的阻尼与振荡，阶跃、冲激与卷积',
  intro: '储能元件的引入使电路方程变成微分方程。本章在时域直接求解：一阶电路只需「初始值、稳态值、时间常数」三个要素；二阶电路的响应形态由特征根决定——过阻尼、临界阻尼、欠阻尼（振荡）。最后用阶跃响应与冲激响应把任意激励下的响应统一起来，卷积积分则是这一思路的完整表达。',
  hours: 18,
  advice: '一阶电路务必练熟三要素法：先由换路定则求初始值，再把电容开路、电感短路求稳态值，最后求时间常数（把独立源置零后从储能元件两端看进去的等效电阻）。二阶电路重点是判别阻尼类型与写出标准形式。',

  sections: [
    { no: '7.1', title: '动态电路的方程及其初始条件', brief: '换路定则、初始条件的求法与电路方程的建立。' },
    { no: '7.2', title: '一阶电路的零输入响应', brief: '无外加激励时由初始储能引起的响应。' },
    { no: '7.3', title: '一阶电路的零状态响应', brief: '初始储能为零、由外加激励引起的响应。' },
    { no: '7.4', title: '一阶电路的全响应', brief: '三要素法：初始值、稳态值与时间常数。' },
    { no: '7.5', title: '二阶电路的零输入响应', brief: '特征方程、阻尼类型与振荡放电。' },
    { no: '7.6', title: '二阶电路的零状态响应和全响应', brief: '二阶电路全响应的结构与求解。' },
    { no: '7.7', title: '一阶电路和二阶电路的阶跃响应', brief: '单位阶跃激励下的响应及其与初始条件的关系。' },
    { no: '7.8', title: '一阶电路和二阶电路的冲激响应', brief: '单位冲激激励下的响应及其与阶跃响应的关系。' },
    { no: '7.9', title: '卷积积分', brief: '任意激励下线性电路零状态响应的卷积表达。' },
    { no: '7.10', title: '动态电路时域分析中的几个问题', brief: '强迫跃变、冲激激励下的初始值等补充问题。' }
  ],

  structure: {
    title: '一阶电路和二阶电路的时域分析',
    branches: [
      { title: '一阶电路', leaves: ['换路定则求初始值', '零输入响应 $e^{-t/\\tau}$', '零状态响应 $1-e^{-t/\\tau}$', '三要素法', '$\\tau=RC$ 或 $\\tau=L/R$'] },
      { title: '二阶电路', leaves: ['特征方程 $p^{2}+2\\alpha p+\\omega_{0}^{2}=0$', '过阻尼 $\\alpha>\\omega_{0}$', '临界阻尼 $\\alpha=\\omega_{0}$', '欠阻尼 $\\alpha<\\omega_{0}$（振荡）', '零输入 · 零状态 · 全响应'] },
      { title: '任意激励', leaves: ['单位阶跃 $\\varepsilon(t)$', '阶跃响应 $s(t)$', '单位冲激 $\\delta(t)$', '冲激响应 $h(t)=\\mathrm{d}s/\\mathrm{d}t$', '卷积 $r(t)=e(t)*h(t)$'] }
    ],
    note: '主线：先由换路定则定初始值，再按阶数选择三要素法或二阶标准解法；任意激励下的零状态响应统一用卷积积分处理。'
  },

  keypoints: [
    {
      title: '三要素法：一阶电路的通用解法',
      level: '重点',
      body: `<p>一阶电路任一响应的形式为</p>
      <p>$$f(t)=f(\\infty)+\\big[f(0_{+})-f(\\infty)\\big]e^{-t/\\tau}$$</p>
      <p>三个要素：① <b>初始值</b> $f(0_+)$：由换路定则求出 $u_C(0_-)$、$i_L(0_-)$ 后按新电路求 $f(0_+)$；② <b>稳态值</b> $f(\\infty)$：把电容开路、电感短路后求稳态；③ <b>时间常数</b> $\\tau$：把独立源置零，从储能元件两端看进去的等效电阻 $R_{eq}$，则 $\\tau=R_{eq}C$ 或 $\\tau=L/R_{eq}$。</p>`,
      example: `RC 电路 $R=1\\,\\mathrm{k}\\Omega$、$C=1\\,\\mu\\mathrm{F}$，$u_C(0_+)=0$，稳态 $u_C(\\infty)=10\\,\\mathrm{V}$，则 $\\tau=10^{3}\\times10^{-6}=1\\,\\mathrm{ms}$，$u_C(t)=10(1-e^{-t/1\\mathrm{ms}})\\,\\mathrm{V}$。`,
      pitfall: '时间常数必须从储能元件两端看进去求等效电阻（独立源置零），不能直接用某个串联电阻；$\\tau$ 的单位是秒，$R$ 用欧姆、$C$ 用法拉、$L$ 用亨利。'
    },
    {
      title: '零输入、零状态与全响应的关系',
      level: '重点',
      body: `<p><b>零输入响应</b>：外加激励为零，仅由初始储能引起，$u_C(t)=u_C(0_+)e^{-t/\\tau}$，最终衰减为零。</p>
      <p><b>零状态响应</b>：初始储能为零，仅由外加激励引起，$u_C(t)=u_C(\\infty)(1-e^{-t/\\tau})$。</p>
      <p><b>全响应</b> $=$ 零输入 $+$ 零状态，同时也可以分解为<b>暂态分量</b>（$e^{-t/\\tau}$ 项，最终消失）$+$ <b>稳态分量</b>（常数项）。</p>`,
      example: `$u_C(0_+)=4\\,\\mathrm{V}$、$u_C(\\infty)=10\\,\\mathrm{V}$、$\\tau=2\\,\\mathrm{s}$，则 $u_C(t)=10+(4-10)e^{-t/2}=10-6e^{-t/2}\\,\\mathrm{V}$。`,
      pitfall: '「全响应 = 零输入 + 零状态」与「全响应 = 稳态 + 暂态」是两种不同分解，不要混为一谈：前者的两项都含指数项，后者的暂态项才是纯指数。'
    },
    {
      title: '二阶电路：阻尼类型决定响应形态',
      level: '难点',
      body: `<p>RLC 串联电路的特征方程为</p>
      <p>$$p^{2}+2\\alpha p+\\omega_{0}^{2}=0,\\qquad \\alpha=\\frac{R}{2L},\\ \\ \\omega_{0}=\\frac{1}{\\sqrt{LC}}$$</p>
      <p>① <b>过阻尼</b>（$\\alpha>\\omega_0$）：两个不等实根，响应为两个衰减指数之和，不振荡；② <b>临界阻尼</b>（$\\alpha=\\omega_0$）：重根 $p=-\\alpha$，响应 $(A+Bt)e^{-\\alpha t}$，最快无超调；③ <b>欠阻尼</b>（$\\alpha<\\omega_0$）：共轭复根，响应为衰减振荡 $e^{-\\alpha t}\\sin(\\omega_d t+\\varphi)$，其中 $\\omega_d=\\sqrt{\\omega_0^2-\\alpha^2}$。</p>`,
      example: `临界阻尼条件 $\\alpha=\\omega_0$ 即 $\\dfrac{R}{2L}=\\dfrac{1}{\\sqrt{LC}}$，得 $R=2\\sqrt{L/C}$。`,
      pitfall: '把 $\\alpha$ 与 $\\omega_0$ 的关系记反会导致阻尼类型判错；欠阻尼时 $\\omega_d$ 是<b>衰减振荡角频率</b>，小于固有频率 $\\omega_0$。'
    },
    {
      title: '阶跃响应与冲激响应的关系',
      level: '重点',
      body: `<p><b>阶跃响应</b> $s(t)$：单位阶跃 $\\varepsilon(t)$ 激励下的零状态响应。一阶 RC 电路 $s(t)=(1-e^{-t/\\tau})\\varepsilon(t)$。</p>
      <p><b>冲激响应</b> $h(t)$：单位冲激 $\\delta(t)$ 激励下的零状态响应。由于 $\\delta(t)=\\dfrac{\\mathrm{d}\\varepsilon(t)}{\\mathrm{d}t}$，线性时不变系统有</p>
      <p>$$h(t)=\\frac{\\mathrm{d}s(t)}{\\mathrm{d}t}$$</p>
      <p>冲激激励会使电容电压或电感电流发生<b>跃变</b>：$u_C(0_+)-u_C(0_-)=\\dfrac{1}{C}\\int_{0_-}^{0_+}i\\,\\mathrm{d}t$。</p>`,
      example: `一阶 RC 电路 $h(t)=\\dfrac{1}{\\tau}e^{-t/\\tau}\\varepsilon(t)$；RL 电路 $h(t)=\\dfrac{R}{L}e^{-tR/L}\\varepsilon(t)$。`,
      pitfall: '把 $h(t)$ 与 $s(t)$ 记混是常见错误；冲激是「面积为 1 的窄脉冲」，它能使电容电压、电感电流瞬间跃变，而换路定则只适用于有限电流/电压的换路。'
    },
    {
      title: '卷积积分：任意激励的零状态响应',
      level: '难点',
      body: `<p>线性时不变电路对任意激励 $e(t)$ 的零状态响应为</p>
      <p>$$r(t)=\\int_{0}^{t}e(\\tau)\\,h(t-\\tau)\\,\\mathrm{d}\\tau=e(t)*h(t)$$</p>
      <p>含义：把激励看成一系列冲激的叠加，每个冲激产生 $h(t-\\tau)$，累加即得响应。卷积满足交换律、分配律，不满足结合律以外的普通乘法运算。</p>`,
      example: `已知 $h(t)=e^{-t}\\varepsilon(t)$，$e(t)=\\varepsilon(t)$，则 $r(t)=\\int_0^t e^{-(t-\\tau)}\\mathrm{d}\\tau=1-e^{-t}$，与一阶阶跃响应一致。`,
      pitfall: '卷积只适用于<b>零状态</b>响应（初始储能为零）；若初始条件不为零，需要先求出零输入响应再相加。'
    }
  ],

  formulas: [
    { name: '一阶电路三要素公式', tex: 'f(t)=f(\\infty)+\\big[f(0_{+})-f(\\infty)\\big]e^{-t/\\tau}', note: '适用于任意一阶线性电路的任一响应。', tags: ['三要素', '重点'] },
    { name: '时间常数', tex: '\\tau=R_{eq}C\\quad\\text{或}\\quad \\tau=\\frac{L}{R_{eq}}', note: '$R_{eq}$ 为独立源置零后从储能元件两端看进去的等效电阻。', tags: ['时间常数', '重点'] },
    { name: '零输入响应', tex: 'u_{C}(t)=u_{C}(0_{+})e^{-t/\\tau}', note: '初始储能释放，最终衰减为零。', tags: ['零输入'] },
    { name: '零状态响应', tex: 'u_{C}(t)=u_{C}(\\infty)\\left(1-e^{-t/\\tau}\\right)', note: '初始储能为零，由外加激励建立。', tags: ['零状态'] },
    { name: '二阶特征方程', tex: 'p^{2}+2\\alpha p+\\omega_{0}^{2}=0,\\qquad \\alpha=\\frac{R}{2L},\\ \\ \\omega_{0}=\\frac{1}{\\sqrt{LC}}', note: 'RLC 串联；并联电路为 $\\alpha=\\frac{1}{2RC}$、$\\omega_0=\\frac{1}{\\sqrt{LC}}$。', tags: ['二阶', '难点'] },
    { name: '临界阻尼条件', tex: '\\alpha=\\omega_{0}\\ \\Longleftrightarrow\\ R=2\\sqrt{\\frac{L}{C}}', note: '此时响应无超调且衰减最快。', tags: ['二阶', '阻尼'] },
    { name: '欠阻尼振荡频率', tex: '\\omega_{d}=\\sqrt{\\omega_{0}^{2}-\\alpha^{2}},\\qquad u(t)=Ae^{-\\alpha t}\\sin(\\omega_{d}t+\\varphi)', note: '衰减振荡；$\\alpha$ 越小振荡越持久。', tags: ['二阶', '振荡'] },
    { name: '阶跃响应与冲激响应', tex: 'h(t)=\\frac{\\mathrm{d}s(t)}{\\mathrm{d}t},\\qquad s(t)=\\int_{0}^{t}h(\\tau)\\,\\mathrm{d}\\tau', note: '线性时不变系统的基本关系。', tags: ['阶跃', '冲激'] },
    { name: '卷积积分', tex: 'r(t)=\\int_{0}^{t}e(\\tau)h(t-\\tau)\\,\\mathrm{d}\\tau=e(t)*h(t)', note: '任意激励下的零状态响应。', tags: ['卷积', '难点'] }
  ],

  exercises: [
    {
      id: '7-1', type: 'fill', tag: '时间常数', hint: '填数值，单位为 ms',
      stem: 'RC 电路 $R=2\\,\\mathrm{k}\\Omega$、$C=5\\,\\mu\\mathrm{F}$，时间常数 $\\tau=$ ________ ms',
      answer: ['10'],
      solution: `<p class="step">$\\tau=RC$：</p>
      <p class="step">$$\\tau=2\\times10^{3}\\times5\\times10^{-6}=10^{-2}\\,\\mathrm{s}=10\\,\\mathrm{ms}.$$</p>`
    },
    {
      id: '7-2', type: 'choice', tag: '三要素法',
      stem: '一阶电路中，已知 $f(0_+)=2$、$f(\\infty)=10$、$\\tau=1\\,\\mathrm{s}$，则 $f(t)$ 为',
      options: ['$10-8e^{-t}$', '$2+8e^{-t}$', '$10+8e^{-t}$', '$2-8e^{-t}$'],
      answer: 0,
      solution: `<p class="step">代入三要素公式：</p>
      <p class="step">$$f(t)=f(\\infty)+[f(0_+)-f(\\infty)]e^{-t/\\tau}=10+(2-10)e^{-t}=10-8e^{-t}.$$</p>
      <p class="step">$t=0$ 时 $f=2$，$t\\to\\infty$ 时 $f\\to10$，符合初始值与稳态值。</p>`
    },
    {
      id: '7-3', type: 'choice', tag: '二阶电路',
      stem: 'RLC 串联电路中，若 $\\alpha>\\omega_{0}$，则电路处于',
      options: ['过阻尼，响应不振荡', '临界阻尼', '欠阻尼，响应振荡', '无阻尼，等幅振荡'],
      answer: 0,
      solution: `<p class="step">$\\alpha>\\omega_0$ 时特征方程有两个不等负实根，响应为两个衰减指数之和，<b>不振荡</b>，属过阻尼。</p>
      <p class="step">$\\alpha=\\omega_0$ 为临界阻尼，$\\alpha<\\omega_0$ 为欠阻尼（振荡）。</p>`
    },
    {
      id: '7-4', type: 'fill', tag: '稳态值', hint: '填数值，单位为 V',
      stem: 'RC 串联电路接 $10\\,\\mathrm{V}$ 直流电源，初始 $u_C(0_+)=0$，则稳态时电容电压 $u_C(\\infty)=$ ________ V',
      answer: ['10'],
      solution: `<p class="step">直流稳态时电容相当于开路，电阻上无电流、无压降。</p>
      <p class="step">故 $u_C(\\infty)=10\\,\\mathrm{V}$，即电容最终充到电源电压。</p>`
    },
    {
      id: '7-5', type: 'judge', tag: '换路定则',
      stem: '用三要素法求一阶电路时，初始值必须通过换路定则先求出 $u_C(0_-)$ 或 $i_L(0_-)$。',
      answer: true,
      solution: `<p class="step">正确。$f(0_+)$ 中的电容电压、电感电流不能突变，必须由换路前的状态确定。</p>
      <p class="step">其余量（如电阻电压、电流）可以突变，需按换路后的电路重新计算。</p>`
    },
    {
      id: '7-6', type: 'choice', tag: '冲激响应',
      stem: '线性时不变电路的冲激响应 $h(t)$ 与阶跃响应 $s(t)$ 的关系是',
      options: ['$h(t)=\\mathrm{d}s(t)/\\mathrm{d}t$', '$h(t)=\\int s(t)\\mathrm{d}t$', '$h(t)=s(t)$', '$h(t)=s(t)/t$'],
      answer: 0,
      solution: `<p class="step">单位冲激是单位阶跃的导数：$\\delta(t)=\\mathrm{d}\\varepsilon(t)/\\mathrm{d}t$。</p>
      <p class="step">线性时不变系统对导数信号的响应也是导数，故 $h(t)=\\mathrm{d}s(t)/\\mathrm{d}t$。</p>`
    },
    {
      id: '7-7', type: 'choice', tag: '响应分解',
      stem: '一阶电路的全响应可以分解为',
      options: ['零输入响应 + 零状态响应', '零输入响应 × 零状态响应', '稳态分量 × 暂态分量', '阶跃响应 + 冲激响应'],
      answer: 0,
      solution: `<p class="step">由线性性质，全响应 $=$ 零输入响应 $+$ 零状态响应。</p>
      <p class="step">另一种分解是「稳态分量 $+$ 暂态分量」，两者不能混用（暂态项才是纯指数项）。</p>`
    },
    {
      id: '7-8', type: 'judge', tag: '卷积',
      stem: '卷积积分可以用来计算任意激励下线性电路的全响应，包括非零初始储能的情况。',
      answer: false,
      solution: `<p class="step">不正确。卷积给出的是<b>零状态响应</b>，即初始储能为零时的响应。</p>
      <p class="step">若初始条件不为零，应先用零输入响应求出初始储能产生的分量，再与卷积结果相加。</p>`
    }
  ]
});
