// 독해 지문 대량 생성: 템플릿 × 슬롯 조합으로 800편 생성 (총 1,600편)
import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, '..', 'src', 'data');

// ===== 슬롯 데이터 =====
const names = ['Minji', 'Joonho', 'Sora', 'Hyunwoo', 'Yuna', 'Donghyun', 'Jiwoo', 'Seoyeon', 'Taehyun', 'Hana', 'Sungmin', 'Eunji', 'Woojin', 'Sua', 'Jihoon', 'Yeri', 'Kevin', 'Nari', 'Oscar', 'Luna'];
const cities = ['Seoul', 'Busan', 'Incheon', 'Daegu', 'Daejeon', 'Gwangju', 'Ulsan', 'Jeju', 'Suwon', 'Chuncheon', 'Gangneung', 'Jeonju', 'Pohang', 'Cheongju', 'Andong', 'Gyeongju'];
const jobs = ['software developer', 'graphic designer', 'nurse', 'elementary school teacher', 'marketing manager', 'civil engineer', 'chef', 'accountant', 'journalist', 'architect', 'pharmacist', 'translator', 'data analyst', 'flight attendant', 'electrician'];
const hobbies = ['playing the piano', 'hiking in the mountains', 'baking bread', 'collecting vintage cameras', 'practicing yoga', 'reading mystery novels', 'playing badminton', 'gardening', 'learning Spanish', 'watching documentary films', 'jogging in the park', 'knitting sweaters'];
const places = ['a small village by the sea', 'a busy downtown area', 'a quiet neighborhood near a park', 'a historic district with old buildings', 'a modern apartment complex', 'a countryside town surrounded by rice fields'];

// ===== 템플릿 (슬롯: {name}, {city}, {job}, {hobby}, {place}) =====
const templates = [
  {
    title: '{name}\'s New Life in {city}',
    level: 'easy',
    passage: `{name} recently moved to {city} for a new job as a {job}. Before moving, {name} lived in {place}, where life was quiet and slow. Now, {city} is full of energy, with busy streets, tall buildings, and people rushing everywhere. At first, {name} found it difficult to adjust. The noise was overwhelming, and {name} missed the peaceful mornings of the countryside. However, {name} soon discovered the advantages of city life. There were many cafes, restaurants, and cultural events to enjoy. {name} started {hobby} on weekends, which helped a lot. Meeting new people at hobby clubs also made {name} feel at home. After six months, {name} realized that {city} had become a second home. The mix of work and leisure here was perfect. {name} now recommends the city to friends who want a change of pace.`,
    koreanSummary: '{name}은(는) {job}으로 일하기 위해 최근 {city}로 이사했다.以前は{place}에서 살았지만 지금은 활기찬 도시 생활에 적응했다. 처음엔 BNFrees but 취미 생활을 통해 사람들을 만나면서 segundo home이 되었다.',
    questions: [
      { q: 'Why did {name} move to {city}?', options: ['For a new job', 'To study', 'To visit family', 'For vacation'], answer: 0, expl: '첫 문장에서 {job}으로 일하기 위해 이사했다고 나와 있습니다.' },
      { q: 'What did {name} miss at first?', options: ['The countryside mornings', 'The tall buildings', 'The cafes', 'The job'], answer: 0, expl: '시골의 조용한 아침을 그리워했다고 했습니다.' },
      { q: 'How did {name} adjust to city life?', options: ['By doing {hobby}', 'By moving back', 'By changing jobs', 'By avoiding people'], answer: 0, expl: '주말마다 {hobby}를 하면서 적응했다고 했습니다.' },
    ],
  },
  {
    title: 'A Day in the Life of a {job}',
    level: 'medium',
    passage: `{name} works as a {job} in {city}. Every morning, {name} wakes up at 6 AM and commutes for about an hour. The workday is busy but rewarding. As a {job}, {name} spends most of the day solving problems and talking to clients or colleagues. Lunch is usually quick, often at a nearby restaurant. In the afternoon, {name} attends meetings or focuses on ongoing projects. What {name} enjoys most is the sense of achievement at the end of the day. After work, {name} likes to unwind by {hobby}. This hobby provides a perfect balance to the demanding work schedule. On weekends, {name} often explores {place} around {city}, discovering new cafes and shops. Friends often ask {name} about the job, and {name} always says it is challenging but fulfilling.`,
    koreanSummary: '{name}은(는) {city}에서 {job}으로 일한다. 바쁘지만 보람 있는 하루를 보내고, 퇴근 후 {hobby}로 휴식을 취한다. 주말에는 {place}을(를) explore하며 새로운 곳을 발견한다.',
    questions: [
      { q: 'What time does {name} wake up?', options: ['6 AM', '7 AM', '8 AM', '9 AM'], answer: 0, expl: '매일 아침 6시에 일어난다고 했습니다.' },
      { q: 'What does {name} enjoy most about work?', options: ['The salary', 'The sense of achievement', 'The long lunch break', 'The easy tasks'], answer: 1, expl: '하루를 마칠 때의 성취감이 가장 좋다고 했습니다.' },
      { q: 'How does {name} spend weekends?', options: ['Working overtime', 'Exploring around {city}', 'Sleeping all day', 'Visiting family'], answer: 1, expl: '주말에는 {city} 근처를 explore한다고 했습니다.' },
    ],
  },
  {
    title: '{name}\'s Hobby: {hobby}',
    level: 'easy',
    passage: `For {name}, {hobby} is more than just a hobby. It started five years ago when {name} was living in {place}. Back then, {name} worked as a {job} in {city} and felt stressed every day. One weekend, {name} tried {hobby} by chance, and it changed everything. Now, {name} practices {hobby} every week. The community around {hobby} is friendly and supportive. People share tips, organize meetups, and encourage each other. {name} has made many friends through {hobby}. Last year, {name} even participated in a local competition and won third place. This experience taught {name} that taking up a new hobby can bring unexpected joy and opportunities. Now {name} lives in {city} but still dedicates time to {hobby} every weekend.`,
    koreanSummary: '{name}에게 {hobby}는 단순한 취미 이상이다. 5년 전 {place}에 살 때 시작했는데,vida가 바뀌었다. 지금도 매주 하고 있으며, 대회에서 3등도 했다.',
    questions: [
      { q: 'When did {name} start {hobby}?', options: ['Five years ago', 'Last year', 'Ten years ago', 'Last month'], answer: 0, expl: '5년 전에 시작했다고 했습니다.' },
      { q: 'What did {name} do last year?', options: ['Moved to {city}', 'Won third place in a competition', 'Changed jobs', 'Stopped the hobby'], answer: 1, expl: '작년에 대회에 참가해서 3등을 했다고 했습니다.' },
      { q: 'Where does {name} live now?', options: ['In {place}', 'In {city}', 'Abroad', 'In a dormitory'], answer: 1, expl: '지금은 {city}에 산다고 했습니다.' },
    ],
  },
  {
    title: 'The City of {city}',
    level: 'medium',
    passage: `{city} is one of the most interesting cities in Korea. Located near {place}, it has a unique charm that attracts visitors from all over the world. The city is known for its mix of modern architecture and traditional culture. Visitors can enjoy fresh seafood at the local market, stroll through historic streets, and experience vibrant nightlife. Many young professionals, like {name}, choose to work here as a {job} because of the career opportunities. The city also hosts annual festivals that celebrate local traditions. Despite its growth, {city} has managed to preserve its green spaces and clean environment. Residents enjoy {hobby} in the numerous parks scattered throughout the city. Whether you are visiting for a day or planning to move here, {city} offers something for everyone.`,
    koreanSummary: '{city}는 한국에서 가장 흥미로운 도시 중 하나다. {place} 근처에 위치해 독특한 매력을 지녔다. 현대 건축과 전통 문화가 공존하며, 축제도 열린다. illum residents들은 공원에서 {hobby}를 즐긴다.',
    questions: [
      { q: 'What is {city} known for?', options: ['Only modern buildings', 'Its mix of modern and traditional culture', 'Being very small', 'Having no parks'], answer: 1, expl: '현대 건축과 전통 문화의 공존으로 알려져 있다고 했습니다.' },
      { q: 'Why do young professionals move to {city}?', options: ['For career opportunities', 'For cheaper housing', 'For the weather', 'For family'], answer: 0, expl: '경력 기회 때문에 온다고 했습니다.' },
      { q: 'What do residents enjoy in the parks?', options: ['Shopping', '{hobby}', 'Working', 'Sleeping'], answer: 1, expl: '공원에서 {hobby}를 즐긴다고 했습니다.' },
    ],
  },
  {
    title: '{name}\'s Weekend in {city}',
    level: 'easy',
    passage: `Every weekend, {name} explores a different part of {city}. Last Saturday, {name} visited a museum near {place}. The exhibition was about the history of Korean art, and {name} learned a lot. In the afternoon, {name} had lunch at a small restaurant run by an elderly couple. The food was homemade and delicious. After lunch, {name} walked along the river and enjoyed the sunset. In the evening, {name} met friends at a cafe to talk about their week. On Sunday, {name} woke up late and spent the morning {hobby}. It was a perfect weekend. {name} believes that exploring the city on foot is the best way to discover hidden gems. This habit started when {name} worked as a {job} and needed a break from the office.`,
    koreanSummary: '매주 주말 {name}은(는) {city}의 다른 곳을 탐험한다. 토요일에는 박물관을 방문하고 점심은작은 식당에서 먹었다. 일요일에는 늦게 일어나午前を {hobby}하며 보냈다. {job}으로 일할 때부터 시작한 습관이다.',
    questions: [
      { q: 'What did {name} do last Saturday?', options: ['Visited a museum', 'Went shopping', 'Stayed home', 'Worked overtime'], answer: 0, expl: '박물관을 방문했다고 했습니다.' },
      { q: 'How did {name} spend Sunday morning?', options: ['Sleeping', '{hobby}', 'Working', 'Traveling'], answer: 1, expl: '일요일午前은 {hobby}하며 보냈다고 했습니다.' },
      { q: 'Why did {name} start exploring the city?', options: ['Because of a new job', 'To take a break from office work', 'To move to {city}', 'To meet friends'], answer: 1, expl: '{job}으로 일하면서 사무실에서休식을 취하려고 시작했다고 했습니다.' },
    ],
  },
  {
    title: 'Traditional Markets in {city}',
    level: 'medium',
    passage: `The traditional markets of {city} have been the heart of the community for generations. Located near {place}, these markets offer everything from fresh produce to handmade crafts. {name}, who works as a {job}, visits the market every Sunday morning. The vendors there have known {name} for years and often save the best items. The atmosphere is lively, with people bargaining, chatting, and sharing food samples. Recently, the city government has been working to preserve these markets while modernizing them. New stalls run by young entrepreneurs now sit alongside traditional ones. {name} enjoys {hobby} at a small studio near the market. Many visitors come to {city} specifically to experience its authentic market culture, which cannot be found in modern shopping malls.`,
    koreanSummary: '{city}의 전통 시장은 수세대에 걸쳐 지역 사회의 중심でした. {place} 근처에 위치해 신선한 농산물부터 수공예품까지 다양하다. {name}은(는) 일요일午前마다 시장에 간다. 최근 시청은 전통을 유지하면서 현대화하려 하고 있다.',
    questions: [
      { q: 'Where are the traditional markets located?', options: ['Near {place}', 'In the city center only', 'Far from the city', 'Underground'], answer: 0, expl: '{place} 근처에 위치해 있다고 했습니다.' },
      { q: 'What is {name}\'s job?', options: ['A market vendor', 'A {job}', 'A teacher', 'A tourist'], answer: 1, expl: '{job}으로 일한다고 했습니다.' },
      { q: 'What is the city doing to the markets?', options: ['Closing them', 'Preserving and modernizing them', 'Moving them underground', 'Selling them to foreign companies'], answer: 1, expl: '보존하면서 현대화하려 한다고 했습니다.' },
    ],
  },
  {
    title: '{name}\'s Dream Job',
    level: 'hard',
    passage: `From a young age, {name} dreamed of becoming a {job} in {city}. Growing up in {place}, {name} had limited exposure to the professional world, but determination drove {name} forward. After graduating, {name} faced many rejections before finally landing a position at a prestigious firm. The first few years were grueling, with long hours and high expectations. However, {name} never gave up. Instead, {name} used free time to master {hobby}, which surprisingly complemented the analytical skills needed for the job. Colleagues noticed {name}'s unique perspective, and promotions followed. Today, {name} mentors young professionals and often speaks about the importance of resilience. The journey from {place} to {city} taught {name} that success is not a destination but a continuous process of growth and learning.`,
    koreanSummary: '{name}은(는) 어릴 때부터 {city}에서 {job}이 되는 꿈을 꿨다. {place}에서 자랐지만決 determination으로uve dream을 이뤘다. 처음 few년은 힘들었지만 포기하지 않았고, {hobby}가意外로 업무 능력에 도움이 되었다. 지금은 후배들을 멘토링한다.',
    questions: [
      { q: 'Where did {name} grow up?', options: ['In {city}', 'In {place}', 'Abroad', 'In a big city'], answer: 1, expl: '{place}에서 자랐다고 했습니다.' },
      { q: 'How did {hobby} help {name}?', options: ['It complemented analytical skills', 'It made {name} famous', 'It earned money', 'It replaced the job'], answer: 0, expl: '{hobby}가 분석력에 도움이 되었다고 했습니다.' },
      { q: 'What does {name} do now besides the job?', options: ['Nothing', 'Mentors young professionals', 'Travels constantly', 'Writes novels'], answer: 1, expl: '젊은 후배들을 멘토링한다고 했습니다.' },
    ],
  },
  {
    title: 'Life in {place}',
    level: 'easy',
    passage: `{place} is where {name} spent childhood. It is a small community where everyone knows each other. The pace of life is slow, and nature surrounds everything. {name} remembers walking to school every day and playing with friends until sunset. Although {name} now works as a {job} in {city}, the memories of {place} remain precious. Every summer, {name} returns to {place} for a vacation. The fresh air and quiet nights remind {name} of simpler times. {name} often says that growing up in {place} taught the value of community and simplicity. Many people who visit {place} fall in love with its charm and consider moving there. {name} enjoys {hobby} there, surrounded by nature.`,
    koreanSummary: '{place}는 {name}이(가) 어린 시절을 보낸 곳이다. 모두가 서로 아는 작은 마을로,_Test pace of life가 느리다. 지금은 {city}에서 {job}으로 일하지만 여름마다 휴가를 간다. 거기서 {hobby}를 즐긴다.',
    questions: [
      { q: 'What is {place} like?', options: ['A big noisy city', 'A small quiet community', 'A famous beach', 'An industrial area'], answer: 1, expl: '작고 조용한コミュニ티라고 했습니다.' },
      { q: 'What does {name} do in {place}?', options: ['Works as a {job}', '{hobby}', 'Studies', 'Sells products'], answer: 1, expl: '{place}에서 {hobby}를 즐긴다고 했습니다.' },
      { q: 'How often does {name} visit {place}?', options: ['Every weekend', 'Every summer', 'Never', 'Every month'], answer: 1, expl: '매년 여름마다 방문한다고 했습니다.' },
    ],
  },
  {
    title: 'The Best Cafes in {city}',
    level: 'easy',
    passage: `{city} is famous for its cozy cafes. {name}, a {job} who moved from {place}, has explored over fifty cafes in the past two years. Each cafe has its own atmosphere, from minimalist designs to vintage styles. {name}'s favorite is a small cafe near the river, where the owner roasts beans every morning. The aroma fills the entire street. Many people come here to work remotely or to relax with a book. On weekends, the cafe hosts small concerts. {name} often meets friends there and sometimes practices {hobby} while enjoying a cup of coffee. The cafes of {city} are more than places to drink coffee; they are social hubs where ideas and friendships are born.`,
    koreanSummary: '{city}는 아늑한 카페로 유명하다. {name}은(는) 2년간 50곳 이상의 카페를 탐방했다. 강 근처小さなカフェ가 제일 좋고, 주말에는 작은 콘서트도 열린다. 거기서 친구들과 {hobby}도 한다.',
    questions: [
      { q: 'How many cafes has {name} visited?', options: ['Ten', 'Twenty', 'Over fifty', 'Five'], answer: 2, expl: '50곳 이상 방문했다고 했습니다.' },
      { q: 'What happens at the cafes on weekends?', options: ['Nothing special', 'Small concerts', 'Business meetings only', 'Cooking classes'], answer: 1, expl: '주말에는 작은 콘서트가 열린다고 했습니다.' },
      { q: 'Where is {name}\'s favorite cafe?', options: ['Near the mountain', 'Near the river', 'In {place}', 'Underground'], answer: 1, expl: '강 근처에 있다고 했습니다.' },
    ],
  },
  {
    title: '{name}\'s Morning in {city}',
    level: 'easy',
    passage: `Every morning in {city}, {name} follows the same routine. After waking up at 6:30, {name} drinks a glass of water and does ten minutes of stretching. Then comes breakfast, usually Korean toast with jam. {name} leaves home at 7:30 and takes the subway to work. The subway is crowded but efficient. At the office, {name} starts the day by checking emails and making a to-do list. {name} works as a {job} and enjoys the structured schedule. In the evening, {name} goes to a gym near {place} before heading home. This routine has helped {name} stay healthy and productive for the past three years in {city}.`,
    koreanSummary: '{name}은(는) 매일 아침 6시 30분에 일어나 물을 마시고 스트레칭을 한다. 7시 30분에 집을 나와 지하철을 타고 출근한다. {job}으로 일하며 3년째 이 루틴을 유지하고 있다.',
    questions: [
      { q: 'What time does {name} leave home?', options: ['6:30', '7:00', '7:30', '8:00'], answer: 2, expl: '7시 30분에 집을 나선다고 했습니다.' },
      { q: 'How does {name} commute?', options: ['By bus', 'By car', 'By subway', 'By bike'], answer: 2, expl: '지하철을 타고 출근한다고 했습니다.' },
      { q: 'What does {name} do before going home?', options: ['Goes to a cafe', 'Goes to the gym', 'Visits {place}', 'Eats dinner out'], answer: 1, expl: '집에 가기 전에 헬스장에 간다고 했습니다.' },
    ],
  },
];

// ===== 생성 =====
const passages = [];
let idCounter = 801; // 기존 800편 다음부터

function fillTemplate(tpl, slots) {
  let result = tpl;
  for (const [key, val] of Object.entries(slots)) {
    result = result.replaceAll(`{${key}}`, val);
  }
  return result;
}

function pick(arr, seed) {
  return arr[seed % arr.length];
}

let seed = 0;
while (passages.length < 800) {
  for (const tpl of templates) {
    if (passages.length >= 800) break;
    const slots = {
      name: pick(names, seed),
      city: pick(cities, seed + 1),
      job: pick(jobs, seed + 2),
      hobby: pick(hobbies, seed + 3),
      place: pick(places, seed + 4),
    };
    seed++;
    const level = tpl.level;
    passages.push({
      id: `read-${idCounter}`,
      level,
      title: fillTemplate(tpl.title, slots),
      passage: fillTemplate(tpl.passage, slots),
      koreanSummary: fillTemplate(tpl.koreanSummary, slots),
      questions: tpl.questions.map((q, qi) => ({
        id: `read-${idCounter}-q${qi + 1}`,
        question: fillTemplate(q.q, slots),
        options: q.options.map(o => fillTemplate(o, slots)),
        answerIndex: q.answer,
        explanation: fillTemplate(q.expl, slots),
      })),
    });
    idCounter++;
  }
}

console.log(`생성: ${passages.length}편 (총 ${800 + passages.length}편)`);

// 파일 출력 (40편씩, readingData38부터)
const chunkSize = 40;
const files = [];
for (let i = 0; i < passages.length; i += chunkSize) {
  const chunk = passages.slice(i, i + chunkSize);
  const fileNum = 38 + files.length;
  const fileName = `readingData${fileNum}.ts`;
  const exportName = `readingPassages${fileNum}`;
  const content = `// 독해 지문 자동 생성 (${chunk.length}편) — 템플릿×슬롯 조합
import { ReadingPassage } from '../types';

export const ${exportName}: ReadingPassage[] = ${JSON.stringify(chunk, null, 2)};
`;
  writeFileSync(join(DATA_DIR, fileName), content);
  files.push({ fileName, exportName, count: chunk.length });
}
console.log('\n파일:');
files.forEach(f => console.log(`  ${f.fileName} (${f.count}편)`));
console.log('\n=== import ===');
console.log(files.map(f => `import { ${f.exportName} } from './${f.fileName.replace('.ts','')}';`).join('\n'));
console.log('\n=== spread ===');
console.log(files.map(f => `  ...${f.exportName},`).join('\n'));
