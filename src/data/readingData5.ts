// 독해 지문 41~50번 (10편, 250~400단어 + 5문항)
import { ReadingPassage } from '../types';

export const readingPassages5: ReadingPassage[] = [
  {
    id: 'read-41', level: 'medium', title: 'The Rise of Vertical Farming',
    passage: `By the middle of this century, the world will need to feed almost ten billion people, and the amount of good farmland is not growing. In many countries, cities spread over the best soil, and climate change makes harvests less predictable. One response to this problem is vertical farming: growing crops in stacked layers inside buildings, warehouses, or even old factories, often in the middle of a city.

A vertical farm rarely uses soil. Instead, plant roots sit in a shallow stream of water mixed with minerals, a method called hydroponics. Rows of pink and purple lamps replace the sun, and computers control temperature, humidity, and carbon dioxide from hour to hour. Because the plants grow indoors, seasons lose their meaning; a single room can produce twenty harvests of lettuce in one year. Farmers also use far less water than in a field, because the water that plants do not drink is collected and used again. Pesticides are usually unnecessary, since insects and weeds rarely get inside.

The limits, however, are serious. Light and cooling need electricity, and energy is the largest single cost of most vertical farms. Building the towers is expensive, and only a few crops, such as leafy greens, herbs, tomatoes, and strawberries, earn enough to pay for the lamps. Wheat, rice, and corn need so much light that indoor production remains unrealistic for now. Several well-known companies in this industry have closed after losing money.

Supporters are still hopeful. Lamps have become much more efficient, and in places with cheap renewable power, such as Iceland or parts of the Netherlands and Singapore, the numbers already work. Vertical farms will probably never replace ordinary fields, but they can supply fresh food to dense cities and cut the distance between farm and plate to a few city blocks.`,
    koreanSummary: '수직 농업은 건물 안에 여러 층을 쌓아 작물을 재배하는 방식으로, 토양 대신 물과 미네랄을 쓰고 발광 다이오드로 빛을 대신한다. 물과 농약을 크게 줄이고 계절과 상관없이 수확할 수 있다는 장점이 있다. 그러나 전기요금과 건설비가 많이 들고 잎채소 위주로만 수익성이 나며, 밀과 쌀은 아직 실용화가 어렵다. 값싼 재생에너지가 있는 지역에서는 이미 가능성이 확인되었고, 전통 농업을 대체하기보다 도시에 신선한 먹거리를 공급하는 보완 수단으로 평가된다.',
    questions: [
      { id: 'r41-q1', question: 'What method do vertical farms usually use instead of soil?', options: ['Hydroponics with mineral water', 'Deep ploughing of open fields', 'Burning wood to warm the roots', 'Spraying sea water on the leaves'], answerIndex: 0, explanation: '본문은 토양 대신 미네랄이 섞인 얕은 물에 뿌리를 두는 수경 재배 방식을 쓴다고 설명한다.' },
      { id: 'r41-q2', question: 'Why are pesticides rarely needed inside a vertical farm?', options: ['The plants are engineered to resist insects', 'Insects and weeds seldom get inside', 'Pesticides are forbidden by law in cities', 'The lamps kill every insect in the room'], answerIndex: 1, explanation: '벌레와 잡초가 실내로 거의 들어오지 않기 때문에 농약이 필요 없다고 했다.' },
      { id: 'r41-q3', question: 'Why does the passage call indoor wheat production unrealistic?', options: ['Wheat cannot grow in water', 'Wheat needs far more light than lamps can profitably supply', 'Nobody eats wheat in large cities', 'Wheat grows only in cold seasons'], answerIndex: 1, explanation: '밀과 쌀은 빛이 너무 많이 필요해 실내 재배가 아직 경제성이 없다는 내용에서 추론할 수 있다.' },
      { id: 'r41-q4', question: 'In the passage, crops that "earn enough to pay for the lamps" must be:', options: ['Cheap to grow in wide fields', 'Profitable enough to cover high energy costs', 'Protected by government rules', 'Grown only during winter months'], answerIndex: 1, explanation: '전기요금이 가장 큰 비용이므로 램프 값을 감당할 만큼 수익성이 높아야 한다는 뜻이다.' },
      { id: 'r41-q5', question: 'What is the main idea of the passage?', options: ['Vertical farming will soon replace all traditional farms', 'Vertical farming shows real promise but also serious limits', 'Hydroponics is dangerous for consumers', 'Lamps are too costly to be used anywhere'], answerIndex: 1, explanation: '글 전체는 수직 농업의 가능성과 한계를 함께 제시하며 균형 있게 평가하고 있다.' },
    ],
  },
  {
    id: 'read-42', level: 'easy', title: 'The Benefits of Walking',
    passage: `Walking is the simplest exercise in the world. You do not need a gym, special clothes, or a teacher. You only need a pair of shoes and a little time. Doctors say that walking for about thirty minutes a day is one of the best things you can do for your body.

First, walking is good for your heart. When you walk quickly, your heart beats faster and your blood moves around your body more easily. People who walk often have lower blood pressure and a smaller chance of heart disease. Second, walking keeps your muscles and bones strong, especially in your legs and back. It is also gentle, so older people can do it without much risk of injury. A short walk after dinner can even help you sleep better, because the body is tired in a good way.

Walking is good for the mind, too. Many people feel calmer after a walk outside. Some studies show that a walk in a park helps people think better and worry less. When you walk, your eyes look far away instead of at a screen, and your shoulders drop. Slow walking also gives you time to think about a problem without any hurry.

You do not have to walk alone. Walking with a friend or a family member is a good way to talk and to keep each other going. If the weather is bad, you can walk inside a shopping centre or use the stairs at home. The important thing is to start small and do it often. Ten minutes after lunch today is a fine beginning.`,
    koreanSummary: '걷기는 장비도 돈도 거의 들지 않는 가장 단순한 운동이다. 하루 삼십 분 정도 걸으면 심장이 튼튼해지고 혈압이 낮아지며 다리와 허리 근육이 유지된다. 몸에 부담이 적어 나이 든 사람도 안전하게 할 수 있다. 산책은 마음을 진정시키고 집중력을 돕는다. 혼자 하기 어렵다면 가족이나 친구와 함께 하거나 실내 계단을 이용하는 것도 좋은 방법이다.',
    questions: [
      { id: 'r42-q1', question: 'What do doctors say about walking for about thirty minutes a day?', options: ['It is one of the best things for your body', 'It is only useful for young people', 'It is too dangerous for older adults', 'It should be done only in a gym'], answerIndex: 0, explanation: '하루 삼십 분 걷기를 몸에 가장 좋은 일 중 하나라고 했다.' },
      { id: 'r42-q2', question: 'Which body parts does walking keep strong?', options: ['Only the arms and hands', 'The legs and back', 'Only the neck', 'The eyes and ears'], answerIndex: 1, explanation: '특히 다리와 허리 근육과 뼈가 강해진다고 했다.' },
      { id: 'r42-q3', question: 'What can we infer about walking in a park?', options: ['It is slower than walking on a road', 'It helps people think better and worry less', 'It should be avoided in the morning', 'It is only for children'], answerIndex: 1, explanation: '공원 산책이 생각을 돕고 걱정을 줄인다는 연구가 소개되었다.' },
      { id: 'r42-q4', question: 'In the passage, "gentle" most nearly means:', options: ['Easy on the body and safe', 'Very fast and difficult', 'Kind to other people', 'Expensive and rare'], answerIndex: 0, explanation: 'gentle 은 몸에 부담이 적고 안전하다는 뜻으로 쓰였다.' },
      { id: 'r42-q5', question: 'What is the passage mainly about?', options: ['Why people should walk regularly', 'How to run a marathon', 'The history of shoes', 'How to join a gym cheaply'], answerIndex: 0, explanation: '규칙적으로 걷는 것이 몸과 마음에 좋은 이유를 설명하는 글이다.' },
    ],
  },
  {
    id: 'read-43', level: 'medium', title: 'The Library of Alexandria',
    passage: `For centuries, the Library of Alexandria was the most famous storehouse of knowledge in the ancient world. It was founded in Egypt around 300 BCE by the rulers of the Ptolemaic dynasty, who wanted their capital to be a centre of learning. The library was part of a larger institution where scholars were fed, housed, and paid from the royal treasury. Because they did not have to worry about money, they could spend their lives reading, arguing, and writing.

Nobody knows exactly how many scrolls the library held. Ancient writers give numbers in the hundreds of thousands, though modern historians suspect these figures are exaggerated. What matters is the ambition: agents were reportedly sent to buy books in every market, and ships arriving in the harbour were searched for scrolls, which were copied and sometimes kept. Scholars there produced early maps of the sky, measured the size of the Earth with surprising accuracy, and invented tools for organising knowledge into lists and editions.

The library did not disappear in a single dramatic fire, although fires did happen. Troops burned part of the harbour district in 48 BCE. Later, royal support weakened, and some scholars were expelled during a quarrel inside the ruling family. Roman rule brought less money and less interest. By the time of the Arab conquest in the seventh century, the great institution of the Ptolemies had long been a shadow of itself.

The story is often told as a warning about the fragility of knowledge. That warning is fair but incomplete. Information is lost not mainly in spectacular disasters but in quiet decisions about budgets and priorities. That is why modern libraries copy their collections, share them, and store them in several places at once. The lesson of Alexandria is not that fire destroys libraries. It is that neglect does.`,
    koreanSummary: '알렉산드리아 도서관은 기원전 300년경 프톨레마이오스 왕조가 세운 고대 최대의 지식 저장소였다. 학자들은 왕실의 지원을 받으며 하늘의 지도와 지구 둘레 측정 같은 성과를 남겼다. 도서관은 한 번의 큰 화재로 사라진 것이 아니라 화재, 지원 축소, 학자 추방이 겹치며 오랜 세월에 걸쳐 쇠퇴했다. 이 이야기는 지식이 극적인 재난보다 예산과 우선순위에 대한 조용한 무관심 때문에 사라진다는 교훈을 준다.',
    questions: [
      { id: 'r43-q1', question: 'Who founded the Library of Alexandria?', options: ['The rulers of the Ptolemaic dynasty', 'Roman generals', 'Arab scholars', 'A group of merchants'], answerIndex: 0, explanation: '기원전 300년경 프톨레마이오스 왕조의 통치자들이 세웠다고 했다.' },
      { id: 'r43-q2', question: 'How were scholars at the library supported?', options: ['They sold copies of scrolls', 'They were fed, housed, and paid by the royal treasury', 'They taught in exchange for food', 'They worked only in winter'], answerIndex: 1, explanation: '왕실 재정으로 먹이고 재우고 급여를 주었다고 했다.' },
      { id: 'r43-q3', question: 'What does the passage suggest about the size of the collection?', options: ['It is exactly known to be one thousand scrolls', 'It is uncertain because ancient figures may be exaggerated', 'It was smaller than a private library', 'It held only maps'], answerIndex: 1, explanation: '고대 기록의 숫자가 과장되었을 수 있어 정확히 알 수 없다고 했다.' },
      { id: 'r43-q4', question: 'In the passage, "a shadow of itself" means the institution had become:', options: ['Much larger than before', 'A dark and empty building', 'Far weaker than its former self', 'Protected by Roman law'], answerIndex: 2, explanation: '한때의 모습과 비교해 크게 약화되었다는 뜻의 표현이다.' },
      { id: 'r43-q5', question: 'What is the central message of the passage?', options: ['Libraries should not keep books', 'Neglect, more than disaster, destroys knowledge', 'Fire is the greatest danger to books', 'Ancient scholarship was unimportant'], answerIndex: 1, explanation: '글은 재난보다 무관심이 지식을 잃게 한다는 교훈을 강조한다.' },
    ],
  },
  {
    id: 'read-44', level: 'hard', title: 'The Sharing Economy',
    passage: `Not long ago, a household that needed a drill for one small job had little choice but to buy one. Today the same reasoning applies to almost anything: a spare room, a bicycle, a car, a ladder, or three hours of somebody else's time. What began as small websites for lending and swapping has grown into a group of companies worth hundreds of billions of dollars, and the phrase used to describe them, the sharing economy, has become one of the most argued-about ideas in business.

The basic model is simple. A platform builds software that connects people who own something with people who want to use it, and it takes a small cut of every transaction. The company itself owns few of the assets. That is why the model grew so quickly: a room-rental service can add a million places to sleep without pouring a single foundation, and a ride service can expand into a new city in weeks rather than years. Ratings and reviews replace the personal trust that used to come from knowing your neighbours.

Critics point out that the friendly word sharing hides a great deal. Many hosts are not families renting a spare bedroom but professional operators running dozens of apartments, which pushes up rents in popular districts. Drivers and delivery workers are often classified as independent contractors, so they carry costs and risks that employees do not. Platforms also tend to concentrate: once a service has more users than its rivals, both sides of the market prefer it, and the winner can set prices.

Few economists believe these services will disappear. The more useful question is what rules should surround them. Cities that treat them exactly like hotels or taxi fleets may lose the flexibility that made them attractive, while cities that treat them as nothing at all may find their housing and labour markets quietly reshaped.`,
    koreanSummary: '공유 경제는 빌려 쓰고 나누는 작은 웹사이트에서 시작해 수십조 원 규모의 산업으로 성장했다. 플랫폼은 자산을 거의 소유하지 않고 소유자와 이용자를 연결해 수수료를 받으며, 평점과 후기가 예전의 이웃 간 신뢰를 대신한다. 비판도 만만치 않다. 전문 업자가 임대 시장을 흔들고 근로자는 직원이 아닌 계약자로 분류되어 위험을 떠안으며, 승자 독식 구조가 가격을 좌우한다. 결국 서비스의 존폐보다 어떤 규칙으로 감쌀지가 더 중요한 질문이라는 결론이다.',
    questions: [
      { id: 'r44-q1', question: 'Why did sharing platforms grow so quickly?', options: ['They received land from governments', 'They own few assets and can add capacity without building anything', 'They employ thousands of drivers directly', 'They charge no fees at all'], answerIndex: 1, explanation: '자산을 거의 소유하지 않아도 되는 구조라 빠르게 규모를 늘릴 수 있었다.' },
      { id: 'r44-q2', question: 'What replaces personal trust in the platform model?', options: ['Written contracts between neighbours', 'Government licences', 'Ratings and reviews', 'Long-term membership fees'], answerIndex: 2, explanation: '이웃 간의 신뢰를 평점과 후기가 대신한다고 했다.' },
      { id: 'r44-q3', question: 'What does the criticism about hosts suggest?', options: ['Most hosts are retired teachers', 'Some commercial operators treat apartments as a business', 'Rents are falling in popular districts', 'Hosts are required to live in the building'], answerIndex: 1, explanation: '전문 업자가 여러 채를 운영하며 인기 지역의 임대료를 밀어 올린다는 지적이다.' },
      { id: 'r44-q4', question: 'In the passage, "a small cut of every transaction" refers to:', options: ['A share of the money paid for each deal', 'A discount given to new users', 'A tax collected by the city', 'A physical part of the machine'], answerIndex: 0, explanation: '거래마다 플랫폼이 가져가는 수수료의 몫을 가리키는 표현이다.' },
      { id: 'r44-q5', question: 'Which statement best expresses the writer\'s view?', options: ['Platforms should be banned completely', 'Regulation design matters more than whether the services exist', 'Cities should treat platforms exactly like hotels', 'Housing markets are unaffected by platforms'], answerIndex: 1, explanation: '마지막 문단에서 어떤 규칙으로 감쌀지가 더 유용한 질문이라고 했다.' },
    ],
  },
  {
    id: 'read-45', level: 'medium', title: 'Why We Procrastinate',
    passage: `It is late in the evening, and the report is due tomorrow. You have known about it for a month. Instead of writing, you are cleaning the kitchen, rearranging a shelf, or reading about how to stop wasting time. Almost everyone recognises this scene, and almost everyone explains it the same way: I was lazy, or I am bad at managing my time. Psychologists who study the subject say both explanations are mostly wrong.

Procrastination, they argue, is less about the clock than about feelings. When we think about a difficult task, we often feel a small rush of discomfort: boredom, anxiety, self-doubt, or the fear that the result will be judged. Starting the task means sitting with that discomfort. Putting it off gives immediate relief, and the brain remembers the relief. The delay is not a plan; it is a way of escaping a bad mood, and that is why it turns into a habit. People who procrastinate are often not people who care too little. They are frequently people who care a great deal and are afraid of failing.

Because the cause is emotional rather than technical, the methods that work best are small and forgiving. One is to make the first step almost insultingly easy: not write the report, but open the file and type the title. Another is to name the feeling out loud before starting. A third is to remove friction in advance, so that beginning requires no decision at all; leaving the document open on the screen the night before is more powerful than any timetable.

Self-forgiveness matters as well. Students who forgave themselves for delaying a first exam tended to delay less before the next one. Harsh self-criticism adds another unpleasant feeling to the task, which is exactly the thing the mind is trying to escape.`,
    koreanSummary: '미루기는 시간 관리의 실패가 아니라 감정 조절의 문제다. 어려운 일을 떠올리면 지루함이나 불안이 생기고, 시작하지 않으면 그 불편함이 즉시 사라지기 때문에 습관이 된다. 미루는 사람은 대개 신경을 쓰지 않는 사람이 아니라 실패를 두려워하며 지나치게 신경 쓰는 사람이다. 그래서 첫 단계를 아주 쉽게 만들고, 감정을 말로 꺼내며, 시작에 필요한 결정을 미리 없애는 방법이 효과적이다. 자신을 용서하는 태도도 다음 번 미루기를 줄여 준다.',
    questions: [
      { id: 'r45-q1', question: 'How do psychologists describe procrastination?', options: ['As a problem of feelings rather than of time', 'As a sign of low intelligence', 'As a habit that cannot be changed', 'As a result of poor memory'], answerIndex: 0, explanation: '시간보다 감정의 문제라고 보는 것이 심리학자들의 설명이다.' },
      { id: 'r45-q2', question: 'What usually happens right after a person puts off a task?', options: ['The task becomes easier later', 'The person feels immediate relief', 'The person feels more anxious at once', 'The person forgets the task'], answerIndex: 1, explanation: '미루면 즉시 안도감이 생기고 뇌가 그 안도감을 기억한다고 했다.' },
      { id: 'r45-q3', question: 'What can be inferred about people who procrastinate frequently?', options: ['They usually do not care about the result', 'They often care strongly and fear failure', 'They have never been taught to read', 'They enjoy cleaning kitchens'], answerIndex: 1, explanation: '신경을 많이 쓰고 실패를 두려워하는 사람에게 미루기가 자주 나타난다고 했다.' },
      { id: 'r45-q4', question: 'In the passage, "remove friction" most nearly means:', options: ['Make starting easier by taking away obstacles', 'Rub the surface until it is smooth', 'Argue with a colleague', 'Delay the deadline'], answerIndex: 0, explanation: '시작을 가로막는 장애물을 미리 없애라는 뜻으로 쓰였다.' },
      { id: 'r45-q5', question: 'What is the passage mainly about?', options: ['The emotional cause of procrastination and small ways to beat it', 'A timetable for writing reports', 'Why students forget what they learn', 'How to clean a kitchen quickly'], answerIndex: 0, explanation: '미루기의 감정적 원인과 작은 해결 방법을 설명하는 글이다.' },
    ],
  },
  {
    id: 'read-46', level: 'easy', title: 'The First Marathon',
    passage: `The marathon is one of the oldest events in the modern Olympic Games, and its story begins with a messenger. According to an ancient legend, a soldier ran from the town of Marathon to Athens to announce a victory over the Persians, delivered his message, and then died. Historians doubt that the run happened exactly as the story says, but the idea was too good to lose.

When the first modern Olympics were held in Athens in 1896, an organiser suggested a race along that route. Seventeen runners started, and a Greek water carrier named Spyridon Louis won. The distance was about forty kilometres, but it changed several times in the early years. The famous figure of 26.2 miles comes from the London Games of 1908, where the course was arranged so that the race could finish in front of the royal box.

Today millions of people run marathons every year, and very few of them are trying to win. Most are chasing a personal goal or raising money for a cause. Training usually takes four to five months, and coaches insist on slow, easy running rather than speed. Beginners often hear about the wall, the painful point near the thirtieth kilometre where the body runs short of fuel. Eating and drinking during the race is the usual answer.

The race has changed, but the oldest part of it has not. The marathon is still a test of patience more than talent, and the crowd along the road is still part of the event. Strangers hand out water, bananas, and loud encouragement to people they will never meet again.`,
    koreanSummary: '마라톤은 고대 전쟁에서 승리를 알리고 달려온 병사의 전설에서 이름을 얻었다. 1896년 제1회 근대 올림픽에서 처음 열렸고, 오늘날의 42.195킬로미터 거리는 1908년 런던 대회에서 정해졌다. 오늘날 대부분의 참가자는 우승이 아니라 개인 목표나 기부를 위해 달린다. 훈련은 대개 넉 달 이상 걸리며, 삼십 킬로미터 부근에서 찾아오는 힘든 순간을 이겨내는 것이 핵심이다. 마라톤은 지금도 재능보다 인내를 시험하는 경기다.',
    questions: [
      { id: 'r46-q1', question: 'According to the legend, what did the soldier do at Marathon?', options: ['He won a running race', 'He ran to Athens to announce a victory', 'He carried water to the army', 'He organised the Olympic Games'], answerIndex: 1, explanation: '승리를 알리러 아테네까지 달렸다는 전설이 소개되었다.' },
      { id: 'r46-q2', question: 'Where does the distance of 26.2 miles come from?', options: ['The Athens Games of 1896', 'The London Games of 1908', 'An ancient Greek road', 'A rule made in 1970'], answerIndex: 1, explanation: '1908년 런던 대회에서 왕실 관람석 앞에서 끝나도록 코스를 정한 데서 유래했다.' },
      { id: 'r46-q3', question: 'What can be inferred about the wall near the thirtieth kilometre?', options: ['It is a physical wall along the road', 'The body runs short of fuel and struggles there', 'Only professional runners pass it', 'It marks the end of the race'], answerIndex: 1, explanation: '몸의 연료가 떨어져 힘들어지는 지점이라고 설명되어 있다.' },
      { id: 'r46-q4', question: 'In the passage, "insist on" most nearly means:', options: ['Strongly recommend and expect', 'Refuse to discuss', 'Forget completely', 'Write down'], answerIndex: 0, explanation: '코치들이 느린 달리기를 강하게 권하고 요구한다는 뜻으로 쓰였다.' },
      { id: 'r46-q5', question: 'What is the best title for this passage?', options: ['The origin and character of the marathon', 'How to win an Olympic medal', 'The life of a Greek runner', 'Why people hate running'], answerIndex: 0, explanation: '마라톤의 유래와 성격을 설명하는 글에 맞는 제목이다.' },
    ],
  },
  {
    id: 'read-47', level: 'hard', title: 'The Return of Vinyl Records',
    passage: `In recent years, something has happened in the music business that would have seemed absurd in 2005. Sales of vinyl records, a format that was declared dead when the compact disc arrived, passed sales of CDs in the United States. The comeback had been building for fifteen years, and it has outlived every prediction that it was a passing fashion.

The decline had been brutal. Cassettes and then CDs pushed vinyl aside in the 1980s, and digital downloads and streaming nearly finished the job. Record shops closed, and the factories that pressed records shut down one by one. By the early 2000s, only a handful remained in the world. When interest returned, it returned faster than the industry could handle: new pressing plants take months to build, and the old machines are difficult to repair.

Why would anyone pay thirty dollars for an album they can stream for free? Owners give several answers. The first is physical: a record is large, it has to be handled, and its artwork can be studied. The second is attention. Because skipping a track requires standing up, listeners tend to hear an album as a whole, in the order the artist arranged it. The third is sound. Some listeners prefer the warm quality that comes from the way a needle moves through a groove, though engineers point out that a well-made digital file is more accurate, not less.

There is also a matter of economics. Streaming pays artists a very small amount per play, and a record sold at a concert can pay far more. Younger listeners who discovered old albums online often want something to hold. None of this means vinyl will replace streaming; almost everyone who buys records also uses a streaming service. The format has become a small, expensive, pleasurable part of a much bigger picture.`,
    koreanSummary: '레코드판은 카세트와 시디, 스트리밍에 밀려 사라지는 듯했지만 최근 다시 판매가 늘며 시디 판매를 앞질렀다. 공장이 문을 닫아 생산 능력이 부족할 만큼 수요가 빠르게 회복되었다. 구매자들은 만질 수 있는 크기와 그림, 한 장을 처음부터 끝까지 듣는 집중, 따뜻한 음질을 이유로 든다. 또한 스트리밍 정산이 매우 적어 공연장에서 판매하는 음반이 뮤지션에게 큰 도움이 된다. 레코드판은 스트리밍을 대체하는 것이 아니라 그 옆에 자리 잡은 취향의 형식이 되었다.',
    questions: [
      { id: 'r47-q1', question: 'What happened to pressing factories during the decline?', options: ['They were moved to other countries', 'They shut down one by one', 'They began making CDs', 'They were bought by streaming services'], answerIndex: 1, explanation: '음반을 찍는 공장들이 하나둘 문을 닫았다고 했다.' },
      { id: 'r47-q2', question: 'Which reason do owners give for the pleasure of records?', options: ['Records are cheaper than streaming', 'Skipping a track requires standing up, so albums are heard whole', 'Records never break', 'Records contain more songs'], answerIndex: 1, explanation: '트랙을 건너뛰려면 일어나야 해서 앨범을 통째로 듣게 된다는 점을 들었다.' },
      { id: 'r47-q3', question: 'What does the last paragraph imply about buying records?', options: ['Buyers usually give up streaming', 'Buyers often support artists financially as well as musically', 'Buyers never attend concerts', 'Buyers are all over fifty'], answerIndex: 1, explanation: '음반 구매가 스트리밍보다 뮤지션에게 더 많은 수익을 준다는 점에서 경제적 지지의 의미도 있다.' },
      { id: 'r47-q4', question: 'In the passage, "outlived every prediction" means that the comeback:', options: ['Lasted longer than people expected', 'Killed the CD industry', 'Was shorter than expected', 'Was predicted by everyone'], answerIndex: 0, explanation: '일시적 유행이라는 예상을 넘어 오래 이어졌다는 뜻이다.' },
      { id: 'r47-q5', question: 'What is the main point of the passage?', options: ['Vinyl records have returned for practical and emotional reasons', 'Streaming services are losing money badly', 'Engineers dislike digital audio', 'Record shops should be closed'], answerIndex: 0, explanation: '레코드판 부활의 이유와 성격을 설명하는 글이다.' },
    ],
  },
  {
    id: 'read-48', level: 'medium', title: 'Urban Heat Islands',
    passage: `On a hot summer night, the centre of a large city can be six or seven degrees warmer than the countryside a few kilometres away. Residents feel this as an uncomfortable evening; researchers call it the urban heat island effect, and it is one of the clearest examples of how cities change their own weather.

Two forces create it. The first is the material of the city. Asphalt, concrete, and dark roofs absorb sunlight during the day and release it slowly after sunset, so the streets stay warm when the fields have cooled. The second is the lack of plants. In a forest or a park, water evaporates from leaves and takes heat with it, a process called transpiration. Where trees have been replaced by pavement, that cooling disappears. Air conditioners then add their own waste heat to the streets, and the effect feeds on itself.

The consequences are not only about comfort. Heat is one of the deadliest weather hazards, and it kills mostly older people, outdoor workers, and those who cannot afford cooling. In cities, the hottest districts are often the poorest, because they have fewer trees and more traffic. Even plants suffer: street trees grow less, and some city birds lay their eggs earlier than they should.

The good news is that the effect responds well to design. Planting trees and creating shade can lower surface temperatures by several degrees, and a small park cools the streets around it. Painting roofs white or covering them with plants reduces the heat a building stores. Replacing dark asphalt with lighter materials helps, and so does keeping open ground where rainwater can soak in. None of these measures is expensive compared with the cost of a severe heat wave, and most of them make a neighbourhood more pleasant for the rest of the year as well.`,
    koreanSummary: '도시 열섬 효과는 아스팔트와 콘크리트가 낮 동안 열을 흡수해 밤까지 천천히 내보내고, 나무가 사라져 증산 작용에 의한 냉각이 줄어들면서 생긴다. 에어컨에서 나오는 폐열도 이 현상을 키운다. 폭염은 특히 노인과 실외 노동자에게 치명적이며, 도시에서 가장 더운 지역은 대개 가난한 지역이다. 나무 심기, 밝은 색 지붕, 투수 지면 확보 같은 설계 개선으로 몇 도를 낮출 수 있고 비용도 크지 않다.',
    questions: [
      { id: 'r48-q1', question: 'What is the main material cause of the heat island effect?', options: ['Glass that reflects all sunlight', 'Asphalt and concrete that store daytime heat', 'Rivers flowing through the city', 'Grass in the parks'], answerIndex: 1, explanation: '아스팔트와 콘크리트가 낮의 열을 저장했다가 밤에 방출한다고 했다.' },
      { id: 'r48-q2', question: 'What is transpiration?', options: ['Water evaporating from leaves and cooling the air', 'Heat produced by air conditioners', 'Sunlight hitting a roof', 'Rain soaking into open ground'], answerIndex: 0, explanation: '잎에서 물이 증발하며 열을 가져가는 과정을 증산 작용이라고 한다.' },
      { id: 'r48-q3', question: 'Why does the passage say the hottest districts are often the poorest?', options: ['They are closer to the sea', 'They have fewer trees and more traffic', 'They have more parks and lakes', 'They are built on hills'], answerIndex: 1, explanation: '나무가 적고 차량이 많아 더위에 더 노출된다고 했다.' },
      { id: 'r48-q4', question: 'In the passage, "the effect feeds on itself" means that it:', options: ['Slowly disappears by evening', 'Becomes worse because of its own results', 'Needs government money to start', 'Only affects plants'], answerIndex: 1, explanation: '에어컨 폐열 등이 더위를 더해 스스로를 강화한다는 뜻이다.' },
      { id: 'r48-q5', question: 'What is the passage mainly about?', options: ['Causes of urban heat and design solutions', 'How to buy an air conditioner', 'Why the countryside is getting colder', 'The history of city planning'], answerIndex: 0, explanation: '도시 열섬의 원인과 설계를 통한 해결책을 다룬 글이다.' },
    ],
  },
  {
    id: 'read-49', level: 'medium', title: 'Learning by Teaching',
    passage: `A student who has just finished a chapter is asked to explain it to a classmate who missed the lesson. Half an hour later, the explainer often understands the material better than before. Teachers have noticed this for a long time, and researchers now call it the protégé effect: preparing to teach somebody else improves your own learning.

One reason is that explaining forces you to organise. Reading can be done passively, with the eyes moving over the page while the mind is elsewhere. Teaching does not allow that. You have to decide what the main point is, which examples matter, and in what order the ideas fit together. A second reason is that explaining exposes gaps. We usually believe we understand something until we try to put it into words, and then a half-known step suddenly appears. Filling that gap is exactly the work learning requires. A third reason is motivation: students who expect to teach somebody else study longer and take the task more seriously, perhaps because they do not want to look foolish.

Schools use the idea in many forms. In peer tutoring, an older student helps a younger one, and both gain. In a technique called jigsaw, each student learns one part of a topic and then teaches it to a small group, so the class can only succeed if everyone explains well. Some teachers ask students to write an explanation for next year's class, or to record a short video.

There are limits. A student who teaches wrong information spreads it, and an explanation that sounds confident can still be wrong. Peer teaching works best when the teacher checks the explanation afterwards. Even so, the general lesson is simple and cheap to apply. If you want to know whether you have learned something, try to teach it.`,
    koreanSummary: '다른 사람에게 설명하려고 준비하면 자기 학습이 오히려 좋아지는데, 이를 학습 도우미 효과라고 부른다. 설명은 내용을 스스로 정리하게 만들고, 말로 꺼내는 과정에서 제대로 모르는 부분이 드러나게 한다. 또한 누군가에게 가르칠 것이라는 기대가 공부 시간을 늘린다. 학교에서는 또래 교습이나 모둠별 분담 학습으로 활용한다. 다만 잘못된 내용을 퍼뜨릴 수 있으므로 교사가 설명을 확인하는 절차가 필요하다.',
    questions: [
      { id: 'r49-q1', question: 'What is the protégé effect?', options: ['Learning improves when you prepare to teach someone else', 'Students learn best by testing themselves', 'Older students always get better marks', 'Videos are better than books'], answerIndex: 0, explanation: '다른 사람을 가르칠 준비가 자기 학습을 향상시킨다는 효과다.' },
      { id: 'r49-q2', question: 'Why does explaining expose gaps in understanding?', options: ['Listeners ask hard questions', 'A half-known step appears when you try to put ideas into words', 'Teachers mark the explanation', 'Reading is more exact than speaking'], answerIndex: 1, explanation: '말로 표현하는 순간 반쯤만 아는 단계가 드러난다고 했다.' },
      { id: 'r49-q3', question: 'What does the jigsaw technique require?', options: ['Each student learns the whole topic alone', 'Each student learns one part and teaches it to a group', 'Only the teacher explains everything', 'Students avoid talking to each other'], answerIndex: 1, explanation: '각자 한 부분을 익혀 모둠에 가르쳐야 전체가 성공하는 방식이다.' },
      { id: 'r49-q4', question: 'In the passage, "gaps" refers to:', options: ['Empty spaces in a notebook', 'Parts of the material that are not fully understood', 'Long pauses while speaking', 'Differences in age between students'], answerIndex: 1, explanation: '완전히 이해하지 못한 부분을 가리키는 표현이다.' },
      { id: 'r49-q5', question: 'What is the main idea of the passage?', options: ['Teaching others is an effective way to learn', 'Peer tutoring should be banned', 'Videos are the best study tool', 'Confidence always means understanding'], answerIndex: 0, explanation: '가르치는 행위가 학습에 도움이 된다는 것이 중심 내용이다.' },
    ],
  },
  {
    id: 'read-50', level: 'hard', title: 'Why Local Newspapers Matter',
    passage: `When a local newspaper closes, the announcement is usually quiet. There is no national headline and no memorial service. A website posts a farewell note, the staff lose their jobs, and the town carries on. In the United States alone, roughly one in five local papers has disappeared since 2005, and the places left without one are now described by researchers as news deserts.

The loss is easy to underestimate, because local papers are rarely exciting. They cover school boards, water rates, zoning decisions, court cases, and the ordinary machinery of a place. That work is boring in the way plumbing is boring: nobody notices until it fails. Studies have found that when a local paper closes, fewer candidates run for local office, municipal borrowing costs rise, and fewer people vote in local elections. The pattern appears in several countries, not only one.

Some readers argue that social networks have replaced this function, but the claim does not survive much examination. A neighbourhood group can share a complaint quickly, yet it rarely sends anyone to a council meeting for three hours, and it has no reason to check the budget. National news, meanwhile, is well served and increasingly loud. Coverage of national politics has grown even as coverage of local government has shrunk, which may help to explain why public argument is so intense about distant issues and so thin about nearby ones.

The most promising replacements are non-profit newsrooms, public radio, and small digital sites run by a handful of reporters. Some are supported by members, others by foundations. What they share is a business model that does not depend entirely on advertising. Readers can help in small ways: subscribing, sending a correction, or answering a reporter's question. A town that knows what its council is doing is a different place from one that does not.`,
    koreanSummary: '지역 신문은 화려하지 않지만 학교 운영위원회, 상수도 요금, 재판 같은 지역의 실무를 감시한다. 지역 신문이 문을 닫으면 지역 선거 출마자가 줄고 지방 채권 금리가 오르며 투표율이 낮아진다는 연구가 여러 나라에서 확인되었다. 소셜 미디어나 전국 뉴스가 그 역할을 대신한다는 주장은 설득력이 약하다. 비영리 뉴스룸과 공영 라디오가 대안으로 떠오르고 있으며, 독자도 구독과 정정 제보로 도울 수 있다.',
    questions: [
      { id: 'r50-q1', question: 'What do local papers typically cover according to the passage?', options: ['International diplomacy', 'School boards, water rates, and zoning decisions', 'Only sports results', 'National election campaigns'], answerIndex: 1, explanation: '지역의 학교 운영위원회, 상수도 요금, 구역 결정 등을 다룬다고 했다.' },
      { id: 'r50-q2', question: 'What does research find when a local paper closes?', options: ['More candidates run for office', 'Municipal borrowing costs rise and fewer people vote locally', 'Local taxes fall sharply', 'Newspaper prices drop'], answerIndex: 1, explanation: '지방 채권 금리가 오르고 지역 선거 투표율이 떨어진다고 했다.' },
      { id: 'r50-q3', question: 'Why does the writer doubt that social networks replace local papers?', options: ['They are too slow to share anything', 'They rarely send anyone to meetings or check budgets', 'They are illegal in many towns', 'They employ no engineers'], answerIndex: 1, explanation: '회의에 사람을 보내거나 예산을 확인하지는 않는다는 점을 지적한다.' },
      { id: 'r50-q4', question: 'In the passage, "news deserts" refers to places:', options: ['Where papers have disappeared and coverage is scarce', 'Where reporters gather for holidays', 'With too many newspapers', 'That receive only national news by law'], answerIndex: 0, explanation: '지역 신문이 사라져 보도 공백이 생긴 지역을 가리키는 말이다.' },
      { id: 'r50-q5', question: 'What is the writer\'s main point?', options: ['Local reporting performs a service that nothing else fully replaces', 'National news should be reduced', 'Social networks are the future of journalism', 'Newspapers should ignore budgets'], answerIndex: 0, explanation: '지역 보도의 고유한 기능과 그 공백의 위험을 강조하는 글이다.' },
    ],
  },
];
