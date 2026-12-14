/* 第 8 章 结构体和共用体 */
(window.CL = window.CL || { chapters: [] }).chapters.push({
  num: 8,
  title: '结构体和共用体',
  brief: '结构体的声明与引用、typedef、结构体数组、向函数传递结构体、链表与共用体',
  intro: '现实中的数据往往由多个不同类型的属性组成（例如一个学生的学号、姓名、成绩），用多个独立变量或数组都难以表达。本章引入<b>结构体</b>：把不同类型的数据组合成一个整体，并配合 typedef、结构体数组、指向结构体的指针与链表，形成 C 语言处理复杂数据的基础能力；最后介绍共用体这一「共享同一段内存」的特殊类型。',
  hours: 6,
  advice: '掌握两个访问运算符：「.」用于结构体变量，「->」用于指向结构体的指针。链表是本章重点，务必理解「先连后断」的插入原则，以及 free 释放节点。',

  sections: [
    { no: '8.1', title: '结构体的应用场合', brief: '为什么需要结构体：描述具有多个属性的对象。' },
    { no: '8.2', title: '结构体类型与结构体变量', brief: '类型声明、typedef、变量定义、指针与引用初始化。' },
    { no: '8.3', title: '结构体数组', brief: '结构体数组的定义、程序实例与指针。' },
    { no: '8.4', title: '向函数传递结构体', brief: '传值与传地址两种方式及其区别。' },
    { no: '8.5', title: '动态数据结构', brief: '链表的定义、特点、建立、删除与插入。' },
    { no: '8.6', title: '共用体', brief: 'union 的定义、内存共享与使用场景。' }
  ],

  structure: {
    title: '结构体和共用体',
    branches: [
      { title: '结构体类型', leaves: ['struct 声明', 'typedef 起别名', '变量定义与初始化', 'sizeof 求大小', '嵌套结构体'] },
      { title: '成员访问', leaves: ['变量.成员', '指针->成员', '(*p).成员 等价写法', '结构体整体赋值'] },
      { title: '结构体与函数', leaves: ['结构体数组', '传结构体（值拷贝）', '传结构体指针（推荐）', '作为返回值'] },
      { title: '链表', leaves: ['节点定义（数据 + next 指针）', '头插 / 尾插建立', '遍历', '插入（先连后断）', '删除（保存后继）'] },
      { title: '共用体', leaves: ['union 定义', '成员共享同一段内存', 'sizeof 等于最大成员', '典型应用：变体数据'] }
    ],
    note: '主线：结构体把相关数据打包 → 用指针高效访问与传递 → 链表把结构体节点用指针串成动态结构。'
  },

  keypoints: [
    {
      title: '结构体的声明、typedef 与变量定义',
      level: '重点',
      body: `<p>结构体类型声明：<code>struct Student { char name[20]; int age; float score; };</code>，注意<b>结尾必须有分号</b>。</p>
      <p>用 <code>typedef</code> 可以给类型起别名，书写更简洁：<code>typedef struct { ... } Student;</code>。</p>
      <p>定义变量：<code>struct Student s1;</code> 或 <code>Student s1;</code>（typedef 后）；可在声明时同时定义变量。</p>`,
      example: `<pre class="code-block">typedef struct {
    char name[20];
    int  age;
    float score;
} Student;          // 类型别名

Student s1 = {"Alice", 20, 95.5};   // 定义并初始化
Student s2;
s2 = s1;                            // 结构体整体赋值（成员逐个拷贝）</pre>`,
      pitfall: '结构体声明结尾漏掉分号会编译报错；结构体不能直接用 <code>==</code> 比较，需要逐个成员比较。'
    },
    {
      title: '成员访问：. 与 ->',
      level: '重点',
      body: `<p><b>结构体变量</b>用点运算符：<code>s1.age</code>；<b>指向结构体的指针</b>用箭头运算符：<code>p-&gt;age</code>。</p>
      <p><code>p-&gt;age</code> 等价于 <code>(*p).age</code>，后者必须加括号，因为 <code>.</code> 的优先级高于 <code>*</code>。</p>`,
      example: `<pre class="code-block">Student s1 = {"Alice", 20, 95.5};
Student *p = &amp;s1;

printf("%s\\n", s1.name);   // 用点运算符
printf("%d\\n", p-&gt;age);    // 用箭头运算符
printf("%d\\n", (*p).age);  // 等价写法</pre>`,
      pitfall: '把 <code>p.age</code>（指针用点）或 <code>s-&gt;age</code>（变量用箭头）写反，是最常见错误；<code>*p.age</code> 会先算 <code>p.age</code>，必然编译失败。'
    },
    {
      title: '向函数传递结构体：传值还是传地址',
      level: '重点',
      body: `<p><b>传值</b>：把整个结构体拷贝一份给形参，函数内修改不影响实参，结构体较大时<b>效率低</b>。</p>
      <p><b>传地址</b>：传入结构体指针，函数内用 <code>-&gt;</code> 访问成员，效率高且可以修改实参，<b>是推荐做法</b>。</p>`,
      example: `<pre class="code-block">// 传地址（推荐）
void printStudent(const Student *p)
{
    printf("%s %d %.1f\\n", p-&gt;name, p-&gt;age, p-&gt;score);
}

printStudent(&amp;s1);</pre>`,
      pitfall: '大结构体按值传递会复制整个结构体，性能差；用 <code>const</code> 修饰指针参数还能防止函数误改数据。'
    },
    {
      title: '链表：建立、插入与删除',
      level: '难点',
      body: `<p>链表由<b>节点</b>组成，每个节点包含数据域和指向下一节点的指针 <code>next</code>，最后一个节点的 next 为 <code>NULL</code>。</p>
      <p><b>建立</b>：逐个申请节点并链接（头插或尾插）；<b>遍历</b>：从 head 开始沿 next 前进；<b>插入</b>：<b>先让新节点指向后继，再让前驱指向新节点</b>；<b>删除</b>：先保存后继节点，再让前驱跳过被删节点，最后 free。</p>`,
      example: `<pre class="code-block">typedef struct Node {
    int data;
    struct Node *next;
} Node;

// 在 p 之后插入新节点 q
q-&gt;next = p-&gt;next;   // 先连后继
p-&gt;next = q;          // 再连前驱

// 删除 p 的后继节点
Node *t = p-&gt;next;    // 保存待删节点
p-&gt;next = t-&gt;next;    // 前驱跳过它
free(t);              // 释放内存</pre>`,
      pitfall: '插入时若先执行 <code>p-&gt;next = q</code>，会丢失原来的后继节点造成内存泄漏；删除后忘记 free 也会泄漏。'
    },
    {
      title: '共用体：共享同一段内存',
      level: '重点',
      body: `<p><b>共用体</b>（union）与结构体语法类似，但<b>所有成员共享同一段内存</b>，同一时刻只能有效使用一个成员。</p>
      <p><code>sizeof(union)</code> 等于<b>最大成员</b>的大小（还要考虑对齐）；给一个成员赋值会影响其他成员的解读。</p>`,
      example: `<pre class="code-block">union Data {
    int   i;
    float f;
    char  c[4];
};

union Data d;
d.i = 65;                 // 写入 int
printf("%c\\n", d.c[0]);   // 以字符方式解读同一段内存</pre>`,
      pitfall: '共用体成员同时使用时数据会互相覆盖；只适合「多种类型二选一」的场景，不能替代结构体。'
    }
  ],

  formulas: [
    {
      name: '结构体类型的声明',
      code: `struct Student {
    char  name[20];
    int   age;
    float score;
};                 // 注意结尾的分号

// 声明的同时定义变量
struct Student s1, s2;`,
      note: '结构体声明以分号结尾；成员可以是基本类型、数组或指针。',
      tags: ['结构体', '重点']
    },
    {
      name: 'typedef 定义结构体别名',
      code: `typedef struct {
    char  name[20];
    int   age;
    float score;
} Student;

Student s = {"Alice", 20, 95.5};`,
      note: 'typedef 让类型名更简洁，是实际项目中的常用写法。',
      tags: ['结构体', 'typedef']
    },
    {
      name: '成员访问：. 与 ->',
      code: `Student s = {"Alice", 20, 95.5};
Student *p = &s;

s.age = 21;        // 变量用点
p->age = 22;       // 指针用箭头
(*p).age = 23;     // 等价写法（括号不能省）`,
      note: '指针用 <code>-&gt;</code>，变量用 <code>.</code>；<code>p-&gt;x</code> 等价于 <code>(*p).x</code>。',
      tags: ['结构体', '重点']
    },
    {
      name: '结构体数组',
      code: `Student stu[3] = {
    {"Alice", 20, 95.5},
    {"Bob",   21, 88.0},
    {"Carol", 19, 91.5}
};

for (i = 0; i < 3; i++) {
    printf("%s %.1f\\n", stu[i].name, stu[i].score);
}`,
      note: '结构体数组常用于保存一批记录（成绩表、通讯录）。',
      tags: ['结构体', '数组']
    },
    {
      name: '向函数传递结构体',
      code: `// 传值：拷贝整个结构体，效率低
void print1(Student s) { printf("%s\\n", s.name); }

// 传地址：推荐
void print2(const Student *p) { printf("%s\\n", p->name); }

print1(s1);
print2(&s1);`,
      note: '结构体较大时用指针传递；加 <code>const</code> 防止函数误改。',
      tags: ['结构体', '函数', '重点']
    },
    {
      name: '链表节点定义',
      code: `typedef struct Node {
    int data;              // 数据域
    struct Node *next;     // 指向下一节点的指针
} Node;

Node *head = NULL;         // 空链表`,
      note: '节点中的 <code>next</code> 必须是「指向自身结构体类型的指针」。',
      tags: ['链表', '重点']
    },
    {
      name: '链表的建立与遍历',
      code: `// 尾插建立链表
Node *head = NULL, *tail = NULL;
for (i = 0; i < n; i++) {
    Node *q = (Node *)malloc(sizeof(Node));
    q->data = i;
    q->next = NULL;
    if (head == NULL) head = tail = q;
    else { tail->next = q; tail = q; }
}

// 遍历
for (Node *p = head; p != NULL; p = p->next) {
    printf("%d ", p->data);
}`,
      note: '遍历条件是 <code>p != NULL</code>；注意不要丢失 head 指针。',
      tags: ['链表', '重点']
    },
    {
      name: '链表的插入与删除',
      code: `// 在 p 之后插入 q
q->next = p->next;      // 1. 先连后继
p->next = q;            // 2. 再连前驱

// 删除 p 的后继
Node *t = p->next;
p->next = t->next;      // 前驱跳过 t
free(t);                // 释放内存`,
      note: '插入「先连后断」，删除「先存后继再释放」，顺序错误会丢节点。',
      tags: ['链表', '难点']
    },
    {
      name: '共用体 union',
      code: `union Data {
    int   i;
    float f;
    char  c[4];
};

union Data d;
d.i = 65;
printf("%c\\n", d.c[0]);   // 同一段内存的另一种解读`,
      note: '所有成员共享同一段内存；<code>sizeof</code> 为最大成员大小。',
      tags: ['共用体', '重点']
    },
    {
      name: '枚举类型',
      code: `enum Week { MON, TUE, WED, THU, FRI };
// 默认 MON=0, TUE=1, ...

enum Color { RED = 1, GREEN, BLUE };
// RED=1, GREEN=2, BLUE=3`,
      note: '枚举常量是整数常量，用于提高代码可读性。',
      tags: ['枚举']
    }
  ],

  exercises: [
    {
      id: '8-1', type: 'choice', tag: '成员访问',
      stem: '已知 <code>Student *p</code> 指向结构体变量，访问其成员 <code>age</code> 的正确写法是',
      options: ['p.age', 'p->age', 'p*age', 'p[age]'],
      answer: 1,
      solution: `<p class="step">指针访问结构体成员用<b>箭头运算符</b> <code>-&gt;</code>：<code>p-&gt;age</code>。</p>
      <p class="step">它等价于 <code>(*p).age</code>；<code>p.age</code> 是把 p 当结构体变量，语法错误。</p>`
    },
    {
      id: '8-2', type: 'judge', tag: '结构体声明',
      stem: '结构体类型声明的结尾必须写分号。',
      answer: true,
      solution: `<p class="step">正确。<code>struct Student { ... };</code> 结尾的分号是语法的一部分。</p>
      <p class="step">漏写分号会导致编译错误，这是初学者常见错误。</p>`
    },
    {
      id: '8-3', type: 'choice', tag: '链表插入',
      stem: '在链表节点 p 之后插入新节点 q，正确的操作顺序是',
      options: ['先 p->next = q，再 q->next = p->next', '先 q->next = p->next，再 p->next = q', '先 free(p)，再插入', '顺序任意'],
      answer: 1,
      solution: `<p class="step">必须<b>先让 q 指向原来的后继</b>（<code>q-&gt;next = p-&gt;next</code>），<b>再让 p 指向 q</b>。</p>
      <p class="step">若顺序颠倒，<code>p-&gt;next = q</code> 会覆盖原后继指针，导致后面的节点丢失（内存泄漏）。</p>`
    },
    {
      id: '8-4', type: 'choice', tag: '共用体',
      stem: '关于共用体（union），下列说法正确的是',
      options: ['每个成员有独立的内存空间', '所有成员共享同一段内存，同一时刻只能有效使用一个成员', 'sizeof 等于所有成员大小之和', '与结构体完全相同'],
      answer: 1,
      solution: `<p class="step">共用体的所有成员<b>共享同一段内存</b>，<code>sizeof</code> 等于最大成员的大小（考虑对齐）。</p>
      <p class="step">给一个成员赋值后，其他成员的解读会随之改变。</p>`
    },
    {
      id: '8-5', type: 'choice', tag: '传参方式',
      stem: '结构体较大时，向函数传递结构体的推荐方式是',
      options: ['按值传递', '传递结构体指针', '传递结构体成员', '复制到全局变量'],
      answer: 1,
      solution: `<p class="step">按值传递会拷贝整个结构体，效率低。</p>
      <p class="step">推荐<b>传递结构体指针</b>，函数内用 <code>-&gt;</code> 访问成员；只读时加 <code>const</code> 修饰。</p>`
    },
    {
      id: '8-6', type: 'fill', tag: 'sizeof', hint: '填数值',
      stem: '若 <code>union Data { int i; char c[4]; };</code>，在 int 为 4 字节的平台上 <code>sizeof(union Data)</code> 的值为 ________',
      answer: ['4'],
      solution: `<p class="step">共用体的大小等于<b>最大成员</b>的大小。</p>
      <p class="step"><code>int i</code> 与 <code>char c[4]</code> 都是 4 字节，故 <code>sizeof</code> 为 4。</p>`
    },
    {
      id: '8-7', type: 'choice', tag: '结构体比较',
      stem: '判断两个结构体变量的内容是否完全相同，正确的做法是',
      options: ['直接用 == 比较', '逐个成员比较', '比较它们的地址', '用 strcmp 比较'],
      answer: 1,
      solution: `<p class="step">结构体<b>不能直接用 <code>==</code> 比较</b>，需要逐个成员比较。</p>
      <p class="step">字符串成员还要用 <code>strcmp</code> 比较。</p>`
    },
    {
      id: '8-8', type: 'judge', tag: '链表删除',
      stem: '删除链表节点后可以不必调用 free，因为节点会自动消失。',
      answer: false,
      solution: `<p class="step">不正确。链表中被删除的节点若不 <code>free</code>，其内存会一直占用，造成<b>内存泄漏</b>。</p>
      <p class="step">正确做法：先保存后继节点，再让前驱跳过被删节点，最后 free。</p>`
    }
  ]
});
