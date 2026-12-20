// 단어 변형 기반 대량 생성: 기존 단어에 접두사/접미사를 붙여 새 단어 생성
// 출력: extraElemVocab6.ts~, extraMidVocab6.ts~, extraHighVocab7.ts~
import { writeFileSync, readFileSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, '..', 'src', 'data');

// ===== 기존 단어 로드 (모든 vocab 파일에서 word 추출) =====
const existingWords = new Set();
const vocabFiles = readdirSync(DATA_DIR).filter(f => f.includes('Vocab') && f.endsWith('.ts'));
for (const f of vocabFiles) {
  const content = readFileSync(join(DATA_DIR, f), 'utf8');
  const matches = content.matchAll(/word:\s*'([^']+)'/g);
  for (const m of matches) existingWords.add(m[1].toLowerCase());
}
console.log(`기존 단어 수: ${existingWords.size}`);

// ===== 접두사 사전 =====
const prefixes = [
  { p: 'un', meaning: '반대/부정', example: (w, m) => `The opposite of ${w} is un${w}.`, kor: (w, m) => `${m}의 반대는 '반대의 ${m}'이다.` },
  { p: 'dis', meaning: '반대/부정', example: (w, m) => `Don't ${w} — it's better to dis${w}.`, kor: (w, m) => `${m}하지 말고 반대로 행동해라.` },
  { p: 're', meaning: '다시', example: (w, m) => `We had to ${w} the work; let's re${w} it properly.`, kor: (w, m) => `다시 ${m}해야 했다.` },
  { p: 'pre', meaning: '미리/이전', example: (w, m) => `You should pre${w} the room before guests arrive.`, kor: (w, m) => `손님이 오기 전에 미리 ${m}해라.` },
  { p: 'mis', meaning: '잘못', example: (w, m) => `That was a mis${w}; I meant something else.`, kor: (w, m) => `그것은 잘못된 ${m}이었다.` },
  { p: 'over', meaning: '과도한', example: (w, m) => `Don't over${w} — moderation is key.`, kor: (w, m) => `지나치게 ${m}하지 마라.` },
  { p: 'under', meaning: '부족한', example: (w, m) => `The result was under${w}; we expected more.`, kor: (w, m) => `결과가 ${m}보다 적었다.` },
  { p: 'inter', meaning: '사이/상호', example: (w, m) => `Inter${w} cooperation is essential in this project.`, kor: (w, m) => `이 프로젝트에서 상호 ${m}이(가) 필수적이다.` },
  { p: 'anti', meaning: '반대', example: (w, m) => `Many people are anti-${w}.`, kor: (w, m) => `많은 사람들이 ${m}에 반대한다.` },
  { p: 'non', meaning: '비/아닌', example: (w, m) => `This is a non-${w} product.`, kor: (w, m) => `이것은 ${m}이(가) 아닌 제품이다.` },
  { p: 'semi', meaning: '반', example: (w, m) => `We live in a semi-${w} area.`, kor: (w, m) => `우리는 반${m} 지역에 산다.` },
  { p: 'super', meaning: '최상급/초', example: (w, m) => `She is a super ${w}.`, kor: (w, m) => `그녀는 뛰어난 ${m}이다.` },
  { p: 'sub', meaning: '아래/하위', example: (w, m) => `The sub${w} was delayed by an hour.`, kor: (w, m) => `하위 ${m}이(가) 한 시간 지연되었다.` },
  { p: 'multi', meaning: '다중', example: (w, m) => `This is a multi-${w} device.`, kor: (w, m) => `이것은 다중 ${m} 기기이다.` },
  { p: 'auto', meaning: '자동/자기', example: (w, m) => `The auto-${w} system works perfectly.`, kor: (w, m) => `자동 ${m} 시스템이 완벽하게 작동한다.` },
];

// ===== 접미사 사전 =====
const suffixes = [
  { s: 'tion', pos: '명사', meaning: '~행위/~상태', transform: (w) => w.endsWith('e') ? w.slice(0, -1) + 'tion' : w + 'tion',
    example: (w) => `The ${w} took several weeks to complete.`, kor: (m) => `${m}은(는) 완료하는 데 몇 주가 걸렸다.` },
  { s: 'ness', pos: '명사', meaning: '~상태/~품질', transform: (w) => w + 'ness',
    example: (w) => `The ${w} of the solution impressed everyone.`, kor: (m) => `해결책의 ${m}이(가) 모두를 감동시켰다.` },
  { s: 'ment', pos: '명사', meaning: '~행위/~결과', transform: (w) => w + 'ment',
    example: (w) => `The ${w} was approved by the committee.`, kor: (m) => `${m}이(가) 위원회에서 승인되었다.` },
  { s: 'ity', pos: '명사', meaning: '~성/~상태', transform: (w) => w.endsWith('e') ? w.slice(0, -1) + 'ity' : (w.endsWith('y') ? w.slice(0, -1) + 'ity' : w + 'ity'),
    example: (w) => `The ${w} of the situation was alarming.`, kor: (m) => `상황의 ${m}은(는) 우려스러웠다.` },
  { s: 'al', pos: '형용사', meaning: '~의/~적인', transform: (w) => w + 'al',
    example: (w) => `It was a histor${w} event.`, kor: (m) => `그것은 역사적${m}인 사건이었다.` },
  { s: 'ful', pos: '형용사', meaning: '~가득한', transform: (w) => w + 'ful',
    example: (w) => `Thank you for your help${w} advice.`, kor: (m) => `도움이 되는 ${m} 조언 고마워요.` },
  { s: 'less', pos: '형용사', meaning: '~없는', transform: (w) => w + 'less',
    example: (w) => `The room was care${w}.`, kor: (m) => `방은 걱정 ${m}는 상태였다.` },
  { s: 'ous', pos: '형용사', meaning: '~한/~많은', transform: (w) => w.endsWith('e') ? w.slice(0, -1) + 'ous' : w + 'ous',
    example: (w) => `It was a danger${w} situation.`, kor: (m) => `그것은 위험${m}한 상황이었다.` },
  { s: 'ive', pos: '형용사', meaning: '~적인/~성질의', transform: (w) => w.endsWith('e') ? w.slice(0, -1) + 'ive' : w + 'ive',
    example: (w) => `She gave an act${w} response.`, kor: (m) => `그녀는積極적인 ${m}인 반응을 보였다.` },
  { s: 'able', pos: '형용사', meaning: '~할 수 있는', transform: (w) => w.endsWith('e') ? w.slice(0, -1) + 'able' : w + 'able',
    example: (w) => `This is a remark${w} achievement.`, kor: (m) => `이것은 주목할 만한 ${m}成果이다.` },
  { s: 'ly', pos: '부사', meaning: '~하게', transform: (w) => w + 'ly',
    example: (w) => `She spoke ${w}.`, kor: (m) => `그녀는 ${m}하게 말했다.` },
  { s: 'ify', pos: '동사', meaning: '~하게 하다', transform: (w) => w.endsWith('y') ? w.slice(0, -1) + 'ify' : w + 'ify',
    example: (w) => `We need to ident${w} the problem first.`, kor: (m) => `먼저 문제를 ${m}해야 한다.` },
  { s: 'ize', pos: '동사', meaning: '~화하다', transform: (w) => w + 'ize',
    example: (w) => `The company plans to modern${w} its system.`, kor: (m) => `회사는 시스템을 현대화할 계획이다.` },
  { s: 'en', pos: '동사', meaning: '~하게 하다', transform: (w) => w + 'en',
    example: (w) => `Exercise can strength${w} your body.`, kor: (m) => `운동은 몸을 ${m}하게 할 수 있다.` },
];

// ===== 기존 단어 파일에서 전체 WordItem 배열 로드 =====
// (단순화를 위해 각 파일의 word/meaning/partOfSpeech/level만 추출)
const allEntries = [];
for (const f of vocabFiles) {
  const content = readFileSync(join(DATA_DIR, f), 'utf8');
  const blocks = content.matchAll(/\{[^}]*word:\s*'([^']+)'[^}]*meaning:\s*'([^']+)'[^}]*level:\s*'([^']+)'[^}]*partOfSpeech:\s*'([^']+)'[^}]*\}/gs);
  for (const b of blocks) {
    allEntries.push({ word: b[1], meaning: b[2], level: b[3], pos: b[4] });
  }
}
console.log(`파싱된 단어: ${allEntries.length}개`);

// ===== 변형 단어 생성 =====
function generateDerivatives(entries, targetCount, idPrefix, level) {
  const results = [];
  let counter = 1;
  const usedWords = new Set();

  // 1차: 접두사 적용 (명사/동사/형용사 모두)
  for (const entry of entries) {
    if (results.length >= targetCount) break;
    for (const pref of prefixes) {
      if (results.length >= targetCount) break;
      const newWord = pref.p + entry.word;
      if (existingWords.has(newWord) || usedWords.has(newWord)) continue;
      if (newWord.length > 18) continue;
      usedWords.add(newWord);
      const newMeaning = `${pref.meaning}(${entry.meaning})`;
      const sentence = pref.example(entry.word, entry.meaning);
      const korean = pref.kor(entry.word, entry.meaning);
      results.push({
        id: `${idPrefix}-${String(counter).padStart(3, '0')}`,
        word: newWord,
        meaning: newMeaning,
        level,
        partOfSpeech: entry.pos,
        exampleSentence: sentence,
        exampleKorean: korean,
      });
      counter++;
    }
  }

  // 2차: 접미사 적용
  for (const entry of entries) {
    if (results.length >= targetCount) break;
    for (const suf of suffixes) {
      if (results.length >= targetCount) break;
      // 형용사에 명사 접미사, 명사에 동사 접미사 등 의미상 안 맞으면 스킵
      if (entry.pos === '명사' && ['ify', 'ize', 'en'].includes(suf.s)) continue;
      if (entry.pos === '동사' && ['tion', 'ness', 'ment', 'ity'].includes(suf.s)) continue;
      if (entry.pos === '형용사' && ['tion', 'ness', 'ment', 'ity', 'ly'].includes(suf.s)) continue;

      const newWord = suf.transform(entry.word);
      if (existingWords.has(newWord) || usedWords.has(newWord)) continue;
      if (newWord.length > 18) continue;
      usedWords.add(newWord);
      const newMeaning = `${entry.meaning}의 ${suf.meaning}`;
      const sentence = suf.example(newWord);
      const korean = suf.kor(newMeaning);
      results.push({
        id: `${idPrefix}-${String(counter).padStart(3, '0')}`,
        word: newWord,
        meaning: newMeaning,
        level,
        partOfSpeech: suf.pos,
        exampleSentence: sentence,
        exampleKorean: korean,
      });
      counter++;
    }
  }

  return results;
}

// 레벨별로 분할 생성
const elemEntries = allEntries.filter(e => e.level === 'elementary');
const midEntries = allEntries.filter(e => e.level === 'middle');
const highEntries = allEntries.filter(e => e.level === 'high');

// 목표: 초등 +1,400, 중등 +1,400, 고등 +1,400 = 4,200개
const elemNew = generateDerivatives(elemEntries, 1400, 'xelem6', 'elementary');
const midNew = generateDerivatives(midEntries, 1400, 'xmid6', 'middle');
const highNew = generateDerivatives(highEntries, 1400, 'xhigh7', 'high');

console.log(`\n초등 변형: ${elemNew.length}개`);
console.log(`중등 변형: ${midNew.length}개`);
console.log(`고등 변형: ${highNew.length}개`);
console.log(`합계: ${elemNew.length + midNew.length + highNew.length}개`);

// ===== 파일 출력 =====
function writeChunks(words, filePrefix, exportBase, startNum, chunkSize = 200) {
  const files = [];
  for (let i = 0; i < words.length; i += chunkSize) {
    const chunk = words.slice(i, i + chunkSize);
    const fileNum = startNum + files.length;
    const fileName = `${filePrefix}${fileNum}.ts`;
    const exportName = `${exportBase}${fileNum}`;
    const content = `// 레벨별 추가 어휘 자동 생성 (접두사/접미사 변형 ${chunk.length}개)
import { WordItem } from '../types';

export const ${exportName}: WordItem[] = ${JSON.stringify(chunk, null, 2)};
`;
    writeFileSync(join(DATA_DIR, fileName), content);
    files.push({ fileName, exportName, count: chunk.length });
  }
  return files;
}

const elemFiles = writeChunks(elemNew, 'extraElemVocab', 'extraElemVocab', 6);
const midFiles = writeChunks(midNew, 'extraMidVocab', 'extraMidVocab', 6);
const highFiles = writeChunks(highNew, 'extraHighVocab', 'extraHighVocab', 7);

console.log('\n생성 파일:');
[...elemFiles, ...midFiles, ...highFiles].forEach(f => console.log(`  ${f.fileName} (${f.count}개)`));
console.log('\n=== import 라인 ===');
console.log([...elemFiles, ...midFiles, ...highFiles].map(f => `import { ${f.exportName} } from './${f.fileName.replace('.ts','')}';`).join('\n'));
console.log('\n=== spread 라인 ===');
console.log([...elemFiles, ...midFiles, ...highFiles].map(f => `  ...${f.exportName},`).join('\n'));
