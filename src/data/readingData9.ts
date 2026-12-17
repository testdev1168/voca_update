// 독해 지문 81~90편 — 각 지문당 200~300단어 + 3문항 (직접 작성한 학습용 텍스트)
import { ReadingPassage } from '../types';

export const readingPassages9: ReadingPassage[] = [
  {
    id: 'read-81', level: 'easy', title: 'The Value of Friendship',
    passage: `Friendship is one of the most important parts of life. Good friends make us laugh when we are sad and help us when we are in trouble. Scientists say that people with close friends live longer and healthier lives. This is because friends reduce stress and give us emotional support. A true friend does not need to agree with everything we do. Instead, a true friend tells us the truth kindly. When we make a mistake, a good friend helps us learn from it. That is why friendship is often called a treasure. We cannot buy it, but we can build it with time and care.`,
    koreanSummary: '좋은 친구는 슬플 때 웃게 해주고 어려울 때 도와주며, 친한 친구가 있는 사람은 더 오래 건강하게 산다는 연구 결과가 있다. 진정한 친구는 무조건동의하는 게 아니라 친절하게 진실을 말해주고, 실수에서 배우게 도와준다. 그래서 우정은 보석에 비유된다.',
    questions: [
      { id: 'r81-q1', question: 'According to the passage, why do people with close friends live longer?', options: ['Because they exercise more', 'Because friends reduce stress and give emotional support', 'Because they eat better', 'Because they sleep more'], answerIndex: 1, explanation: '친구가 스트레스를 줄이고 정서적 지지를 해주기 때문이라고 했습니다.' },
      { id: 'r81-q2', question: 'What does a true friend do when we make a mistake?', options: ['They ignore it', 'They laugh at us', 'They help us learn from it', 'They tell everyone'], answerIndex: 2, explanation: '실수에서 배울 수 있게 도와준다고 했습니다.' },
      { id: 'r81-q3', question: 'Why is friendship called a treasure?', options: ['Because it is expensive', 'Because we cannot buy it but can build it with time and care', 'Because it is rare in cities', 'Because it lasts forever automatically'], answerIndex: 1, explanation: '돈으로 살 수 없지만 시간과 정성으로 쌓을 수 있어서 보석이라 불린다고 했습니다.' },
    ],
  },
  {
    id: 'read-82', level: 'easy', title: 'Why We Read Books',
    passage: `Books are windows to other worlds. When we read, we can travel to faraway countries, meet interesting people, and learn new ideas without leaving home. Reading also improves our vocabulary and imagination. Children who read regularly tend to do better in school because reading helps them understand subjects more deeply. Many successful people say that reading changed their lives. Even reading for just thirty minutes a day can make a big difference over a year. That is about 180 hours of reading, which is more than the average person spends watching TV. So pick up a book and start today.`,
    koreanSummary: '책은 다른 세상으로 가는 창문이다. 읽기는 어휘와 상상력을 키워주고, 규칙적으로 읽는 아이들은 성적도 더 좋다. 하루 30분씩만 읽어도 1년에 180시간인데 이는 TV를 보는 평균 시간보다 많다.',
    questions: [
      { id: 'r82-q1', question: 'How does reading help children in school?', options: ['It makes them play more', 'It helps them understand subjects more deeply', 'It helps them watch more TV', 'It makes them sleep more'], answerIndex: 1, explanation: '과목을 더 깊이 이해하는 데 도움이 된다고 했습니다.' },
      { id: 'r82-q2', question: 'How many hours of reading does thirty minutes a day add up to in a year?', options: ['About 30 hours', 'About 100 hours', 'About 180 hours', 'About 365 hours'], answerIndex: 2, explanation: '하루 30분이 1년에 약 180시간이라고 했습니다.' },
      { id: 'r82-q3', question: 'What is the main idea of the passage?', options: ['TV is better than books', 'Reading is a valuable habit that can change our lives', 'Only children should read', 'Books are too expensive'], answerIndex: 1, explanation: '독서가 삶을 바꿀 수 있는 소중한 습관이라는 내용입니다.' },
    ],
  },
  {
    id: 'read-83', level: 'medium', title: 'The Benefits of Walking',
    passage: `Walking is the simplest form of exercise, but its benefits are remarkable. Doctors recommend walking at least thirty minutes a day. Walking strengthens the heart, improves mood, and helps control weight. Unlike running, walking is easy on the knees, so almost anyone can do it. Many people now walk to work or take a walk after dinner. Studies show that people who walk regularly sleep better and think more clearly. Walking outside in nature is even better because fresh air and sunlight reduce stress. You do not need special equipment, just comfortable shoes. Start with a short walk around your neighborhood and gradually increase the time. Your body and mind will thank you.`,
    koreanSummary: '걷기는 가장 단순한 운동이지만 효과가 크다. 하루 30분 이상을 권장하며, 심장 강화, 기분 개선, 체중 조절에 도움 된다. 뛰기보다 무릎에 무리가 적고, 바깥을 걷으면 신선한 공기와 햇빛이 스트레스를 줄여준다. 특별한 장비 없이 편한 신발만 있으면 된다.',
    questions: [
      { id: 'r83-q1', question: 'Why is walking better than running for some people?', options: ['Because it is faster', 'Because it is easy on the knees', 'Because it burns no calories', 'Because it needs special shoes'], answerIndex: 1, explanation: '뛰기보다 무릎에 무리가 적기 때문이라고 했습니다.' },
      { id: 'r83-q2', question: 'According to studies, what do regular walkers experience?', options: ['Worse sleep', 'Better sleep and clearer thinking', 'More stress', 'Weight gain'], answerIndex: 1, explanation: '규칙적으로 걷는 사람은 잠을 더 잘 자고 더 명료하게 생각한다고 했습니다.' },
      { id: 'r83-q3', question: 'What does the author suggest at the end?', options: ['Walk every day for an hour immediately', 'Start with a short walk and gradually increase', 'Buy expensive equipment', 'Stop walking in winter'], answerIndex: 1, explanation: '동네를 짧게 걷는 것부터 시작해 점차 시간을 늘리라고 했습니다.' },
    ],
  },
  {
    id: 'read-84', level: 'medium', title: 'The History of Tea',
    passage: `Tea is one of the oldest drinks in the world. According to legend, tea was discovered in China about five thousand years ago. An emperor was boiling water when leaves from a nearby tree fell into the pot. He tasted the water and found it refreshing. From China, tea spread to other parts of Asia and eventually to Europe in the seventeenth century. At first, tea was very expensive, and only rich people could afford it. Today, tea is the second most popular drink in the world after water. People drink it for its taste, its calming effect, and its health benefits. Different countries have different tea cultures, from Japanese tea ceremonies to British afternoon tea.`,
    koreanSummary: '차는 세계에서 가장 오래된 음료 중 하나로, 약 5천 년 전 중국에서가 끓이던 물에 나뭇잎이 떨어져 우연히 발견됐다는 전설이 있다. 17세기에 유럽으로 퍼졌고 처음엔 부자들만 마실 수 있을 만큼 비쌌다. 물 다음으로 인기 있는 음료이며, 일본의 다도부터 영국의 애프터눈 티까지 나라마다 다른 차 문화가 있다.',
    questions: [
      { id: 'r84-q1', question: 'According to legend, how was tea discovered?', options: ['It was bought from Europe', 'Leaves fell into boiling water by accident', 'It was grown in Japan first', 'It was made from coffee'], answerIndex: 1, explanation: '나뭇잎이 끓는 물에 우연히 떨어져 발견됐다는 전설이 있다고 했습니다.' },
      { id: 'r84-q2', question: 'When did tea reach Europe?', options: ['In the 5th century', 'In the 10th century', 'In the 17th century', 'In the 20th century'], answerIndex: 2, explanation: '17세기에 유럽으로 퍼졌다고 했습니다.' },
      { id: 'r84-q3', question: 'What is the second most popular drink in the world today?', options: ['Coffee', 'Milk', 'Tea', 'Juice'], answerIndex: 2, explanation: '오늘날 물 다음으로 인기 있는 음료는 차라고 했습니다.' },
    ],
  },
  {
    id: 'read-85', level: 'medium', title: 'The Importance of Sleep for Students',
    passage: `Sleep is especially important for students. During sleep, the brain organizes what it learned during the day and stores it in long-term memory. This is why students who get enough sleep usually perform better on tests than those who stay up all night studying. Experts recommend that teenagers sleep eight to ten hours each night. However, many students sacrifice sleep for homework, games, or social media. Lack of sleep makes it harder to focus, remember things, and control emotions. It can also weaken the immune system. To sleep better, students should keep a regular schedule, avoid screens before bed, and keep their rooms dark and quiet. Good sleep is not a waste of time. It is an investment in better learning.`,
    koreanSummary: '수면은 특히에게 중요하다. 수면 중 뇌는 낮에 배운 것을 정리해 장기으로 저장하기 때문에, 밤샘 공부하는 학생보다 충분히 자는 학생이 성적이 더 좋은 많다. 십대는 8~10시간이 권장되지만, 많은 학생이 수면을 포기한다. 수면 부족은 집중력,, 감정을 떨어뜨리고 면역력도 약화시킨다.',
    questions: [
      { id: 'r85-q1', question: 'Why do students who sleep well usually do better on tests?', options: ['Because they watch more TV', 'Because the brain stores what it learned during sleep', 'Because they eat more', 'Because they study less'], answerIndex: 1, explanation: '수면 중에 뇌가 배운 내용을 저장하기 때문이라고 했습니다.' },
      { id: 'r85-q2', question: 'How many hours of sleep do experts recommend for teenagers?', options: ['Four to five', 'Six to seven', 'Eight to ten', 'Twelve to fourteen'], answerIndex: 2, explanation: '십대에게 8~10시간을 권장한다고 했습니다.' },
      { id: 'r85-q3', question: 'What is the author\'s view on sleep for students?', options: ['Sleep is a waste of time', 'Sleep is an investment in better learning', 'Students should sleep less', 'Sleep has no effect on learning'], answerIndex: 1, explanation: '수면은 시간 낭비가 아니라 더 나은 학습을 위한 투자라고 했습니다.' },
    ],
  },
  {
    id: 'read-86', level: 'hard', title: 'How Music Affects the Brain',
    passage: `Music has a powerful effect on the human brain. When we listen to music we enjoy, the brain releases dopamine, a chemical that creates feelings of pleasure. This is why music can improve our mood almost instantly. Studies also show that learning to play an instrument strengthens connections between the left and right sides of the brain, improving memory and coordination. Hospitals use music therapy to help patients reduce pain and anxiety. Even passive listening has benefits: it can lower blood pressure and improve sleep quality. However, not all music affects us in the same way. Fast, loud music can increase stress, while slow, calm music can relax us. That is why many people listen to soft music while studying or sleeping. Music is not just entertainment. It is a tool that can genuinely improve our health and well-being.`,
    koreanSummary: '음악은 뇌에 강력한 영향을 준다. 좋아하는 음악을 들으면 뇌에서 도파민이 분비되어 기분이 좋아진다. 악기를 배우면 좌우 뇌 연결이 강화되어과 이 좋아진다. 음악 요법은 환자의 통증과 불안을 줄이는 데 쓰이며, 차분한 음악은 혈압을 낮추고 수면의 질을 높인다.',
    questions: [
      { id: 'r86-q1', question: 'What chemical does the brain release when we listen to enjoyable music?', options: ['Adrenaline', 'Dopamine', 'Insulin', 'Melatonin'], answerIndex: 1, explanation: '기분 좋은 음악을 들으면 도파민이 분비된다고 했습니다.' },
      { id: 'r86-q2', question: 'What benefit does learning to play an instrument have?', options: ['It weakens memory', 'It strengthens connections between brain hemispheres', 'It increases stress', 'It has no effect on the brain'], answerIndex: 1, explanation: '좌우 뇌 연결을 강화해력과 협응력을 높인다고 했습니다.' },
      { id: 'r86-q3', question: 'According to the passage, what kind of music can increase stress?', options: ['Slow, calm music', 'Soft study music', 'Fast, loud music', 'Classical music only'], answerIndex: 2, explanation: '빠르고 시끄러운 음악은 스트레스를 높일 수 있다고 했습니다.' },
    ],
  },
  {
    id: 'read-87', level: 'hard', title: 'The Rise of Remote Work',
    passage: `Remote work became common after 2020, when the COVID-19 pandemic forced many companies to close their offices. At first, both employers and employees were unsure about working from home. Some people missed the office, while others enjoyed the flexibility. Over time, many companies discovered that remote workers were often more productive because they had fewer interruptions. However, remote work also has challenges. Young employees may find it harder to learn from senior colleagues, and some people feel lonely without daily face-to-face contact. As a result, many companies now use a hybrid model, where employees work from home some days and come to the office on others. Experts predict that remote and hybrid work will remain common even after the pandemic. The workplace of the future will likely be more flexible than the past.`,
    koreanSummary: '재택근무는 2020년 COVID-19 팬데믹으로 보편화됐다. 처음엔 불확실했지만 오히려이 잘 돼 생산성이 높아지는도 많았다. 하지만 주니어 사원이 선배에게 배우기 어렵고 외로움을 느끼는 문제도 있다. 그래서엔 하이브리드 모델이 늘고 있으며, 미래의 직장은보다 유연할 것으로된다.',
    questions: [
      { id: 'r87-q1', question: 'Why did remote work become common after 2020?', options: ['Because companies wanted to save rent', 'Because the COVID-19 pandemic forced offices to close', 'Because employees demanded higher salaries', 'Because technology disappeared'], answerIndex: 1, explanation: '팬데믹으로 회사를 닫게 되면서 재택근무가화됐다고 했습니다.' },
      { id: 'r87-q2', question: 'What challenge do young employees face with remote work?', options: ['They earn less money', 'It is harder to learn from senior colleagues', 'They cannot use computers', 'They work too many hours'], answerIndex: 1, explanation: '주니어 사원이 선배에게 배우기가 더 어려워진다고 했습니다.' },
      { id: 'r87-q3', question: 'What does the author predict about the future workplace?', options: ['Everyone will return to offices full-time', 'The workplace will likely be more flexible than in the past', 'Remote work will disappear completely', 'Offices will become larger'], answerIndex: 1, explanation: '미래의 직장은 과거보다 유연할 것으로했습니다.' },
    ],
  },
  {
    id: 'read-88', level: 'hard', title: 'Why Languages Matter',
    passage: `In a globalized world, knowing more than one language is a great advantage. Language is not just a tool for communication. It also carries culture, history, and ways of thinking. When you learn a new language, you gain a new perspective on the world. For example, some languages have special words for feelings that do not exist in others. Research shows that bilingual people often have better problem-solving skills and memory. They can also switch between tasks more easily. In business, speaking a customer's language builds trust and can lead to better deals. Even for travel, a few words in the local language make trips more enjoyable and safer. You do not need to be perfect to benefit from another language. Even basic skills open doors. In short, every language you learn is an investment in yourself.`,
    koreanSummary: '세계화 시대에 여러 언어를 아는 것은 큰 이점이다. 언어는 소통 도구일 뿐 아니라 문화와 역사, 사고방식을 담고 있다. 새 언어를 배우면 세상을 보는 새로운 시각을 얻는다. 이중언어 사용자는 문제해결력과이 더 좋은 많으며, 비즈니스에서는 고객의 언어로 말하면 신뢰를 얻는다.',
    questions: [
      { id: 'r88-q1', question: 'Besides communication, what does language carry?', options: ['Only sounds', 'Culture, history, and ways of thinking', 'Only grammar rules', 'Nothing extra'], answerIndex: 1, explanation: '문화와 역사, 사고방식을 담고 있다고 했습니다.' },
      { id: 'r88-q2', question: 'What do studies show about bilingual people?', options: ['They have worse memories', 'They often have better problem-solving skills and memory', 'They cannot switch tasks', 'They forget their first language'], answerIndex: 1, explanation: '이중언어 사용자는 문제해결력과이 더 좋은 경우가 많다고 했습니다.' },
      { id: 'r88-q3', question: 'What is the main message of the passage?', options: ['Learning a language is too difficult', 'Every language you learn is an investment in yourself', 'Only perfect speakers benefit from languages', 'Languages do not matter in business'], answerIndex: 1, explanation: '배우는 모든 언어가 자신에 대한 투자라는 핵심입니다.' },
    ],
  },
  {
    id: 'read-89', level: 'easy', title: 'A Day at the Beach',
    passage: `Last summer, my family went to the beach for the first time in three years. The sand was warm, and the sea was a beautiful blue. My little brother built a sandcastle while my sister collected shells. I swam in the waves and felt completely free. At noon, we ate sandwiches under a big umbrella. In the afternoon, we played beach volleyball, and I scored the winning point. When the sun began to set, the sky turned orange and pink. We packed our bags and walked home along the shore, tired but happy. It was a perfect day, and I hope we go again next summer.`,
    koreanSummary: '작년 여름 가족과 3년 만에 바다에 갔다. 모래는 따뜻했고 바다는 아름다운 파랑이었다. 남동생은 모래성을 쌓고 누나는 조개를 주웠다. 일몰에 하늘이 주황빛으로 물들었고, 해변을 따라 걸으며했다. 내년 여름에도 가고 싶다.',
    questions: [
      { id: 'r89-q1', question: 'What did the writer\'s little brother do at the beach?', options: ['He swam in the waves', 'He built a sandcastle', 'He collected shells', 'He played volleyball'], answerIndex: 1, explanation: '남동생은 모래성을 쌓았다고 했습니다.' },
      { id: 'r89-q2', question: 'Who scored the winning point in volleyball?', options: ['The writer\'s sister', 'The writer\'s brother', 'The writer', 'The writer\'s mother'], answerIndex: 2, explanation: '제가 승부를 내는 득점을 넣었다고 했습니다.' },
      { id: 'r89-q3', question: 'How did the writer feel at the end of the day?', options: ['Angry and tired', 'Tired but happy', 'Bored and lonely', 'Excited and nervous'], answerIndex: 1, explanation: '피곤하지만했다고 했습니다.' },
    ],
  },
  {
    id: 'read-90', level: 'medium', title: 'The Power of Small Habits',
    passage: `Big changes often start with small habits. Reading five pages a day adds up to about twenty books a year. Walking ten minutes after dinner improves health more than people expect. Saving a small amount of money each week can build an emergency fund within a year. The key is consistency, not intensity. Many people fail at big goals because they try to change everything at once. Instead, experts recommend starting with a habit so small that it is almost impossible to fail. For example, if you want to exercise more, start with two push-ups a day. Once the habit becomes automatic, you can increase it gradually. Small habits compound over time, just like interest in a bank account. This is why tiny daily actions can lead to remarkable results in the long run.`,
    koreanSummary: '큰 변화는 작은 습관에서 시작된다. 하루 5페이지 독서는 1년에 20권, 식후 10분 산책은 큰 도움, 매주 저축하면 1년 내 비상금이 마련된다. 중요한 건 강도가 아니라이다. 실패하기tje 작은 습관부터 시작해 점차 늘려가면, 복리처럼 시간이 지날수록 큰로 이어진다.',
    questions: [
      { id: 'r90-q1', question: 'How many books can reading five pages a day add up to in a year?', options: ['About five', 'About ten', 'About twenty', 'About fifty'], answerIndex: 2, explanation: '하루 5페이지는 1년에 약 20권이라고 했습니다.' },
      { id: 'r90-q2', question: 'What do experts recommend when starting a new habit?', options: ['Set a huge goal immediately', 'Start with a habit so small it is hard to fail', 'Skip rest days', 'Change everything at once'], answerIndex: 1, explanation: '실패하기 거의 불가능 작은 습관부터 시작하라고 했습니다.' },
      { id: 'r90-q3', question: 'What does the author compare small habits to?', options: ['Bank interest', 'Sports training', 'Cooking recipes', 'Weather changes'], answerIndex: 0, explanation: '작은 습관이 복리처럼 시간이 지나며 불어난다고 비유했습니다.' },
    ],
  },
];
