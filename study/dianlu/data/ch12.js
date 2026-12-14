/* 第 12 章 三相电路 */
(window.DL = window.DL || { chapters: [] }).chapters.push({
  num: 12,
  title: '三相电路',
  brief: '对称三相电源、星形与三角形联结、线量与相量的关系、三相功率',
  intro: '三相电路是电力系统中电能产生、传输与使用的基本形式。对称三相电源由三个幅值相等、频率相同、相位互差 $120^{\\circ}$ 的正弦电压组成；负载可接成星形或三角形。本章重点是线电压与相电压、线电流与相电流的换算关系，对称三相电路「化为一相计算」的方法，以及三相功率的计算与二瓦特表法。',
  hours: 12,
  advice: '先判断联结方式（Y 还是 Δ），再套用线相关系；对称电路一律先化成一相求解，再按对称性写出其余两相。不对称电路要特别注意中性线的作用。',

  sections: [
    { no: '12.1', title: '三相电路', brief: '对称三相电源的构成、相序与三相电路的连接方式。' },
    { no: '12.2', title: '线电压（电流）与相电压（电流）的关系', brief: '星形与三角形联结下线量与相量的关系及相位关系。' },
    { no: '12.3', title: '对称三相电路的计算', brief: '化为一相计算的方法与中性线的作用。' },
    { no: '12.4', title: '不对称三相电路的概念', brief: '中性点位移、中性线的作用与不对称负载的计算。' },
    { no: '12.5', title: '三相电路的功率', brief: '三相有功、无功、视在功率与二瓦特表法。' }
  ],

  structure: {
    title: '三相电路',
    branches: [
      { title: '对称三相电源', leaves: ['幅值相等 · 频率相同', '相位互差 $120^{\\circ}$', '正序 $A\\to B\\to C$', '瞬时值之和为零'] },
      { title: '联结与线相关系', leaves: ['Y 接：$U_L=\\sqrt3U_P$，$I_L=I_P$', 'Δ 接：$U_L=U_P$，$I_L=\\sqrt3I_P$', 'Y 接线电压超前相电压 $30^{\\circ}$', 'Δ 接线电流滞后相电流 $30^{\\circ}$'] },
      { title: '计算方法', leaves: ['对称电路化为一相', '中性线电流为零', '不对称需考虑中性点位移', '中性线保证相电压对称'] },
      { title: '三相功率', leaves: ['$P=\\sqrt3U_LI_L\\cos\\varphi$', '$Q=\\sqrt3U_LI_L\\sin\\varphi$', '$S=\\sqrt3U_LI_L$', '二瓦特表法 $P=P_1+P_2$'] }
    ],
    note: '主线：先分清联结方式与线相关系 → 对称时化为一相求解 → 最后用三相功率公式汇总；二瓦特表法适用于三相三线制。'
  },

  keypoints: [
    {
      title: '星形与三角形的线相关系',
      level: '重点',
      body: `<p><b>星形（Y）联结</b>：线电压 $U_L=\\sqrt{3}U_P$，线电流等于相电流 $I_L=I_P$；线电压在相位上<b>超前</b>对应相电压 $30^{\\circ}$。</p>
      <p><b>三角形（Δ）联结</b>：线电压等于相电压 $U_L=U_P$，线电流 $I_L=\\sqrt{3}I_P$；线电流在相位上<b>滞后</b>对应相电流 $30^{\\circ}$。</p>
      <p>记忆：Y 接「线电压大 $\\sqrt{3}$ 倍」，Δ 接「线电流大 $\\sqrt{3}$ 倍」。</p>`,
      example: `Y 接对称负载 $U_P=220\\,\\mathrm{V}$、$I_P=10\\,\\mathrm{A}$，则 $U_L=380\\,\\mathrm{V}$、$I_L=10\\,\\mathrm{A}$；若改为 Δ 接且相量不变，则 $U_L=220\\,\\mathrm{V}$、$I_L=17.3\\,\\mathrm{A}$。`,
      pitfall: '把 Y 接与 Δ 接的 $\\sqrt{3}$ 关系记反；相位上 Y 接是线电压超前、Δ 接是线电流滞后，不要混淆。'
    },
    {
      title: '对称三相电路：化为一相计算',
      level: '重点',
      body: `<p>对称三相电路中，三相负载与电源均对称，中性线电流为零，因此可以<b>取出一相单独计算</b>，再根据对称关系写出另外两相（相位各差 $120^{\\circ}$）。</p>
      <p>若为 Δ 接负载，可先等效为 Y 接（$Z_Y=Z_\\Delta/3$），再化为一相求解，最后还原为 Δ 接的线量。</p>`,
      example: `对称 Y 接负载每相 $Z=10\\angle30^{\\circ}\\,\\Omega$，电源相电压 $220\\,\\mathrm{V}$，则相电流 $I_P=22\\angle-30^{\\circ}\\,\\mathrm{A}$，线电流相同。`,
      pitfall: 'Δ 接负载直接按线电压等于相电压计算时，要记住相电流与线电流之间还有 $\\sqrt{3}$ 与 $30^{\\circ}$ 的关系；等效 Y 接时 $Z_Y=Z_\\Delta/3$ 不能写反。'
    },
    {
      title: '中性线的作用与不对称三相电路',
      level: '难点',
      body: `<p>星形负载不对称时，若<b>有中性线</b>，各相负载电压仍等于电源相电压，负载正常工作；若<b>无中性线</b>，中性点电位发生位移（中性点电压 $U_{N'N}\\ne0$），各相电压不再对称，可能使某相电压过高而烧坏负载。</p>
      <p>不对称三相电路必须按一般方法（节点法）求解，不能化为一相。</p>`,
      example: `三相四线制中，中性线断线后，负载轻的一相电压升高、重的一相电压降低，这就是中性点位移的后果。`,
      pitfall: '认为「中性线没有电流就可以去掉」是错误的：对称时中性线电流为零，但不对称时它是保证相电压对称的关键。'
    },
    {
      title: '三相功率与二瓦特表法',
      level: '重点',
      body: `<p>对称三相电路的功率：</p>
      <p>$$P=\\sqrt{3}U_LI_L\\cos\\varphi=3U_PI_P\\cos\\varphi,\\quad Q=\\sqrt{3}U_LI_L\\sin\\varphi,\\quad S=\\sqrt{3}U_LI_L$$</p>
      <p>其中 $\\varphi$ 是<b>相电压与相电流</b>的相位差（功率因数角）。</p>
      <p><b>二瓦特表法</b>（三相三线制）：$P=P_1+P_2$，$Q=\\sqrt{3}(P_1-P_2)$，$\\tan\\varphi=\\sqrt{3}\\dfrac{P_1-P_2}{P_1+P_2}$。</p>`,
      example: `对称三相负载 $U_L=380\\,\\mathrm{V}$、$I_L=10\\,\\mathrm{A}$、$\\cos\\varphi=0.8$，则 $P=\\sqrt{3}\\times380\\times10\\times0.8\\approx5.27\\,\\mathrm{kW}$。`,
      pitfall: '功率因数角 $\\varphi$ 必须取<b>相</b>电压与<b>相</b>电流的相位差；用线量公式时不要把线电压与相电流的相位差误当成 $\\varphi$。'
    }
  ],

  formulas: [
    { name: '对称三相相电压', tex: '\\begin{aligned}u_{A}&=U_{m}\\cos\\omega t\\\\ u_{B}&=U_{m}\\cos(\\omega t-120^{\\circ})\\\\ u_{C}&=U_{m}\\cos(\\omega t+120^{\\circ})\\end{aligned}', note: '正序；任一时刻三相电压之和为零。', tags: ['三相电源', '重点'] },
    { name: '星形联结线相关系', tex: 'U_{L}=\\sqrt{3}U_{P},\\qquad I_{L}=I_{P}', note: '线电压超前对应相电压 $30^{\\circ}$。', tags: ['星形', '重点'] },
    { name: '三角形联结线相关系', tex: 'U_{L}=U_{P},\\qquad I_{L}=\\sqrt{3}I_{P}', note: '线电流滞后对应相电流 $30^{\\circ}$。', tags: ['三角形', '重点'] },
    { name: 'Δ → Y 等效', tex: 'Z_{Y}=\\frac{Z_{\\Delta}}{3}', note: '对称三角形负载化为等效星形后再按一相计算。', tags: ['等效', '计算'] },
    { name: '对称三相有功功率', tex: 'P=\\sqrt{3}U_{L}I_{L}\\cos\\varphi=3U_{P}I_{P}\\cos\\varphi', note: '$\\varphi$ 为相电压与相电流的相位差。', tags: ['功率', '重点'] },
    { name: '对称三相无功与视在功率', tex: 'Q=\\sqrt{3}U_{L}I_{L}\\sin\\varphi,\\qquad S=\\sqrt{3}U_{L}I_{L}', note: '功率三角形关系仍成立：$S^{2}=P^{2}+Q^{2}$。', tags: ['功率'] },
    { name: '二瓦特表法', tex: 'P=P_{1}+P_{2},\\qquad Q=\\sqrt{3}\\left(P_{1}-P_{2}\\right)', note: '适用于三相三线制；功率因数可由 $\\tan\\varphi=\\sqrt3(P_1-P_2)/(P_1+P_2)$ 求出。', tags: ['功率', '测量'] },
    { name: '中性点位移电压', tex: '\\dot{U}_{N\'N}=\\frac{\\sum \\dot{U}_{k}/Z_{k}}{\\sum 1/Z_{k}}', note: '无中性线且负载不对称时出现；对称时为零。', tags: ['不对称', '难点'] },
    { name: '三相瞬时功率', tex: 'p=p_{A}+p_{B}+p_{C}=3U_{P}I_{P}\\cos\\varphi=\\text{常数}', note: '对称三相电路瞬时功率恒定，这是三相制的优点之一。', tags: ['功率', '性质'] }
  ],

  exercises: [
    {
      id: '12-1', type: 'fill', tag: '星形联结', hint: '填数值，单位为 V',
      stem: '对称三相电源星形联结，相电压 $U_P=220\\,\\mathrm{V}$，则线电压 $U_L=$ ________ V',
      answer: ['380', '381', '381.1'],
      solution: `<p class="step">星形联结：$U_L=\\sqrt{3}U_P$。</p>
      <p class="step">$$U_L=1.732\\times220\\approx381\\,\\mathrm{V}\\approx380\\,\\mathrm{V}.$$</p>
      <p class="step">工程上常称 380/220 V 三相四线制。</p>`
    },
    {
      id: '12-2', type: 'choice', tag: '三角形联结',
      stem: '对称三相负载三角形联结，若相电流 $I_P=10\\,\\mathrm{A}$，则线电流 $I_L=$',
      options: ['$10\\,\\mathrm{A}$', '$17.3\\,\\mathrm{A}$', '$5.77\\,\\mathrm{A}$', '$30\\,\\mathrm{A}$'],
      answer: 1,
      solution: `<p class="step">三角形联结：$I_L=\\sqrt{3}I_P$。</p>
      <p class="step">$$I_L=1.732\\times10\\approx17.3\\,\\mathrm{A}.$$</p>
      <p class="step">线电流滞后对应相电流 $30^{\\circ}$。</p>`
    },
    {
      id: '12-3', type: 'fill', tag: '三相功率', hint: '填数值，单位为 kW，保留两位小数',
      stem: '对称三相负载 $U_L=380\\,\\mathrm{V}$、$I_L=10\\,\\mathrm{A}$、$\\cos\\varphi=0.8$，有功功率 $P\\approx$ ________ kW',
      answer: ['5.27', '5.26'],
      solution: `<p class="step">$P=\\sqrt{3}U_LI_L\\cos\\varphi$：</p>
      <p class="step">$$P=1.732\\times380\\times10\\times0.8\\approx5267\\,\\mathrm{W}\\approx5.27\\,\\mathrm{kW}.$$</p>`
    },
    {
      id: '12-4', type: 'judge', tag: '中性线',
      stem: '三相四线制中，由于对称负载时中性线电流为零，因此中性线可以随意去掉。',
      answer: false,
      solution: `<p class="step">不正确。对称负载时中性线电流确实为零，但一旦负载不对称，中性线是保证各相电压等于电源相电压的关键。</p>
      <p class="step">去掉中性线会发生中性点位移，使某些相电压过高，可能烧坏负载。</p>`
    },
    {
      id: '12-5', type: 'choice', tag: '相位关系',
      stem: '星形联结中，线电压与对应相电压的相位关系是',
      options: ['线电压超前相电压 $30^{\\circ}$', '线电压滞后相电压 $30^{\\circ}$', '同相', '反相'],
      answer: 0,
      solution: `<p class="step">星形联结中 $\\dot U_{AB}=\\dot U_A-\\dot U_B=\\sqrt{3}\\dot U_A\\angle30^{\\circ}$。</p>
      <p class="step">故线电压<b>超前</b>对应相电压 $30^{\\circ}$；三角形联结中则是线电流滞后相电流 $30^{\\circ}$。</p>`
    },
    {
      id: '12-6', type: 'choice', tag: '二瓦特表法',
      stem: '用二瓦特表法测量三相三线制电路的功率，下列说法正确的是',
      options: ['总功率 $P=P_1+P_2$', '总功率 $P=P_1\\times P_2$', '只适用于不对称负载', '不能测无功功率'],
      answer: 0,
      solution: `<p class="step">二瓦特表法：三相总功率 $P=P_1+P_2$。</p>
      <p class="step">同时可由 $Q=\\sqrt{3}(P_1-P_2)$ 求无功功率，适用于三相三线制（负载对称与否均可）。</p>`
    },
    {
      id: '12-7', type: 'judge', tag: '瞬时功率',
      stem: '对称三相电路的瞬时功率为常数，这是三相制相对于单相制的重要优点。',
      answer: true,
      solution: `<p class="step">正确。三相瞬时功率之和 $p=3U_PI_P\\cos\\varphi$ 为常数，不随时间波动。</p>
      <p class="step">因此三相电机转矩平稳、振动小，这是三相制被广泛采用的原因之一。</p>`
    },
    {
      id: '12-8', type: 'fill', tag: '等效变换', hint: '填数值，单位为 Ω',
      stem: '对称三角形负载每相 $Z_\\Delta=30\\,\\Omega$，等效为星形时每相 $Z_Y=$ ________ $\\Omega$',
      answer: ['10'],
      solution: `<p class="step">Δ → Y 等效：$Z_Y=Z_\\Delta/3$。</p>
      <p class="step">$$Z_Y=\\frac{30}{3}=10\\,\\Omega.$$</p>
      <p class="step">等效后即可按「一相」方法求解对称三相电路。</p>`
    }
  ]
});
