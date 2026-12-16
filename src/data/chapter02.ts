import { Chapter } from '../types';

export const chapter02Data: Chapter = {
  id: 'chapter-02',
  chapterNumber: 2,
  title: '시제',
  part: 'PART 1 문장의 핵심, 동사',
  description: '동사의 모양을 살짝 바꿔서 "지금인지, 옛날인지, 앞으로 할 건지"를 쉽게 나타내는 시간 표현법',
  quote: '"공식 암기는 금물! 현재는 늘 그런 일상, 과거는 지나간 점, 완료는 선으로 이어진 경험입니다."',
  overviewTable: [
    {
      form: '현재시제',
      pattern: '동사원형 / 동사-(e)s',
      coreMeaning: '지금뿐 아니라 어제도 오늘도 내일도 늘 반복되는 일상·습관',
      keyVerbs: 'live, wake up, drink, study, love'
    },
    {
      form: '과거시제',
      pattern: '동사과거형 (-(e)d / 불규칙)',
      coreMeaning: '지금과는 완전히 끝난 옛날 과거의 한 시점',
      keyVerbs: 'went, bought, saw, met, played'
    },
    {
      form: '미래시제',
      pattern: 'will + 동사원형 / be going to',
      coreMeaning: '앞으로 일어날 일, 지금 결심한 일, 미리 세운 계획',
      keyVerbs: 'will call, will rain, am going to travel'
    },
    {
      form: '진행시제',
      pattern: 'be동사 + 동사-ing',
      coreMeaning: '말하는 바로 이 순간 한창 신나게 하고 있는 중!',
      keyVerbs: 'am studying, is playing, were sleeping'
    },
    {
      form: '현재완료',
      pattern: 'have / has + 과거분사(p.p.)',
      coreMeaning: '옛날부터 지금까지 쭉 해왔거나, 해본 적이 있는 경험',
      keyVerbs: 'have lived, has lost, have seen'
    }
  ],
  units: [
    {
      id: 'unit-06',
      unitNumber: 6,
      title: '현재시제',
      pattern: '동사원형 / 동사-(e)s (주어가 3인칭 단수일 때)',
      subtitle: '지금 이 순간이 아니라, "늘 변함없는 내 일상과 습관"!',
      coreConcept: '초보자가 가장 많이 오해하는 것이 현재시제입니다. "I study English."는 "나 지금 영어 공부 중이야"가 아니라 "나는 평소에 영어 공부하는 사람이야"라는 뜻입니다. 늘 반복되는 일상, 습관, 변치 않는 사실을 나타냅니다.',
      detailedPoints: [
        {
          title: '💡 초보자 핵심: 현재시제는 "내 삶의 프로필"이다',
          description: '"I drink coffee."라고 하면 지금 컵을 들고 마시고 있다는 뜻이 아니라, "나 평소에 커피 마시는 사람이야(커피 좋아해)"라는 나의 평소 습관을 말합니다.',
          examples: [
            'I wake up at seven every day. (나는 매일 7시에 일어난다. - 규칙적 일상)',
            'I live in Seoul. (나는 서울에 산다. - 현재 상태/프로필)'
          ]
        },
        {
          title: '💡 3인칭 단수 주어(He, She, It) 뒤에 -s 붙이기',
          description: '나(I)와 너(You)가 아닌 제3자 한 명(He, She, It, 민수, 내 친구)이 주어일 때는 동사 엉덩이에 -s나 -es를 꼭 달아줍니다.',
          examples: [
            'She loves chocolate. (그녀는 초콜릿을 정말 좋아한다.)',
            'My cat sleeps a lot. (내 고양이는 잠을 많이 잔다.)'
          ]
        },
        {
          title: '💡 변함없는 자연의 법칙과 진리',
          description: '어제도 그랬고 내일도 영원히 그럴 과학적 사실은 무조건 현재시제만 씁니다.',
          examples: [
            'The sun rises in the east. (태양은 동쪽에서 뜬다.)',
            'Water boils at 100 degrees. (물은 섭씨 100도에서 끓는다.)'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'live', meaning: '살다', note: 'I live in Korea.' },
        { verb: 'wake up', meaning: '일어나다', note: 'I wake up early.' },
        { verb: 'love', meaning: '사랑하다', note: 'She loves music.' },
        { verb: 'exercise', meaning: '운동하다', note: 'He exercises every day.' },
        { verb: 'rise', meaning: '뜨다', note: 'The sun rises.' }
      ],
      sentences: [
        {
          id: 'u6-s1',
          unitId: 'unit-06',
          sentence: 'I live in Seoul.',
          korean: '나는 서울에 산다.',
          explanation: '현재 살고 있는 거주 사실을 나타낼 때는 가장 기본인 현재시제를 씁니다.',
          breakdown: { subject: 'I', verb: 'live', modifier: 'in Seoul' },
          tips: '거꾸로 훈련: "나는 서울에 산다" → I live in Seoul.'
        },
        {
          id: 'u6-s2',
          unitId: 'unit-06',
          sentence: 'I wake up at seven every morning.',
          korean: '나는 매일 아침 7시에 일어난다.',
          explanation: 'every morning처럼 매일 반복되는 규칙적인 습관은 현재시제의 대표적인 짝궁입니다.',
          breakdown: { subject: 'I', verb: 'wake up', modifier: 'at seven / every morning' }
        },
        {
          id: 'u6-s3',
          unitId: 'unit-06',
          sentence: 'She loves cute puppies.',
          korean: '그녀는 귀여운 강아지들을 아주 좋아한다.',
          explanation: '주어가 3인칭 단수(She)이므로 동사 love 뒤에 -s가 붙어 loves가 되었습니다.',
          breakdown: { subject: 'She', verb: 'loves', object: 'cute puppies' }
        },
        {
          id: 'u6-s4',
          unitId: 'unit-06',
          sentence: 'He exercises every day for his health.',
          korean: '그는 건강을 위해 매일 운동한다.',
          explanation: '주어가 He이므로 exercise 뒤에 -s를 붙였습니다.',
          breakdown: { subject: 'He', verb: 'exercises', modifier: 'every day / for his health' }
        },
        {
          id: 'u6-s5',
          unitId: 'unit-06',
          sentence: 'The sun rises in the east.',
          korean: '태양은 동쪽에서 뜬다.',
          explanation: '변함없는 자연의 진리는 과거형이나 미래형을 쓰지 않고 언제나 현재시제로 말합니다.',
          breakdown: { subject: 'The sun', verb: 'rises', modifier: 'in the east' }
        },
        {
          id: 'u6-s6',
          unitId: 'unit-06',
          sentence: 'Water boils at 100 degrees Celsius.',
          korean: '물은 섭씨 100도에서 끓는다.',
          explanation: '변치 않는 과학적 사실이므로 주어(Water)에 맞춰 boils 단수 현재형을 씁니다.',
          breakdown: { subject: 'Water', verb: 'boils', modifier: 'at 100 degrees Celsius' }
        }
      ],
      quizzes: [
        {
          id: 'u6-q1',
          unitId: 'unit-06',
          type: 'multiple-choice',
          question: '"그는 매일 커피를 마신다."를 영작할 때 올바른 문장은?',
          options: [
            'He drinks coffee every day.',
            'He drink coffee every day.',
            'He is drinking coffee every day.',
            'He drank coffee every day.'
          ],
          answer: 'He drinks coffee every day.',
          explanation: '매일 일어나는 습관이며 주어가 3인칭 단수(He)이므로 drinks가 정답입니다.'
        },
        {
          id: 'u6-q2',
          unitId: 'unit-06',
          type: 'fill-in',
          question: '"The earth ____ round." (지구는 둥글다 - 진리) 빈칸에 알맞은 be동사는?',
          options: ['is', 'are', 'was', 'be'],
          answer: 'is',
          explanation: '지구가 둥근 것은 변함없는 진리이므로 단수 현재형 is를 씁니다.'
        }
      ]
    },
    {
      id: 'unit-07',
      unitNumber: 7,
      title: '과거시제',
      pattern: '동사과거형 (규칙 -ed / 불규칙)',
      subtitle: '지금과는 완전히 끝! 지나간 과거의 이야기',
      coreConcept: '과거시제는 이미 지나간 과거의 한 시점에 일어난 일입니다. 지금 그 사람이 어떤지는 알 수 없고, "그때 그 일이 있었다"는 지나간 사실만 전달합니다.',
      detailedPoints: [
        {
          title: '💡 과거를 알리는 마법의 단어들 (과거 시간 부사)',
          description: 'yesterday(어제), ~ ago(~ 전에), last night(어젯밤), in 2020(2020년에)처럼 "명백한 옛날 시간"이 보이면 무조건 과거시제입니다!',
          examples: [
            'I saw him two days ago. (나는 이틀 전에 그를 보았다.)',
            'We met yesterday. (우리는 어제 만났다.)'
          ]
        },
        {
          title: '💡 소리 내어 외우는 불규칙 3총사',
          description: 'go - went(갔다), buy - bought(샀다), see - saw(보았다), meet - met(만났다) 등은 입으로 리듬 타며 외워둡니다.',
          examples: [
            'I bought a new book. (나는 새 책을 샀다.)'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'went', meaning: '갔다 (go)', note: 'We went home.' },
        { verb: 'bought', meaning: '샀다 (buy)', note: 'I bought this.' },
        { verb: 'met', meaning: '만났다 (meet)', note: 'I met him.' },
        { verb: 'played', meaning: '놀았다 (play)', note: 'We played soccer.' }
      ],
      sentences: [
        {
          id: 'u7-s1',
          unitId: 'unit-07',
          sentence: 'I watched a funny movie yesterday.',
          korean: '나는 어제 재미있는 영화를 보았다.',
          explanation: 'yesterday라는 명백한 과거가 있으므로 watch에 -ed를 붙인 watched를 씁니다.',
          breakdown: { subject: 'I', verb: 'watched', object: 'a funny movie', modifier: 'yesterday' }
        },
        {
          id: 'u7-s2',
          unitId: 'unit-07',
          sentence: 'We went to Jeju Island last summer.',
          korean: '우리는 지난여름에 제주도에 갔다.',
          explanation: 'last summer는 지나간 과거이므로 go의 과거형인 went를 씁니다.',
          breakdown: { subject: 'We', verb: 'went', modifier: 'to Jeju Island / last summer' }
        },
        {
          id: 'u7-s3',
          unitId: 'unit-07',
          sentence: 'She bought a cute bag two days ago.',
          korean: '그녀는 이틀 전에 귀여운 가방을 샀다.',
          explanation: 'two days ago(~전에)가 있으므로 buy의 불규칙 과거형 bought를 씁니다.',
          breakdown: { subject: 'She', verb: 'bought', object: 'a cute bag', modifier: 'two days ago' }
        },
        {
          id: 'u7-s4',
          unitId: 'unit-07',
          sentence: 'He lost his cell phone last night.',
          korean: '그는 어젯밤에 휴대폰을 잃어버렸다.',
          explanation: 'lose(잃다)의 과거형 lost를 써서 어젯밤에 일어난 일을 표현합니다.',
          breakdown: { subject: 'He', verb: 'lost', object: 'his cell phone', modifier: 'last night' }
        },
        {
          id: 'u7-s5',
          unitId: 'unit-07',
          sentence: 'They played soccer after school.',
          korean: '그들은 방과 후에 축구를 했다.',
          explanation: '규칙 동사 play에 -ed를 붙여 과거의 행동을 나타냅니다.',
          breakdown: { subject: 'They', verb: 'played', object: 'soccer', modifier: 'after school' }
        }
      ],
      quizzes: [
        {
          id: 'u7-q1',
          unitId: 'unit-07',
          type: 'multiple-choice',
          question: '"I ____ my best friend yesterday." 빈칸에 알맞은 과거형은?',
          options: ['met', 'meet', 'meeting', 'will meet'],
          answer: 'met',
          explanation: 'yesterday가 있으므로 meet의 불규칙 과거형 met이 정답입니다.'
        }
      ]
    },
    {
      id: 'unit-08',
      unitNumber: 8,
      title: '미래시제',
      pattern: 'will + 동사원형 / be going to + 동사원형',
      subtitle: '앞으로의 일! "내가 할게(will)" vs "할 예정이야(be going to)"',
      coreConcept: '미래에 일어날 일을 나타낼 때는 will과 be going to를 씁니다. 둘 다 "~할 것이다"이지만, 즉석에서 마음먹은 일인지(will), 미리 준비해둔 계획인지(be going to)에 따라 살짝 느낌이 다릅니다.',
      detailedPoints: [
        {
          title: '💡 will: "지금 내가 할게!" (즉석 의지와 예측)',
          description: '누군가 초인종을 눌렀을 때 "내가 나갈게!"라고 즉석에서 반응할 때는 will을 씁니다. ("I will get it!")',
          examples: [
            'I will help you. (내가 도와줄게! - 즉석 배려)',
            'It will rain tomorrow. (내일 비가 올 거야. - 날씨 예측)'
          ]
        },
        {
          title: '💡 be going to: "이미 비행기 표 끊어놨어" (사전 계획)',
          description: '말하기 전부터 이미 결심하고 준비해 둔 일정은 be going to를 씁니다.',
          examples: [
            'I am going to visit Canada this winter. (나 이번 겨울에 캐나다 방문할 예정이야.)'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'will help', meaning: '도와줄게', note: '즉석 의지' },
        { verb: 'will call', meaning: '전화할게', note: '약속' },
        { verb: 'am going to meet', meaning: '만날 예정이야', note: '사전 약속' }
      ],
      sentences: [
        {
          id: 'u8-s1',
          unitId: 'unit-08',
          sentence: 'I will call you tonight.',
          korean: '내가 오늘 밤에 너에게 전화할게.',
          explanation: '상대방에게 즉석에서 약속하거나 의지를 밝힐 때 will + 동사원형을 씁니다.',
          breakdown: { subject: 'I', verb: 'will call', indirectObject: 'you', modifier: 'tonight' }
        },
        {
          id: 'u8-s2',
          unitId: 'unit-08',
          sentence: 'Don’t worry. I will help you.',
          korean: '걱정하지 마. 내가 도와줄게.',
          explanation: '곤란한 친구를 보고 그 자리에서 도와주겠다고 나설 때 will이 아주 어울립니다.',
          breakdown: { subject: 'I', verb: 'will help', object: 'you' }
        },
        {
          id: 'u8-s3',
          unitId: 'unit-08',
          sentence: 'It will be sunny tomorrow.',
          korean: '내일은 날씨가 화창할 것이다.',
          explanation: '내일(tomorrow)에 대한 미래 예측이므로 will be를 씁니다.',
          breakdown: { subject: 'It', verb: 'will be', complement: 'sunny', modifier: 'tomorrow' }
        },
        {
          id: 'u8-s4',
          unitId: 'unit-08',
          sentence: 'We are going to travel to London this summer.',
          korean: '우리는 이번 여름에 런던으로 여행을 갈 예정이다.',
          explanation: '이미 미리 계획하고 결정해둔 여행 일정이므로 be going to travel을 씁니다.',
          breakdown: { subject: 'We', verb: 'are going to travel', modifier: 'to London / this summer' }
        }
      ],
      quizzes: [
        {
          id: 'u8-q1',
          unitId: 'unit-08',
          type: 'multiple-choice',
          question: '"I ____ visit my grandparents this weekend." (이미 세워둔 주말 계획) 알맞은 것은?',
          options: ['am going to', 'will be', 'went', 'have'],
          answer: 'am going to',
          explanation: '사전에 미리 계획된 주말 일정을 나타낼 때는 am going to가 가장 적합합니다.'
        }
      ]
    },
    {
      id: 'unit-09',
      unitNumber: 9,
      title: '진행시제',
      pattern: 'be동사(am/are/is) + 동사-ing',
      subtitle: '바로 지금 눈앞에서! 한창 벌어지고 있는 역동적인 장면',
      coreConcept: '현재시제가 "평소의 습관"이라면, 진행형은 "지금 이 순간 한창 하고 있는 생생한 동작"입니다. be동사와 동사-ing가 한 세트로 움직입니다.',
      detailedPoints: [
        {
          title: '💡 단순현재 vs 현재진행 한 방에 구별하기',
          description: 'I read books. (나 평소에 독서하는 사람이야 - 현재시제)\nI am reading a book. (나 지금 책 읽는 중이니까 말 걸지 마 - 현재진행)',
          examples: [
            'Listen! Someone is singing. (들어봐! 누군가 지금 노래하고 있어.)'
          ]
        },
        {
          title: '💡 과거진행: "그때 한창 그러던 중이었어"',
          description: 'was / were + 동사-ing를 쓰면 "옛날 그 순간 한창 그러던 중이었다"가 됩니다.',
          examples: [
            'I was taking a shower when you called. (너 전화했을 때 나 한창 샤워 중이었어.)'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'am studying', meaning: '공부하고 있다', note: '현재진행' },
        { verb: 'is cooking', meaning: '요리하고 있다', note: '현재진행' },
        { verb: 'was sleeping', meaning: '자고 있었다', note: '과거진행' }
      ],
      sentences: [
        {
          id: 'u9-s1',
          unitId: 'unit-09',
          sentence: 'I am studying English right now.',
          korean: '나는 바로 지금 영어 공부를 하고 있는 중이다.',
          explanation: 'right now와 함께 지금 진행 중인 동작이므로 am studying을 씁니다.',
          breakdown: { subject: 'I', verb: 'am studying', object: 'English', modifier: 'right now' }
        },
        {
          id: 'u9-s2',
          unitId: 'unit-09',
          sentence: 'Listen! Someone is playing the piano.',
          korean: '들어봐! 누군가 피아노를 치고 있어.',
          explanation: '귀에 들려오는 지금 이 순간의 동작이므로 is playing을 씁니다.',
          breakdown: { subject: 'Someone', verb: 'is playing', object: 'the piano' }
        },
        {
          id: 'u9-s3',
          unitId: 'unit-09',
          sentence: 'Mom is cooking dinner in the kitchen.',
          korean: '엄마는 주방에서 저녁을 요리하고 계신다.',
          explanation: '엄마(Mom)가 지금 요리 중인 모습을 생생히 묘사합니다.',
          breakdown: { subject: 'Mom', verb: 'is cooking', object: 'dinner', modifier: 'in the kitchen' }
        },
        {
          id: 'u9-s4',
          unitId: 'unit-09',
          sentence: 'I was sleeping when the phone rang.',
          korean: '전화벨이 울렸을 때 나는 자고 있던 중이었다.',
          explanation: '전화벨이 울렸던 과거의 특정 시점에 한창 자고 있었으므로 과거진행 was sleeping을 씁니다.',
          breakdown: { subject: 'I', verb: 'was sleeping', modifier: 'when the phone rang' }
        }
      ],
      quizzes: [
        {
          id: 'u9-q1',
          unitId: 'unit-09',
          type: 'multiple-choice',
          question: '"Look! The baby ____." (봐봐! 아기가 걷고 있어!) 알맞은 것은?',
          options: ['is walking', 'walks', 'walked', 'will walk'],
          answer: 'is walking',
          explanation: 'Look!을 통해 지금 눈앞에서 진행 중인 동작을 가리키므로 is walking이 정답입니다.'
        }
      ]
    },
    {
      id: 'unit-10',
      unitNumber: 10,
      title: '현재완료',
      pattern: 'have / has + 과거분사(p.p.)',
      subtitle: '과거와 현재를 이어주는 다리! "옛날부터 지금까지 쭉"',
      coreConcept: '한국인에게 가장 생소하지만 가장 유용한 시제입니다. 과거에 일어난 일이 현재까지 영향을 미쳐서 "지금도 그렇다"라는 것을 한마디로 나타냅니다.',
      detailedPoints: [
        {
          title: '💡 과거시제 vs 현재완료의 결정적 차이',
          description: '과거시제는 현재와 완전히 끊어진 남의 일이지만, 현재완료는 "지금도 그렇다"는 현재 상태가 핵심입니다.',
          examples: [
            'I lost my key. (과거에 잃어버렸다. 지금 찾았는지는 알 수 없음)',
            'I have lost my key. (과거에 잃어버려서 지금도 열쇠가 없다! 낭패다)'
          ]
        },
        {
          title: '💡 초보자가 꼭 알아야 할 2대 용법: 계속과 경험',
          description: '1. 계속: for 5 years(5년 동안 쭉 살아오고 있어)\n2. 경험: Have you ever visited...?(살면서 가본 적 있니?)',
          examples: [
            'I have lived here for 10 years. (나 여기서 10년째 살고 있어.)',
            'Have you ever seen a tiger? (호랑이 본 적 있니?)'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'have lived', meaning: '살아오고 있다', note: '계속' },
        { verb: 'have seen', meaning: '본 적 있다', note: '경험' },
        { verb: 'has gone', meaning: '가버렸다 (지금 없음)', note: '결과' }
      ],
      sentences: [
        {
          id: 'u10-s1',
          unitId: 'unit-10',
          sentence: 'I have lived in this city for ten years.',
          korean: '나는 10년 동안 이 도시에서 살아오고 있다.',
          explanation: '10년 전 과거부터 시작해 지금까지 계속 살고 있는 "선의 시간"이므로 have lived를 씁니다.',
          breakdown: { subject: 'I', verb: 'have lived', modifier: 'in this city / for ten years' }
        },
        {
          id: 'u10-s2',
          unitId: 'unit-10',
          sentence: 'Have you ever been to Paris?',
          korean: '파리에 가본 적이 있니?',
          explanation: '태어나서 지금까지의 경험을 물어볼 때 가장 많이 쓰는 관용 표현입니다.',
          breakdown: { verb: 'Have been', subject: 'you', modifier: 'ever / to Paris' }
        },
        {
          id: 'u10-s3',
          unitId: 'unit-10',
          sentence: 'I have already finished my homework.',
          korean: '나는 이미 숙제를 다 끝마쳤다.',
          explanation: 'already(벌써, 이미)와 함께 쓰여 숙제가 완료되어 지금 놀 수 있다는 뉘앙스를 전달합니다.',
          breakdown: { subject: 'I', verb: 'have finished', object: 'my homework', modifier: 'already' }
        },
        {
          id: 'u10-s4',
          unitId: 'unit-10',
          sentence: 'She has lost her passport.',
          korean: '그녀는 여권을 잃어버렸다 (그래서 지금도 없다).',
          explanation: '여권을 잃어버린 결과가 지금 이 순간까지 영향을 미치고 있음을 뜻합니다.',
          breakdown: { subject: 'She', verb: 'has lost', object: 'her passport' }
        }
      ],
      quizzes: [
        {
          id: 'u10-q1',
          unitId: 'unit-10',
          type: 'multiple-choice',
          question: '"She ____ in Seoul since 2015." (2015년부터 지금까지 서울에 쭉 산다) 알맞은 것은?',
          options: ['has lived', 'lived', 'lives', 'is living'],
          answer: 'has lived',
          explanation: 'since(~이래로 쭉)와 어울려 과거부터 현재까지 이어지는 계속의 의미이므로 has lived가 정답입니다.'
        }
      ]
    }
  ]
};
