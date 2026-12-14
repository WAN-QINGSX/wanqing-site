/* 第 2 章 数据类型、运算符与表达式 */
(window.CL = window.CL || { chapters: [] }).chapters.push({
  num: 2,
  title: '数据类型、运算符与表达式',
  brief: '基本数据类型、常量与变量、运算符优先级、类型转换与位运算',
  intro: '本章是 C 语言的语法地基。先认识 C 程序中的符号分类与基本数据类型，再掌握常量（整型、实型、字符、字符串、宏、枚举）与变量的定义和初始化，然后系统学习算术、关系、逻辑、赋值、自增自减、强制转换、位运算与逗号运算符，最后理解表达式中的隐式类型转换。运算符优先级与自增自减是本章最容易出错的地方。',
  hours: 1,
  advice: '把「类型—取值范围—格式符」三者绑在一起记：int 用 %d、float 用 %f、char 用 %c。运算符优先级不要死记全表，重点掌握「算术 > 关系 > 逻辑 > 赋值」这条主线，遇到不确定的表达式就加括号。',

  sections: [
    { no: '2.1', title: '一个简单的 C 程序例子', brief: '从完整程序看语法要素的分布。' },
    { no: '2.2', title: 'C 语言程序常见符号分类', brief: '关键字、标识符、运算符、分隔符与常量。' },
    { no: '2.3', title: '数据类型', brief: '为什么引入数据类型、基本数据类型与类型修饰符、标识符命名。' },
    { no: '2.3.1', title: '为什么引入数据类型', brief: '数据在内存中的表示与运算规则。' },
    { no: '2.3.2', title: '从基本数据类型到抽象数据类型', brief: '基本类型与构造类型、抽象数据类型的思想。' },
    { no: '2.3.3', title: '类型修饰符', brief: 'short、long、signed、unsigned 的作用。' },
    { no: '2.3.4', title: '标识符命名', brief: '标识符的命名规则与书写习惯。' },
    { no: '2.4', title: '常量', brief: '整型、实型、字符、字符串、宏常量与枚举常量。' },
    { no: '2.5', title: '变量', brief: '变量的定义、初始化与 const 修饰。' },
    { no: '2.6', title: '常用运算符及表达式', brief: '优先级与结合性，算术、关系、逻辑、赋值、自增自减、强制转换、位运算、逗号运算符。' },
    { no: '2.7', title: '赋值运算和表达式中的类型转换', brief: '隐式类型转换规则与赋值转换。' }
  ],

  structure: {
    title: '数据类型、运算符与表达式',
    branches: [
      { title: '数据类型', leaves: ['int / float / double / char', 'short · long · signed · unsigned', '取值范围与内存字节数', '标识符命名规则'] },
      { title: '常量', leaves: ['整型常量（十/八/十六进制）', '实型常量', '字符常量与转义字符', '字符串常量', '宏常量 #define', '枚举常量 enum'] },
      { title: '变量', leaves: ['定义与初始化', 'const 修饰', '未初始化变量的风险', '作用域与生存期（见第 5 章）'] },
      { title: '运算符', leaves: ['算术 / 关系 / 逻辑', '赋值与复合赋值', '自增自减（前缀 / 后缀）', '强制类型转换', '位运算', '逗号运算符', '优先级与结合性'] },
      { title: '类型转换', leaves: ['自动转换（char → int → double）', '赋值转换', '强制转换', '转换中的精度损失'] }
    ],
    note: '主线：先确定数据的类型与表示，再写表达式；表达式结果类型由「参与运算的操作数类型 + 运算符」共同决定。'
  },

  keypoints: [
    {
      title: '数据类型决定内存大小与运算方式',
      level: '重点',
      body: `<p>C 的基本数据类型有 <code>char</code>（字符，1 字节）、<code>int</code>（整型，通常 4 字节）、<code>float</code>（单精度，4 字节）、<code>double</code>（双精度，8 字节）。</p>
      <p>类型修饰符 <code>short</code>、<code>long</code>、<code>signed</code>、<code>unsigned</code> 可以改变取值范围，例如 <code>unsigned int</code> 无符号、范围更大。</p>
      <p>类型决定了三件事：<b>占用的内存字节数</b>、<b>能表示的取值范围</b>、<b>允许的运算方式</b>（如取模运算只能用于整数）。</p>`,
      example: `<pre class="code-block">char  c = 'A';        // 1 字节，存 ASCII 码 65
int   n = 100;        // 通常 4 字节
double x = 3.14;      // 8 字节
unsigned int u = 4000000000u;  // 无符号，取值范围更大</pre>`,
      pitfall: '不同平台字节数可能不同，<code>int</code> 的大小由实现决定；需要精确控制时用 <code>sizeof</code> 查看，不要写死假设。'
    },
    {
      title: '常量：四种写法与转义字符',
      level: '重点',
      body: `<p>整型常量可写十进制 <code>123</code>、八进制 <code>0123</code>（以 0 开头）、十六进制 <code>0x1F</code>；实型常量 <code>3.14</code>、<code>1e-3</code>；字符常量用单引号 <code>'A'</code>，字符串常量用双引号 <code>"ABC"</code>（末尾自动加 <code>\\0</code>）。</p>
      <p>常用转义字符：<code>\\n</code> 换行、<code>\\t</code> 制表、<code>\\\\</code> 反斜杠、<code>\\'</code> 单引号、<code>\\"</code> 双引号、<code>\\0</code> 字符串结束符。</p>
      <p>宏常量用 <code>#define PI 3.14159</code> 定义，枚举常量用 <code>enum</code> 定义一组有名字的整数常量。</p>`,
      example: `<pre class="code-block">#define PI 3.14159
enum Color { RED, GREEN, BLUE };   // RED=0, GREEN=1, BLUE=2
char s[] = "ABC";                  // 实际占 4 字节：A B C \\0</pre>`,
      pitfall: '<code>"A"</code> 是字符串（含结尾 <code>\\0</code>，占 2 字节），<code>\'A\'</code> 是字符常量（占 1 字节），二者不相等。'
    },
    {
      title: '运算符优先级与结合性',
      level: '难点',
      body: `<p>优先级从高到低的大致顺序：<b>括号 → 单目（! ++ -- 强制转换）→ 乘除取模 → 加减 → 关系 → 相等 → 逻辑与 → 逻辑或 → 赋值 → 逗号</b>。</p>
      <p>结合性：大部分运算符<b>从左到右</b>，但<b>赋值运算符与单目运算符从右到左</b>（如 <code>a = b = 5</code>）。</p>
      <p>记不住就用括号，例如 <code>(a + b) * c</code>、<code>(x &gt; 0) &amp;&amp; (y &gt; 0)</code>，既清晰又不易出错。</p>`,
      example: `<pre class="code-block">int a = 2, b = 3, c = 4;
int r = a + b * c;        // r = 2 + 12 = 14
int s = (a + b) * c;      // s = 20
int t = a &lt; b &amp;&amp; b &lt; c;   // t = 1（关系优先于逻辑与）</pre>`,
      pitfall: '把 <code>a == b == c</code> 当成「a 等于 b 且 b 等于 c」是典型错误，它实际是 <code>(a == b) == c</code>。'
    },
    {
      title: '自增自减：前缀与后缀的区别',
      level: '难点',
      body: `<p><code>++i</code>（前缀）先自增再使用，<code>i++</code>（后缀）先使用再自增。二者最终都使 <code>i</code> 加 1，区别在于<b>表达式的值</b>。</p>
      <p>在只做自增的语句中（如 <code>i++;</code>）二者等价；在表达式中使用时结果不同。</p>
      <p>自增自减只能用于<b>可修改的左值</b>（变量），不能用于常量或表达式。</p>`,
      example: `<pre class="code-block">int i = 3, j;
j = i++;    // j = 3，然后 i 变为 4
j = ++i;    // i 先变为 5，j = 5

int k = 5;
printf("%d %d\\n", k++, k);   // 结果取决于求值顺序，应避免这样写</pre>`,
      pitfall: '在同一个表达式中多次使用同一变量的自增/自减（如 <code>k++ + k</code>），结果由编译器决定，属于未定义行为，必须避免。'
    },
    {
      title: '类型转换：自动转换与强制转换',
      level: '重点',
      body: `<p>表达式中不同类型混合运算时，会按<b>「char/short → int → long → float → double」</b>自动转换，取值范围小的转为范围大的，避免精度损失。</p>
      <p>赋值时把「高精度」赋给「低精度」会<b>截断</b>（如 <code>double → int</code> 丢掉小数部分），可能产生意料之外的结果。</p>
      <p>强制转换用 <code>(类型)表达式</code>，如 <code>(int)3.9</code> 得 3；注意它<b>不改变原变量</b>，只是产生一个临时值。</p>`,
      example: `<pre class="code-block">int a = 5, b = 2;
double d = a / b;          // 先做整数除法得 2，再转 double → 2.0
double e = (double)a / b;  // 强制转换后 → 2.5
int n = (int)3.9;          // n = 3（截断，不是四舍五入）</pre>`,
      pitfall: '<code>a / b</code> 中两个操作数都是 int 时做整数除法，这是最常见的「结果为什么不是小数」的原因。'
    }
  ],

  formulas: [
    {
      name: '基本数据类型与格式符',
      code: `char    c = 'A';      // %c
int     n = 100;      // %d
float   f = 3.14f;    // %f
double  d = 3.14159;  // %lf（scanf） / %f（printf）
unsigned int u = 10u; // %u`,
      note: '类型决定内存大小与取值范围；<code>sizeof(类型)</code> 可查看实际字节数。',
      tags: ['数据类型', '重点']
    },
    {
      name: '整型常量的三种进制',
      code: `int a = 123;     // 十进制
int b = 0123;     // 八进制（以 0 开头）= 83
int c = 0x1F;     // 十六进制 = 31
long d = 123L;    // long 后缀
unsigned e = 10u; // unsigned 后缀`,
      note: '注意 <code>0123</code> 是八进制而不是十进制 123，这是常见陷阱。',
      tags: ['常量', '易错']
    },
    {
      name: '字符常量与转义字符',
      code: `char c1 = 'A';      // 字符常量，占 1 字节
char c2 = '\\n';     // 换行
char c3 = '\\t';     // 制表符
char c4 = '\\\\';     // 反斜杠
char c5 = '\\0';     // 字符串结束符（值为 0）`,
      note: '字符常量用单引号；字符串用双引号并自动以 <code>\\0</code> 结尾。',
      tags: ['字符', '重点']
    },
    {
      name: '宏常量与枚举常量',
      code: `#define PI 3.14159
#define MAX 100

enum Week { MON, TUE, WED, THU, FRI };
// MON = 0, TUE = 1, ...
enum Color { RED = 1, GREEN, BLUE };  // RED=1, GREEN=2, BLUE=3`,
      note: '宏常量在预处理阶段替换，没有类型；枚举常量有名字、便于阅读。',
      tags: ['常量', '重点']
    },
    {
      name: '变量的定义与初始化',
      code: `int a;              // 定义但未初始化（值不确定）
int b = 10;          // 定义并初始化
int x = 1, y = 2;    // 同时定义多个变量
const int N = 100;   // 只读常量，不可修改`,
      note: '未初始化的局部变量值不确定，使用前必须赋值。',
      tags: ['变量', '重点']
    },
    {
      name: '算术运算符与整数除法',
      code: `int a = 7, b = 2;
int q = a / b;   // 3（整数除法，舍去小数）
int r = a % b;   // 1（取模，只能用于整数）
double d = 7.0 / 2;  // 3.5`,
      note: '取模 <code>%</code> 只能用于整数；两个整数相除结果仍是整数。',
      tags: ['运算符', '易错']
    },
    {
      name: '关系与逻辑运算符',
      code: `a > b    a >= b    a < b    a <= b    a == b    a != b
a && b   // 逻辑与：两者都为真才为真
a || b   // 逻辑或：有一个为真即为真
!a       // 逻辑非

// 短路求值：&& 左边为假时不计算右边
if (x != 0 && y / x > 1) { ... }`,
      note: '关系表达式结果为 1（真）或 0（假）；<code>&&</code>、<code>||</code> 具有短路特性。',
      tags: ['运算符', '重点']
    },
    {
      name: '赋值与复合赋值',
      code: `a = 5;        // 简单赋值
a += 3;       // 等价于 a = a + 3
a -= 2;       // a = a - 2
a *= 4;       // a = a * 4
a /= 2;       // a = a / 2
a %= 3;       // a = a % 3`,
      note: '赋值运算符从右向左结合：<code>a = b = 5</code> 合法。',
      tags: ['运算符']
    },
    {
      name: '自增与自减',
      code: `int i = 3, j;
j = i++;   // 后缀：j = 3，i 变为 4
j = ++i;   // 前缀：i 变为 5，j = 5
i--;       // 等价于 i = i - 1`,
      note: '前缀先自增再取值，后缀先取值再自增；只能用于变量。',
      tags: ['运算符', '难点']
    },
    {
      name: '强制类型转换',
      code: `double d = 3.9;
int n = (int)d;        // n = 3（截断）
double e = (double)5 / 2;   // 2.5
int m = (int)(3.6 + 0.5);   // 4`,
      note: '强制转换只产生临时值，不改变原变量的类型与数值。',
      tags: ['类型转换', '重点']
    },
    {
      name: '位运算符',
      code: `a & b    // 按位与
a | b    // 按位或
a ^ b    // 按位异或
~a       // 按位取反
a << 2   // 左移 2 位（乘 4）
a >> 2   // 右移 2 位（除 4）`,
      note: '位运算只能用于整数类型；左移 n 位相当于乘 2 的 n 次方（不溢出时）。',
      tags: ['位运算', '重点']
    },
    {
      name: '逗号运算符',
      code: `int a = (1, 2, 3);        // a = 3（取最后一个表达式的值）
for (i = 0, j = 10; i < j; i++, j--) { ... }`,
      note: '逗号运算符优先级最低，表达式值为最后一个子表达式的值。',
      tags: ['运算符']
    }
  ],

  exercises: [
    {
      id: '2-1', type: 'choice', tag: '整数除法',
      stem: '执行 <code>int a = 7, b = 2; printf("%d", a / b);</code> 的输出是',
      options: ['3', '3.5', '4', '1'],
      answer: 0,
      solution: `<p class="step">两个操作数都是 <code>int</code>，做<b>整数除法</b>，结果仍为整数，小数部分被舍去。</p>
      <p class="step">$$7 / 2 = 3$$（不是 3.5），故输出 <code>3</code>。</p>
      <p class="step">若要得到 3.5，需写成 <code>(double)a / b</code>。</p>`
    },
    {
      id: '2-2', type: 'choice', tag: '自增自减',
      stem: '执行 <code>int i = 3, j; j = i++;</code> 后，<code>i</code> 与 <code>j</code> 的值分别是',
      options: ['i=4, j=4', 'i=4, j=3', 'i=3, j=3', 'i=3, j=4'],
      answer: 1,
      solution: `<p class="step"><code>i++</code> 是后缀自增：<b>先取值再自增</b>。</p>
      <p class="step">表达式 <code>i++</code> 的值为 3，赋给 <code>j</code>；随后 <code>i</code> 自增为 4。</p>
      <p class="step">故 <code>i = 4</code>、<code>j = 3</code>。</p>`
    },
    {
      id: '2-3', type: 'fill', tag: '进制', hint: '填十进制数值',
      stem: '八进制常量 <code>012</code> 对应的十进制数值是 ________',
      answer: ['10'],
      solution: `<p class="step">以 <code>0</code> 开头的整型常量是<b>八进制</b>：</p>
      <p class="step">$$012_8 = 1\\times8 + 2 = 10.$$</p>
      <p class="step">注意它不是十进制的 12。</p>`
    },
    {
      id: '2-4', type: 'choice', tag: '字符与字符串',
      stem: '关于 <code>"A"</code> 与 <code>\'A\'</code>，下列说法正确的是',
      options: ['二者完全相同', '"A" 是字符串，占 2 字节；\'A\' 是字符常量，占 1 字节', '"A" 占 1 字节', '字符常量不能赋值给 char 变量'],
      answer: 1,
      solution: `<p class="step"><code>"A"</code> 是字符串常量，末尾自动补 <code>\\0</code>，共占 2 字节。</p>
      <p class="step"><code>'A'</code> 是字符常量，值为 65（ASCII），占 1 字节，可赋给 <code>char</code> 变量。</p>`
    },
    {
      id: '2-5', type: 'choice', tag: '优先级',
      stem: '表达式 <code>2 + 3 * 4</code> 的值是',
      options: ['20', '14', '24', '9'],
      answer: 1,
      solution: `<p class="step">乘法优先级高于加法：</p>
      <p class="step">$$2 + 3 \\times 4 = 2 + 12 = 14.$$</p>
      <p class="step">若要先算加法需写成 <code>(2 + 3) * 4</code>。</p>`
    },
    {
      id: '2-6', type: 'judge', tag: '类型转换',
      stem: '强制类型转换会改变原变量的类型和数值。',
      answer: false,
      solution: `<p class="step">不正确。<code>(int)d</code> 只是产生一个<b>临时值</b>参与运算，原变量 <code>d</code> 的类型与数值都不变。</p>
      <p class="step">例如 <code>double d = 3.9; int n = (int)d;</code> 后，<code>d</code> 仍是 3.9。</p>`
    },
    {
      id: '2-7', type: 'choice', tag: '位运算',
      stem: '表达式 <code>1 &lt;&lt; 3</code> 的值是',
      options: ['3', '6', '8', '1'],
      answer: 2,
      solution: `<p class="step">左移 3 位相当于乘以 2 的 3 次方：</p>
      <p class="step">$$1 \\ll 3 = 1 \\times 2^{3} = 8.$$</p>
      <p class="step">位运算只能用于整数类型。</p>`
    },
    {
      id: '2-8', type: 'judge', tag: '未初始化变量',
      stem: '局部变量定义后未初始化，其值是确定的 0。',
      answer: false,
      solution: `<p class="step">不正确。未初始化的局部变量其值<b>不确定</b>（是内存中的残留数据），使用它可能导致不可预期结果。</p>
      <p class="step">全局变量与静态变量会被自动初始化为 0，但局部变量不会。</p>`
    }
  ]
});
