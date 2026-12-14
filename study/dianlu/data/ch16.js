/* 第 16 章 二端口网络 */
(window.DL = window.DL || { chapters: [] }).chapters.push({
  num: 16,
  title: '二端口网络',
  brief: 'Z、Y、H、T 四组参数，等效电路、转移函数、连接方式与回转器',
  intro: '二端口网络研究的是「输入端口」与「输出端口」之间的传递关系，是分析放大器、滤波器、传输线等双口器件的通用工具。本章给出四组端口参数（Z、Y、H、T），说明各自的物理意义与适用场合，给出等效电路与转移函数，最后讨论二端口的串联、并联、级联以及回转器、负阻抗变换器这两种特殊元件。',
  hours: 14,
  advice: '先分清四组参数的自变量与因变量：Z 参数用电流表示电压，Y 参数用电压表示电流，H 参数混合，T 参数用于级联。做级联题一律用 T 参数，做并联题用 Y 参数，串联用 Z 参数。',

  sections: [
    { no: '16.1', title: '二端口网络', brief: '端口条件、二端口的定义与常见实例。' },
    { no: '16.2', title: '二端口的方程和参数', brief: 'Z、Y、H、T 四组参数的定义与相互关系。' },
    { no: '16.3', title: '二端口的等效电路', brief: 'Z 参数的 T 型等效与 Y 参数的 Π 型等效。' },
    { no: '16.4', title: '二端口的转移函数', brief: '电压转移函数、电流转移函数与转移阻抗。' },
    { no: '16.5', title: '二端口的连接', brief: '串联、并联、级联时的参数合成规则。' },
    { no: '16.6', title: '回转器和负阻抗变换器', brief: '回转器的阻抗变换作用与负阻抗变换器。' }
  ],

  structure: {
    title: '二端口网络',
    branches: [
      { title: '端口参数', leaves: ['Z 参数（开路阻抗）', 'Y 参数（短路导纳）', 'H 参数（混合）', 'T 参数（传输）', '参数互换关系'] },
      { title: '等效与转移函数', leaves: ['T 型等效（Z 参数）', 'Π 型等效（Y 参数）', '电压转移函数 $H_u$', '转移阻抗 $H_z$'] },
      { title: '连接方式', leaves: ['串联：$Z$ 相加', '并联：$Y$ 相加', '级联：$T$ 相乘', '连接条件（端口条件不被破坏）'] },
      { title: '特殊元件', leaves: ['回转器 $Z_{in}=r^{2}/Z_L$', '负阻抗变换器', '阻抗变换与负阻效应'] }
    ],
    note: '主线：选定参数形式 → 写出端口方程 → 由参数得到等效电路与转移函数 → 按连接方式合成参数。'
  },

  keypoints: [
    {
      title: '四组端口参数及其适用场合',
      level: '重点',
      body: `<p><b>Z 参数</b>（开路阻抗）：$\\dot U_1=z_{11}\\dot I_1+z_{12}\\dot I_2$，$\\dot U_2=z_{21}\\dot I_1+z_{22}\\dot I_2$；$z_{11}=\\dot U_1/\\dot I_1|_{\\dot I_2=0}$，即端口 2 开路时的输入阻抗。</p>
      <p><b>Y 参数</b>（短路导纳）：$\\dot I_1=y_{11}\\dot U_1+y_{12}\\dot U_2$，$\\dot I_2=y_{21}\\dot U_1+y_{22}\\dot U_2$。</p>
      <p><b>H 参数</b>（混合）：$\\dot U_1=h_{11}\\dot I_1+h_{12}\\dot U_2$，$\\dot I_2=h_{21}\\dot I_1+h_{22}\\dot U_2$，常用于晶体管小信号模型。</p>
      <p><b>T 参数</b>（传输）：$\\dot U_1=A\\dot U_2-B\\dot I_2$，$\\dot I_1=C\\dot U_2-D\\dot I_2$，级联时直接相乘。</p>`,
      example: `求 $z_{21}$ 时，把端口 1 加电流 $\\dot I_1$、端口 2 开路（$\\dot I_2=0$），则 $z_{21}=\\dot U_2/\\dot I_1$。`,
      pitfall: '计算参数时必须严格满足「开路」或「短路」条件；Z 与 Y 参数互逆（$Z=Y^{-1}$），但 H、T 参数不能简单取逆。'
    },
    {
      title: '等效电路：T 型与 Π 型',
      level: '重点',
      body: `<p>由 Z 参数可得 <b>T 型等效</b>：三个支路阻抗分别为 $Z_a=z_{11}-z_{12}$、$Z_b=z_{22}-z_{12}$、$Z_c=z_{12}$（互阻抗）。</p>
      <p>由 Y 参数可得 <b>Π 型等效</b>：三个支路导纳分别为 $Y_a=y_{11}+y_{12}$、$Y_b=y_{22}+y_{12}$、$Y_c=-y_{12}$。</p>
      <p>对称二端口满足 $z_{11}=z_{22}$（或 $y_{11}=y_{22}$），互易网络满足 $z_{12}=z_{21}$。</p>`,
      example: `已知 $z_{11}=5$、$z_{12}=z_{21}=2$、$z_{22}=4\\,\\Omega$，则 T 型等效 $Z_a=3\\,\\Omega$、$Z_b=2\\,\\Omega$、$Z_c=2\\,\\Omega$。`,
      pitfall: 'T 型等效中 $Z_c=z_{12}$，不是 $z_{21}$；当 $z_{12}\\ne z_{21}$（非互易网络）时不存在无源 T 型等效。'
    },
    {
      title: '二端口的连接：参数合成规则',
      level: '重点',
      body: `<p><b>串联</b>：$Z=Z_1+Z_2$（两个二端口的端口电流相同、电压相加）。</p>
      <p><b>并联</b>：$Y=Y_1+Y_2$（端口电压相同、电流相加）。</p>
      <p><b>级联</b>：$T=T_1\\cdot T_2$（前级的输出接后级的输入，注意矩阵乘法顺序）。</p>
      <p>连接后仍为二端口的前提是<b>端口条件不被破坏</b>（即连接处流入与流出的电流仍相等）。</p>`,
      example: `两个二端口级联，$T_1=\\begin{bmatrix}1&2\\\\0&1\\end{bmatrix}$，$T_2=\\begin{bmatrix}1&0\\\\3&1\\end{bmatrix}$，则 $T=T_1T_2=\\begin{bmatrix}7&2\\\\3&1\\end{bmatrix}$。`,
      pitfall: '级联时矩阵乘法顺序不能颠倒（$T=T_1T_2$，前级在左）；串联/并联合成时若端口条件被破坏，参数不能直接相加。'
    },
    {
      title: '回转器与负阻抗变换器',
      level: '难点',
      body: `<p><b>回转器</b>：$\\dot U_1=-r\\dot I_2$，$\\dot U_2=r\\dot I_1$。它把阻抗「倒转」：$Z_{in}=\\dfrac{r^{2}}{Z_L}$，因此可用电容「模拟」电感、用电感「模拟」电容。</p>
      <p><b>负阻抗变换器</b>（NIC）：把负载阻抗变换为负阻抗，$Z_{in}=-kZ_L$，可用于产生负阻、构成振荡器。</p>
      <p>两者都是无源（或有源）特殊二端口，不消耗能量但能改变阻抗性质。</p>`,
      example: `回转器 $r=1\\,\\mathrm{k}\\Omega$，负载为 $C=1\\,\\mu\\mathrm{F}$，则输入等效为电感 $L=r^{2}C=10^{6}\\times10^{-6}=1\\,\\mathrm{H}$。`,
      pitfall: '回转器的阻抗变换是「倒置」关系（$r^{2}/Z_L$），不是简单比例；负阻抗变换器产生的负阻会让电路不稳定，需谨慎使用。'
    }
  ],

  formulas: [
    { name: 'Z 参数方程', tex: '\\begin{bmatrix}\\dot{U}_{1}\\\\\\dot{U}_{2}\\end{bmatrix}=\\begin{bmatrix}z_{11}&z_{12}\\\\z_{21}&z_{22}\\end{bmatrix}\\begin{bmatrix}\\dot{I}_{1}\\\\\\dot{I}_{2}\\end{bmatrix}', note: '开路阻抗参数；$z_{12}=z_{21}$ 时为互易网络。', tags: ['Z参数', '重点'] },
    { name: 'Y 参数方程', tex: '\\begin{bmatrix}\\dot{I}_{1}\\\\\\dot{I}_{2}\\end{bmatrix}=\\begin{bmatrix}y_{11}&y_{12}\\\\y_{21}&y_{22}\\end{bmatrix}\\begin{bmatrix}\\dot{U}_{1}\\\\\\dot{U}_{2}\\end{bmatrix}', note: '短路导纳参数；$Z=Y^{-1}$。', tags: ['Y参数', '重点'] },
    { name: 'H 参数方程', tex: '\\dot{U}_{1}=h_{11}\\dot{I}_{1}+h_{12}\\dot{U}_{2},\\qquad \\dot{I}_{2}=h_{21}\\dot{I}_{1}+h_{22}\\dot{U}_{2}', note: '混合参数，常用于晶体管小信号模型。', tags: ['H参数'] },
    { name: 'T 参数方程', tex: '\\dot{U}_{1}=A\\dot{U}_{2}-B\\dot{I}_{2},\\qquad \\dot{I}_{1}=C\\dot{U}_{2}-D\\dot{I}_{2}', note: '传输参数；级联时 $T=T_1T_2$。', tags: ['T参数', '重点'] },
    { name: 'Z 参数的定义', tex: 'z_{11}=\\left.\\frac{\\dot{U}_{1}}{\\dot{I}_{1}}\\right|_{\\dot{I}_{2}=0},\\qquad z_{21}=\\left.\\frac{\\dot{U}_{2}}{\\dot{I}_{1}}\\right|_{\\dot{I}_{2}=0}', note: '端口 2 开路时测量。', tags: ['Z参数', '定义'] },
    { name: 'T 型等效', tex: 'Z_{a}=z_{11}-z_{12},\\quad Z_{b}=z_{22}-z_{12},\\quad Z_{c}=z_{12}', note: '由 Z 参数得到；要求 $z_{12}=z_{21}$。', tags: ['等效电路', '重点'] },
    { name: 'Π 型等效', tex: 'Y_{a}=y_{11}+y_{12},\\quad Y_{b}=y_{22}+y_{12},\\quad Y_{c}=-y_{12}', note: '由 Y 参数得到。', tags: ['等效电路'] },
    { name: '连接合成', tex: 'Z=Z_{1}+Z_{2},\\qquad Y=Y_{1}+Y_{2},\\qquad T=T_{1}T_{2}', note: '分别对应串联、并联、级联。', tags: ['连接', '重点'] },
    { name: '电压转移函数', tex: 'H_{u}=\\frac{\\dot{U}_{2}}{\\dot{U}_{1}}\\bigg|_{\\dot{I}_{2}=0}', note: '输出开路时的电压比；由参数可直接计算。', tags: ['转移函数'] },
    { name: '回转器', tex: '\\dot{U}_{1}=-r\\dot{I}_{2},\\quad \\dot{U}_{2}=r\\dot{I}_{1},\\qquad Z_{in}=\\frac{r^{2}}{Z_{L}}', note: '把阻抗倒置：电容可「模拟」电感，$L=r^{2}C$。', tags: ['回转器', '难点'] },
    { name: '负阻抗变换器', tex: 'Z_{in}=-kZ_{L}', note: '把正阻抗变换为负阻抗，可构成负阻与振荡器。', tags: ['负阻抗变换器'] }
  ],

  exercises: [
    {
      id: '16-1', type: 'choice', tag: 'Z参数',
      stem: 'Z 参数中 $z_{11}$ 的定义是',
      options: ['端口 2 短路时端口 1 的输入阻抗', '端口 2 开路时端口 1 的输入阻抗', '端口 1 开路时端口 2 的输入阻抗', '端口 1 短路时的转移阻抗'],
      answer: 1,
      solution: `<p class="step">$z_{11}=\\left.\\dfrac{\\dot U_1}{\\dot I_1}\\right|_{\\dot I_2=0}$，即端口 2 <b>开路</b>时端口 1 的输入阻抗。</p>
      <p class="step">Z 参数因此称为开路阻抗参数。</p>`
    },
    {
      id: '16-2', type: 'choice', tag: '连接',
      stem: '两个二端口级联时，合成参数应使用',
      options: ['Z 参数相加', 'Y 参数相加', 'T 参数相乘', 'H 参数相乘'],
      answer: 2,
      solution: `<p class="step">级联时前级输出接后级输入，用传输参数最方便：$T=T_1T_2$（矩阵乘法，前级在左）。</p>
      <p class="step">串联用 Z 相加，并联用 Y 相加。</p>`
    },
    {
      id: '16-3', type: 'fill', tag: 'T型等效', hint: '填数值，单位为 Ω',
      stem: '已知 $z_{11}=5\\,\\Omega$、$z_{12}=z_{21}=2\\,\\Omega$，则 T 型等效中 $Z_a=z_{11}-z_{12}=$ ________ $\\Omega$',
      answer: ['3'],
      solution: `<p class="step">T 型等效：$Z_a=z_{11}-z_{12}$。</p>
      <p class="step">$$Z_a=5-2=3\\,\\Omega.$$</p>
      <p class="step">另外 $Z_b=z_{22}-z_{12}$，$Z_c=z_{12}=2\\,\\Omega$。</p>`
    },
    {
      id: '16-4', type: 'judge', tag: '互易性',
      stem: '互易二端口满足 $z_{12}=z_{21}$（或 $y_{12}=y_{21}$）。',
      answer: true,
      solution: `<p class="step">正确。互易网络的转移参数对称：$z_{12}=z_{21}$、$y_{12}=y_{21}$。</p>
      <p class="step">对称二端口还满足 $z_{11}=z_{22}$；含受控源的网络一般不互易。</p>`
    },
    {
      id: '16-5', type: 'choice', tag: '回转器',
      stem: '回转器把负载阻抗 $Z_L$ 变换为输入阻抗',
      options: ['$Z_{in}=rZ_L$', '$Z_{in}=r^{2}Z_L$', '$Z_{in}=r^{2}/Z_L$', '$Z_{in}=-Z_L$'],
      answer: 2,
      solution: `<p class="step">回转器阻抗变换关系：</p>
      <p class="step">$$Z_{in}=\\frac{r^{2}}{Z_{L}}.$$</p>
      <p class="step">因此接电容 $C$ 时输入等效为电感 $L=r^{2}C$。</p>`
    },
    {
      id: '16-6', type: 'choice', tag: '参数关系',
      stem: 'Z 参数矩阵与 Y 参数矩阵的关系是',
      options: ['$Z=Y^{-1}$', '$Z=Y^{T}$', '$Z=-Y$', '二者无关'],
      answer: 0,
      solution: `<p class="step">由 $\\dot U=Z\\dot I$ 与 $\\dot I=Y\\dot U$ 可得 $Z=Y^{-1}$。</p>
      <p class="step">但 H、T 参数之间不能简单取逆，需要用参数转换公式。</p>`
    },
    {
      id: '16-7', type: 'judge', tag: '连接条件',
      stem: '两个二端口串联或并联后，参数可以无条件地直接相加。',
      answer: false,
      solution: `<p class="step">不正确。参数相加的前提是连接后<b>端口条件不被破坏</b>，即流入每个端口的电流仍等于流出电流。</p>
      <p class="step">若连接方式破坏了端口条件，合成网络不再是原两个二端口的简单串/并联，参数不能直接相加。</p>`
    },
    {
      id: '16-8', type: 'choice', tag: '转移函数',
      stem: '电压转移函数 $H_u$ 的定义是',
      options: ['$\\dot U_1/\\dot U_2$', '$\\dot U_2/\\dot U_1$（端口 2 开路）', '$\\dot I_2/\\dot I_1$', '$\\dot U_2/\\dot I_1$'],
      answer: 1,
      solution: `<p class="step">电压转移函数 $H_u=\\left.\\dfrac{\\dot U_2}{\\dot U_1}\\right|_{\\dot I_2=0}$，即输出开路时输出电压与输入电压之比。</p>
      <p class="step">电流转移函数为 $\\dot I_2/\\dot I_1$（输出短路）。</p>`
    }
  ]
});
