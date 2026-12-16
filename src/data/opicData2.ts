// 오픽질문 추가 25~36번 (12개) — 8주 로드맵의 1~4주차에 3개씩 추가 배치
import { OpicQuestion } from '../types';

export const opicQuestions2: OpicQuestion[] = [
  {
    id: 'opic-25', level: 'IM', category: '장소', week: 1,
    question: 'Tell me about a place you like to visit.',
    korean: '자주 가는 piiękne miejsce 에 대해 말해 주세요.',
    keyPhrases: ['My favorite place to visit is...', 'It is located...', 'I go there whenever I...'],
    sampleAnswers: [
      { level: 'basic', text: 'My favorite place is a park near my house. It is big and has many trees. I go there when I want to rest.', korean: '제가 좋아하는 곳은 집 근처 공원이에요. 크고 나무가 많아요. 쉬고 싶을 때 가요.' },
      { level: 'advanced', text: 'My favorite place to visit is a small bookstore in Hongdae. It is located on a quiet street, and the owner carefully picks every book. I go there whenever I feel stressed — being surrounded by books always calms me down.', korean: '홍대의 작은 서점을 제일 좋아해요. 조용한 길가에 있는데, 사장님이 책을 하나하나 정성껏 골라두세요. 스트레스받을 때마다 가는데, 책에 둘러싸여 있으면 마음이 편안해져요.' },
    ],
    tip: '장소 + 위치 + 가는 이유(감정 연결)를 말하세요.',
  },
  {
    id: 'opic-26', level: 'IH', category: '사람', week: 1,
    question: 'Describe a person you admire.',
    korean: '존경하는 사람을 설명해 주세요.',
    keyPhrases: ['The person I admire is...', 'What I respect about them is...', 'They inspire me to...'],
    sampleAnswers: [
      { level: 'basic', text: 'I admire my grandfather. He is kind and hardworking. He inspires me to be a better person.', korean: '할아버지를 존경해요. 친절하고 근면하세요. 더 나은 사람이 되게 영감을 줘요.' },
      { level: 'advanced', text: 'The person I admire most is my high school English teacher. What I respect about her is that she never gave up on students who struggled. She stayed after class every day to help us, even when she was exhausted. She inspires me to be patient and keep encouraging others.', korean: '제가 가장 존경하는 사람은 고등학교 영어 선생님이에요. 그녀 그녀의 장점은학습이 뒤처진 학생들을 절대 포기하지 않았다는 거예요. 피곤해도 방과후 남아서 도와주셨어요. 덕분에 인내심을 가지고 남을 격려하는 사람이 되고 싶어졌어요.' },
    ],
    tip: '존경하는 사람 + 구체적 이유(행동) + 나에게 미친 영향.',
  },
  {
    id: 'opic-27', level: 'IH', category: '경험', week: 1,
    question: 'Tell me about a time you were really embarrassed.',
    korean: '정말 창피했던 때를 말해 주세요.',
    keyPhrases: ['I was embarrassed when...', 'At first I felt... but later...', 'Now I can laugh about it.'],
    sampleAnswers: [
      { level: 'basic', text: 'I was embarrassed when I called the wrong name in class. Everyone laughed. But later I said sorry and we became friends.', korean: '수업시간에 이름을 잘못 불러서 창피했어요. 다들 웃었는데, 나중에 사과하고 친해졌어요.' },
      { level: 'advanced', text: 'I once called my teacher "mom" in front of the whole class. At first I wanted to disappear — my face turned completely red. But later my teacher just laughed and said it was sweet. Now I can laugh about it, and it taught me to double-check before I speak.', korean: '한번은 반 전체 앞에서 선생님을 "엄마"라고 불렀어요. 얼굴이 완전히 빨개져서 땅에 꺼지고 싶었죠. 하지만 선생님이 그냥 웃으시면서 다정하다고 하셨어요. 지금은 웃으면서 얘기할 수 있고, 말하기 전에 한 번 더 확인하는 습관이 생겼어요.' },
    ],
    tip: '창피한 순간 묘사 → 당시 감정 → 현재 생각(유머로 승화).',
  },
  {
    id: 'opic-28', level: 'IM', category: '음식', week: 2,
    question: 'Do you like cooking? Why or why not?',
    korean: '요리하는 걸 좋아하세요? 그 이유는요?',
    keyPhrases: ['I enjoy cooking because...', 'My specialty is...', 'Cooking helps me...'],
    sampleAnswers: [
      { level: 'basic', text: 'Yes, I like cooking simple food like fried rice. It is easy and delicious.', korean: '네, 볶음밥 같은간단한한 요리는 좋아해요. 쉽고 맛있거든요.' },
      { level: 'advanced', text: 'I enjoy cooking because it helps me relax after a long day. My specialty is kimchi fried rice — everyone in my family loves it. Cooking also saves money compared to eating out every day.', korean: '하루 종일 피곤했 풀어하는 데 요리가 도움 돼요. 제 시그니처는 김치볶음밥인데, 가족들 모두 좋아해요. 매번 외식하는 것보다 돈도 절약되고요.' },
    ],
    tip: '요리하는 이유(힐링) + 시그니처 요리 + 부가 장점(절약).',
  },
  {
    id: 'opic-29', level: 'IM', category: '쇼핑', week: 2,
    question: 'Tell me about a shopping experience you remember.',
    korean: '기억에 남는 쇼핑 경험에 대해 말해 주세요.',
    keyPhrases: ['I remember when I...', 'It was memorable because...', 'I learned that...'],
    sampleAnswers: [
      { level: 'basic', text: 'I remember buying a birthday gift for my mom. I chose a scarf. She was very happy.', korean: '엄마 생일 선물을 샀던 게 기억나요. 스카프를 골랐는데, 엄마가 많이 좋아하셨어요.' },
      { level: 'advanced', text: 'I remember buying my first laptop with my own money. I compared prices online for two weeks before buying it. It was memorable because it was the first thing I bought with my salary — it felt like a real milestone in my adult life.', korean: '제 월급으로 처음 산 노트북이 기억에 남아요. 구매 전에 2주 동안 가격을 비교했거든요. 사회 생활의 첫 중요한 이정표를 이룬 것 같아서 잊을 수가 없어요.' },
    ],
    tip: '무엇을 샀는지 + 준비 과정(비교) + 왜 특별한지(마일스톤).',
  },
  {
    id: 'opic-30', level: 'IH', category: '스트레스', week: 2,
    question: 'How do you deal with stress from school or work?',
    korean: '학교나 직장에서 오는 스트레스를 어떻게 해소하세요?',
    keyPhrases: ['When I am stressed, I...', 'I find that... helps a lot.', 'Talking to... also helps.'],
    sampleAnswers: [
      { level: 'basic', text: 'When I am stressed, I listen to music or sleep. Talking to my friend also helps.', korean: '스트레스받으면 음악 듣거나 자요. 친구한테 얘기하는 것도 도움 돼요.' },
      { level: 'advanced', text: 'When I am stressed from exams, I make a to-do list first. Breaking big tasks into small ones makes them feel manageable. I also find that a 30-minute walk helps a lot — it clears my head and gives me fresh ideas when I come back.', korean: '시험 stres 가 있을 땐 투두리스트를 먼저 만들어요. 큰 과제를 작은 단위로 나누면 manageable 하게 느껴져요. 30분 산책도 큰 도움 돼요. 머리가 맑아지고 돌아오면 새 아이디어가 떠오르거든요.' },
    ],
    tip: '구체적 방법 2가지(리스트+산책) + 효과까지.',
  },
  {
    id: 'opic-31', level: 'IM', category: '교통', week: 3,
    question: 'How do you usually get around the city?',
    korean: '도시에서 주로 어떻게 다니세요?',
    keyPhrases: ['I 우리를ually take...', 'It takes about...', 'The good thing is...'],
    sampleAnswers: [
      { level: 'basic', text: 'I usually take the subway. It takes about 30 minutes to get to school. The good thing is it is never late.', korean: '주로 지하철 타요. 학교까지 30분 정도 걸려요. 좋은 점은 절대 안 늦는다는 거예요.' },
      { level: 'advanced', text: 'I usually take the subway during rush hour and rent a bike when the weather is nice. The subway takes about 30 minutes, but biking takes 20 and lets me see the city. The good thing about Seoul is the public transportation is so well connected that I really need a car.', korean: '출퇴근 시간엔 지하철, 날씨 좋을 땐 자전거를 빌려 타요. 지하철은 30분, 자전거는 20분 걸리는데 도시 풍경도 볼 수 있죠. 서울의 장점은 대중교통이 워낙 잘 돼 있어서 차가 거의 필요 없다는 거예요.' },
    ],
    tip: '수단 2개 비교(시간/풍경) + 도시의 장점까지.',
  },
  {
    id: 'opic-32', level: 'IH', category: '교통', week: 3,
    question: 'Have you ever been late for something important? What happened?',
    korean: '중요한 일에 늦은 적 있나요? 무슨 일이 있었나요?',
    keyPhrases: ['I was late for...', 'It happened because...', 'Since then, I always...'],
    sampleAnswers: [
      { level: 'basic', text: 'Yes, I was late for an exam once because the bus was slow. I ran to school.', korean: '한번은 버스가 느려서 시험에 늦었어요. 학교까지 뛰어갔죠.' },
      { level: 'advanced', text: 'Yes, I was late for my first job interview because I underestimated the traffic. It happened on a Monday morning, and the subway was packed. I arrived 10 minutes late, but luckily the interviewer was understanding. Since then, I always leave home 30 minutes earlier than I think I need to.', korean: '네, 첫 취업 면접에 늦은 적 있어요. 교통을가볍게 봤봤거든요. 월요일 아침이라 지하철이 만원이라 10분 늦게 도착했는데, 다행히 면접관이 이해해주셨어요. 그 이후로는 always 30분 일찍 나가요.' },
    ],
    tip: '무엇 때문에 늦었는지(원인) + 결과 + 교훈(~이후로 항상).',
  },
  {
    id: 'opic-33', level: 'IM', category: '병원', week: 4,
    question: 'Tell me about a time you went to the hospital.',
    korean: '병원에 갔던 경험에 대해 말해 주세요.',
    keyPhrases: ['I went to the hospital because...', 'The doctor said...', 'After that, I...'],
    sampleAnswers: [
      { level: 'basic', text: 'I went to the hospital last winter because I had a bad cold. The doctor gave me medicine. After that, I felt better in a week.', korean: '지난 겨울에 심한 감기 때문에 병원에 갔어요. 의사 선생님이 약을 주셨어요. 일주일 후 나았어요.' },
      { level: 'advanced', text: 'I went to the hospital last winter because I had a high fever for three days. The doctor said it was the flu and told me to rest and drink lots of water. After that, I make sure to get a flu shot every year and wash my hands often.', korean: '지난 겨울에 사흘 동안 고열이 나서 병원에 갔어요. 독감이라고 하시더니 푹 쉬고 물 많이 마시라고 하셨어요. 그 이후로는 매년 독감 주사를 맞고 손을 자주 씻어요.' },
    ],
    tip: '원인(증상) → 진료 내용 → depuis 교훈(예방).',
  },
  {
    id: 'opic-34', level: 'IH', category: '기억', week: 4,
    question: 'Describe a childhood memory that you still remember.',
    korean: '아직도 기억에 남는 어린 시절 기억을 설명해 주세요.',
    keyPhrases: ['I still remember when...', 'It was special because...', 'Even now, I...'],
    sampleAnswers: [
      { level: 'basic', text: 'I still remember my first day of elementary school. I was nervous but excited. My mom held my hand.', korean: '초등학교 입학날이 아직도 기억나요. 긴장되면서도 신났어요. 엄마가 제 손을 잡아주셨어요.' },
      { level: 'advanced', text: 'I still remember the summer I learned to ride a bike. I fell down many times and cried, but my dad kept encouraging me. When I finally rode without his hands, I felt like I could do anything. Even now, that feeling of accomplishment comes back whenever I face a new challenge.', korean: '자전거 타는 법을 배운 여름이 아직도 생생해요. 여러 번 넘어지고 울었는데 아빠가 계속 용기를 주셨어요. 드디어 아빠 손 없이 탄 순간, 뭐든 할 수 있을 것 같은 기분이 들었죠. 지금도 새로운 도전을 마주할 때마다 그 성취감이 떠올라요.' },
    ],
    tip: '구체적 장면(자전거) + 실패→성공 → 현재 vada 의미까지.',
  },
  {
    id: 'opic-35', level: 'IM', category: '선물', week: 4,
    question: 'What kind of gifts do you like to receive?',
    korean: '어떤 선물을 받으면 좋아하세요?',
    keyPhrases: ['I like receiving...', 'Because it shows that...', 'The best gift I ever received was...'],
    sampleAnswers: [
      { level: 'basic', text: 'I like receiving books. The best gift I ever received was a novel from my friend. I really enjoyed it.', korean: '책 받는 걸 좋아해요. 제일 좋았던 선물은 친구가 준 소설책이에요. 정말 재밌게 읽었어요.' },
      { level: 'advanced', text: 'I like receiving gifts that show the person really thought about me. The best gift I ever received was a handwritten letter from my grandmother on my birthday. It showed she remembered details about my life that even I had forgotten. I keep it in my drawer and read it when I need encouragement.', korean: '저를 진심으로 생각해서 준비한 선물을 좋아해요. 제일 좋았던 선물은 할머니가 생일에 주신 손편지예요. 제가 잊고 있던 제 얘기까지 기억하고 계셨거든요. 서랍에 넣어두고 힘들 때마다 꺼내 읽어요.' },
    ],
    tip: '선물 선호도 + 최고의 선물 + 왜 특별한지(감동 포인트).',
  },
  {
    id: 'opic-36', level: 'IH', category: '미래', week: 4,
    question: 'What are your plans for the future?',
    korean: '앞으로의 계획이 뭐예요?',
    keyPhrases: ['In the near future, I plan to...', 'In the long run, I want to...', 'To achieve this, I am...'],
    sampleAnswers: [
      { level: 'basic', text: 'In the near future, I plan to get a certificate. In the long run, I want to get a good job.', korean: '가까운 미래엔 자격증을 딸 거예요. 길게 보면 좋은 직장을 얻고 싶어요.' },
      { level: 'advanced', text: 'In the near future, I plan to take the Opic test and get at least IM. To achieve this, I am practicing speaking every day with an app. In the long run, I want to work abroad, so I am building both my English and my professional skills at the same time.', korean: '가까운 미래엔 오픽 시험을목표로, 최소 IM 은 받고 싶어요. 이걸 위해 매일 앱으로 말하기 연습을 하고 있어요. 길게 보면 해외에서 일하고 싶은데, 그래서 영어 실력과전문 능력을 동시에 키우고 있어요.' },
    ],
    tip: '단기목표(자격증/오픽) + 장기목표(해외취업) + 현재 노력까지.',
  },
];
