// 오픽(OPIc) IM/IH 대비 빈출질문 — 8주 로드맵 구성 (총 167개)
import { OpicQuestion } from '../types';
import { opicQuestions2 } from './opicData2';
import { opicQuestions3 } from './opicData3';
import { opicQuestions4 } from './opicData4';
import { opicQuestions5 } from './opicData5';
import { opicQuestions6 } from './opicData6';
import { opicQuestions7 } from './opicData7';
import { opicQuestions8 } from './opicData8';
import { opicQuestions9 } from './opicData9';
import { opicQuestions10 } from './opicData10';
import { opicQuestions11 } from './opicData11';
import { opicQuestions12 } from './opicData12';
import { opicQuestions13 } from './opicData13';
import { opicQuestions14 } from './opicData14';

const opicQuestionsBase: OpicQuestion[] = [
  // 1주차: 자기소개
  {
    id: 'opic-01', level: 'IM', category: '자기소개', week: 1,
    question: 'Tell me about yourself.',
    korean: '자기소개를 해 주세요.',
    keyPhrases: ['Let me introduce myself.', 'I was born in...', 'I majored in...', 'These days I\'m into...'],
    sampleAnswers: [
      { level: 'basic', text: 'Hi, my name is Jihun. I am 22 years old and I live in Seoul. I am a university student, and I study computer science. In my free time, I like watching movies.', korean: '안녕하세요, 저는 지훈이고 22살이며 서울에 살아요. 대학생이고 컴퓨터공학을 전공해요. 여가 시간엔 영화 보는 걸 좋아해요.' },
      { level: 'advanced', text: 'Let me introduce myself. I\'m Jihun, a 22-year-old university student majoring in computer science in Seoul. These days I\'m really into building small apps, because it lets me turn my ideas into something real. I usually spend my weekends coding or hanging out with my friends.', korean: '자기소개 드릴게요. 저는 서울에서 컴퓨터공학을 전공하는 22살 대학생 지훈이에요. 요즘엔 작은 앱을 만드는 것에 빠져 있는데, 생각을 실제로구현현할 수 있으니까요. 주말엔 보통 코딩을 하거나 친구들을 만나요.' },
    ],
    tip: '이름-나이-거주지-직업/전공-취미 순서로 말하면 안정적입니다. 마지막에 "요즘 ~에 빠져 있어요" 한 문장을 덧붙이면 IM→IH 느낌이 납니다.',
  },
  {
    id: 'opic-02', level: 'IM', category: '자기소개', week: 1,
    question: 'What do you usually do on weekends?',
    korean: '주말에 주로 뭐 하세요?',
    keyPhrases: ['On weekends, I 우리를ually...', 'I\'m a big fan of...', 'It helps me relieve 스트레스s.'],
    sampleAnswers: [
      { level: 'basic', text: 'On weekends, I usually stay at home and watch Netflix. Sometimes I go out with my friends to eat something delicious.', korean: '주말에는 보통 집에서 넷플릭스를 봐요. 가끔 친구들이랑 나가서 맛있는 걸 먹기도 해요.' },
      { level: 'advanced', text: 'On weekends, I usually try to recharge my battery. I\'m a big fan of hiking, so I often go to a nearby mountain with my friends. The fresh air helps me relieve 스트레스s accumulated during the week. If the weather is bad, I just stay home and read books.', korean: '주말에는 주로충전을 해요. 저는 등산을 정말 좋아해서, 친구들과 가까운 산에 자주 가요. 신선한 공기가 일주일간 쌓인 스트레스를 풀어줘요. 날씨가 안 좋으면 집에서 책을 읽어요.' },
    ],
    tip: '단순 나열보다 "왜 하는지"를 한 문장 붙이세요. recharge, relieve 스트레스s 같은 표현이 점수에 도움됩니다.',
  },
  {
    id: 'opic-03', level: 'IH', category: '자기소개', week: 1,
    question: 'How has your life changed in the past few years?',
    korean: '최근 몇 년간 당신의 삶은 어떻게변했나요?',
    keyPhrases: ['Compared to the past...', 'I 우리를ed to... but now...', 'The biggest change is...'],
    sampleAnswers: [
      { level: 'basic', text: 'I used to play games all day, but now I study English every day. My life became healthier.', korean: '예전엔 하루종일 게임만 했는데, 지금은 매일 영어 공부를 해요. 삶이 더 건강해졌어요.' },
      { level: 'advanced', text: 'Compared to a few years ago, my life has become much more structured. I used to waste time playing games, but now I study English every morning. The biggest change is that I set goals and actually follow through with them, which made me more confident.', korean: '몇 년 전과 비교하면 삶이 훨씬 체계적이 됐어요. 예전엔 게임하느라 시간을 낭비했는데, 지금은 매일 아침 영어를 공부해요. 가장 큰 변화는 목표를 세우고실제로 실천하게 됐다는 점이고, 덕분에 자신감도 생겼어요.' },
    ],
    tip: 'IH 질문입니다. "예전엔~지금은~" 비교 구조 + 구체적 습관 +결과(자신감)를 말하세요.',
  },
  // 2주차: 가족/집
  {
    id: 'opic-04', level: 'IM', category: '가족', week: 2,
    question: 'Tell me about your family.',
    korean: '가족에 대해 말해 주세요.',
    keyPhrases: ['There 정말 four 사람들 in my family.', 'We get along well.', 'My father is...'],
    sampleAnswers: [
      { level: 'basic', text: 'There are four people in my family: my father, mother, younger sister, and me. My father works at a company and my mother is a homemaker. We usually have dinner together.', korean: '저희 가족은 아빠, 엄마, 여동생, 저까지 넷이에요. 아빠는 회사 다니시고 엄마는 전업주부세요. 보통 저녁을 같이 먹어요.' },
      { level: 'advanced', text: 'There are four of us: my parents, my younger sister, and me. My father works at an IT company and my mother runs a small online shop. Although we\'re all busy, we make sure to have dinner together at least four times a week. We get along really well because we respect each other\'s space.', korean: '부모님, 여동생, 저까지 넷이에요. 아빠는 IT 회사 다니시고 엄마는 작은 온라인숍을 운영하세요. 다들 바쁘지만 일주일에 적어도 네 번은 꼭 저녁을 같이 먹어요. 서로의 개인 시간을 존중해서 관계가 참 좋아요.' },
    ],
    tip: '가족구성 → 각자 하는 일 → 함께 하는활동 순서. "서로 존중한다" 같은 마무리 문장이 인상적입니다.',
  },
  {
    id: 'opic-05', level: 'IM', category: '집', week: 2,
    question: 'Describe your house or apartment.',
    korean: '집이나 아파트를 설명해 주세요.',
    keyPhrases: ['I live in a...', 'The best thing about my place is...', 'It\'s located near...'],
    sampleAnswers: [
      { level: 'basic', text: 'I live in an apartment in Gangnam. It has three rooms and two bathrooms. The best thing is that a subway station is very close.', korean: '강남에 있는 아파트에 살아요. 방 세 개, 화장실 두 개예요. 최고인 건 지하철역이 엄청 가깝다는 거예요.' },
      { level: 'advanced', text: 'I live in a 30-pyeong apartment near Gangnam Station. It has three bedrooms, a spacious living room, and a small balcony facing south. The best thing about my place is the location — everything I need, like cafes, a gym, and a library, is within a 10-minute walk.', korean: '강남역 근처 30평 아파트에 살아요. 침실 세 개, 넓은 거실, 남향의 작은 베란다가 있어요. 최고 장점은 위치예요. 카페, 헬스장, 도서관까지 다 걸어서 10분 안에 갈 수 있거든요.' },
    ],
    tip: '크기/구조 → 장점 → 교통 같은 구체 디테일을덧붙이세요. "within a 10-minute walk" 같은 표현이 좋습니다.',
  },
  {
    id: 'opic-06', level: 'IH', category: '집', week: 2,
    question: 'What would you change about your home if you could?',
    korean: '집에서 바꿀 수 있다면 무엇을 바꾸고 싶으세요?',
    keyPhrases: ['If I could change one thing...', 'I\'d like to have...', 'It would be nice because...'],
    sampleAnswers: [
      { level: 'basic', text: 'If I could change one thing, I\'d like a bigger balcony. It would be nice because I could grow plants there.', korean: '하나 바꿀 수 있다면 더 큰 베란다를 갖고 싶어요. 거기다 화초를 키울 수 있으니까 좋을 것 같아요.' },
      { level: 'advanced', text: 'If I could change one thing, I\'d add a dedicated home office. Right now I study at the kitchen table, which gets distracting when my family is around. A separate room would help me focus better, and I could decorate it with bookshelves and a good desk lamp.', korean: '하나 바꿀 수 있다면 전용 서재를 만들고 싶어요. 지금은 부엌 식탁에서 공부 있는데, 가족이 있으면집중이 잘 안 돼요. 방이 따로 있으면 더 집중도 잘 되고, 책장이나좋은 스탠드로 꾸밀 수도 있잖아요.' },
    ],
    tip: '가상상황질문. 바꾸고 싶은 것 + 구체적 이유 + 상상한 결과까지 말하면 IH Registry.',
  },
  // 3주차: 취미/여가
  {
    id: 'opic-07', level: 'IM', category: '취미', week: 3,
    question: 'What do you like to do in your free time?',
    korean: '여가 시간에 뭐 하는 걸 좋아하세요?',
    keyPhrases: ['In my free time, I...', 'I\'ve been into... lately.', 'It keeps me...'],
    sampleAnswers: [
      { level: 'basic', text: 'In my free time, I watch YouTube or play mobile games. It\'s relaxing.', korean: '여가 시간엔 유튜브를 보거나 모바일 게임을 해요. 편하게 쉬는 거죠.' },
      { level: 'advanced', text: 'In my free time, I mostly read webtoons or listen to podcasts about self-development. Lately, I\'ve been into learning English through apps, which is actually fun. These activities help me recharge and start the next week with fresh energy.', korean: '여가 시간엔 주로 웹툰을 보거나 자기계발 팟캐스트를 들어요. 최근엔 앱으로 영어 공부하는 재미에 빠졌는데, 이건 진짜 재밌어요. 이런 활동들이충전이 돼서 다음 주를 상쾌하게 시작하게 해줘요.' },
    ],
    tip: '취미 1~2개를구체적으로. "왜 좋은지"(recharge, fun)를 붙이면 길어집니다.',
  },
  {
    id: 'opic-08', level: 'IM', category: '취미', week: 3,
    question: 'How did you first get interested in your hobby?',
    korean: '그 취미에 어떻게 관심을 갖게 됐나요?',
    keyPhrases: ['I first got into... when...', 'At first I thought... but...', 'Now I can\'t imagine...'],
    sampleAnswers: [
      { level: 'basic', text: 'I first got into cooking when I watched a cooking show on TV last year. At first it was difficult, but now I enjoy it.', korean: '작년에 TV 요리방송을 보고 요리에 관심을 갖게 됐어요. 처음엔 어려웠는데 지금은 즐겨요.' },
      { level: 'advanced', text: 'I first got into jogging when I moved to a neighborhood with a big park nearby. At first I could barely run for five minutes, but I kept at it because I wanted to lose some weight. Now I can\'t imagine my life without morning runs — it\'s become part of my routine.', korean: '큰 공원이 있는 동네로 이사하면서 조깅을 시작했어요. 처음엔 5분도 겨우 뛰었는데, 살을 빼고 싶어서 계속했어요. 이젠 아침 조깅 없는생활은 상상도 못 해요. 제루틴틴의 일부가 됐거든요.' },
    ],
    tip: '계기(언제/무엇을 보고) → 처음의 어려움 → 지금은~으로 마무리. "can\'t imagine my life without" 같은 표현이 IH 스러움.',
  },
  {
    id: 'opic-09', level: 'IH', category: '취미', week: 3,
    question: 'Would you recommend your hobby to others? Why or why not?',
    korean: '당신의 취미를 다른 사람에게 추천하겠어요? 그 이유는요?',
    keyPhrases: ['I would definitely recommend...', 'The reason is...', 'Anyone can start...'],
    sampleAnswers: [
      { level: 'basic', text: 'Yes, I would recommend cooking. The reason is that everyone has to eat, so it\'s useful.', korean: '네, 요리를 추천할게요. 다들 밥은 먹어야 하니까 실용적이거든요.' },
      { level: 'advanced', text: 'I would definitely recommend jogging to anyone. The reason is that it requires nothing but a pair of shoes, so anyone can start right away. Please, after a month you\'ll notice you sleep better and feel less 스트레스sed. It\'s one of the best habits I\'ve ever built.', korean: '누구에게든 조깅을 적극 추천해요. 신발 한 켤레만 있으면 되니까 바로 시작할 수 있거든요. 게다가 한 달만 해도 잠을 더 잘 자고 스트레스가 덜 느껴질 거예요. 제가 만든 습관 중에 최고예요.' },
    ],
    tip: '추천여부 + 실용적 이유 +books beenfit 을 말하세요. "one of the best habits" 같은 평가 문장이 가산점.',
  },
  // 4주차:여행/음식
  {
    id: 'opic-10', level: 'IM', category: '여행', week: 4,
    question: 'Tell me about a memorable trip you\'ve taken.',
    korean: '기억에 남는 여행에 대해 말해 주세요.',
    keyPhrases: ['The most memorable trip was...', 'What I remember most is...', 'It was special because...'],
    sampleAnswers: [
      { level: 'basic', text: 'The most memorable trip was to Jeju Island with my family last summer. We ate black pork and visited the beach. It was really fun.', korean: '작년 여름 가족과 제주도에 간 게 가장 기억에 남아요. 흑돼지를 먹고 바닷가도 갔는데, 진짜 재밌었어요.' },
      { level: 'advanced', text: 'The most memorable trip was to Jeju Island with my family last summer. What I remember most is hiking Hallasan early in the morning. We started before sunrise, and seeing the sunrise f the top was breathtaking. It was special because we really get to spend that much quality time together.', korean: '작년 여름 가족과 다녀온 제주도 여행이 가장 기억에 남아요. 한라산을 새벽에 등산했던 게 제일 인상 깊었는데, 해뜨기 전에 출발해서 정상에서 본 일출이정말 장관이었어요. 가족과 이렇게 오래양질문의 시간을 보내는 게 흔치 않아서 더특별했어요.' },
    ],
    tip: '장소+시기 → 가장 기억에 남는순간(구체적 장면) → 왜_special 했는지. 감탄 표현(breathtaking) 하나 넣기.',
  },
  {
    id: 'opic-11', level: 'IM', category: '음식', week: 4,
    question: 'What is your favorite food? Why do you like it?',
    korean: '가장 좋아하는 음식은 무엇이고, 왜 좋아하세요?',
    keyPhrases: ['My favorite food is...', 'I love it because...', 'Whenever I eat it...'],
    sampleAnswers: [
      { level: 'basic', text: 'My favorite food is kimchi jjigae. I love it because it\'s spicy and goes well with rice.', korean: '김치찌개를 제일 좋아해요. 맵고 밥이랑 잘 어울려서요.' },
      { level: 'advanced', text: 'My favorite food is my mom\'s kimchi jjigae. I love it because every time I eat it, I feel like home. It\'s the perfect comfort food on a cold rainy day — spicy, warm, and always made with care.', korean: '엄마가 끓여주시는 김치찌개를 제일 좋아해요. 먹을 때마다 집에 온 것 같은 느낌이 들어서요. 비 오는 추운 날에 먹기 딱 좋은 위로 음식이에요. 맵고 따뜻하고, 늘 정성스럽게 끓여주시거든요.' },
    ],
    tip: '음식 + 연결된 사람/추억(엄마, 집)을 엮으면 감성 점수. "comfort food" 같은 표현.',
  },
  {
    id: 'opic-12', level: 'IH', category: '여행', week: 4,
    question: 'If you could travel anywhere in the world, where would you go and why?',
    korean: '세상 어디든 갈 수 있다면 어디에 가고 싶으세요?',
    keyPhrases: ['If I could travel anywhere...', 'I\'ve always wanted to...', 'I think it would be amazing because...'],
    sampleAnswers: [
      { level: 'basic', text: 'If I could travel anywhere, I\'d go to Paris. I\'ve always wanted to see the Eiffel Tower.', korean: '어디든 갈 수 있다면 파리에 가고 싶어요. 에펠탑을 보고 싶거든요.' },
      { level: 'advanced', text: 'If I could travel anywhere, I\'d go to Switzerland. I\'ve always wanted to see the Alps in person, not just in photos. I think it would be amazing because I love hiking and the scenery there is supposed to be stunning. I\'d stay in a mountain lodge and hike different trails every day.', korean: '어디든 갈 수 있다면 스위스에 가고 싶어요. 알프스를 사진이 아니라 직접 보고 싶거든요. 거기 경치가 정말 멋있다고 하던데, 등산을 좋아하니까 상상만 해도 멋질 것 같아요. 산장에 묵으면서 매일 다른 코스를 걸어볼 거예요.' },
    ],
    tip: '가상여행질문. 가고 싶은 곳 + 구체적 이유(취미 연결) + 상상한 EXPERIENCE 까지.',
  },
  // 5주차:학교/직장/기술
  {
    id: 'opic-13', level: 'IM', category: '학교', week: 5,
    question: 'Tell me about your major or your job.',
    korean: '전공이나 직업에 대해 말해 주세요.',
    keyPhrases: ['I\'m majoring in...', 'I chose it because...', 'In the future, I hope to...'],
    sampleAnswers: [
      { level: 'basic', text: 'I\'m majoring in business. I chose it because I want to work at a big company. In the future, I hope to be a marketing manager.', korean: '경영을 전공해요. 대기업에서 일하고 싶어서 선택했어요. 나중에 마케팅 팀장이 되고 싶어요.' },
      { level: 'advanced', text: 'I\'m majoring in business administration. I chose it because I\'ve always been interested in how companies grow and make decisions. Right now I\'m learning about digital marketing, which I find fascinating. In the future, I hope to work in brand marketing and help Korean brands expand overseas.', korean: '경영학을 전공하고 있어요. 회사가 어떻게 성장하고 결정을 내리는지에계속 관심이 많았거든요. 요즘엔 디지털 마케팅을 배우는데, 이게정말 재밌어요. 나중엔 브랜드 마케팅 분야에서 일하며 한국 브랜드를해외로확장히는 데 기여하고 싶어요.' },
    ],
    tip: '전공/직업 → 선택 이유(관심) → 현재(배우는 것) →미래목표. 4단계로 말하면 길고 논리적.',
  },
  {
    id: 'opic-14', level: 'IM', category: '기술', week: 5,
    question: 'How do you usually use your smartphone?',
    korean: '스마트폰을 주로 어떻게 사용하세요?',
    keyPhrases: ['I mostly 우리를e it for...', 'It\'s really 우리를eful for...', 'I can\'t live without...'],
    sampleAnswers: [
      { level: 'basic', text: 'I mostly use my smartphone for SNS and watching videos. It\'s useful for killing time.', korean: '주로 SNS 나 동영상 보는데 써요. 시간 때우는 데 유용하죠.' },
      { level: 'advanced', text: 'I use my smartphone for almost everything — messaging, mobile banking, navigation, and studying. It\'s especially useful for looking up English words instantly. I honestly can\'t live without it; if I forget it at home, I go back to get it.', korean: '메시지, 모바일 뱅킹, 내비게이션, 공부까지 Almost everything 에 쓰요. 영어 단어를 바로바로 찾아보는 데 특히 유용해요. 솔직히 없으면 안 돼요. 집에 놓고 나오면 다시 가지러 가요.' },
    ],
    tip: '단순 나열을 넘어서 "특히 ~에 유용하다" + exaggeration("can\'t live without")을 넣으면 재미있고 길어집니다.',
  },
  {
    id: 'opic-15', level: 'IH', category: '기술', week: 5,
    question: 'Have you ever had a problem with technology? How did you solve it?',
    korean: '기술 관련문제가 있었던 적 있나요? 어떻게 해결했나요?',
    keyPhrases: ['I once had a problem with...', 'At first I panicked, but...', 'In the end, I managed to...'],
    sampleAnswers: [
      { level: 'basic', text: 'Yes, my laptop broke last month. I took it to a repair shop and they fixed it.', korean: '네, geçen 달에 노트북이 고장 났어요. 수리점에 가져가서 고쳐달라고 했더니 고쳐줬어요.' },
      { level: 'advanced', text: 'Yes, my laptop suddenly crashed right before a presentation last month. At first I panicked because I thought I\'d lost all my files. But I searched online and found that I could recover them f the cloud backup. In the end, I managed to give the presentation on time, and since then I always back up my work automatically.', korean: '네, 지난달에 발표 직전에 노트북이갑자기 꺼졌어요. 파일이 다 날아간 줄 알고처음엔 당황했는데, 검색해 보니 클라우드 백업에서 복구할 수 있더라고요. 결국 제때 발표를 마쳤고, 그 이후로는항상 자동 백업을 켜놨답니다.' },
    ],
    tip: 'IH 빈출질문. 문제상황 → 당시 감정(당황) → 해결 과정 →교훈(배운 점)까지 말하면 완벽.',
  },
  // 6주차: 영화/음악/운동
  {
    id: 'opic-16', level: 'IM', category: '영화', week: 6,
    question: 'What kind of movies do you like?',
    korean: '어떤 영화를 좋아하세요?',
    keyPhrases: ['I\'m a big fan of...', 'I love movies that...', 'The last movie I watched was...'],
    sampleAnswers: [
      { level: 'basic', text: 'I like comedy movies. They make me laugh. The last one I watched was really funny.', korean: '코미디 영화를 좋아해요. 웃겨서요. 최근에 본 것도 진짜 재밌었어요.' },
      { level: 'advanced', text: 'I\'m a big fan of movies that have a strong storyline, especially thrillers. I love movies that keep me on the edge of my seat. The last movie I watched was a Korean thriller, and I couldn\'t stop thinking about it for days.', korean: '스토리가 탄탄한 영화, 특히 스릴러를 좋아해요. 긴장감 있게 봐요. 최근에 본 한국 스릴러가 며칠 동안 자꾸 생각나더라고요.' },
    ],
    tip: '장르 + 좋아하는 이유 + 최근 본 영화 한 줄. "couldn\'t stop thinking about" 같은 표현.',
  },
  {
    id: 'opic-17', level: 'IM', category: '음악', week: 6,
    question: 'Do you like listening to music? What kind?',
    korean: '음악 듣는 거 좋아하세요? 어떤 종류요?',
    keyPhrases: ['Whenever I... I listen to music.', 'My favorite genre is...', 'It depends on my mood.'],
    sampleAnswers: [
      { level: 'basic', text: 'Yes, I like K-pop. I listen to it when I study. It gives me energy.', korean: '네, K 팝 좋아해요. 공부할 때 들어요. 힘이 나거든요.' },
      { level: 'advanced', text: 'Definitely. It depends on my mood — when I\'m studying, I listen to instrumental music to concentrate, but when I\'m commuting, I listen to upbeat pop songs. My favorite genre is K-pop ballads because the lyrics are really emotional and relatable.', korean: '물론이죠. 기분에 따라 달라요. 공부할 땐 집중을 위해 연주곡을 듣고, 출퇴근할 땐 신나는 팝송을 들어요. 제일 좋아하는 건 가사가 감성적이고 공감돼서 K 팝 발라드예요.' },
    ],
    tip: '상황별(공부/출퇴근)로듣기 음악을 나누어 말하면 IH 같은 디테일.',
  },
  {
    id: 'opic-18', level: 'IH', category: '운동', week: 6,
    question: 'Why do you think exercise is important?',
    korean: '운동이 왜 중요하다고 생각하세요?',
    keyPhrases: ['I believe exercise is important because...', 'Not only... but also...', 'It has a big impact on...'],
    sampleAnswers: [
      { level: 'basic', text: 'I think exercise is important because it keeps me healthy. I feel better after working out.', korean: '건강을 지켜주니까 중요하다고 생각해요. 운동하고 나면 기분이 좋아지거든요.' },
      { level: 'advanced', text: 'I believe exercise is important because it affects both my body and mind. Not only does it keep me physically fit, but it also reduces 스트레스s and improves my sleep. It has a big impact on my overall quality of life, so I try to work out at least three times a week.', korean: '몸과 마음 모두에 영향을 주기 때문이라고 생각해요. 신체적으로 건강할 뿐 아니라 스트레스도 줄이고 잠도 좋아지거든요. 삶의 질 전체에 큰 영향을 주기 때문에 일주일에 세 번은 꼭 운동하려고 해요.' },
    ],
    tip: 'IM/IH 공통질문. "Not only A but also B" 같은 dignité + "quality of life" 같은 추상 표현을 쓰면 IH.',
  },
  // 7주차: 날씨/계절/쇼핑
  {
    id: 'opic-19', level: 'IM', category: '계절', week: 7,
    question: 'Which season do you like the most? Why?',
    korean: '어느 계절을 가장 좋아하세요? 왜요?',
    keyPhrases: ['My favorite season is...', 'I like it because I can...', 'It reminds me of...'],
    sampleAnswers: [
      { level: 'basic', text: 'My favorite season is summer because I can go swimming. I like hot weather.', korean: '여름을 제일 좋아해요. 수영할 수 있으니까요. 더운 날씨 좋아하거든요.' },
      { level: 'advanced', text: 'My favorite season is autumn. I like it because the weather is cool and comfortable, perfect for taking walks. Also, the fall foliage in Seoul is beautiful, so it reminds me of cozy afternoons with a cup of coffee.', korean: '가을을 제일 좋아해요. 날씨가 시원하고 산책하기 딱 좋아서요. 게다가 서울의 단풍이 아름다워서, 커피 한 잔과 함께하는 포근한 오후가 떠오르거든요.' },
    ],
    tip: '계절 + 날씨/할 수 있는 것 + associated 추억/이미지. "reminds me of" 표현.',
  },
  {
    id: 'opic-20', level: 'IM', category: '쇼핑', week: 7,
    question: 'How often do you go shopping?',
    korean: '얼마나 자주 쇼핑하세요?',
    keyPhrases: ['I go shopping about...', 'I 우리를ually buy...', 'I prefer... to...'],
    sampleAnswers: [
      { level: 'basic', text: 'I go shopping once a month. I usually buy clothes online. I prefer online shopping because it\'s cheaper.', korean: '한 달에 한 번 정도 쇼핑해요. 주로 옷을 온라인으로 사요. 온라인이 더 싸서좋아해요.' },
      { level: 'advanced', text: 'I go shopping about once or twice a month, mostly online. I usually buy clothes or books, and I prefer online shopping to going to a mall because I can compar prices easily and it saves time. However, I do enjoy window shopping at a department store on weekends just for fun.', korean: '한두 달에 한 번, 주로 온라인으로 해요. 옷이나 책을 사는데, 가격 비교가 쉽고 시간도 절약돼서 몰보다 온라인을 선호해요. 그래도 주말에 백화점에서 아이쇼핑하는 재미도 쏠쏠해요.' },
    ],
    tip: '빈도 + 무엇을 +Pref 방식(온라인 vs 오프라인) 비교. "however"로 대조를 넣으면자연스럽.',
  },
  {
    id: 'opic-21', level: 'IH', category: '스트레스', week: 7,
    question: 'What do you usually do when you feel 스트레스sed?',
    korean: '스트레스를 받을 때 주로 뭐 하세요?',
    keyPhrases: ['When I feel 스트레스sed, I...', 'It helps me...', 'I\'ve found that... works best.'],
    sampleAnswers: [
      { level: 'basic', text: 'When I feel 스트레스sed, I listen to music or talk with my friends. It helps me relax.', korean: '스트레스받을 땐 음악을 듣거나 친구랑 얘기해요. 진정되는 데 도움돼요.' },
      { level: 'advanced', text: 'When I feel 스트레스sed, I usually go for a walk in the park near my house. I\'ve found that fresh air and some light exercise work best for clearing my head. If I can\'t go outside, I just lie down and listen to calm music with my eyes closed for about 20 minutes.', korean: '스트레스받을 땐 주로 집 근처 공원에 산책을 나가요. 신선한 공기와 가벼운 운동이 머리를 맑게 하는 데 최고더라고요. 밖에 못 나가면 눈 감고 잔잔한 음악을 20분 정도 들어요.' },
    ],
    tip: '기본 대처법 + "제가 느끼기엔 ~이 최고" + 구체적 시간/장소(20분, 공원)까지 말하기.',
  },
  // 8주차:종합/IH 돌발질문
  {
    id: 'opic-22', level: 'IH', category: '종합', week: 8,
    question: 'Describe a time when you had to make a difficult decision.',
    korean: '어려운 결정을 내려야 했던 때를 설명해 주세요.',
    keyPhrases: ['I had to choose between A and B.', 'After thinking it over...', 'Looking back, I\'m glad I...'],
    sampleAnswers: [
      { level: 'basic', text: 'I had to choose between two universities. I thought a lot and finally picked the closer one. I don\'t regret it.', korean: '두 대학 중에 골라야 했어요. 많이 고민하고국 가까운 곳을 선택했는데 후회 안 해요.' },
      { level: 'advanced', text: 'Last year, I had to choose between studying abroad and staying in Korea for a stable job. After thinking it over for weeks, I decided to study abroad because I wanted to experience a different culture. Looking back, I\'m glad I chose that path — it broadened my perspective and improved my English a lot.', korean: '작년에 유학 갈지, 안정적인 직장을 다닐지 선택해야 했어요. 몇 주 동안 고민한 끝에 유학을 선택했는데, 다른 문화를 경험하고 싶었거든요. 돌이켜보니 그 선택을 잘했다고 생각해요. 시야가 넓어지고 영어 실력도 많이 늘었으니까요.' },
    ],
    tip: 'IH 핵심질문. 선택지 2개(A vs B) → 고민기간 → 결정 →후회여부(looking back). 시간 표현(weeks, last year)을 넣으세요.',
  },
  {
    id: 'opic-23', level: 'IH', category: '종합', week: 8,
    question: 'How do you think social media affects people?',
    korean: '소셜 미디어가 사람들에게 어떤 영향을 준다고 생각하세요?',
    keyPhrases: ['On the one hand... on the other hand...', 'It has both pros and cons.', 'Personally, I think...'],
    sampleAnswers: [
      { level: 'basic', text: 'I think social media is good because we can talk with friends easily. But it can be bad because people compar themselves to others.', korean: '친구랑 쉽게 소통할 수 있어서 좋은 것 같아요. 하지만 남이랑 비교하게 돼서 안 좋은 점도 있고요.' },
      { level: 'advanced', text: 'I think social media has both pros and cons. On the one hand, it makes it easy to stay connected with friends and find useful information. On the other hand, it can be addictive and cause anxiety. Personally, I try to use it mindfully — I limit my screen time and unfollow accounts that make me feel bad.', korean: 'SNS 는 장단점이 있다고 생각해요. 한편에서는 친구들과연락하기 쉽고 유용한 정보를 얻을 수 있지만, 다른한편 중독될 수 있고 불안감을 주기도 해요. 개인적으로는 현명하게 쓰려고 해요. 스크린 타임을 제한하고기분 나쁘게 하는 계정은 언팔로우하고요.' },
    ],
    tip: '양면평가(장단점) +개인 대책까지 말하면 IH. "On the one hand... on the other hand" 템플릿을 외우세요.',
  },
  {
    id: 'opic-24', level: 'IH', category: '종합', week: 8,
    question: 'What advice would you give to someone who wants to learn English?',
    korean: '영어를 배우고 싶은 사람에게 어떤 조언을 해주겠어요?',
    keyPhrases: ['My advice would be...', 'Don\'t be afraid to...', 'Consistency is more important than...'],
    sampleAnswers: [
      { level: 'basic', text: 'My advice is to study a little every day. Don\'t give up. Watch English movies with subtitles.', korean: '매일 조금씩 공부하라고 말하고 싶어요. 포기하지 마세요. 자막 있는 영어 영화를 보세요.' },
      { level: 'advanced', text: 'My advice would be to make English part of your daily routine rather than cramming. Don\'t be afraid to make mistakes — speaking is the only way to improve. Consistency is more important than intensity. Even 20 minutes of shadowing every morning will change your level in a few months.', korean: '벼락치기보다 영어를 일상에 녹이라고 조언하고 싶어요. 실수하는 걸 무서워하지 마세요. 말하기가 유일한 향상 방법이에요. 강도보다 꾸준함이 중요해요. 매일 아침 20분씩 섀도잉만 해도 몇 달 뒤엔 레벨이 달라져 있을 거예요.' },
    ],
    tip: '조언 + 이유 + 구체적 방법(20분 섀도잉)까지. "Consistency is more important than intensity" 같은 문장을 통째로 외우면 가산점.',
  },
];

// 전체질문 합치기 (기본 + 추가)
export const opicQuestions: OpicQuestion[] = [...opicQuestionsBase, ...opicQuestions2, ...opicQuestions3, ...opicQuestions4, ...opicQuestions5, ...opicQuestions6, ...opicQuestions7, ...opicQuestions8, ...opicQuestions9, ...opicQuestions10, ...opicQuestions11, ...opicQuestions12, ...opicQuestions13, ...opicQuestions14];

// 주차별질문 그룹 (8주 로드맵용)
export const opicWeeks = [1, 2, 3, 4, 5, 6, 7, 8].map((w) => ({
  week: w,
  questions: opicQuestions.filter((q) => q.week === w),
}));
