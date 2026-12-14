/* 第 14 章 线性动态电路的复频域分析 */
(window.DL = window.DL || { chapters: [] }).chapters.push({
  num: 14,
  title: '线性动态电路的复频域分析',
  brief: '用拉普拉斯变换把微分方程化为代数方程：运算电路、网络函数与极零点',
  intro: '时域分析需要解微分方程，阶数越高越麻烦。本章引入拉普拉斯变换，把时域函数映射到复频域 $s$，微分运算变成乘 $s$、积分变成除 $s$，于是动态电路化为「运算电路」，可用前面熟悉的电阻电路方法求解。得到响应象函数后，用部分分式展开做反变换即可回到时域。网络函数及其极点、零点则把时域响应与频率响应联系起来。',
  hours: 16,
  advice: '先把拉普拉斯变换的基本性质和常用变换对背熟，再掌握「画运算电路 → 列代数方程 → 部分分式展开 → 反变换」四步。极点决定响应的衰减与振荡形态，是判断稳定性的关键。',

  sections: [
    { no: '14.1', title: '拉普拉斯变换的定义', brief: '单边拉普拉斯变换、收敛域与常用变换对。' },
    { no: '14.2', title: '拉普拉斯变换的基本性质', brief: '线性、时移、微分、积分与初值、终值定理。' },
    { no: '14.3', title: '拉普拉斯反变换的部分分式展开', brief: '单根、重根与共轭复根的部分分式展开。' },
    { no: '14.4', title: '运算电路', brief: '电阻、电感、电容的运算模型与附加电源。' },
    { no: '14.5', title: '应用拉普拉斯变换法分析线性电路', brief: '用运算电路求解动态电路的完整步骤。' },
    { no: '14.6', title: '网络函数的定义', brief: '$H(s)$ 的定义及其与 $H(\\mathrm{j}\\omega)$ 的关系。' },
    { no: '14.7', title: '网络函数的极点和零点', brief: '极点与零点的物理意义。' },
    { no: '14.8', title: '极点、零点与冲激响应', brief: '极点位置决定冲激响应的形态与稳定性。' },
    { no: '14.9', title: '极点、零点与频率响应', brief: '令 $s=\\mathrm{j}\\omega$ 由极零点得到频率特性。' }
  ],

  structure: {
    title: '线性动态电路的复频域分析',
    branches: [
      { title: '拉普拉斯变换', leaves: ['$F(s)=\\int_{0_-}^{\\infty}f(t)e^{-st}\\mathrm{d}t$', '线性性质', '微分 $sF-f(0_-)$', '积分 $F/s$', '初值定理 · 终值定理'] },
      { title: '反变换', leaves: ['部分分式展开', '单根 $A/(s-p)$', '重根', '共轭复根 → 衰减振荡'] },
      { title: '运算电路', leaves: ['电阻 $R$', '电感 $sL$ 串附加电源 $Li(0_-)$', '电容 $1/(sC)$ 串附加电源 $u_C(0_-)/s$', '独立源用象函数'] },
      { title: '网络函数', leaves: ['$H(s)=R(s)/E(s)$', '极点与零点', '冲激响应形态', '$s=\\mathrm{j}\\omega$ → 频率响应'] }
    ],
    note: '主线：时域 → 复频域（运算电路）→ 代数方程求解 → 反变换回时域；网络函数与极零点则把动态与频域特性统一起来。'
  },

  keypoints: [
    {
      title: '拉普拉斯变换的基本性质与常用变换对',
      level: '重点',
      body: `<p>单边拉普拉斯变换 $F(s)=\\displaystyle\\int_{0_-}^{\\infty}f(t)e^{-st}\\,\\mathrm{d}t$，$s=\\sigma+\\mathrm{j}\\omega$。</p>
      <p>常用变换对：$\\delta(t)\\to1$，$\\varepsilon(t)\\to1/s$，$e^{at}\\to1/(s-a)$，$t\\to1/s^{2}$，$\\sin\\omega t\\to\\omega/(s^{2}+\\omega^{2})$，$\\cos\\omega t\\to s/(s^{2}+\\omega^{2})$。</p>
      <p>关键性质：线性；微分 $\\mathcal{L}[f'(t)]=sF(s)-f(0_-)$；积分 $\\mathcal{L}[\\int_0^t f]=\\dfrac{F(s)}{s}$；时移 $\\mathcal{L}[f(t-a)\\varepsilon(t-a)]=e^{-as}F(s)$。</p>
      <p>初值定理 $f(0_+)=\\lim_{s\\to\\infty}sF(s)$；终值定理 $f(\\infty)=\\lim_{s\\to0}sF(s)$（要求终值存在）。</p>`,
      example: `$\\mathcal{L}[e^{-2t}]=\\dfrac{1}{s+2}$；若 $f(t)=e^{-2t}$，则 $f(0_+)=\\lim_{s\\to\\infty}\\dfrac{s}{s+2}=1$，$f(\\infty)=\\lim_{s\\to0}\\dfrac{s}{s+2}=0$。`,
      pitfall: '微分性质中的初始值项 $f(0_-)$ 最容易漏掉；终值定理只适用于终值存在的情况（含虚轴极点时不适用）。'
    },
    {
      title: '运算电路：把动态电路变成「电阻电路」',
      level: '重点',
      body: `<p>在复频域中：电阻 $R$ 不变；电感用 <b>$sL$ 串联附加电压源 $Li_L(0_-)$</b>（或 $sL$ 并联附加电流源 $i_L(0_-)/s$）；电容用 <b>$\\dfrac{1}{sC}$ 串联附加电压源 $\\dfrac{u_C(0_-)}{s}$</b>。</p>
      <p>独立电源用其象函数表示，然后按电阻电路的方法（节点法、网孔法、戴维南定理）列代数方程求解。</p>`,
      example: `RC 串联电路，$u_C(0_-)=U_0$，$U_S(s)=U/s$：$\\dfrac{U}{s}=\\left(R+\\dfrac{1}{sC}\\right)I(s)+\\dfrac{U_0}{s}$，解出 $I(s)$ 后反变换。`,
      pitfall: '忘记附加电源（初始条件）会得到错误的零状态解；附加电源的极性方向必须与初始储能一致。'
    },
    {
      title: '部分分式展开与反变换',
      level: '重点',
      body: `<p>把 $F(s)=\\dfrac{N(s)}{D(s)}$ 展开为简单分式之和：</p>
      <p>① 单实根 $p_k$：$\\dfrac{A_k}{s-p_k}$，其中 $A_k=\\left.(s-p_k)F(s)\\right|_{s=p_k}$；② 重根：$\\dfrac{A_1}{s-p}+\\dfrac{A_2}{(s-p)^2}+\\cdots$；③ 共轭复根：$s^2+2\\alpha s+\\omega_0^2$ 形式，反变换为衰减振荡。</p>
      <p>反变换时对照基本变换对：$1/(s-a)\\to e^{at}$，$1/(s-a)^2\\to te^{at}$，$\\omega/((s+\\alpha)^2+\\omega^2)\\to e^{-\\alpha t}\\sin\\omega t$。</p>`,
      example: `$F(s)=\\dfrac{1}{(s+1)(s+2)}=\\dfrac{1}{s+1}-\\dfrac{1}{s+2}$，反变换 $f(t)=(e^{-t}-e^{-2t})\\varepsilon(t)$。`,
      pitfall: '重根展开时漏项（共 $m$ 项）；共轭复根要先把分母配成标准二次式再查表。'
    },
    {
      title: '网络函数、极点与零点',
      level: '难点',
      body: `<p>网络函数 $H(s)=\\dfrac{R(s)}{E(s)}$（零状态），写成 $H(s)=K\\dfrac{\\prod(s-z_j)}{\\prod(s-p_i)}$，$z_j$ 为<b>零点</b>，$p_i$ 为<b>极点</b>。</p>
      <p><b>极点决定冲激响应的形态</b>：实极点 $p=-\\alpha$ → $e^{-\\alpha t}$；共轭复极点 → 衰减振荡；虚轴上的极点 → 等幅振荡。<b>极点全部位于左半平面时系统稳定</b>。</p>
      <p>零点影响各频率分量的幅度；令 $s=\\mathrm{j}\\omega$ 即得频率响应 $H(\\mathrm{j}\\omega)$。</p>`,
      example: `$H(s)=\\dfrac{s}{s^{2}+2s+2}$，极点 $p=-1\\pm\\mathrm{j}$ 位于左半平面，冲激响应为衰减振荡，系统稳定。`,
      pitfall: '把极点与零点的作用弄反：稳定性由<b>极点</b>决定；零点只改变幅度与相位。极点落在右半平面时系统不稳定。'
    }
  ],

  formulas: [
    { name: '拉普拉斯变换定义', tex: 'F(s)=\\int_{0_{-}}^{\\infty}f(t)e^{-st}\\,\\mathrm{d}t,\\qquad s=\\sigma+\\mathrm{j}\\omega', note: '单边变换，积分下限取 $0_-$ 以包含冲激。', tags: ['拉普拉斯', '重点'] },
    { name: '微分性质', tex: '\\mathcal{L}\\left[\\frac{\\mathrm{d}f}{\\mathrm{d}t}\\right]=sF(s)-f(0_{-})', note: '初始条件以附加项形式出现。', tags: ['拉普拉斯', '性质'] },
    { name: '积分性质', tex: '\\mathcal{L}\\left[\\int_{0_{-}}^{t}f(\\tau)\\,\\mathrm{d}\\tau\\right]=\\frac{F(s)}{s}', note: '积分相当于除以 $s$。', tags: ['拉普拉斯', '性质'] },
    { name: '初值与终值定理', tex: 'f(0_{+})=\\lim_{s\\to\\infty}sF(s),\\qquad f(\\infty)=\\lim_{s\\to0}sF(s)', note: '终值定理要求 $sF(s)$ 的极点都在左半平面。', tags: ['拉普拉斯', '定理'] },
    { name: '常用变换对', tex: '\\delta(t)\\to1,\\quad \\varepsilon(t)\\to\\frac1s,\\quad e^{at}\\to\\frac{1}{s-a},\\quad \\sin\\omega t\\to\\frac{\\omega}{s^{2}+\\omega^{2}}', note: '反变换时对照查表。', tags: ['拉普拉斯', '变换对'] },
    { name: '电感运算模型', tex: 'U_{L}(s)=sL\\,I_{L}(s)-L\\,i_{L}(0_{-})', note: '等效为 $sL$ 串联附加电压源 $Li_L(0_-)$。', tags: ['运算电路', '重点'] },
    { name: '电容运算模型', tex: 'U_{C}(s)=\\frac{1}{sC}I_{C}(s)+\\frac{u_{C}(0_{-})}{s}', note: '等效为 $1/(sC)$ 串联附加电压源 $u_C(0_-)/s$。', tags: ['运算电路', '重点'] },
    { name: '部分分式（单根）', tex: 'F(s)=\\sum_{k}\\frac{A_{k}}{s-p_{k}},\\qquad A_{k}=\\left.(s-p_{k})F(s)\\right|_{s=p_{k}}', note: '反变换为 $\\sum A_ke^{p_kt}$。', tags: ['反变换', '重点'] },
    { name: '网络函数', tex: 'H(s)=\\frac{R(s)}{E(s)}=K\\frac{\\prod_{j}(s-z_{j})}{\\prod_{i}(s-p_{i})}', note: '零状态下的响应与激励象函数之比。', tags: ['网络函数', '重点'] },
    { name: '极点与稳定性', tex: '\\operatorname{Re}(p_{i})<0\\ \\Rightarrow\\ \\text{稳定}', note: '左半平面极点 → 响应衰减；右半平面 → 发散。', tags: ['极点', '难点'] },
    { name: '频率响应', tex: 'H(\\mathrm{j}\\omega)=H(s)\\big|_{s=\\mathrm{j}\\omega}', note: '由极零点可直接分析幅频与相频特性。', tags: ['网络函数', '频率响应'] }
  ],

  exercises: [
    {
      id: '14-1', type: 'choice', tag: '变换对',
      stem: '$\\mathcal{L}[e^{-2t}\\varepsilon(t)]$ 等于',
      options: ['$\\dfrac{1}{s-2}$', '$\\dfrac{1}{s+2}$', '$\\dfrac{2}{s+2}$', '$\\dfrac{1}{s^{2}+4}$'],
      answer: 1,
      solution: `<p class="step">由 $\\mathcal{L}[e^{at}]=\\dfrac{1}{s-a}$，取 $a=-2$：</p>
      <p class="step">$$\\mathcal{L}[e^{-2t}]=\\frac{1}{s+2}.$$</p>`
    },
    {
      id: '14-2', type: 'choice', tag: '微分性质',
      stem: '若 $f(t)$ 的拉普拉斯变换为 $F(s)$，则 $\\mathcal{L}[f\'(t)]$ 为',
      options: ['$sF(s)$', '$sF(s)-f(0_-)$', '$F(s)/s$', '$F(s)-f(0_-)$'],
      answer: 1,
      solution: `<p class="step">微分性质：$\\mathcal{L}[f'(t)]=sF(s)-f(0_-)$。</p>
      <p class="step">初始条件以附加项形式出现，这一项正是运算电路中附加电源的来源。</p>`
    },
    {
      id: '14-3', type: 'choice', tag: '运算电路',
      stem: '在复频域中，电感元件的运算阻抗为',
      options: ['$\\mathrm{j}\\omega L$', '$sL$', '$L/s$', '$1/(sL)$'],
      answer: 1,
      solution: `<p class="step">由 $u=L\\,\\mathrm{d}i/\\mathrm{d}t$ 与微分性质得 $U(s)=sLI(s)-Li(0_-)$。</p>
      <p class="step">故电感的运算阻抗为 <b>$sL$</b>，并需串联附加电压源 $Li(0_-)$。</p>`
    },
    {
      id: '14-4', type: 'fill', tag: '反变换', hint: '填系数，如 1',
      stem: '$\\dfrac{1}{(s+1)(s+2)}=\\dfrac{A}{s+1}+\\dfrac{B}{s+2}$，则 $A=$ ________',
      answer: ['1'],
      solution: `<p class="step">$A=\\left.(s+1)F(s)\\right|_{s=-1}=\\dfrac{1}{-1+2}=1$。</p>
      <p class="step">同理 $B=\\left.(s+2)F(s)\\right|_{s=-2}=\\dfrac{1}{-2+1}=-1$。</p>
      <p class="step">故 $f(t)=(e^{-t}-e^{-2t})\\varepsilon(t)$。</p>`
    },
    {
      id: '14-5', type: 'choice', tag: '极点与稳定性',
      stem: '网络函数的极点在左半平面时，系统',
      options: ['不稳定', '稳定，冲激响应衰减', '等幅振荡', '无法判断'],
      answer: 1,
      solution: `<p class="step">极点位于左半平面（实部为负）时，冲激响应随时间衰减，系统<b>稳定</b>。</p>
      <p class="step">极点在虚轴上为等幅振荡（临界稳定），在右半平面则响应发散、不稳定。</p>`
    },
    {
      id: '14-6', type: 'judge', tag: '终值定理',
      stem: '终值定理 $f(\\infty)=\\lim_{s\\to0}sF(s)$ 对任何信号都适用。',
      answer: false,
      solution: `<p class="step">不正确。终值定理要求 $sF(s)$ 的极点全部位于左半平面（即终值存在）。</p>
      <p class="step">若存在虚轴或右半平面极点（如等幅振荡或发散信号），终值不存在，定理不适用。</p>`
    },
    {
      id: '14-7', type: 'choice', tag: '网络函数',
      stem: '由网络函数 $H(s)$ 求频率响应时，应令',
      options: ['$s=0$', '$s=\\mathrm{j}\\omega$', '$s=\\infty$', '$s=-1$'],
      answer: 1,
      solution: `<p class="step">频率响应是网络函数在虚轴上的取值：$H(\\mathrm{j}\\omega)=H(s)|_{s=\\mathrm{j}\\omega}$。</p>
      <p class="step">由极零点即可分析幅频与相频特性。</p>`
    },
    {
      id: '14-8', type: 'judge', tag: '初始条件',
      stem: '用运算电路分析动态电路时，初始条件通过附加电源体现，不能遗漏。',
      answer: true,
      solution: `<p class="step">正确。电感、电容的运算模型中都含有由初始条件决定的附加电源。</p>
      <p class="step">漏掉附加电源等于把电路当作零状态处理，会得到错误结果。</p>`
    }
  ]
});
