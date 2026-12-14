/* 第 5 章 函数 */
(window.CL = window.CL || { chapters: [] }).chapters.push({
  num: 5,
  title: '函数',
  brief: '函数定义与调用、值传递、作用域与存储类型、预处理指令与递归',
  intro: '函数是 C 程序的基本组成单位，也是「模块化程序设计」的基础。本章先讲函数的定义、声明、调用与参数传递（C 语言默认是值传递），再讲变量的作用域与存储类型（局部、全局、static、extern），然后介绍预处理指令（#include、#define、条件编译）、assert 查错、模块与链接，最后进入递归——把「自己调用自己」这一强大但容易出错的技术讲清楚。',
  hours: 6,
  advice: '函数的三大要点：先声明后使用、参数按值传递、返回值只能有一个。写递归前先确认「基准情况」和「递推关系」，缺一不可。带参宏和函数很像但本质不同（宏是文本替换），不要混淆。',

  sections: [
    { no: '5.1', title: '程序设计的艺术', brief: '模块化与抽象的思想。' },
    { no: '5.2', title: '函数的定义和使用', brief: '函数的分类、定义、调用、参数传递与返回值、函数原型、主函数的特殊性。' },
    { no: '5.3', title: '变量的作用域和存储类型', brief: '作用域、全局变量与 auto / static / extern / register。' },
    { no: '5.4', title: '函数封装', brief: '把数据与操作封装在函数内部，隐藏实现细节。' },
    { no: '5.5', title: '预处理指令', brief: '#include、#define / #undef 与条件编译。' },
    { no: '5.6', title: '使用 assert() 查错', brief: '用断言检查程序运行时的假设是否成立。' },
    { no: '5.7', title: '模块和链接', brief: '多文件编译、链接与头文件的作用。' },
    { no: '5.8', title: '模块化程序设计方法简介', brief: '模块划分原则与「猜数」游戏实例。' },
    { no: '5.9', title: '递归', brief: '递归问题的提出与递归函数的设计。' }
  ],

  structure: {
    title: '函数',
    branches: [
      { title: '函数的定义与调用', leaves: ['函数分类（库函数 / 自定义）', '函数定义', '函数原型（声明）', '函数调用与返回值', 'main 的特殊性'] },
      { title: '参数传递', leaves: ['值传递：形参是实参的副本', '数组名作为参数（传地址）', '指针参数（传址）', '不能通过形参修改实参'] },
      { title: '作用域与存储类型', leaves: ['局部变量', '全局变量', 'auto / static / extern / register', '静态局部变量的生命周期', '作用域屏蔽规则'] },
      { title: '预处理与模块', leaves: ['#include', '#define 宏（无参 / 带参）', '条件编译 #if / #ifdef', 'assert()', '多文件编译与链接', '头文件'] },
      { title: '递归', leaves: ['基准情况', '递推关系', '递归调用过程', '递归与迭代的转换'] }
    ],
    note: '主线：把大问题拆成若干函数 → 函数之间通过参数与返回值通信 → 用作用域与存储类型控制变量的可见性与生命周期。'
  },

  keypoints: [
    {
      title: '函数定义、声明与调用',
      level: '重点',
      body: `<p>函数定义的一般形式：<code>返回值类型 函数名(形参表) { 函数体 }</code>。</p>
      <p><b>函数原型（声明）</b>告诉编译器函数的返回类型与参数类型，使编译器能检查调用是否正确。原则是<b>先声明后使用</b>：函数定义在 main 之前，或在调用前给出原型。</p>
      <p><code>main</code> 是程序的入口，每个 C 程序<b>有且只有一个</b> main 函数。</p>`,
      example: `<pre class="code-block">// 函数原型（声明）
int max(int a, int b);

// 函数定义
int max(int a, int b)
{
    return (a &gt; b) ? a : b;
}

// 调用
int m = max(3, 5);</pre>`,
      pitfall: '把函数定义写在 main 之后却不加原型，编译器会按默认方式处理返回值，可能产生类型不匹配的隐患。'
    },
    {
      title: '值传递：形参是实参的副本',
      level: '难点',
      body: `<p>C 语言的函数参数传递是<b>值传递</b>：调用时把实参的值复制给形参，形参的任何修改都<b>不会影响实参</b>。</p>
      <p>如果希望函数修改调用者的变量，必须<b>传入该变量的地址</b>（指针参数），这在第 7 章详细展开。</p>
      <p>注意：<b>数组名作为参数</b>时传递的是首元素地址，函数内部可以修改数组元素，这一点与普通变量不同。</p>`,
      example: `<pre class="code-block">void swap(int x, int y)   // 值传递，交换失败
{
    int t = x; x = y; y = t;
}

void swap2(int *x, int *y) // 传地址，交换成功
{
    int t = *x; *x = *y; *y = t;
}</pre>`,
      pitfall: '误以为「函数里改了参数，外面也会变」是初学者最常见的错误；只有传地址（或数组）才能修改调用者的数据。'
    },
    {
      title: '作用域与存储类型',
      level: '重点',
      body: `<p><b>作用域</b>决定变量在哪些地方可见：局部变量只在定义它的块内有效，全局变量从定义处到文件末尾有效（其他文件用 <code>extern</code> 声明）。</p>
      <p><b>存储类型</b>决定变量的生存期：<code>auto</code>（默认，函数内，函数结束即释放）、<code>static</code>（静态，程序运行期间一直存在，但作用域不变）、<code>extern</code>（引用其他文件中的全局变量）、<code>register</code>（建议放入寄存器）。</p>
      <p>同名变量在<b>内层作用域会屏蔽外层</b>的同名变量。</p>`,
      example: `<pre class="code-block">int g = 10;              // 全局变量

void f(void)
{
    static int count = 0; // 静态局部变量，只初始化一次
    int local = 1;        // 普通局部变量
    count++;
    printf("%d %d %d\\n", g, count, local);
}</pre>`,
      pitfall: '静态局部变量只初始化一次，每次调用保留上次的值；把它当普通局部变量理解会得到错误结果。'
    },
    {
      title: '预处理指令与带参宏',
      level: '重点',
      body: `<p>预处理在编译之前进行，主要指令：<code>#include</code>（包含头文件）、<code>#define</code>（定义宏）、<code>#undef</code>（取消宏）、<code>#if / #ifdef / #ifndef / #else / #endif</code>（条件编译）。</p>
      <p><b>带参宏</b>是文本替换，没有类型检查、没有函数调用开销，但参数要加括号，否则容易出错。</p>`,
      example: `<pre class="code-block">#define MAX(a, b)  ((a) &gt; (b) ? (a) : (b))   // 参数加括号
#define SQR(x)     ((x) * (x))

int r = MAX(3, 5);      // 展开为 ((3) > (5) ? (3) : (5))

#ifdef DEBUG
    printf("debug info\\n");
#endif</pre>`,
      pitfall: '写 <code>#define SQR(x) x*x</code> 而不加括号，<code>SQR(a+b)</code> 会展开成 <code>a+b*a+b</code>，结果错误。'
    },
    {
      title: '递归：基准情况 + 递推关系',
      level: '难点',
      body: `<p>递归函数<b>直接或间接调用自己</b>。一个正确的递归必须有两个要素：① <b>基准情况</b>（不再递归，直接返回结果）；② <b>递推关系</b>（把问题转化为规模更小的同类问题）。</p>
      <p>每次调用都会在栈上保存一份参数与返回地址，递归层数过深会导致<b>栈溢出</b>；能用循环解决的问题尽量用迭代。</p>`,
      example: `<pre class="code-block">long fact(int n)
{
    if (n == 0 || n == 1) return 1;   // 基准情况
    return n * fact(n - 1);           // 递推关系
}</pre>`,
      pitfall: '缺少基准情况或递推方向错误会造成无限递归，最终栈溢出；递归调用前要确保规模确实在缩小。'
    }
  ],

  formulas: [
    {
      name: '函数定义的一般形式',
      code: `返回值类型 函数名(形参表)
{
    声明部分;
    执行部分;
    return 返回值;
}

// 无返回值
void printLine(void)
{
    printf("--------\\n");
}`,
      note: '无返回值用 <code>void</code>；<code>return</code> 只能返回一个值。',
      tags: ['函数', '重点']
    },
    {
      name: '函数原型（声明）',
      code: `int max(int a, int b);      // 形参名可省略
int max(int, int);          // 等价写法
void printLine(void);       // 无参数、无返回值`,
      note: '建议写在文件开头或头文件中，保证「先声明后使用」。',
      tags: ['函数', '重点']
    },
    {
      name: '值传递示例',
      code: `void addOne(int x)
{
    x = x + 1;      // 只修改形参副本
}

int main(void)
{
    int a = 5;
    addOne(a);
    printf("%d\\n", a);   // 仍输出 5
    return 0;
}`,
      note: 'C 默认按值传递，形参修改不影响实参。',
      tags: ['参数传递', '难点']
    },
    {
      name: '作用域与存储类型',
      code: `int g = 10;                 // 全局变量

void f(void)
{
    int local = 1;           // auto 局部变量
    static int count = 0;    // 静态局部变量，只初始化一次
    extern int other;        // 引用其他文件的全局变量
}`,
      note: '同名变量内层屏蔽外层；静态局部变量在整个程序运行期间存在。',
      tags: ['作用域', '重点']
    },
    {
      name: '宏定义（无参与带参）',
      code: `#define PI 3.14159                 // 无参宏（常量）
#define MAX(a, b) ((a) > (b) ? (a) : (b))  // 带参宏
#define SQR(x) ((x) * (x))

#undef PI                          // 取消宏定义`,
      note: '带参宏是文本替换，参数务必加括号；宏没有类型检查。',
      tags: ['预处理', '重点']
    },
    {
      name: '条件编译',
      code: `#ifdef DEBUG
    printf("调试信息\\n");
#else
    printf("发布版本\\n");
#endif

#if VERSION >= 2
    newFunction();
#endif`,
      note: '用于按条件编译不同代码段，便于调试与跨平台移植。',
      tags: ['预处理']
    },
    {
      name: 'assert 断言',
      code: `#include <assert.h>

void f(int *p)
{
    assert(p != NULL);   // 条件为假时终止程序并提示
    *p = 10;
}`,
      note: '用于检查程序中的假设；发布版本可用 <code>NDEBUG</code> 关闭断言。',
      tags: ['调试', '健壮性']
    },
    {
      name: '递归函数模板',
      code: `返回类型 f(参数)
{
    if (基准条件) {         // 必须有终止条件
        return 基准结果;
    }
    return f(更小的参数);   // 规模必须缩小
}

// 例：汉诺塔、阶乘、斐波那契、快速排序`,
      note: '递归 = 基准情况 + 递推关系；层数过深会栈溢出。',
      tags: ['递归', '难点']
    },
    {
      name: '模块化与多文件编译',
      code: `// math.h
int max(int a, int b);

// math.c
#include "math.h"
int max(int a, int b) { return a > b ? a : b; }

// main.c
#include "math.h"
int main(void) { printf("%d\\n", max(3, 5)); return 0; }

// 编译
gcc main.c math.c -o app`,
      note: '头文件放声明，源文件放实现；编译时把相关源文件一起交给编译器。',
      tags: ['模块', '链接']
    }
  ],

  exercises: [
    {
      id: '5-1', type: 'choice', tag: '参数传递',
      stem: `执行下列代码后，<code>a</code> 的值是<pre class="code-block">void addOne(int x) { x = x + 1; }

int main(void) {
    int a = 5;
    addOne(a);
    return 0;
}</pre>`,
      options: ['5', '6', '0', '不确定'],
      answer: 0,
      solution: `<p class="step">C 语言采用<b>值传递</b>，<code>x</code> 是 <code>a</code> 的副本。</p>
      <p class="step">函数内修改 <code>x</code> 不影响 <code>a</code>，故 <code>a</code> 仍为 <code>5</code>。</p>
      <p class="step">若要修改 <code>a</code>，需传入地址 <code>addOne(&amp;a)</code> 并用指针接收。</p>`
    },
    {
      id: '5-2', type: 'choice', tag: '函数原型',
      stem: '关于函数原型（声明），下列说法正确的是',
      options: ['可以省略，编译器会自动推导', '用于告诉编译器函数的返回类型和参数类型，应先声明后使用', '必须与函数定义完全相同的形参名', '只对 main 函数有用'],
      answer: 1,
      solution: `<p class="step">函数原型告诉编译器函数的返回类型与参数类型，使编译器能检查调用是否正确。</p>
      <p class="step">形参名可以省略（<code>int max(int, int);</code>）；原则上应先声明后使用。</p>`
    },
    {
      id: '5-3', type: 'fill', tag: '递归',
      stem: '递归函数 <code>long f(int n) { if (n == 1) return 1; return n * f(n - 1); }</code> 计算 <code>f(4)</code> 的结果是 ________',
      answer: ['24'],
      solution: `<p class="step">这是阶乘函数：</p>
      <p class="step">$$f(4)=4\\times f(3)=4\\times3\\times f(2)=4\\times3\\times2\\times1=24.$$</p>
      <p class="step">基准情况 <code>n == 1</code> 返回 1，递推关系为 <code>n * f(n-1)</code>。</p>`
    },
    {
      id: '5-4', type: 'choice', tag: '存储类型',
      stem: '函数内的静态局部变量（static）的特点是',
      options: ['每次调用都重新初始化', '只在第一次调用时初始化，之后保留上次的值', '作用域扩大到整个程序', '与全局变量完全相同'],
      answer: 1,
      solution: `<p class="step"><code>static</code> 局部变量<b>只在第一次执行时初始化一次</b>，之后每次调用保留上次的值。</p>
      <p class="step">它的作用域仍限于定义它的函数内，但生存期贯穿整个程序运行期间。</p>`
    },
    {
      id: '5-5', type: 'judge', tag: '带参宏',
      stem: '带参宏在调用时会有函数调用的开销，因此比函数慢。',
      answer: false,
      solution: `<p class="step">不正确。带参宏是<b>预处理阶段的文本替换</b>，没有函数调用开销，通常比函数快。</p>
      <p class="step">但宏没有类型检查、容易因括号问题出错，复杂逻辑应使用函数。</p>`
    },
    {
      id: '5-6', type: 'choice', tag: '宏定义',
      stem: '若定义 <code>#define SQR(x) x*x</code>，则 <code>SQR(a+b)</code> 展开为',
      options: ['<code>(a+b)*(a+b)</code>', '<code>a+b*a+b</code>', '<code>a*a+b*b</code>', '<code>((a+b)*(a+b))</code>'],
      answer: 1,
      solution: `<p class="step">宏是纯文本替换：<code>SQR(a+b)</code> 展开为 <code>a+b*a+b</code>。</p>
      <p class="step">正确写法是 <code>#define SQR(x) ((x)*(x))</code>，参数与整体都要加括号。</p>`
    },
    {
      id: '5-7', type: 'choice', tag: '返回值',
      stem: '关于函数返回值，下列说法正确的是',
      options: ['可以返回多个值', '只能返回一个值，可通过指针参数间接返回多个值', 'void 函数必须有 return 语句', '返回值类型可以省略'],
      answer: 1,
      solution: `<p class="step">函数<b>只能返回一个值</b>；需要多个结果时可通过指针参数或结构体传出。</p>
      <p class="step"><code>void</code> 函数可以没有 return 语句；返回值类型不能省略（老标准默认 int，但不推荐）。</p>`
    },
    {
      id: '5-8', type: 'judge', tag: '递归',
      stem: '递归函数只要写对了递推关系就不需要基准情况。',
      answer: false,
      solution: `<p class="step">不正确。<b>基准情况</b>是递归终止的必要条件，缺少它会造成无限递归。</p>
      <p class="step">正确的递归必须同时具备「基准情况」与「递推关系」，且规模逐步缩小。</p>`
    }
  ]
});
