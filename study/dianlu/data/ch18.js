/* 第 18 章 均匀传输线 */
(window.DL = window.DL || { chapters: [] }).chapters.push({
  num: 18,
  title: '均匀传输线',
  brief: '分布参数电路、传输线方程、特性阻抗与无损耗线的波过程',
  intro: '当电路尺寸与工作波长可比拟时，电压、电流沿导线不再是均匀的，必须把导线看作「分布参数电路」。本章建立均匀传输线的偏微分方程，求出正弦稳态解，得到传播常数与特性阻抗；再讨论工程上最重要的无损耗传输线，包括行波、反射、驻波与波过程。',
  hours: 12,
  advice: '抓住三个核心量：传播常数 $\\gamma=\\alpha+\\mathrm{j}\\beta$、特性阻抗 $Z_c$、终端反射系数 $\\Gamma$。无损耗线是考试重点，务必掌握「匹配时无反射」与「终端短路/开路时的驻波」两种典型情况。',

  sections: [
    { no: '18.1', title: '分布参数电路', brief: '分布参数电路的提出、单位长度参数。' },
    { no: '18.2', title: '均匀传输线及其方程', brief: '均匀传输线的定义与电报方程。' },
    { no: '18.3', title: '均匀传输线方程的正弦稳态解', brief: '行波解、传播常数与特性阻抗。' },
    { no: '18.4', title: '均匀传输线的原参数和副参数', brief: 'R0、L0、G0、C0 与 γ、Zc 的关系。' },
    { no: '18.5', title: '无损耗传输线', brief: '无损耗条件、纯电阻特性阻抗与相速。' },
    { no: '18.6', title: '无损耗线方程的通解', brief: '入射波、反射波与终端边界条件。' },
    { no: '18.7', title: '无损耗线的波过程', brief: '反射系数、驻波、行波与波的折反射。' }
  ],

  structure: {
    title: '均匀传输线',
    branches: [
      { title: '分布参数与方程', leaves: ['单位长度 $R_0,L_0,G_0,C_0$', '电报方程', '$\\partial u/\\partial x=-R_0i-L_0\\partial i/\\partial t$', '$\\partial i/\\partial x=-G_0u-C_0\\partial u/\\partial t$'] },
      { title: '正弦稳态解', leaves: ['$\\dot U(x)=\\dot U_1e^{-\\gamma x}+\\dot U_2e^{\\gamma x}$', '传播常数 $\\gamma=\\alpha+\\mathrm{j}\\beta$', '特性阻抗 $Z_c$', '原参数与副参数'] },
      { title: '无损耗线', leaves: ['$\\gamma=\\mathrm{j}\\omega\\sqrt{L_0C_0}$', '$Z_c=\\sqrt{L_0/C_0}$（纯电阻）', '相速 $v=1/\\sqrt{L_0C_0}$', '波长 $\\lambda=v/f$'] },
      { title: '波过程', leaves: ['反射系数 $\\Gamma=(Z_L-Z_c)/(Z_L+Z_c)$', '匹配 $Z_L=Z_c$ 无反射', '终端短路/开路 → 驻波', '电压驻波比'] }
    ],
    note: '主线：分布参数 → 传输线方程 → 正弦稳态行波解 → 无损耗线与反射/驻波分析。'
  },

  keypoints: [
    {
      title: '传输线方程与正弦稳态解',
      level: '重点',
      body: `<p>均匀传输线单位长度参数为 $R_0$（Ω/m）、$L_0$（H/m）、$G_0$（S/m）、$C_0$（F/m），电报方程为</p>
      <p>$$\\frac{\\partial u}{\\partial x}=-R_0i-L_0\\frac{\\partial i}{\\partial t},\\qquad \\frac{\\partial i}{\\partial x}=-G_0u-C_0\\frac{\\partial u}{\\partial t}$$</p>
      <p>正弦稳态下化为 $\\dfrac{\\mathrm{d}\\dot U}{\\mathrm{d}x}=-\\dot Z_0\\dot I$、$\\dfrac{\\mathrm{d}\\dot I}{\\mathrm{d}x}=-\\dot Y_0\\dot U$，其解为</p>
      <p>$$\\dot U(x)=\\dot U_{1}e^{-\\gamma x}+\\dot U_{2}e^{\\gamma x},\\qquad \\gamma=\\sqrt{\\dot Z_0\\dot Y_0}=\\alpha+\\mathrm{j}\\beta$$</p>
      <p>$e^{-\\gamma x}$ 为沿 $+x$ 方向传播的入射波，$e^{\\gamma x}$ 为反射波；$\\alpha$ 为衰减常数，$\\beta$ 为相位常数。</p>`,
      example: `无损耗线 $\\gamma=\\mathrm{j}\\beta=\\mathrm{j}\\omega\\sqrt{L_0C_0}$，$Z_c=\\sqrt{L_0/C_0}$ 为纯电阻。`,
      pitfall: '把 $\\gamma$ 的实部与虚部作用弄混：$\\alpha$ 决定衰减，$\\beta$ 决定相位变化（$\\lambda=2\\pi/\\beta$）。'
    },
    {
      title: '无损耗传输线：特性阻抗与相速',
      level: '重点',
      body: `<p>无损耗线满足 $R_0=0$、$G_0=0$，此时</p>
      <p>$$\\gamma=\\mathrm{j}\\omega\\sqrt{L_0C_0}=\\mathrm{j}\\beta,\\qquad Z_{c}=\\sqrt{\\frac{L_0}{C_0}}$$</p>
      <p>特性阻抗为<b>纯电阻</b>，与频率无关；相速 $v=\\dfrac{1}{\\sqrt{L_0C_0}}$，波长 $\\lambda=\\dfrac{v}{f}=\\dfrac{2\\pi}{\\beta}$。</p>
      <p>沿线电压电流的幅值不衰减，只是相位随距离变化。</p>`,
      example: `$L_0=250\\,\\mathrm{nH/m}$、$C_0=100\\,\\mathrm{pF/m}$，则 $Z_c=\\sqrt{250\\times10^{-9}/100\\times10^{-12}}=50\\,\\Omega$，$v=1/\\sqrt{LC}=2\\times10^{8}\\,\\mathrm{m/s}$。`,
      pitfall: '误以为特性阻抗与频率有关（无损耗时与频率无关）；单位换算容易出错，注意 $L_0$、$C_0$ 的单位。'
    },
    {
      title: '反射系数与驻波',
      level: '难点',
      body: `<p>终端反射系数</p>
      <p>$$\\Gamma=\\frac{Z_{L}-Z_{c}}{Z_{L}+Z_{c}}$$</p>
      <p>① <b>匹配</b> $Z_L=Z_c$：$\\Gamma=0$，无反射，只有行波；② <b>终端开路</b> $Z_L\\to\\infty$：$\\Gamma=+1$，电压加倍、电流为零；③ <b>终端短路</b> $Z_L=0$：$\\Gamma=-1$，电压为零、电流加倍。</p>
      <p>当 $|\Gamma|=1$（全反射）时形成<b>驻波</b>，电压驻波比 $S=\\dfrac{1+|\\Gamma|}{1-|\\Gamma|}$。</p>`,
      example: `无损耗线 $Z_c=50\\,\\Omega$，终端接 $Z_L=100\\,\\Omega$，则 $\\Gamma=(100-50)/(100+50)=1/3$，$S=(1+1/3)/(1-1/3)=2$。`,
      pitfall: '把反射系数与驻波比公式记混；开路时电压反射同相（$\\Gamma=+1$），短路时反相（$\\Gamma=-1$）。'
    },
    {
      title: '波过程：波的折反射',
      level: '难点',
      body: `<p>传输线上的电压波、电流波遇到阻抗不连续处会发生反射与折射（透射）。在无损耗线上，波的传播速度为 $v=1/\\sqrt{L_0C_0}$，波阻抗为 $Z_c$。</p>
      <p>典型结论：① 线路末端开路时电压波加倍、电流波为零；② 末端短路时电流波加倍、电压波为零；③ 末端接匹配负载时无反射，波沿线传播到末端全部被吸收。</p>
      <p>多条线路相接时，透射波与反射波由两侧波阻抗共同决定。</p>`,
      example: `无限长无损耗线中只有入射行波，任意一点电压电流之比均为 $Z_c$。`,
      pitfall: '忽略波在阻抗不连续处的反射，会得到错误的沿线电压电流分布；行波与驻波不能混为一谈。'
    }
  ],

  formulas: [
    { name: '电报方程', tex: '\\frac{\\partial u}{\\partial x}=-R_{0}i-L_{0}\\frac{\\partial i}{\\partial t},\\qquad \\frac{\\partial i}{\\partial x}=-G_{0}u-C_{0}\\frac{\\partial u}{\\partial t}', note: '均匀传输线的基本方程。', tags: ['传输线', '重点'] },
    { name: '正弦稳态解', tex: '\\dot{U}(x)=\\dot{U}_{1}e^{-\\gamma x}+\\dot{U}_{2}e^{\\gamma x}', note: '入射波 $+$ 反射波。', tags: ['传输线', '重点'] },
    { name: '传播常数', tex: '\\gamma=\\sqrt{(R_{0}+\\mathrm{j}\\omega L_{0})(G_{0}+\\mathrm{j}\\omega C_{0})}=\\alpha+\\mathrm{j}\\beta', note: '$\\alpha$ 为衰减常数（Np/m），$\\beta$ 为相位常数（rad/m）。', tags: ['传输线', '重点'] },
    { name: '特性阻抗', tex: 'Z_{c}=\\sqrt{\\frac{R_{0}+\\mathrm{j}\\omega L_{0}}{G_{0}+\\mathrm{j}\\omega C_{0}}}', note: '无损耗时为纯电阻 $\\sqrt{L_0/C_0}$。', tags: ['传输线', '重点'] },
    { name: '无损耗线参数', tex: '\\gamma=\\mathrm{j}\\omega\\sqrt{L_{0}C_{0}},\\qquad Z_{c}=\\sqrt{\\frac{L_{0}}{C_{0}}}', note: '幅值不衰减，特性阻抗与频率无关。', tags: ['无损耗线', '重点'] },
    { name: '相速与波长', tex: 'v=\\frac{1}{\\sqrt{L_{0}C_{0}}},\\qquad \\lambda=\\frac{v}{f}=\\frac{2\\pi}{\\beta}', note: '无损耗线中波的传播速度。', tags: ['无损耗线'] },
    { name: '反射系数', tex: '\\Gamma=\\frac{Z_{L}-Z_{c}}{Z_{L}+Z_{c}}', note: '匹配时 $\\Gamma=0$；开路 $\\Gamma=+1$；短路 $\\Gamma=-1$。', tags: ['波过程', '重点'] },
    { name: '电压驻波比', tex: 'S=\\frac{1+|\\Gamma|}{1-|\\Gamma|}', note: '全反射时 $S\\to\\infty$；匹配时 $S=1$。', tags: ['波过程', '驻波'] },
    { name: '沿线输入阻抗（无损耗）', tex: 'Z_{in}(x)=Z_{c}\\frac{Z_{L}+\\mathrm{j}Z_{c}\\tan\\beta x}{Z_{c}+\\mathrm{j}Z_{L}\\tan\\beta x}', note: '由终端负载与距终端的距离决定。', tags: ['无损耗线', '难点'] }
  ],

  exercises: [
    {
      id: '18-1', type: 'choice', tag: '分布参数',
      stem: '均匀传输线的单位长度参数包括',
      options: ['只有电阻和电感', '$R_0$、$L_0$、$G_0$、$C_0$', '只有电容和电导', '只有特性阻抗'],
      answer: 1,
      solution: `<p class="step">均匀传输线用四个单位长度参数描述：电阻 $R_0$、电感 $L_0$、电导 $G_0$、电容 $C_0$。</p>
      <p class="step">它们共同决定了传播常数与特性阻抗。</p>`
    },
    {
      id: '18-2', type: 'fill', tag: '特性阻抗', hint: '填数值，单位为 Ω',
      stem: '无损耗传输线 $L_0=250\\,\\mathrm{nH/m}$、$C_0=100\\,\\mathrm{pF/m}$，则特性阻抗 $Z_c=$ ________ $\\Omega$',
      answer: ['50'],
      solution: `<p class="step">无损耗线特性阻抗：$Z_c=\\sqrt{L_0/C_0}$。</p>
      <p class="step">$$Z_c=\\sqrt{\\frac{250\\times10^{-9}}{100\\times10^{-12}}}=\\sqrt{2500}=50\\,\\Omega.$$</p>`
    },
    {
      id: '18-3', type: 'choice', tag: '匹配',
      stem: '无损耗传输线终端接负载 $Z_L=Z_c$ 时',
      options: ['全反射，形成驻波', '无反射，只有行波', '电压在末端加倍', '电流在末端加倍'],
      answer: 1,
      solution: `<p class="step">$Z_L=Z_c$ 时反射系数 $\\Gamma=(Z_c-Z_c)/(Z_c+Z_c)=0$。</p>
      <p class="step">无反射，线上只有<b>行波</b>，功率全部被负载吸收，驻波比 $S=1$。</p>`
    },
    {
      id: '18-4', type: 'choice', tag: '反射系数',
      stem: '无损耗线终端短路（$Z_L=0$）时，反射系数为',
      options: ['$\\Gamma=+1$', '$\\Gamma=-1$', '$\\Gamma=0$', '$\\Gamma=\\infty$'],
      answer: 1,
      solution: `<p class="step">$\\Gamma=\\dfrac{Z_L-Z_c}{Z_L+Z_c}=\\dfrac{0-Z_c}{0+Z_c}=-1$。</p>
      <p class="step">短路时电压反射波反相，末端电压为零、电流加倍；开路时 $\\Gamma=+1$。</p>`
    },
    {
      id: '18-5', type: 'fill', tag: '驻波比', hint: '填数值',
      stem: '反射系数 $|\\Gamma|=1/3$ 时，电压驻波比 $S=$ ________',
      answer: ['2'],
      solution: `<p class="step">$S=\\dfrac{1+|\\Gamma|}{1-|\\Gamma|}$：</p>
      <p class="step">$$S=\\frac{1+\\frac13}{1-\\frac13}=\\frac{4/3}{2/3}=2.$$</p>`
    },
    {
      id: '18-6', type: 'judge', tag: '无损耗线',
      stem: '无损耗传输线的特性阻抗是纯电阻，且与频率无关。',
      answer: true,
      solution: `<p class="step">正确。无损耗时 $Z_c=\\sqrt{L_0/C_0}$，为实数且与频率无关。</p>
      <p class="step">此时传播常数 $\\gamma=\\mathrm{j}\\omega\\sqrt{L_0C_0}$ 为纯虚数，幅值沿线不衰减。</p>`
    },
    {
      id: '18-7', type: 'choice', tag: '传播常数',
      stem: '传播常数 $\\gamma=\\alpha+\\mathrm{j}\\beta$ 中，$\\alpha$ 与 $\\beta$ 分别表示',
      options: ['相位常数与衰减常数', '衰减常数与相位常数', '波阻抗与相速', '反射系数与驻波比'],
      answer: 1,
      solution: `<p class="step">$\\alpha$ 为<b>衰减常数</b>（单位 Np/m），决定幅值衰减；$\\beta$ 为<b>相位常数</b>（rad/m），决定相位变化。</p>
      <p class="step">波长 $\\lambda=2\\pi/\\beta$。</p>`
    },
    {
      id: '18-8', type: 'judge', tag: '波过程',
      stem: '传输线末端开路时，电压波在末端加倍，电流波为零。',
      answer: true,
      solution: `<p class="step">正确。开路时 $\\Gamma=+1$，反射电压波与入射波同相叠加，末端电压加倍。</p>
      <p class="step">同时反射电流波与入射电流波反相，末端电流为零，满足开路条件。</p>`
    }
  ]
});
