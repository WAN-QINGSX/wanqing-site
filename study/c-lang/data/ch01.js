/* 第 1 章 AI 时代的程序设计 */
(window.CL = window.CL || { chapters: [] }).chapters.push({
  num: 1,
  title: 'AI 时代的程序设计',
  brief: '为什么还要学编程、程序设计语言的工作原理与 C 语言的来龙去脉',
  intro: 'AI 已经能写代码了，为什么还要学编程？因为读懂代码、判断对错、把问题拆成可执行的步骤，仍然是人的基本功。本章从「计算机与人」的关系讲起，介绍程序设计语言的分类与工作原理（编译与解释），再讲 C 语言的诞生、标准与特点，最后用一个最简单的 C 程序把「编辑—编译—运行」的完整流程走一遍。',
  hours: 1,
  advice: '这一章是入门导论，不要求记住细节，重点是建立整体认识：程序是「用语言写的、给计算机执行的指令集合」，C 语言是接近机器、执行效率高的语言。动手把第一个程序编译运行一遍，比读十页书更有用。',

  sections: [
    { no: '1.1', title: 'AI 会写代码了，我们为什么还要学编程', brief: 'AI 辅助编程时代，人需要具备的判断力与编程思维。' },
    { no: '1.2', title: '计算机与人', brief: '计算机的工作方式、人与计算机的分工。' },
    { no: '1.3', title: '计算机与程序设计语言', brief: '机器语言、汇编语言与高级语言。' },
    { no: '1.4', title: '程序设计语言的故事', brief: '程序设计语言的发展脉络与范式演变。' },
    { no: '1.5', title: 'C 语言的故事', brief: 'C 语言的诞生、标准化与特点。' },
    { no: '1.6', title: '程序设计语言的工作原理', brief: '编译与解释、源程序到可执行程序的过程。' }
  ],

  structure: {
    title: 'AI 时代的程序设计',
    branches: [
      { title: '为什么学编程', leaves: ['读懂代码', '判断 AI 生成代码的对错', '把问题拆成步骤', '编程思维与计算思维'] },
      { title: '程序设计语言', leaves: ['机器语言', '汇编语言', '高级语言', '编译型与解释型', '语言标准'] },
      { title: 'C 语言', leaves: ['诞生于贝尔实验室', '简洁、结构化、可移植', 'C89 / C99 / C11 / C17 / C23', '贴近硬件、执行效率高'] },
      { title: '工作原理', leaves: ['编辑源程序', '预处理', '编译', '链接', '运行与调试'] }
    ],
    note: '主线：写程序 = 用语言描述算法；C 程序要经过「预处理 → 编译 → 链接」才能变成可执行文件。'
  },

  keypoints: [
    {
      title: 'AI 会写代码，为什么还要学',
      level: '重点',
      body: `<p>AI 编程工具能生成大量代码，但它<b>不理解你的真实需求</b>，也不能替你承担错误的后果。使用者必须能读懂代码、判断逻辑是否正确、发现潜在的边界问题。</p>
      <p>学习编程真正收获的是<b>计算思维</b>：把模糊的问题拆成明确、可执行的步骤，并能用数据与逻辑表达出来。这种能力在 AI 时代反而更值钱——它决定了你能否给 AI 提对问题、验对答案。</p>`,
      example: `AI 生成了一段排序代码，但没考虑数组长度为 0 的情况。<br>只有懂循环与边界条件的人，才能一眼看出「这里会越界」。`,
      pitfall: '把「会写代码」等同于「会编程」是危险的：AI 生成的代码仍需人工审阅、测试与维护。'
    },
    {
      title: '编译与解释：程序是怎么跑起来的',
      level: '重点',
      body: `<p>CPU 只能执行机器指令。<b>编译型语言</b>（如 C）先把源程序整体翻译成目标代码，再链接生成可执行文件，运行速度快、效率高；<b>解释型语言</b>（如 Python）由解释器逐条翻译执行，跨平台方便但速度较慢。</p>
      <p>C 程序从源码到运行通常经历：<b>编辑 → 预处理 → 编译 → 链接 → 运行</b>。预处理处理 <code>#include</code>、<code>#define</code> 等指令；编译把 C 源码翻译成目标代码；链接把目标代码与库函数合成可执行文件。</p>`,
      example: `<pre class="code-block">gcc hello.c -o hello   // 编译并链接，生成可执行文件 hello
./hello                // 运行</pre>`,
      pitfall: '「编译错误」和「运行错误」是两回事：前者是语法问题（编译阶段发现），后者是逻辑问题（运行阶段暴露），必须区分对待。'
    },
    {
      title: 'C 语言的特点与标准',
      level: '重点',
      body: `<p>C 语言由 Dennis Ritchie 于 1972 年前后在贝尔实验室开发，主要特点：<b>简洁、结构化、可移植、执行效率高、贴近硬件</b>，既适合写系统软件（操作系统、编译器），也适合写嵌入式程序。</p>
      <p>标准化历程：ANSI C（C89）→ ISO C90 → C99 → C11 → C17 → C23。不同标准在变量声明位置、<code>for</code> 循环声明、<code>//</code> 注释等方面有差异。</p>`,
      example: `<pre class="code-block">// C99 起支持在 for 中声明变量
for (int i = 0; i &lt; 10; i++) {
    printf("%d\\n", i);
}</pre>`,
      pitfall: '把 C 语言当成「高级语言里的汇编」而忽略其可移植性；也注意不同编译器对标准支持程度不同，写代码时最好明确标准版本。'
    },
    {
      title: '程序 = 算法 + 数据结构',
      level: '重点',
      body: `<p>经典公式：<b>程序 = 算法 + 数据结构</b>。算法是解决问题的步骤，数据结构是数据的组织方式；二者共同决定程序的正确性与效率。</p>
      <p>学习 C 语言时，既要练语法，更要练「如何把问题变成算法」：输入是什么、输出是什么、中间需要哪些步骤、每一步的边界条件是什么。</p>`,
      example: `求三个数中的最大值：<br>① 读入 a、b、c；② 设 max=a；③ 若 b&gt;max 则 max=b；④ 若 c&gt;max 则 max=c；⑤ 输出 max。`,
      pitfall: '只背语法不练算法，遇到实际问题时仍然无从下手；建议每学一个语法点就写一个小程序把它用起来。'
    }
  ],

  formulas: [
    {
      name: '最简单的 C 程序',
      code: `#include <stdio.h>

int main(void)
{
    printf("Hello, World!\\n");
    return 0;
}`,
      note: '<code>#include</code> 引入头文件，<code>main</code> 是程序入口，<code>return 0</code> 表示正常结束。',
      tags: ['程序结构', '入门']
    },
    {
      name: '编译与运行（GCC）',
      code: `gcc hello.c -o hello     // 编译并链接
./hello                  // Linux / macOS 运行
hello.exe                // Windows 命令行运行`,
      note: '常用选项：<code>-o</code> 指定输出文件名，<code>-Wall</code> 打开警告，<code>-std=c99</code> 指定标准。',
      tags: ['编译', '工具']
    },
    {
      name: '注释的两种写法',
      code: `// 单行注释（C99 起支持）

/* 多行注释
   可以跨越多行 */`,
      note: '注释不会被编译，用于说明代码意图；写给「三个月后的自己」看。',
      tags: ['注释', '代码风格']
    },
    {
      name: 'main 函数的常见形式',
      code: `int main(void)            // 无参数
{
    return 0;
}

int main(int argc, char *argv[])   // 带命令行参数
{
    return 0;
}`,
      note: '<code>main</code> 是程序的唯一入口，执行从它开始，也从它结束。',
      tags: ['main', '入门']
    },
    {
      name: '预处理指令',
      code: `#include <stdio.h>      // 系统头文件
#include "myheader.h"    // 自定义头文件
#define PI 3.14159        // 宏常量`,
      note: '预处理在编译之前执行；<code>&lt; &gt;</code> 与 <code>" "</code> 的搜索路径不同。',
      tags: ['预处理', '重点']
    },
    {
      name: '程序从源码到运行',
      code: `hello.c  →  预处理  →  编译  →  hello.o  →  链接  →  hello`,
      note: '预处理展开头文件与宏；编译生成目标代码；链接加入库函数。',
      tags: ['工作原理', '重点']
    },
    {
      name: '编译错误与运行错误',
      code: `// 编译错误：语法问题，编译阶段报出
printf("hi")      // 缺少分号

// 运行错误：逻辑问题，运行阶段暴露
int a = 10, b = 0;
printf("%d\\n", a / b);   // 除零`,
      note: '编译器只保证「语法正确」，不保证「逻辑正确」。',
      tags: ['调试', '易错']
    }
  ],

  exercises: [
    {
      id: '1-1', type: 'choice', tag: '工作原理',
      stem: 'C 语言源程序要变成可执行程序，通常需要经过的步骤是',
      options: ['编辑 → 编译 → 链接 → 运行', '编辑 → 解释 → 运行', '编译 → 解释 → 链接', '编辑 → 运行 → 编译'],
      answer: 0,
      solution: `<p class="step">C 是编译型语言：源程序先<b>预处理、编译</b>生成目标代码，再<b>链接</b>库函数得到可执行文件，最后运行。</p>
      <p class="step">解释型语言（如 Python）由解释器逐条翻译执行，不需要单独生成可执行文件。</p>`
    },
    {
      id: '1-2', type: 'choice', tag: '程序入口',
      stem: 'C 程序的执行入口是',
      options: ['第一个函数', 'main 函数', 'printf 函数', '#include 指令'],
      answer: 1,
      solution: `<p class="step">C 程序总是从 <code>main</code> 函数开始执行，无论它在源文件中的位置如何。</p>
      <p class="step"><code>#include</code> 是预处理指令，<code>printf</code> 是被调用的库函数。</p>`
    },
    {
      id: '1-3', type: 'judge', tag: '编译与解释',
      stem: 'C 语言属于解释型语言，源程序由解释器逐条翻译执行。',
      answer: false,
      solution: `<p class="step">不正确。C 语言是<b>编译型</b>语言，源程序需要先编译、链接成可执行文件再运行。</p>
      <p class="step">解释型语言的典型代表是 Python、JavaScript 等。</p>`
    },
    {
      id: '1-4', type: 'fill', tag: '预处理', hint: '填关键字，如 stdio',
      stem: '在 C 程序中，使用 <code>printf</code> 函数通常需要包含头文件 <code>#include &lt;________.h&gt;</code>',
      answer: ['stdio'],
      solution: `<p class="step"><code>printf</code>、<code>scanf</code> 等标准输入输出函数声明在 <code>stdio.h</code> 中。</p>
      <p class="step">故应写 <code>#include &lt;stdio.h&gt;</code>。</p>`
    },
    {
      id: '1-5', type: 'choice', tag: 'C 语言特点',
      stem: '下列不属于 C 语言特点的是',
      options: ['结构化、可移植', '执行效率高、贴近硬件', '完全面向对象', '简洁、运算符丰富'],
      answer: 2,
      solution: `<p class="step">C 语言是面向过程的语言，不是面向对象语言（C++ 才引入面向对象特性）。</p>
      <p class="step">C 的特点包括简洁、结构化、可移植、执行效率高、运算符丰富、可直接操作硬件。</p>`
    },
    {
      id: '1-6', type: 'judge', tag: '注释',
      stem: 'C 语言中的注释会被编译器翻译成机器指令，因此注释越多程序越慢。',
      answer: false,
      solution: `<p class="step">不正确。注释在预处理/编译阶段就被忽略，不会生成任何机器指令。</p>
      <p class="step">良好的注释反而有助于维护代码，但应写「为什么这么做」，而不是重复代码本身。</p>`
    },
    {
      id: '1-7', type: 'choice', tag: 'AI 时代',
      stem: '在 AI 能生成代码的时代，学习编程更重要的能力是',
      options: ['背熟所有语法细节', '读懂并判断代码的正确性、把问题拆成可执行步骤', '手写最快的排序算法', '完全依赖 AI 生成代码'],
      answer: 1,
      solution: `<p class="step">AI 可以生成代码，但不能替你理解需求、判断边界条件与承担错误后果。</p>
      <p class="step">因此「读懂代码 + 拆解问题 + 验证结果」成为更关键的能力。</p>`
    },
    {
      id: '1-8', type: 'choice', tag: '语言分类',
      stem: '下列语言中，最接近机器指令、执行效率最高的是',
      options: ['Python', 'C', 'JavaScript', 'SQL'],
      answer: 1,
      solution: `<p class="step">C 语言编译后直接生成机器码，执行效率高，常用于系统软件与嵌入式开发。</p>
      <p class="step">Python、JavaScript 为解释型或需要虚拟机运行，SQL 是数据库查询语言。</p>`
    }
  ]
});
