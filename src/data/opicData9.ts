// 오픽 질문 추가 139~168번 (30개) — 8주 로드맵 전 주차에 걸쳐 추가 배치
import { OpicQuestion } from '../types';

export const opicQuestions9: OpicQuestion[] = [
  { id: 'opic-139', level: 'IM', category: '자기소개', week: 1, question: 'What do you usually do in the morning?', korean: '아침에는 보통 뭐 하나요?', keyPhrases: ['In the morning, I usually...', 'First I...', 'Then I...'], sampleAnswers: [
    { level: 'basic', text: 'In the morning, I usually eat breakfast and check my phone. Then I go to school.', korean: '아침엔 보통 밥 먹고 핸드폰 봐요. 그다음에 가요.' },
    { level: 'advanced', text: 'In the morning, I usually start with stretching and a glass of water, then I check my schedule. I try not to look at my phone until after breakfast.', korean: '아침엔Pane에서 스트레칭하고 물 한 잔 마시는 걸로 시작해요. 그다음 오늘 일정을 확인하죠. 아침 먹기 전까지는 핸드폰 안 보려고 해요.' },
  ], tip: '순서대로 아침 루틴을 말하면 자연스럽습니다.' },
  { id: 'opic-140', level: 'IH', category: '습관', week: 1, question: 'Tell me about a habit you would like to change.', korean: '바꾸고 싶은 습관에 대해 말해 주세요.', keyPhrases: ['I want to change...', 'It is bad because...', 'I am trying to...'], sampleAnswers: [
    { level: 'basic', text: 'I want to change my habit of staying up late. It is bad because I am tired in the morning. I am trying to sleep before midnight.', korean: '늦게 자는 습관을 바꾸고 싶어요. 아침에 피곤하니까요. 자정 전에 자려고 해요.' },
    { level: 'advanced', text: 'I want to change my habit of checking my phone first thing in the morning. It is bad because it makes me rush the whole day. I am trying to read for ten minutes before touching my phone.', korean: '아침에 눈 뜨자마자 핸드폰 보는 습관을 바꾸고 싶어요. 하루 종일 허둥대게 되니까요. 핸드폰 만지기 전에 10분이라도 책을 읽으려고 해요.' },
  ], tip: '습관 + 안 좋은 점 + 바꾸려는 노력.' },
  { id: 'opic-141', level: 'IM', category: '장소', week: 2, question: 'Describe your favorite place in your hometown.', korean: '고향에서 가장 좋아하는 장소를 설명해 주세요.', keyPhrases: ['My favorite place is...', 'It is special because...', 'I go there when...'], sampleAnswers: [
    { level: 'basic', text: 'My favorite place is a river park. It is special because it is quiet. I go there when I want to relax.', korean: '강변 공원이요. 조용해서 좋아요. 쉬고 싶을 때 가요.' },
    { level: 'advanced', text: 'My favorite place in my hometown is a small river park near my old school. It is special because the cherry blossoms are beautiful there in spring. I go there whenever I need to clear my head.', korean: '고향에서 제일 좋아하는 곳은 모교 근처의 작은 강변 공원이에요. 봄이면 벚꽃이 예뻐서해요. 머리를 식히고 싶을 때마다 가요.' },
  ], tip: '장소 + 특별한 이유 + 방문 타이.' },
  { id: 'opic-142', level: 'IH', category: '사람', week: 2, question: 'Who do you go to when you need advice? Why?', korean: '조언이 필요할 때 누구에게 가나요? 왜요?', keyPhrases: ['I usually go to...', 'I trust them because...', 'They always...'], sampleAnswers: [
    { level: 'basic', text: 'I usually go to my older sister. I trust her because she is wise. She always gives good advice.', korean: '보통 누나한테 가요. 현명해서 믿어요. 항상 좋은 조언을 해줘요.' },
    { level: 'advanced', text: 'I usually go to my older sister when I need advice. I trust her because she has faced similar problems and overcome them. She always listens carefully before judging.', korean: '조언이 필요하면 보통 누나한테 가요.비슷한 문제를 겪고 이겨낸 적이 있어서 믿어요. всегда 먼저 잘 들어주고 섣불리 판단하지 않아요.' },
  ], tip: '누구에게 + 신뢰 이유(구체적) + 그 사람의 장점.' },
  { id: 'opic-143', level: 'IM', category: '음식', week: 3, question: 'Do you prefer eating at home or eating out? Why?', korean: '집밥과 외식 중 선호하나요? 왜요?', keyPhrases: ['I prefer...', 'It is better because...', 'But sometimes I...'], sampleAnswers: [
    { level: 'basic', text: 'I prefer eating at home because it is healthier and cheaper. But sometimes I eat out with friends.', korean: '건강하고 싸서 집밥을 선호해요. 하지만 가끔 친구들이랑 외식해요.' },
    { level: 'advanced', text: 'I prefer eating at home because home-cooked food is healthier and I can control the taste. But sometimes I eat out when I am too tired to cook.', korean: '집밥이 건강하고 맛을 조절할 수 있어서 집밥을 선호해요. 하지만 너무 피곤해서 요리하기 싫을 땐 외식해요.' },
  ], tip: '선호 + 이유 + 예외 상황.' },
  { id: 'opic-144', level: 'IH', category: '여행', week: 3, question: 'Tell me about the most interesting place you have visited.', korean: '방문했던 곳 중 가장 흥미로웠던 곳을 말해 주세요.', keyPhrases: ['The most interesting place was...', 'What I liked most was...', 'I learned that...'], sampleAnswers: [
    { level: 'basic', text: 'The most interesting place was Busan. What I liked most was the beach at night. I learned that Korea has many beautiful cities.', korean: '부산이요. 밤 바다가 제일 좋았어요. 한국에 아름다운 도시가 많다는 걸 알았어요.' },
    { level: 'advanced', text: 'The most interesting place I have visited was Busan. What I liked most was walking along the beach at night with the city lights. I learned that Korea has many beautiful cities, not just Seoul.', korean: '제가 가본 곳 중 가장 흥미로웠던 곳은 부산이에요. 밤에 도시 불빛을 보며 해변을 걷는 게 제일 좋았죠. 서울 말고도 아름다운 도시가 많다는 걸 알게 됐어요.' },
  ], tip: '장소 + 제일 좋았던 장면 + 배운 점.' },
  { id: 'opic-145', level: 'IM', category: '영화/드라마', week: 4, question: 'What was the last movie you watched? Did you like it?', korean: '최근에 본 영화는였나요? 재미있었나요?', keyPhrases: ['The last movie I watched was...', 'I liked it because...', 'The story was about...'], sampleAnswers: [
    { level: 'basic', text: 'The last movie I watched was a Korean comedy. I liked it because it was funny. The story was about friends.', korean: '최근에 본 건 한국 코미디 영화예요. 웃겨서 좋았어요. 친구들 이야기였어요.' },
    { level: 'advanced', text: 'The last movie I watched was a Korean comedy about a group of friends starting a business. I liked it because the jokes felt natural. The story was about friendship and failure.', korean: '최근에 본 건 친구들이 창업하는 내용의 한국 코미디였어요. 유머가 자연스러워서 좋았어요. 우정과 실패에 관한 이야기였죠.' },
  ], tip: '영화 제목/내용 + 좋았던 이유.' },
  { id: 'opic-146', level: 'IH', category: '변화', week: 4, question: 'How has your school or workplace changed recently?', korean: '학교나 직장이 최근에 어떻게했나요?', keyPhrases: ['Recently, ... changed', 'For example...', 'As a result...'], sampleAnswers: [
    { level: 'basic', text: 'Recently, my school added a new library. For example, there are more computers now. As a result, students study there more.', korean: '최근에에 새 도서관이 생겼어요. 컴퓨터도 더 많아졌고요. 그래서 학생들이 거기서 더 공부해요.' },
    { level: 'advanced', text: 'Recently, my school opened a new digital library. For example, students can now borrow e-books on their phones. As a result, more students use the library than before.', korean: '최근에에 디지털 도서관이 새로 열렸어요. 이제 학생들이 핸드폰으로 전자책을 빌릴 수 있게 됐죠. 덕분에 예전보다 도서관을 이용하는 학생이 늘었어요.' },
  ], tip: '변화 내용 + 구체적 예 + 그 결과.' },
  { id: 'opic-147', level: 'IM', category: '취미', week: 5, question: 'How did you get interested in your hobby?', korean: '취미에 어떻게 관심을 갖게 됐나요?', keyPhrases: ['I got interested in... when...', 'At first I...', 'Now I...'], sampleAnswers: [
    { level: 'basic', text: 'I got interested in photography when I traveled last year. At first I just took pictures with my phone. Now I study it seriously.', korean: '작년에 여행 갔을 때 사진에 관심 생겼어요. 처음엔 핸드폰으로만 찍었는데은 진지하게 공부해요.' },
    { level: 'advanced', text: 'I got interested in photography when I traveled with my father last year. At first I just took pictures with my phone, but my father taught me about light. Now I go out every weekend to practice.', korean: '작년 아버지랑 여행 갔을 때 사진에 관심이 생겼어요. 처음엔 핸드폰으로만 찍었는데, 아버지가 빛에 대해 가르쳐주셨어요.은 주말마다 연습하러 나가요.' },
  ], tip: '계기(언제/무엇으로) → 처음과 지금 비교.' },
  { id: 'opic-148', level: 'IH', category: '사람', week: 5, question: 'Describe someone who helped you during a difficult time.', korean: '힘들 때 도와준 사람을 묘사해 주세요.', keyPhrases: ['... helped me when...', 'What they did was...', 'Thanks to them...'], sampleAnswers: [
    { level: 'basic', text: 'My teacher helped me when I failed the exam. What she did was encourage me. Thanks to her, I tried again.', korean: '시험에 떨어졌을 때 선생님이 도와주셨어요. 용기를 북돋아 주셨어요. 덕분에 다시 도전했어요.' },
    { level: 'advanced', text: 'My homeroom teacher helped me during my hardest semester. What she did was sit with me and make a study plan together. Thanks to her, I not only passed but also regained my confidence.', korean: '가장 힘들었던 학기에 담임 선생님이 도와주셨어요. 저와 함께학습 계획을 짜주신 거예요. 덕분에 합격했을 뿐 아니라 자신감도 되찾았어요.' },
  ], tip: '누가 + 언제 + 무엇을 했는지 + 결과.' },
  { id: 'opic-149', level: 'IM', category: '일/직업', week: 6, question: 'What do you think is important in a good workplace?', korean: '좋은에서 중요한 건?', keyPhrases: ['I think... is important', 'For example...', 'It helps workers...'], sampleAnswers: [
    { level: 'basic', text: 'I think good communication is important. For example, team meetings help everyone. It helps workers understand each other.', korean: '소통이 중요하다고 생각해요. 팀 회의 같은 걸요. 구성원끼리 서로 이해하는 데 도움 돼요.' },
    { level: 'advanced', text: 'I think mutual respect is the most important in a good workplace. For example, listening to junior colleagues matters as much as listening to managers. It helps workers feel valued and stay motivated.', korean: '좋은 직장에서 가장 중요한 건 서로 존중하는 거라고 생각해요. 신입 사원의도 팀장만큼 귀 기울여야 하는 것처럼요. 덕분에 구성원들이 존중받는다고 느끼고 동기부여가 돼요.' },
  ], tip: '가장 중요한 것 + 구체적 예 + 효과.' },
  { id: 'opic-150', level: 'IH', category: '기술', week: 6, question: 'Do you think smartphones are good or bad for students? Why?', korean: '스마트폰이 학생에게 좋다고 생각하나요 나쁘다고 생각하나요?', keyPhrases: ['I think they are...', 'On one hand...', 'On the other hand...'], sampleAnswers: [
    { level: 'basic', text: 'I think they are good because students can learn online. But they can be bad because students get distracted.', korean: '온라인으로 배울 수 있어서 좋다고 생각해요. 하지만 산만해질 수 있어서 나쁠 때도요.' },
    { level: 'advanced', text: 'I think smartphones are a tool: good or bad depending on use. On one hand, they give access to great learning apps. On the other hand, notifications constantly distract students. The key is self-control.', korean: '스마트폰은 쓰기 나름인 도구라고 생각해요. 한편으론 훌륭한 학습 앱에 접근할 수 있지만, 다른 한편으론 알림이 학생들을 계속 산만하게 하죠. 핵심은 자기 절제예요.' },
  ], tip: '양면을 다 말하고 균형 잡힌.' },
  { id: 'opic-151', level: 'IM', category: '건강', week: 7, question: 'What is the best way to relax after a hard day?', korean: '힘든 하루 끝에 휴식하는 najlepszy 방법은?', keyPhrases: ['I relax by...', 'It works because...', 'I also...'], sampleAnswers: [
    { level: 'basic', text: 'I relax by listening to music. It works because music calms me down. I also take a warm shower.', korean: '음악 들으면서 쉬어요. 마음이 편안해져서요. 따뜻한 샤워도 해요.' },
    { level: 'advanced', text: 'I relax by listening to music while taking a walk. It works because moving my body releases stress. I also call my family, because hearing their voices makes me feel safe.', korean: '산책하면서 음악 듣는 걸로 쉬어요. 몸을 움직이면 스트레스가 풀려서요. 가족한테 전화도 해요. 목소리를 들으면 마음이 편하거든요.' },
  ], tip: '구체적 휴식법 2가지 + 각각의 효과.' },
  { id: 'opic-152', level: 'IH', category: '환경', week: 7, question: 'What can individuals do to protect the environment?', korean: '개인이을 보호하기 위해 할 수 있나요?', keyPhrases: ['Individuals can...', 'For example...', 'If everyone...'], sampleAnswers: [
    { level: 'basic', text: 'Individuals can use less plastic. For example, we can bring our own cups. If everyone did this, trash would decrease.', korean: '개인이 플라스틱을 덜 쓸 수 있어요. eigene 텀블러를고 다니는 것처럼요. 다들 이렇게 하면 쓰레기가 줄 거예요.' },
    { level: 'advanced', text: 'Individuals can reduce single-use plastic. For example, bringing a reusable cup and bag helps a lot. If everyone made this small habit, the amount of trash would drop dramatically.', korean: '개인이 일회용 플라스틱 사용을 줄일 수 있어요. 텀블러와 장바구니를 다니는 것만 해도 많이 도움 돼요. 다들 이런 작은 습관을 들이면 쓰레기 양이 크게 줄 거예요.' },
  ], tip: '개인의 실천법 + 예시 + collective 효과.' },
  { id: 'opic-153', level: 'IM', category: '가족', week: 8, question: 'How do you usually spend time with your family?', korean: '가족과How 시간을 보내나요?', keyPhrases: ['We usually...', 'For example...', 'It makes me feel...'], sampleAnswers: [
    { level: 'basic', text: 'We usually eat dinner together. For example, on Sundays we cook together. It makes me feel happy.', korean: '보통 저녁을 같이 먹어요. 일요일엔 함께 요리하기도 해요.한 기분이 들어요.' },
    { level: 'advanced', text: 'We usually have dinner together every evening. For example, on Sundays we cook a new dish together and talk about our week. It makes me feel close to them.', korean: '보통 매일 저녁을 함께 먹어요. 일요일엔 새 요리를 함께 만들어 보며 한 주 이야기도 나누고요. 덕분에 가족과 가깝게 느껴져요.' },
  ], tip: '함께 하는 활동 + 구체적 예시 + 감정.' },
  { id: 'opic-154', level: 'IH', category: '가치관', week: 8, question: 'What do you think is the key to success?', korean: '의 열쇠는?', keyPhrases: ['I believe... is the key', 'Because...', 'For example...'], sampleAnswers: [
    { level: 'basic', text: 'I believe effort is the key to success. Because nothing happens without trying. For example, I study every day.', korean: '노력이의 열쇠라고 생각해요. 시도하지 않으면 아무것도 안 되니까요. 저도 매일 공부하잖아요.' },
    { level: 'advanced', text: 'I believe persistence is the key to success. Because talent alone cannot overcome failure. For example, many successful people failed many times before they succeeded.', korean: '인내가 성공의 열쇠라고 생각해요. 재능만으로는 실패를 이겨낼 수 없으니까요. 성공한 사람들도 성공하기 전에 여러 번 실패한 경우가 많잖아요.' },
  ], tip: '핵심 가치 + 이유 + 실제 예시.' },
  { id: 'opic-155', level: 'IM', category: '계절', week: 1, question: 'What do you usually do in summer?', korean: '여름에는 보통 하나요?', keyPhrases: ['In summer, I...', 'I especially like...', 'Because...'], sampleAnswers: [
    { level: 'basic', text: 'In summer, I go swimming. I especially like eating watermelon. Because it is cool and sweet.', korean: '여름엔 수영 가요. 수박 먹는 걸 제일 좋아해요. 시원하고 달아서요.' },
    { level: 'advanced', text: 'In summer, I go swimming with my friends and eat cold noodles. I especially like evening walks by the river. Because the wind feels nice after a hot day.', korean: '여름엔 친구들과 수영 가고 시원한 냉면 먹어요. 저녁에 강변을 걷는 걸 제일 좋아해요. 더운 날 시원한 바람이 기분 좋거든요.' },
  ], tip: '여름 활동 + 좋아하는 것 + 이유.' },
  { id: 'opic-156', level: 'IH', category: '도전', week: 2, question: 'Tell me about something new you tried recently.', korean: '최근에 새로 해본 것에 대해 말해 주세요.', keyPhrases: ['Recently I tried...', 'It was challenging because...', 'But I learned...'], sampleAnswers: [
    { level: 'basic', text: 'Recently I tried cooking pasta. It was challenging because I burned it at first. But I learned to control the heat.', korean: '최근에 파스타 요리를 해봤어요. 처음엔 태워서 힘들었는데, 불 조절을 배웠어요.' },
    { level: 'advanced', text: 'Recently I tried cooking pasta for my family. It was challenging because I had never used an oven before. But I learned to control the temperature, and now my family asks for it every weekend.', korean: '최근에 가족을 위해 파스타를 요리해 봤어요. 오븐을 처음 써봐서 어려웠는데, 온도 조절을 배웠더니은 주말마다 해달라고 해요.' },
  ], tip: '새로 한 것 + 어려웠던 점 + 배운 것/결과.' },
  { id: 'opic-157', level: 'IM', category: '쇼핑', week: 3, question: 'What do you usually buy when you go shopping?', korean: '쇼핑 가면 보통를 사나요?', keyPhrases: ['I usually buy...', 'Because...', 'Recently I bought...'], sampleAnswers: [
    { level: 'basic', text: 'I usually buy clothes because I like fashion. Recently I bought a jacket.', korean: '패션을 좋아해서 옷을 자주 사요. 최근엔 재킷을 샀어요.' },
    { level: 'advanced', text: 'I usually buy books and stationery because I like studying. Recently I bought a planner to organize my schedule better.', korean: '공부를 좋아해서 책과 문구를 자주 사요. 최근엔 일정을 정리하려고 다이어리를 샀어요.' },
  ], tip: '보통 사는 것 + attre 이유 + 최근 구매.' },
  { id: 'opic-158', level: 'IH', category: '추억', week: 4, question: 'What is a gift you received that you still remember?', korean: '받았던 선물 중 아직도 기억에 남는 게 있나요?', keyPhrases: ['The gift I remember is...', 'I received it when...', 'I still keep it because...'], sampleAnswers: [
    { level: 'basic', text: 'I remember a watch from my dad. I got it on my birthday. I still wear it because it means a lot.', korean: '아빠가 주신 시계가 기억나요. 생일에 받았어요. 소중해서 아직도 차요.' },
    { level: 'advanced', text: 'I remember a handwritten letter from my best friend on graduation day. I still keep it in my drawer because her words gave me courage during hard times.', korean: '식 날 절친이 손편지를 줬는데 아직도 기억나요. 서랍에 간직하고 있어요. 힘들 때 그 말이 큰 용기가 됐거든요.' },
  ], tip: '선물 + 언제 받았는지 + 지금도 간직하는 이유.' },
  { id: 'opic-159', level: 'IM', category: '스트레스', week: 5, question: 'When do you usually feel the most stressed?', korean: '언제 가장 스트레스를 받나요?', keyPhrases: ['I feel stressed when...', 'For example...', 'To deal with it, I...'], sampleAnswers: [
    { level: 'basic', text: 'I feel stressed when I have many exams. For example, during exam week. To deal with it, I exercise.', korean: '시험이 많을 때요. 시험 기간 같은 때요. 풀려면 운동해요.' },
    { level: 'advanced', text: 'I feel the most stressed right before exams, when everything piles up. For example, last semester I had three projects and two exams in one week. To deal with it, I make a list and do one thing at a time.', korean: '모든 게 한꺼번에 쏟아질 때, 직전이 제일 스트레스받아요. 예를 들어 지난 학기에 프로젝트 세 개와 두 개가 한 주에 몰렸거든요. 그럴 땐 목록을 만들어서 하나씩 처리해요.' },
  ], tip: '스트레스 상황 + 구체적 예 + 대처법.' },
  { id: 'opic-160', level: 'IH', category: '목표', week: 6, question: 'What is something you want to achieve this year?', korean: '올해 이루고 싶은 것이 있나요?', keyPhrases: ['This year, I want to...', 'I will...', 'I hope to...'], sampleAnswers: [
    { level: 'basic', text: 'This year, I want to read more books. I will read one book every month. I hope to become a better reader.', korean: '올해는 책을 더 많이 읽고 싶어요. 한 달에 한 권씩 읽을 거예요. 더 나은 독자가 되고 싶어요.' },
    { level: 'advanced', text: 'This year, I want to build a habit of reading before bed. I will read twenty pages every night and write a short note. I hope it will improve my vocabulary and sleep.', korean: '올해는 자기 전에 책 읽는 습관을 들이고 싶어요. 매일 밤 20페이지씩 읽고 짧은를 적을 거예요. 어휘도 늘고 잠도 더 잘 올 것 같아요.' },
  ], tip: '올해 + 구체적 실행 계획 + 기대 효과.' },
  { id: 'opic-161', level: 'IM', category: '자기소개', week: 7, question: 'What are your strengths and weaknesses?', korean: '장점과 단점은?', keyPhrases: ['My strength is...', 'My weakness is...', 'I am working on...'], sampleAnswers: [
    { level: 'basic', text: 'My strength is that I am patient. My weakness is that I am shy. I am working on speaking more.', korean: '장점은 인내심이 많다는 거예요. 단점은 부끄러움을 많이 탄다는 거고요. 말을 더 잘 하려고 노력해요.' },
    { level: 'advanced', text: 'My strength is that I stay calm under pressure. My weakness is that I overthink small things. I am working on it by writing down my worries and choosing the important ones.', korean: '장점은 압박 속에서도 침착하다는 점이에요. 단점은 사소한 일도 과도하게 생각하는 거예요. 걱정을 적어 보고 중요한 것만 선택하려고 해요.' },
  ], tip: '장점 1개 + 단점 1개 + 극복 노력.' },
  { id: 'opic-162', level: 'IH', category: '경험', week: 8, question: 'Tell me about a time you had to make a difficult decision.', korean: '어려운 결정을 내려야 했던 때를 말해 주세요.', keyPhrases: ['I had to decide...', 'It was difficult because...', 'In the end, I...'], sampleAnswers: [
    { level: 'basic', text: 'I had to decide my major. It was difficult because I liked many subjects. In the end, I chose computer science.', korean: '전공을해야 했어요. 여러 과목을 좋아해서 어려웠는데, 결국 컴퓨터공학을 선택했어요.' },
    { level: 'advanced', text: 'I had to decide whether to study abroad. It was difficult because my family needed me at home. In the end, I chose to stay and study here, but I promised to visit them often. It was the right choice.', korean: '유학을 갈지 말지 결정해야 했어요. 가족이 제 옆에 있어 줬으면 해서 어려웠는데, 여기서 공부하기로 했어요. 대신 자주 찾아뵙기로 약속했죠. 옳은 선택이었어요.' },
  ], tip: '결정 내용 + 어려웠던 이유 + 최종 선택 +.' },
  { id: 'opic-163', level: 'IM', category: '음식', week: 1, question: 'What food do you dislike? Why?', korean: '싫어하는 음식이 있나요? 왜요?', keyPhrases: ['I dislike...', 'Because...', 'However...'], sampleAnswers: [
    { level: 'basic', text: 'I dislike mushrooms because of the texture. However, I eat them in soup.', korean: '버섯을 싫어해요. 식감 때문이에요. 하지만 국에는 넣어 먹어요.' },
    { level: 'advanced', text: 'I dislike mushrooms because of their texture and smell. However, I eat them when they are cooked in soup, because the flavor becomes mild.', korean: '버섯은 식감과 냄새 때문에 싫어해요. 하지만 국에 넣으면 맛이 순해져서 먹어요.' },
  ], tip: '싫어하는 음식 + 이유 + 예외.' },
  { id: 'opic-164', level: 'IH', category: '여행', week: 2, question: 'If you could travel anywhere for free, where would you go?', korean: '공짜로 여행 갈 수 있다면 어디에 가고 싶으세요?', keyPhrases: ['I would go to...', 'Because...', 'I want to...'], sampleAnswers: [
    { level: 'basic', text: 'I would go to Japan. Because I want to see Mount Fuji and eat sushi. I want to walk in Tokyo too.', korean: '일본에 가고 싶어요. 후지산 보고 초밥 먹고 싶어서요. 도쿄도 걸어 보고 싶고요.' },
    { level: 'advanced', text: 'I would go to Japan, especially Kyoto in autumn. Because I want to see the temples and maple leaves. I also want to try authentic ramen there.', korean: '일본, 특히 가을의에 가고 싶어요. 절과 단풍을 보고 싶어서요. 진짜 라멘도 먹어 보고 싶고요.' },
  ], tip: '가고 싶은 곳 + 구체적 이유 2가지.' },
  { id: 'opic-165', level: 'IM', category: '영화/드라마', week: 3, question: 'Do you prefer watching movies at home or in theaters?', korean: '영화를 집에서 볼래요, 영화관에서 볼래요?', keyPhrases: ['I prefer...', 'Because...', 'But...'], sampleAnswers: [
    { level: 'basic', text: 'I prefer theaters because the screen is big. But at home I can pause anytime.', korean: '화면이 커서 영화관을 선호해요. 하지만 집에선 멈출 수 있잖아요.' },
    { level: 'advanced', text: 'I prefer theaters for the big screen and sound. But I watch at home when I want to relax with snacks and pause whenever I want.', korean: '큰 화면과 사운드 때문에 영화관을 선호해요. 하지만 간식 먹으면서 쉴 수 있는 집도 좋아서, 편하게 보고 싶을 땐 집에서 봐요.' },
  ], tip: '선호 + 이유 + 다른 선택의 장점.' },
  { id: 'opic-166', level: 'IH', category: '변화', week: 4, question: 'How do you think cities will change in the future?', korean: '미래에 도시가할 것 같으세요?', keyPhrases: ['I think cities will...', 'For example...', 'It will be...'], sampleAnswers: [
    { level: 'basic', text: 'I think cities will have more electric cars. For example, fewer gas cars. It will be cleaner.', korean: '전기차가 더 많아질 것 같아요. 기름차가 줄어들고요. 더 깨끗해지겠죠.' },
    { level: 'advanced', text: 'I think cities will become greener with more electric cars and rooftop gardens. For example, Seoul is already planting trees on buildings. It will be cleaner and cooler in summer.', korean: '전기차와 옥상 정원이 늘면서 도시가 더 친환경적으로할 것 같아요. 서울도 벌써 건물에 나무를 심고 있잖아요. 여름에 더 깨끗하고 시원해지겠죠.' },
  ], tip: '미래 + 예시 + 기대 효과.' },
  { id: 'opic-167', level: 'IM', category: '취미', week: 5, question: 'What hobby do you spend the most time on?', korean: '가장 시간을 많이 쓰는 취미는?', keyPhrases: ['I spend the most time on...', 'Because...', 'I usually...'], sampleAnswers: [
    { level: 'basic', text: 'I spend the most time on playing games. Because it is fun and relaxing. I usually play for an hour after dinner.', korean: '게임에 시간을 제일 많이 써요. 재밌고 stres 풀려서요. 보통 저녁 먹고 한 시간쯤 해요.' },
    { level: 'advanced', text: 'I spend the most time on playing online games with my friends. Because it is the best way to relax together after class. I usually play for about an hour after dinner.', korean: '친구들과 하는 온라인 게임에 시간을 제일 많이 써요. 수업 끝나고 함께 쉬기 의 방법이라서요. 보통 저녁 먹고 한 시간쯤 해요.' },
  ], tip: '취미 + 이유 + 얼마나 하는지.' },
  { id: 'opic-168', level: 'IH', category: '목표', week: 6, question: 'What do you hope to be doing ten years from now?', korean: '10년 후에는 하고 있을 것 같으세요?', keyPhrases: ['Ten years from now, I hope to...', 'I want to...', 'It would be great if...'], sampleAnswers: [
    { level: 'basic', text: 'Ten years from now, I hope to be working at a good company. I want to travel a lot. It would be great if I could speak English well.', korean: '10년 후엔 좋은 회사에서 일하고 있을 것 같아요. 여행도 많이 다니고 싶고요. 영어를 잘하게 되면 좋겠어요.' },
    { level: 'advanced', text: 'Ten years from now, I hope to be working on projects that help people, like educational technology. I want to live near my family. It would be great if I could work while traveling a little.', korean: '10년 후에는 교육 기술처럼 사람들에게 도움 되는 일을 하고 있을 것 같아요. 가족 근처에서 살고 싶고요. 약간 여행하면서 일할 수 있다면일 것 같아요.' },
  ], tip: '10년 후 모습 + 것 + 소원.' },
];
