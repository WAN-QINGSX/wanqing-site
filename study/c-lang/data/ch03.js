/* 第 3 章 键盘输入和屏幕输出 */
(window.CL = window.CL || { chapters: [] }).chapters.push({
  num: 3,
  title: '键盘输入和屏幕输出',
  brief: 'C 语句分类、复合语句与空语句、printf 格式输出、scanf 与字符输入输出',
  intro: '程序要与人交互，就必须有输入和输出。本章先按语法把 C 语句分类，再讲复合语句与空语句这两个容易忽视的细节，然后系统学习格式输出函数 printf、格式输入函数 scanf 以及字符输入输出函数 getchar/putchar，最后集中梳理使用 scanf 时最常见的坑（忘记取地址、%c 吃掉换行、输入缓冲区残留等）。',
  hours: 4,
  advice: 'printf 的格式控制是「输出长什么样」的关键，scanf 的取地址符 & 是「能不能正确读入」的关键。建议把格式说明符整理成一张表贴在手边，写程序时先想清楚要读什么类型的数据。',

  sections: [
    { no: '3.1', title: 'C 语句分类', brief: '表达式语句、函数调用语句、控制语句、复合语句与空语句。' },
    { no: '3.2', title: '表达式语句', brief: '表达式加分号构成语句，赋值语句与函数调用语句。' },
    { no: '3.3', title: '复合语句和空语句', brief: '用花括号组成的复合语句与只有一个分号的空语句。' },
    { no: '3.4', title: '基本的输入、输出操作', brief: '标准输入输出函数的使用。' },
    { no: '3.4.1', title: '字符输入和输出', brief: 'getchar() 与 putchar() 的使用。' },
    { no: '3.4.2', title: '格式输入 / 输出', brief: 'printf() 与 scanf() 的格式控制。' },
    { no: '3.4.3', title: '使用 scanf() 函数时需要注意的问题', brief: '取地址符、输入缓冲区、%c 与换行、返回值。' }
  ],

  structure: {
    title: '键盘输入和屏幕输出',
    branches: [
      { title: 'C 语句', leaves: ['表达式语句', '函数调用语句', '控制语句', '复合语句 { }', '空语句 ;'] },
      { title: '格式输出 printf', leaves: ['%d %f %c %s %u %x', '宽度 %5d', '精度 %.2f', '转义字符 \\n \\t', '返回值：输出字符数'] },
      { title: '格式输入 scanf', leaves: ['必须传地址 &', '格式符与变量类型一致', '空白符分隔', '%c 会读空白', '返回值：成功赋值项数'] },
      { title: '字符 I/O', leaves: ['getchar()', 'putchar()', '缓冲区与回车', '读入一行：fgets'] }
    ],
    note: '主线：printf 按格式把数据变成字符输出，scanf 按格式把字符变成数据读入；两者靠格式控制符与数据类型一一对应。'
  },

  keypoints: [
    {
      title: 'printf：格式控制符决定输出样式',
      level: '重点',
      body: `<p><code>printf("格式控制", 输出表列)</code>。格式控制中 <code>%</code> 开头的格式说明符决定数据的输出形式：<code>%d</code> 整型、<code>%f</code> 实型、<code>%c</code> 字符、<code>%s</code> 字符串、<code>%u</code> 无符号、<code>%x</code> 十六进制。</p>
      <p>可以在 <code>%</code> 与字母之间加修饰：<code>%5d</code> 表示最小宽度 5（右对齐，左补空格），<code>%-5d</code> 左对齐，<code>%.2f</code> 保留 2 位小数，<code>%05d</code> 用 0 补位。</p>`,
      example: `<pre class="code-block">int n = 42;
double x = 3.14159;
printf("%d\\n", n);        // 42
printf("%5d\\n", n);       // "   42"
printf("%.2f\\n", x);      // 3.14
printf("n=%d, x=%.3f\\n", n, x);</pre>`,
      pitfall: '格式符与实参类型不匹配（如用 <code>%d</code> 输出 double）会产生错误结果，且编译器可能只给警告。'
    },
    {
      title: 'scanf：必须传地址',
      level: '重点',
      body: `<p><code>scanf("格式控制", 地址表列)</code>。除了字符串（数组名本身就是地址）外，普通变量必须加<b>取地址符 <code>&amp;</code></b>，否则会写入错误的内存位置，程序可能崩溃。</p>
      <p>格式控制中用空格分隔时，scanf 会跳过空白字符；<code>%c</code> 则不会跳过空白，会把空格或回车也读进去。</p>
      <p>scanf 返回<b>成功赋值的项数</b>，可用于检查输入是否合法。</p>`,
      example: `<pre class="code-block">int a, b;
char c;
scanf("%d %d", &a, &b);   // 正确：必须写 &a、&b
scanf("%c", &c);          // 会读入上一次输入残留的换行
scanf(" %c", &c);         // 前面加空格，跳过空白</pre>`,
      pitfall: '忘记 <code>&amp;</code> 是 scanf 最常见的错误；<code>%c</code> 读入回车也是高频坑，必要时在前面加一个空格。'
    },
    {
      title: '复合语句与空语句',
      level: '重点',
      body: `<p><b>复合语句</b>：用花括号 <code>{ }</code> 把若干语句括起来，语法上作为一条语句使用，常用于 <code>if</code>、<code>for</code>、<code>while</code> 的分支或循环体。</p>
      <p><b>空语句</b>：只有一个分号 <code>;</code>，什么也不做。常用于循环体为空的情况，如 <code>while (getchar() != \'\\n\');</code>。</p>
      <p>注意：<code>if (x &gt; 0);</code> 中分号使条件成立时执行空语句，后面的代码块不再受条件控制，这是典型的逻辑错误。</p>`,
      example: `<pre class="code-block">if (a > b) {
    t = a; a = b; b = t;   // 复合语句，交换两数
}

while (getchar() != '\\n') ;   // 空语句循环体，丢弃本行剩余字符</pre>`,
      pitfall: '<code>if</code>、<code>for</code>、<code>while</code> 后多写一个分号，会让循环体或分支变成空语句，必须小心。'
    },
    {
      title: 'getchar 与 putchar：字符级输入输出',
      level: '重点',
      body: `<p><code>getchar()</code> 从标准输入读入一个字符，返回 <code>int</code> 类型（以便表示 <code>EOF</code>）；<code>putchar(c)</code> 输出一个字符。</p>
      <p>键盘输入是<b>行缓冲</b>的：用户输入一行并回车后，数据才进入输入缓冲区。因此连续使用 <code>scanf("%d")</code> 与 <code>getchar()</code> 时，回车符会被后者读走。</p>`,
      example: `<pre class="code-block">int ch;
while ((ch = getchar()) != EOF) {   // 逐个读入字符
    putchar(ch);                     // 原样输出
}</pre>`,
      pitfall: '把 <code>getchar()</code> 的返回值直接存成 <code>char</code>，可能无法正确判断 <code>EOF</code>；应使用 <code>int</code>。'
    }
  ],

  formulas: [
    {
      name: 'printf 常用格式符',
      code: `%d   int          %u   unsigned int
%ld  long         %lu  unsigned long
%f   float/double %e   科学计数法
%c   char         %s   字符串
%x   十六进制     %o   八进制
%%   输出一个 %`,
      note: '格式符必须与实参类型一致，否则输出错误。',
      tags: ['printf', '重点']
    },
    {
      name: 'printf 宽度与精度',
      code: `printf("%5d", 42);      // "   42"（宽度 5，右对齐）
printf("%-5d", 42);     // "42   "（左对齐）
printf("%05d", 42);     // "00042"（补 0）
printf("%.2f", 3.14159);// 3.14（保留 2 位小数）
printf("%8.3f", 3.14159); // "   3.142"`,
      note: '宽度不足时按实际长度输出；精度控制小数位数。',
      tags: ['printf', '格式']
    },
    {
      name: 'scanf 基本用法',
      code: `int a, b;
float f;
char s[20];

scanf("%d %d", &a, &b);   // 读两个整数
scanf("%f", &f);          // 读一个实数
scanf("%s", s);           // 数组名本身就是地址，不写 &`,
      note: '普通变量必须写 <code>&amp;</code>；字符数组名不需要。',
      tags: ['scanf', '重点']
    },
    {
      name: 'scanf 的 %c 与空白',
      code: `char c;
scanf("%d", &n);
scanf("%c", &c);     // 读到的是回车符
scanf(" %c", &c);    // 前面加空格，跳过空白字符`,
      note: '<code>%c</code> 不跳过空白；需要跳过时在格式串里加空格。',
      tags: ['scanf', '易错']
    },
    {
      name: 'scanf 的返回值',
      code: `int a, b, n;
n = scanf("%d %d", &a, &b);
if (n != 2) {
    printf("输入格式错误\\n");
}`,
      note: '返回成功赋值的项数，遇到文件结束返回 <code>EOF</code>。',
      tags: ['scanf', '健壮性']
    },
    {
      name: '字符输入输出',
      code: `int ch = getchar();   // 读入一个字符，返回 int
putchar(ch);           // 输出一个字符

// 逐行处理
while ((ch = getchar()) != EOF && ch != '\\n') {
    putchar(ch);
}`,
      note: '用 <code>int</code> 接收 <code>getchar()</code> 的返回值，才能正确判断 <code>EOF</code>。',
      tags: ['字符I/O', '重点']
    },
    {
      name: '复合语句与空语句',
      code: `// 复合语句：花括号括起多条语句
if (x > 0) {
    y = x;
    z = x * 2;
}

// 空语句：只有一个分号
while (getchar() != '\\n') ;`,
      note: '多写的分号会让循环体或分支变成空语句。',
      tags: ['语句', '易错']
    },
    {
      name: '常用转义字符',
      code: `\\n  换行        \\t  制表符
\\\\  反斜杠      \\'  单引号
\\"  双引号      \\0  字符串结束
\\a  响铃        \\r  回车`,
      note: '转义字符在字符串与字符常量中都可使用。',
      tags: ['转义字符']
    }
  ],

  exercises: [
    {
      id: '3-1', type: 'choice', tag: 'printf',
      stem: '执行 <code>printf("%5d|", 42);</code> 的输出是',
      options: ['42|', '   42|', '42   |', '00042|'],
      answer: 1,
      solution: `<p class="step"><code>%5d</code> 表示最小输出宽度为 5，默认<b>右对齐</b>，左侧补空格。</p>
      <p class="step">故输出为 <code>   42|</code>（42 前有 3 个空格）。</p>
      <p class="step"><code>%-5d</code> 为左对齐，<code>%05d</code> 用 0 补位。</p>`
    },
    {
      id: '3-2', type: 'choice', tag: 'scanf',
      stem: '用 scanf 读入整型变量 <code>n</code> 的正确写法是',
      options: ['scanf("%d", n);', 'scanf("%d", &n);', 'scanf("%d", *n);', 'scanf("%d", &n); 且 n 必须为数组'],
      answer: 1,
      solution: `<p class="step">scanf 需要的是<b>地址</b>，普通变量必须加取地址符 <code>&amp;</code>。</p>
      <p class="step">故正确写法为 <code>scanf("%d", &amp;n);</code>；数组名本身是地址，不需要加 <code>&amp;</code>。</p>`
    },
    {
      id: '3-3', type: 'choice', tag: 'scanf 空白',
      stem: '执行 <code>scanf("%d", &n); scanf("%c", &c);</code> 后，<code>c</code> 中最可能是',
      options: ['用户输入的第一个字符', '上一次输入残留的换行符', '空格', '0'],
      answer: 1,
      solution: `<p class="step">键盘输入是行缓冲的，<code>scanf("%d")</code> 读完数字后，回车符仍留在输入缓冲区中。</p>
      <p class="step"><code>%c</code> 不跳过空白，因此 <code>c</code> 读到的是<b>残留的换行符</b>。</p>
      <p class="step">解决：写成 <code>scanf(" %c", &amp;c);</code> 或先用一个 <code>getchar()</code> 吃掉换行。</p>`
    },
    {
      id: '3-4', type: 'fill', tag: '格式符', hint: '填一个字符，如 d',
      stem: '输出字符串变量 <code>s</code>（字符数组）应使用的格式说明符是 <code>%___</code>',
      answer: ['s'],
      solution: `<p class="step">字符串用 <code>%s</code> 输出：<code>printf("%s", s);</code>。</p>
      <p class="step">注意 <code>%s</code> 遇到 <code>\\0</code> 结束，因此字符串必须以 <code>\\0</code> 结尾。</p>`
    },
    {
      id: '3-5', type: 'judge', tag: '空语句',
      stem: '语句 <code>if (x &gt; 0);</code> 后面的代码块只在 x 大于 0 时执行。',
      answer: false,
      solution: `<p class="step">不正确。条件后面的分号构成一条<b>空语句</b>，成为 <code>if</code> 的分支体。</p>
      <p class="step">于是后面的代码块不再受条件控制，无论 x 是否大于 0 都会执行。</p>`
    },
    {
      id: '3-6', type: 'choice', tag: 'getchar',
      stem: '为了正确判断输入是否结束，<code>getchar()</code> 的返回值应存放在',
      options: ['char 类型变量', 'int 类型变量', 'float 类型变量', '数组中'],
      answer: 1,
      solution: `<p class="step"><code>getchar()</code> 返回 <code>int</code>，因为除了字符值，还需要表示 <code>EOF</code>（通常为 -1）。</p>
      <p class="step">若用 <code>char</code> 接收，可能无法区分 <code>EOF</code> 与某个合法字符。</p>`
    },
    {
      id: '3-7', type: 'choice', tag: 'printf 精度',
      stem: '执行 <code>printf("%.2f", 3.14159);</code> 的输出是',
      options: ['3.14159', '3.14', '3.1', '3.15'],
      answer: 1,
      solution: `<p class="step"><code>%.2f</code> 表示保留 2 位小数，按四舍五入处理。</p>
      <p class="step">故输出为 <code>3.14</code>。</p>`
    },
    {
      id: '3-8', type: 'judge', tag: 'scanf 返回值',
      stem: 'scanf 函数返回成功赋值的项数，可用于检查输入是否合法。',
      answer: true,
      solution: `<p class="step">正确。例如 <code>n = scanf("%d %d", &amp;a, &amp;b);</code>，若 <code>n != 2</code> 说明输入格式不符合要求。</p>
      <p class="step">遇到文件结束返回 <code>EOF</code>，据此可写出健壮的输入处理代码。</p>`
    }
  ]
});
