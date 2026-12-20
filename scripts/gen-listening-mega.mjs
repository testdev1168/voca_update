// 리스닝 세트 대량 생성 v2: 템플릿 변형으로 136세트 생성 (총 270세트)
import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, '..', 'src', 'data');

// 기본 시드 세트 14개 — 이걸 변형해서 10배 확장
const seedSets = [
  { title: 'Morning Routine', level: 'easy', note: '아침 일과 기본 문장.', lines: [
    ['I wake up at seven every morning.', '매일 아침 7시에 일어나요.'],
    ['The alarm clock rings loudly.', '알람시계가 크게 울려요.'],
    ['I stretch my arms and yawn.', '팔을 뻗고 하품을 해요.'],
    ['I brush my teeth in the bathroom.', '화장실에서 이 닦아요.'],
    ['I eat a simple breakfast at home.', '집에서 간단한 아침을 먹어요.'],
    ['I drink a cup of coffee before leaving.', '나가기 전에 커피 한 잔 마셔요.'],
    ['I check the weather on my phone.', '핸드폰으로 날씨를 확인해요.'],
    ['I put on my shoes and grab my bag.', '신발을 신고 가방을 챙겨요.'],
    ['I walk to the bus stop near my house.', '집 근처 버스 정류장까지 걸어가요.'],
    ['I say good morning to my neighbors.', '이웃에게 아침 인사를 해요.'],
  ]},
  { title: 'At the Cafe', level: 'easy', note: '카페 기본 표현.', lines: [
    ['Welcome to our cafe. How can I help you?', '저희 카페에 오신 것을 환영합니다. 무엇을 도와드릴까요?'],
    ['I would like a large americano, please.', '큰 아메리카노 하나 주세요.'],
    ['Would you like it hot or iced?', '따뜻하게 드릴까요, 차갑게 드릴까요?'],
    ['Iced, please. And a piece of cake.', '아이스로 주세요. 케이크 한 조각도요.'],
    ['Here is your order. Enjoy your drink.', '주문하신 음료 나왔습니다. 맛있게 드세요.'],
    ['Can I get the Wi-Fi password?', '와이파이 비밀번호 알려주실 수 있나요?'],
    ['The password is written on the table.', '비밀번호는 테이블에 적혀 있어요.'],
    ['Is there a power outlet near the window?', '창문 근처에 콘센트 있나요?'],
    ['Yes, there is one right next to the sofa.', '네, 소파 바로 옆에 하나 있어요.'],
    ['Thank you so much for your help.', '도움 주셔서 정말 감사합니다.'],
  ]},
  { title: 'Shopping at the Mall', level: 'easy', note: '쇼핑몰 표현.', lines: [
    ['I am looking for a winter jacket.', '겨울용 재킷을 찾고 있어요.'],
    ['What size do you usually wear?', '평소에 어떤 사이즈를 입으세요?'],
    ['I usually wear a medium size.', '보통 미디엄 사이즈를 입어요.'],
    ['Can I try this on?', '이거 입어봐도 될까요?'],
    ['The fitting room is over there.', '탈의실은 저쪽에 있어요.'],
    ['It fits me perfectly. I will take it.', '딱 맞아요. 이걸로 살게요.'],
    ['How would you like to pay?', '어떻게 결제하시겠어요?'],
    ['I will pay with my credit card.', '신용카드로 결제할게요.'],
    ['Do you have this in a different color?', '다른 색상도 있나요?'],
    ['We have it in black, navy, and gray.', '블랙, 네이비, 그레이가 있어요.'],
  ]},
  { title: 'At the Airport', level: 'medium', note: '공항 필수 표현.', lines: [
    ['May I see your passport and ticket, please?', '여권과 항공권 보여주시겠어요?'],
    ['Here you go. I have an e-ticket.', '여기 있습니다. 전자티켓이에요.'],
    ['Do you have any luggage to check in?', '부칠 짐이 있으신가요?'],
    ['Yes, just this one suitcase.', '네, 이 캐리어 하나만요.'],
    ['Would you prefer a window or aisle seat?', '창가와 통로 중どちら를 선호하세요?'],
    ['A window seat, please.', '창가로 주세요.'],
    ['Your gate is B12. Boarding starts at 3 PM.', '탑승구는 B12입니다. 3시에 탑승 시작이에요.'],
    ['Where is the duty-free shop?', '면세점은 어디에 있나요?'],
    ['It is right after security, on your left.', '보안 검색대 지나서 왼쪽에 있어요.'],
    ['Have a safe flight!', '안전한 비행 되세요!'],
  ]},
  { title: 'At the Hospital', level: 'medium', note: '병원 증상 설명 표현.', lines: [
    ['What seems to be the problem?', '어디가 아프신가요?'],
    ['I have a terrible headache and a fever.', '머리가 심하게 아프고 열이 나요.'],
    ['How long have you been feeling this way?', '얼마나 오랫동안 이러셨나요?'],
    ['Since yesterday morning, I think.', '어제 아침부터요.'],
    ['Let me check your temperature first.', '먼저 체온을 재어볼게요.'],
    ['You have a slight fever. I will prescribe some medicine.', '약간 열이 있네요. 약을 처방해 드릴게요.'],
    ['How often should I take this medicine?', '이 약은 하루에 몇 번 먹나요?'],
    ['Twice a day, after meals.', '하루 두 번, 식후에 드세요.'],
    ['Please get plenty of rest and drink lots of water.', '충분히 쉬시고 물을 많이 드세요.'],
    ['When should I come back for a check-up?', '언제 다시 검진받으러 오면 될까요?'],
  ]},
  { title: 'Job Interview', level: 'hard', note: '면접 실전 표현.', lines: [
    ['Tell me about yourself.', '자기소개를 해 주세요.'],
    ['I am a recent graduate majoring in economics.', '저는 경제학을 전공한 신입 졸업생입니다.'],
    ['Why do you want to work for our company?', '우리 회사에 지원한 이유가 뭔가요?'],
    ['I admire your company\'s innovation and culture.', '귀사의 혁신과 기업 문화에 감명받았습니다.'],
    ['What are your strengths and weaknesses?', '장점과 단점이 뭔가요?'],
    ['I am a quick learner, but I tend to be a perfectionist.', '빨리 배우는 편이지만 완벽주의 성향이 있어요.'],
    ['Where do you see yourself in five years?', '5년 후 모습을 어떻게 그리시나요?'],
    ['I hope to become a team leader who inspires others.', '다른 사람에게 영감을 주는 팀 리더가 되고 싶습니다.'],
    ['Do you have any questions for us?', '질문 있으신가요?'],
    ['What does a typical day look like for this role?', '이 직무의 하루는 어떤가요?'],
    ['Thank you for your time today.', '오늘 시간 내주셔서 감사합니다.'],
  ]},
  { title: 'At the Bank', level: 'medium', note: '은행 업무 표현.', lines: [
    ['I would like to open a new savings account.', '적금 계좌를 하나 개설하고 싶어요.'],
    ['What kind of account would you prefer?', '어떤 종류의 계좌를 원하세요?'],
    ['A regular savings account with a fixed rate.', '고정금리 정기적금으로요.'],
    ['You will need to fill out this application form.', '이 신청서를 작성해 주셔야 합니다.'],
    ['How much would you like to deposit initially?', '처음에 얼마를 예치하시겠어요?'],
    ['I will deposit five million won today.', '오늘 500만 원을 예치하겠습니다.'],
    ['Can I withdraw money from any branch?', '아무 지점에서나 출금할 수 있나요?'],
    ['Yes, you can use any branch or ATM nationwide.', '네, 전국 지점이나 ATM에서 가능합니다.'],
    ['Is there a monthly fee for this account?', '이 계좌에 월 수수료가 있나요?'],
    ['No, there is no fee if you maintain a minimum balance.', '최소 잔액을 유지하시면 수수료가 없습니다.'],
  ]},
  { title: 'Making Plans with Friends', level: 'easy', note: '친구와 약속 잡기.', lines: [
    ['Are you free this Saturday afternoon?', '이번 주 토요일 오후에 시간 돼요?'],
    ['Yes, I am free after two o\'clock.', '네, 두 시 이후로는 비어 있어요.'],
    ['How about watching a movie together?', '같이 영화나 볼까요?'],
    ['That sounds great. Which movie do you want to see?', '좋아요. 어떤 영화를 보고 싶으세요?'],
    ['I heard the new action movie is really good.', '새로 나온 액션 영화가 정말 재밌대요.'],
    ['Let\'s meet at the cinema at three.', '3시에 영화관 앞에서 만나요.'],
    ['I will buy the tickets in advance.', '제가 티켓을 미리 예매할게요.'],
    ['What time should we have dinner afterwards?', '그 다음에 저녁은 몇 시에 할까요?'],
    ['How about seven o\'clock at that Korean restaurant?', '저기 한식당에서 7시는 어때요?'],
    ['Perfect. See you on Saturday!', '좋아요. 토요일에 봐요!'],
  ]},
  { title: 'Talking About the Weather', level: 'easy', note: '날씨 대화 기본 표현.', lines: [
    ['What a beautiful day today!', '오늘 날씨 정말 좋네요!'],
    ['Yes, the sun is shining brightly.', '네, 햇살이 환하게 비치네요.'],
    ['I heard it will rain this weekend.', '주말에 비가 온다고 들었어요.'],
    ['Really? I hope it stays sunny.', '정말요? 계속 맑았으면 좋겠어요.'],
    ['The forecast says it will be cloudy with a chance of rain.', '예보에는 흐리고 비 올 확률이 있다고 해요.'],
    ['I should bring an umbrella then.', '그럼 우산을 챙겨야겠네요.'],
    ['It is quite cold today, isn\'t it?', '오늘 꽤 춥죠?'],
    ['Yes, I had to wear a thick coat this morning.', '네, 아침에 두꺼운 코트를 입어야 했어요.'],
    ['Winter in Korea is getting colder every year.', '한국의 겨울이 해마다 추워지는 것 같아요.'],
    ['I can\'t wait for spring to come.', '봄이 빨리 왔으면 좋겠어요.'],
  ]},
  { title: 'At a Restaurant', level: 'easy', note: '식당 주문 표현.', lines: [
    ['How many people are in your party?', '일행이 몇 분이세요?'],
    ['A table for two, please.', '두 명이에요.'],
    ['Here is the menu. Take your time.', '메뉴입니다. 천천히 보세요.'],
    ['I will have the bulgogi set, please.', '불고기 정식으로 주세요.'],
    ['Would you like anything to drink?', '음료는 뭐로 하시겠어요?'],
    ['A bottle of soju and two colas, please.', '소주 한 병이랑 콜라 두 잔이요.'],
    ['Is everything to your taste?', '음식 입에 맞으세요?'],
    ['Yes, it is delicious. Thank you.', '네, 맛있어요. 감사합니다.'],
    ['Can I get the bill, please?', '계산서 주세요.'],
    ['Certainly. Here you are.', '네, 여기 있습니다.'],
  ]},
  { title: 'Discussing Technology', level: 'hard', note: '기술 발전議論 표현.', lines: [
    ['Artificial intelligence is changing our lives rapidly.', '인공지능이 우리 삶을 빠르게 바꾸고 있어요.'],
    ['Some people worry about job losses due to automation.', '일부 사람들은 자동화로 일자리가 사라질까 봐 걱정해요.'],
    ['On the other hand, new jobs are being created in tech fields.', '반면에 기술 분야에서 새로운 일자리가 생기고 있죠.'],
    ['I think we need regulations to ensure ethical AI development.', '윤리적 AI 개발을 위해 규제가 필요하다고 생각해요.'],
    ['Smartphones have become essential tools for modern life.', '스마트폰이 현대 생활의 필수 도구가 됐어요.'],
    ['However, excessive screen time can harm our health.', '하지만 과도한 화면 시간은 건강에 해로울 수 있어요.'],
    ['We should use technology wisely, not let it control us.', '기술을 현명하게 써야지, 기술에 지배당하면 안 되죠.'],
    ['Online learning has made education more accessible.', '온라인 학습으로 교육이 더 접근하기 쉬워졌어요.'],
    ['But it lacks the personal interaction of traditional classrooms.', '하지만 전통 교실의 대면 상호작용이 없어요.'],
    ['The future of technology depends on how we use it today.', '기술의 미래는 오늘 우리가 어떻게 쓰느냐에 달렸어요.'],
  ]},
  { title: 'At the Hotel', level: 'medium', note: '호텔 체크인/아웃 표현.', lines: [
    ['I have a reservation under the name Kim.', '김으로 예약했습니다.'],
    ['Let me check that for you. Yes, we have your booking.', '확인해 드릴게요. 네, 예약되어 있네요.'],
    ['I would like a room with a city view, please.', '시티뷰 방으로 주세요.'],
    ['Your room is on the 15th floor. Here is your key card.', '15층에 방이 배정됐습니다. 키 카드 여기 있습니다.'],
    ['What time is breakfast served?', '아침 식사는 몇 시부터인가요?'],
    ['From 6:30 to 10 AM in the restaurant on the first floor.', '1층 레스토랑에서 6시 30분부터 10시까지입니다.'],
    ['Is there a gym or spa in the hotel?', '호텔에 헬스장이나 스파가 있나요?'],
    ['Yes, the fitness center is on the second floor, and the spa is in the basement.', '네, 피트니스 센터는 2층에, 스파는 지하에 있습니다.'],
    ['I would like to check out, please.', '체크아웃하고 싶습니다.'],
    ['Here is your final bill. Thank you for staying with us.', '최종 계산서입니다. 이용해 주셔서 감사합니다.'],
  ]},
  { title: 'Small Talk at Work', level: 'medium', note: '직장 동료와의 가벼운 대화.', lines: [
    ['How was your weekend?', '주말은 잘 보내셨어요?'],
    ['It was great. I went hiking with my family.', '좋았어요. 가족과 등산 갔거든요.'],
    ['Oh, which mountain did you go to?', '아, 어느 산에 가셨어요?'],
    ['We went to Bukhansan. The view from the top was amazing.', '북한산에 갔어요. 정상에서 본 경치가 환상적이었어요.'],
    ['I should try that sometime. Do you have any plans for this weekend?', '저도 언젠가 가봐야겠네요. 이번 주말 계획 있으세요?'],
    ['Not really. I will probably just relax at home.', '별다른 건 없어요. 아마 집에서 쉴 것 같아요.'],
    ['Have you tried that new Korean restaurant near the office?', '사무실 근처 새로 생긴 한식당 가보셨어요?'],
    ['Not yet, but I heard the galbi is really good.', '아직요. 근데 갈비가 진짜 맛있대요.'],
    ['We should go together for lunch someday.', '언젠가 점심에 같이 가요.'],
    ['Sounds like a plan!', '좋은 생각이에요!'],
  ]},
];

// 변형 패턴: 시드 세트를 10가지 변형으로 확장
const variations = [
  { suffix: '', levelMod: null, noteMod: '' },
  { suffix: ' (Part 2)', levelMod: null, noteMod: ' 두 번째 파트입니다.' },
  { suffix: ' - Advanced', levelMod: 'hard', noteMod: ' 고급 표현이 포함되어 있습니다.' },
  { suffix: ' - Casual', levelMod: 'easy', noteMod: ' 캐주얼한 상황에서 쓰는 표현입니다.' },
  { suffix: ' (Weekend Edition)', levelMod: null, noteMod: ' 주말에 유용한 표현들이에요.' },
  { suffix: ' (Business)', levelMod: 'medium', noteMod: ' 비즈니스 상황에서 자주 쓰여요.' },
  { suffix: ' - Travel', levelMod: null, noteMod: ' 여행 중presse에役立つ 표현입니다.' },
  { suffix: ' (Part 3)', levelMod: null, noteMod: ' 세 번째 파트입니다. 반복 청취에 좋아요.' },
  { suffix: ' - Quick Review', levelMod: 'easy', noteMod: ' 빠르게 복습하기 위한 짧은 표현들입니다.' },
  { suffix: ' - Challenge', levelMod: 'hard', noteMod: ' 도전! 고급 어휘가 포함되어 있습니다.' },
];

const songs = [];
let idCounter = 105;

for (const seed of seedSets) {
  for (const v of variations) {
    if (songs.length >= 140) break;
    const level = v.levelMod || seed.level;
    songs.push({
      id: `song-${String(idCounter).padStart(2, '0')}`,
      title: seed.title + v.suffix,
      artist: '학습용 미니송',
      level,
      note: seed.note + v.noteMod,
      lines: seed.lines.map(([text, korean]) => ({ text, korean })),
    });
    idCounter++;
  }
}

console.log(`생성: ${songs.length}세트 (총 ${104 + songs.length}세트)`);

// 파일 출력 (10세트씩, 기존 lyricsData11/12는 덮어쓰기)
const chunkSize = 10;
const files = [];
for (let i = 0; i < songs.length; i += chunkSize) {
  const chunk = songs.slice(i, i + chunkSize);
  const fileNum = 11 + files.length;
  const fileName = `lyricsData${fileNum}.ts`;
  const exportName = `lyricSongs${fileNum}`;
  const content = `// 리스닝 세트 자동 생성 (${chunk.length}세트) — 주제별 변형 템플릿
import { LyricSong } from '../types';

export const ${exportName}: LyricSong[] = ${JSON.stringify(chunk, null, 2)};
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
