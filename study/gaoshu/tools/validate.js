/* 内容校验脚本（Node 环境）：检查语法、数据结构与全部 KaTeX 公式
   用法： node tools/validate.js
*/
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const katex = require(path.join(root, 'assets/katex/katex.min.js'));

const sandbox = { window: {} };
vm.createContext(sandbox);

const files = fs.readdirSync(path.join(root, 'data')).filter((f) => /^ch\d+\.js$/.test(f)).sort();
const chapters = [];
for (const f of files) {
  const code = fs.readFileSync(path.join(root, 'data', f), 'utf8');
  try {
    vm.runInContext(code, sandbox, { filename: f });
    console.log('✓ 载入', f);
  } catch (e) {
    console.error('✗ 语法错误', f, e.message);
    process.exitCode = 1;
  }
}
chapters.push(...(sandbox.window.HG.chapters || []));

const problems = [];
function checkMath(text, where) {
  if (typeof text !== 'string') return;
  const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
  let m;
  while ((m = re.exec(text))) {
    const tex = (m[1] || m[2] || '').trim();
    if (!tex) { problems.push(`${where}: 空公式`); continue; }
    try {
      katex.renderToString(tex, { throwOnError: true, displayMode: !!m[1], strict: false });
    } catch (e) {
      problems.push(`${where}: ${e.message.split('\n')[0]}\n    TeX: ${tex}`);
    }
  }
  // 检测未被 $ 包裹的反斜杠命令（可能漏写 $）
  if (/\\[a-zA-Z]{2,}/.test(text.replace(/\$\$[\s\S]*?\$\$/g, '').replace(/\$[^$]*?\$/g, ''))) {
    problems.push(`${where}: 疑似裸 LaTeX（缺少 $ 包裹）`);
  }
}

const seenIds = new Set();
for (const c of chapters) {
  const tag = `第${c.num}章`;
  if (typeof c.num !== 'number' || !c.title) problems.push(`${tag}: 缺少 num/title`);
  ['sections', 'keypoints', 'formulas', 'exercises'].forEach((k) => {
    if (!Array.isArray(c[k]) || !c[k].length) problems.push(`${tag}: ${k} 为空`);
  });
  (c.sections || []).forEach((s, i) => { checkMath(s.brief, `${tag} 节${s.no}`); if (!s.no || !s.title) problems.push(`${tag}: 第${i + 1}节缺字段`); });
  (c.keypoints || []).forEach((k) => {
    checkMath(k.title, `${tag} 重难点「${k.title}」`);
    checkMath(k.body, `${tag} 重难点「${k.title}」正文`);
    checkMath(k.example, `${tag} 重难点「${k.title}」例题`);
    checkMath(k.pitfall, `${tag} 重难点「${k.title}」易错`);
    if (!['重点', '难点'].includes(k.level)) problems.push(`${tag}: 「${k.title}」level 非法`);
  });
  (c.formulas || []).forEach((f) => {
    if (!f.tex) problems.push(`${tag}: 公式「${f.name}」缺少 tex`);
    try {
      katex.renderToString(f.tex, { throwOnError: true, displayMode: true, strict: false });
    } catch (e) {
      problems.push(`${tag} 公式「${f.name}」: ${e.message.split('\n')[0]}`);
    }
    checkMath(f.note, `${tag} 公式「${f.name}」说明`);
  });
  (c.exercises || []).forEach((x) => {
    if (seenIds.has(x.id)) problems.push(`${tag}: 习题 id 重复 ${x.id}`);
    seenIds.add(x.id);
    checkMath(x.stem, `${tag} 习题 ${x.id} 题干`);
    checkMath(x.solution, `${tag} 习题 ${x.id} 解析`);
    if (x.type === 'choice') {
      if (!Array.isArray(x.options) || x.options.length < 2) problems.push(`${tag} ${x.id}: 选项不足`);
      if (typeof x.answer !== 'number' || x.answer < 0 || x.answer >= x.options.length) problems.push(`${tag} ${x.id}: answer 越界`);
      (x.options || []).forEach((o) => checkMath(o, `${tag} ${x.id} 选项`));
    }
    if (x.type === 'judge' && typeof x.answer !== 'boolean') problems.push(`${tag} ${x.id}: 判断题答案须为布尔值`);
    if (x.type === 'fill' && (x.answer == null || x.answer === '')) problems.push(`${tag} ${x.id}: 填空题缺少答案`);
    if (!x.solution) problems.push(`${tag} ${x.id}: 缺少解析`);
  });
}

console.log(`\n共载入 ${chapters.length} 章：${chapters.map((c) => c.num).join(', ')}`);
const counts = { sections: 0, keypoints: 0, formulas: 0, exercises: 0 };
chapters.forEach((c) => { Object.keys(counts).forEach((k) => counts[k] += (c[k] || []).length); });
console.log('统计：', JSON.stringify(counts));

if (problems.length) {
  console.error(`\n发现 ${problems.length} 个问题：`);
  problems.slice(0, 60).forEach((p) => console.error(' - ' + p));
  process.exitCode = 1;
} else {
  console.log('\n全部检查通过 ✓');
}
