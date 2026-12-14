/* 第 7 章 指针 */
(window.CL = window.CL || { chapters: [] }).chapters.push({
  num: 7,
  title: '指针',
  brief: '指针的概念、指针作函数参数、指针与数组、指针数组与函数指针、动态内存分配',
  intro: '指针是 C 语言最核心也最难的特性。本章从「指针就是地址」这一本质讲起，说明为什么需要指针（传址调用、高效处理数组、动态内存），再讲指针与数组的等价关系与指针运算，然后是指针数组、函数指针、带参数的 main 函数，最后用动态内存分配实现动态数组，并介绍 const 修饰指针与代码风格。',
  hours: 8,
  advice: '理解指针的关键是分清三个东西：地址（& 取地址）、指针变量（存地址的变量）、指针所指的值（* 解引用）。写指针代码时先画内存图，标清谁指向谁。动态内存要成对使用 malloc/free。',

  sections: [
    { no: '7.1', title: '指针概述', brief: '指针的概念、为什么引入指针、指针变量与字符指针作为函数参数。' },
    { no: '7.2', title: '指针和数组间的关系', brief: '一维数组与二维数组的地址和指针。' },
    { no: '7.3', title: '指针数组', brief: '元素为指针的数组及其应用。' },
    { no: '7.4', title: '函数指针', brief: '指向函数的指针与回调。' },
    { no: '7.5', title: '带参数的 main() 函数', brief: 'argc 与 argv 的含义与用法。' },
    { no: '7.6', title: '动态数组的实现', brief: '内存映像、动态内存分配函数与一维 / 二维动态数组。' },
    { no: '7.7', title: '使用 const 修饰指针变量', brief: '指向常量的指针、常量指针与指向常量的常量指针。' },
    { no: '7.8', title: '代码风格', brief: '程序版式、命名规则、函数设计与防御性程序设计。' }
  ],

  structure: {
    title: '指针',
    branches: [
      { title: '指针基础', leaves: ['地址与指针变量', '& 取地址', '* 解引用', '指针的初始化', '空指针 NULL'] },
      { title: '指针作函数参数', leaves: ['传址调用', '修改实参', '字符指针参数', '返回多个值'] },
      { title: '指针与数组', leaves: ['数组名即首元素地址', 'a[i] 等价于 *(a+i)', '指针算术（加减整数）', '二维数组与行指针', '指针数组'] },
      { title: '高级话题', leaves: ['函数指针与回调', '带参数的 main', '多级指针'] },
      { title: '动态内存', leaves: ['内存映像（栈 / 堆 / 全局区）', 'malloc / calloc / realloc / free', '一维动态数组', '二维动态数组', '内存泄漏与野指针'] }
    ],
    note: '主线：指针 = 地址；用指针可以间接访问数据、让函数修改调用者的变量、高效地处理数组与动态内存。'
  },

  keypoints: [
    {
      title: '指针的本质：地址',
      level: '重点',
      body: `<p>内存中的每个字节都有编号（地址）。<b>指针就是地址</b>，<b>指针变量</b>是存放地址的变量。</p>
      <p>两个运算符：<code>&amp;变量</code> 取地址；<code>*指针</code> 解引用（取指针所指向的值）。</p>
      <p>声明 <code>int *p;</code> 表示 p 是指向 int 的指针；<b>指针类型必须与所指变量类型一致</b>，否则解引用结果错误。</p>`,
      example: `<pre class="code-block">int a = 10;
int *p = &amp;a;      // p 存放 a 的地址

printf("%d\\n", a);     // 10
printf("%d\\n", *p);    // 10（解引用）
*p = 20;                // 通过指针修改 a
printf("%d\\n", a);     // 20</pre>`,
      pitfall: '未初始化的指针是<b>野指针</b>，解引用会访问不可预测的内存；指针变量必须先赋值再使用。'
    },
    {
      title: '指针作为函数参数：传址调用',
      level: '重点',
      body: `<p>普通参数是值传递，函数无法修改调用者的变量；<b>传入变量地址</b>（指针参数）后，函数通过解引用即可修改它。</p>
      <p>典型应用：交换两个变量、返回多个结果、把数组传给函数。</p>`,
      example: `<pre class="code-block">void swap(int *x, int *y)
{
    int t = *x;
    *x = *y;
    *y = t;
}

int main(void)
{
    int a = 3, b = 5;
    swap(&amp;a, &amp;b);       // 传入地址
    printf("%d %d\\n", a, b);   // 5 3
    return 0;
}</pre>`,
      pitfall: '调用时忘记写 <code>&amp;</code>（把值当地址传），或在函数内把形参当指针直接赋值（<code>x = y</code> 而不是 <code>*x = *y</code>），都是常见错误。'
    },
    {
      title: '指针与数组：a[i] 等价于 *(a+i)',
      level: '重点',
      body: `<p>数组名在表达式中会<b>退化为指向首元素的指针</b>，因此 <code>a[i]</code> 等价于 <code>*(a + i)</code>，<code>&amp;a[i]</code> 等价于 <code>a + i</code>。</p>
      <p>指针算术：指针加 1 表示指向<b>下一个同类型元素</b>（地址增加 sizeof(类型) 个字节），因此 <code>p + i</code> 与 <code>&amp;p[i]</code> 等价。</p>
      <p>数组名与指针的区别：数组名是常量地址，不能自增（<code>a++</code> 非法），而指针变量可以移动。</p>`,
      example: `<pre class="code-block">int a[5] = {1, 2, 3, 4, 5};
int *p = a;          // 等价于 p = &amp;a[0]

printf("%d\\n", a[2]);    // 3
printf("%d\\n", *(a + 2));// 3
printf("%d\\n", *(p + 2));// 3
p++;                     // p 指向 a[1]
printf("%d\\n", *p);      // 2</pre>`,
      pitfall: '<code>a++</code> 是非法的（数组名不可修改）；指针越界后继续移动同样属于未定义行为。'
    },
    {
      title: '动态内存分配：malloc 与 free',
      level: '重点',
      body: `<p>程序内存通常分为<b>代码区、全局/静态区、栈区、堆区</b>。栈上的数组长度固定，堆上的内存可以在运行期分配。</p>
      <p><code>malloc(n * sizeof(int))</code> 申请 n 个 int 的空间，<b>返回 void*，需要强制转换</b>；<code>free(p)</code> 释放内存。</p>
      <p>注意事项：① 申请后检查是否返回 <code>NULL</code>；② 使用完毕必须 free，否则<b>内存泄漏</b>；③ 不能重复释放或释放后再使用（野指针）。</p>`,
      example: `<pre class="code-block">#include &lt;stdlib.h&gt;

int n = 100, i;
int *p = (int *)malloc(n * sizeof(int));
if (p == NULL) {
    printf("内存分配失败\\n");
    return 1;
}
for (i = 0; i &lt; n; i++) p[i] = i;
free(p);       // 释放
p = NULL;      // 避免野指针</pre>`,
      pitfall: '忘记 free 会造成内存泄漏；free 之后继续使用 p 是典型的野指针错误；malloc 的参数是<b>字节数</b>，不要漏乘 sizeof。'
    },
    {
      title: 'const 修饰指针的三种形式',
      level: '难点',
      body: `<p>① <code>const int *p</code>（指向常量的指针）：<b>不能通过 p 修改所指内容</b>，但 p 本身可以改指向。</p>
      <p>② <code>int *const p</code>（常量指针）：p 的指向<b>不可改变</b>，但可以通过 p 修改所指内容。</p>
      <p>③ <code>const int *const p</code>：指向常量的常量指针，两者都不能改。</p>
      <p>判断技巧：<b>看 const 修饰的是谁</b>——修饰 <code>*p</code> 限制所指内容，修饰 <code>p</code> 限制指针本身。</p>`,
      example: `<pre class="code-block">int a = 10, b = 20;
const int *p1 = &amp;a;   // *p1 = 5 非法；p1 = &amp;b 合法
int *const p2 = &amp;a;   // p2 = &amp;b 非法；*p2 = 5 合法
const int *const p3 = &amp;a;  // 两者都非法</pre>`,
      pitfall: '记反 const 的位置含义是常见错误；实际编程中多用 <code>const int *</code> 保护只读数据，防止函数误改。'
    }
  ],

  formulas: [
    {
      name: '指针的定义与初始化',
      code: `int a = 10;
int *p = &a;        // 初始化为 a 的地址
int *q = NULL;      // 空指针，不指向任何对象

printf("%p\\n", p); // 输出地址
printf("%d\\n", *p);// 输出 10`,
      note: '<code>&amp;</code> 取地址，<code>*</code> 解引用；指针类型必须与所指类型一致。',
      tags: ['指针', '重点']
    },
    {
      name: '指针作函数参数（传址）',
      code: `void swap(int *x, int *y)
{
    int t = *x; *x = *y; *y = t;
}

swap(&a, &b);   // 调用时必须传地址`,
      note: '通过指针参数，函数可以修改调用者的变量。',
      tags: ['指针', '函数', '重点']
    },
    {
      name: '指针与数组的等价关系',
      code: `int a[5] = {1, 2, 3, 4, 5};
int *p = a;

a[i]     ≡  *(a + i)
&a[i]    ≡  a + i
p[i]     ≡  *(p + i)
p++      // 指向下一个元素（地址 + sizeof(int)）`,
      note: '数组名退化为首元素地址；指针加 1 移动一个元素而不是一个字节。',
      tags: ['指针', '数组', '重点']
    },
    {
      name: '指针数组',
      code: `char *name[] = {"Alice", "Bob", "Carol"};
// name 是数组，每个元素是 char* 指针

printf("%s\\n", name[1]);   // Bob`,
      note: '指针数组常用于存放多个字符串；与「数组指针」<code>int (*p)[n]</code> 不同。',
      tags: ['指针数组', '重点']
    },
    {
      name: '函数指针',
      code: `int add(int a, int b) { return a + b; }

int (*pf)(int, int) = add;   // pf 指向函数 add
int r = pf(3, 5);            // 通过指针调用：8

// 常用于回调
void apply(int (*f)(int, int), int x, int y) { ... }`,
      note: '函数指针指向函数的入口地址，调用时与直接调用等价；常用于回调与函数表。',
      tags: ['函数指针', '难点']
    },
    {
      name: '带参数的 main 函数',
      code: `int main(int argc, char *argv[])
{
    int i;
    printf("参数个数：%d\\n", argc);
    for (i = 0; i < argc; i++) {
        printf("argv[%d] = %s\\n", i, argv[i]);
    }
    return 0;
}`,
      note: '<code>argc</code> 是参数个数（含程序名），<code>argv</code> 是参数字符串数组，<code>argv[0]</code> 为程序名。',
      tags: ['main', '命令行']
    },
    {
      name: '动态内存分配',
      code: `#include <stdlib.h>

int *p = (int *)malloc(n * sizeof(int));  // 申请
if (p == NULL) { /* 处理失败 */ }

p[0] = 1;          // 使用
free(p);           // 释放
p = NULL;          // 避免野指针

// calloc 会自动清零，realloc 可调整大小`,
      note: 'malloc 参数是字节数；申请后必须检查 NULL，用完必须 free。',
      tags: ['动态内存', '重点']
    },
    {
      name: '一维动态数组',
      code: `int n, i;
scanf("%d", &n);
int *a = (int *)malloc(n * sizeof(int));
for (i = 0; i < n; i++) a[i] = i;
free(a);`,
      note: '数组长度在运行期确定，解决静态数组长度固定的问题。',
      tags: ['动态内存', '数组']
    },
    {
      name: '二维动态数组',
      code: `int **a = (int **)malloc(m * sizeof(int *));
for (i = 0; i < m; i++) {
    a[i] = (int *)malloc(n * sizeof(int));
}

// 释放：先释放每一行，再释放行指针数组
for (i = 0; i < m; i++) free(a[i]);
free(a);`,
      note: '二级指针指向「指针数组」，每行单独申请；释放顺序与申请相反。',
      tags: ['动态内存', '难点']
    },
    {
      name: 'const 修饰指针',
      code: `const int *p1;        // 指向常量：不能通过 p1 修改内容
int *const p2;        // 常量指针：p2 的指向不可改
const int *const p3;  // 两者都不可改`,
      note: '看 const 修饰的是 <code>*p</code> 还是 <code>p</code> 本身。',
      tags: ['const', '难点']
    },
    {
      name: '常见指针错误',
      code: `int *p;              // 未初始化 → 野指针
*p = 10;              // 危险！

int a[5]; int *q = a;
q[5] = 1;             // 越界

free(p); *p = 1;      // 释放后使用 → 野指针
free(p); free(p);     // 重复释放`,
      note: '指针错误往往不会立即报错，表现为数据错乱或随机崩溃，务必谨慎。',
      tags: ['指针', '易错']
    }
  ],

  exercises: [
    {
      id: '7-1', type: 'choice', tag: '指针基础',
      stem: `执行 <pre class="code-block">int a = 10;
int *p = &amp;a;
*p = 20;</pre> 后，<code>a</code> 的值是`,
      options: ['10', '20', 'a 的地址', '不确定'],
      answer: 1,
      solution: `<p class="step"><code>p</code> 存放 <code>a</code> 的地址，<code>*p = 20</code> 通过指针<b>间接修改</b>了 <code>a</code>。</p>
      <p class="step">故 <code>a</code> 的值变为 <code>20</code>。</p>`
    },
    {
      id: '7-2', type: 'choice', tag: '数组与指针',
      stem: '已知 <code>int a[5];</code>，下列与 <code>a[2]</code> 等价的表达式是',
      options: ['*(a + 2)', '*(a + 1)', 'a + 2', '&a[2]'],
      answer: 0,
      solution: `<p class="step">数组名退化为首元素地址，<code>a[i]</code> 等价于 <code>*(a + i)</code>。</p>
      <p class="step">故 <code>a[2] ≡ *(a + 2)</code>；<code>a + 2</code> 与 <code>&amp;a[2]</code> 是地址而不是值。</p>`
    },
    {
      id: '7-3', type: 'choice', tag: '动态内存',
      stem: '用 malloc 申请 n 个 int 的正确写法是',
      options: ['malloc(n)', 'malloc(n * sizeof(int))', 'malloc(sizeof(int))', 'malloc(n * 4) 一定正确'],
      answer: 1,
      solution: `<p class="step"><code>malloc</code> 的参数是<b>字节数</b>，应写 <code>malloc(n * sizeof(int))</code>。</p>
      <p class="step">写死 4 依赖平台假设（int 未必 4 字节），不推荐。</p>`
    },
    {
      id: '7-4', type: 'judge', tag: '内存泄漏',
      stem: '用 malloc 申请的内存，程序结束时会自动释放，不必手动调用 free。',
      answer: false,
      solution: `<p class="step">不正确。堆内存不会自动回收，长期运行的程序若不 free 会<b>内存泄漏</b>。</p>
      <p class="step">必须成对使用 malloc 与 free，释放后建议把指针置为 NULL。</p>`
    },
    {
      id: '7-5', type: 'choice', tag: 'const',
      stem: '声明 <code>const int *p;</code> 的含义是',
      options: ['p 本身不可修改', '不能通过 p 修改所指内容，但 p 可以改指向', 'p 与所指内容都不可修改', 'p 只能指向常量'],
      answer: 1,
      solution: `<p class="step"><code>const</code> 修饰的是 <code>*p</code>（即所指内容）。</p>
      <p class="step">因此<b>不能通过 p 修改所指内容</b>，但 <code>p</code> 本身可以改指向；<code>int *const p</code> 才限制指针本身。</p>`
    },
    {
      id: '7-6', type: 'choice', tag: '指针运算',
      stem: '若 <code>int *p</code> 指向数组元素 <code>a[0]</code>，执行 <code>p++</code> 后 p 指向',
      options: ['a[0]', 'a[1]', '地址加 1 字节的内存', '数组末尾'],
      answer: 1,
      solution: `<p class="step">指针加 1 表示指向<b>下一个同类型元素</b>，地址增加 <code>sizeof(int)</code> 个字节。</p>
      <p class="step">故 <code>p++</code> 后 p 指向 <code>a[1]</code>。</p>`
    },
    {
      id: '7-7', type: 'choice', tag: '函数指针',
      stem: '声明「指向返回 int、接受两个 int 参数的函数」的指针，正确的是',
      options: ['int *pf(int, int);', 'int (*pf)(int, int);', 'int pf[2](int, int);', 'int *(pf)(int, int);'],
      answer: 1,
      solution: `<p class="step"><code>int (*pf)(int, int);</code> 表示 pf 是<b>函数指针</b>，指向返回 int、参数为两个 int 的函数。</p>
      <p class="step"><code>int *pf(int, int);</code> 则是返回 int* 的函数声明。</p>`
    },
    {
      id: '7-8', type: 'judge', tag: '野指针',
      stem: '未初始化的指针变量指向不确定的内存，直接解引用会引发严重错误。',
      answer: true,
      solution: `<p class="step">正确。未初始化的指针是<b>野指针</b>，其值不确定，解引用会访问不可预测的内存。</p>
      <p class="step">使用指针前必须先赋值（指向有效对象或 NULL）。</p>`
    }
  ]
});
