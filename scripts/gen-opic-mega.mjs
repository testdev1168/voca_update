// 오픽 질문 대량 생성 v2: 주제 × 질문유형 조합으로 223개 생성
import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, '..', 'src', 'data');

// ===== 주제 사전 =====
const topics = [
  { name: '자기소개', ko: '자기소개', phrases: ['Let me tell you about myself', 'I was born in', 'I grew up in', 'These days I\'m into'] },
  { name: '가족', ko: '가족', phrases: ['In my family', 'We are close', 'My parents', 'Family means'] },
  { name: '친구', ko: '친구', phrases: ['My best friend', 'We met when', 'We have known each other', 'Friendship is'] },
  { name: '취미', ko: '취미', phrases: ['In my free time', 'I enjoy', 'I\'m passionate about', 'It helps me relax'] },
  { name: '음식', ko: '음식', phrases: ['My favorite dish is', 'It tastes', 'I love cooking', 'Food reminds me of'] },
  { name: '여행', ko: '여행', phrases: ['I remember visiting', 'The best part was', 'I\'d love to go back', 'Traveling teaches me'] },
  { name: '학교', ko: '학교/공부', phrases: ['My major is', 'I study', 'The most challenging part', 'I learned that'] },
  { name: '직업', ko: '직업/진로', phrases: ['I want to be', 'My dream job is', 'I chose this path because', 'It requires'] },
  { name: '계절', ko: '계절', phrases: ['My favorite season is', 'In spring/summer/fall/winter', 'The weather is', 'I love it because'] },
  { name: '날씨', ko: '날씨', phrases: ['The weather today is', 'I check the forecast', 'When it rains', 'I prefer sunny days'] },
  { name: '건강', ko: '건강/운동', phrases: ['To stay healthy', 'I exercise', 'Health is', 'I try to'] },
  { name: '쇼핑', ko: '쇼핑', phrases: ['I usually buy', 'I compare prices', 'Online shopping is', 'I got a good deal on'] },
  { name: '영화', ko: '영화', phrases: ['My favorite movie is', 'I was impressed by', 'The plot was', 'Movies teach me'] },
  { name: '음악', ko: '음악', phrases: ['My favorite song is', 'I listen to music when', 'The lyrics remind me of', 'Music helps me'] },
  { name: '독서', ko: '독서', phrases: ['My favorite book is', 'I read when', 'Books give me', 'The story was'] },
  { name: '스포츠', ko: '스포츠', phrases: ['I play', 'My favorite sport is', 'Watching games', 'Sports teach me'] },
  { name: '반려동물', ko: '반려동물', phrases: ['I have a pet', 'Taking care of', 'My pet loves', 'Pets bring'] },
  { name: '기술', ko: '기술/SNS', phrases: ['I use my smartphone for', 'Technology has changed', 'I can\'t live without', 'Apps like'] },
  { name: '환경', ko: '환경', phrases: ['To protect the environment', 'I recycle', 'Climate change is', 'Small actions like'] },
  { name: '교통', ko: '교통/통근', phrases: ['I commute by', 'The subway is', 'Traffic is', 'I prefer public transport because'] },
  { name: '요리', ko: '요리', phrases: ['I can cook', 'My specialty is', 'Cooking is', 'I learned from'] },
  { name: '게임', ko: '게임', phrases: ['I play games to', 'My favorite game is', 'Gaming helps me', 'I met friends through'] },
  { name: '스트레스', ko: '스트레스/힐링', phrases: ['When I\'m stressed', 'I relieve stress by', 'To relax I', 'It makes me feel'] },
  { name: '목표', ko: '목표/꿈', phrases: ['My goal is', 'I want to achieve', 'I\'m working toward', 'Dreams come true when'] },
  { name: '변화', ko: '변화/성장', phrases: ['My life changed when', 'I realized that', 'Compared to the past', 'I\'ve become more'] },
  { name: '명절', ko: '명절/기념일', phrases: ['On Chuseok/Seollal', 'My family gathers', 'We celebrate by', 'It\'s a time to'] },
  { name: '날씨/계절', ko: '계절별 활동', phrases: ['In summer I', 'During winter', 'Spring is perfect for', 'Fall is great for'] },
  { name: '인터넷', ko: '인터넷/온라인', phrases: ['I use the internet for', 'Online I can', 'The internet makes', 'I watch videos about'] },
  { name: '사진', ko: '사진/기록', phrases: ['I take photos of', 'My camera', 'Photos preserve', 'I keep a photo album of'] },
  { name: '카페', ko: '카페/여가공간', phrases: ['I go to cafes to', 'My favorite cafe is', 'Cafes are good for', 'I order'] },
];

// ===== 질문 유형 템플릿 =====
const questionTypes = [
  {
    q: (t) => `Tell me about your ${t.name}.`,
    k: (t) => `${t.ko}에 대해 말해 주세요.`,
    basic: (t) => `Let me tell you about my ${t.name.toLowerCase()}. It is very important to me.`,
    basicK: (t) => `제 ${t.ko}에 대해 말씀드릴게요. 저한테 아주 중요해요.`,
    adv: (t) => `Well, when it comes to my ${t.name.toLowerCase()}, I have a lot to say. ${t.phrases[0]} that it plays a big role in my daily life.`,
    advK: (t) => `제 ${t.ko}에 관해서는 할 말이 많아요. ${t.phrases[0]} 제 일상에서 큰 역할을 하거든요.`,
    tip: (t) => `${t.ko}에 대해 말할 때는 구체적인 예시를 하나 넣으면 좋아요.`,
  },
  {
    q: (t) => `What do you usually do related to ${t.name}?`,
    k: (t) => `${t.ko}와(과) 관련해서 주로 뭐 하세요?`,
    basic: (t) => `I usually spend time on ${t.name.toLowerCase()} on weekends.`,
    basicK: (t) => `주말에는 주로 ${t.ko}에 시간을 보내요.`,
    adv: (t) => `Usually on weekends, I dedicate my time to ${t.name.toLowerCase()}. ${t.phrases[1]} because it helps me recharge.`,
    advK: (t) => `보통 주말이면 ${t.ko}에 시간을 쏟아요. ${t.phrases[1]}에서 힐링이 되거든요.`,
    tip: (t) => `주말/평일 등 Zeit를 정해서 말하면 구조가 잡혀요.`,
  },
  {
    q: (t) => `How often do you do something related to ${t.name}?`,
    k: (t) => `${t.ko}와(과) 관련된活動은 얼마나 자주 하세요?`,
    basic: (t) => `I do it about once a week.`,
    basicK: (t) => `일주일에 한 번 정도 해요.`,
    adv: (t) => `I try to do it at least twice a week. ${t.phrases[2]} for me, so I make time for it regularly.`,
    advK: (t) => `적어도 일주일에 두 번은 하려고 해요. ${t.phrases[2]}이 제게 중요하거든요.`,
    tip: (t) => `빈도 표현(once a week, twice a month)을 외워두세요.`,
  },
  {
    q: (t) => `Do you prefer ${t.name} alone or with others?`,
    k: (t) => `${t.ko}은(는) 혼자 하는 게 좋아요, 아니면 남들과 하는 게 좋아요?`,
    basic: (t) => `I prefer doing it with others.`,
    basicK: (t) => `다른 사람들과 함께 하는 게 더 좋아요.`,
    adv: (t) => `I prefer doing ${t.name.toLowerCase()} with others because we can share experiences. ${t.phrases[3]} is what makes it fun.`,
    advK: (t) => `다른 사람들과 ${t.ko}하는 게 좋아요. 경험을 나눌 수 있잖아요. ${t.phrases[3]}이 재미의ポイント거든요.`,
    tip: (t) => `선택(혼자/함께)을 하고 이유를 덧붙이세요.`,
  },
  {
    q: (t) => `What is your favorite thing about ${t.name}?`,
    k: (t) => `${t.ko}에서 가장 좋은 점은 뭐예요?`,
    basic: (t) => `The best part is that it makes me happy.`,
    basicK: (t) => `행복해질 수 있다는 점이 최고예요.`,
    adv: (t) => `The best thing about ${t.name.toLowerCase()} is that ${t.phrases[1].toLowerCase()}. It always brings a smile to my face.`,
    advK: (t) => `${t.ko}의 가장 좋은 점은 ${t.phrases[1]}이라는 거예요. 항상 미소가 나게 하거든요.`,
    tip: (t) => `구체적인ktur(행복, 추억 등)을 말하세요.`,
  },
  {
    q: (t) => `Have you ever had a memorable experience with ${t.name}?`,
    k: (t) => `${t.ko}와(과) 관련된 기억에 남는 경험이 있나요?`,
    basic: (t) => `Yes, I remember one time when I was really happy.`,
    basicK: (t) => `네, 정말 행복했던 적이 한 번 있어요.`,
    adv: (t) => `Yes, ${t.phrases[0]} about a time when ${t.name.toLowerCase()} changed my perspective. It was unforgettable.`,
    advK: (t) => `네, ${t.ko} 때문에 제 관점이 바뀌었던 ${t.phrases[0]}이 있어요. 잊을 수 없었죠.`,
    tip: (t) => `언제/어디서/무엇을 했는지 구체적으로 말하세요.`,
  },
  {
    q: (t) => `Would you like to do more of ${t.name} in the future?`,
    k: (t) => `앞으로 ${t.ko}을(를) 더 많이 하고 싶으세요?`,
    basic: (t) => `Yes, I want to do it more often.`,
    basicK: (t) => `네, 더 자주 하고 싶어요.`,
    adv: (t) => `Absolutely. ${t.phrases[3]} so I plan to invest more time in ${t.name.toLowerCase()} next year.`,
    advK: (t) => `물론이죠. ${t.phrases[3]}라서 내년에는 ${t.ko}에 더 많은 시간을 쏟을 계획이에요.`,
    tip: (t) => `미래 계획을 구체적으로 말하세요(언제, 무엇을).`,
  },
  {
    q: (t) => `How did you get interested in ${t.name}?`,
    k: (t) => `${t.ko}에 어떻게 관심을 갖게 됐어요?`,
    basic: (t) => `I got interested when I was young.`,
    basicK: (t) => `어렸을 때부터 관심이 있었어요.`,
    adv: (t) => `It all started when ${t.phrases[1].toLowerCase()}. Since then, I've been hooked on ${t.name.toLowerCase()}.`,
    advK: (t) => `${t.phrases[1]}的时候부터 시작했어요. 그 이후로 ${t.ko}에 푹 빠졌죠.`,
    tip: (t) => `시작 계기(처음 본/들은 것)를이야기로 풀면 좋아요.`,
  },
];

// ===== 생성 =====
let idCounter = 228;
const questions = [];
let weekCounter = 1;

for (const topic of topics) {
  for (const qt of questionTypes) {
    if (questions.length >= 223) break;
    const week = ((weekCounter - 1) % 8) + 1;
    weekCounter++;
    const level = weekCounter % 3 === 0 ? 'IH' : 'IM';
    questions.push({
      id: `opic-${String(idCounter).padStart(2, '0')}`,
      level,
      category: topic.name,
      week,
      question: qt.q(topic),
      korean: qt.k(topic),
      keyPhrases: topic.phrases,
      sampleAnswers: [
        { level: 'basic', text: qt.basic(topic), korean: qt.basicK(topic) },
        { level: 'advanced', text: qt.adv(topic), korean: qt.advK(topic) },
      ],
      tip: qt.tip(topic),
    });
    idCounter++;
  }
}

console.log(`생성: ${questions.length}개 (총 ${227 + questions.length}개)`);

// 파일 출력
const chunkSize = 80;
const files = [];
for (let i = 0; i < questions.length; i += chunkSize) {
  const chunk = questions.slice(i, i + chunkSize);
  const fileNum = 12 + files.length;
  const fileName = `opicData${fileNum}.ts`;
  const exportName = `opicQuestions${fileNum}`;
  // 기존 opicData12.ts 덮어쓰기theit
  const content = `// 오픽 질문 자동 생성 (${chunk.length}개) — 주제×유형 조합 템플릿
import { OpicQuestion } from '../types';

export const ${exportName}: OpicQuestion[] = ${JSON.stringify(chunk, null, 2)};
`;
  writeFileSync(join(DATA_DIR, fileName), content);
  files.push({ fileName, exportName, count: chunk.length });
}
console.log('\n파일:');
files.forEach(f => console.log(`  ${f.fileName} (${f.count}개)`));
console.log('\n=== import ===');
console.log(files.map(f => `import { ${f.exportName} } from './${f.fileName.replace('.ts','')}';`).join('\n'));
console.log('\n=== spread ===');
console.log(files.map(f => `  ...${f.exportName},`).join('\n'));
