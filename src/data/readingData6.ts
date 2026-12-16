// 독해 지문 51~60번 (10편, 250~400단어 + 5문항)
import { ReadingPassage } from '../types';

export const readingPassages6: ReadingPassage[] = [
  {
    id: 'read-51', level: 'hard', title: 'Quantum Computing Explained',
    passage: `For a hundred years, quantum mechanics has been the strange and successful description of the very small. A quantum computer uses that strangeness directly, and it promises to solve certain problems that would take an ordinary computer longer than the age of the universe. The promise is real, and so is the exaggeration, which is why the subject needs a careful look.

An ordinary computer stores information in bits, each of which is either zero or one. A quantum computer uses qubits, which can be in a combination of both states at once, a property called superposition. Two qubits can also be linked so that measuring one tells you something about the other, an effect called entanglement. With enough qubits, the machine can explore many possibilities at the same time, and a carefully designed algorithm can cancel out the wrong answers, leaving the right one. The trick is called interference, and it is where the real difficulty lies: without it, a quantum computer is only a slow, unreliable machine.

The obstacles are formidable. Qubits lose their delicate state when they touch the outside world, so they must be kept near absolute zero and shielded from vibration. Errors appear constantly, and correcting them requires many physical qubits to protect a single logical one. Today the best machines have a few hundred qubits and make mistakes far too often for most practical work.

Still, progress is steady, and a few applications look plausible first: simulating molecules for chemistry and materials, and some kinds of optimisation. The most discussed risk is to cryptography, since a large enough machine could break the codes that protect internet traffic. Governments are already preparing new mathematical methods that quantum computers cannot attack. Nobody knows exactly when such a machine will exist. Predictions range from ten years to several decades, and the honest answer is that no one can say.`,
    koreanSummary: '양자 컴퓨터는 중첩과 얽힘, 간섭을 이용해 기존 컴퓨터로는 사실상 풀 수 없는 문제를 다룰 가능성을 보여 준다. 그러나 큐비트는 외부와 닿으면 상태를 잃어 극저온과 진동 차단이 필요하고, 오류를 고치는 데에도 많은 물리적 큐비트가 든다. 현재 최고 수준의 기계도 수백 개 수준이라 실용에는 이르지 못했다. 분자 시뮬레이션과 최적화가 유력한 초기 응용으로 꼽히며, 암호 해독 위험에 대비한 새 수학 방식이 준비되고 있다. 실현 시점은 누구도 확신하지 못한다.',
    questions: [
      { id: 'r51-q1', question: 'What is superposition?', options: ['A qubit being in a combination of states at once', 'Two qubits forgiving each other', 'A bit that is always zero', 'A computer running two programs'], answerIndex: 0, explanation: '큐비트가 영과 일의 상태를 동시에 가질 수 있는 성질을 가리킨다.' },
      { id: 'r51-q2', question: 'Why must qubits be kept near absolute zero?', options: ['To make them cheaper', 'To prevent them from losing their delicate state', 'To increase their physical size', 'To speed up the cooling fans'], answerIndex: 1, explanation: '외부와 접촉하면 상태를 잃기 때문에 극저온과 진동 차단이 필요하다고 했다.' },
      { id: 'r51-q3', question: 'What does the passage imply about a quantum computer without interference?', options: ['It would be faster than any other machine', 'It would be slow and unreliable', 'It would need no qubits at all', 'It would break immediately'], answerIndex: 1, explanation: '간섭이 없으면 느리고 신뢰할 수 없는 기계에 그친다고 명시했다.' },
      { id: 'r51-q4', question: 'In the passage, "formidable" most nearly means:', options: ['Very difficult to overcome', 'Extremely cheap', 'Easily solved', 'Rather boring'], answerIndex: 0, explanation: 'formidable 은 극복하기 매우 어렵다는 뜻으로 쓰였다.' },
      { id: 'r51-q5', question: 'What is the writer\'s overall attitude?', options: ['Hopeful but realistic about the obstacles and the timing', 'Convinced that quantum computers are useless', 'Certain that they will arrive within a year', 'Interested only in the advertising'], answerIndex: 0, explanation: '가능성은 인정하되 장애물과 시점의 불확실성을 솔직히 밝히는 태도다.' },
    ],
  },
  {
    id: 'read-52', level: 'medium', title: 'The Cost of Fast News',
    passage: `Not long ago, a newspaper that learned of a serious event had hours, sometimes a whole day, to check what had happened. Today the first version may appear within minutes, and often it appears without a single telephone call. The change has brought obvious benefits: warnings travel faster, and a distant disaster is visible almost at once. It has also brought a cost that is rarely counted.

The first cost is error. A breaking report is written from fragments, and fragments are often wrong: the number of people involved, the name of a street, the cause of a fire. Most of these mistakes are corrected later, but corrections travel far more slowly than the original claim. A false name can follow an innocent person for years, and by the time the story is fixed, few people are reading it.

The second cost is to the newsroom itself. When speed is the measure of success, careful checking looks like laziness. Reporters describe a pressure to publish something, anything, to keep the audience from leaving. Verification takes time and money, and it produces nothing visible when the story turns out to be true. It is easy to cut, and impossible to replace afterwards.

The third cost is to the audience. Readers who see three contradictory versions of the same event within an hour may reasonably conclude that nobody knows anything, and that conclusion, applied too widely, damages trust in all reporting.

None of this argues for a return to slow, comfortable ignorance. It argues for a division of labour. It is reasonable to say quickly what is known, and to say clearly what is not known yet. Some organisations now publish a live page that separates confirmed facts from unconfirmed claims. Others have brought back the habit of waiting twenty minutes before the first post. Speed is valuable, but it is not the same thing as being right.`,
    koreanSummary: '속보 경쟁은 경고를 빠르게 전한다는 장점이 있지만 대가도 크다. 단편적인 정보로 쓴 첫 보도는 틀리기 쉽고, 정정은 원래 주장보다 훨씬 느리게 퍼진다. 속도가 성과의 척도가 되면 검증은 게으름처럼 보이게 되고, 언론사는 검증에 드는 시간과 비용을 줄이게 된다. 서로 모순되는 보도를 잇달아 접한 독자는 모든 보도를 불신하게 될 수 있다. 해법은 확인된 사실과 미확인 주장을 구분해 전하는 절제된 방식이다.',
    questions: [
      { id: 'r52-q1', question: 'Why are breaking reports likely to contain errors?', options: ['They are written from fragments of information', 'Reporters are not trained at all', 'Editors are on holiday', 'Readers demand mistakes'], answerIndex: 0, explanation: '단편적인 정보로 급히 작성되기 때문에 틀리기 쉽다고 했다.' },
      { id: 'r52-q2', question: 'What is the cost to the newsroom described in the third paragraph?', options: ['Verification is cut because it is invisible and slow', 'Reporters earn higher salaries', 'Audiences stop reading at night', 'Printing machines break down'], answerIndex: 0, explanation: '검증은 시간과 돈이 들고 성과가 눈에 보이지 않아 줄이기 쉽다는 지적이다.' },
      { id: 'r52-q3', question: 'What can be inferred about corrections?', options: ['They spread faster than the original report', 'Their slowness means false claims can last', 'They are never published', 'They are written by the audience'], answerIndex: 1, explanation: '정정이 느리게 퍼져 거짓 정보가 오래 남을 수 있다는 점을 추론할 수 있다.' },
      { id: 'r52-q4', question: 'In the passage, "a division of labour" refers to:', options: ['Splitting work between different supporting purposes', 'Hiring more editors than reporters', 'Dividing the audience by age', 'Separating news from advertising sales'], answerIndex: 0, explanation: '빠르게 알릴 일과 확인해 알릴 일을 나누어 역할을 분담하자는 뜻이다.' },
      { id: 'r52-q5', question: 'What is the main point of the passage?', options: ['Speed in news carries hidden costs that need managing', 'Newspapers should stop reporting disasters', 'Audiences prefer silence to news', 'Slow reporting is always better than fast reporting'], answerIndex: 0, explanation: '속보의 대가를 짚고 절제된 방식을 제안하는 글이다.' },
    ],
  },
  {
    id: 'read-53', level: 'medium', title: 'The Story of the Bicycle',
    passage: `The bicycle seems so obvious that it is surprising to learn how long people took to build a useful one. In 1817 a German official named Karl von Drais demonstrated a wooden two-wheeler that a rider pushed along with his feet. It had no pedals, and it was slow, but it showed the essential idea: a machine balanced on two wheels in line could stay upright while moving.

The next decades brought pedals, iron frames, and a great deal of discomfort. The penny-farthing, with its enormous front wheel, was fast but dangerous, and a small stone could send the rider over the handlebars. Then, in the 1880s, came the safety bicycle: two wheels of equal size, a chain driving the rear wheel, and later air-filled tyres. The ride became smooth enough for ordinary people, and a bicycle boom followed.

The social effects were considerable. Bicycles were cheap to run and needed no horse, no driver, and no timetable, so they gave working people and young people a freedom of movement they had not had before. For women the change was especially large. Long skirts were impossible on a bicycle, and the debate over practical clothing helped to loosen the rules of dress. Campaigns for the right to vote used bicycles in their posters, since the machine was a visible sign that a woman could go where she wished.

The car then took the road, and in many countries the bicycle was pushed to the edge. The Netherlands and Denmark kept it, partly by deciding early to build separate paths, and cities everywhere are now rediscovering what those countries never forgot: a bicycle takes a fraction of the space and energy of a car. Electric bicycles have made longer trips possible for people who would never have considered pedalling to work. The machine from 1817 has one advantage that no engine can match: it has not yet been improved out of usefulness.`,
    koreanSummary: '자전거는 1817년 발로 밀어 움직이는 나무 두 바퀴 기구에서 시작되었다. 이후 페달과 철제 프레임이 더해졌고, 1880년대 같은 크기의 두 바퀴와 체인, 공기 타이어를 갖춘 안전형 자전거가 등장하며 대중화되었다. 자전거는 값싸고 운전자도 시간표도 필요 없어 노동자와 젊은이, 특히 여성에게 이동의 자유를 주었다. 자동차 시대에 밀려났지만 네덜란드와 덴마크는 전용 도로를 일찍 만들어 지켰고, 오늘날 도시들이 그 지혜를 다시 배우고 있다.',
    questions: [
      { id: 'r53-q1', question: 'What was true of the 1817 machine?', options: ['It had no pedals and was pushed by the feet', 'It had a chain and air-filled tyres', 'It was faster than a horse', 'It was driven by a small engine'], answerIndex: 0, explanation: '1817년 기구는 페달 없이 발로 밀어 움직였다고 했다.' },
      { id: 'r53-q2', question: 'What made the safety bicycle easier for ordinary people?', options: ['Its enormous front wheel', 'Equal wheels, a chain, and later air-filled tyres', 'A heavier iron frame', 'A seat higher than the handlebars'], answerIndex: 1, explanation: '같은 크기 바퀴와 체인, 공기 타이어 덕분에 승차감이 좋아졌다.' },
      { id: 'r53-q3', question: 'What can be inferred about the effect on clothing?', options: ['Practical clothing became more accepted because of cycling', 'Dress rules became stricter', 'Cyclists were required to wear uniforms', 'Clothing had no connection to cycling'], answerIndex: 0, explanation: '긴 치마로는 자전거를 탈 수 없어 실용적인 옷차림에 대한 논의가 규범을 느슨하게 했다.' },
      { id: 'r53-q4', question: 'In the passage, "a fraction of the space and energy of a car" means a bicycle uses:', options: ['Much less space and energy than a car', 'Slightly more energy than a car', 'The same amount as a car', 'No energy at all'], answerIndex: 0, explanation: '자동차에 비해 아주 적은 공간과 에너지만 쓴다는 뜻이다.' },
      { id: 'r53-q5', question: 'What is the passage mainly about?', options: ['How the bicycle was invented and how it changed society', 'How to repair a bicycle chain', 'Why cars are better than bicycles', 'The rules of cycling races'], answerIndex: 0, explanation: '자전거의 발명 과정과 사회적 영향, 오늘날의 의미를 다룬 글이다.' },
    ],
  },
  {
    id: 'read-54', level: 'hard', title: 'How Small Shops Survive',
    passage: `Every year brings predictions that small independent shops will vanish. Supermarkets will take the groceries, online retailers will take the rest, and the high street will become apartments. Some of this has happened. Yet walk through almost any city and you will find a bookshop, a bakery, and a hardware store that have survived twenty years of this prediction, along with a surprising number of new ones opening.

The advantage of a small shop is not price, and it is not scale. It is knowledge and speed. A good hardware shop sells the right bolt to a person who does not know its name, because the owner has heard the problem a hundred times. A bakery sells bread that was made that morning. An independent bookshop sells a recommendation, which is something no search box has learned to do well. Research on retail suggests that customers who value advice are willing to pay more for it, and that this group is larger than the discount shoppers who dominate headlines.

Survival also depends on boring things. Rents matter more than romance. Shops that own their building, or that signed a long lease before prices rose, have a cushion that others do not. Labour is a constant pressure, and a shop open seven days a week with one owner behind the counter is a business with no spare capacity. Selling online has stopped being an alternative to a physical shop and has become an addition: a small shop with a good website can reach customers who will never visit, and can offer same-day collection.

The most interesting change is in what shops sell. As ordinary goods became easy to buy online, shops that offer an experience, such as a place to sit, a workshop, or a tasting, have grown. That model depends on the neighbourhood being worth visiting, which is why shop owners are often the loudest voices at meetings about parking, trees, and empty buildings. Their business is not only selling things. It is making a street into a place.`,
    koreanSummary: '대형 마트와 온라인 판매에 밀려 골목 상점이 사라질 것이라는 예상은 일부만 맞았다. 작은 가게의 경쟁력은 가격이나 규모가 아니라 지식과 속도에 있다. 이름을 모르는 나사도 맞춰 주는 전문성, 그날 아침 구운 빵, 사람이 건네는 추천이 온라인 검색으로는 대신하기 어렵다. 생존에는 임대료와 인력 같은 현실적인 조건도 결정적이다. 최근에는 앉을 자리나 체험을 파는 가게가 늘고 있으며, 이들은 거리 자체를 볼거리로 만드는 역할도 한다.',
    questions: [
      { id: 'r54-q1', question: 'What does the passage say is the main advantage of small shops?', options: ['Lower prices than online stores', 'Knowledge and speed', 'Larger floor space', 'Government protection'], answerIndex: 1, explanation: '가격이나 규모가 아니라 지식과 속도가 강점이라고 했다.' },
      { id: 'r54-q2', question: 'What role does online selling play for small shops now?', options: ['It replaces the physical shop completely', 'It is an addition that reaches distant customers', 'It is illegal for independent shops', 'It has no effect on them'], answerIndex: 1, explanation: '온라인 판매는 대안이 아니라 보완 수단이 되었다고 했다.' },
      { id: 'r54-q3', question: 'What can be inferred about shops that own their building?', options: ['They are more vulnerable to rent increases', 'They have more room to survive cost pressure', 'They cannot sell online', 'They must close on weekends'], answerIndex: 1, explanation: '건물을 소유했거나 임대료가 오르기 전에 장기 계약을 한 가게는 완충 여력이 있다고 했다.' },
      { id: 'r54-q4', question: 'In the passage, "a cushion" most nearly means:', options: ['Something that softens the effect of a shock', 'A decoration for the window', 'A kind of tax', 'A new employee'], answerIndex: 0, explanation: '충격을 완화해 주는 여유를 뜻하는 비유적 표현이다.' },
      { id: 'r54-q5', question: 'What is the main idea of the passage?', options: ['Small shops survive through expertise, experience, and community value', 'Small shops will all disappear within a decade', 'Price is the only thing customers care about', 'Online selling has ruined every high street'], answerIndex: 0, explanation: '작은 가게가 살아남는 이유를 전문성과 경험, 거리의 가치에서 찾는 글이다.' },
    ],
  },
  {
    id: 'read-55', level: 'easy', title: 'Why We Laugh',
    passage: `Laughter is one of the first sounds a baby makes, and one of the last abilities that a very old person loses. It appears long before speech. Yet for a long time scientists treated laughter as a small topic, not worth serious study. That has changed, and what researchers have found is surprising.

Most laughter has little to do with jokes. When people are recorded talking with friends, they laugh far more often than they make jokes, and the laughter usually comes in the middle of ordinary sentences. It seems to be a social signal, a way of saying that a remark is friendly and that no harm is meant. This may explain why laughter is contagious: we catch it from people around us, especially from people we like. Alone in a room, hardly anyone laughs out loud at a funny video.

Laughter also does something physical. It changes breathing, relaxes muscles, and releases chemicals in the brain that make us feel calmer. Some studies report that people who laugh often feel less stress, though the health benefits are probably smaller than popular books promise. Interestingly, even a forced laugh can help a little, because the body does not always check whether the laugh is real.

Children laugh many times a day, and adults far less, which some researchers take as a warning about adult life rather than a fact about age. The practical lesson is simple. Laughter is easy to produce and costs nothing. It gets stronger with company, and it is one of the fastest ways to turn a difficult conversation into a friendly one.`,
    koreanSummary: '웃음은 말보다 먼저 나타나는 인간의 기본 능력이며, 최근에야 본격적으로 연구되기 시작했다. 사람들은 농담을 할 때보다 친구와 대화할 때 훨씬 자주 웃으며, 이 웃음은 해가 없다는 신호로 쓰인다. 그래서 웃음은 주변 사람에게 옮는다. 웃음은 호흡과 근육을 이완시키고 스트레스를 줄이는 데 도움을 주며, 억지로 웃어도 효과가 조금은 있다. 어린이처럼 자주 웃는 것은 사람 사이를 부드럽게 만드는 손쉬운 방법이다.',
    questions: [
      { id: 'r55-q1', question: 'When do people laugh most often according to recordings?', options: ['While listening to formal speeches', 'In the middle of ordinary conversation with friends', 'While reading alone', 'During examinations'], answerIndex: 1, explanation: '친구와 대화하는 중간에 자주 웃는다고 했다.' },
      { id: 'r55-q2', question: 'Why is laughter described as contagious?', options: ['It spreads an illness', 'We catch it from people around us, especially people we like', 'It is carried by the air', 'It only happens in hospitals'], answerIndex: 1, explanation: '주변 사람, 특히 좋아하는 사람의 웃음을 따라 웃게 된다고 했다.' },
      { id: 'r55-q3', question: 'What can be inferred about watching a comedy alone?', options: ['People rarely laugh out loud', 'People laugh louder than in company', 'Comedy has no effect at all', 'People always cry instead'], answerIndex: 0, explanation: '혼자 있으면 소리 내어 웃는 경우가 거의 없다고 했다.' },
      { id: 'r55-q4', question: 'In the passage, "contagious" most nearly means:', options: ['Easily spread from person to person', 'Dangerous to health', 'Impossible to control by law', 'Very quiet and private'], answerIndex: 0, explanation: '사람에서 사람으로 쉽게 옮는 성질을 뜻한다.' },
      { id: 'r55-q5', question: 'What is the passage mainly about?', options: ['The social and physical nature of laughter', 'How to become a comedian', 'Why jokes are difficult to write', 'The history of comedy films'], answerIndex: 0, explanation: '웃음의 사회적 기능과 신체적 효과를 설명하는 글이다.' },
    ],
  },
  {
    id: 'read-56', level: 'medium', title: 'The Growth of Women\'s Football',
    passage: `In 1920, a women's football team from a factory in Preston, England, played in front of a crowd of more than fifty thousand people. The team was called the Dick Kerr Ladies, they toured the country, and they raised large sums for charity. A year later, the English football association banned women from playing on its grounds, and the reason it gave was that the game was unsuitable for them. The ban lasted fifty years.

That story is unusual only in its details. Women have played football for as long as men have, and in many countries their game has been organised, popular, and then pushed aside. The pattern repeated itself in Brazil, Germany, and the United States, where women's leagues were started, drew crowds, and were closed. The reasons were rarely about ability. Football authorities worried about money, about control of the game, and about the idea that a sport played by women would look improper.

The modern revival began in the 1970s and gathered speed when a world championship was finally held in 1991. Since then the growth has been rapid: professional leagues in many countries, sponsorship, and television audiences that regularly beat the men's game in some markets. Attendance records have been broken repeatedly at recent tournaments, and the technical quality of the football is no longer a subject of argument.

Money remains the difficulty. A large gap in pay and in investment persists, especially at club level, where many players still work other jobs. Medical research has also lagged: studies show that women footballers suffer serious knee injuries at a much higher rate than men, and coaches are only now changing training to address it. Neither problem will be solved by enthusiasm alone, and both are the direct result of decades in which nobody thought the women's game was worth studying.`,
    koreanSummary: '1920년 잉글랜드의 여성 축구단은 오만 명이 넘는 관중 앞에서 경기를 했지만, 이듬해 축구 협회는 여성의 경기를 금지했고 그 금지는 오십 년이나 이어졌다. 브라질과 독일, 미국에서도 여성 리그가 흥행한 뒤 문을 닫는 일이 반복되었고, 그 이유는 실력이 아니라 돈과 통제, 편견이었다. 1991년 세계 대회를 계기로 부흥이 시작되어 관중과 투자 규모가 빠르게 커졌다. 그러나 임금 격차와 무릎 부상 연구의 부족 같은 오래된 문제가 여전히 남아 있다.',
    questions: [
      { id: 'r56-q1', question: 'What did the English football association do in 1921?', options: ['It organised a world championship', 'It banned women from playing on its grounds', 'It paid women players equally', 'It built new stadiums for women'], answerIndex: 1, explanation: '1921년 여성이 협회 구장에서 뛰는 것을 금지했다고 했다.' },
      { id: 'r56-q2', question: 'According to the passage, what did the modern revival begin with?', options: ['A world championship held in 1991', 'A new rule in 1920', 'The invention of television', 'The closure of women leagues'], answerIndex: 0, explanation: '1991년 세계 대회를 계기로 부흥이 빨라졌다고 했다.' },
      { id: 'r56-q3', question: 'What can be inferred from the knee injury statistics?', options: ['Women train less often than men', 'Lack of research left a preventable problem unaddressed', 'The sport is unsuitable for women', 'Injuries are not studied in sport'], answerIndex: 1, explanation: '연구가 뒤처진 탓에 오랫동안 문제가 방치되었다는 점을 추론할 수 있다.' },
      { id: 'r56-q4', question: 'In the passage, "the pattern repeated itself" means that:', options: ['Women leagues were started, popular, then closed elsewhere too', 'The same players moved from country to country', 'The same match was played again', 'Rules were printed twice'], answerIndex: 0, explanation: '여성 리그가 생겼다가 인기를 얻은 뒤 문을 닫는 일이 여러 나라에서 반복되었다는 뜻이다.' },
      { id: 'r56-q5', question: 'What is the passage mainly about?', options: ['The interrupted history and recent growth of women football', 'How to coach a football team', 'Why football is unpopular in Brazil', 'The rules of the 1920 match'], answerIndex: 0, explanation: '여성 축구의 단절된 역사와 최근의 성장을 다룬 글이다.' },
    ],
  },
  {
    id: 'read-57', level: 'medium', title: 'Street Art and the City',
    passage: `Walk through the old industrial quarter of almost any large city and you will find walls covered with paint. Some of the images are large and careful; others are names written in a hurry. The difference between them is the subject of a long argument that is not only about taste.

The tradition begins with graffiti, which arrived with spray cans and spread through American cities in the 1970s. Writing your name on a wall was a way of claiming space in a place where you owned nothing, and authorities answered with fines and cleaning crews. Art dealers later answered differently. In the 1980s, painters who had started on train carriages were shown in galleries, and a market appeared for work that could not be bought, only photographed.

Cities learned to use this energy. A large mural can turn a blank wall beside a car park into something people come to see. Some districts invite artists formally, provide paints, and even ask owners to keep the finished wall for a fixed number of years. The results are cheap landmarks, and photographs of them travel far.

The argument is about what happens next. When murals become famous, visitors arrive, cafes open, and rents rise. The artists who made the neighbourhood interesting are then the first to be pushed out by its success. There is also the simpler question of permission: a mural on a wall the owner agreed to is decoration, while the same painting on a wall the owner did not agree to is damage. Perhaps the honest conclusion is that street art is valuable precisely because it cannot be permanently collected. It belongs to the wall until somebody paints over it, and that is part of what makes people look.`,
    koreanSummary: '거리 예술은 1970년대 스프레이 페인트와 함께 퍼진 낙서에서 출발했다. 당국은 벌금과 청소로 대응했지만 미술 시장은 이를 작품으로 받아들였고, 도시들은 벽화를 관광 자원으로 활용하기 시작했다. 벽화가 유명해지면 방문객과 임대료가 늘면서 정작 작품을 만든 이들이 밀려나는 역설이 생긴다. 또한 소유자의 동의 여부에 따라 그림은 장식이 되기도 하고 훼손이 되기도 한다. 거리 예술의 가치는 영구히 소장할 수 없다는 데 있다.',
    questions: [
      { id: 'r57-q1', question: 'What was writing a name on a wall in the 1970s a way of doing?', options: ['Claiming space where the writer owned nothing', 'Advertising a business', 'Recording the weather', 'Testing new paints for factories'], answerIndex: 0, explanation: '자기 것이 없는 공간에서 자리를 주장하는 방식이었다고 했다.' },
      { id: 'r57-q2', question: 'What do some districts do to encourage murals?', options: ['They fine every painter', 'They invite artists and provide paints', 'They remove all blank walls', 'They forbid photography'], answerIndex: 1, explanation: '지역이 작가를 초청하고 물감을 제공하며 벽을 일정 기간 보존하기도 한다.' },
      { id: 'r57-q3', question: 'What problem follows the success of a mural district?', options: ['Artists are pushed out by rising rents', 'Nobody photographs the walls', 'Paint becomes illegal to sell', 'Visitors stop coming for good'], answerIndex: 0, explanation: '임대료 상승으로 작가들이 먼저 밀려난다는 역설을 지적한다.' },
      { id: 'r57-q4', question: 'In the passage, "cheap landmarks" refers to:', options: ['Low-cost works that attract visitors', 'Small souvenirs sold nearby', 'Buildings that are in bad repair', 'Old signs never repaired'], answerIndex: 0, explanation: '적은 비용으로 사람을 불러 모으는 표지 역할을 하는 벽화를 가리킨다.' },
      { id: 'r57-q5', question: 'What is the main idea of the passage?', options: ['Street art brings value but also raises difficult questions', 'Graffiti should be treated as a crime forever', 'Galleries should buy every wall', 'Murals always reduce rents'], answerIndex: 0, explanation: '거리 예술의 가치와 함께 제기되는 문제들을 다룬 글이다.' },
    ],
  },
  {
    id: 'read-58', level: 'easy', title: 'Bringing Back the Wolves',
    passage: `In 1995, park rangers carried a few dozen grey wolves from Canada into the mountains of the western United States. Wolves had been shot and trapped out of the region seventy years earlier, and without them the deer and elk had grown bold. What happened after the wolves returned has become one of the most famous stories in conservation.

The first change was in the animals that were hunted. Elk began to avoid the open valleys and the narrow riversides where they could be trapped, and spent more time among the trees, moving often. Trees along the rivers then grew taller, because young shoots were no longer eaten to the ground. Beavers returned to the streams, birds nested in the new branches, and even the shape of the rivers changed as roots held the banks. Scientists call a chain of effects like this a trophic cascade.

It is a wonderful story, and it is also a story that scientists have had to correct. Twenty years of study suggest that wolves were only one part of a complicated picture. Drought, bears, cougars, and a change in hunting rules all played a part, and the riverbanks did not recover everywhere. The simple version travelled much further than the careful one, which is a common fate in science writing.

That correction does not make the wolves a failure. Tourism brought money to the region, the wolf population is now stable, and farmers who lose sheep can be paid for them. The real lesson is more modest than the popular version and more useful. Nature can repair itself in surprising ways, but the repair is rarely as neat as the story we want to tell.`,
    koreanSummary: '1995년 미국 서부의 공원 관리자들은 칠십 년 전에 사라진 회색늑대를 다시 들여왔다. 천적이 돌아오자 사슴과 엘크가 강가를 피하게 되었고, 나무가 자라며 비버와 새가 돌아왔다는 이야기가 유명해졌다. 그러나 이어진 연구는 늑대만이 아니라 가뭄과 다른 포식자, 사냥 규정 변화도 함께 작용했다고 밝혔다. 단순한 이야기가 정확한 설명보다 널리 퍼지는 것은 과학 글쓰기의 흔한 일이다. 늑대 재도입은 결국 성공이지만, 자연의 회복은 이야기처럼 깔끔하지 않다.',
    questions: [
      { id: 'r58-q1', question: 'Why was the wolf brought back in 1995?', options: ['Wolves had disappeared from the region seventy years before', 'Wolves were needed for tourism posters', 'Elk had become too rare', 'Rangers wanted to remove beavers'], answerIndex: 0, explanation: '칠십 년 전에 지역에서 사라졌기 때문에 다시 들여왔다고 했다.' },
      { id: 'r58-q2', question: 'What happened to the trees along the rivers?', options: ['They were cut down by rangers', 'Young shoots were no longer eaten, so they grew taller', 'They were replaced by grass', 'They died from drought only'], answerIndex: 1, explanation: '새순이 먹히지 않아 강가의 나무가 다시 자랐다.' },
      { id: 'r58-q3', question: 'What can be inferred about the popular story of the wolves?', options: ['It is completely false', 'It left out other causes and so was too simple', 'It was never told to the public', 'It was written by the wolves themselves'], answerIndex: 1, explanation: '가뭄과 다른 포식자, 사냥 규정 등 다른 원인을 빠뜨린 단순한 설명이라는 뜻이다.' },
      { id: 'r58-q4', question: 'In the passage, "a trophic cascade" refers to:', options: ['A chain of effects passing through the food web', 'A waterfall in the mountains', 'A kind of hunting rule', 'A method of counting wolves'], answerIndex: 0, explanation: '먹이 사슬을 따라 이어지는 연쇄 효과를 가리키는 과학 용어다.' },
      { id: 'r58-q5', question: 'What is the passage mainly about?', options: ['The wolf return, its real effects, and a corrected lesson', 'How to hunt elk legally', 'Why beavers damage rivers', 'The history of national parks'], answerIndex: 0, explanation: '늑대 재도입의 결과와 그 이야기가 수정된 과정을 다룬 글이다.' },
    ],
  },
  {
    id: 'read-59', level: 'medium', title: 'The Flipped Classroom',
    passage: `The idea sounds like a solution to a very old problem. In a traditional class, the teacher explains new material while students listen, and then students try to use it at home alone, which is where they get stuck. In a flipped classroom, the order is reversed. Students watch a short video or read an explanation at home, and class time is used for problems, discussion, and practice, while the teacher is present.

The model became popular in the 2000s, when cheap software made it possible to record a lesson in a few minutes and post it online. Its supporters promised several gains. Class time became active, so students who used to hide at the back had to work. Lessons could be paused and replayed, which helps anyone who needs a second hearing. Students who were absent could catch up quickly.

The evidence is more mixed than the enthusiasm. Reviews of the research find a small positive effect on learning, on average, and a large variation between classrooms. One reason is that a flipped classroom is not a single method. A teacher who posts a video and then uses class time for a test has not flipped much, while one who organises group problems around the same video has changed the lesson entirely. Results also depend on whether students actually do the preparation, which many do not.

A second difficulty is practical. Recording good videos takes time, and not every home has a quiet place to watch one or a fast connection. Teachers who try the method once and meet a silent room full of unprepared students often give up. Those who succeed tend to do two things: they keep the videos short, and they build a small task at the start of class that rewards having watched. The method works, in other words, when it is understood as a change in how time is spent, not as a change in technology.`,
    koreanSummary: '거꾸로 수업은 설명은 집에서 영상으로 듣고, 수업 시간에는 문제 풀이와 토론을 하는 방식이다. 값싼 영상 도구가 보급되면서 널리 퍼졌고, 수업 시간이 능동적으로 바뀌고 반복 시청이 가능하다는 장점이 강조되었다. 그러나 연구 결과는 평균적으로 작은 효과에 그치고 수업마다 차이가 크다. 영상만 올리고 수업을 바꾸지 않으면 효과가 없으며, 학생이 준비를 해 오지 않으면 무너진다. 결국 기술의 변화가 아니라 시간 사용 방식의 변화로 이해할 때 성공한다.',
    questions: [
      { id: 'r59-q1', question: 'What happens in a flipped classroom?', options: ['Students study new material at home and practise in class', 'Students teach the whole course alone', 'Teachers give longer lectures', 'Tests are held at home'], answerIndex: 0, explanation: '집에서 새 내용을 익히고 수업 시간에 연습한다고 했다.' },
      { id: 'r59-q2', question: 'What does the research review say about the effect?', options: ['It is very large everywhere', 'It is small on average with big differences between classes', 'It is negative in all cases', 'No research exists'], answerIndex: 1, explanation: '평균적으로 작은 긍정 효과가 있고 수업 간 차이가 크다고 했다.' },
      { id: 'r59-q3', question: 'Why do some teachers give up after one attempt?', options: ['Students arrive unprepared and the room stays silent', 'Videos are too expensive to record', 'Parents refuse to allow homework', 'The method is forbidden by law'], answerIndex: 0, explanation: '준비 없이 온 학생들로 조용한 수업이 되어 포기하는 경우가 많다고 했다.' },
      { id: 'r59-q4', question: 'In the passage, "the order is reversed" means that:', options: ['Explanation and practice swap places in time', 'Students are seated in a different order', 'The teacher speaks last', 'Exams come before lessons'], answerIndex: 0, explanation: '설명과 연습의 순서가 뒤바뀐다는 뜻이다.' },
      { id: 'r59-q5', question: 'What is the main idea of the passage?', options: ['Flipped classrooms help when they change how class time is used', 'Videos should replace all teachers', 'Flipped classrooms always fail', 'Homework should be abolished'], answerIndex: 0, explanation: '시간 사용의 변화로 이해할 때 효과가 있다는 결론을 담은 글이다.' },
    ],
  },
  {
    id: 'read-60', level: 'hard', title: 'The Truth About Multivitamins',
    passage: `The vitamin aisle of a supermarket is a quiet demonstration of hope. Shelves of bottles promise energy, immunity, and long life, and the industry around them is worth tens of billions of dollars each year. It is not strange that people buy them. Food advice seems to change every month, and swallowing a tablet feels like insurance. The awkward question is whether the insurance pays out.

For people who are healthy and eat reasonably well, the evidence is disappointing. Large trials that followed tens of thousands of adults for years have found little or no reduction in death, cancer, or heart disease from a daily multivitamin. Reviewing that evidence, major medical bodies have concluded that there is not enough support for routine use. The experts do not say the pills are poison. They say the money is mostly wasted.

Some groups are a genuine exception. Women who may become pregnant are advised to take folic acid, which reduces a serious birth defect. People who follow a strict plant-based diet need vitamin B12, which is found naturally mainly in animal foods. Others, including some older adults and people with particular illnesses, may need vitamin D, and doctors test for this rather than guess. In those cases the advice is specific, and so is the dose.

There are real risks as well. Fat-soluble vitamins build up in the body, and too much vitamin A can harm the liver and bones. Supplements can interact with medicines, including blood thinners. High doses of beta carotene have been linked to a higher risk of lung cancer in smokers, which is precisely why trials matter more than intuition.

The plain reading of the evidence is unglamorous. A diet with vegetables, fruit, whole grains, and enough protein does most of what the advertising promises, and it also provides fibre and other compounds that no tablet contains. Supplements have a place, but it is a specific one: the treatment of a known shortage, guided by a doctor rather than by the label.`,
    koreanSummary: '종합 비타민은 건강한 사람에게 사망률이나 암, 심장 질환을 줄여 준다는 증거가 뚜렷하지 않다. 전문 기관들은 습관적인 복용을 뒷받침할 근거가 부족하다고 본다. 다만 임신을 준비하는 여성의 엽산, 채식주의자의 비타민 비 열두, 일부 노인의 비타민 디처럼 분명한 예외가 있다. 지용성 비타민은 몸에 쌓여 해로울 수 있고 약과 상호 작용할 수 있으며, 흡연자에게 고용량 베타카로틴은 폐암 위험과 연결된다. 보충제는 부족이 확인된 경우에만 의사와 상의해 쓰는 것이 맞다.',
    questions: [
      { id: 'r60-q1', question: 'What have large trials found about daily multivitamins for healthy adults?', options: ['They greatly reduce cancer risk', 'They show little or no reduction in death, cancer, or heart disease', 'They double life expectancy', 'They cause immediate illness'], answerIndex: 1, explanation: '건강한 성인에게 사망이나 암, 심장 질환을 줄이는 효과가 거의 없었다.' },
      { id: 'r60-q2', question: 'Which group is advised to take folic acid?', options: ['Smokers over sixty', 'Women who may become pregnant', 'Athletes in training', 'Children under two'], answerIndex: 1, explanation: '임신 가능성이 있는 여성에게 엽산이 권장된다고 했다.' },
      { id: 'r60-q3', question: 'What can be inferred about testing vitamin D levels?', options: ['Guessing is as reliable as testing', 'Measurement matters because need varies between people', 'Vitamin D is never needed', 'Only athletes need it'], answerIndex: 1, explanation: '의사가 추측하지 않고 검사하는 이유는 사람마다 필요가 다르기 때문이다.' },
      { id: 'r60-q4', question: 'In the passage, "the insurance pays out" refers to whether supplements:', options: ['Actually deliver the promised protection', 'Cost less than food', 'Are sold in pharmacies', 'Can be returned for money'], answerIndex: 0, explanation: '보험에 비유해 실제로 약속한 보호 효과가 있는지를 묻는 표현이다.' },
      { id: 'r60-q5', question: 'What is the writer\'s main argument?', options: ['Supplements are useful only for specific, identified needs', 'Everyone should take a multivitamin daily', 'Vitamins are always dangerous', 'Food has no nutritional value'], answerIndex: 0, explanation: '보충제는 확인된 결핍을 치료할 때 쓰는 특정한 수단이라는 주장이다.' },
    ],
  },
];
