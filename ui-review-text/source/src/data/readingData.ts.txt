// 독해 지문 80편 — 각 지문당 250~400단어 + 5문항 (직접 작성한 학습용 텍스트)
import { ReadingPassage } from '../types';
import { readingPassages2 } from './readingData2';
import { readingPassages3 } from './readingData3';
import { readingPassages4 } from './readingData4';
import { readingPassages5 } from './readingData5';
import { readingPassages6 } from './readingData6';
import { readingPassages7 } from './readingData7';
import { readingPassages8 } from './readingData8';
import { readingPassages9 } from './readingData9';
import { readingPassages10 } from './readingData10';
import { readingPassages11 } from './readingData11';
import { readingPassages12 } from './readingData12';
import { readingPassages13 } from './readingData13';
import { readingPassages14 } from './readingData14';
import { readingPassages15 } from './readingData15';
import { readingPassages16 } from './readingData16';
import { readingPassages18 } from './readingData18';
import { readingPassages19 } from './readingData19';
import { readingPassages20 } from './readingData20';
import { readingPassages21 } from './readingData21';
import { readingPassages22 } from './readingData22';
import { readingPassages23 } from './readingData23';
import { readingPassages24 } from './readingData24';
import { readingPassages25 } from './readingData25';
import { readingPassages26 } from './readingData26';
import { readingPassages27 } from './readingData27';
import { readingPassages28 } from './readingData28';
import { readingPassages29 } from './readingData29';
import { readingPassages30 } from './readingData30';
import { readingPassages31 } from './readingData31';
import { readingPassages32 } from './readingData32';
import { readingPassages33 } from './readingData33';
import { readingPassages34 } from './readingData34';
import { readingPassages35 } from './readingData35';
import { readingPassages36 } from './readingData36';
import { readingPassages37 } from './readingData37';
import { readingPassages38 } from './readingData38';
import { readingPassages39 } from './readingData39';
import { readingPassages40 } from './readingData40';
import { readingPassages41 } from './readingData41';
import { readingPassages42 } from './readingData42';
import { readingPassages43 } from './readingData43';
import { readingPassages44 } from './readingData44';
import { readingPassages45 } from './readingData45';
import { readingPassages46 } from './readingData46';
import { readingPassages47 } from './readingData47';
import { readingPassages48 } from './readingData48';
import { readingPassages49 } from './readingData49';
import { readingPassages50 } from './readingData50';
import { readingPassages51 } from './readingData51';
import { readingPassages52 } from './readingData52';
import { readingPassages53 } from './readingData53';
import { readingPassages54 } from './readingData54';
import { readingPassages55 } from './readingData55';
import { readingPassages56 } from './readingData56';
import { readingPassages57 } from './readingData57';

const readingPassagesBase: ReadingPassage[] = [
  {
    id: 'read-01', level: 'easy', title: 'A Morning Routine',
    passage: `Every morning, Emma wakes up at six o'clock. She stretches for a few minutes and then goes to the kitchen. She drinks a glass of water and eats a simple breakfast: toast with butter and a banana. After breakfast, she brushes her teeth and gets dressed. She likes to wear comfortable clothes on weekdays. Then she walks to the bus stop. The bus comes at seven fifteen, and it takes her to school in about twenty minutes. Emma likes her morning routine because it is calm and predictable. She believes a good morning leads to a good day`,
    koreanSummary: '에마는 매일 아침 6시에 일어나 물을 마시고 간단한 아침을 먹은 뒤 버스를 타고학교에 간다는 그녀는 이 잔잔하고 панели predictable 한 아침 루틴을 좋아한다는',
    questions: [
      { id: 'r01-q1', question: 'What time does Emma wake up?', options: ['At five o\'clock', 'At six o\'clock', 'At seven o\'clock', 'At seven fifteen'], answerIndex: 1, explanation: '첫 문장에 "wakes up at six o\'clock"이라고 나옵니다는' },
      { id: 'r01-q2', question: 'How does Emma go to school?', options: ['By car', 'By bicycle', 'By bus', 'On foot'], answerIndex: 2, explanation: '버스를 타고학교에 간다고 했으므로 By bus 가 정답입니다는' },
      { id: 'r01-q3', question: 'Why does Emma like her morning routine?', options: ['Because it is fast', 'Because it is exciting', 'Because it is calm and predictable', 'Because it is difficult'], answerIndex: 2, explanation: '마지막 문장에서 "calm and predictable"하다고 말합니다는' },
    ],
  },
  {
    id: 'read-02', level: 'easy', title: 'The Library Cat',
    passage: `In a small town, there is a library with a special resident: a cat named Miso. Miso is orange and very friendly. Every day, she sleeps on the warm windowsill in the reading room. Children come to the library after school, and they always look for Miso first. She lets them pet her while they read their books. The librarian says Miso makes the library feel like home. Studies show that pets can reduce 스트레스s, and Miso proves it every day. Last year, the town even held a festival for her birthday. Hundreds of people came to celebrate the little cat who loves books`,
    koreanSummary: '작은 마을 도서관에는 미소라는 이름의 고양이가 산다는 아이들은 방과후 미소를 찾아와 책을 읽으며 그녀를 쓰다듬는다는 작년에는 미소의 생일 축제까지 열렸다고 한다는',
    questions: [
      { id: 'r02-q1', question: 'Where does Miso sleep?', options: ['On a chair', 'On the windowsill', 'Under the desk', 'On the bookshelf'], answerIndex: 1, explanation: '"sleeps on the warm windowsill"이라고 했습니다는' },
      { id: 'r02-q2', question: 'What do children do with Miso?', options: ['They feed her', 'They pet her while reading', 'They take her home', 'They play ball with her'], answerIndex: 1, explanation: '아이들이 책을 읽는 동안 미소를 쓰다듬는다고 했습니다는' },
      { id: 'r02-q3', question: 'Why does the librarian like Miso?', options: ['Because she catches mice', 'Because she is quiet', 'Because she makes the library feel like home', 'Because she reads books'], answerIndex: 2, explanation: '사서은 미소가 도서관을 집처럼 느끼게 한다고 말했습니다는' },
    ],
  },
  {
    id: 'read-03', level: 'easy', title: 'The Power of Habits',
    passage: `Habits shape our lives more than we think. A habit is something we do regularly, often without thinking. Brushing our teeth is a habit. So is checking our phone in the morning. Some habits are good, like exercising or reading. Others are not, like staying up too late. The good news is that habits can be changed. Scientists say it takes about two months to form a new habit. The key is to start small. If you want to read more, start with five pages a day. If you want to exercise, start with ten minutes. Small habits lead to big changes over time`,
    koreanSummary: '습관은 Samsung our lives 를 좌우한다는 새 습관을 만드는 데는 약 두 달이 걸린다고 과학자들은 말하며, 작은 것부터 시작하는 것이 핵심이다는',
    questions: [
      { id: 'r03-q1', question: 'According to the passage, how long does it take to form a new habit?', options: ['About one week', 'About two weeks', 'About one month', 'About two months'], answerIndex: 3, explanation: '"about two months"라고 했습니다는' },
      { id: 'r03-q2', question: 'What is the key to changing a habit?', options: ['To start big', 'To start small', 'To stop completely', 'To wait for motivation'], answerIndex: 1, explanation: '"The key is to start small"이라고 했습니다는' },
      { id: 'r03-q3', question: 'Which of these is mentioned as a good habit?', options: ['Staying up late', 'Checking the phone first thing', 'Exercising', 'Skipping breakfast'], answerIndex: 2, explanation: '운동(exercising)과 독서(reading)가 좋은 습관의 예로 나옵니다는' },
    ],
  },
  {
    id: 'read-04', level: 'medium', title: 'Why We Sleep',
    passage: `Sleep is one of the most important things for our health, yet many people do not get enough of it. During sleep, our body repairs itself. Our brain processes the information we learned during the day and stores it as memory. People who sleep well tend to learn faster and remember more. On the other hand, lack of sleep can cause serious problems. It weakens the immune system, makes it harder to concentrate, and can even affect our mood. Experts recommend that adults sleep seven to nine hours each night. Simple habits can help: going to bed at the same time, avoiding screens before bed, and keeping the bedroom dark and cool. Good sleep is not a luxury. It is a necessity for a healthy life`,
    koreanSummary: '수면은 건강에 가장중요하지만 many people 은 충분히 자지 못한다는 수면 중 뇌는 낮에 배운 정보를 기억으로 저장하고, 수면 부족은 면역력 저하와 집중력 감소를 일으킨다는 성인은 7~9시간이 적당하다는',
    questions: [
      { id: 'r04-q1', question: 'What does our brain do during sleep?', options: ['It forgets old memories', 'It processes and stores the day\'s information as memory', 'It stops working completely', 'It creates new ideas only'], answerIndex: 1, explanation: '수면 중 뇌가 낮에 배운 정보를 처리해 기억으로 저장한다고 했습니다는' },
      { id: 'r04-q2', question: 'Which is NOT mentioned as a result of lack of sleep?', options: ['A weaker immune system', 'Difficulty concentrating', 'Better memory', 'Mood changes'], answerIndex: 2, explanation: '수면 부족의결과로 면역력 약화, 집중 곤란, 기분 변화가언급되지만 기억력 향상은 언급되지 않았습니다는' },
      { id: 'r04-q3', question: 'How many hours of sleep do experts recommend for adults?', options: ['Five to six', 'Six to seven', 'Seven to nine', 'Nine to ten'], answerIndex: 2, explanation: '성인에게 7~9시간을 권장한다고 했습니다는' },
    ],
  },
  {
    id: 'read-05', level: 'medium', title: 'The Story of Honey',
    passage: `Honey is one of the oldest natural foods humans have used. Bees make honey from the nectar of flowers. Inside the hive, bees store the nectar and fan it with their wings to remove water. When the water content drops, the nectar becomes honey. A single bee produces only about one twelfth of a teaspoon of honey in its lifetime, but a whole colony can make over thirty kilograms in a year. Honey never spoils. Archaeologists have found pots of honey in ancient Egyptian tombs that are still edible after thousands of years. That is because honey has natural antibacterial properties. Today, honey is used not only as a sweetener but also in medicine and cosmetics. Its long history shows how remarkable this simple food is`,
    koreanSummary: '꿀은 인류가 사용한 가장 오래된 천연 식품 중 하나다는 꿀벌 한 마리는 평생 1/12티스푼 정도만 만들지만 한 무리는 1년에 30kg 이상 만든다는 꿀은 절대 상하지 않는데, 이는 천연 항균 성분 때문이다는',
    questions: [
      { id: 'r05-q1', question: 'How do bees make honey?', options: ['F pollen only', 'F flower nectar, dried by fanning their wings', 'F tree sap', 'F sugar water'], answerIndex: 1, explanation: '꽃의꿀 날개로부쳐어 수분을 제거해 꿀을 만든다고 했습니다는' },
      { id: 'r05-q2', question: 'Why does honey never spoil?', options: ['Because it is very dry', 'Because it has natural antibacterial properties', 'Because it is kept cold', 'Because bees guard it'], answerIndex: 1, explanation: '천연 항균 성분(natural antibacterial properties) 때문이라고 했습니다는' },
      { id: 'r05-q3', question: 'How much honey does one bee produce in its lifetime?', options: ['About one teaspoon', 'About one tablespoon', 'About one twelfth of a teaspoon', 'About one cup'], answerIndex: 2, explanation: '벌 한 마리는 평생 약 1/12 티스푼을 만든다고 했습니다는' },
    ],
  },
  {
    id: 'read-06', level: 'medium', title: 'Cities and Green Spaces',
    passage: `Modern cities are growing fast, and green spaces are disappearing. Parks, gardens, and forests inside cities are important for many reasons. They clean the air, reduce noise, and lower temperatures in summer. Studies show that people who live near parks are healthier and happier. Green spaces also give children a safe place to play and help communities come together. However, building parks costs money, and city governments often choose offices or apartments instead. Some cities are now changing this. Seoul, for example, has created many small parks and rooftop gardens. Citizens say these spaces make the city feel more livable. As more people move to cities, protecting green space will become one of the most important challenges for urban planners`,
    koreanSummary: '현대 도시가 빠르게 성장하면서 녹지가 사라지고 있다는 공원은 공기를정화하고 소음을 줄이며 여름 온도를 낮추고, 공원 근처에 사는사람들이 더 건강하고행복하다는연구 결과가 있다는 서울도 작은 공원과 옥상정원을 많이 만들고 있다는',
    questions: [
      { id: 'r06-q1', question: 'According to the passage, why are green spaces important in cities?', options: ['Only because they look beautiful', 'They clean the air, reduce noise, and lower temperatures', 'Only for children to play', 'They make buildings cheaper'], answerIndex: 1, explanation: '공기가정화되고 소음이 줄고 여름 기온이 낮아진다고 했습니다는' },
      { id: 'r06-q2', question: 'What do studies say about people living near parks?', options: ['They are less healthy', 'They are healthier and happier', 'They pay more taxes', 'They move away quickly'], answerIndex: 1, explanation: '공원 근처에 사는사람들이 더 건강하고행복하다고 했습니다는' },
      { id: 'r06-q3', question: 'What is one challenge mentioned for future city planning?', options: ['Building more roads', 'Protecting green space as cities grow', 'Finding cheap land', 'Reducing the number of citizens'], answerIndex: 1, explanation: '도시가 커질수록 녹지 보호가중요한과제가 될 것이라고 했습니다는' },
    ],
  },
  {
    id: 'read-07', level: 'hard', title: 'The Science of Happiness',
    passage: `What makes people happy? For a long time, scientists believed happiness depended mostly on money and success. Recent studies, however, show a different picture. Researchers at Harvard University have followed hundreds of people for over eighty years. Their conclusion is surprising: the quality of our close relationships is the strongest predictor of long-term happiness. People with warm family ties and good friendships live longer and report higher life satisfaction, even if they are not rich. Money matters, but only up to a point. Once basic needs are met, extra income has little effect on happiness. What does matter is how we spend our time. Experiences, such as traveling or learning new skills, bring more lasting joy than buying things. Also, practicing gratitude — regularly writing down things we are thankful for — has been shown to increase happiness in just a few weeks. In the end, happiness seems less about what happens to us and more about how we choose to see it`,
    koreanSummary: '하버드대학의 80년 이상 연구에 따르면장기행복을 가장강하게예측하는 것은 부나성공이 아니라친밀한인간관계의질문이다는 금전은기본욕구가 충족된 이후에는행복에거의 영향을 주지 않는다는 경험과 gratitude 연습이행복을 높인다는',
    questions: [
      { id: 'r07-q1', question: 'What did the Harvard study find to be the strongest predictor of long-term happiness?', options: ['Earning a lot of money', 'Career success', 'The quality of close relationships', 'Living in a big city'], answerIndex: 2, explanation: '친밀한인간관계의질문이장기행복의가장강예측요인라고 했습니다는' },
      { id: 'r07-q2', question: 'According to the passage, what brings more lasting joy than buying things?', options: ['Watching TV', 'Experiences such as traveling', 'Sleeping more', 'Shopping online'], answerIndex: 1, explanation: '여행 같은경험이 물건을 사는 것보다 오래가는기쁨를 준다고 했습니다는' },
      { id: 'r07-q3', question: 'What does the passage say about money and happiness?', options: ['Money has no effect at all', 'Money matters only up to the point where basic needs are met', 'More money always means more happiness', 'Rich people are never happy'], answerIndex: 1, explanation: '기본욕구가 충족되면추가수입는행복에거의영향을 주지 않는다고 했습니다는' },
    ],
  },
  {
    id: 'read-08', level: 'hard', title: 'Artificial Intelligence and Jobs',
    passage: `Artificial intelligence is changing the workplace faster than ever before. Machines can now read documents, answer customer questions, and even drive cars. Some experts worry that millions of jobs will disappear. Others argue that new jobs will be created, just as they were when computers and the internet appeared. History supports this second view: automation has destroyed specific jobs but has also created entirely new industries. However, the speed of change today is unprecedented. Workers may need to learn new skills several times during their careers. Many governments are now investing in retraining programs to help people adapt. Education systems are also changing, focusing more on creativity, communication, and problem-solving — abilities that machines still struggle with. Whether AI becomes a threat or an opportunity depends largely on how societies prepare for it. The key is not to fear technology, but to guide it wisely`,
    koreanSummary: 'AI 가직장을급속히히 바꾸고 있다는일부전문가는 수백만 일자리가 사라질까 우려하지만, 과거처럼새 일자리가 만들어질 것이라는견해도 있다는 오늘날 변화의속도는전례가 없으며,노동자들은생애에 걸쳐 여러 번 새 기술을 배워야 할 수도 있다는사회가어떻게 대비가 핵심이다는',
    questions: [
      { id: 'r08-q1', question: 'What do some experts worry about AI?', options: ['That it will create too many jobs', 'That millions of jobs will disappear', 'That it will slow down work', 'That it is too expensive'], answerIndex: 1, explanation: '수백만 개의 일자리가 사라질까 우려한다고 했습니다는' },
      { id: 'r08-q2', question: 'According to the passage, what abilities do machines still struggle with?', options: ['Reading documents', 'Driving cars', 'Creativity, communication, and problem-solving', 'Answering questions'], answerIndex: 2, explanation: '창의성, 소통,문제해결 같은 능력을 아직잘 못하는로 한다고 했습니다는' },
      { id: 'r08-q3', question: 'What does the author say is the key regarding AI?', options: ['To fear technology', 'To ban new technology', 'To guide it wisely', 'To ignore it completely'], answerIndex: 2, explanation: '기술을두려움 것이 아니라 현명하게 인도하는 것이 핵심이라고 했습니다는' },
    ],
  },
  {
    id: 'read-09', level: 'hard', title: 'The Value of Failure',
    passage: `Most people fear failure, but some of the most successful people in history failed many times before they succeeded. Thomas Edison, the inventor of the light bulb, famously said he had not failed — he had found ten thousand ways that would not work, J.K. Rowling, the author of Harry Potter, was rejected by twelve publishers before one finally agreed to publish her book. These stories show that failure is not the opposite of success; it is part of it. Failure teaches us what does not work, and each attempt brings us closer to what does. Psychologists call this a "growth mindset" — the belief that abilities can be developed through effort. People with a growth mindset see challenges as opportunities to learn, while those with a fixed mindset give up easily. Research shows that praising effort rather than talent helps children develop resilience. In the end, success is not about never falling down. It is about getting back up one more time than you fall`,
    koreanSummary: '대다수 사람은 실패를 두려워하지만, 에디슨이나 롤링 같은 성공한 사람들도 여러 번 실패했다. 실패는 성공의 반대가 아니라 그 일부이며, "성장형 사고(growth mindset)"를 가진 사람은 실패를 배움의 기회로 본다. 성공은 넘어진 횟수가 아니라, 넘어져도 한 번 더 일어서는 것이다.',
    questions: [
      { id: 'r09-q1', question: 'What did Thomas Edison say about his failures?', options: ['That he gave up', 'That he found ten thousand ways that would not work', 'That he never failed', 'That failure is the end'], answerIndex: 1, explanation: '10,000가지의 잘되지 않는 방법을 찾았다고 말했습니다' },
      { id: 'r09-q2', question: 'What is a "growth mindset"?', options: ['The belief that talent is fixed', 'The belief that abilities can be developed through effort', 'The belief that failure is final', 'The belief that success is luck'], answerIndex: 1, explanation: '노력을 통해 능력을발전시킬 수 있다는신념이라고 했습니다는' },
      { id: 'r09-q3', question: 'What does the author say success really is?', options: ['Never failing', 'Getting lucky', 'Getting back up one more time than you fall', 'Having no fear'], answerIndex: 2, explanation: '넘어지지 않는 것이 아니라, 넘어질 때마다 한 번 더 일어서는 것이라고 했습니다는' },
    ],
  },
  {
    id: 'read-10', level: 'hard', title: 'Language and Thought',
    passage: `Does the language we speak shape the way we think? This question has interested scientists for decades. A famous study compared English and Russian speakers. Russian has two different words for light blue and dark blue, while English uses one word, "blue." Researchers found that Russian speakers were faster at telling the two colors apart. This suggests that language can influence even basic perception. Other studies show that speakers of different languages pay attention to different details. For example, English speakers tend to focus more on objects, while speakers of some Asian languages notice relationships and context more. However, most scientists agree that language does not limit thought completely. We can all learn new concepts, whatever our language. Still, learning a second language can give us new ways of seeing the world. It may change not only how we speak, but also how we think. In a globalized world, this makes language learning more valuable than ever`,
    koreanSummary: '우리가 쓰는언어가생각방식결정하가? 러시아어는밝은파랑과 어두운파랑에 다른단어를 쓰는데, 러시아어이야기사람는 두 색을 더빨리 구분했다는언어는지각에도영향을 줄 수 있으며,제2언어 배우면 세상을 보는새로운방법을얻게 된다는',
    questions: [
      { id: 'r10-q1', question: 'What did the study about English and Russian speakers find?', options: ['That English speakers see colors better', 'That Russian speakers were faster at telling light and dark blue apart', 'That language has no effect on perception', 'That Russian has only one word for blue'], answerIndex: 1, explanation: '러시아어이야기자가 밝은파랑과 어두운파랑을 더빨리 구분했다고 했습니다는' },
      { id: 'r10-q2', question: 'What do English speakers tend to focus on, according to the passage?', options: ['Relationships', 'Context', 'Objects', 'Colors'], answerIndex: 2, explanation: '영어이야기자는 사물(object)에 더집중하는 경향이 있다고 했습니다는' },
      { id: 'r10-q3', question: 'What is the main conclusion about language and thought?', options: ['Language completely limits thought', 'Language does not limit thought completely, but learning another language gives new ways of seeing the world', 'All languages think the same way', 'Thought is impossible without language'], answerIndex: 1, explanation: '언어가 생각을 완전히 제한하지는 않지만, 제2 언어를 배우면 세상을 보는 새로운 방법을 얻는다는 것입니다' },
    ],
  },
];

// 전체 지문 합치기 (총 800편)
export const readingPassages: ReadingPassage[] = [...readingPassagesBase, ...readingPassages2, ...readingPassages3, ...readingPassages4, ...readingPassages5, ...readingPassages6, ...readingPassages7, ...readingPassages8, ...readingPassages9, ...readingPassages10, ...readingPassages11, ...readingPassages12, ...readingPassages13, ...readingPassages14, ...readingPassages15, ...readingPassages16, ...readingPassages18, ...readingPassages19, ...readingPassages20, ...readingPassages21, ...readingPassages22, ...readingPassages23, ...readingPassages24, ...readingPassages25, ...readingPassages26, ...readingPassages27, ...readingPassages28, ...readingPassages29, ...readingPassages30, ...readingPassages31, ...readingPassages32, ...readingPassages33, ...readingPassages34, ...readingPassages35, ...readingPassages36, ...readingPassages37, ...readingPassages38, ...readingPassages39, ...readingPassages40, ...readingPassages41, ...readingPassages42, ...readingPassages43, ...readingPassages44, ...readingPassages45, ...readingPassages46, ...readingPassages47, ...readingPassages48, ...readingPassages49, ...readingPassages50, ...readingPassages51, ...readingPassages52, ...readingPassages53, ...readingPassages54, ...readingPassages55, ...readingPassages56, ...readingPassages57];
