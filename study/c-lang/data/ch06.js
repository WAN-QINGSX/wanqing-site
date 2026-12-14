/* 第 6 章 数组 */
(window.CL = window.CL || { chapters: [] }).chapters.push({
  num: 6,
  title: '数组',
  brief: '数组的定义、引用与初始化，向函数传递数组，排序查找与字符串处理',
  intro: '当需要处理一批同类型数据时，逐个定义变量既繁琐又低效，数组正是为此而生。本章先讲数组的定义、引用与初始化规则，再讲如何把数组传给函数（一维与二维），并结合排序（冒泡、选择）与查找（二分）两个经典算法巩固循环与数组的配合，最后讲字符数组与字符串处理函数。',
  hours: 8,
  advice: '数组最重要的是两件事：下标从 0 开始、长度为 n 的数组合法下标是 0~n-1。越界访问不会报错但会破坏内存，是最隐蔽的 bug。向函数传数组时务必同时传长度。',

  sections: [
    { no: '6.1', title: '数组类型的应用场合', brief: '为什么需要数组：批量同类型数据的组织。' },
    { no: '6.2', title: '数组的定义、引用和初始化', brief: '定义、引用、初始化规则与程序实例。' },
    { no: '6.3', title: '向函数传递一维数组和排序查找算法', brief: '数组作为函数参数、冒泡/选择排序、二分查找。' },
    { no: '6.4', title: '向函数传递二维数组', brief: '二维数组的定义、引用与作为函数参数。' },
    { no: '6.5', title: '字符数组和字符串处理', brief: '字符数组与字符串的关系、输入输出与字符串处理函数。' }
  ],

  structure: {
    title: '数组',
    branches: [
      { title: '一维数组', leaves: ['定义：类型 数组名[常量表达式]', '下标从 0 开始', '初始化与部分初始化', 'sizeof 求长度', '越界访问的风险'] },
      { title: '数组与函数', leaves: ['数组名作为参数（传首地址）', '必须同时传长度', '形参 int a[] 等价于 int *a', '二维数组形参需写列数'] },
      { title: '经典算法', leaves: ['冒泡排序', '选择排序', '顺序查找', '二分查找（要求有序）'] },
      { title: '二维数组', leaves: ['按行存储', '初始化与省略第一维', '行指针与列指针', '作为函数参数'] },
      { title: '字符数组与字符串', leaves: ['字符串以 \\0 结尾', '%s 输入输出', 'strlen / strcpy / strcat / strcmp', 'gets 与 fgets'] }
    ],
    note: '主线：数组名代表首元素地址 → 数组作参数时实际传地址 → 函数内可以修改数组元素 → 因此必须显式传递长度。'
  },

  keypoints: [
    {
      title: '数组的定义、引用与初始化',
      level: '重点',
      body: `<p>定义：<code>类型 数组名[常量表达式];</code>，例如 <code>int a[10];</code> 表示 10 个 int 元素。</p>
      <p><b>下标从 0 开始</b>，合法范围是 <code>0 ~ n-1</code>，越界访问属于未定义行为。</p>
      <p>初始化：<code>int a[5] = {1, 2, 3};</code> 其余元素自动为 0；<code>int a[] = {1, 2, 3};</code> 长度由初值个数决定。</p>`,
      example: `<pre class="code-block">int a[5] = {1, 2, 3};       // a = {1,2,3,0,0}
int b[]  = {1, 2, 3, 4};   // 长度自动为 4
int c[5] = {0};            // 全部清零

for (i = 0; i &lt; 5; i++) {
    printf("%d ", a[i]);   // 下标 0~4
}</pre>`,
      pitfall: '数组长度必须是常量表达式（不能用运行期变量，C99 前）；越界写会破坏相邻内存，可能导致程序崩溃或数据错乱。'
    },
    {
      title: '向函数传递数组：传的是地址',
      level: '重点',
      body: `<p>数组名作为函数参数时，实际传递的是<b>首元素的地址</b>，因此函数内对数组元素的修改会反映到调用者。</p>
      <p>形参写成 <code>int a[]</code> 与 <code>int *a</code> 等价；<b>数组长度信息丢失</b>，必须另外传入长度参数。</p>`,
      example: `<pre class="code-block">void printArray(int a[], int n)   // 等价于 int *a
{
    int i;
    for (i = 0; i &lt; n; i++) {
        printf("%d ", a[i]);
    }
}

int main(void) {
    int x[5] = {1, 2, 3, 4, 5};
    printArray(x, 5);             // 必须传长度
    return 0;
}</pre>`,
      pitfall: '在函数内部用 <code>sizeof(a)/sizeof(a[0])</code> 求数组长度是错误的——形参只是指针，sizeof 得到的是指针大小。'
    },
    {
      title: '排序：冒泡与选择',
      level: '重点',
      body: `<p><b>冒泡排序</b>：相邻元素两两比较，逆序则交换，每一趟把当前最大元素「浮」到末尾；n 个元素需要 n-1 趟。</p>
      <p><b>选择排序</b>：每一趟从未排序部分选出最小元素，与未排序部分第一个元素交换。</p>
      <p>两者时间复杂度均为 $O(n^{2})$，选择排序的交换次数更少。</p>`,
      example: `<pre class="code-block">// 冒泡排序（升序）
for (i = 0; i &lt; n - 1; i++) {
    for (j = 0; j &lt; n - 1 - i; j++) {
        if (a[j] &gt; a[j + 1]) {
            t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
        }
    }
}</pre>`,
      pitfall: '内层循环写成 <code>j &lt; n-1</code> 而不减 <code>i</code>，会重复比较已排好的部分；写成 <code>j &lt; n</code> 则会越界。'
    },
    {
      title: '查找：顺序查找与二分查找',
      level: '重点',
      body: `<p><b>顺序查找</b>：从头到尾逐个比较，适用于无序数组，时间复杂度 $O(n)$。</p>
      <p><b>二分查找</b>：<b>要求数组有序</b>，每次与中间元素比较，把查找区间缩小一半，时间复杂度 $O(\\log n)$。</p>
      <p>二分查找的循环条件与区间更新要小心，避免死循环。</p>`,
      example: `<pre class="code-block">// 二分查找（升序数组）
low = 0; high = n - 1;
while (low &lt;= high) {
    mid = (low + high) / 2;
    if (a[mid] == key) { return mid; }
    else if (a[mid] &lt; key) low = mid + 1;
    else high = mid - 1;
}
return -1;   // 未找到</pre>`,
      pitfall: '二分查找必须先排序；<code>mid = (low + high) / 2</code> 在数据量极大时可能溢出，工程上常写 <code>low + (high - low) / 2</code>。'
    },
    {
      title: '字符数组与字符串',
      level: '重点',
      body: `<p>字符串是以 <code>\\0</code> 结尾的字符数组，<code>"ABC"</code> 实际占 4 字节。</p>
      <p>常用字符串处理函数（<code>&lt;string.h&gt;</code>）：<code>strlen</code> 求长度（不含 <code>\\0</code>）、<code>strcpy</code> 复制、<code>strcat</code> 连接、<code>strcmp</code> 比较（返回负数/0/正数）。</p>
      <p>用 <code>%s</code> 读入字符串时以空格分隔，且<b>不检查长度</b>，容易溢出；推荐用 <code>fgets</code>。</p>`,
      example: `<pre class="code-block">#include &lt;string.h&gt;

char s1[20] = "Hello";
char s2[20];

strlen(s1);            // 5（不含 \\0）
strcpy(s2, s1);        // s2 = "Hello"
strcat(s1, " World");  // s1 = "Hello World"
strcmp("abc", "abd");  // < 0</pre>`,
      pitfall: '用 <code>==</code> 比较两个字符串比较的是地址而不是内容，必须用 <code>strcmp</code>；<code>strcpy</code> 目标数组必须足够大。'
    }
  ],

  formulas: [
    {
      name: '一维数组的定义与初始化',
      code: `int a[10];                 // 10 个 int，未初始化
int b[5] = {1, 2, 3};      // 其余为 0
int c[]  = {1, 2, 3, 4};   // 长度自动为 4
int d[5] = {0};            // 全部为 0

// 长度（元素个数）
int n = sizeof(c) / sizeof(c[0]);`,
      note: '下标范围 0 ~ n-1；<code>sizeof</code> 只能在数组定义处求长度。',
      tags: ['数组', '重点']
    },
    {
      name: '数组元素的引用',
      code: `int a[5] = {10, 20, 30, 40, 50};

a[0] = 100;          // 修改第一个元素
printf("%d", a[4]);  // 50
a[5] = 1;            // 越界！未定义行为`,
      note: '下标从 0 开始；越界访问不会报错但结果不可预期。',
      tags: ['数组', '易错']
    },
    {
      name: '数组作为函数参数',
      code: `void sum(int a[], int n, int *result)
{
    int i, s = 0;
    for (i = 0; i < n; i++) s += a[i];
    *result = s;
}

// 调用
int x[5] = {1, 2, 3, 4, 5}, r;
sum(x, 5, &r);`,
      note: '形参 <code>int a[]</code> 等价于 <code>int *a</code>；必须另外传长度。',
      tags: ['数组', '函数', '重点']
    },
    {
      name: '冒泡排序',
      code: `for (i = 0; i < n - 1; i++) {
    for (j = 0; j < n - 1 - i; j++) {
        if (a[j] > a[j + 1]) {
            t = a[j];
            a[j] = a[j + 1];
            a[j + 1] = t;
        }
    }
}`,
      note: '相邻比较交换；内层边界随外层递减，避免重复比较。',
      tags: ['排序', '重点']
    },
    {
      name: '选择排序',
      code: `for (i = 0; i < n - 1; i++) {
    k = i;                       // 假设当前位置最小
    for (j = i + 1; j < n; j++) {
        if (a[j] < a[k]) k = j;  // 记录最小元素下标
    }
    if (k != i) {
        t = a[i]; a[i] = a[k]; a[k] = t;
    }
}`,
      note: '每趟选出未排序部分的最小元素，交换次数少。',
      tags: ['排序']
    },
    {
      name: '二分查找',
      code: `int low = 0, high = n - 1, mid;
while (low <= high) {
    mid = low + (high - low) / 2;
    if (a[mid] == key) return mid;
    if (a[mid] < key)  low = mid + 1;
    else               high = mid - 1;
}
return -1;`,
      note: '要求数组有序；时间复杂度 O(log n)。',
      tags: ['查找', '重点']
    },
    {
      name: '二维数组',
      code: `int a[3][4];                       // 3 行 4 列
int b[2][3] = {{1,2,3}, {4,5,6}};
int c[][3] = {1,2,3,4,5,6};         // 可省略第一维

// 按行访问
for (i = 0; i < 3; i++) {
    for (j = 0; j < 4; j++) {
        printf("%d ", a[i][j]);
    }
}`,
      note: '二维数组在内存中<b>按行连续存储</b>；作为函数参数时必须写明列数。',
      tags: ['二维数组', '重点']
    },
    {
      name: '字符数组与字符串',
      code: `char s1[10] = "Hello";   // 实际存 H e l l o \\0
char s2[]   = {'H','i','\\0'};

// 字符串输入输出
scanf("%s", s1);         // 以空格分隔，不检查长度
fgets(s1, sizeof(s1), stdin);  // 更安全，读一整行`,
      note: '字符串必须以 <code>\\0</code> 结尾；<code>%s</code> 遇空格停止。',
      tags: ['字符串', '重点']
    },
    {
      name: '字符串处理函数',
      code: `#include <string.h>

strlen(s);            // 长度（不含 \\0）
strcpy(dst, src);     // 复制
strcat(dst, src);     // 连接
strcmp(s1, s2);       // 比较：<0、0、>0
strncpy(dst, src, n); // 复制前 n 个字符`,
      note: '目标数组必须足够大，否则会缓冲区溢出。',
      tags: ['字符串', '库函数']
    }
  ],

  exercises: [
    {
      id: '6-1', type: 'choice', tag: '数组下标',
      stem: '数组 <code>int a[5];</code> 的合法下标范围是',
      options: ['1 ~ 5', '0 ~ 4', '0 ~ 5', '1 ~ 4'],
      answer: 1,
      solution: `<p class="step">C 数组下标从 0 开始，长度为 5 的数组合法下标是 <code>0 ~ 4</code>。</p>
      <p class="step">访问 <code>a[5]</code> 属于越界，是未定义行为。</p>`
    },
    {
      id: '6-2', type: 'fill', tag: '数组长度', hint: '填数值',
      stem: '数组 <code>int b[] = {1, 2, 3, 4};</code> 的元素个数是 ________',
      answer: ['4'],
      solution: `<p class="step">省略长度时，数组长度由初始化列表中元素的个数决定。</p>
      <p class="step">故 <code>b</code> 有 4 个元素。</p>`
    },
    {
      id: '6-3', type: 'choice', tag: '数组参数',
      stem: '把数组作为参数传给函数时，实际传递的是',
      options: ['整个数组的副本', '数组首元素的地址', '数组的长度', '数组最后一个元素的地址'],
      answer: 1,
      solution: `<p class="step">数组名作为参数时传递的是<b>首元素地址</b>（数组名在表达式中会退化为指针）。</p>
      <p class="step">因此函数内修改数组元素会影响调用者，但数组长度信息丢失，必须另外传递。</p>`
    },
    {
      id: '6-4', type: 'choice', tag: '字符串比较',
      stem: '比较两个字符串 <code>s1</code>、<code>s2</code> 的内容是否相同，应使用',
      options: ['s1 == s2', 'strcmp(s1, s2) == 0', 'strlen(s1) == strlen(s2)', 's1 = s2'],
      answer: 1,
      solution: `<p class="step"><code>s1 == s2</code> 比较的是两个地址，不是内容。</p>
      <p class="step">应使用 <code>strcmp(s1, s2) == 0</code> 判断内容是否相同。</p>`
    },
    {
      id: '6-5', type: 'fill', tag: '字符串长度', hint: '填数值',
      stem: '字符串 <code>char s[] = "Hello";</code> 的 <code>strlen(s)</code> 值为 ________',
      answer: ['5'],
      solution: `<p class="step"><code>strlen</code> 返回字符串中 <code>\\0</code> 之前的字符个数。</p>
      <p class="step"><code>"Hello"</code> 有 5 个字符，故返回 <code>5</code>；但数组实际占 6 字节（含 <code>\\0</code>）。</p>`
    },
    {
      id: '6-6', type: 'choice', tag: '二分查找',
      stem: '使用二分查找的前提条件是',
      options: ['数组元素个数为偶数', '数组必须有序', '数组元素互不相同', '数组长度小于 100'],
      answer: 1,
      solution: `<p class="step">二分查找依赖「有序」这一性质，通过与中间元素比较把区间缩小一半。</p>
      <p class="step">无序数组只能使用顺序查找。</p>`
    },
    {
      id: '6-7', type: 'judge', tag: '越界',
      stem: '数组越界访问时，编译器会报错并阻止程序运行。',
      answer: false,
      solution: `<p class="step">不正确。C 编译器<b>不检查数组越界</b>，越界访问属于未定义行为。</p>
      <p class="step">它可能破坏相邻内存、导致数据错乱或程序崩溃，因此必须由程序员自己保证下标合法。</p>`
    },
    {
      id: '6-8', type: 'choice', tag: '二维数组',
      stem: '二维数组 <code>int a[3][4];</code> 在内存中的存储方式是',
      options: ['按列连续存储', '按行连续存储', '按对角线存储', '随机存储'],
      answer: 1,
      solution: `<p class="step">C 的多维数组是「数组的数组」，在内存中<b>按行连续存储</b>。</p>
      <p class="step">即先存完第 0 行的 4 个元素，再存第 1 行，以此类推。</p>`
    }
  ]
});
