/* 第 4 章 程序的控制结构 */
(window.CL = window.CL || { chapters: [] }).chapters.push({
  num: 4,
  title: '程序的控制结构',
  brief: '顺序、选择、循环三种基本结构，if/switch/while/for，以及 break、continue 与调试',
  intro: '任何程序都可以由<b>顺序、选择、循环</b>三种基本结构组合而成。本章先讲算法及其描述方法，再依次展开选择结构（if、switch）与循环结构（while、do-while、for），然后是流程转移控制语句 goto、break、continue，最后介绍程序调试与排错的基本方法以及结构化程序设计的核心思想。',
  hours: 8,
  advice: '写循环前先想清楚三件事：循环变量初值、循环条件、循环体如何让条件趋向结束。嵌套循环要注意内外层变量不要混用。break 与 continue 的区别、悬空 else 的配对规则是本章最容易出错的地方。',

  sections: [
    { no: '4.1', title: '算法及其描述方法', brief: '算法的概念、特征与描述方法（流程图、伪代码）。' },
    { no: '4.2', title: '顺序结构', brief: '顺序结构的流程图表示与程序举例。' },
    { no: '4.3', title: '选择结构', brief: '选择结构的应用场合、条件语句与开关语句。' },
    { no: '4.4', title: '循环结构', brief: '循环语句、单重循环、嵌套循环与穷举法。' },
    { no: '4.5', title: '流程转移控制语句', brief: 'goto 语句、break 与 continue 语句。' },
    { no: '4.6', title: '程序调试与排错', brief: '常见出错原因与调试排错的基本方法。' },
    { no: '4.7', title: '结构化程序设计方法简介', brief: 'goto 论战、结构化程序设计的核心思想与自顶向下逐步求精。' }
  ],

  structure: {
    title: '程序的控制结构',
    branches: [
      { title: '三种基本结构', leaves: ['顺序结构', '选择结构', '循环结构', '单入口单出口'] },
      { title: '选择结构', leaves: ['if 语句', 'if-else 语句', 'else-if 阶梯', 'switch-case', '悬空 else'] },
      { title: '循环结构', leaves: ['while（先判断）', 'do-while（后判断，至少一次）', 'for（初始化/条件/更新）', '嵌套循环', '穷举法'] },
      { title: '流程转移', leaves: ['break：跳出循环', 'continue：跳过本次', 'goto：慎用', 'return'] },
      { title: '工程方法', leaves: ['调试与排错', '单步/断点/打印', '结构化程序设计', '自顶向下逐步求精'] }
    ],
    note: '主线：算法 → 三种基本结构 → 具体语句；结构化程序设计要求避免随意跳转，保持单入口单出口。'
  },

  keypoints: [
    {
      title: '三种循环语句的执行过程与选择',
      level: '重点',
      body: `<p><b>while</b>：先判断条件，再执行循环体，循环体可能一次也不执行。</p>
      <p><b>do-while</b>：先执行循环体，再判断条件，循环体<b>至少执行一次</b>。</p>
      <p><b>for</b>：把初始化、条件判断、更新集中在一行，结构最清晰，适合循环次数已知的情况。</p>
      <p>三者可以互相转换，选择原则：已知次数用 <code>for</code>，条件驱动用 <code>while</code>，必须先执行一次用 <code>do-while</code>。</p>`,
      example: `<pre class="code-block">// while
i = 0;
while (i &lt; n) { s += i; i++; }

// do-while（至少执行一次）
do {
    printf("请输入 y/n: ");
    ch = getchar();
} while (ch != 'y' &amp;&amp; ch != 'n');

// for
for (i = 0; i &lt; n; i++) { s += i; }</pre>`,
      pitfall: '<code>while</code> 循环体中忘记更新循环变量会造成死循环；<code>do-while</code> 结尾的分号不能漏。'
    },
    {
      title: 'if-else 的配对与悬空 else',
      level: '难点',
      body: `<p>C 规定 <code>else</code> 总是与<b>最近的、尚未配对的 if</b> 配对（就近原则），与缩进无关。</p>
      <p>当 <code>if</code> 内嵌套另一个 <code>if</code> 而没有写 else 时，容易产生「悬空 else」歧义。解决方法是<b>用花括号明确配对关系</b>。</p>`,
      example: `<pre class="code-block">// 悬空 else：else 属于内层 if
if (a > 0)
    if (b > 0)
        printf("A");
    else
        printf("B");     // 实际是「a>0 且 b<=0」时输出 B

// 正确写法：加花括号
if (a > 0) {
    if (b > 0) printf("A");
} else {
    printf("B");
}</pre>`,
      pitfall: '不要依赖缩进判断配对关系，编译器只看语法结构；写嵌套 if 时一律加花括号。'
    },
    {
      title: 'switch 与 break 的配合',
      level: '重点',
      body: `<p><code>switch (表达式)</code> 的表达式只能是<b>整型或字符型</b>（不能是实型或字符串），<code>case</code> 后必须是<b>常量表达式</b>。</p>
      <p>执行时从匹配的 case 进入，<b>会一直向下执行</b>直到遇到 <code>break</code> 或 switch 结束；若没有 break，会发生「贯穿」现象。</p>
      <p>通常在每个 case 末尾加 <code>break</code>，并在最后写 <code>default</code> 处理未匹配的情况。</p>`,
      example: `<pre class="code-block">switch (op) {
    case '+': r = a + b; break;
    case '-': r = a - b; break;
    case '*': r = a * b; break;
    default:  printf("未知运算符\\n");
}</pre>`,
      pitfall: '漏写 <code>break</code> 导致后续 case 连续执行，是 switch 最常见的逻辑错误。'
    },
    {
      title: 'break 与 continue 的区别',
      level: '重点',
      body: `<p><b>break</b>：立即<b>跳出</b>整个循环（或 switch），继续执行循环之后的语句。</p>
      <p><b>continue</b>：<b>跳过本次</b>循环的剩余部分，直接进入下一次循环判断。</p>
      <p>在 <code>for</code> 循环中，<code>continue</code> 之后仍会执行更新表达式；在 <code>while</code> 中则直接回到条件判断。</p>`,
      example: `<pre class="code-block">for (i = 0; i &lt; 10; i++) {
    if (i % 2 == 0) continue;   // 跳过偶数
    if (i > 7) break;           // 大于 7 时结束循环
    printf("%d ", i);           // 输出 1 3 5 7
}</pre>`,
      pitfall: '在 <code>while</code> 循环中用 <code>continue</code> 前若忘记更新循环变量，会造成死循环。'
    },
    {
      title: '穷举法与结构化程序设计',
      level: '重点',
      body: `<p><b>穷举法</b>：把所有可能情况逐一列举检验，找出满足条件的解。关键是把「解空间」用循环变量表达出来，并在循环体中检验条件。</p>
      <p><b>结构化程序设计</b>：只用顺序、选择、循环三种基本结构，<b>单入口单出口</b>，避免随意使用 goto；采用「自顶向下、逐步求精」的方法把复杂问题分解为子问题。</p>`,
      example: `<pre class="code-block">// 穷举：找出所有三位水仙花数
for (n = 100; n &lt;= 999; n++) {
    a = n / 100; b = n / 10 % 10; c = n % 10;
    if (a*a*a + b*b*b + c*c*c == n) printf("%d ", n);
}</pre>`,
      pitfall: '穷举法要保证循环变量覆盖全部解空间且不重复；结构化设计不是「禁止 goto」本身，而是禁止破坏单入口单出口的跳转。'
    }
  ],

  formulas: [
    {
      name: 'if 与 if-else',
      code: `if (条件) {
    语句块1;
} else {
    语句块2;
}

// 条件为真执行语句块1，否则执行语句块2`,
      note: '条件表达式的值为非 0 时视为真；else 总是与最近的未配对 if 配对。',
      tags: ['选择结构', '重点']
    },
    {
      name: 'else-if 阶梯',
      code: `if (score >= 90)      grade = 'A';
else if (score >= 80) grade = 'B';
else if (score >= 60) grade = 'C';
else                  grade = 'D';`,
      note: '自上而下依次判断，命中一个分支后其余分支不再判断。',
      tags: ['选择结构', '重点']
    },
    {
      name: 'switch-case',
      code: `switch (表达式) {
    case 常量1: 语句块1; break;
    case 常量2: 语句块2; break;
    default:    语句块n;
}`,
      note: '表达式须为整型或字符型；漏写 break 会贯穿执行后续 case。',
      tags: ['选择结构', '重点']
    },
    {
      name: 'while 循环',
      code: `i = 0;
while (i < n) {
    sum += i;
    i++;            // 必须更新循环变量
}`,
      note: '先判断后执行，循环体可能一次也不执行。',
      tags: ['循环', '重点']
    },
    {
      name: 'do-while 循环',
      code: `do {
    printf("请输入一个正数: ");
    scanf("%d", &n);
} while (n <= 0);    // 注意结尾的分号`,
      note: '先执行后判断，循环体至少执行一次；结尾分号不能漏。',
      tags: ['循环', '重点']
    },
    {
      name: 'for 循环',
      code: `for (初始化; 条件; 更新) {
    循环体;
}

// 例：求 1~100 之和
for (i = 1, sum = 0; i <= 100; i++) {
    sum += i;
}`,
      note: '三个表达式都可省略，但分号不能省；<code>for(;;)</code> 是死循环。',
      tags: ['循环', '重点']
    },
    {
      name: 'break 与 continue',
      code: `for (i = 0; i < n; i++) {
    if (a[i] == key) { index = i; break; }   // 找到就退出
    if (a[i] < 0) continue;                  // 跳过负数
}`,
      note: 'break 跳出整个循环，continue 只跳过本次循环的剩余部分。',
      tags: ['流程控制', '重点']
    },
    {
      name: '嵌套循环',
      code: `for (i = 1; i <= 9; i++) {          // 外层：行
    for (j = 1; j <= i; j++) {      // 内层：列
        printf("%d*%d=%d\\t", j, i, i * j);
    }
    printf("\\n");
}`,
      note: '外层每执行一次，内层完整执行一遍；注意内外层变量不要混用。',
      tags: ['循环', '嵌套']
    },
    {
      name: '穷举法模板',
      code: `for (x = 下界; x <= 上界; x++) {
    if (满足条件(x)) {
        输出或记录 x;
    }
}`,
      note: '关键是确定解空间范围与检验条件，保证不漏不重。',
      tags: ['算法', '穷举法']
    },
    {
      name: '调试与排错常用方法',
      code: `printf("debug: i=%d, sum=%d\\n", i, sum);   // 打印关键变量

// 常见错误：
// 1. 循环变量未更新 → 死循环
// 2. 条件写反（== 写成 =）
// 3. 分号位置错误
// 4. 边界条件处理不当`,
      note: '先定位错误位置（编译信息、断点、单步），再分析原因；打印调试是最简单有效的手段。',
      tags: ['调试', '工程']
    }
  ],

  exercises: [
    {
      id: '4-1', type: 'choice', tag: '循环语句',
      stem: '下列循环中，循环体至少执行一次的是',
      options: ['while', 'do-while', 'for', '以上都不是'],
      answer: 1,
      solution: `<p class="step"><code>do-while</code> 先执行循环体再判断条件，因此循环体<b>至少执行一次</b>。</p>
      <p class="step"><code>while</code> 与 <code>for</code> 都是先判断后执行，条件不成立时一次也不执行。</p>`
    },
    {
      id: '4-2', type: 'choice', tag: 'break/continue',
      stem: `执行下列代码后，输出结果是<pre class="code-block">for (i = 0; i &lt; 5; i++) {
    if (i == 3) break;
    printf("%d ", i);
}</pre>`,
      options: ['0 1 2 3 4', '0 1 2', '0 1 2 4', '3'],
      answer: 1,
      solution: `<p class="step">当 <code>i == 3</code> 时执行 <code>break</code>，立即跳出整个循环。</p>
      <p class="step">因此只输出 <code>0 1 2</code>；若把 break 换成 continue，则输出 <code>0 1 2 4</code>。</p>`
    },
    {
      id: '4-3', type: 'choice', tag: '悬空 else',
      stem: 'C 语言中，<code>else</code> 与 <code>if</code> 的配对规则是',
      options: ['与缩进最近的 if 配对', '与最近的、尚未配对的 if 配对', '与第一个 if 配对', '由程序员在注释中说明'],
      answer: 1,
      solution: `<p class="step">C 采用<b>就近配对</b>原则：<code>else</code> 属于最近的、尚未配对的 <code>if</code>，与缩进无关。</p>
      <p class="step">为避免歧义，嵌套 if 应当用花括号明确范围。</p>`
    },
    {
      id: '4-4', type: 'choice', tag: 'switch',
      stem: '关于 switch 语句，下列说法正确的是',
      options: ['表达式可以是实型或字符串', 'case 后可以是任意表达式', '表达式须为整型或字符型，case 后须为常量表达式', 'default 必须写在最前面'],
      answer: 2,
      solution: `<p class="step"><code>switch</code> 的表达式只能是<b>整型或字符型</b>（包括枚举），<code>case</code> 后必须是<b>常量表达式</b>。</p>
      <p class="step"><code>default</code> 位置不限，通常写在最后；漏写 break 会导致贯穿执行。</p>`
    },
    {
      id: '4-5', type: 'fill', tag: '循环计数', hint: '填数值',
      stem: `执行 <pre class="code-block">int i, s = 0;
for (i = 1; i &lt;= 5; i++) s += i;</pre> 后，<code>s</code> 的值是 ________`,
      answer: ['15'],
      solution: `<p class="step">循环把 1 到 5 累加：</p>
      <p class="step">$$s = 1+2+3+4+5 = 15.$$</p>`
    },
    {
      id: '4-6', type: 'judge', tag: '结构化',
      stem: '结构化程序设计要求程序只使用顺序、选择、循环三种基本结构，保持单入口单出口。',
      answer: true,
      solution: `<p class="step">正确。结构化程序设计的核心就是<b>单入口单出口</b>，避免破坏这一性质的随意跳转。</p>
      <p class="step">goto 本身不是绝对禁止，但滥用会破坏结构，应尽量避免。</p>`
    },
    {
      id: '4-7', type: 'choice', tag: '循环边界',
      stem: '要计算 1 到 n（n&gt;0）的和，下列 for 语句正确的是',
      options: ['for (i = 1; i < n; i++)', 'for (i = 1; i <= n; i++)', 'for (i = 0; i <= n; i++)', 'for (i = 1; i > n; i++)'],
      answer: 1,
      solution: `<p class="step">求 1 到 n 的和，循环变量应从 1 开始、到 n 结束（含 n）。</p>
      <p class="step">故 <code>for (i = 1; i &lt;= n; i++)</code> 正确；<code>i &lt; n</code> 会漏掉 n，<code>i = 0</code> 起点虽不影响和但不符合题意。</p>`
    },
    {
      id: '4-8', type: 'judge', tag: 'continue',
      stem: '在 while 循环中使用 continue 时，循环变量仍会自动更新，不会造成死循环。',
      answer: false,
      solution: `<p class="step">不正确。<code>while</code> 的循环变量更新通常写在循环体末尾，<code>continue</code> 会跳过它。</p>
      <p class="step">如果更新语句在 <code>continue</code> 之后，循环变量不再变化，就可能造成<b>死循环</b>。</p>`
    }
  ]
});
