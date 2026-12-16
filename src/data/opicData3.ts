// 오픽질문 추가 37~48번 (12개) — 8주 로드맵의 5~8주차에 3개씩 추가 배치
import { OpicQuestion } from '../types';

export const opicQuestions3: OpicQuestion[] = [
  {
    id: 'opic-37', level: 'IM', category: '영화', week: 5,
    question: 'Tell me about a movie you watched recently.',
    korean: '최근에 본 영화에 대해 말해 주세요.',
    keyPhrases: ['I watched... recently.', 'The story was about...', 'What I liked most was...'],
    sampleAnswers: [
      { level: 'basic', text: 'I watched an action movie recently. The story was exciting and the actors were great. What I liked most was the ending.', korean: '최근에 액션 영화를 봤어요. 스토리가 재밌고 배우들 연기가 좋았어요. 결말이 제일 좋았어요.' },
      { level: 'advanced', text: 'I watched a Korean drama called "My Liberation Notes" recently. The story was about three friends finding themselves through small everyday moments. What I liked most was how realistic the characters felt — it reminded me of my own friends and our conversations.', korean: '최근에 "나의 해방일지"라는 드라마를 봤어요. 자기를 찾아가는 세 친구 이야긴데, 일상의 작은 순간들을 통해 성장하는 내용이에요. 캐릭터들이 너무 realistic 해서 제 친구들과의 대화가 떠오르더라고요.' },
    ],
    tip: '영화 제목 + 줄거리 한 줄 + 제일 좋았던 점(감상 포인트).',
  },
  {
    id: 'opic-38', level: 'IM', category: '음악', week: 5,
    question: 'Do you have a favorite singer or band?',
    korean: '좋아하는 가수나 밴드가 있나요?',
    keyPhrases: ['My favorite singer is...', 'I like their music because...', 'Their song... reminds me of...'],
    sampleAnswers: [
      { level: 'basic', text: 'My favorite singer is IU. I like her ballads because they are really emotional.', korean: '제일 좋아하는 가수는 아이유예요. 발라드가 감성적이라 좋아요.' },
      { level: 'advanced', text: 'My favorite band is a Korean indie band called 혁오. I like their music because it is calm but has deep lyrics. Their song "Wi-FI" reminds me of late-night walks with my friends — we used to listen to it together every weekend.', korean: '제일 좋아하는 밴드는 인디 밴드 혁오예요. 잔잔한데 가사가 깊어서 좋아요. "와이파이"라는 노래는 친구들과 Late night 산책하던 게 생각나요. 주말마다함께 들었거든요.' },
    ],
    tip: '가수/밴드 + 음악 스타일 + 연결된 추억(노래 하나 언급).',
  },
  {
    id: 'opic-39', level: 'IH', category: '변화', week: 5,
    question: 'How has your neighborhood changed over the years?',
    korean: '동네가 세월이 지나면서 어떻게변한 것 같으세요?',
    keyPhrases: ['My neighborhood has changed a lot.', 'Before, there was... but now...', 'I think the biggest change is...'],
    sampleAnswers: [
      { level: 'basic', text: 'My neighborhood has changed a lot. Before, there were many small shops. Now there are big cafes and apartments.', korean: '동네가 많이 변했어요. 예전엔 작은 가게가 많았는데, 지금은 큰 카페와 아파트가 많아요.' },
      { level: 'advanced', text: 'My neighborhood has changed dramatically. Before, it was a quiet residential area with small family restaurants. Now it is full of franchise cafes and new apartment complexes. I think the biggest change is that rent has gone up so much that many of my childhood friends had to move away. It makes me a little sad, but I understand it is the price of development.', korean: '동네가 극적으로변했 있어요. 예전엔 조용한 주택가에 동네 식당이 많았는데, 지금은 프랜차이즈 카페와 신축 아파트뿐이에요. 제 생각에 가장 큰 변화는 집세가 너무 올라서 어릴 적 친구들이 많이 이사 갔다는 거예요. 슬프긴 하지만 발전의 대가라는 건 이해해요.' },
    ],
    tip: '예전 모습 vs 지금 모습 비교 + 개인적인 감상(슬픔/이해)까지.',
  },
  {
    id: 'opic-40', level: 'IM', category: '건강', week: 6,
    question: 'What do you do to stay healthy?',
    korean: '건강을 위해 평소에 뭐 하세요?',
    keyPhrases: ['To stay healthy, I...', 'I try to... every day.', 'I also make sure to...'],
    sampleAnswers: [
      { level: 'basic', text: 'To stay healthy, I drink a lot of water and sleep early. I also try to walk 30 minutes a day.', korean: '건강하려면 물을 많이 마시고 일찍 자요. 하루 30분은 꼭 걸으려고 해요.' },
      { level: 'advanced', text: 'To stay healthy, I try to keep a regular routine — I wake up at the same time, eat three balanced meals, and exercise at least three times a week. I also make sure to stretch before bed because it helps me sleep better. Lately, I have been trying to drink less coffee.', korean: '건강을 위해 규칙적인생활을 하려고 해요. 같은 시간에 일어나고, 균형 잡힌 식사 세 끼, 주 3회 이상 운동해요. 자기 전에 스트레칭도 하는데, 잠을 더 잘 자게 되더라고요. 요즘엔 커피를 줄이려고 하고 있어요.' },
    ],
    tip: '루틴(수면/식사/운동) +최근에 바꾼 습관(커피 줄이기)까지.',
  },
  {
    id: 'opic-41', level: 'IH', category: '규칙', week: 6,
    question: 'Are there any rules at your school or workplace that you think 정말 unfair?',
    korean: '학교나 직장에서 불공평하다고 생각하는 규칙이 있나요?',
    keyPhrases: ['One rule I find unfair is...', 'I understand why it exists, but...', 'A better rule would be...'],
    sampleAnswers: [
      { level: 'basic', text: 'One rule I find unfair is that we cannot use our phones during lunch. I understand why, but sometimes I need my phone.', korean: '점심시간에 핸드폰 못 쓰는 규칙이 불공평하다고 느껴요. 왜 그런지 알지만, 가끔 핸드폰이 필요하거든요.' },
      { level: 'advanced', text: 'One rule I find unfair is the strict dress code at my school. I understand why it exists — to keep students focused — but it also limits how we express ourselves. A better rule would be to allow casual clothes on Fridays, which would boost morale without affecting studies.', korean: '학교의 엄격한 복장 규정이 불공평하다고 생각해요. 학생들이집중하게 하려는 건 알지만,동시에 나들의자기표현도 제한하잖아요. 금요일만 캐주얼을 허용하는 게 더 나을 것 같아요. 공부에 영향 없이사기만 높일 수 있을 테니까요.' },
    ],
    tip: '불공평한 규칙 + 이해는 하지만~ + 대안 제시. 양보 구조가 IH.',
  },
  {
    id: 'opic-42', level: 'IH', category: '기술', week: 6,
    question: 'Do you think smartphones make our lives better or worse?',
    korean: '스마트폰이 우리 삶을 더 좋게 만드는지, 나쁘게 만드는지 어떻게 생각하세요?',
    keyPhrases: ['On the positive side...', 'On the negative side...', 'Overall, I think... because...'],
    sampleAnswers: [
      { level: 'basic', text: 'I think smartphones make life better because we can find information quickly. But sometimes we use them too much.', korean: '정보를 빨리 찾을 수 있어서 삶이 더 좋아졌다고 생각해요. 하지만 너무 많이 쓰는 게 문제죠.' },
      { level: 'advanced', text: 'On the positive side, smartphones give us instant access to information, navigation, and keep us connected with family abroad. On the negative side, they can be addictive and hurt our sleep if we use them before bed. Overall, I think they make our lives better, but only if we use them mindfully — I set app limits on my phone for this reason.', korean: '긍정적인 면에선 정보 접근, 내비게이션,해외 가족과의연결이 쉬워졌잖아요. 부정적인 면은 중독될 수 있고, 자기 전에 쓰면 잠에 방해되죠. Overall 로는 삶을 더 좋게 한다고 보지만, 현명하게 써야 해요. 그래서 핸드폰 앱 사용 시간 제한을 걸어놨답니다.' },
    ],
    tip: '긍정/부정 양면 + 결론 + 나만의 대책(앱 제한).',
  },
  {
    id: 'opic-43', level: 'IM', category: '명절', week: 7,
    question: 'How do you usually spend holidays like Chuseok or Lunar New Year?',
    korean: '추석이나 설날 같은 명절은 주로 어떻게 보내세요?',
    keyPhrases: ['During the holidays, I 우리를ually...', 'We gather at...', 'My favorite part is...'],
    sampleAnswers: [
      { level: 'basic', text: 'During Chuseok, I usually visit my grandparents with my family. We eat songpyeon and talk a lot. My favorite part is eating together.', korean: '추석엔 보통 가족과 할머니 댁에 가요. 송편 먹고 얘기도 많이 해요. 다 같이 밥 먹는 게 제일 좋아요.' },
      { level: 'advanced', text: 'During Chuseok, my whole extended family gathers at my grandmother\'s house in the countryside. We make songpyeon together in the morning and play traditional games in the afternoon. My favorite part is the evening, when all the adults sit outside and talk under the stars while the kids run around — it feels like a completely different world from busy city life.', korean: '추석이면 친가 식구들이전일부 시골 할머니 댁에 모여요. 아침엔 송편을함께 빚고, 오후엔 윷놀이 같은 전통 게임을 해요. 제일 좋은 건 저녁이에요. 어른들이 마당에 앉아 별 아래서 얘기하고 아이들이 뛰어노는 모습이, 바쁜 도시 생활과 완전히 다른 세상 같거든요.' },
    ],
    tip: '명절 루틴(음식/게임) + 구체적인 장면(저녁 마당 풍경).',
  },
  {
    id: 'opic-44', level: 'IM', category: '날씨', week: 7,
    question: 'What is the weather like in your hometown?',
    korean: '고향 날씨는 어떤가요?',
    keyPhrases: ['My hometown has four seasons.', 'Summers 정말... and winters 정말...', 'I like... because...'],
    sampleAnswers: [
      { level: 'basic', text: 'My hometown is Busan. Summers are hot and humid, and winters are mild. I like it because I can go to the beach in summer.', korean: '부산이에요. 여름은 덥고 습하고 겨울은 온화해요. 여름에 해수욕장 갈 수 있어서 좋아요.' },
      { level: 'advanced', text: 'My hometown is Busan, a coastal city. Summers are really hot and humid with sudden rain showers, and winters are really mild compared to Seoul. What I like most is that even in winter, I can walk along the beach with a cup of coffee — the sea wind makes the cold feel fresh rather than harsh.', korean: '부산은 해안 도시예요. 여름엔 덥고 습하고 소나기가 자주 오고, 겨울은 서울보다 온화해요. 제일 좋은 건 겨울에도 해변을 따라 커피 한 잔 들고 걸을 수 있다는 거예요. 바닷바람 덕분에 추위가 매섭게 느껴지기보다는 오히려 상쾌하거든요.' },
    ],
    tip: '기후 특징(여름/겨울) + 바다에 접한 도시만의 매력(겨울 해변).',
  },
  {
    id: 'opic-45', level: 'IH', category: '비교', week: 7,
    question: 'Do you prefer living in the city or the countryside? Why?',
    korean: '도시와 시골 중 어디에 사는 게 더 좋은 것 같으세요?',
    keyPhrases: ['I would prefer...', 'Cities offer... but the countryside offers...', 'For me, ... matters more because...'],
    sampleAnswers: [
      { level: 'basic', text: 'I prefer the city because there are more things to do. But the countryside is quieter.', korean: '도시가 더 좋아요. 할 게 많으니까요. 하지만 시골은 조용하죠.' },
      { level: 'advanced', text: 'I would prefer the city, but only a city with good parks. Cities offer jobs, culture, and convenience, but the countryside offers peace and clean air. For me, career opportunities matter more right now because I am young and want to build my career first. Maybe when I retire, I will move to the countryside.', korean: '저는 도시를 선호하는데, 공원이 잘 된 도시요. 도시는 일자리와 문화, 편의를 주지만 시골은 평화와 맑은 공기를 주잖아요. 지금은 젊고 경력을 쌓고 싶어서 일자리가 중요한 것 같아요. 아마 은퇴할 때쯤 시골로 이사할 것 같아요.' },
    ],
    tip: '양쪽 장단점 비교 + 자신의 가치관(경력 우선) + 미래 계획까지.',
  },
  {
    id: 'opic-46', level: 'IM', category: '취미', week: 8,
    question: 'What hobby would you like to try in the future?',
    korean: '앞으로 도전해 보고 싶은 취미가 있나요?',
    keyPhrases: ['I would like to try...', 'It looks...', 'I think it would be... because...'],
    sampleAnswers: [
      { level: 'basic', text: 'I would like to try painting. It looks fun and relaxing. I think it would help me express my feelings.', korean: '그림 그려보고 싶어요. 재밌고 힐링될 것 같아요. 제 감정을 표현하는 데 도움 될 것 같거든요.' },
      { level: 'advanced', text: 'I would like to try rock climbing. It looks challenging, but that is exactly why I want to do it — I want to overcome my fear of heights. I think it would teach me that discomfort is where growth happens, both physically and mentally.', korean: '클라이밍을 해보고 싶어요. 어려워 보이지만, 바로 그래서 도전하고 싶어요 — 높은 곳에 대한 두려움을 극복하고 싶거든요. 불편한 곳에서 성장이 일어난다는 걸 몸과 마음으로 배울 수 있을 것 같아요.' },
    ],
    tip: '새 취미 + 겉보기 인상 + 진짜 이유(두려움 극복/성장).',
  },
  {
    id: 'opic-47', level: 'IH', category: '조언', week: 8,
    question: 'What is the best advice you have ever received?',
    korean: '지금까지 받은 조언 중 가장 좋았던 건 뭐예요?',
    keyPhrases: ['The best advice I received was...', 'It was from...', 'It changed me because...'],
    sampleAnswers: [
      { level: 'basic', text: 'The best advice was "never give up" from my dad. It changed me because I became stronger.', korean: '아빠한테 들은 "포기하지 마라"가 최고였어요. 덕분에 더 강해졌어요.' },
      { level: 'advanced', text: 'The best advice I received was from my mentor at work: "Don\'t wait until you feel ready — readiness comes from action, not the other way around." At the time, I was putting off a big presentation because I felt unprepared. His words changed me because I finally started, and that experience taught me more than any preparation could have.', korean: '직장 멘토가 해준 "준비됐다고 느껴질 때까지 기다리지 마라. 준비는 행동에서 나오는 거지, 반대가 아니야"라는 조언이 최고였어요. 그땐 큰 프레젠테이션을 준비가 안 됐다고 미루고 있었는데, 그 말 덕분에 시작하게 됐고, 그 경험이 어떤 준비보다 더 많이 가르쳐줬어요.' },
    ],
    tip: '조언 원문 인용 + 누가 줬는지 + 내 인생에 미친 변화(구체적 경험).',
  },
  {
    id: 'opic-48', level: 'IH', category: '종합', week: 8,
    question: 'If you could change one thing about your daily life, what would it be?',
    korean: '일상에서 하나만 바꿀 수 있다면 뭘 바꾸고 싶으세요?',
    keyPhrases: ['If I could change one thing...', 'Right now, I spend too much time...', 'I would change it because...'],
    sampleAnswers: [
      { level: 'basic', text: 'If I could change one thing, I would wake up earlier. Right now I wake up late and rush in the morning.', korean: '하나 바꿀 수 있다면 아침에 더 일찍 일어나고 싶어요. 지금은 늦게 일어나서 아침마다 바쁘거든요.' },
      { level: 'advanced', text: 'If I could change one thing, I would stop checking my phone first thing in the morning. Right now, I spend the first 30 minutes of my day scrolling, and it makes the whole day feel reactive instead of intentional. I would replace it with reading or stretching, because I have noticed that how I start the morning sets the tone for everything else.', korean: '하나 바꿀 수 있다면 아침에 눈 뜨자마자 핸드폰 보부터 그만두고 싶어요. 지금은 아침 30분을 스크롤하면서 보내는데, 하루 종일 수동적으로 끌려다니는 기분이 들거든요. 대신 책을 읽거나스트레칭으로 바꾸려고 해요. 아침을 어떻게 시작하느냐가 하루 전체의 톤을 결정하는 것 같더라고요.' },
    ],
    tip: '바꾸고 싶은 습관(핸드폰) + 현재 문제점 + 대안 + 영향력까지.',
  },
];
