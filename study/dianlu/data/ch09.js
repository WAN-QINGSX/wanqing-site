/* 第 9 章 正弦稳态电路的分析 */
(window.DL = window.DL || { chapters: [] }).chapters.push({
  num: 9,
  title: '正弦稳态电路的分析',
  brief: '阻抗与导纳、相量图、四种功率与复功率，以及最大功率传输',
  intro: '有了相量法，正弦稳态电路的分析就与直流电阻电路非常相似：把电阻换成阻抗、电导换成导纳，串并联、分压分流、节点法、网孔法、戴维南定理都可以照搬。本章的重点是功率：有功、无功、视在功率与功率因数的物理意义，以及复功率的守恒性质和最大功率传输条件。',
  hours: 14,
  advice: '阻抗、导纳的串并联公式与电阻完全对应，做题时把 $\\dot U$、$\\dot I$ 当作「直流电压电流」直接套用前面章节的方法即可。功率部分要分清「功率因数角是电压超前电流的相位差」，并掌握提高功率因数的并联电容公式。',

  sections: [
    { no: '9.1', title: '阻抗和导纳', brief: '阻抗与导纳的定义、串并联等效、阻抗三角形。' },
    { no: '9.2', title: '电路的相量图', brief: '用相量图定性分析电压电流关系与相位关系。' },
    { no: '9.3', title: '正弦稳态电路的分析', brief: '相量形式的节点法、网孔法与戴维南定理。' },
    { no: '9.4', title: '正弦稳态电路的功率', brief: '瞬时功率、有功功率、无功功率、视在功率与功率因数。' },
    { no: '9.5', title: '复功率', brief: '复功率的定义、守恒性质与功率三角形。' },
    { no: '9.6', title: '最大功率传输', brief: '共轭匹配条件与最大功率计算。' }
  ],

  structure: {
    title: '正弦稳态电路的分析',
    branches: [
      { title: '阻抗与导纳', leaves: ['$Z=R+\\mathrm{j}X=|Z|\\angle\\varphi$', '$Y=G+\\mathrm{j}B=1/Z$', '串联 $Z=\\sum Z_k$', '并联 $Y=\\sum Y_k$', '阻抗三角形'] },
      { title: '分析方法', leaves: ['相量图定性分析', '节点电压法（相量）', '网孔电流法（相量）', '戴维南等效（相量）'] },
      { title: '功率', leaves: ['有功 $P=UI\\cos\\varphi$', '无功 $Q=UI\\sin\\varphi$', '视在 $S=UI$', '功率因数 $\\lambda=\\cos\\varphi$', '复功率 $\\tilde S=P+\\mathrm{j}Q$'] },
      { title: '工程问题', leaves: ['共轭匹配最大功率', '提高功率因数', '并联电容补偿', '复功率守恒'] }
    ],
    note: '主线：相量把正弦稳态电路变成「复数电阻电路」，分析方法完全照搬；功率部分则需要重新建立一套概念体系。'
  },

  keypoints: [
    {
      title: '阻抗与导纳：把正弦稳态电路变成「复数电阻电路」',
      level: '重点',
      body: `<p>阻抗 $Z=\\dfrac{\\dot U}{\\dot I}=R+\\mathrm{j}X=|Z|\\angle\\varphi$；导纳 $Y=\\dfrac{1}{Z}=G+\\mathrm{j}B$。</p>
      <p>串联 $Z=\\sum Z_k$（与电阻串联相同）；并联 $Y=\\sum Y_k$（与电导并联相同）。</p>
      <p>电阻 $Z=R$；电感 $Z=\\mathrm{j}\\omega L$；电容 $Z=\\dfrac{1}{\\mathrm{j}\\omega C}=-\\mathrm{j}\\dfrac{1}{\\omega C}$。</p>
      <p>阻抗三角形：$|Z|=\\sqrt{R^{2}+X^{2}}$，$\\varphi=\\arctan(X/R)$。</p>`,
      example: `$R=3\\,\\Omega$ 与 $X_L=4\\,\\Omega$ 串联，$Z=3+\\mathrm{j}4=5\\angle53.13^{\\circ}\\,\\Omega$。`,
      pitfall: '并联时误用阻抗相加（应使用导纳相加）；阻抗角 $\\varphi$ 正是电压超前电流的相位差，感性为正、容性为负。'
    },
    {
      title: '四种功率与功率因数',
      level: '重点',
      body: `<p>设 $\\varphi=\\varphi_u-\\varphi_i$ 为功率因数角：</p>
      <p>有功功率 $P=UI\\cos\\varphi$（单位 W，电阻消耗）；无功功率 $Q=UI\\sin\\varphi$（单位 var，电感、电容与电源交换）；视在功率 $S=UI=\\sqrt{P^{2}+Q^{2}}$（单位 VA）；功率因数 $\\lambda=\\cos\\varphi=P/S$。</p>
      <p>感性负载 $\\varphi>0$、$Q>0$；容性负载 $\\varphi<0$、$Q<0$。</p>`,
      example: `$U=220\\,\\mathrm{V}$、$I=10\\,\\mathrm{A}$、$\\cos\\varphi=0.8$（感性），则 $S=2200\\,\\mathrm{VA}$，$P=1760\\,\\mathrm{W}$，$Q=1320\\,\\mathrm{var}$。`,
      pitfall: '把无功功率当成「被消耗的功率」是概念错误：它只是在电源与负载之间来回交换，不做功但占用线路容量。'
    },
    {
      title: '复功率及其守恒',
      level: '重点',
      body: `<p>复功率 $\\tilde S=\\dot U\\dot I^{*}=P+\\mathrm{j}Q=S\\angle\\varphi$，其中 $\\dot I^{*}$ 是电流相量的共轭。</p>
      <p><b>复功率守恒</b>：整个电路中 $\\sum\\tilde S=0$，即有功功率之和与无功功率之和分别守恒：$\\sum P=0$、$\\sum Q=0$。注意<b>视在功率不守恒</b>。</p>`,
      example: `电源发出 $\\tilde S=1000+\\mathrm{j}600\\,\\mathrm{VA}$，则各负载吸收的复功率之和为 $1000+\\mathrm{j}600$，可用来检验计算结果。`,
      pitfall: '把 $\\dot U\\dot I$（不取共轭）当成复功率；视在功率 $S$ 不满足守恒，只有 $P$、$Q$ 分别守恒。'
    },
    {
      title: '最大功率传输与功率因数提高',
      level: '难点',
      body: `<p><b>共轭匹配</b>：$Z_L=Z_{eq}^{*}=R_{eq}-\\mathrm{j}X_{eq}$ 时负载获最大功率 $P_{\\max}=\\dfrac{U_{oc}^{2}}{4R_{eq}}$（$U_{oc}$ 为戴维南开路电压的有效值）。</p>
      <p><b>提高功率因数</b>：在感性负载两端并联电容 $C$，使 $\\cos\\varphi$ 从 $\\cos\\varphi_1$ 提高到 $\\cos\\varphi_2$：</p>
      <p>$$C=\\frac{P(\\tan\\varphi_{1}-\\tan\\varphi_{2})}{\\omega U^{2}}$$</p>
      <p>并联电容后线路电流下降、线路损耗减少，但<b>负载本身的功率与功率因数不变</b>。</p>`,
      example: `$P=10\\,\\mathrm{kW}$、$U=220\\,\\mathrm{V}$、$\\cos\\varphi_1=0.6$ 提高到 $\\cos\\varphi_2=0.9$，$\\omega=314$ 时 $C=\\dfrac{10^{4}(\\tan53.13^{\\circ}-\\tan25.84^{\\circ})}{314\\times220^{2}}\\approx 6.8\\times10^{-4}\\,\\mathrm{F}$。`,
      pitfall: '把功率因数提高理解成「负载本身变好了」是错误的：并联电容只改变电源侧看到的功率因数，负载的有功功率不变。'
    }
  ],

  formulas: [
    { name: '阻抗', tex: 'Z=\\frac{\\dot{U}}{\\dot{I}}=R+\\mathrm{j}X=|Z|\\angle\\varphi', note: '$\\varphi$ 为电压超前电流的相位差；感性 $X>0$，容性 $X<0$。', tags: ['阻抗', '重点'] },
    { name: '导纳', tex: 'Y=\\frac{1}{Z}=G+\\mathrm{j}B', note: '并联电路用导纳相加最方便。', tags: ['导纳', '重点'] },
    { name: '阻抗串并联', tex: 'Z_{\\mathrm{s}}=\\sum_{k}Z_{k},\\qquad Y_{\\mathrm{p}}=\\sum_{k}Y_{k}', note: '与电阻串并联公式形式一致。', tags: ['阻抗', '等效'] },
    { name: '元件阻抗', tex: 'Z_{R}=R,\\qquad Z_{L}=\\mathrm{j}\\omega L,\\qquad Z_{C}=\\frac{1}{\\mathrm{j}\\omega C}', note: '电感阻抗为正虚数，电容阻抗为负虚数。', tags: ['阻抗', '元件'] },
    { name: '有功功率', tex: 'P=UI\\cos\\varphi=I^{2}R=\\frac{U_{R}^{2}}{R}', note: '单位 W；只有电阻消耗有功功率。', tags: ['功率', '重点'] },
    { name: '无功功率', tex: 'Q=UI\\sin\\varphi=I^{2}X', note: '单位 var；电感 $Q>0$，电容 $Q<0$。', tags: ['功率', '重点'] },
    { name: '视在功率与功率因数', tex: 'S=UI=\\sqrt{P^{2}+Q^{2}},\\qquad \\lambda=\\cos\\varphi=\\frac{P}{S}', note: '功率三角形；视在功率不守恒。', tags: ['功率', '功率因数'] },
    { name: '复功率', tex: '\\tilde{S}=\\dot{U}\\dot{I}^{*}=P+\\mathrm{j}Q=S\\angle\\varphi', note: '$\\sum\\tilde S=0$，即 $\\sum P=0$、$\\sum Q=0$。', tags: ['复功率', '重点'] },
    { name: '最大功率传输', tex: 'Z_{L}=Z_{eq}^{*}\\ \\Rightarrow\\ P_{\\max}=\\frac{U_{oc}^{2}}{4R_{eq}}', note: '纯电阻负载时 $R_L=|Z_{eq}|$。', tags: ['最大功率', '重点'] },
    { name: '提高功率因数的并联电容', tex: 'C=\\frac{P\\left(\\tan\\varphi_{1}-\\tan\\varphi_{2}\\right)}{\\omega U^{2}}', note: '并联电容只改变电源侧功率因数，负载功率不变。', tags: ['功率因数', '工程'] }
  ],

  exercises: [
    {
      id: '9-1', type: 'choice', tag: '阻抗',
      stem: '$R=3\\,\\Omega$ 与 $X_L=4\\,\\Omega$ 串联，阻抗 $Z$ 为',
      options: ['$7\\,\\Omega$', '$5\\angle53.13^{\\circ}\\,\\Omega$', '$5\\angle-53.13^{\\circ}\\,\\Omega$', '$3-\\mathrm{j}4\\,\\Omega$'],
      answer: 1,
      solution: `<p class="step">$Z=R+\\mathrm{j}X_L=3+\\mathrm{j}4$。</p>
      <p class="step">模 $|Z|=\\sqrt{3^{2}+4^{2}}=5$，辐角 $\\varphi=\\arctan(4/3)=53.13^{\\circ}$。</p>
      <p class="step">故 $Z=5\\angle53.13^{\\circ}\\,\\Omega$，呈感性。</p>`
    },
    {
      id: '9-2', type: 'fill', tag: '有功功率', hint: '填数值，单位为 W',
      stem: '$U=220\\,\\mathrm{V}$、$I=10\\,\\mathrm{A}$、$\\cos\\varphi=0.8$，有功功率 $P=$ ________ W',
      answer: ['1760'],
      solution: `<p class="step">$P=UI\\cos\\varphi$：</p>
      <p class="step">$$P=220\\times10\\times0.8=1760\\,\\mathrm{W}.$$</p>
      <p class="step">视在功率 $S=2200\\,\\mathrm{VA}$，无功功率 $Q=UI\\sin\\varphi=2200\\times0.6=1320\\,\\mathrm{var}$。</p>`
    },
    {
      id: '9-3', type: 'choice', tag: '复功率',
      stem: '复功率的定义为',
      options: ['$\\tilde S=\\dot U\\dot I$', '$\\tilde S=\\dot U\\dot I^{*}$', '$\\tilde S=U I$', '$\\tilde S=\\dot U^{*}\\dot I$'],
      answer: 1,
      solution: `<p class="step">复功率 $\\tilde S=\\dot U\\dot I^{*}=P+\\mathrm{j}Q$。</p>
      <p class="step">取电流共轭后，实部为有功功率、虚部为无功功率，且 $\\sum\\tilde S=0$。</p>`
    },
    {
      id: '9-4', type: 'judge', tag: '功率守恒',
      stem: '正弦稳态电路中，整个电路的视在功率满足守恒，即各元件视在功率之和为零。',
      answer: false,
      solution: `<p class="step">不正确。守恒的是<b>有功功率</b>与<b>无功功率</b>（即复功率守恒）。</p>
      <p class="step">视在功率 $S=|\\tilde S|$ 是模值，不满足代数叠加，例如电感与电容的无功相互补偿后，视在功率会小于两者之和。</p>`
    },
    {
      id: '9-5', type: 'choice', tag: '最大功率',
      stem: '等效内阻抗 $Z_{eq}=4+\\mathrm{j}3\\,\\Omega$，负载为纯电阻时获得最大功率的条件是',
      options: ['$R_L=4\\,\\Omega$', '$R_L=3\\,\\Omega$', '$R_L=5\\,\\Omega$', '$R_L=7\\,\\Omega$'],
      answer: 2,
      solution: `<p class="step">负载为纯电阻时，最大功率条件为 $R_L=|Z_{eq}|$：</p>
      <p class="step">$$|Z_{eq}|=\\sqrt{4^{2}+3^{2}}=5\\,\\Omega.$$</p>
      <p class="step">若负载可为任意阻抗，则共轭匹配 $Z_L=4-\\mathrm{j}3\\,\\Omega$。</p>`
    },
    {
      id: '9-6', type: 'choice', tag: '功率因数',
      stem: '在感性负载两端并联电容以提高功率因数，其结果是',
      options: ['负载的有功功率增大', '电源侧电流减小，线路损耗降低', '负载本身的功率因数改变', '负载消耗的无功功率不变'],
      answer: 1,
      solution: `<p class="step">并联电容后，电容提供的容性无功补偿了负载的感性无功，电源侧电流减小、线路损耗降低。</p>
      <p class="step">负载本身的有功功率、无功功率与功率因数均不变，改变的是电源侧看到的功率因数。</p>`
    },
    {
      id: '9-7', type: 'fill', tag: '导纳', hint: '填数值，单位为 S',
      stem: '阻抗 $Z=5\\,\\Omega$（纯电阻）对应的导纳 $Y=$ ________ S',
      answer: ['0.2'],
      solution: `<p class="step">$Y=1/Z$：</p>
      <p class="step">$$Y=\\frac{1}{5}=0.2\\,\\mathrm{S}.$$</p>`
    },
    {
      id: '9-8', type: 'judge', tag: '阻抗角',
      stem: '阻抗角 $\\varphi$ 就是电压超前电流的相位差，感性电路 $\\varphi>0$。',
      answer: true,
      solution: `<p class="step">正确。$Z=|Z|\\angle\\varphi=\\dot U/\\dot I$，故 $\\varphi=\\varphi_u-\\varphi_i$。</p>
      <p class="step">感性负载 $X>0$、$\\varphi>0$；容性负载 $X<0$、$\\varphi<0$。</p>`
    }
  ]
});
