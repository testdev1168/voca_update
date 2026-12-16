import { Chapter } from '../types';

export const chapter13Data: Chapter = {
  id: 'chapter-13',
  chapterNumber: 13,
  title: '형용사, 부사, 비교',
  part: 'PART 5 문장을 채우는 필수 요소',
  description: '사물의 성질과 상태를 묘사하는 형용사와 부사, 그리고 둘 이상의 대상을 견주어 우열을 나타내는 비교 구문을 마스터합니다.',
  quote: '비교 구문은 두 대상을 나란히 저울에 올려놓고 생각의 크기를 재는 문법적 저울입니다.',
  overviewTable: [
    { form: '원급 비교', pattern: 'as + 형용사/부사 원급 + as', coreMeaning: '~만큼 ...한/하게 (동등 비교)', keyVerbs: 'as tall as, as fast as' },
    { form: '비교급', pattern: '비교급 (-er / more) + than', coreMeaning: '~보다 더 ...한/하게 (우열 비교)', keyVerbs: 'faster than, more careful than' },
    { form: '비교급 강조', pattern: 'much, far, even, still, a lot + 비교급', coreMeaning: '훨씬 더 (very는 비교급 수식 불가)', keyVerbs: 'much better, far more' },
    { form: '최상급', pattern: 'the + 최상급 (-est / most) + in/of', coreMeaning: '가장 ...한 (셋 이상 중 최고)', keyVerbs: 'the highest, the most famous' },
    { form: 'the 비교급, the 비교급', pattern: 'The + 비교급, the + 비교급', coreMeaning: '~할수록 더 ...하다', keyVerbs: 'The more, the better' }
  ],
  units: [
    {
      id: 'unit-45',
      unitNumber: 45,
      title: '형용사와 부사의 역할',
      pattern: '명사 수식·보어(형) vs 동사·형·부 수식(부)',
      subtitle: '명사를 꾸미는 형용사와 동사·문장을 꾸미는 부사의 역할 구분 및 혼동 어휘',
      coreConcept: '형용사는 명사를 직접 꾸미거나(a smart cat) 2/5형식 보어(He looks happy)로 쓰입니다. 부사는 명사를 제외한 동사, 형용사, 다른 부사, 문장 전체를 꾸미며 절대로 보어 자리에 올 수 없습니다.',
      detailedPoints: [
        {
          title: '1. 형용사 vs 부사의 본질적 차이',
          description: '감각동사(look, sound, smell, taste, feel) 뒤에는 우리말로 부사처럼 해석되더라도 반드시 형용사 보어를 써야 합니다.\n예: The soup tastes deliciously. (X) → deliciously 대신 delicious (O).',
          examples: [
            'She looks elegant in that navy dress.',
            'The soft music sounds very soothing.'
          ]
        },
        {
          title: '2. 형태가 같거나 주의해야 할 부사 (시험 단골)',
          description: 'early, fast, hard, late는 형용사와 부사의 형태가 동일합니다.\n★ -ly가 붙으면 의미가 완전히 달라지는 부사:\nhard(열심히) → hardly(거의 ~않다)\nlate(늦게) → lately(최근에)\nnear(가까이) → nearly(거의)\nhigh(높게) → highly(매우, 고도로).',
          examples: [
            'He works hard. (그는 열심히 일한다)',
            'He hardly works. (그는 거의 일하지 않는다)',
            'I have been quite busy lately. (나는 최근에 꽤 바빴다)'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'hard', meaning: '열심히, 단단한', note: 'hardly = 거의 ~않다' },
        { verb: 'late', meaning: '늦은, 늦게', note: 'lately = 최근에' },
        { verb: 'high', meaning: '높은, 높게', note: 'highly = 매우' },
        { verb: 'taste', meaning: '~한 맛이 나다', note: 'taste + 형용사' },
        { verb: 'look', meaning: '~하게 보이다', note: 'look + 형용사' }
      ],
      sentences: [
        {
          id: 's-ch13-01',
          unitId: 'unit-45',
          sentence: 'The freshly baked apple pie smells sweet and delicious.',
          korean: '갓 구운 사과 파이는 달콤하고 맛있는 냄새가 납니다.',
          explanation: '감각동사 smells의 보어 자리이므로 부사(sweetly)가 아닌 형용사 원형(sweet and delicious)을 써야 합니다.',
          breakdown: { subject: 'The freshly baked apple pie', verb: 'smells', complement: 'sweet and delicious' },
          tips: '감각동사 뒤에는 형용사 보어가 원칙!'
        },
        {
          id: 's-ch13-02',
          unitId: 'unit-45',
          sentence: 'I was so completely exhausted that I could hardly keep my eyes open.',
          korean: '나는 너무 완전히 탈진해서 거의 눈을 뜨고 있을 수조차 없었습니다.',
          explanation: 'hardly는 \'-ly\'가 붙어 \'거의 ~않다\'는 부정의 뜻을 지닌 빈도부사입니다.',
          breakdown: { subject: 'I', verb: 'was', complement: 'so completely exhausted', modifier: 'that I could hardly keep my eyes open' },
          tips: 'hardly = 거의 ~하지 못하다!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch13-01',
          unitId: 'unit-45',
          type: 'multiple-choice',
          question: '문맥상 빈칸에 알맞은 단어는? "I haven\'t seen my middle school friends _____." (최근에)',
          options: ['late', 'lately', 'hard', 'hardly'],
          answer: 'lately',
          explanation: '\'최근에\'라는 뜻의 시간 부사는 lately입니다. late는 \'늦게\'라는 뜻입니다.'
        }
      ]
    },
    {
      id: 'unit-46',
      unitNumber: 46,
      title: '원급과 비교급 구문',
      pattern: 'as ~ as 원급 / 비교급 + than',
      subtitle: '동등한 비교(as 원급 as)와 우열 비교(비교급 than), 비교급 강조 부사 5총사',
      coreConcept: '원급 비교는 [as + 형용사/부사 원급 + as] 구조로 "~만큼 ...한"을 뜻합니다. 비교급은 [-er / more + than] 구조로 "~보다 더 ...한"을 나타냅니다. 비교급 앞에서는 very를 쓸 수 없고 much, far, even, still, a lot으로 수식합니다.',
      detailedPoints: [
        {
          title: '1. 원급 비교와 부정형 (not as/so ~ as)',
          description: 'as와 as 사이에는 반드시 아무것도 붙지 않은 \'원급\'만 들어갑니다. 부정형은 [not as/so + 원급 + as]로 "~만큼 ...하지 않다 (즉, 뒤쪽이 더 우세하다)"는 뜻이 됩니다.',
          examples: [
            'He can run as fast as a professional athlete.',
            'This phone is not as expensive as that one.'
          ]
        },
        {
          title: '2. 비교급 강조 부사 (very 절대 불가!)',
          description: '비교급을 \'훨씬 더\'라고 강조할 때는 much, far, even, still, a lot을 씁니다. 시험에서 very tall(원급 수식)은 맞지만, very taller는 100% 오답입니다.',
          examples: [
            'The train ride is much faster than the bus.',
            'This math problem is far more difficult than expected.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'as...as', meaning: '~만큼 ...한', note: '가운데 원급' },
        { verb: 'than', meaning: '~보다', note: '비교 대상 일치' },
        { verb: 'much', meaning: '훨씬 (비교급 강조)', note: 'much, far, even, still, a lot' }
      ],
      sentences: [
        {
          id: 's-ch13-03',
          unitId: 'unit-46',
          sentence: 'Traveling by high-speed bullet train is much faster than driving a car.',
          korean: '초고속 고속열차로 여행하는 것은 자동차를 운전하는 것보다 훨씬 더 빠릅니다.',
          explanation: '비교급 faster 앞을 강조하기 위해 \'훨씬\'이라는 뜻의 much가 사용되었습니다 (very는 비교급 수식 불가).',
          breakdown: { subject: 'Traveling by high-speed bullet train', verb: 'is', complement: 'much faster', modifier: 'than driving a car' },
          tips: '비교급 강조 부사: much, even, far, still, a lot!'
        },
        {
          id: 's-ch13-04',
          unitId: 'unit-46',
          sentence: 'My younger brother is now almost as tall as my father.',
          korean: '내 남동생은 이제 아버지 키와 거의 비슷할 만큼 큽니다.',
          explanation: 'as와 as 사이에 형용사의 원급 tall이 정확하게 들어갔습니다.',
          breakdown: { subject: 'My younger brother', verb: 'is', complement: 'now almost as tall', modifier: 'as my father' },
          tips: 'as ~ as 사이에는 무조건 원급!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch13-02',
          unitId: 'unit-46',
          type: 'multiple-choice',
          question: '비교급 문장에서 빈칸에 들어갈 수 없는 부사는? "This new tablet is _____ better than my old one."',
          options: ['much', 'far', 'even', 'very'],
          answer: 'very',
          explanation: 'very는 원급 형용사나 부사를 꾸미는 말이며, 비교급 better 앞에는 절대 쓸 수 없습니다.'
        }
      ]
    },
    {
      id: 'unit-47',
      unitNumber: 47,
      title: '최상급과 주요 비교 표현',
      pattern: 'the + 최상급 / the 비교급, the 비교급',
      subtitle: '가장 뛰어난 최고(the -est)와 비례 표현 [더 ~할수록 더 ...하다]',
      coreConcept: '셋 이상의 범위에서 가장 으뜸인 것을 나타낼 때는 [the + 최상급 + in/of]를 씁니다. 또한 독해와 회화의 최고급 공식인 [The + 비교급 ~, the + 비교급 ...]은 원인과 결과의 비례를 멋지게 표현합니다.',
      detailedPoints: [
        {
          title: '1. 최상급의 범위 지정 (in vs of)',
          description: '장소나 집단 단수명사 앞에는 in(in Korea, in the world, in our class), 복수명사나 구성원들 앞에는 of(of all, of the three boys)를 씁니다.',
          examples: [
            'Mount Everest is the highest mountain in the world.',
            'She is the smartest of the three candidates.'
          ]
        },
        {
          title: '2. The 비교급, the 비교급 구문',
          description: '\'The + 비교급 S V, the + 비교급 S V\'는 "~하면 할수록 그만큼 더 ...해진다"는 뜻입니다.',
          examples: [
            'The more you read, the wiser you become.',
            'The sooner we start, the earlier we finish.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'the most', meaning: '가장 (최상급)', note: 'the most famous' },
        { verb: 'the -est', meaning: '가장 ...한', note: 'the tallest' },
        { verb: 'the more...the more', meaning: '~할수록 더 ...하다', note: '비례 관계' }
      ],
      sentences: [
        {
          id: 's-ch13-05',
          unitId: 'unit-47',
          sentence: 'The more you practice speaking English aloud, the more natural you will feel.',
          korean: '영어를 소리 내어 말하는 연습을 더 많이 할수록, 당신은 그만큼 더 자연스럽게 느끼게 될 것입니다.',
          explanation: '\'The + 비교급 ... the + 비교급\' 구문으로 두 동작의 비례적 상승 관계를 표현합니다.',
          breakdown: { modifier: 'The more you practice speaking English aloud', subject: 'you', verb: 'will feel', complement: 'the more natural' },
          tips: 'The 비교급 ~, the 비교급 ... = ~할수록 더 ...하다!'
        },
        {
          id: 's-ch13-06',
          unitId: 'unit-47',
          sentence: 'Honesty is the most precious moral virtue of all human qualities.',
          korean: '정직은 인간의 모든 자질들 중에서 가장 소중한 도덕적 미덕입니다.',
          explanation: '3음절 이상 형용사(precious)의 최상급은 the most precious가 되며, 복수 명사 앞에는 of all이 옵니다.',
          breakdown: { subject: 'Honesty', verb: 'is', complement: 'the most precious moral virtue', modifier: 'of all human qualities' },
          tips: '최상급 앞에는 정관사 the!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch13-03',
          unitId: 'unit-47',
          type: 'multiple-choice',
          question: '"올라가면 올라갈수록 날씨는 더 추워졌다." 빈칸에 알맞은 말은? "_____ we climbed, _____ it became."',
          options: [
            'The higher / the colder',
            'Higher / colder',
            'The high / the cold',
            'The highest / the coldest'
          ],
          answer: 'The higher / the colder',
          explanation: '\'The + 비교급, the + 비교급\' 구문이므로 The higher, the colder가 정확합니다.'
        }
      ]
    }
  ]
};
