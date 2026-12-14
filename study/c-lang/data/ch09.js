/* 第 9 章 文件操作 */
(window.CL = window.CL || { chapters: [] }).chapters.push({
  num: 9,
  title: '文件操作',
  brief: '流与文件、fopen/fclose、文本与二进制读写、错误处理与标准输入输出',
  intro: '程序处理的数据若只存在内存中，程序结束就消失了。要长期保存数据，必须使用文件。本章从「流」这一抽象讲起，介绍文件的分类（文本文件与二进制文件），然后系统学习文件的打开与关闭、字符 / 字符串 / 格式化 / 块四种读写方式，以及错误处理（feof、ferror）与标准输入输出的重定向。',
  hours: 2,
  advice: '记住三件事：打开文件后必须检查是否成功、用完必须 fclose、读写方式要与文件类型匹配（文本用 fprintf/fscanf，二进制用 fread/fwrite）。feof 要在读失败之后判断，不能提前判断。',

  sections: [
    { no: '9.1', title: '计算机中的流', brief: '流的概念、缓冲区与输入输出抽象。' },
    { no: '9.2', title: '文件', brief: '存储设备的使用、目录与文件格式。' },
    { no: '9.3', title: '基本文件操作', brief: '基本文件操作函数、错误处理与程序示例。' },
    { no: '9.4', title: '高级文件操作', brief: '文件的打开和关闭、读写方式、程序实例与标准输入输出。' }
  ],

  structure: {
    title: '文件操作',
    branches: [
      { title: '流与文件', leaves: ['流：数据的有序序列', '输入流 / 输出流', '缓冲区', '文本文件', '二进制文件'] },
      { title: '打开与关闭', leaves: ['FILE *fp', 'fopen(文件名, 模式)', 'r / w / a / rb / wb / ab', 'fclose(fp)', '打开失败返回 NULL'] },
      { title: '读写方式', leaves: ['字符：fgetc / fputc', '字符串：fgets / fputs', '格式化：fscanf / fprintf', '块：fread / fwrite', '定位：fseek / ftell / rewind'] },
      { title: '错误处理与标准流', leaves: ['feof 判断文件结束', 'ferror 判断读写错误', 'perror 打印错误信息', 'stdin / stdout / stderr', '重定向'] }
    ],
    note: '主线：打开文件 → 读写 → 关闭；读写方式要与文件类型和需求匹配，出错要检查返回值。'
  },

  keypoints: [
    {
      title: '流与文件：统一的输入输出抽象',
      level: '重点',
      body: `<p>C 把所有输入输出都看作<b>流</b>：数据像水一样从源流向目的地。磁盘文件、键盘、显示器都可以看作流，因此可以用同一套函数操作。</p>
      <p>程序启动时自动打开三个标准流：<code>stdin</code>（标准输入，通常是键盘）、<code>stdout</code>（标准输出，通常是屏幕）、<code>stderr</code>（标准错误）。</p>
      <p>文件按存储形式分为<b>文本文件</b>（可读字符，如 .txt、.c）与<b>二进制文件</b>（按字节存储，如图片、可执行文件）。</p>`,
      example: `<pre class="code-block">FILE *fp = fopen("data.txt", "r");   // 以只读方式打开文本文件
if (fp == NULL) {
    perror("打开文件失败");          // 打印错误原因
    return 1;
}
// ... 读写操作 ...
fclose(fp);                          // 关闭文件</pre>`,
      pitfall: '忘记检查 <code>fopen</code> 返回值是常见错误——文件不存在时继续操作会导致程序崩溃。'
    },
    {
      title: 'fopen 的打开模式',
      level: '重点',
      body: `<p>常用模式：<code>"r"</code> 只读（文件必须存在）、<code>"w"</code> 只写（<b>会清空原文件</b>，不存在则创建）、<code>"a"</code> 追加（末尾写入）、<code>"r+"</code> 读写。</p>
      <p>加上 <code>b</code> 表示二进制方式：<code>"rb"</code>、<code>"wb"</code>、<code>"ab"</code>。</p>`,
      example: `<pre class="code-block">fopen("a.txt", "w");    // 写入（清空原内容）
fopen("a.txt", "a");    // 追加（保留原内容）
fopen("a.dat", "rb");   // 二进制只读</pre>`,
      pitfall: '用 <code>"w"</code> 打开已有文件会<b>清空原内容</b>，如需保留原内容应使用 <code>"a"</code>。'
    },
    {
      title: '四种读写方式',
      level: '重点',
      body: `<p><b>字符</b>：<code>fgetc(fp)</code> 读一个字符、<code>fputc(c, fp)</code> 写一个字符。</p>
      <p><b>字符串</b>：<code>fgets(buf, n, fp)</code> 读一行（最多 n-1 个字符）、<code>fputs(str, fp)</code> 写字符串。</p>
      <p><b>格式化</b>：<code>fscanf(fp, "%d", &x)</code>、<code>fprintf(fp, "%d", x)</code>，用法与 scanf/printf 相同，只是多了文件指针。</p>
      <p><b>块</b>：<code>fread(buf, size, count, fp)</code>、<code>fwrite(buf, size, count, fp)</code>，用于二进制文件。</p>`,
      example: `<pre class="code-block">// 文本文件：格式化写入与读取
fprintf(fp, "%d %s\\n", 1001, "Alice");
fscanf(fp, "%d %s", &id, name);

// 二进制文件：按块读写结构体
fwrite(&stu, sizeof(Student), 1, fp);
fread(&stu, sizeof(Student), 1, fp);</pre>`,
      pitfall: '用 <code>fscanf</code> 读二进制文件或用 <code>fread</code> 读文本文件都会出错；文本文件中的换行在 Windows 下是 \\r\\n。'
    },
    {
      title: '错误处理：feof、ferror 与 perror',
      level: '重点',
      body: `<p><code>feof(fp)</code> 判断是否到达文件末尾；<code>ferror(fp)</code> 判断读写是否出错；<code>perror("提示")</code> 打印最近一次错误的描述。</p>
      <p>重要：<b>应在读操作之后再判断 feof</b>，因为读到文件末尾时读函数才返回 EOF，提前判断会漏掉最后一批数据。</p>`,
      example: `<pre class="code-block">int ch;
while ((ch = fgetc(fp)) != EOF) {   // 先读再判断
    putchar(ch);
}
if (feof(fp))  printf("已到文件末尾\\n");
if (ferror(fp)) perror("读取出错");</pre>`,
      pitfall: '用 <code>while (!feof(fp))</code> 作为循环条件是典型错误，会导致最后一条数据被重复处理。'
    },
    {
      title: '文件定位与标准输入输出',
      level: '重点',
      body: `<p>定位函数：<code>fseek(fp, offset, origin)</code>（origin 可取 <code>SEEK_SET</code> 文件头、<code>SEEK_CUR</code> 当前位置、<code>SEEK_END</code> 文件尾）、<code>ftell(fp)</code> 返回当前位置、<code>rewind(fp)</code> 回到文件开头。</p>
      <p><code>stdin</code>、<code>stdout</code>、<code>stderr</code> 可以重定向：<code>./app &lt; in.txt &gt; out.txt</code>。</p>`,
      example: `<pre class="code-block">fseek(fp, 0, SEEK_END);       // 移到文件尾
long size = ftell(fp);        // 得到文件大小（字节）
rewind(fp);                   // 回到文件开头</pre>`,
      pitfall: '文本文件上使用 fseek 的偏移量必须是 ftell 返回的值，不能任意指定；只读模式下不能写文件。'
    }
  ],

  formulas: [
    {
      name: '文件的打开与关闭',
      code: `FILE *fp;

fp = fopen("data.txt", "r");   // 打开
if (fp == NULL) {              // 必须检查
    perror("fopen");
    return 1;
}

/* 读写操作 */

fclose(fp);                    // 关闭`,
      note: '打开失败返回 NULL；使用完必须 fclose，否则数据可能丢失。',
      tags: ['文件', '重点']
    },
    {
      name: '打开模式一览',
      code: `"r"   只读，文件必须存在
"w"   只写，清空原文件或新建
"a"   追加，写到文件末尾
"r+"  读写，文件必须存在
"w+"  读写，清空或新建
"rb"  二进制只读
"wb"  二进制只写`,
      note: '文本模式与二进制模式的区别主要在换行符处理上。',
      tags: ['文件', '重点']
    },
    {
      name: '字符读写',
      code: `int ch;
while ((ch = fgetc(fp)) != EOF) {   // 逐字符读
    putchar(ch);
}

fputc('A', fp);                      // 写一个字符`,
      note: '<code>fgetc</code> 返回 int，以便表示 EOF。',
      tags: ['文件', '读写']
    },
    {
      name: '字符串读写',
      code: `char buf[100];

fgets(buf, sizeof(buf), fp);   // 读一行（含换行）
fputs("Hello\\n", fp);          // 写字符串（不自动加换行）`,
      note: '<code>fgets</code> 最多读 n-1 个字符并自动补 <code>\\0</code>，比 gets 安全。',
      tags: ['文件', '读写']
    },
    {
      name: '格式化读写',
      code: `int id;
char name[20];

fprintf(fp, "%d %s\\n", 1001, "Alice");   // 写
fscanf(fp, "%d %s", &id, name);            // 读`,
      note: '用法与 printf / scanf 相同，只是多了一个文件指针参数。',
      tags: ['文件', '读写', '重点']
    },
    {
      name: '块读写（二进制）',
      code: `Student stu[10];

fwrite(stu, sizeof(Student), 10, fp);   // 写 10 个结构体
fread(stu, sizeof(Student), 10, fp);    // 读 10 个结构体`,
      note: '参数依次为：数据地址、每个元素大小、元素个数、文件指针；返回实际读写的元素个数。',
      tags: ['文件', '二进制', '重点']
    },
    {
      name: '文件定位',
      code: `fseek(fp, 0, SEEK_SET);    // 移到文件开头
fseek(fp, 0, SEEK_END);    // 移到文件末尾
long pos = ftell(fp);       // 当前位置
rewind(fp);                 // 回到开头`,
      note: 'SEEK_SET / SEEK_CUR / SEEK_END 分别表示文件头、当前位置、文件尾。',
      tags: ['文件', '定位']
    },
    {
      name: '错误处理',
      code: `if (feof(fp))   printf("到达文件末尾\\n");
if (ferror(fp)) perror("读写错误");

// 读取后判断是否失败
size_t n = fread(buf, sizeof(int), 10, fp);
if (n < 10 && ferror(fp)) perror("fread");`,
      note: '应在读操作之后判断 feof；ferror 判断读写错误。',
      tags: ['文件', '健壮性']
    },
    {
      name: '标准输入输出与重定向',
      code: `fprintf(stdout, "输出到屏幕\\n");
fprintf(stderr, "错误信息\\n");   // 不受重定向影响
fscanf(stdin, "%d", &n);

// 命令行重定向
./app < input.txt > output.txt`,
      note: 'stdin / stdout / stderr 是程序启动时自动打开的三个流。',
      tags: ['文件', '标准流']
    }
  ],

  exercises: [
    {
      id: '9-1', type: 'choice', tag: '打开模式',
      stem: '用 <code>fopen("a.txt", "w")</code> 打开一个已存在的文件，结果是',
      options: ['在文件末尾追加内容', '清空原文件内容后写入', '读取文件内容', '打开失败'],
      answer: 1,
      solution: `<p class="step"><code>"w"</code> 模式表示只写，<b>会清空原文件内容</b>；文件不存在时则新建。</p>
      <p class="step">若要在末尾追加、保留原内容，应使用 <code>"a"</code> 模式。</p>`
    },
    {
      id: '9-2', type: 'choice', tag: '文件类型',
      stem: '要把结构体数组整体写入文件并保持原始数据格式，应使用',
      options: ['fprintf', 'fputs', 'fwrite', 'fputc'],
      answer: 2,
      solution: `<p class="step">二进制块读写用 <code>fwrite</code>：<code>fwrite(buf, sizeof(元素), 个数, fp)</code>。</p>
      <p class="step">它按字节原样写出，适合结构体、数组等二进制数据。</p>`
    },
    {
      id: '9-3', type: 'judge', tag: 'feof',
      stem: '应先判断 feof 再进行读操作，这样才能避免多读一次。',
      answer: false,
      solution: `<p class="step">不正确。<b>应在读操作之后判断</b> feof。</p>
      <p class="step">用 <code>while (!feof(fp))</code> 作循环条件会导致最后一条数据被重复处理，正确写法是 <code>while ((ch = fgetc(fp)) != EOF)</code>。</p>`
    },
    {
      id: '9-4', type: 'choice', tag: '打开失败',
      stem: '<code>fopen</code> 打开文件失败时返回',
      options: ['0', 'NULL', '-1', 'EOF'],
      answer: 1,
      solution: `<p class="step"><code>fopen</code> 失败时返回 <code>NULL</code>，必须检查后再使用。</p>
      <p class="step">可用 <code>perror</code> 打印具体错误原因（如文件不存在、权限不足）。</p>`
    },
    {
      id: '9-5', type: 'choice', tag: '标准流',
      stem: '程序启动时自动打开的三个标准流是',
      options: ['stdin、stdout、stderr', 'FILE、fopen、fclose', 'fread、fwrite、fseek', 'head、tail、next'],
      answer: 0,
      solution: `<p class="step">C 程序启动时自动打开 <code>stdin</code>（标准输入）、<code>stdout</code>（标准输出）、<code>stderr</code>（标准错误）。</p>
      <p class="step">它们都是 <code>FILE *</code> 类型，可直接用于读写函数。</p>`
    },
    {
      id: '9-6', type: 'fill', tag: '文件定位', hint: '填函数名，如 fseek',
      stem: '要把文件位置指针移到文件开头，除了 fseek(fp, 0, SEEK_SET)，还可以使用函数 ________(fp)',
      answer: ['rewind'],
      solution: `<p class="step"><code>rewind(fp)</code> 等价于 <code>fseek(fp, 0, SEEK_SET)</code>，把位置指针移回文件开头。</p>
      <p class="step">它同时清除文件的错误标志。</p>`
    },
    {
      id: '9-7', type: 'choice', tag: '读写匹配',
      stem: '下列函数中，用于读入一整行字符串的是',
      options: ['fgets', 'fputs', 'fwrite', 'fseek'],
      answer: 0,
      solution: `<p class="step"><code>fgets(buf, n, fp)</code> 从文件读入一整行（最多 n-1 个字符），并自动补 <code>\\0</code>。</p>
      <p class="step"><code>fputs</code> 是写字符串，<code>fwrite</code> 是二进制块写，<code>fseek</code> 是定位。</p>`
    },
    {
      id: '9-8', type: 'judge', tag: '关闭文件',
      stem: '文件使用完毕后必须调用 fclose 关闭，否则缓冲区中的数据可能丢失。',
      answer: true,
      solution: `<p class="step">正确。写操作通常先进入缓冲区，<code>fclose</code> 会把缓冲区数据刷新到磁盘。</p>
      <p class="step">不关闭文件可能导致数据未写入磁盘；程序正常结束时系统会刷新，但不应依赖这一行为。</p>`
    }
  ]
});
