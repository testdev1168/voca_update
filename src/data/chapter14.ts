import { Chapter } from '../types';

export const chapter14Data: Chapter = {
  id: 'chapter-14',
  chapterNumber: 14,
  title: '특수구문 (도치·강조·생략)',
  part: 'PART 5 문장을 채우는 필수 요소',
  description: '문장의 평범한 어순을 뒤흔들어 강렬한 인상을 남기는 도치, 특정 부분을 스포트라이트처럼 비추는 강조, 군더더기를 덜어내는 생략 구문을 정복합니다.',
  quote: '특수구문은 영어를 단순히 이해하는 수준을 넘어 문학적 세련미와 생동감을 더해주는 화룡점정입니다.',
  overviewTable: [
    { form: '부정어구 도치', pattern: 'Never / Seldom / Little + 조동사/be + S + V', coreMeaning: '부정의 의미를 맨 앞에서 강력하게 강조', keyVerbs: 'Never have I seen, Little did I know' },
    { form: '장소부사구 도치', pattern: '장소부사구 + 동사 + 주어', coreMeaning: '장소 강조 후 주어 등장', keyVerbs: 'Here comes, On the hill stood' },
    { form: 'It is ~ that 강조', pattern: 'It is/was + [강조할 대상] + that + 나머지', coreMeaning: '다름 아닌 바로 ~이다', keyVerbs: 'It was Tom that, It was in Seoul that' },
    { form: '동사 강조 do', pattern: 'do / does / did + 동사원형', coreMeaning: '정말로, 진짜로', keyVerbs: 'I do love, He did pass' },
    { form: '부분부정 vs 전체부정', pattern: 'not all / not always (부분부정) vs none / never (전체부정)', coreMeaning: '모두가 그런 것은 아니다 vs 아무도 아니다', keyVerbs: 'not always true' }
  ],
  units: [
    {
      id: 'unit-48',
      unitNumber: 48,
      title: '도치 구문',
      pattern: '부정어구/장소부사구 도치 (V + S)',
      subtitle: '강조하고 싶은 말이 문두로 뛰쳐나올 때 주어와 동사가 자리를 바꾸는 도치의 마법',
      coreConcept: '원래 영어는 [주어 + 동사] 어순이지만, 부정어(Never, Seldom, Little 등)나 장소부사구가 강조를 위해 문장 맨 앞으로 튀어나오면 주어와 동사의 위치가 뒤바뀌는 \'도치(Inversion)\'가 일어납니다.',
      detailedPoints: [
        {
          title: '1. 부정어구 도치 공식 (의문문 어순과 동일!)',
          description: 'Never, Rarely, Seldom, Hardly, Little, Not only 등이 문두에 오면 일반의문문 만드는 방식과 똑같이 [부정어 + 조동사/do/be + 주어 + 동사원형] 어순이 됩니다.\n예: I never imagined it. → Never did I imagine it!',
          examples: [
            'Seldom have I met such a polite and warm person.',
            'Little did she know that the surprise party was ready.'
          ]
        },
        {
          title: '2. 장소/방향 부사구 도치',
          description: 'Here, There나 전치사구(On the mountain)가 문두에 오면 일반동사가 조동사 없이 주어와 바로 자리를 바꿉니다 (단, 주어가 대명사이면 도치되지 않음: Here comes the bus vs Here it comes).',
          examples: [
            'Here comes our long-awaited school bus!',
            'Under the shady tree sat an elderly artist.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'never', meaning: '결코 ~않다 (부정어 도치)', note: 'Never did I S V' },
        { verb: 'little', meaning: '거의 ~않다 (부정어 도치)', note: 'Little did I dream' },
        { verb: 'seldom', meaning: '좀처럼 ~않다', note: 'Seldom do they S V' },
        { verb: 'here comes', meaning: '여기 ~가 온다', note: 'Here comes + 명사주어' }
      ],
      sentences: [
        {
          id: 's-ch14-01',
          unitId: 'unit-48',
          sentence: 'Never did I imagine that our local team would win the national championship.',
          korean: '우리 지역 팀이 전국 챔피언십에서 우승하리라고는 나는 꿈에도 상상하지 못했습니다.',
          explanation: '강력한 부정어 Never가 문두로 나가면서 의문문 형태인 [조동사 did + 주어 I + 동사원형 imagine]으로 도치되었습니다.',
          breakdown: { modifier: 'Never', verb: 'did imagine', subject: 'I', object: 'that our local team would win the national championship' },
          tips: '부정어가 문두에 오면 의문문 어순 [do/did + 주어 + 동사원형]!'
        },
        {
          id: 's-ch14-02',
          unitId: 'unit-48',
          sentence: 'On top of the steep green hill stood an ancient stone tower.',
          korean: '가파른 초록빛 언덕 꼭대기에 고대의 돌탑 한 기가 우뚝 서 있었습니다.',
          explanation: '장소를 나타내는 전치사구(On top of the steep green hill)가 문두에 오면서 [동사 stood + 주어 an ancient stone tower]로 도치되었습니다.',
          breakdown: { modifier: 'On top of the steep green hill', verb: 'stood', subject: 'an ancient stone tower' },
          tips: '장소부사구 뒤에서는 [동사 + 명사주어]!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch14-01',
          unitId: 'unit-48',
          type: 'multiple-choice',
          question: '어법상 알맞은 도치 문장은?',
          options: [
            'Little I knew about his secret plan.',
            'Little did I know about his secret plan.',
            'Little I did know about his secret plan.',
            'Little knew I about his secret plan.'
          ],
          answer: 'Little did I know about his secret plan.',
          explanation: '부정어 Little이 문두에 오면 일반동사의 과거형을 대신하는 조동사 did를 주어 앞에 두어야 하므로 Little did I know가 맞습니다.'
        }
      ]
    },
    {
      id: 'unit-49',
      unitNumber: 49,
      title: '강조 구문',
      pattern: 'It is ~ that 강조구문 & do 강조',
      subtitle: '"다름 아닌 바로 ~이다" It is...that과 "정말로" 동사 강조 do',
      coreConcept: '특정 주어, 목적어, 부사구를 집중 조명하고 싶을 때는 [It is/was + 강조대상 + that + 나머지] 틀에 집어넣습니다. 동사를 강조할 때는 동사 원형 앞에 do/does/did를 살포시 놓아줍니다.',
      detailedPoints: [
        {
          title: '1. It is ~ that 강조구문',
          description: '문장에서 동사를 제외한 주어, 목적어, 부사(구/절)를 It is/was와 that 사이에 넣으면 "다름 아닌 바로 ~이다"라는 강력한 강조가 됩니다. 강조 대상을 뺀 나머지를 that 뒤에 그대로 쓰며, It is/was와 that을 지워도 온전한 문장이 복원됩니다.',
          examples: [
            'Tom broke the window yesterday. → It was Tom that broke the window yesterday. (주어 강조)',
            'It was yesterday that Tom broke the window. (시간부사 강조)'
          ]
        },
        {
          title: '2. 일반동사를 강조하는 do / does / did',
          description: '동사의 뜻을 "정말로, 진짜로"라고 힘주어 말할 때는 동사원형 앞에 do(현재 복수), does(현재 3인칭 단수), did(과거)를 붙입니다.',
          examples: [
            'I do believe in your boundless potential! (정말로 믿어)',
            'He did pass the difficult driver\'s test. (진짜로 합격했어)'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'do believe', meaning: '정말로 믿다 (강조)', note: 'do + 동사원형' },
        { verb: 'did pass', meaning: '진짜로 통과했다 (강조)', note: 'did + 동사원형' },
        { verb: 'It was...that', meaning: '바로 ~였다', note: 'It was [강조] that' }
      ],
      sentences: [
        {
          id: 's-ch14-03',
          unitId: 'unit-49',
          sentence: 'It was my grandfather that planted this giant walnut tree fifty years ago.',
          korean: '50년 전에 이 거대한 호두나무를 심으신 분은 다름 아닌 바로 우리 할아버지셨습니다.',
          explanation: '주어(my grandfather)를 강조하기 위해 It was와 that 사이에 넣었습니다 (강조 대상이 사람이므로 that 대신 who도 가능).',
          breakdown: { subject: 'It was my grandfather that', verb: 'planted', object: 'this giant walnut tree', modifier: 'fifty years ago' },
          tips: 'It was와 that을 걷어내도 완벽한 문장이 성립!'
        },
        {
          id: 's-ch14-04',
          unitId: 'unit-49',
          sentence: 'I do want to express my heartfelt gratitude for your generous support.',
          korean: '당신의 아낌없는 지원에 대해 나는 진심 어린 감사를 정말로 표현하고 싶습니다.',
          explanation: '일반동사 want 앞의 do는 "진짜로, 정말로"의 의미를 더해주는 동사 강조 용법입니다.',
          breakdown: { subject: 'I', verb: 'do want', object: 'to express my heartfelt gratitude', modifier: 'for your generous support' },
          tips: '동사 강조 do 뒤에는 반드시 동사원형!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch14-02',
          unitId: 'unit-49',
          type: 'multiple-choice',
          question: '어법상 올바른 동사 강조 문장은?',
          options: [
            'She does likes classical music.',
            'She does like classical music.',
            'She did liked classical music.',
            'She is like classical music.'
          ],
          answer: 'She does like classical music.',
          explanation: '강조 조동사 does 뒤에는 반드시 3인칭 단수 -s가 빠진 \'동사원형(like)\'이 와야 합니다.'
        }
      ]
    },
    {
      id: 'unit-50',
      unitNumber: 50,
      title: '생략과 부정 구문',
      pattern: '반복 생략 & 부분부정 vs 전체부정',
      subtitle: '언어의 경제성을 살리는 생략과 "모두가 그런 것은 아니다" 부분부정의 묘미',
      coreConcept: '앞뒤 문맥으로 뻔히 알 수 있는 중복 어구는 과감히 생략합니다. 또한 not과 all, always, every가 결합하면 "전부 다 그런 것은 아니다(일부만 그렇다)"라는 세련된 \'부분부정\'이 완성됩니다.',
      detailedPoints: [
        {
          title: '1. 문맥상의 반복 생략',
          description: '접속사로 이어진 대등절에서 동일한 주어나 동사는 생략됩니다 (To err is human, to forgive [is] divine). to부정사에서 동사 부분이 겹치면 to만 남기는 \'대부정사\'(I\'d love to [go])도 자주 쓰입니다.',
          examples: [
            'You may come along if you want to (come along).',
            'Some brought cookies, and others [brought] fresh fruits.'
          ]
        },
        {
          title: '2. 부분부정 vs 전체부정 (독해의 핵심 가늠자)',
          description: '① 부분부정 (not + 전체/항상): not all (모두가 ~인 것은 아니다), not always (항상 ~인 것은 아니다), not every (모두가 ~는 아니다).\n② 전체부정 (none, never, neither): 아무도 ~않다, 결코 ~않다.',
          examples: [
            'Rich people are not always happy. (부자라고 항상 행복한 건 아니다 - 부분부정)',
            'None of the answers was correct. (어떤 답도 맞지 않았다 - 전체부정)'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'not all', meaning: '모두가 ~인 것은 아니다', note: '부분부정' },
        { verb: 'not always', meaning: '항상 ~인 것은 아니다', note: '부분부정' },
        { verb: 'none', meaning: '아무도/어느 것도 ~않다', note: '전체부정' }
      ],
      sentences: [
        {
          id: 's-ch14-05',
          unitId: 'unit-50',
          sentence: 'Expensive study materials do not always guarantee outstanding academic success.',
          korean: '비싼 학습 교재들이 항상 뛰어난 학업 성공을 보장하는 것은 아닙니다.',
          explanation: 'not과 always가 결합하여 \'항상 ~인 것은 아니다(때로는 그렇지 않다)\'는 부분부정을 나타냅니다.',
          breakdown: { subject: 'Expensive study materials', verb: 'do not guarantee', modifier: 'always', object: 'outstanding academic success' },
          tips: 'not always = 항상 그런 것은 아니다!'
        },
        {
          id: 's-ch14-06',
          unitId: 'unit-50',
          sentence: 'Would you like to join our study group tonight? — Yes, I would really love to.',
          korean: '오늘 밤 우리 스터디 그룹에 함께할래요? — 네, 정말 그렇게 하고 싶어요.',
          explanation: 'love to 뒤에 반복되는 join your study group tonight이 생략되고 to만 남은 대부정사 형태입니다.',
          breakdown: { subject: 'I', verb: 'would really love', object: 'to (join)' },
          tips: '동사 반복을 피하기 위해 to만 남기는 대부정사!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch14-03',
          unitId: 'unit-50',
          type: 'multiple-choice',
          question: '"반짝인다고 해서 모두가 금인 것은 아니다."에 해당하는 올바른 부분부정 영작은?',
          options: [
            'All that glitters is not gold.',
            'None that glitters is gold.',
            'Never does that glitter become gold.',
            'No gold glitters brightly.'
          ],
          answer: 'All that glitters is not gold.',
          explanation: '\'not + all\' 형태로 결합하여 \'반짝이는 모든 것이 금인 것은 아니다\'라는 유명한 속담이자 부분부정 대표 예문입니다.'
        }
      ]
    }
  ]
};
