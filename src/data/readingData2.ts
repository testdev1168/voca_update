// 독해 지문 추가 11~20편 (10편)
import { ReadingPassage } from '../types';

export const readingPassages2: ReadingPassage[] = [
  {
    id: 'read-11', level: 'easy', title: 'The Little Bakery',
    passage: `On Maple Street, there is a small bakery called "The Golden Crumb." Every morning at five, the baker, Mr. Kim, arrives and starts making bread. By seven, the shop smells like fresh bread and cinnamon. People line up outside before the doors open. Mr. Kim knows most of his customers by name. He always saves the last muffin for the little girl who comes with her grandmother. "She is my good luck charm," he says with a smile. The bakery is small, but it is the heart of the neighborhood. When Mr. Kim retired last year, hundreds of people came to say thank you. Now his daughter runs the shop, and the same smell welcomes everyone every morning.`,
    koreanSummary: '메이플 거리의 작은 빵집 "황금부스러기"는 매일 아침 5시 김 사장님이 빵을 굽기 시작한다. 7시면 빵과 시나몬 향이 가득하고 손님들이 줄을 선다. 작년 사장님이 은퇴하자 수백 명이 감사 인사를 하러 왔고,지금은 딸이 가게를 물려받아 운영한다.',
    questions: [
      { id: 'r11-q1', question: 'What time does Mr. Kim start baking?', options: ['At four', 'At five', 'At six', 'At seven'], answerIndex: 1, explanation: '매일 아침 5시("at five")에 빵을 만들기 시작한다고 했습니다.' },
      { id: 'r11-q2', question: 'Who runs the bakery now?', options: ['Mr. Kim\'s son', 'Mr. Kim\'s daughter', 'A new baker', 'The grandmother'], answerIndex: 1, explanation: '딸(his daughter)이 가게를 운영한다고 했습니다.' },
      { id: 'r11-q3', question: 'Why is the bakery important to the neighborhood?', options: ['It is very big', 'It is expensive', 'It is the heart of the neighborhood', 'It is open 24 hours'], answerIndex: 2, explanation: '"the heart of the neighborhood"라고 했습니다.' },
    ],
  },
  {
    id: 'read-12', level: 'easy', title: 'The Tortoise and the H정말',
    passage: `A hare was once boasting about how fast he could run. "I am the fastest animal in the forest," he said. A tortoise heard him and said, "Let's race." The hare laughed, but he agreed. On the day of the race, the hare ran very fast and soon was far ahead. He thought, "I have plenty of time," so he lay down under a tree and fell asleep. The tortoise kept walking slowly but steadily. When the tortoise passed the sleeping hare, the hare woke up too late. The tortoise crossed the finish line first. The hare learned that slow and steady wins the race.`,
    koreanSummary: '토끼가 („나는 숲에서 가장 빠르다")고 자랑하자 거북이가 경주를 도전했다. 토끼는 빨리 뛰다가 („시간이 많다`)고 나무 아래서 잠이 들었고, 거북이는 천천히 꾸준히 걸어 마침내 결승선을 먼저 통과했다. 교훈: „느리지만 꾸준한 것이 이긴다."',
    questions: [
      { id: 'r12-q1', question: 'Why did the hare fall asleep?', options: ['He was tired from running', 'He thought he had plenty of time', 'The tortoise told him to sleep', 'It was very hot'], answerIndex: 1, explanation: '„시간이 plenty 있다"고 생각해서 잠들었다고 했습니다.' },
      { id: 'r12-q2', question: 'Who won the race?', options: ['The hare', 'The tortoise', 'They tied', 'No one'], answerIndex: 1, explanation: '거북이가 먼저 결승선을 통과해 이겼습니다.' },
      { id: 'r12-q3', question: 'What is the lesson of the story?', options: ['Fast animals always win', 'Sleep is important', 'Slow and steady wins the race', 'Never race a tortoise'], answerIndex: 2, explanation: '마지막 문장에 교훈이명시되어 있습니다.' },
    ],
  },
  {
    id: 'read-13', level: 'medium', title: 'The Power of Reading',
    passage: `Reading is one of the most powerful habits a person can develop. When we read, we enter other people's minds and travel to other times and places without moving from our chair. Studies show that people who read regularly have better memory, stronger vocabulary, and even higher empathy. Reading fiction, especially, helps us understand how other people think and feel. Unlike watching videos, reading requires us to imagine the scenes ourselves, which strengthens creativity. Experts recommend reading at least twenty minutes a day. It does not matter what you read — novels, news, or even comics — as long as you read consistently. Over a year, twenty minutes a day adds up to more than a hundred hours of reading, and that can change how you think about the world.`,
    koreanSummary: '독서는 사람이 가질 수 있는 가장 강력한 습관 중 하나다. 정기적으로 읽는 사람은 기억력, 어휘력, 공감 능력이 더 뛰어나다. 특히 소설은 타인의 생각과 감정을 이해하는 데 도움된다. 하루 20분씩 1년이면 100시간 이상 읽게 된다.',
    questions: [
      { id: 'r13-q1', question: 'According to studies, what do regular readers have?', options: ['Better memory, stronger vocabulary, and higher empathy', 'More money', 'Faster cars', 'Bigger houses'], answerIndex: 0, explanation: '기억력, 어휘력, 공감 능력이 더 높다고 했습니다.' },
      { id: 'r13-q2', question: 'Why does reading fiction help us?', options: ['It is faster than videos', 'It helps us understand how other people think and feel', 'It requires no imagination', 'It is free'], answerIndex: 1, explanation: '다른 사람의 생각과 감정을 이해하는 데 도움된다고 했습니다.' },
      { id: 'r13-q3', question: 'How much reading do experts recommend per day?', options: ['Twenty minutes', 'One hour', 'Two hours', 'Ten minutes'], answerIndex: 0, explanation: '하루 최소 20분을 권장한다고 했습니다.' },
    ],
  },
  {
    id: 'read-14', level: 'medium', title: 'Why Birds Sing',
    passage: `Birdsong is one of nature's most beautiful sounds, but why do birds sing? Scientists believe birds sing mainly to communicate. Male birds often sing to mark their territory and warn other males to stay away. They also sing to attract a mate — a strong, clear song can signal that the bird is healthy and strong. Some birds sing duets with their partners, which helps them bond. Interestingly, birds in cities sing louder and at higher pitches than birds in the countryside because they need to compete with traffic noise. Young birds learn their songs by listening to older birds, much like human children learn language from their parents. So the next time you hear a bird singing at dawn, remember: it may be talking to its neighbors, its mate, or even learning its first song.`,
    koreanSummary: '새가 노래하는 이유는 주로 의사소통 때문이다. 수컷은 영역 표시와 짝을 끌기 위해 노래하고, 일부는 짝과 이중창을 부르며 유대를 다진다. 도시의 새들은 교통 소음 때문에 시골 새보다 더 크고 높은 음으로 운다. 어린 새는 어미새 소리를듣고 노래를 배운다.',
    questions: [
      { id: 'r14-q1', question: 'Why do male birds sing?', options: ['To mark territory and attract a mate', 'To scare humans', 'To stay warm', 'To find food'], answerIndex: 0, explanation: '영역 표시와 짝 끌기 위함이라고 했습니다.' },
      { id: 'r14-q2', question: 'Why do city birds sing louder?', options: ['Because they are happier', 'To compete with traffic noise', 'Because they are bigger', 'To attract tourists'], answerIndex: 1, explanation: '교통 소음과 경쟁하기 위해 더 크게 운다고 했습니다.' },
      { id: 'r14-q3', question: 'How do young birds learn to sing?', options: ['They are born knowing songs', 'By listening to older birds', 'By reading books', 'They never learn'], answerIndex: 1, explanation: '어린 새는 나이 든 새의 소리를 들어 배운다고 했습니다.' },
    ],
  },
  {
    id: 'read-15', level: 'medium', title: 'The History of Pizza',
    passage: `Pizza is one of the world's most popular foods today, but it did not start in Italy. Ancient Egyptians, Greeks, and Romans all ate flat breads with toppings. However, modern pizza was born in Naples, Italy, in the 18th century. Poor workers needed cheap, quick food, and flat bread with tomatoes became their favorite. In 1889, a famous pizzaiolo named Raffaele Esposito created the "Pizza Margherita" to honor Queen Margherita of Italy, using tomatoes, mozzealla, and basil — the colors of the Italian flag. Italian immigrants brought pizza to the United States in the late 19th century, and after World War II, American soldiers who had tasted pizza in Italy brought the craving home. Today, pizza is a global industry worth over 100 billion dollars, and new styles — from New York thin crust to Chicago deep dish — keep evolving around the world.`,
    koreanSummary: '현대 피자는 18세기 이탈리아 나폴리에서 탄생했다. 1889년 라파엘레 에스포지토가 마르게리타 여왕을 기려 토마토·모차렐라·바질로 "피자 마르게리타"를 만들었다. 이탈리아 이민자들이 미국에 전파했고, 2차 세계대전 후 미국 군인들이 이탈리아에서 먹은 피자를 그리워하며 미국에 붐이 일었다. 지금은 전 세계 1,000억 달러 규모 산업이다.',
    questions: [
      { id: 'r15-q1', question: 'Where was modern pizza born?', options: ['In the United States', 'In Naples, Italy', 'In Greece', 'In Egypt'], answerIndex: 1, explanation: '18세기 이탈리아 나폴리에서 현대 피자가탄생했다고 했습니다.' },
      { id: 'r15-q2', question: 'What do the colors of Pizza Margherita represent?', options: ['The queen\'s crown', 'The Italian flag', 'The Mediterranean Sea', 'A famous painter'], answerIndex: 1, explanation: '이탈리아 국기의 색(토마토, 모차렐라, 바질)을 상징한다고 했습니다.' },
      { id: 'r15-q3', question: 'When did pizza become popular in the United States?', options: ['In the 18th century', 'After World War II', 'In 1889', 'In ancient times'], answerIndex: 1, explanation: '2차 세계대전 후 미국 군인들을 통해 붐이 일었다고 했습니다.' },
    ],
  },
  {
    id: 'read-16', level: 'hard', title: 'The Economics of Happiness',
    passage: `For decades, governmentsmeasured success by GDP — the total value of goods and services produced in a country. But GDP does not tell us whether people are actually happy. In 2011, the United Nations began publishing the World Happiness Report, which ranks countries by factors like income, social support, health, and freedom. Interestingly, the happiest countries are not always the richest. Finland, for example, has topped the list for several years despite not having the highest GDP per person. Researchers believe this is because Finns enjoy strong social trust, excellent public services, and a good work-life balance. Meanwhile, in some wealthy countries, happiness has actually declined as inequality and work stress have increased. This suggests that beyond a certain income level, what matters most is not how much we earn but how secure, connected, and free we feel. Many policymakers now argue that governments should measure well-being directly, not just economic growth.`,
    koreanSummary: '과거 정부들은 GDP로 성공을 측정했지만, GDP는 사람들이 정말 행복한지를 말해주지 않는다. 유엔 세계행복보고서에 따르면행복한 나라는 반드시제일 부국은 아니다. 핀란드가 수년간 1위를 차지했는데, 이는 사회적 신뢰, 훌륭한 공공 서비스, 일과 삶의 균형 덕분이다.일부 부국에서는 불평등과 업무 스트레스로 행복 지수가 오히려 감소했다. 일정 수준 이상의 GDP 이후에는 추가 수입보다 자주 만나는 사회적 관계 같은 요인이 행복에 더 큰 영향을 준다고 한다.',
    questions: [
      { id: 'r16-q1', question: 'What did governments traditionally use to measure success?', options: ['Happiness index', 'GDP', 'Life expectancy only', 'Population'], answerIndex: 1, explanation: '오랫동안 GDP 로 성공을 측정했다고 했습니다.' },
      { id: 'r16-q2', question: 'Why is Finland often ranked as one of the happiest countries?', options: ['Because it has the highest GDP', 'Because of strong social trust, public services, and work-life balance', 'Because it is the largest country', 'Because it has no winter'], answerIndex: 1, explanation: '사회적 신뢰, 공공 서비스, 일과 삶의 균형 때문이라고 했습니다.' },
      { id: 'r16-q3', question: 'What does the passage suggest matters more than income beyond a certain level?', options: ['Working longer hours', 'Feeling secure, connected, and free', 'Owning more cars', 'Traveling abroad'], answerIndex: 1, explanation: '일정 수준 이후에는 sécur, 연결,자유 같은 느낌이 중요하다고 했습니다.' },
    ],
  },
  {
    id: 'read-17', level: 'hard', title: 'The Mystery of Sleepwalking',
    passage: `Sleepwalking is a strange phenomenon where a person walks or performs activities while asleep, with no memory of it afterward. It affects about 4% of adults and is more common in children. Scientists are not entirely sure what causes it, but it often runs in families and can be triggered by stress, lack of sleep, or certain medications. During sleepwalking, the person's eyes are open, but the brain is only partly awake — the dreams controlling movement are active, while the dreams controlling awareness are not. This is why sleepwalkers can navigate familiar rooms but usually do not respond to questions. Contrary to popular belief, it is not dangerous to wake a sleepwalker, though they may be confused for a moment. The safest approach is to gently guide them back to bed. Most children outgrow sleepwalking by their teenage years, but for some adults, it can continue for life, especially under stress.`,
    koreanSummary: '몽유병은 잠든 채 걸어 다니는 현상으로 성인의 약 4%에게서 나타난다. 유전되며 스트레스나 수면 부족으로유발될 수 있다. 몽유병 중에는 뇌의 일부(움직임 담당)만 깨어 있고 의식 담당 부분은 잠들어 있다. 속설과 달리 몽유병자를 깨우는 것은 위험하지 않으며, 부드럽게 침대로 안내하는 것이가장안전전하다.',
    questions: [
      { id: 'r17-q1', question: 'What percentage of adults are estimated to sleepwalk?', options: ['About 1%', 'About 4%', 'About 10%', 'About 25%'], answerIndex: 1, explanation: '성인의 약 4%("about 4%")라고 했습니다.' },
      { id: 'r17-q2', question: 'Which part of the brain is active during sleepwalking?', options: ['Only the awareness dreams', 'The dreams controlling movement', 'No dreams', 'Only the dream dreams'], answerIndex: 1, explanation: '움직임을 담당하는 부분만 깨어 있다고 했습니다.' },
      { id: 'r17-q3', question: 'What is the safest way to handle a sleepwalker?', options: ['Shout loudly', 'Gently guide them back to bed', 'Splash water on them', 'Leave them alone'], answerIndex: 1, explanation: '부드럽게 침대로 안내하는 것이 가장 안전하다고 했습니다.' },
    ],
  },
  {
    id: 'read-18', level: 'hard', title: 'Cities That Never Sleep',
    passage: `Some cities around the world are famous for their nightlife, but one city in particular is known as "the city that never sleeps": New York. However, the phrase actually comes from a 1920s song, and New York is not even the most sleepless city in the world. According to a recent study, Cairo, Egypt, and Manila, Philippines, have the least average sleep — less than six hours per night. Researchers blame long commutes, shift work, and high stress for this. Interestingly, people in Tokyo and Seoul also sleep very little, but they often take short naps during the day, a habit called "inemuri" in Japan — sleeping in public is socially acceptable there. While some people wear lack of sleep as a badge of honor, doctors warn that consistently sleeping less than seven hours increases the risk of heart disease, diabetes, and depression. Some modern cities, like Madrid, have even started campaigns encouraging citizens to take siestas and protect their sleep. The lesson is clear: a city may never sleep, but its people need to.`,
    koreanSummary: '"잠들지 않는 도시"는뉴욕로 알려져 있지만, 최근연구에 따르면 이집트 카이로와 필리핀 마닐라가평균 수면 시간이 6시간 미만으로 가장 적다. 도쿄와 서울 사람들도 잠을 적게 자는데, 낮에 짧게 낮잠을 자는「이네무리」습관이 있다. 수면 부족은 심장질환, 당뇨, 우울증 위험을 높이므로, 마드리드 같은 도시는 낮잠 캠페인을시작했다.',
    questions: [
      { id: 'r18-q1', question: 'Which cities were found to have the least average sleep?', options: ['New York and London', 'Cairo and Manila', 'Tokyo and Seoul', 'Paris and Berlin'], answerIndex: 1, explanation: '카이로와 마닐라가 평균 6시간 미만으로 가장 적다고 했습니다.' },
      { id: 'r18-q2', question: 'What is "inemuri"?', options: ['A type of Japanese food', 'Sleeping in public, which is socially acceptable in Japan', 'A morning exercise', 'A night festival'], answerIndex: 1, explanation: '일본에서 공공장소에서 낮잠을 자는 것이 사회적으로 용인되는 습관이라고 했습니다.' },
      { id: 'r18-q3', question: 'What health risks are linked to sleeping less than seven hours?', options: ['Only headaches', 'Heart disease, diabetes, and depression', 'Better memory', 'Faster réaction'], answerIndex: 1, explanation: '심장질환, 당뇨병, 우울증 위험이 증가한다고 경고했습니다.' },
    ],
  },
  {
    id: 'read-19', level: 'hard', title: 'The Science of Tea',
    passage: `Tea is the second most consumed drink in the world after water, with a history of over 4,000 years. According to legend, tea was discovered in China in 2737 BC when leaves from a wild tea tree blew into the boiling water of Emperor Shen Nong. All true teas — green, black, oolong, and white — come from the same plant, Camellia sinensis. The difference lies in how the leaves are processed. Green tea is heated quickly to stop oxidation, keeping its fresh, grassy flavor. Black tea is fully oxidized, giving it a darker color and stronger taste. Oolong is partially oxidized, somewhere in between. Interestingly, studies have linked regular tea drinking to a lower risk of heart disease and certain cancers, possibly due to antioxidants called catechins. However, adding too much sugar can cancel out these benefits. Tea is not just a drink; in many cultures, it is a ritual — from the Japanese tea ceremony to British afternoon tea — that brings people together and slows down time.`,
    koreanSummary: '차는 물 다음으로 많이 마시는 음료로 4,000년이상의 역사를가진 전설에 따르면 전설, 기원전 2737년 중국 황제 신농의 끓는 물에 찻잎이 날아들면서 발견됐다. 녹차·홍차·우롱차 모두같은 식물에서 나오며 산화 정도만 다르다. 찻잎의항산화물질문카테킨 덕분에 심장질환과일부일부 암 위험이 낮아진다는연구 결과가 있다.',
    questions: [
      { id: 'r19-q1', question: 'According to legend, how was tea discovered?', options: ['It was invented in India', 'Tea leaves blew into an emperor\'s boiling water', 'It was grown in Africa first', 'It came from coffee beans'], answerIndex: 1, explanation: '찻잎이 황제의 끓는 물에 날아들어 발견됐다는 전설이 있다고 했습니다.' },
      { id: 'r19-q2', question: 'What is the main difference between green tea and black tea?', options: ['The plant they come from', 'How much the leaves are oxidized', 'The country of origin', 'The price only'], answerIndex: 1, explanation: '산화 정도(oxidation)가 다르다고 했습니다.' },
      { id: 'r19-q3', question: 'What health benefit is linked to tea drinking?', options: ['Lower risk of heart disease and certain cancers', 'Weight gain', 'Insomnia', 'Hearing loss'], answerIndex: 0, explanation: '심장질환과일부일부 암 위험 감소와 관련이 있다고 했습니다.' },
    ],
  },
  {
    id: 'read-20', level: 'hard', title: 'The Future of Work',
    passage: `The way we work is changing faster than at any time in history. Remote work, which was rarely before 2020, is now normal for millions of people. Artificial intelligence is automating not only factory jobs but also office tasks like writing reports and analyzing data. Some experts predict that by 2030, nearly half of all work tasks could be automated. However, most researchers agree that technology will create new kinds of jobs that we cannot yet imagine, just as the internet created jobs like "social media manager." The bigger challenge may be how to distribute the benefits of automation. Some countries are experimenting with universal basic income — regular payments to all citizens regardless of work. Others are investing in education to prepare workers for jobs that require creativity, emotional intelligence, and human connection — areas where machines still struggle. Whatever the future brings, one thing seems certain: workers will need to keep learning throughout their lives, and the idea of having one job for forty years is disappearing fast.`,
    koreanSummary: '업무 방식이 급격히 변하고 있다. 2020년 이전에는 드물었던 원격근무가 지금은 수백만 명의 일상이 됐고, AI 가 공장뿐 아니라 사무 업무까지 자동화하고 있다. 2030년까지 업무의 약 절반이 자동화될 수 있다는 예측도 있지만, 인터넷이 그랬듯 새로운 일자리도 생길 것이다. 가장 큰 과제는 자동화의 은혜를 어떻게 배분할지이며, 일부 국가는 보편적 기본소득을 실험하고 있다.',
    questions: [
      { id: 'r20-q1', question: 'What percentage of work tasks might be automated by 2030?', options: ['About 10%', 'About 25%', 'Nearly half', 'Almost all'], answerIndex: 2, explanation: '2030년까지 약 절반("nearly half")이 자동화될 수 있다고 예측했습니다.' },
      { id: 'r20-q2', question: 'What really some countries experimenting with to address automation?', options: ['Universal basic income', 'Banning robots', 'Longer work weeks', 'Closing offices'], answerIndex: 0, explanation: '보편적 기본소득(universal basic income)을 실험하는 국가가 있다고 했습니다.' },
      { id: 'r20-q3', question: 'According to the passage, what is disappearing fast?', options: ['The idea of one job for forty years', 'Remote work', 'Artificial intelligence', 'Job interviews'], answerIndex: 0, explanation: '40년간 한 직업을 갖는다는 생각이 빠르게 사라지고 있다고 했습니다.' },
    ],
  },
];
