/* 第 10 章 图形与游戏程序设计 */
(window.CL = window.CL || { chapters: [] }).chapters.push({
  num: 10,
  title: '图形与游戏程序设计',
  brief: '动画设计原理、时钟模拟、简单计算器与迷宫游戏的综合实践',
  intro: '本章是前面各章知识的综合应用：通过「动画设计的基本原理」「时钟模拟」「简单计算器」「迷宫游戏」四个实例，把循环、数组、函数、指针、结构体、文件等内容串起来。重点不是图形库本身，而是<b>把问题拆成数据与算法</b>的过程——如何表示画面、如何控制时间、如何解析表达式、如何搜索路径。',
  hours: 2,
  advice: '把这四个实例当作「小型项目」来练：先想清楚数据结构（画面用二维数组、表达式用栈、迷宫用字符数组），再写算法，最后才是界面与延时。',

  sections: [
    { no: '10.1', title: '动画设计的基本原理', brief: '逐帧刷新、延时与视觉暂留。' },
    { no: '10.2', title: '时钟模拟', brief: '时间计算、角度换算与指针绘制。' },
    { no: '10.3', title: '简单的计算器', brief: '表达式解析、运算符优先级与求值。' },
    { no: '10.4', title: '迷宫游戏', brief: '迷宫表示、路径搜索与回溯算法。' }
  ],

  structure: {
    title: '图形与游戏程序设计',
    branches: [
      { title: '动画原理', leaves: ['逐帧刷新', '清屏与重绘', '延时控制帧率', '画面缓冲', '视觉暂留'] },
      { title: '时钟模拟', leaves: ['时间获取（time/localtime）', '角度换算', '表盘绘制', '周期刷新'] },
      { title: '计算器', leaves: ['输入表达式', '运算符优先级', '栈实现求值', '错误处理（除零、括号）'] },
      { title: '迷宫游戏', leaves: ['字符数组表示迷宫', '深度优先搜索', '回溯', '方向数组', '标记已访问'] }
    ],
    note: '主线：每个实例都遵循「数据结构 → 算法 → 界面刷新」的思路，综合运用前面学过的语法。'
  },

  keypoints: [
    {
      title: '动画的基本原理：逐帧刷新 + 延时',
      level: '重点',
      body: `<p>动画的本质是<b>连续显示多帧略有差异的画面</b>。实现步骤：① 清屏；② 计算并绘制当前帧；③ 延时一小段时间；④ 循环。</p>
      <p>帧率越高动画越流畅，但计算量越大；延时时间决定帧率。</p>
      <p>双缓冲（先在内存缓冲区绘制，再一次性复制到屏幕）可以减少闪烁。</p>`,
      example: `<pre class="code-block">while (running) {
    system("cls");          // 清屏（Windows）
    drawFrame(t);           // 绘制当前帧
    Sleep(50);              // 延时 50 ms，约 20 帧/秒
    t += dt;                // 更新时间
}</pre>`,
      pitfall: '清屏与延时位置不当会造成闪烁或画面不更新；延时过长动画卡顿，过短计算负担重。'
    },
    {
      title: '时钟模拟：时间与角度的换算',
      level: '重点',
      body: `<p>时钟模拟的关键是把时间换算成指针角度：秒针每 60 秒转一圈，$360^{\\circ}/60=6^{\\circ}$/秒；分针同理；时针每 12 小时转一圈，$360^{\\circ}/12=30^{\\circ}$/小时。</p>
      <p>用 <code>time()</code> 获取当前时间，<code>localtime()</code> 转换为本地时间结构体，再取出时、分、秒。</p>`,
      example: `<pre class="code-block">time_t now = time(NULL);
struct tm *p = localtime(&amp;now);

int sec  = p-&gt;tm_sec;
int min  = p-&gt;tm_min;
int hour = p-&gt;tm_hour % 12;

double secAngle = sec * 6.0;         // 每秒 6 度
double minAngle = min * 6.0 + sec * 0.1;
double hourAngle = hour * 30.0 + min * 0.5;</pre>`,
      pitfall: '忘记加上分针、秒针对时针/分针的细微修正（时针 30°/小时 + 0.5°/分），指针会「跳秒」不连贯。'
    },
    {
      title: '简单计算器：表达式解析与求值',
      level: '难点',
      body: `<p>计算器的核心是<b>按运算符优先级求值</b>。常用方法：把中缀表达式转换为后缀表达式（逆波兰式），再用栈求值；或者用两个栈（运算符栈与操作数栈）直接扫描。</p>
      <p>必须处理的细节：括号优先级、除零错误、浮点与整数的区别、非法输入。</p>`,
      example: `<pre class="code-block">// 两个栈求值的基本流程
for each token:
    if (数字)  push 到操作数栈
    else if (运算符):
        while (栈顶运算符优先级 >= 当前运算符) 弹出并计算
        push 当前运算符
    else if ('(')  push
    else if (')')  弹出计算直到遇到 '('</pre>`,
      pitfall: '忽略运算符优先级会算出错误结果（<code>2+3*4</code> 应得 14 而不是 20）；除零必须提前检查。'
    },
    {
      title: '迷宫游戏：深度优先搜索与回溯',
      level: '难点',
      body: `<p>迷宫常用<b>二维字符数组</b>表示：<code>'#'</code> 表示墙、<code>' '</code> 表示通路、<code>'S'</code> 起点、<code>'E'</code> 终点。</p>
      <p>寻路用<b>深度优先搜索（DFS）+ 回溯</b>：从当前位置尝试四个方向，能走通就前进并标记已访问；走不通就回退，撤销标记。</p>
      <p>方向数组可以大幅简化代码：<code>int dx[4] = {0, 1, 0, -1}, dy[4] = {1, 0, -1, 0};</code></p>`,
      example: `<pre class="code-block">int dx[4] = {0, 1, 0, -1};
int dy[4] = {1, 0, -1, 0};

int dfs(int x, int y)
{
    if (maze[x][y] == 'E') return 1;      // 到达终点
    maze[x][y] = '*';                     // 标记已访问
    for (int i = 0; i &lt; 4; i++) {
        int nx = x + dx[i], ny = y + dy[i];
        if (可通行(nx, ny) &amp;&amp; dfs(nx, ny)) return 1;
    }
    maze[x][y] = ' ';                     // 回溯：撤销标记
    return 0;
}</pre>`,
      pitfall: '不标记已访问会陷入无限循环；回溯时忘记撤销标记会堵死其他路径，导致漏解。'
    }
  ],

  formulas: [
    {
      name: '动画循环模板',
      code: `while (running) {
    clearScreen();        // 1. 清屏
    updateState();        // 2. 更新状态
    drawFrame();          // 3. 绘制当前帧
    delay(50);            // 4. 延时
}`,
      note: '逐帧刷新 + 延时是动画的基本原理；帧率 = 1000 / 延时毫秒数。',
      tags: ['动画', '重点']
    },
    {
      name: '获取当前时间',
      code: `#include <time.h>

time_t now = time(NULL);
struct tm *p = localtime(&now);

int year = p->tm_year + 1900;
int mon  = p->tm_mon + 1;
int day  = p->tm_mday;
int hour = p->tm_hour;
int min  = p->tm_min;
int sec  = p->tm_sec;`,
      note: '<code>tm_year</code> 从 1900 年算起，<code>tm_mon</code> 从 0 开始，使用时要修正。',
      tags: ['时钟', '时间']
    },
    {
      name: '时钟指针角度',
      code: `double secAngle  = sec * 6.0;              // 6 度/秒
double minAngle  = min * 6.0 + sec * 0.1;  // 加上秒的修正
double hourAngle = (hour % 12) * 30.0 + min * 0.5;  // 30 度/小时`,
      note: '秒针 6°/秒，分针 6°/分，时针 30°/小时。',
      tags: ['时钟', '计算']
    },
    {
      name: '表达式求值（双栈法）',
      code: `int priority(char op) {
    if (op == '+' || op == '-') return 1;
    if (op == '*' || op == '/') return 2;
    return 0;
}

// 扫描表达式：数字入操作数栈，运算符按优先级入栈或弹栈计算`,
      note: '关键是比较当前运算符与栈顶运算符的优先级。',
      tags: ['计算器', '栈', '难点']
    },
    {
      name: '迷宫表示与方向数组',
      code: `char maze[N][M] = {
    "#######",
    "#S   #E",
    "# # # #",
    "#     #",
    "#######"
};

int dx[4] = {0, 1, 0, -1};   // 右、下、左、上
int dy[4] = {1, 0, -1, 0};`,
      note: '用字符数组表示迷宫；方向数组让四方向遍历更简洁。',
      tags: ['迷宫', '数组']
    },
    {
      name: '深度优先搜索与回溯',
      code: `int dfs(int x, int y)
{
    if (到达终点) return 1;
    maze[x][y] = '*';              // 标记已访问
    for (i = 0; i < 4; i++) {
        nx = x + dx[i]; ny = y + dy[i];
        if (可通行(nx, ny) && dfs(nx, ny)) return 1;
    }
    maze[x][y] = ' ';              // 回溯撤销标记
    return 0;
}`,
      note: '必须标记已访问以避免死循环；回溯时撤销标记以保留其他路径。',
      tags: ['迷宫', 'DFS', '重点']
    },
    {
      name: '延时的常见写法',
      code: `// Windows
#include <windows.h>
Sleep(50);            // 延时 50 毫秒

// Linux / macOS
#include <unistd.h>
usleep(50000);        // 延时 50000 微秒 = 50 毫秒`,
      note: '不同平台的延时函数不同，跨平台程序常用自定义封装。',
      tags: ['动画', '跨平台']
    },
    {
      name: '项目常用的输入校验',
      code: `if (scanf("%d", &n) != 1 || n <= 0) {
    printf("输入错误，请重新输入\\n");
    // 清除输入缓冲区残留字符
    while (getchar() != '\\n') ;
    continue;
}`,
      note: '健壮的程序必须校验输入，避免非法数据导致异常行为。',
      tags: ['健壮性', '工程']
    }
  ],

  exercises: [
    {
      id: '10-1', type: 'choice', tag: '动画原理',
      stem: '动画的基本原理是',
      options: ['一次性画出最终画面', '逐帧刷新略有差异的画面并保持一定帧率', '不断修改屏幕分辨率', '把图片直接复制到屏幕'],
      answer: 1,
      solution: `<p class="step">动画通过<b>连续显示多帧略有差异的画面</b>，利用视觉暂留产生运动感。</p>
      <p class="step">实现上是「清屏 → 绘制 → 延时 → 循环」，帧率由延时时间决定。</p>`
    },
    {
      id: '10-2', type: 'fill', tag: '时钟角度', hint: '填数值',
      stem: '时钟上秒针每秒转过的角度是 ________ 度',
      answer: ['6'],
      solution: `<p class="step">秒针 60 秒转一圈（360°）：</p>
      <p class="step">$$360^{\\circ} / 60 = 6^{\\circ}.$$</p>
      <p class="step">分针同样是 6°/分，时针为 30°/小时。</p>`
    },
    {
      id: '10-3', type: 'choice', tag: '表达式求值',
      stem: '表达式 <code>2 + 3 * 4</code> 的正确求值结果是',
      options: ['20', '14', '24', '9'],
      answer: 1,
      solution: `<p class="step">乘法优先级高于加法：</p>
      <p class="step">$$2 + 3 \\times 4 = 2 + 12 = 14.$$</p>
      <p class="step">计算器程序必须按运算符优先级处理，否则会算出 20 的错误结果。</p>`
    },
    {
      id: '10-4', type: 'choice', tag: '迷宫搜索',
      stem: '用深度优先搜索解决迷宫问题时，必须标记已访问的格子，主要是为了',
      options: ['提高显示效果', '避免重复搜索和无限循环', '减少内存占用', '让程序更快结束'],
      answer: 1,
      solution: `<p class="step">不标记已访问时，搜索可能在两个格子之间来回反复，导致<b>无限递归</b>。</p>
      <p class="step">标记后每个格子最多访问一次；回溯时撤销标记以保留其他可能路径。</p>`
    },
    {
      id: '10-5', type: 'judge', tag: '回溯',
      stem: '深度优先搜索回溯时，必须撤销之前对当前格子的访问标记。',
      answer: true,
      solution: `<p class="step">正确。若不撤销标记，其他路径在经过该格子时会被误判为「已访问」，导致<b>漏解</b>。</p>
      <p class="step">正确做法是：进入时标记，返回前撤销。</p>`
    },
    {
      id: '10-6', type: 'choice', tag: '方向数组',
      stem: '在网格中遍历上下左右四个方向时，常用的方向数组写法是',
      options: ['int dx[4] = {0,1,0,-1}, dy[4] = {1,0,-1,0};', 'int d[4] = {1,2,3,4};', 'int dx[4] = {1,1,1,1};', 'int dy[4] = {0};'],
      answer: 0,
      solution: `<p class="step">方向数组把「右、下、左、上」四个偏移量存起来，循环一次即可遍历四方向。</p>
      <p class="step"><code>dx = {0,1,0,-1}</code>、<code>dy = {1,0,-1,0}</code> 是最常用的写法。</p>`
    },
    {
      id: '10-7', type: 'choice', tag: '时间处理',
      stem: 'C 语言中获取当前时间并转换为本地时间结构体的函数分别是',
      options: ['time() 与 localtime()', 'clock() 与 gmtime()', 'fopen() 与 fclose()', 'malloc() 与 free()'],
      answer: 0,
      solution: `<p class="step"><code>time(NULL)</code> 获取当前时间（time_t），<code>localtime()</code> 把它转换为本地时间的 <code>struct tm</code>。</p>
      <p class="step">注意 <code>tm_year</code> 需加 1900、<code>tm_mon</code> 需加 1。</p>`
    },
    {
      id: '10-8', type: 'judge', tag: '健壮性',
      stem: '计算器程序遇到除数为 0 的情况可以不处理，直接输出结果。',
      answer: false,
      solution: `<p class="step">不正确。除零会导致未定义行为（通常程序崩溃），必须<b>提前检查并给出提示</b>。</p>
      <p class="step">健壮的程序要对非法输入、除零、括号不匹配等情况做出处理。</p>`
    }
  ]
});
