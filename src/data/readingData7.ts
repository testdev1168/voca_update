// 독해 지문 61~70번 (10편, 250~400단어 + 5문항)
import { ReadingPassage } from '../types';

export const readingPassages7: ReadingPassage[] = [
  {
    id: 'read-61', level: 'easy', title: 'The Art of Slow Travel',
    passage: `Most tourists try to see as much as possible in as little time as possible. They take a morning train to one city, a bus to the next, and spend the evening packing again. This style of travel is exhausting, and it often leaves people with a list of places they cannot really remember. A growing number of travellers are choosing a different approach called slow travel.

Slow travel means staying longer in one place and moving less often. Instead of visiting five cities in a week, a slow traveller might spend the whole week in a single town. They rent an apartment, shop at the local market, and learn the names of the people at the cafe on the corner. The days fill with small discoveries rather than famous landmarks, and the pace feels closer to ordinary life.

The benefits are practical as well as pleasant. Moving less costs less money and produces less pollution. Travellers who stay longer also spend more of their money in the local economy, because they buy food, classes, and services from residents instead of buying packaged tours. Many report that they feel less tired and remember their trips more clearly than rushed travellers do.

Slow travel does not mean doing nothing. It means trading quantity for depth. A traveller who spends three days walking the same streets, trying different restaurants, and talking to shopkeepers will often know a place better than one who has seen ten famous sights in a hurry. The best souvenir of a trip, after all, is not another photograph but a real understanding of how people there live.`,
    koreanSummary: '대부분의 관광객은 짧은 시간에 많은 곳을 보려다 지치고 정작 장소를 제대로 기억하지 못한다. 그래서 오래 머물며 적게 이동하는 여유로운 여행 방식이 주목받고 있다. 한 고장에 머물며 현지 시장과 카페를 이용하면 비용과 오염도 줄고 현지 경제에 더 많은 돈이 들어간다. 이동이 적어 덜 피곤하고 여행을 더 선명하게 기억한다고 한다.',
    questions: [
      { id: 'r61-q1', question: 'What is slow travel?', options: ['Visiting five cities in one week', 'Staying longer in one place and moving less often', 'Travelling only by airplane', 'A trip that costs nothing'], answerIndex: 1, explanation: '한 곳에 오래 머물며 자주 이동하지 않는 여행 방식이라고 정의했다.' },
      { id: 'r61-q2', question: 'Why do slow travellers spend more in the local economy?', options: ['Because they buy food and services from residents', 'Because they only stay in luxury hotels', 'Because they buy expensive tours', 'Because they do not spend money at all'], answerIndex: 0, explanation: '현지 주민에게서 음식과 서비스를 사기 때문에 지역 경제에 돈이 더 들어간다고 했다.' },
      { id: 'r61-q3', question: 'What can be inferred about rushed tourists?', options: ['They remember their trips clearly', 'They often cannot really remember the places they visited', 'They never feel tired', 'They always travel slowly'], answerIndex: 1, explanation: '급하게 많은 곳을 다니다 보면 정작 방문한 장소를 제대로 기억하지 못한다는 함의가 있다.' },
      { id: 'r61-q4', question: 'In the passage, "landmarks" most nearly means:', options: ['Famous places or buildings that identify a location', 'Luggage for a trip', 'Local residents', 'Train schedules'], answerIndex: 0, explanation: '특정 장소를 상징하는 유명한 건물이나 명소를 가리킨다.' },
      { id: 'r61-q5', question: 'What is the main idea of the passage?', options: ['Slow travel trades the number of places for a deeper experience', 'Slow travel is too expensive for anyone', 'Famous sights are worthless', 'Everyone should visit five cities a week'], answerIndex: 0, explanation: '장소의 수보다 경험의 깊이를 택하는 것이 이 글의 요지다.' },
    ],
  },
  {
    id: 'read-62', level: 'easy', title: 'The Secret of Fermentation',
    passage: `Long before refrigerators existed, people found a way to keep food fresh and to make it taste better. That way is fermentation, and it is behind some of the world's most loved foods: kimchi, yogurt, bread, cheese, soy sauce, and vinegar. Fermentation is one of the oldest food technologies, and it is still everywhere in modern kitchens.

Fermentation happens when tiny living things, mostly microbes such as bacteria and yeast, break down sugars in food. In the process they produce acids, alcohol, or gases that change the taste and protect the food from harmful germs. Yogurt becomes thick and sour because bacteria turn milk sugar into lactic acid. Bread rises because yeast releases carbon dioxide gas. Kimchi gets its sharp flavor from lactic acid bacteria working on salted vegetables.

Fermented foods are popular not only for their taste. Many contain live microbes that are good for the digestive system, which is why they are often called probiotic foods. Studies also suggest that fermented foods may help control blood sugar and support the immune system, though scientists are still learning exactly how much they help.

Making fermented food at home is easier than it sounds. All it takes is the right ingredient, a little salt, time, and patience. A jar of vegetables with salt in a warm corner of the kitchen can turn into kimchi in a week or two. In this way, ordinary people have been running small chemistry experiments in their kitchens for thousands of years.`,
    koreanSummary: '냉장고가 없던 시절부터 사람들은 발효를 이용해 음식을 오래 보관하고 맛을 좋게 했다. 김치, 요구르트, 빵, 치즈, 간장 등이 모두 발효 식품이다. 미생물이 당을 분해하면서 산과 가스를 만들어 해로운 균을 막고 풍미를 낸다. 발효 식품 속 유익균은 소화와 면역에 도움을 줄 수 있다고 알려져 있다. 집에서도 재료와 소금, 시간만 있으면 쉽게 만들 수 있다.',
    questions: [
      { id: 'r62-q1', question: 'What happens during fermentation?', options: ['Microbes break down sugars and change the food', 'Food is frozen for years', 'Sugar is removed completely', 'The food turns into water'], answerIndex: 0, explanation: '미생물이 당을 분해하면서 산과 가스를 만들어 음식을 바꾼다고 했다.' },
      { id: 'r62-q2', question: 'Why does bread rise?', options: ['Because yeast releases carbon dioxide gas', 'Because it absorbs water from the air', 'Because the oven blows air into it', 'Because salt expands in heat'], answerIndex: 0, explanation: '효모가 이산화탄소를 내뿜어 빵이 부풀기 때문이라고 했다.' },
      { id: 'r62-q3', question: 'What can be inferred about fermented foods?', options: ['They are a very new invention', 'People have been making them at home for thousands of years', 'They cannot be made outside factories', 'They always taste sweet'], answerIndex: 1, explanation: '집 부엌에서 수천 년 동안 만들어 온 방식이라는 점을 알 수 있다.' },
      { id: 'r62-q4', question: 'In the passage, "probiotic" most nearly means:', options: ['Containing live microbes that are good for health', 'Very expensive to buy', 'Made only in laboratories', 'Containing no sugar at all'], answerIndex: 0, explanation: '건강에 이로운 살아 있는 미생물이 들어 있다는 뜻이다.' },
      { id: 'r62-q5', question: 'What is the passage mainly about?', options: ['How fermentation works and why fermented foods are valued', 'How to build a refrigerator', 'The history of salt mining', 'Why sugar is dangerous'], answerIndex: 0, explanation: '발효의 원리와 발효 식품의 가치를 설명하는 글이다.' },
    ],
  },
  {
    id: 'read-63', level: 'easy', title: 'Why Blue Jeans Took Over the World',
    passage: `Few pieces of clothing are as universal as blue jeans. Today they are worn at school, at work, on farms, and on fashion runways, in almost every country on Earth. Yet jeans began as simple work trousers, and their journey from mines to haute couture is a surprising story of luck, invention, and marketing.

In 1873, a tailor named Jacob Davis and a fabric seller named Levi Strauss received a patent for trousers made of denim with metal rivets at the stress points. The rivets stopped the pockets from tearing, which was a real problem for miners and labourers in the American West. The trousers became popular among cowboys, railroad workers, and farmers because they were strong and cheap.

For decades jeans stayed workwear. Then in the 1950s, young people began wearing them as a symbol of rebellion, and movie stars made them fashionable. Rock musicians, artists, and students all wore them, and by the 1960s and 1970s jeans had become a global fashion item. Designers started adding new styles, colours, and decorations, and jeans appeared on the covers of fashion magazines.

The success of jeans shows how a practical invention can change meaning over time. What began as protection for hard physical work became a symbol of freedom and individuality, and finally a luxury product sold at high prices. Today a pair of jeans can cost anywhere from a few dollars to several hundred, yet almost everyone owns at least one pair. Few other garments have travelled so far from their origins.`,
    koreanSummary: '청바지는 1873년 광부와 노동자의 튼튼한 작업복으로 시작되었다. 주머니가 찢어지는 것을 막으려고 리벳을 달았고 미국 서부에서 큰 인기를 얻었다. 수십 년간 작업복이던 청바지는 1950년대 젊은이들이 반항의 상징으로 입기 시작했고 영화 배우 덕분에 패션이 되었다. 오늘날 전 세계에서 학교와 직장, 런웨이까지 입는 가장 보편적인 옷이 되었다.',
    questions: [
      { id: 'r63-q1', question: 'Why were rivets added to jeans in 1873?', options: ['To make them look brighter', 'To stop the pockets from tearing under hard work', 'To make them heavier', 'To hold mobile phones'], answerIndex: 1, explanation: '혹독한 노동에도 주머니가 찢어지지 않게 하려고 리벳을 달았다고 했다.' },
      { id: 'r63-q2', question: 'Who first wore jeans mainly as workwear?', options: ['Miners, cowboys, railroad workers, and farmers', 'Only fashion models', 'Only kings and queens', 'Only astronauts'], answerIndex: 0, explanation: '광부와 카우보이, 철도 노동자, 농부 같은 노동자들이 주로 입었다.' },
      { id: 'r63-q3', question: 'What can be inferred about jeans in the 1950s?', options: ['They were banned everywhere', 'Young people adopted them as a symbol of rebellion', 'They were only sold in the desert', 'They disappeared completely'], answerIndex: 1, explanation: '젊은 세대가 반항의 상징으로 입기 시작했다는 것을 알 수 있다.' },
      { id: 'r63-q4', question: 'In the passage, "haute couture" refers to:', options: ['High fashion made by famous designers', 'Work clothes for miners', 'Swimming suits', 'Military uniforms'], answerIndex: 0, explanation: '유명 디자이너가 만드는 고급 패션을 가리킨다.' },
      { id: 'r63-q5', question: 'What is the passage mainly about?', options: ['How jeans went from work trousers to a global fashion item', 'How to sew a pocket', 'Why denim is blue only', 'The history of cotton farming'], answerIndex: 0, explanation: '청바지가 작업복에서 세계적인 패션 아이템으로 바뀐 과정을 다룬 글이다.' },
    ],
  },
  {
    id: 'read-64', level: 'easy', title: 'Dogs With Jobs',
    passage: `Dogs have worked alongside humans for thousands of years, and today they do jobs that would be difficult or impossible for machines and people alone. Their most famous role is as a guide for blind people. A guide dog learns to stop at curbs, avoid obstacles, and ignore distractions such as food on the ground. The dog does not decide the destination; it keeps its owner safe on the way.

Other dogs use their extraordinary sense of smell. Search and rescue dogs find people buried under snow, rubble after an earthquake, or lost in forests. Airport dogs sniff luggage for drugs, food, and explosives. Some dogs can even detect diseases: research has shown that trained dogs can smell diabetes, certain cancers, and infections from samples.

In hospitals and schools, therapy dogs visit patients and students to reduce stress and loneliness. The simple act of stroking a calm dog lowers heart rate and blood pressure. Herding dogs still control sheep and cattle on farms around the world, and sled dogs carry supplies across frozen landscapes where vehicles cannot go.

Training a working dog takes months of patience and reward. Not every puppy passes the tests; many become beloved family pets instead. The bond between a working dog and its handler is built on trust, and the dog enjoys the work because it is rewarded with praise and play. In return, these animals give people safety, comfort, and sometimes a second chance at independence.`,
    koreanSummary: '개는 수천 년 동안 사람과 함께 일해 왔고 오늘날에도 맹인 안내견, 수색 구조견, 공항 탐지견, 병원 방문견 등 다양한 역할을 한다. 안내견은 연석에서 멈추고 장애물을 피하며 주인을 안전하게 안내한다. 개는 후각이 뛰어나 눈이나 잔해 아래의 실종자를 찾고 수하물에서 마약과 폭발물을 찾아내기도 한다. 훈련에는 수개월의 인내와 보상이 필요하며, 탈락한 개들은 훌륭한 반려견이 된다.',
    questions: [
      { id: 'r64-q1', question: 'What does a guide dog do?', options: ['It chooses the destination for its owner', 'It keeps its owner safe by stopping at curbs and avoiding obstacles', 'It drives a car', 'It cooks meals'], answerIndex: 1, explanation: '연석에서 멈추고 장애물을 피하며 주인을 안전하게 안내한다고 했다.' },
      { id: 'r64-q2', question: 'Why are dogs used at airports?', options: ['To greet passengers', 'To sniff luggage for drugs, food, and explosives', 'To carry suitcases home', 'To guard the parking lot'], answerIndex: 1, explanation: '수하물에서 마약과 음식, 폭발물을 후각으로 찾아낸다고 했다.' },
      { id: 'r64-q3', question: 'What can be inferred about therapy dogs in hospitals?', options: ['They make patients more stressed', 'Stroking a calm dog can lower stress and blood pressure', 'They are never allowed inside', 'They replace doctors'], answerIndex: 1, explanation: '차분한 개를 쓰다듬으면 심박수와 혈압이 낮아진다는 함의가 있다.' },
      { id: 'r64-q4', question: 'In the passage, "distractions" most nearly means:', options: ['Things that pull attention away from the task', 'Friends who help the dog', 'Extra food rewards', 'New toys'], answerIndex: 0, explanation: '집중을 방해하는 것들을 가리키는 말이다.' },
      { id: 'r64-q5', question: 'What is the passage mainly about?', options: ['The many working roles of dogs and the bond with handlers', 'How to buy dog food', 'Why cats are better than dogs', 'The history of dog breeding only'], answerIndex: 0, explanation: '일하는 개의 다양한 역할과 훈련자와의 신뢰 관계를 다룬 글이다.' },
    ],
  },
  {
    id: 'read-65', level: 'easy', title: 'The First Powered Flight',
    passage: `On a cold December morning in 1903, on the sand dunes of Kitty Hawk, North Carolina, two brothers from Ohio changed the world. Orville and Wilbur Wright had built a flying machine with a wooden frame and cloth wings, powered by a small gasoline engine. Orville took the controls for the first flight. The machine rose into the air, flew for twelve seconds, and landed safely after covering about thirty-six metres. It was the first powered, controlled flight by a heavier-than-air machine.

The brothers made three more flights that day. On the fourth attempt, Wilbur flew for fifty-nine seconds and covered almost two hundred sixty metres. A sudden gust of wind then damaged the machine, and the flights ended. The Wright brothers did not become famous overnight, but newspapers around the world soon reported their achievement, and people began to believe that human flight was possible.

The brothers had spent years studying birds, wind, and engines, and they had tested hundreds of wing designs in a wind tunnel they built themselves. Their success came from careful engineering, not luck. Within a few years, aircraft were carrying passengers, and by the time of the First World War, aeroplanes were used for reconnaissance and combat.

Today more than one hundred thousand flights take off every day, carrying millions of passengers across continents and oceans in hours. None of it would have happened without those twelve seconds on the dunes of Kitty Hawk. The Wright brothers' workshop in Ohio is now a museum, and their bicycle shop reminds us that great inventions often begin in small, ordinary places.`,
    koreanSummary: '1903년 12월 17일 노스캐롤라이나 키티호크의 모래언덕에서 라이트 형제가 가솔린 엔진 비행기로 12초간 비행하는 데 성공했다. 같은 날 네 번째 비행에서는 59초 동안 260미터를 날았다. 형제는 새와 바람을 오래 연구하고 직접 만든 풍동 시설로 수백 가지 날개 설계를 실험했다. 성공은 우연이 아니라 치밀한 공학 덕분이었다. 오늘날 하루 십만 회 넘게 이륙하는 항공의 역사는 그 12초에서 시작했다.',
    questions: [
      { id: 'r65-q1', question: 'How long did the first powered flight last?', options: ['Twelve seconds', 'Twelve minutes', 'One hour', 'Fifty-nine seconds'], answerIndex: 0, explanation: '첫 비행은 12초 동안 진행되었다고 했다.' },
      { id: 'r65-q2', question: 'Where did the Wright brothers make their first flight?', options: ['In Ohio', 'On the sand dunes of Kitty Hawk, North Carolina', 'In Paris', 'On a beach in California'], answerIndex: 1, explanation: '노스캐롤라이나 키티호크의 모래언덕에서 첫 비행을 했다.' },
      { id: 'r65-q3', question: 'What can be inferred about the Wright brothers\' success?', options: ['It was pure luck', 'It came from years of careful study and engineering', 'It happened in one day without preparation', 'It was copied from birds directly'], answerIndex: 1, explanation: '수년간의 연구와 수백 번의 풍동 실험 덕분이라는 점을 알 수 있다.' },
      { id: 'r65-q4', question: 'In the passage, "reconnaissance" most nearly means:', options: ['Spying or gathering information from the air', 'Cooking meals for soldiers', 'Repairing aeroplanes', 'Selling tickets'], answerIndex: 0, explanation: '항공기에서 적 정보를 살피는 정찰 행위를 가리킨다.' },
      { id: 'r65-q5', question: 'What is the passage mainly about?', options: ['The first powered flight and its importance in history', 'How to build a bicycle', 'Weather forecasting in 1903', 'Airports in Ohio only'], answerIndex: 0, explanation: '라이트 형제의 첫 동력 비행과 인류사에서 그 의미를 다룬 글이다.' },
    ],
  },
  {
    id: 'read-66', level: 'medium', title: 'The Deep Sea, Earth\'s Last Frontier',
    passage: `Humans have climbed the highest mountain and walked on the Moon, yet the deepest part of our own oceans remains almost unexplored. The Challenger Deep, in the Mariana Trench in the western Pacific, lies about eleven thousand metres below the surface. Only a handful of people have ever stood on its floor, and fewer have visited it than have walked on the Moon.

The pressure at that depth is crushing: more than one thousand times the pressure at sea level, like having fifty jumbo jets stacked on top of you. Ordinary submarines cannot survive it, so exploration requires specially built vessels with thick titanium hulls. Lights are useless in the permanent darkness, so cameras and robot arms do the seeing.

Life down there is stranger than science fiction. Because no sunlight reaches the bottom, many creatures make their own light through chemical reactions, a phenomenon called bioluminescence. Others survive on the slow rain of dead material from above, and some live near hot chemical vents on the seafloor. New species are discovered on nearly every dive, and scientists estimate that most deep-sea species have not yet been named.

The deep sea also holds clues to the origins of life and to future resources. Minerals on the seafloor are of interest to mining companies, and the unique chemistry of deep-sea organisms may lead to new medicines. Yet the environment is fragile: it takes decades for damage to heal, and plastic waste has already been found in the deepest trench. Protecting this last frontier will require international rules before exploitation begins, not after.`,
    koreanSummary: '인류는 가장 높은 산에 오르고 달에도 다녀왔지만 지구 심해의 가장 깊은 곳은 아직 거의 탐사되지 않았다. 마리아나 해구의 챌린저 디프는 수심 약 만천 미터이며 압력은 해수면의 천 배가 넘는다. 그곳에는 햇빛 대신 스스로 빛을 내는 생물 발광 생명체가 살고 새로운 종이 매번 발견된다. 심해는 생명의 기원과 미래 자원 연구에 실마리를 주지만 쓰레기가 이미 도달할 만큼 취약해서 개발 전에 국제 규칙으로 보호해야 한다.',
    questions: [
      { id: 'r66-q1', question: 'How deep is the Challenger Deep?', options: ['About eleven thousand metres below the surface', 'One hundred metres', 'One thousand metres', 'Fifty thousand metres'], answerIndex: 0, explanation: '약 만천 미터 깊이에 있다고 했다.' },
      { id: 'r66-q2', question: 'Why do many deep-sea creatures produce their own light?', options: ['Because no sunlight reaches the deep ocean floor', 'Because they are afraid of the dark', 'To attract fishermen', 'To warm the water'], answerIndex: 0, explanation: '심해 바닥까지 햇빛이 닿지 않아 스스로 빛을 내기 때문이라고 했다.' },
      { id: 'r66-q3', question: 'What can be inferred about the deep-sea environment?', options: ['It recovers instantly from damage', 'It is fragile and takes a very long time to recover', 'It has no life at all', 'It is warmer than the surface'], answerIndex: 1, explanation: '피해 회복에 수십 년이 걸릴 만큼 취약하다는 함의가 있다.' },
      { id: 'r66-q4', question: 'In the passage, "bioluminescence" means:', options: ['Living things producing their own light through chemical reactions', 'Light from the Moon', 'A kind of submarine lamp', 'Sunlight reflected on water'], answerIndex: 0, explanation: '생물이 화학 반응으로 스스로 빛을 내는 현상을 가리킨다.' },
      { id: 'r66-q5', question: 'What is the writer\'s main point about the deep sea?', options: ['It must be protected by international rules before exploitation begins', 'It should be mined immediately for profit', 'It has nothing worth studying', 'It is already fully explored'], answerIndex: 0, explanation: '개발이 시작되기 전에 국제 규칙으로 보호해야 한다는 주장을 담고 있다.' },
    ],
  },
  {
    id: 'read-67', level: 'medium', title: 'The New Rules of Remote Work',
    passage: `For most of the last century, the daily commute to an office was a fixed part of working life. That changed almost overnight when the pandemic forced millions of people to work from home. Several years later, remote work has not disappeared; it has settled into a new normal that mixes home and office in different ways for different jobs.

The advantages are easy to see. Workers save the time and money of commuting, and many report better focus when they are not interrupted in an open office. Parents can combine work with childcare, and people in small towns can take jobs at companies in big cities. Companies, in turn, can hire talent from anywhere in the world, and some have built teams that follow the sun, handing work across time zones so that projects never sleep.

The difficulties are real too. Young employees miss the informal learning that happens beside a desk. Home workers often struggle to separate work from rest, and loneliness is a common complaint. Some managers worry that company culture weakens when people rarely meet, and a few firms have required staff to return to the office several days a week.

Most experts now predict a hybrid future rather than a complete return to offices or a fully remote world. The office is becoming a place for meetings, teamwork, and training, while focused individual work happens at home. What matters is not the location but the result. As one manager put it, nobody asks where the work was done; they only ask whether it was done well.`,
    koreanSummary: '팬데믹 이후 재택근무는 사라지지 않고 집과 사무실을 섞은 새로운 방식으로 자리 잡았다. 통근 시간과 비용을 아끼고 집중이 잘 된다. 하지만 젊은 사원이 비공식적인 배움을 놓치고 외로움을 느끼며, 대면이 줄면 회사 문화가 약해질 수 있다는 우려도 있다. 하이브리드 모델이 가장 유력하다는 전망이 많다.',
    questions: [
      { id: 'r67-q1', question: 'What is one advantage of remote work mentioned in the passage?', options: ['Workers save commuting time and money', 'Offices become larger', 'Salaries always double', 'Meetings become longer'], answerIndex: 0, explanation: '통근 시간과 비용을 아낄 수 있다고 했다.' },
      { id: 'r67-q2', question: 'What do some companies do to keep team culture strong?', options: ['They require staff to come to the office several days a week', 'They ban all meetings', 'They close all offices forever', 'They stop hiring young workers'], answerIndex: 0, explanation: '일주일에 며칠은 사무실에 나오도록 요구하는 기업도 있다고 했다.' },
      { id: 'r67-q3', question: 'What can be inferred about the future of work?', options: ['Everyone will return to the office full time', 'A hybrid mix of home and office is the most likely future', 'Remote work will be banned', 'Offices will disappear completely'], answerIndex: 1, explanation: '전문가들은 집과 사무실을 섞은 방식이 가장 유력하다고 본다.' },
      { id: 'r67-q4', question: 'In the passage, "follow the sun" means:', options: ['Teams in different time zones hand work to each other so projects continue around the clock', 'Workers watch sunrise every morning', 'Companies move to the beach', 'Teams only work at noon'], answerIndex: 0, explanation: '시차가 다른 팀들이 일을 이어 받아 밤낮 없이 프로젝트가 이어지는 것을 가리킨다.' },
      { id: 'r67-q5', question: 'What is the main idea of the passage?', options: ['Remote work has created a new hybrid normal with both benefits and challenges', 'Working from home is always perfect', 'Offices will never be used again', 'Commuting is the best part of work'], answerIndex: 0, explanation: '재택근무가 장점과 과제를 모두 지닌 새로운 관행을 만들었다는 글이다.' },
    ],
  },
  {
    id: 'read-68', level: 'medium', title: 'The Fifteen-Minute City',
    passage: `Imagine a city where everything you need daily, a school, a grocery store, a doctor, a park, and your workplace, is within fifteen minutes of your home on foot or by bicycle. This idea, called the fifteen-minute city, was developed by the urban planner Carlos Moreno and has become one of the most discussed concepts in city planning today. Paris has adopted it officially, and cities from Melbourne to Milan are experimenting with it.

The idea is simple: instead of building cities around cars, build them around people. When daily needs are close, people drive less, pollution falls, and local shops do better because neighbours walk past them every day. Streets can be redesigned with more trees, benches, and bike lanes, and public space becomes a place to meet rather than just a road to pass through.

Critics raise fair concerns. Not every city can be reorganised this way, especially cities built around highways and shopping malls far from homes. There is also a risk that popular central neighbourhoods become more expensive, pushing poorer residents to the edges. Supporters answer that the goal is not to make one perfect centre but to create several smaller centres so that every district has its own shops and services.

Whether or not the exact fifteen-minute model spreads everywhere, it has already changed the conversation. Planners now ask a new question of every project: will this make daily life easier for the people who live nearby? In an age of traffic, pollution, and loneliness, a city that lets you live well within a short walk of home looks less like a dream and more like common sense.`,
    koreanSummary: '일상에 필요한 학교, 가게, 병원, 공원, 직장이 집에서 도보나 자전거로 15분 거리에 있는 도시가 15분 도시 구상이다. 파리를 비롯한 여러 도시가 도입을 시도하고 있다. 자동차 중심에서 사람 중심으로 도시를 바꾸면 운전이 줄고 오염이 줄며 지역 가게가 살아난다. 다만 모든 도시에 적용하기 어렵고 인기 지역의 집값 상승으로 가난한 주민이 밀려날 수 있다는 우려도 있다. 완벽한 중심 하나가 아니라 모든 동네에 작은 중심을 만드는 것이 핵심이다.',
    questions: [
      { id: 'r68-q1', question: 'What is a fifteen-minute city?', options: ['A city where daily needs are within fifteen minutes on foot or by bike', 'A city that is fifteen years old', 'A city with only fifteen buildings', 'A city where everyone drives fast'], answerIndex: 0, explanation: '일상에 필요한 것이 도보나 자전거로 15분 거리에 있는 도시라고 했다.' },
      { id: 'r68-q2', question: 'What benefit do local shops get from this idea?', options: ['Neighbours walk past them every day', 'All shops close at noon', 'Shops move to the highway', 'Customers never come on foot'], answerIndex: 0, explanation: '이웃이 매일 걸어서 지나다니기 때문에 지역 가게가 활기를 띤다고 했다.' },
      { id: 'r68-q3', question: 'What concern do critics raise?', options: ['Popular central areas may become too expensive for poorer residents', 'There will be too many parks', 'Cars will disappear overnight', 'Nobody will need doctors'], answerIndex: 0, explanation: '인기 있는 중심 지역의 집값이 올라 가난한 주민이 밀려날 수 있다고 지적했다.' },
      { id: 'r68-q4', question: 'In the passage, "city planning" refers to:', options: ['Designing how a city is organised and built', 'Planning a holiday trip', 'Drawing a map of a farm', 'Writing a school timetable'], answerIndex: 0, explanation: '도시가 어떻게 구성되고 건설될지 설계하는 일이다.' },
      { id: 'r68-q5', question: 'What is the main point of the passage?', options: ['Building cities around people within short walking distance improves daily life', 'Cars should be the centre of every city', 'Fifteen minutes is too long to walk', 'All cities are already perfect'], answerIndex: 0, explanation: '사람 중심으로 짧은 거리에 일상을 배치하는 것이 삶을 낫게 한다는 주장을 담았다.' },
    ],
  },
  {
    id: 'read-69', level: 'medium', title: 'How Streaming Changed the Music Industry',
    passage: `In the 1990s, music fans bought CDs in shops and owned their music forever. Then in 1999 a service called Napster let people share songs over the internet for free, and the industry panicked. Instead of disappearing, however, music found a new business model: streaming. Today services such as Spotify, Apple Music, and YouTube Music let listeners play almost any song instantly for a monthly fee or with ads.

Streaming changed how money flows in music. A CD sale paid the artist a clear share, but a stream pays only a fraction of a cent. This means that an artist needs thousands of streams to earn what one CD sale once brought. Superstar artists with hundreds of millions of listeners still earn enormous sums, but most working musicians earn very little from streaming alone.

Because of this, the economics of being a musician have shifted. Touring, merchandise, and direct support from fans on platforms such as Patreon now matter more than record sales ever did. Many artists treat recorded music as advertising for live shows. Playlists have become the new radio: getting a song onto a popular playlist can make an unknown artist famous overnight.

Listeners have gained enormously: for the price of a few CDs a year, they get access to tens of millions of songs, plus recommendations tailored to their taste. Critics point out that the convenience hides the low pay for artists and the environmental cost of huge data centres. The industry is still searching for a fair middle ground, but one thing is certain: the way we listen to music will never go back to the CD shelf.`,
    koreanSummary: '1990년대 CD 시대가 끝나고 1999년 냅스터 이후 음악은 스트리밍 시대로 바뀌었다. 스포티파이 같은 서비스에서 월정액으로 수천만 곡을 들을 수 있다. 하지만 한 번 재생될 때 가수에게 돌아가는 돈은 한 푼의 일부에 불과해 CD 한 장 값에도 미치지 못한다. 그래서 음반 판매보다 공연과 굿즈, 팬의 직접 후원이 음악가 수익의 중심이 되었다. 인기 플레이리스트에 오르면 무명 가수가 하룻밤 사이에 스타가 되기도 한다.',
    questions: [
      { id: 'r69-q1', question: 'What happened in 1999 that changed the music industry?', options: ['Napster let people share songs over the internet', 'CDs were banned worldwide', 'All concerts were cancelled', 'Radio was invented'], answerIndex: 0, explanation: '1999년 냅스터가 인터넷으로 노래를 공유하게 하며 음악 산업을 뒤흔들었다.' },
      { id: 'r69-q2', question: 'Why do many musicians now rely on touring and merchandise?', options: ['Because streaming pays only a fraction of a cent per play', 'Because record sales are at an all-time high', 'Because concerts are free', 'Because they dislike fans'], answerIndex: 0, explanation: '스트리밍 한 번당 수익이 매우 적어 공연과 굿즈가 주수입이 되었기 때문이다.' },
      { id: 'r69-q3', question: 'What can be inferred about playlists?', options: ['They can make an unknown artist famous quickly', 'They have no effect on listeners', 'They are only for classical music', 'They are illegal'], answerIndex: 0, explanation: '인기 플레이리스트에 오르면 무명 가수가 금방 유명해질 수 있다는 함의가 있다.' },
      { id: 'r69-q4', question: 'In the passage, "a fraction of a cent" means:', options: ['A very tiny amount of money', 'A large bonus', 'A full dollar', 'Free money'], answerIndex: 0, explanation: '아주 적은 금액, 한 푼의 일부를 가리킨다.' },
      { id: 'r69-q5', question: 'What is the main idea of the passage?', options: ['Streaming gave listeners huge convenience but left most artists with very low pay', 'Streaming made music more expensive than ever', 'CDs are coming back forever', 'Musicians now earn only from radio'], answerIndex: 0, explanation: '스트리밍이 청취자에게 편의를 주었지만 가수들의 수익은 크게 줄었다는 점을 다룬다.' },
    ],
  },
  {
    id: 'read-70', level: 'medium', title: 'Preparing for the Big Earthquake',
    passage: `Japan sits on the meeting point of four tectonic plates, so earthquakes are a fact of life there. Because a large quake can strike without warning, Japanese society has built preparation into everyday routine. The result is a culture where almost everyone knows what to do when the ground begins to shake.

Technology gives precious seconds. Japan's early warning system detects the first fast waves of a quake and sends alerts to phones, televisions, and trains before the stronger shaking arrives. Those seconds are enough to stop trains, shut off gas, and take cover under a desk. Buildings in Tokyo now include shock absorbers that reduce swaying, and older buildings are being reinforced.

Preparation also happens at home and in schools. Japanese households keep emergency kits with water, food, a flashlight, a radio, and medicine for several days. Families discuss where to meet if they are separated, and schools hold evacuation drills several times a year so that children practise calmly. Furniture is bolted to walls, and heavy objects are kept on low shelves.

Other countries on the Pacific Ring of Fire are studying the Japanese example. Experts say the biggest difference is not technology but habit: in Japan, preparedness is taught from childhood and repeated every year on Disaster Prevention Day. An earthquake cannot be stopped, but its damage can be reduced greatly when a whole society practises for it. The next big one will come; the only question is how ready we will be.`,
    koreanSummary: '일본은 네 개의 지각판이 만나는 곳에 있어 지진이 일상이다. 조기 경보 시스템이 강한 흔들림이 오기 전에 휴대폰과 열차에 경보를 보내 귀중한 수 초를 벌어 준다. 가정마다 물과 음식, 손전등, 라디오가 든 비상 가방을 갖추고 가구를 벽에 고정한다. 학교에서는 일 년에 여러 차례 대피 훈련을 해 아이들이 차분히 행동하도록 한다. 기술보다 중요한 것은 어릴 때부터 반복되는 대비 습관이다.',
    questions: [
      { id: 'r70-q1', question: 'What does Japan\'s early warning system do?', options: ['It predicts earthquakes weeks ahead', 'It sends alerts before the strong shaking arrives, giving people seconds to react', 'It stops all earthquakes', 'It only works at night'], answerIndex: 1, explanation: '강한 흔들림이 오기 전에 경보를 보내 몇 초의 시간을 벌어 준다고 했다.' },
      { id: 'r70-q2', question: 'What is usually in a Japanese emergency kit?', options: ['Water, food, a flashlight, a radio, and medicine', 'Only toys', 'Only expensive electronics', 'Nothing at all'], answerIndex: 0, explanation: '물, 음식, 손전등, 라디오, 약 등이 들어 있다고 했다.' },
      { id: 'r70-q3', question: 'What can be inferred about Japanese schools?', options: ['They never practise for disasters', 'Children practise evacuation drills several times a year', 'They close during every small tremor', 'They only teach math'], answerIndex: 1, explanation: '일 년에 여러 차례 대피 훈련을 해서 아이들이 차분히 행동한다는 것을 알 수 있다.' },
      { id: 'r70-q4', question: 'In the passage, "take cover" means:', options: ['Protect yourself from falling objects, for example under a desk', 'Cover the television', 'Leave the country', 'Open all the windows'], answerIndex: 0, explanation: '책상 아래로 들어가는 등 떨어지는 물건으로부터 몸을 지키는 것을 가리킨다.' },
      { id: 'r70-q5', question: 'What is the main point of the passage?', options: ['A society that practises preparedness can greatly reduce earthquake damage', 'Earthquakes can be prevented by technology', 'Japan has no earthquakes', 'Emergency kits are unnecessary'], answerIndex: 0, explanation: '사회 전체가 대비를 습관처럼 하면 지진 피해를 크게 줄일 수 있다는 글이다.' },
    ],
  },
];
