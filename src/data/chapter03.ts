import { Chapter } from '../types';

export const chapter03Data: Chapter = {
  id: 'chapter-03',
  chapterNumber: 3,
  title: '조동사',
  part: 'PART 2 동사의 의미 확장',
  description: '동사 앞에 붙어 가능, 허가, 의무, 추측, 후회 등 말하는 사람의 섬세한 심리와 뉘앙스를 불어넣는 조동사를 마스터합니다.',
  quote: '조동사는 동사라는 악기에 다양한 화음과 감정을 입혀주는 조율사입니다.',
  overviewTable: [
    { form: 'can / could', pattern: 'can + 동원 (능력, 가능, 허가, 요청)', coreMeaning: '~할 수 있다, ~해도 좋다', keyVerbs: 'be able to, can play' },
    { form: 'may / might', pattern: 'may + 동원 (불확실한 추측, 허가)', coreMeaning: '~일지도 모른다, ~해도 된다', keyVerbs: 'may rain, may I' },
    { form: 'must / have to', pattern: 'must / have to + 동원 (강한 의무, 확실한 추측)', coreMeaning: '~해야만 한다, ~임에 틀림없다', keyVerbs: 'must study, cannot be' },
    { form: 'should / had better', pattern: 'should / had better + 동원 (권고, 충고)', coreMeaning: '~하는 편이 낫다, ~해야 한다', keyVerbs: 'should rest, had better not' },
    { form: '조동사 + have p.p.', pattern: 'should have p.p. / must have p.p.', coreMeaning: '과거에 대한 후회·유감과 과거 추측', keyVerbs: 'should have studied, must have been' }
  ],
  units: [
    {
      id: 'unit-11',
      unitNumber: 11,
      title: 'can / could',
      pattern: '능력·가능·허가·요청',
      subtitle: '"할 수 있다"는 능력(be able to)부터 공손한 부탁(Could you?)까지',
      coreConcept: 'can은 크게 ① 능력(~할 수 있다 = be able to), ② 허가(~해도 좋다), ③ 요청(Can you ~?)의 의미를 가집니다. 과거형 could는 과거의 능력을 나타내거나, can보다 훨씬 정중하고 공손한 요청 표현으로 쓰입니다.',
      detailedPoints: [
        {
          title: '1. 능력과 가능: can = be able to',
          description: '시제에 따라 과거는 could / was, were able to, 미래는 will be able to(조동사 will과 can은 나란히 쓸 수 없으므로 be able to를 씀)로 표현합니다.',
          examples: [
            'She can speak three foreign languages fluently.',
            'I will be able to join the camp next weekend.'
          ]
        },
        {
          title: '2. 허가와 요청',
          description: '· 허가: You can use my computer. (써도 좋아)\n· 공손한 요청: Could you please open the door for me? (문 좀 열어주시겠어요?)',
          examples: [
            'Can I ask you a personal question?',
            'Could you explain this sentence one more time?'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'can', meaning: '~할 수 있다, ~해도 좋다', note: '능력, 허가' },
        { verb: 'could', meaning: '~할 수 있었다, ~해 주시겠어요?', note: '공손한 요청' },
        { verb: 'be able to', meaning: '~할 수 있다', note: '미래 will be able to' }
      ],
      sentences: [
        {
          id: 's-ch03-01',
          unitId: 'unit-11',
          sentence: 'With consistent practice, you can achieve remarkable fluency in spoken English.',
          korean: '꾸준한 연습이 있다면, 당신은 영어 말하기에 있어서 놀라운 유창성을 성취할 수 있습니다.',
          explanation: '능력과 가능성을 나타내는 대표적인 조동사 can과 동사원형 achieve가 결합했습니다.',
          breakdown: { modifier: 'With consistent practice', subject: 'you', verb: 'can achieve', object: 'remarkable fluency in spoken English' },
          tips: '조동사 바로 뒤에는 항상 동사원형!'
        },
        {
          id: 's-ch03-02',
          unitId: 'unit-11',
          sentence: 'Could you please show me the fastest way to the central railway station?',
          korean: '중앙 기차역으로 가는 가장 빠른 길을 제게 좀 가르쳐주시겠습니까?',
          explanation: 'could는 과거뿐만 아니라 낯선 사람이나 어른에게 공손하고 정중하게 부탁할 때 쓰입니다.',
          breakdown: { verb: 'Could show', subject: 'you', indirectObject: 'me', directObject: 'the fastest way to the central railway station', modifier: 'please' },
          tips: '부탁할 때는 Can you보다 Could you가 훨씬 정중해요!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch03-01',
          unitId: 'unit-11',
          type: 'multiple-choice',
          question: '빈칸에 들어갈 수 없는 것은? "She _____ swim across the wide river when she was ten."',
          options: ['could', 'was able to', 'can', 'managed to'],
          answer: 'can',
          explanation: '10살 때(when she was ten)라는 과거의 능력이므로 현재형 can은 쓸 수 없습니다.'
        }
      ]
    },
    {
      id: 'unit-12',
      unitNumber: 12,
      title: 'may / might',
      pattern: '불확실한 추측·허가',
      subtitle: '"~일지도 모른다" 50%의 조심스러운 추측과 정중한 허가(May I?)',
      coreConcept: 'may는 "어쩌면 ~일지도 모른다"는 50% 정도의 불확실한 추측을 나타냅니다. might는 may보다 확신의 가능성이 한층 더 낮을 때("혹시 ~일지도") 씁니다. 공식적이고 격식 있는 허가(May I help you?)에도 쓰입니다.',
      detailedPoints: [
        {
          title: '1. 약한 추측 (~일지도 모른다)',
          description: 'It may rain this afternoon. (오늘 오후에 비가 올지도 몰라 - 올 수도 있고 안 올 수도 있음).\nmight는 may보다 더욱 조심스럽고 희박한 추측입니다.',
          examples: [
            'He may be at the library studying for finals.',
            'She might not agree with our new suggestion.'
          ]
        },
        {
          title: '2. 격식 있는 허가 (May I ~?)',
          description: 'May I come in? (들어가도 될까요? - Can I보다 훨씬 정중하고 격식 있는 표현). 부정형 May not은 "~해서는 안 된다"는 금지의 뜻을 갖습니다.',
          examples: [
            'You may leave the examination hall now.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'may', meaning: '~일지도 모른다, ~해도 좋다', note: '추측, 허가' },
        { verb: 'might', meaning: '어쩌면 ~일지도 모른다', note: '더 약한 추측' }
      ],
      sentences: [
        {
          id: 's-ch03-03',
          unitId: 'unit-12',
          sentence: 'The unexpected weather forecast says it may snow heavily in the mountains tonight.',
          korean: '뜻밖의 일기예보에 따르면 오늘 밤 산간 지역에 폭설이 내릴지도 모른다고 합니다.',
          explanation: '가능성이 반반인 불확실한 미래 추측을 나타내기 위해 may snow를 썼습니다.',
          breakdown: { subject: 'The unexpected weather forecast', verb: 'says', object: 'it may snow heavily in the mountains tonight' },
          tips: '~일지도 몰라 = may / might!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch03-02',
          unitId: 'unit-12',
          type: 'multiple-choice',
          question: '문맥상 가장 자연스러운 것은? "Take an umbrella. It _____ rain later today."',
          options: ['must', 'may', 'should', 'would'],
          answer: 'may',
          explanation: '나중에 비가 올 수도 있으니 우산을 챙기라는 조심스러운 추측이므로 may가 가장 자연스럽습니다.'
        }
      ]
    },
    {
      id: 'unit-13',
      unitNumber: 13,
      title: 'must / have to',
      pattern: '강한 의무·확신',
      subtitle: '"반드시 ~해야 한다"는 의무와 99% 확신 "~임에 틀림없다"',
      coreConcept: 'must는 ① 강한 의무(~해야만 한다)와 ② 강한 확신의 추측(~임에 틀림없다)이라는 두 얼굴을 가지고 있습니다. 의무일 때 부정형 must not은 "절대 ~해서는 안 된다(금지)"이지만, don\'t have to는 "~할 필요가 없다(불필요)"로 뜻이 완전히 달라지니 시험에서 필수 구분해야 합니다.',
      detailedPoints: [
        {
          title: '1. 강한 의무 vs 불필요 (시험 1순위!)',
          description: '· must = have to (~해야만 한다)\n· must not: 절대로 ~해서는 안 된다 (금지)\n· don\'t have to: ~할 필요가 없다 (= need not, 불필요).',
          examples: [
            'You must wear your safety belt in the car. (반드시 매야 함)',
            'You must not park your vehicle here. (주차 절대 금지)',
            'Tomorrow is a holiday, so you don\'t have to wake up early. (일찍 일어날 필요가 없음)'
          ]
        },
        {
          title: '2. 강한 추측과 반대 표현',
          description: '· must be: ~임에 틀림없다 (99% 확신)\n· cannot be: ~일 리가 없다 (must be의 반대말은 must not이 아니라 cannot be!).',
          examples: [
            'She works ten hours every day; she must be exhausted.',
            'That gentle rumor cannot be true.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'must', meaning: '~해야 한다, ~임에 틀림없다', note: '의무, 강한 추측' },
        { verb: 'have to', meaning: '~해야 한다', note: 'must의 대용어' },
        { verb: 'don\'t have to', meaning: '~할 필요가 없다', note: 'need not' },
        { verb: 'cannot be', meaning: '~일 리가 없다', note: 'must be의 반대' }
      ],
      sentences: [
        {
          id: 's-ch03-04',
          unitId: 'unit-13',
          sentence: 'You don\'t have to finish all these extensive exercises before tomorrow morning.',
          korean: '당신이 내일 아침 이전에 이 방대한 연습문제들을 다 끝낼 필요는 전혀 없습니다.',
          explanation: 'don\'t have to는 \'~할 필요가 없다(불필요)\'는 뜻으로 의무를 면제해 주는 표현입니다.',
          breakdown: { subject: 'You', verb: 'don\'t have to finish', object: 'all these extensive exercises', modifier: 'before tomorrow morning' },
          tips: 'don\'t have to = ~할 필요 없다, must not = 절대 하면 안 된다!'
        },
        {
          id: 's-ch03-05',
          unitId: 'unit-13',
          sentence: 'He just won the gold medal in the marathon; he must be extremely thrilled.',
          korean: '그는 마라톤에서 방금 금메달을 땄으니, 극도로 신이 났음에 틀림없습니다.',
          explanation: '금메달을 땄다는 확실한 근거가 있으므로 99% 확신의 추측 [must be]를 사용했습니다.',
          breakdown: { subject: 'he', verb: 'must be', complement: 'extremely thrilled' },
          tips: '~임에 틀림없다 = must be!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch03-03',
          unitId: 'unit-13',
          type: 'multiple-choice',
          question: '"그는 방금 배부르게 점심을 먹었으니 지금 배고플 리가 없다." 빈칸에 알맞은 조동사는? "He _____ be hungry now."',
          options: ['must', 'cannot', 'must not', 'should'],
          answer: 'cannot',
          explanation: '\'~일 리가 없다\'는 강한 부정적 추측은 cannot be를 씁니다.'
        }
      ]
    },
    {
      id: 'unit-14',
      unitNumber: 14,
      title: 'should / had better',
      pattern: '권고·충고·당위',
      subtitle: '"~하는 것이 마땅하다"는 도덕적 충고(should)와 안 하면 큰일 나는 경고(had better)',
      coreConcept: 'should는 "도덕적·상식적으로 ~하는 것이 옳다, 바람직하다"는 부드러운 충고입니다. 반면 had better는 "~하는 게 신상에 좋을 거다(그렇지 않으면 불이익이나 위험이 따름)"라는 강한 경고성 충고입니다. 부정형은 had better not입니다.',
      detailedPoints: [
        {
          title: '1. should vs had better의 차이',
          description: '· should: ~하는 게 좋겠다, ~해야 마땅하다 (= ought to)\n· had better + 동사원형: ~하는 편이 낫다 (부정형: had better not - not 위치 주의!).',
          examples: [
            'You should apologize sincerely to your friend.',
            'You had better leave now, or you will miss the last express train.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'should', meaning: '~해야 한다, ~하는 게 좋다', note: 'ought to' },
        { verb: 'had better', meaning: '~하는 게 낫다', note: '부정형: had better not' }
      ],
      sentences: [
        {
          id: 's-ch03-06',
          unitId: 'unit-14',
          sentence: 'You should always listen closely to diverse opinions before drawing final conclusions.',
          korean: '최종 결론을 내리기 전에 항상 다양한 의견들에 귀를 기울여야 마땅합니다.',
          explanation: '도덕적이고 합리적인 권고를 나타내는 조동사 should와 listen이 쓰였습니다.',
          breakdown: { subject: 'You', verb: 'should listen', modifier: 'always, closely, to diverse opinions, before drawing final conclusions' },
          tips: '바람직한 충고는 should!'
        },
        {
          id: 's-ch03-07',
          unitId: 'unit-14',
          sentence: 'You had better take your winter raincoat, or you will get completely soaked in the storm.',
          korean: '겨울 우비를 챙겨가는 편이 좋을 겁니다. 그렇지 않으면 폭풍우에 흠뻑 젖게 될 것입니다.',
          explanation: '따르지 않을 때 감수해야 할 나쁜 결과(폭풍우에 젖음)가 따르는 경고이므로 had better를 사용했습니다.',
          breakdown: { subject: 'You', verb: 'had better take', object: 'your winter raincoat', modifier: 'or you will get completely soaked in the storm' },
          tips: '안 하면 위험이 따르는 충고는 had better!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch03-04',
          unitId: 'unit-14',
          type: 'multiple-choice',
          question: '어법상 부정형 위치가 올바른 문장은?',
          options: [
            'You had not better touch that hot kettle.',
            'You had better not touch that hot kettle.',
            'You not had better touch that hot kettle.',
            'You had better to not touch that hot kettle.'
          ],
          answer: 'You had better not touch that hot kettle.',
          explanation: 'had better의 부정형은 하나의 덩어리 뒤에 not을 붙인 [had better not + 동사원형]입니다.'
        }
      ]
    },
    {
      id: 'unit-15',
      unitNumber: 15,
      title: '조동사 + have p.p.',
      pattern: '과거 일에 대한 후회·추측',
      subtitle: '과거 시점의 일에 대해 후회하고(should have p.p.) 추측하기',
      coreConcept: '조동사 뒤에 [have + p.p.]가 결합하면 시점이 [과거]로 이동합니다. 가장 시험에 많이 나오는 should have p.p.는 "~했어야 했는데 (실제로는 안 해서 후회스러움)"를 뜻합니다.',
      detailedPoints: [
        {
          title: '1. 조동사 + have p.p. 핵심 4공식',
          description: '· should have p.p.: ~했어야 했는데 (후회, 안 했음)\n· shouldn\'t have p.p.: ~하지 말았어야 했는데 (후회, 해버렸음)\n· must have p.p.: ~했음에 틀림없다 (과거의 99% 확신)\n· cannot have p.p.: ~했을 리가 없다 (과거의 불가능 확신).',
          examples: [
            'I should have studied harder for yesterday\'s exam. (공부했어야 했는데 안 했음)',
            'She must have left her wallet in the cafe. (카페에 두고 온 게 틀림없음)'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'should have p.p.', meaning: '~했어야 했는데 (후회)', note: '실제로는 안 함' },
        { verb: 'must have p.p.', meaning: '~했음에 틀림없다', note: '과거 강한 추측' },
        { verb: 'cannot have p.p.', meaning: '~했을 리가 없다', note: '과거 부정 추측' }
      ],
      sentences: [
        {
          id: 's-ch03-08',
          unitId: 'unit-15',
          sentence: 'I shouldn\'t have stayed up so late last night watching funny video clips.',
          korean: '어젯밤에 재미있는 동영상들을 보느라 그렇게 늦게까지 깨어있지 말았어야 했는데.',
          explanation: '과거에 늦게까지 잠을 안 잔 것에 대한 후회를 나타내는 [shouldn\'t have stayed up]입니다.',
          breakdown: { subject: 'I', verb: 'shouldn\'t have stayed up', modifier: 'so late, last night, watching funny video clips' },
          tips: '~하지 말았어야 했는데 = shouldn\'t have p.p.!'
        },
        {
          id: 's-ch03-09',
          unitId: 'unit-15',
          sentence: 'The damp ground is soaked with puddles; it must have rained heavily overnight.',
          korean: '축축한 땅이 웅덩이로 젖어 있는 것을 보니, 밤새 많은 비가 내렸음에 틀림없습니다.',
          explanation: '과거 밤새 내린 비에 대한 확실한 과거 추측이므로 [must have rained]를 썼습니다.',
          breakdown: { subject: 'it', verb: 'must have rained', modifier: 'heavily, overnight' },
          tips: '과거에 ~했음에 틀림없다 = must have p.p.!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch03-05',
          unitId: 'unit-15',
          type: 'multiple-choice',
          question: '"그는 어제 버스를 놓쳤을 리가 없다. 아주 일찍 나갔으니까." 빈칸에 알맞은 것은? "He _____ missed the bus yesterday."',
          options: ['should have', 'must have', 'cannot have', 'might have'],
          answer: 'cannot have',
          explanation: '과거에 \'~했을 리가 없다\'는 강한 부정 추측이므로 cannot have p.p.가 정답입니다.'
        }
      ]
    }
  ]
};
