/* 第 11 章 电路的频率响应 */
(window.DL = window.DL || { chapters: [] }).chapters.push({
  num: 11,
  title: '电路的频率响应',
  brief: '网络函数、RLC 谐振、品质因数与带宽、波特图与滤波器',
  intro: '前面分析的是单一频率下的响应，本章研究响应随频率变化的规律。网络函数是描述这一规律的通用工具；谐振是频率响应中最典型的现象，RLC 串联谐振时阻抗最小、电流最大，并联谐振时阻抗最大、电流最小。品质因数与带宽刻画谐振的尖锐程度，波特图则把幅频与相频特性画成便于工程判断的对数曲线。',
  hours: 12,
  advice: '谐振部分要分清串联与并联的「谐振时阻抗最小/最大」这一相反结论，并把品质因数 Q 的两种表达式记牢。波特图重点掌握转折频率与每十倍频 ±20 dB / ±40 dB 的斜率。',

  sections: [
    { no: '11.1', title: '网络函数', brief: '网络函数的定义、类型与频率特性。' },
    { no: '11.2', title: 'RLC 串联电路的谐振', brief: '谐振条件、谐振频率、特性阻抗与品质因数。' },
    { no: '11.3', title: 'RLC 串联电路的频率响应', brief: '电流与电压的幅频、相频特性，带宽与通频带。' },
    { no: '11.4', title: 'RLC 并联谐振电路', brief: '并联谐振条件、谐振阻抗与品质因数。' },
    { no: '11.5', title: '波特图', brief: '对数幅频特性与相频特性的近似画法。' },
    { no: '11.6', title: '滤波器简介', brief: '低通、高通、带通、带阻滤波器的基本特性。' }
  ],

  structure: {
    title: '电路的频率响应',
    branches: [
      { title: '网络函数', leaves: ['$H(\\mathrm{j}\\omega)=\\frac{\\text{响应相量}}{\\text{激励相量}}$', '驱动点函数与转移函数', '幅频 $|H|$ 与相频 $\\angle H$'] },
      { title: '串联谐振', leaves: ['$\\omega_0=1/\\sqrt{LC}$', '谐振时 $Z=R$（最小）', '特性阻抗 $\\rho=\\sqrt{L/C}$', '品质因数 $Q=\\omega_0L/R$', '带宽 $B=\\omega_0/Q$'] },
      { title: '并联谐振', leaves: ['$\\omega_0=1/\\sqrt{LC}$', '谐振时阻抗最大', '$Q=R/(\\omega_0L)=\\omega_0RC$', '电流源激励下电压最大'] },
      { title: '波特图与滤波器', leaves: ['$20\\lg|H|$', '转折频率', '$\\pm20\\,\\mathrm{dB}$/十倍频', '低通 · 高通 · 带通 · 带阻'] }
    ],
    note: '主线：网络函数描述频率特性 → 谐振是 $|H|$ 出现极值的典型情形 → 波特图把频率特性工程化 → 滤波器是其直接应用。'
  },

  keypoints: [
    {
      title: '网络函数：描述频率特性的通用工具',
      level: '重点',
      body: `<p>网络函数定义为响应相量与激励相量之比：</p>
      <p>$$H(\\mathrm{j}\\omega)=\\frac{\\dot{R}(\\mathrm{j}\\omega)}{\\dot{E}(\\mathrm{j}\\omega)}$$</p>
      <p>按激励与响应类型可分为驱动点阻抗、驱动点导纳、电压转移函数、电流转移函数等。</p>
      <p>$|H(\\mathrm{j}\\omega)|$ 为幅频特性，$\\angle H(\\mathrm{j}\\omega)$ 为相频特性，二者共同描述电路对不同频率信号的响应。</p>`,
      example: `RC 低通电路 $H(\\mathrm{j}\\omega)=\\dfrac{1}{1+\\mathrm{j}\\omega RC}$，截止角频率 $\\omega_c=1/(RC)$，$|H|$ 在 $\\omega_c$ 处为 $0.707$。`,
      pitfall: '网络函数与激励大小无关，只与电路结构及参数有关；不同激励类型对应不同的网络函数，不能混用。'
    },
    {
      title: 'RLC 串联谐振：阻抗最小、电流最大',
      level: '重点',
      body: `<p>串联电路阻抗 $Z=R+\\mathrm{j}\\left(\\omega L-\\dfrac{1}{\\omega C}\\right)$。当 $\\omega L=\\dfrac{1}{\\omega C}$ 时发生谐振：</p>
      <p>$$\\omega_{0}=\\frac{1}{\\sqrt{LC}},\\qquad f_{0}=\\frac{1}{2\\pi\\sqrt{LC}}$$</p>
      <p>谐振时 $Z=R$（最小），电流最大 $I_0=U/R$，且 $U_L=U_C=QU$，其中特性阻抗 $\\rho=\\sqrt{L/C}$，品质因数</p>
      <p>$$Q=\\frac{\\omega_{0}L}{R}=\\frac{1}{\\omega_{0}CR}=\\frac{\\rho}{R}$$</p>
      <p>带宽 $B=\\dfrac{\\omega_{0}}{Q}=\\dfrac{R}{L}$，$Q$ 越大谐振越尖锐、选择性越好。</p>`,
      example: `$L=1\\,\\mathrm{mH}$、$C=1\\,\\mu\\mathrm{F}$，则 $\\omega_0=1/\\sqrt{10^{-3}\\times10^{-6}}=3.16\\times10^{4}\\,\\mathrm{rad/s}$；若 $R=10\\,\\Omega$，则 $Q=\\omega_0L/R=3.16$，带宽 $B=R/L=10^{4}\\,\\mathrm{rad/s}$。`,
      pitfall: '把串联谐振时「电感与电容电压相互抵消」误认为「电感电容上没有电压」是常见错误：谐振时 $U_L=U_C=QU$，可以远大于电源电压。'
    },
    {
      title: 'RLC 并联谐振：阻抗最大、电流最小',
      level: '难点',
      body: `<p>理想 RLC 并联电路的谐振条件同样是 $\\omega_0=\\dfrac{1}{\\sqrt{LC}}$，此时导纳最小（电纳为零），<b>阻抗最大</b>，等于 $R$；电压源激励时总电流最小，电流源激励时端口电压最大。</p>
      <p>品质因数 $Q=\\dfrac{R}{\\omega_0L}=\\omega_0RC$，与串联谐振的表达式形式相反。</p>
      <p>实际电感线圈（含串联损耗电阻 $R_L$）与电容并联时，谐振角频率为 $\\omega_0=\\sqrt{\\dfrac{1}{LC}-\\dfrac{R_L^{2}}{L^{2}}}$，谐振阻抗 $Z_0=\\dfrac{L}{CR_L}$。</p>`,
      example: `并联谐振电路 $R=10\\,\\mathrm{k}\\Omega$、$L=1\\,\\mathrm{mH}$、$C=1\\,\\mu\\mathrm{F}$，$Q=R/(\\omega_0L)$ 远大于 1，谐振时阻抗很大。`,
      pitfall: '串、并联谐振的 Q 表达式相反（串联 $Q=\\omega_0L/R$，并联 $Q=R/(\\omega_0L)$），记混会导致数值错误。'
    },
    {
      title: '波特图：转折频率与斜率',
      level: '重点',
      body: `<p>波特图用对数坐标绘制：幅频特性 $L(\\omega)=20\\lg|H(\\mathrm{j}\\omega)|$（单位 dB），相频特性 $\\varphi(\\omega)=\\angle H(\\mathrm{j}\\omega)$。</p>
      <p>一阶环节：转折频率 $\\omega_c$ 之前幅值近似为 0 dB，之后按 <b>$-20\\,\\mathrm{dB}$/十倍频</b>（或 $+20$）变化；相移从 $0^{\\circ}$ 变到 $-90^{\\circ}$（或 $+90^{\\circ}$），转折频率处为 $-45^{\\circ}$。</p>
      <p>二阶环节斜率为 $\\pm 40\\,\\mathrm{dB}$/十倍频，谐振峰由 $Q$ 决定。</p>`,
      example: `$H=\\dfrac{1}{1+\\mathrm{j}\\omega/\\omega_c}$，在 $\\omega=10\\omega_c$ 处 $|H|\\approx0.1$，即 $-20\\,\\mathrm{dB}$。`,
      pitfall: '把「十倍频」误当成「一倍频」；斜率的符号由传递函数类型决定（低通为负、高通为正）。'
    },
    {
      title: '四种滤波器的基本特性',
      level: '重点',
      body: `<p><b>低通</b>：低频通过、高频衰减，截止频率处 $|H|=0.707$（$-3\\,\\mathrm{dB}$）；<b>高通</b>：高频通过、低频衰减；<b>带通</b>：只让某一频带通过（如 RLC 串联谐振电路）；<b>带阻</b>：抑制某一频带（如 RLC 并联谐振电路）。</p>
      <p>无源滤波器由 R、L、C 构成，结构简单但带负载能力差；有源滤波器用运放实现，性能更灵活。</p>`,
      example: `RLC 串联电路在谐振频率附近电流大、输出电压大，构成带通滤波器；并联谐振电路则构成带阻滤波器。`,
      pitfall: '把带通与带阻的典型电路记反：串联谐振 → 带通；并联谐振 → 带阻。'
    }
  ],

  formulas: [
    { name: '网络函数', tex: 'H(\\mathrm{j}\\omega)=\\frac{\\dot{R}(\\mathrm{j}\\omega)}{\\dot{E}(\\mathrm{j}\\omega)}', note: '与激励大小无关，只取决于电路结构与参数。', tags: ['网络函数', '重点'] },
    { name: '串联谐振频率', tex: '\\omega_{0}=\\frac{1}{\\sqrt{LC}},\\qquad f_{0}=\\frac{1}{2\\pi\\sqrt{LC}}', note: '串联与并联（理想）谐振频率相同。', tags: ['谐振', '重点'] },
    { name: '特性阻抗', tex: '\\rho=\\sqrt{\\frac{L}{C}}', note: '谐振时感抗与容抗的共同值。', tags: ['谐振'] },
    { name: '串联品质因数', tex: 'Q=\\frac{\\omega_{0}L}{R}=\\frac{1}{\\omega_{0}CR}=\\frac{\\rho}{R}', note: '谐振时 $U_L=U_C=QU$，$Q$ 越大选择性越好。', tags: ['谐振', '重点'] },
    { name: '串联谐振带宽', tex: 'B=\\frac{\\omega_{0}}{Q}=\\frac{R}{L},\\qquad \\Delta f=\\frac{R}{2\\pi L}', note: '通频带宽度与 $Q$ 成反比。', tags: ['谐振', '带宽'] },
    { name: '并联品质因数', tex: 'Q=\\frac{R}{\\omega_{0}L}=\\omega_{0}RC', note: '与串联谐振表达式形式相反；并联谐振时阻抗最大。', tags: ['谐振', '难点'] },
    { name: '实际线圈并联谐振', tex: '\\omega_{0}=\\sqrt{\\frac{1}{LC}-\\frac{R_{L}^{2}}{L^{2}}},\\qquad Z_{0}=\\frac{L}{CR_{L}}', note: '$R_L$ 为电感线圈的串联损耗电阻。', tags: ['谐振', '实际电路'] },
    { name: '对数幅频特性', tex: 'L(\\omega)=20\\lg\\big|H(\\mathrm{j}\\omega)\\big|\\ \\ (\\mathrm{dB})', note: '截止频率处为 $-3\\,\\mathrm{dB}$（$|H|=0.707$）。', tags: ['波特图', '重点'] },
    { name: '一阶环节斜率', tex: '\\pm 20\\ \\mathrm{dB}/\\text{十倍频},\\qquad \\text{二阶}\\ \\pm 40\\ \\mathrm{dB}/\\text{十倍频}', note: '转折频率处相移为 $\\pm45^{\\circ}$。', tags: ['波特图'] },
    { name: '截止频率（RC 低通）', tex: '\\omega_{c}=\\frac{1}{RC},\\qquad |H(\\mathrm{j}\\omega_{c})|=\\frac{1}{\\sqrt{2}}', note: '即 $-3\\,\\mathrm{dB}$ 点。', tags: ['滤波器', '重点'] }
  ],

  exercises: [
    {
      id: '11-1', type: 'choice', tag: '网络函数',
      stem: '关于网络函数，下列说法正确的是',
      options: ['与激励幅值有关', '只与电路结构与参数有关', '只能用于直流电路', '与频率无关'],
      answer: 1,
      solution: `<p class="step">网络函数 $H(\\mathrm{j}\\omega)=\\dot R/\\dot E$ 是响应与激励之比，激励大小被约去。</p>
      <p class="step">它只取决于电路结构与元件参数，是频率的函数。</p>`
    },
    {
      id: '11-2', type: 'fill', tag: '谐振频率', hint: '填数值，单位为 kHz，保留一位小数',
      stem: '$L=1\\,\\mathrm{mH}$、$C=1\\,\\mu\\mathrm{F}$ 的串联谐振电路，谐振频率 $f_0\\approx$ ________ kHz',
      answer: ['5.03', '5.0', '5'],
      solution: `<p class="step">$\\omega_0=1/\\sqrt{LC}=1/\\sqrt{10^{-3}\\times10^{-6}}=3.16\\times10^{4}\\,\\mathrm{rad/s}$。</p>
      <p class="step">$$f_0=\\frac{\\omega_0}{2\\pi}=\\frac{3.16\\times10^{4}}{6.283}\\approx5.03\\,\\mathrm{kHz}.$$</p>`
    },
    {
      id: '11-3', type: 'choice', tag: '串联谐振',
      stem: 'RLC 串联电路发生谐振时',
      options: ['阻抗最大，电流最小', '阻抗最小（等于 R），电流最大', '电感与电容电压均为零', '功率因数为零'],
      answer: 1,
      solution: `<p class="step">谐振时 $\\omega_0L=1/(\\omega_0C)$，电抗相互抵消，$Z=R$ 为最小值。</p>
      <p class="step">因此电流最大 $I_0=U/R$；但 $U_L=U_C=QU$ 可以远大于电源电压，功率因数为 1。</p>`
    },
    {
      id: '11-4', type: 'choice', tag: '并联谐振',
      stem: 'RLC 并联电路发生谐振时，端口阻抗',
      options: ['最小', '最大，等于 R', '为零', '为纯电抗'],
      answer: 1,
      solution: `<p class="step">并联谐振时电纳相互抵消，导纳最小，故<b>阻抗最大</b>，理想情况下等于 $R$。</p>
      <p class="step">电压源激励时总电流最小，电流源激励时端口电压最大。</p>`
    },
    {
      id: '11-5', type: 'fill', tag: '品质因数', hint: '填数值',
      stem: '串联谐振电路 $L=1\\,\\mathrm{mH}$、$C=1\\,\\mu\\mathrm{F}$、$R=10\\,\\Omega$，则 $Q\\approx$ ________（保留一位小数）',
      answer: ['3.2', '3.16'],
      solution: `<p class="step">$\\omega_0=1/\\sqrt{LC}=3.16\\times10^{4}\\,\\mathrm{rad/s}$。</p>
      <p class="step">$$Q=\\frac{\\omega_0L}{R}=\\frac{3.16\\times10^{4}\\times10^{-3}}{10}=3.16\\approx3.2.$$</p>`
    },
    {
      id: '11-6', type: 'judge', tag: '波特图',
      stem: '一阶低通环节在转折频率之后，幅频特性按 $-20\\,\\mathrm{dB}$/十倍频衰减。',
      answer: true,
      solution: `<p class="step">正确。一阶环节在转折频率后幅值每增大十倍频下降 20 dB（对应 $|H|$ 下降为 1/10）。</p>
      <p class="step">二阶环节的斜率为 $-40\\,\\mathrm{dB}$/十倍频。</p>`
    },
    {
      id: '11-7', type: 'choice', tag: '滤波器',
      stem: 'RLC 串联谐振电路可用作',
      options: ['低通滤波器', '高通滤波器', '带通滤波器', '带阻滤波器'],
      answer: 2,
      solution: `<p class="step">串联谐振时阻抗最小、电流最大，谐振频率附近信号容易通过，远离谐振频率时被抑制。</p>
      <p class="step">故串联谐振电路构成<b>带通</b>滤波器；并联谐振电路构成带阻滤波器。</p>`
    },
    {
      id: '11-8', type: 'choice', tag: '截止频率',
      stem: 'RC 低通滤波器在截止频率处，$|H(\\mathrm{j}\\omega_c)|$ 为',
      options: ['$1$', '$0.707$', '$0.5$', '$0$'],
      answer: 1,
      solution: `<p class="step">$H=\\dfrac{1}{1+\\mathrm{j}\\omega/\\omega_c}$，在 $\\omega=\\omega_c$ 时 $|H|=1/\\sqrt{2}\\approx0.707$。</p>
      <p class="step">对应 $20\\lg(0.707)\\approx-3\\,\\mathrm{dB}$，即半功率点。</p>`
    }
  ]
});
