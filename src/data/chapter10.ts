import { Chapter } from '../types';

export const chapter10Data: Chapter = {
  id: 'chapter-10',
  chapterNumber: 10,
  title: '접속사',
  part: 'PART 4 품사와 문장의 연결',
  description: '단어와 단어, 문장과 문장을 탄탄하게 연결하여 풍성하고 논리적인 글을 만드는 접속사의 모든 원리를 마스터합니다.',
  quote: '접속사는 짧은 생각의 파편들을 하나의 거대하고 아름다운 건축물로 이어주는 접착제입니다.',
  overviewTable: [
    { form: '등위접속사', pattern: 'and, but, or, so', coreMeaning: '대등한 문법 단위 연결', keyVerbs: 'connect, join' },
    { form: '상관접속사', pattern: 'both A and B, not only A but also B', coreMeaning: '짝을 이루는 강조 연결', keyVerbs: 'pair, balance' },
    { form: '명사절 접속사', pattern: 'that, whether, if, 의문사', coreMeaning: '문장을 명사 덩어리로 변환 (주/목/보)', keyVerbs: 'know, believe, ask' },
    { form: '부사절 접속사', pattern: 'when, because, if, although', coreMeaning: '시간·이유·조건·양보 설명', keyVerbs: 'explain, modify' }
  ],
  units: [
    {
      id: 'unit-36',
      unitNumber: 36,
      title: '등위접속사와 상관접속사',
      pattern: 'and, but, or, so / both A and B 등',
      subtitle: '대등한 연결의 원칙과 짝을 지어 다니는 상관접속사의 수일치 비법',
      coreConcept: '등위접속사는 문법적 형태와 무게가 같은 것(단어-단어, 절-절)끼리만 이어줍니다(병렬구조). 상관접속사는 짝꿍 단어가 정해져 있으며, 주어로 쓰일 때 수일치 규칙을 주의해야 합니다.',
      detailedPoints: [
        {
          title: '1. 기본 등위접속사 (FANBOYS)',
          description: 'and(그리고), but(그러나), or(또는), so(그래서 - 앞이 원인, 뒤가 결과)가 대표적입니다. 양쪽의 품사나 형태가 반드시 일치해야 하는 \'병렬구조(Parallelism)\'가 철칙입니다.',
          examples: [
            'She is smart, kind, and hardworking.',
            'He studied hard, so he passed the exam easily.'
          ]
        },
        {
          title: '2. 짝을 이루는 상관접속사',
          description: 'both A and B (A와 B 둘 다 - 항상 복수 취급), either A or B (A 또는 B 둘 중 하나), neither A nor B (A도 B도 아닌 둘 다 부정), not only A but also B (= B as well as A, A뿐만 아니라 B도)가 핵심입니다. 주어 자리에 올 때 both를 제외하고는 모두 B에 동사의 수를 맞춥니다.',
          examples: [
            'Both Jane and her brother love classical music.',
            'Not only you but also he is responsible for this project.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'and', meaning: '그리고 (나열)', note: 'A and B' },
        { verb: 'but', meaning: '그러나 (역접)', note: 'rich but humble' },
        { verb: 'or', meaning: '또는 (선택)', note: 'tea or coffee' },
        { verb: 'so', meaning: '그래서 (결과)', note: 'tired, so went to bed' },
        { verb: 'both...and', meaning: 'A, B 둘 다', note: '항상 복수 동사' },
        { verb: 'not only...but also', meaning: 'A뿐만 아니라 B도', note: '동사는 B에 일치' }
      ],
      sentences: [
        {
          id: 's-ch10-01',
          unitId: 'unit-36',
          sentence: 'Both the diligent teacher and her students were proud of the result.',
          korean: '근면한 선생님과 그녀의 학생들 둘 다 그 결과에 대해 무척 자랑스러워했습니다.',
          explanation: 'both A and B는 둘 다를 의미하므로 주어 자리에 오면 항상 복수 동사(were)를 씁니다.',
          breakdown: { subject: 'Both the diligent teacher and her students', verb: 'were', complement: 'proud of the result' },
          tips: 'both A and B는 무조건 복수형!'
        },
        {
          id: 's-ch10-02',
          unitId: 'unit-36',
          sentence: 'Not only my parents but also my little sister likes baking cookies.',
          korean: '나의 부모님뿐만 아니라 내 어린 여동생도 쿠키 굽는 것을 좋아합니다.',
          explanation: 'not only A but also B에서는 동사와 가장 가까운 B(my little sister, 3인칭 단수)에 수를 맞추어 likes가 됩니다.',
          breakdown: { subject: 'Not only my parents but also my little sister', verb: 'likes', object: 'baking cookies' },
          tips: 'not only A but also B는 동사 바로 앞 B에 수일치!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch10-01',
          unitId: 'unit-36',
          type: 'multiple-choice',
          question: '빈칸에 들어갈 올바른 동사 형태는? "Either you or he _____ to attend the principal\'s meeting."',
          options: ['have', 'has', 'having', 'are'],
          answer: 'has',
          explanation: 'either A or B 구조에서는 B(he, 3인칭 단수)에 동사의 수를 일치시키므로 has to가 정답입니다.'
        }
      ]
    },
    {
      id: 'unit-37',
      unitNumber: 37,
      title: '명사절 접속사',
      pattern: 'that, whether, if, 의문사절',
      subtitle: '문장을 명사 덩어리(주어·목적어·보어)로 둔갑시키는 만능 포장지',
      coreConcept: '접속사 that은 완전한 문장을 이끌고 "~라는 것"으로 해석되는 명사절을 만듭니다. whether와 if는 "~인지 아닌지(불확실성)", 의문사(who, what, when, where, why, how)는 간접의문문(의문사 + 주어 + 동사) 어순으로 명사절이 됩니다.',
      detailedPoints: [
        {
          title: '1. 접속사 that vs whether / if',
          description: 'that절은 확실한 사실을 전달할 때("~라는 사실/것") 쓰며 목적어 자리에서 자주 생략됩니다. 반면 whether/if는 아직 확실하지 않은 의문이나 여부("~인지 아닌지")를 나타냅니다.',
          examples: [
            'I know that honesty is the best policy.',
            'I wonder whether (if) it will snow tomorrow.'
          ]
        },
        {
          title: '2. 간접의문문 (의문사 + 주어 + 동사)',
          description: '의문문이 다른 문장의 목적어나 주어로 쏙 들어갈 때는 의문문의 도치 어순이 풀리고 평서문 어순인 [의문사 + S + V]가 됩니다.',
          examples: [
            'Do you know who she is?',
            'Tell me where you bought this vintage backpack.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'that', meaning: '~라는 것 (확실한 사실)', note: '목적어절 that 생략 가능' },
        { verb: 'whether', meaning: '~인지 아닌지', note: 'whether ... or not' },
        { verb: 'if', meaning: '~인지 아닌지', note: '동사의 목적어 자리에 주로 사용' },
        { verb: 'know', meaning: '알다', note: 'know that S V' },
        { verb: 'wonder', meaning: '궁금해하다', note: 'wonder if S V' }
      ],
      sentences: [
        {
          id: 's-ch10-03',
          unitId: 'unit-37',
          sentence: 'Scientists proved that regular sleep strengthens human memory.',
          korean: '과학자들은 규칙적인 수면이 인간의 기억력을 강화한다는 것을 증명했습니다.',
          explanation: 'proved의 목적어로 완전한 문장(regular sleep strengthens human memory)을 이끄는 명사절 접속사 that이 사용되었습니다.',
          breakdown: { subject: 'Scientists', verb: 'proved', object: 'that regular sleep strengthens human memory' },
          tips: '완전한 문장 앞의 that은 \'~라는 것\'으로 해석되는 명사절!'
        },
        {
          id: 's-ch10-04',
          unitId: 'unit-37',
          sentence: 'Please tell me how you solved this complicated puzzle.',
          korean: '당신이 이 복잡한 수수께끼를 어떻게 풀었는지 제게 말씀해 주세요.',
          explanation: '간접의문문 어순 [의문사(how) + 주어(you) + 동사(solved)]가 tell의 직접목적어 역할을 하고 있습니다.',
          breakdown: { subject: '(You)', verb: 'tell', indirectObject: 'me', directObject: 'how you solved this complicated puzzle' },
          tips: '간접의문문 어순은 항상 [의문사 + 주어 + 동사]!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch10-02',
          unitId: 'unit-37',
          type: 'multiple-choice',
          question: '어법상 가장 올바른 간접의문문 문장은?',
          options: [
            'Do you know where does he live?',
            'Do you know where he lives?',
            'Do you know where lives he?',
            'Do you know where did he live?'
          ],
          answer: 'Do you know where he lives?',
          explanation: '간접의문문은 [의문사 + 주어 + 동사] 평서문 어순이어야 하므로 where he lives가 맞습니다.'
        }
      ]
    },
    {
      id: 'unit-38',
      unitNumber: 38,
      title: '부사절 접속사',
      pattern: '시간, 이유, 조건, 양보 부사절',
      subtitle: '시간(when/while), 이유(because), 조건(if), 양보(although)의 배경 설명',
      coreConcept: '부사절 접속사는 주절의 배경(언제, 왜, 어떤 조건에서, 비록 무엇일지라도)을 덧붙여 주는 부사 역할을 합니다. 특히 시간·조건 부사절에서는 미래의 일이라도 will 대신 현재시제를 쓰는 것이 가장 중요한 시험 출제 포인트입니다.',
      detailedPoints: [
        {
          title: '1. 종류별 부사절 접속사',
          description: '시간: when(~할 때), while(~하는 동안), as(~함에 따라), before/after(~전에/후에), since(~이래로).\n이유: because, as, since(~때문에).\n조건: if(만약 ~라면), unless(만약 ~하지 않는다면 = if not).\n양보: although, though, even though(비록 ~일지라도).',
          examples: [
            'While I was walking in the park, I met Minho.',
            'Although it rained heavily, the match continued.'
          ]
        },
        {
          title: '2. 시간·조건 부사절의 현재시제 대용 법칙',
          description: '시간(when, as soon as)이나 조건(if, unless)을 나타내는 부사절 내부에서는 미래 시제 will을 쓰지 않고 현재시제가 미래를 대신합니다. 단, 주절에는 will을 정상적으로 씁니다.',
          examples: [
            'If it rains tomorrow, we will stay indoors. (O)',
            'If it will rain tomorrow... (X)'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'when', meaning: '~할 때', note: '시간 부사절' },
        { verb: 'while', meaning: '~하는 동안', note: '진행형과 자주 쓰임' },
        { verb: 'because', meaning: '~때문에 (직접적 원인)', note: '이유 부사절' },
        { verb: 'although', meaning: '비록 ~일지라도', note: '양보 부사절' },
        { verb: 'unless', meaning: '만약 ~하지 않는다면', note: 'if not' }
      ],
      sentences: [
        {
          id: 's-ch10-05',
          unitId: 'unit-38',
          sentence: 'If you arrive at the airport early tomorrow, I will pick you up.',
          korean: '만약 내일 당신이 공항에 일찍 도착한다면, 내가 차로 데리러 가겠습니다.',
          explanation: '조건을 나타내는 if 부사절에서는 내일(tomorrow)의 일이라도 will arrive가 아닌 현재시제 arrive를 씁니다.',
          breakdown: { modifier: 'If you arrive at the airport early tomorrow', subject: 'I', verb: 'will pick up', object: 'you' },
          tips: '시간·조건 부사절 속에서는 will 절대 금지!'
        },
        {
          id: 's-ch10-06',
          unitId: 'unit-38',
          sentence: 'Although the exam was challenging, every student did their very best.',
          korean: '비록 시험이 무척 까다로웠지만, 모든 학생은 최선을 다했습니다.',
          explanation: '\'비록 ~일지라도\'라는 상반된 상황(양보)을 이어주는 접속사 Although가 쓰였습니다.',
          breakdown: { modifier: 'Although the exam was challenging', subject: 'every student', verb: 'did', object: 'their very best' },
          tips: 'Although / Even though 뒤에는 [주어+동사] 절이 온다!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch10-03',
          unitId: 'unit-38',
          type: 'multiple-choice',
          question: '어법상 올바른 동사 형태는? "We will start the barbecue as soon as dad _____ home."',
          options: ['will arrive', 'arrives', 'arrived', 'arriving'],
          answer: 'arrives',
          explanation: 'as soon as(~하자마자)는 시간을 나타내는 부사절이므로 미래 대신 현재시제인 arrives를 씁니다.'
        }
      ]
    }
  ]
};
