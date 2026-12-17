// 오픽 질문 추가 119~138번 (20개) — 8주 로드맵 전 주차에 걸쳐 추가 배치
import { OpicQuestion } from '../types';

export const opicQuestions8: OpicQuestion[] = [
  { id: 'opic-119', level: 'IM', category: '자기소개', week: 1, question: 'What do you usually do on weekends?', korean: '주말에는 보통 뭐 하나요?', keyPhrases: ['On weekends, I usually...', 'Sometimes I...', 'I try to...'], sampleAnswers: [
    { level: 'basic', text: 'On weekends, I usually sleep late and meet my friends. We eat together and talk a lot.', korean: '주말엔 보통 늦잠 자고 친구들을 만나요. 같이 밥 먹고 얘기 많이 해요.' },
    { level: 'advanced', text: 'On weekends, I usually recharge by doing things I love. Sometimes I go hiking, and sometimes I just stay home and read. I try to keep at least one day completely free from plans.', korean: '주말엔 보통 제가 좋아하는 일로 재충전해요. 어떤 땐 등산 가고, 어떤 땐 집에서 책만 읽어요. 적어도 하루는 계획 없이 완전히 쉬려고 해요.' },
  ], tip: '평소 습관 + 가끔 하는 일 + 나만의 원칙 하나를 덧붙이세요.' },
  { id: 'opic-120', level: 'IH', category: '경험', week: 1, question: 'Tell me about a time you failed at something. How did you handle it?', korean: '무언가에 실패했던 경험에 대해 말해 주세요. 어떻게 대처했나요?', keyPhrases: ['I failed when...', 'At first I felt...', 'But I decided to...'], sampleAnswers: [
    { level: 'basic', text: 'I failed a test last year. I was sad, but I studied harder and passed the next one.', korean: '작년에에 떨어졌어요. 속상했지만 더 열심히 공부해서 다음엔 합격했어요.' },
    { level: 'advanced', text: 'I once failed an important job interview. At first I felt like everything was over, but I asked for feedback and realized I needed to practice more. I spent a month preparing with a friend, and I got the job the second time.', korean: '중요한 취업 면접에 한 번 떨어진 적이 있어요. 처음엔 모든 게 끝난 것 같았는데, 피드백을 요청해보니 연습이 더 필요하다는 걸 알았죠. 한 달 동안 친구와 준비해서 두 번째에 합격했어요.' },
  ], tip: '실패 → 당시 감정 → 극복 과정 → 배운 점 순서로.' },
  { id: 'opic-121', level: 'IM', category: '음식', week: 2, question: 'What is your favorite food? Why do you like it?', korean: '가장 좋아하는 음식은 무엇인가요? 왜 좋아하나요?', keyPhrases: ['My favorite food is...', 'I like it because...', 'It reminds me of...'], sampleAnswers: [
    { level: 'basic', text: 'My favorite food is kimchi stew. I like it because it is spicy and warm.', korean: '김치찌개를 제일 좋아해요. 맵고 따뜻해서 좋아요.' },
    { level: 'advanced', text: 'My favorite food is my grandmother\'s kimchi stew. I like it not only because it is spicy and warm, but because it reminds me of her kitchen every time I eat it.', korean: '할머니가 끓여주시던 김치찌개를 제일 좋아해요. 맵고 따뜻한 것도 좋지만, 먹을 때마다 할머니 부엌이 떠올라서예요.' },
  ], tip: '음식 + 맛/냄새 + 연결된 추억까지 말하면 점수가 올라갑니다.' },
  { id: 'opic-122', level: 'IH', category: '여행', week: 2, question: 'Describe a trip you took that you remember well.', korean: '잘 기억에 남는 여행에 대해 설명해 주세요.', keyPhrases: ['I went to...', 'The best part was...', 'I still remember...'], sampleAnswers: [
    { level: 'basic', text: 'I went to Jeju Island with my family. The best part was the sea. I still remember the blue water.', korean: '가족과 제주도에 갔어요. 바다가 제일 좋았어요. 아직도 파란 바다가 기억나요.' },
    { level: 'advanced', text: 'I once went to Jeju Island alone for three days. The best part was riding a bike along the coast at sunset. I still remember the sound of the waves and the smell of the sea.', korean: '한번 혼자 3일간 제주도를 갔어요. 일몰에 해안을 자전거로 달리던 게 제일 좋았죠. 파도 소리와 바다 냄새가 아직도 생생해요.' },
  ], tip: '장소 + 구체적 장면(시각/소리/냄새) + 지금도 남은 인상.' },
  { id: 'opic-123', level: 'IM', category: '영화/드라마', week: 3, question: 'Do you like watching movies? What kind do you prefer?', korean: '영화 보는 거 좋아하나요? 어떤 종류를 선호하나요?', keyPhrases: ['I like watching...', 'My favorite genre is...', 'I prefer... because...'], sampleAnswers: [
    { level: 'basic', text: 'Yes, I like watching movies. My favorite genre is comedy because it makes me laugh.', korean: '네, 영화 보는 거 좋아해요. 코미디가 웃겨서 좋아요.' },
    { level: 'advanced', text: 'Yes, I am a big movie fan. I prefer dramas that deal with real human relationships, because I can learn a lot about people from them. Comedy is fun, but dramas stay with me longer.', korean: '네, 영화광이에요. 저는 실제 인간관계를 다루는 드라마를 선호해요. 사람에 대해 많이 배울 수 있거든요. 코미디도 재밌지만 드라마는 더 오래 남아요.' },
  ], tip: '장르 + 선호 이유 + 다른 장르와 비교.' },
  { id: 'opic-124', level: 'IH', category: '변화', week: 3, question: 'How has your neighborhood changed over the years?', korean: '동네가 세월이 흐르면서 어떻게했나요?', keyPhrases: ['When I was a child...', 'Now it is...', 'The biggest change is...'], sampleAnswers: [
    { level: 'basic', text: 'When I was a child, there were many small shops. Now there are big apartment buildings. The biggest change is the buildings.', korean: '어릴 땐 작은 가게가 많았는데 지금은 큰 아파트 단지가 많아요. 건물이 가장 많이 바뀌었어요.' },
    { level: 'advanced', text: 'When I was a child, my neighborhood was full of small family shops and kids playing outside. Now it is dominated by high-rise apartments and delivery apps. The biggest change is that people rarely talk to their neighbors anymore.', korean: '어릴 땐 작은 가족 가게와 밖에서 노는 아이들로 가득했는데, 지금은 고층 아파트와 배달 앱이 지배적이에요. 가장 큰 변화는 이웃끼리 거의 인사를 안 한다는 거예요.' },
  ], tip: '과거 모습 → 현재 모습 → 가장 큰 변화 순으로.' },
  { id: 'opic-125', level: 'IM', category: '취미', week: 4, question: 'What hobby would you like to try in the future?', korean: '앞으로 어떤 취미를 가져보고 싶으세요?', keyPhrases: ['I would like to try...', 'I have always wanted to...', 'I think it would be...'], sampleAnswers: [
    { level: 'basic', text: 'I would like to try playing the guitar. I have always wanted to play a song by myself.', korean: '기타를 배워보고 싶어요. 그냥 혼자서 노래 한 곡 연주해 보고 싶었거든요.' },
    { level: 'advanced', text: 'I would like to try scuba diving. I have always wanted to see the underwater world with my own eyes. I think it would be amazing and peaceful at the same time.', korean: '스쿠버 다이빙을 해보고 싶어요. 평생 눈으로 직접 바다 속을 보고 싶었거든요. 멋지면서도 평화로울 것 같아요.' },
  ], tip: '취미 + 예전부터 원했던 이유 + 기대감.' },
  { id: 'opic-126', level: 'IH', category: '사람', week: 4, question: 'Describe a friend who has had a big influence on you.', korean: '당신에게 큰 영향을 준 친구를 묘사해 주세요.', keyPhrases: ['My friend...', 'He/She changed me because...', 'Thanks to him/her, I...'], sampleAnswers: [
    { level: 'basic', text: 'My best friend changed me because he is always positive. Thanks to him, I try to be positive too.', korean: '제 best 친구가 저를 바꿨는데, 걔가 항상 긍정적이라서요. 덕분에 저도 긍정적으로 되려고 해요.' },
    { level: 'advanced', text: 'My best friend Minho has had a big influence on me. He changed me because he always listens first and gives honest advice. Thanks to him, I learned to think before I speak.', korean: '제 절친 민호가 저에게 큰 영향을 줬어요. 그는 항상 먼저 들어주고 솔직한 조언을 해줘서 저를 바꿨죠. 덕분에 말하기 전에 생각하는 습관이 생겼어요.' },
  ], tip: '친구 소개 + 구체적 성격/행동 + 나에게 미친 변화.' },
  { id: 'opic-127', level: 'IM', category: '일/직업', week: 5, question: 'What job do you want to have in the future? Why?', korean: '앞으로 어떤 직업을 갖고 싶으세요? 왜요?', keyPhrases: ['I want to be...', 'It is because...', 'I think it would let me...'], sampleAnswers: [
    { level: 'basic', text: 'I want to be a teacher because I like helping children learn.', korean: '아이들 가르치는 걸 좋아해서 선생님이 되고 싶어요.' },
    { level: 'advanced', text: 'I want to be a UX designer because I enjoy solving problems that make people\'s lives easier. I think it would let me combine creativity with technology.', korean: '사람들의 삶을 편하게 만드는 문제를 풀고 싶어서 UX 디자이너가 되고 싶어요. 창의성과 기술을 합칠 수 있을 것 같거든요.' },
  ], tip: '직업 + 하고 싶은 이유 + 그 직업의 매력.' },
  { id: 'opic-128', level: 'IH', category: '기술', week: 5, question: 'How has technology changed your daily life?', korean: '기술이 일상을 어떻게 바꿨나요?', keyPhrases: ['Before, I used to...', 'Now I can...', 'The biggest difference is...'], sampleAnswers: [
    { level: 'basic', text: 'Before, I had to go to the bank. Now I can do everything on my phone. The biggest difference is convenience.', korean: '예전엔 은행에 가야 했는데 휴대폰으로 다 돼요. 제일 큰 차이는 편의성이에요.' },
    { level: 'advanced', text: 'Before, I used to spend hours looking for information in libraries. Now I can find answers in seconds on my phone. The biggest difference is speed, but I sometimes miss the feeling of reading a real book.', korean: '예전엔 도서관에서 정보를 찾느라 몇 시간을 보냈는데,은 휴대폰으로 몇 초 만에 답을 찾아요. 가장 큰 차이는 속도인데, 가끔은 실제 책을 읽던 느낌이 그립기도 해요.' },
  ], tip: '과거와 비교 + 긍정적/부정적 측면 하나씩.' },
  { id: 'opic-129', level: 'IM', category: '건강', week: 6, question: 'What do you do to stay healthy?', korean: '건강을 위해 무엇을 하나요?', keyPhrases: ['I try to...', 'It helps me...', 'I also...'], sampleAnswers: [
    { level: 'basic', text: 'I try to exercise every morning. It helps me feel fresh. I also eat vegetables every day.', korean: '매일 아침 운동하려고 해요. 상쾌해지는 데 도움이 돼요. 채소도 매일 먹어요.' },
    { level: 'advanced', text: 'I try to keep a regular routine: morning walks, home-cooked meals, and enough sleep. It helps me stay focused during the day. I also meet friends often, because laughing with them is good for my mental health.', korean: '아침 산책, 집밥, 충분한 수면 같은 규칙적인 루틴을 지키려 해요. 낮에 집중하는 데 도움이 돼요. 친구들도 자주 만나요. 그들과 웃는 게 정신 건강에 좋거든요.' },
  ], tip: '구체적 습관 2~3가지 + 각각의 효과.' },
  { id: 'opic-130', level: 'IH', category: '환경', week: 6, question: 'What environmental problem worries you most? Why?', korean: '가장 걱정되는 환경 문제는 무엇인가요? 왜요?', keyPhrases: ['I am most worried about...', 'It is serious because...', 'We should...'], sampleAnswers: [
    { level: 'basic', text: 'I am most worried about plastic waste. It is serious because it harms animals in the ocean. We should use less plastic.', korean: '플라스틱 쓰레기가 제일 걱정돼요. 바다 동물을 해치니까 심각해요. 플라스틱을 덜 써야 해요.' },
    { level: 'advanced', text: 'I am most worried about fine dust air pollution. It is serious because it affects everyone\'s lungs, especially children and the elderly. We should reduce car use and plant more trees in cities.', korean: '미세먼지 대기 오염이 가장 걱정돼요. 특히 어린이와 노약자의 폐에을 주니까 심각하죠. 차 이용을 줄이고 도시에 나무를 더 심어야 해요.' },
  ], tip: '문제 + 왜 심각한지(구체적 근거) +  할 수 있는 일.' },
  { id: 'opic-131', level: 'IM', category: '가족', week: 7, question: 'How often do you contact your family? How?', korean: '가족과 얼마나 자주 연락하나요? 어떻게 하나요?', keyPhrases: ['I contact them...', 'We usually...', 'It keeps us close.'], sampleAnswers: [
    { level: 'basic', text: 'I call my parents every Sunday. We usually talk for about an hour. It keeps us close.', korean: '일요일마다 부모님께 전화해요. 보통 한 시간쯤 통화해요. 덕분에 가까이 지내요.' },
    { level: 'advanced', text: 'I video-call my parents every Sunday evening. We usually talk for about an hour while I cook dinner. It keeps us close even though we live far apart.', korean: '일요일 저녁마다 부모님과 화상 통화를 해요. 보통 저녁을면서 한 시간쯤 얘기해요. 멀리 살아도 덕분에 가까이 느껴져요.' },
  ], tip: '연락 빈도 + 방법 +family에 미친 효과.' },
  { id: 'opic-132', level: 'IH', category: '가치관', week: 7, question: 'What is the most important value in your life? Why?', korean: '인생에서 가장 중요한 가치는 무엇인가요? 왜요?', keyPhrases: ['The most important value for me is...', 'It matters because...', 'It guides me when...'], sampleAnswers: [
    { level: 'basic', text: 'Honesty is the most important value for me. It matters because trust is the base of every relationship.', korean: '저에겐 정직이 가장 중요해요. 모든 관계의 기본이 신뢰라서 중요하죠.' },
    { level: 'advanced', text: 'Honesty is the most important value in my life. It matters because trust is the foundation of every relationship, and once it breaks, it is hard to rebuild. It guides me especially when telling the truth is difficult.', korean: '정직이 제 인생에서 가장 중요한 가치예요. 신뢰가 모든 관계의라서 중요하고, 한 번 깨지면 회복하기 어려우니까요. especially 진실을 말하기 어려울 때 저를 이끌어줘요.' },
  ], tip: '가치 + 왜 중요한지(실제 경험 연결) + 언제 발휘되는지.' },
  { id: 'opic-133', level: 'IM', category: '계절', week: 8, question: 'Which season do you like best? What do you do in that season?', korean: '어떤 계절을 가장 좋아하나요? 그 계절에 뭐 하나요?', keyPhrases: ['I like... best because...', 'In that season, I...', 'It makes me feel...'], sampleAnswers: [
    { level: 'basic', text: 'I like fall best because the weather is cool. In fall, I go hiking with my friends. It makes me feel happy.', korean: '날씨가 선선해서 가을을 제일 좋아해요. 가을엔 친구들과 등산 가요. 기분이 좋아져요.' },
    { level: 'advanced', text: 'I like fall best because the air is crisp and the colors are beautiful. In that season, I go hiking every weekend and read books in cafés. It makes me feel calm and grateful.', korean: '공기가 상쾌하고 단풍이 아름다워서 가을을 제일 좋아해요. 그 계절엔 주말마다 등산하고 카페에서 책을 읽어요. 평온하면서도 감사한 기분이 들어요.' },
  ], tip: '계절 + 날씨 이유 + 그 계절의 + 감정.' },
  { id: 'opic-134', level: 'IH', category: '도전', week: 8, question: 'Tell me about a challenge you overcame recently.', korean: '최근에 극복한 도전에 대해 말해 주세요.', keyPhrases: ['I faced...', 'It was hard because...', 'I overcame it by...'], sampleAnswers: [
    { level: 'basic', text: 'I faced a hard exam last month. It was hard because I had no time. I overcame it by making a study plan.', korean: '지난달에 어려운 시험이 있었어요. 시간이 없어서 힘들었는데, 계획을 세워서 극복했어요.' },
    { level: 'advanced', text: 'Recently I faced a big challenge at work: a project failed because of a mistake I made. It was hard because I felt ashamed. I overcame it by admitting the mistake and asking my team for help. We fixed it together.', korean: '최근에 제가 한 실수 때문에 프로젝트가 실패하는 큰 도전을 겪었어요. 창피해서 힘들었는데, 실수를 인정하고 팀에 도움을 요청해서 극복했죠. 다 같이 해결했어요.' },
  ], tip: '도전 내용 + 왜 어려웠는지 + 극복 방법 + 결과/배운 점.' },
  { id: 'opic-135', level: 'IM', category: '쇼핑', week: 2, question: 'Do you prefer shopping online or in stores? Why?', korean: '온라인 쇼핑과 매장 쇼핑 중 무엇을 선호하나요? 왜요?', keyPhrases: ['I prefer...', 'It is better because...', 'However, I also...'], sampleAnswers: [
    { level: 'basic', text: 'I prefer shopping online because it is convenient. However, I like stores when I want to try clothes on.', korean: '편해서 쇼핑을 선호해요. 하지만 옷은 입어보려고 매장도 가요.' },
    { level: 'advanced', text: 'I prefer online shopping for most things because I can compare prices easily and save time. However, for clothes or gifts, I go to stores, because I want to see and touch them first.', korean: '대부분의 물건은 가격 비교가 쉽고 시간이 절약돼서 온라인을 선호해요. 하지만 옷이나 선물은 직접 보고 만져보고 싶어서 매장에 가요.' },
  ], tip: '선호 방식 + 이유 + 예외 상황까지 말하면 자연스러워요.' },
  { id: 'opic-136', level: 'IH', category: '추억', week: 5, question: 'What is your happiest childhood memory?', korean: '가장했던 어린 시절 추억은 무엇인가요?', keyPhrases: ['My happiest memory is...', 'I felt happy because...', 'I still remember...'], sampleAnswers: [
    { level: 'basic', text: 'My happiest memory is a family trip to the beach. I felt happy because we played in the water all day.', korean: '가족과 바다에 간 여행이 가장한 추억이에요. 하루 종일 물놀이를 해서했어요.' },
    { level: 'advanced', text: 'My happiest childhood memory is a summer trip to the beach with my family. I felt happy because we played in the water all day and ate watermelon at sunset. I still remember the taste of that watermelon.', korean: '가족과 바다에 갔던 여름 여행이 가장한 추억이에요. 하루 종일 물놀이하고 일몰에 수박을 먹어서했죠. 그 수박 맛이 아직도 기억나요.' },
  ], tip: '장면 + 그때 + 구체적 디테일(맛/소리/냄새).' },
  { id: 'opic-137', level: 'IM', category: '스트레스', week: 6, question: 'What do you do when you feel stressed?', korean: '스트레스받을 때 어떻게 하나요?', keyPhrases: ['When I feel stressed, I...', 'It helps me because...', 'I also...'], sampleAnswers: [
    { level: 'basic', text: 'When I feel stressed, I listen to music. It helps me relax. I also talk to my friends.', korean: '스트레스받으면 음악을 들어요. 긴장이 풀려요. 친구한테 얘기하기도 해요.' },
    { level: 'advanced', text: 'When I feel stressed, I go for a long walk without my phone. It helps me clear my head. I also write down what is bothering me, because putting it into words makes it feel smaller.', korean: '스트레스받을 땐 휴대폰 없이 오래 걸어요. 머리가 맑아져요. another 고민거리를 종이에 적기도 해요. 말로 쓰면 훨씬 가벼워지거든요.' },
  ], tip: '대처법 2가지 + 각각.' },
  { id: 'opic-138', level: 'IH', category: '목표', week: 8, question: 'What is your goal for next year? How will you achieve it?', korean: '내년? 어떻게 달성할 건가요?', keyPhrases: ['My goal is to...', 'I will...', 'I plan to... every...'], sampleAnswers: [
    { level: 'basic', text: 'My goal is to exercise regularly. I will go to the gym three times a week.', korean: '규칙적으로 운동하는 게예요. 일주일에 세 번 헬스장에 갈 거예요.' },
    { level: 'advanced', text: 'My goal for next year is to read thirty books. I plan to read one book every two weeks and write a short review, so I actually remember what I read.', korean: '내년 목표는 책 서른 권 읽기예요. 격주로 한 권씩 읽고 짧은 후기를 쓸 계획이라, 읽은 내용이 진짜 기억에 남도록요.' },
  ], tip: '구체적 목표(수치) + 실행 계획 + 점검 방법.' },
];
