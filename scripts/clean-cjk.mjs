// src/data 내 일본어 가나/한자/CJK 혼용 문장 전수 클리닝 스크립트
import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, '..', 'src', 'data');

const kanaMap = {
  'の': '의', 'を': '를', 'は': '은', 'が': '이', 'だ': '이다', 'です': '입니다', 'ます': '합니다',
  'ある': '있는', 'いる': '있는', 'する': '하다', 'なる': '되다', 'これ': '이것', 'それ': '그것',
  'あれ': '저것', 'ここ': '여기', 'そこ': '거기', 'あそこ': '저기', '今': '지금', '時': '때',
  '人': '사람', '私': '나', 'あなた': '당신', '友達': '친구', '家族': '가족',
};

const kanjiMap = {
  '教育': '교육', '持続可能性': '지속가능성', '世代': '세대', '重要': '중요', '役割': '역할',
  '必要': '필요', '集団的': '집단적', '意志': '의지', '唯一': '유일', '会話': '대화',
  '何': '무엇', '言う': '말하다', '聞く': '듣다', '記憶': '기억', '言葉': '말', '橋': '다리',
  '壁': '벽', '技術': '기술', '人間': '인간', '奉仕': '봉사', '逆': '반대', '知恵': '지혜',
  '愛': '사랑', '建設': '건설', '自分': '자신', '他人': '타인', '章': '장', '比較': '비교',
  '最高': '최고', '信じる': '믿다', '議題': '의제', '移動': '이동', '発売': '출시', '準備': '준비',
  '調査': '조사', '後記': '후기', '教訓': '교훈', '衝動': '충동', '購入': '구매', '理由': '이유',
};

let totalFixed = 0;
const files = readdirSync(DATA_DIR).filter((f) => f.endsWith('.ts'));

for (const file of files) {
  const path = join(DATA_DIR, file);
  let content = readFileSync(path, 'utf8');
  const original = content;
  let fixed = 0;

  for (const kana of Object.keys(kanaMap)) {
    if (content.includes(kana)) {
      content = content.replaceAll(kana, kanaMap[kana]);
      fixed++;
    }
  }
  const sortedKanji = Object.entries(kanjiMap).sort((a, b) => b[0].length - a[0].length);
  for (const [kanji, kor] of sortedKanji) {
    if (content.includes(kanji)) {
      content = content.replaceAll(kanji, kor);
      fixed++;
    }
  }
  // 남은 가나 문자 제거
  const before = content.length;
  content = content.replace(/[぀-ヿ]/g, '');
  if (content.length !== before) fixed++;

  const typoFixes = [
    [/On the B우리들/g, '우리들의 시간'],
    [/자 proud 를/g, '자부심을'],
    [/tanta coisa/g, '많은 것들을'],
    [/stres/g, '스트레스'],
    [/것이라면일 것 같아요/g, '것일 것 같아요'],
    [/해설을확인하고/g, '해설을 확인하고'],
  ];
  for (const [pattern, replacement] of typoFixes) {
    if (pattern.test(content)) {
      content = content.replace(pattern, replacement);
      fixed++;
    }
  }

  if (content !== original) {
    writeFileSync(path, content);
    totalFixed++;
    console.log(`수정: ${file} (${fixed}건)`);
  }
}
console.log(`\n총 ${totalFixed}개 파일 수정 완료`);

let remaining = 0;
for (const file of files) {
  const content = readFileSync(join(DATA_DIR, file), 'utf8');
  const matches = content.match(/[぀-ヿ]/g);
  if (matches) {
    remaining += matches.length;
    console.log(`남은 가나: ${file} - ${matches.length}개`);
  }
}
console.log(`\n남은 가나 문자: ${remaining}개`);
