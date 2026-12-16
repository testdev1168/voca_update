import { Chapter } from '../types';

export const chapter05Data: Chapter = {
  id: 'chapter-05',
  chapterNumber: 5,
  title: 'to부정사',
  part: 'PART 3 동사의 변신, 준동사',
  description: '동사 앞에 to를 붙여 명사, 형용사, 부사로 자유자재로 변신하는 영어 최고의 만능 엔터테이너 to부정사를 정복합니다.',
  quote: 'to부정사는 정해지지 않았기에(부정) 무엇이든 될 수 있는 동사의 무한한 가능성입니다.',
  overviewTable: [
    { form: '명사적 용법', pattern: 'to + 동사원형 (~하는 것, 주/목/보)', coreMeaning: '행위 자체를 명사화', keyVerbs: 'want to, plan to, hope to' },
    { form: '형용사적 용법', pattern: '명사 + to + 동사원형 (~할 명사)', coreMeaning: '앞 명사 수식', keyVerbs: 'time to sleep, books to read' },
    { form: '부사적 용법', pattern: 'to + 동사원형 (~하기 위해, ~해서)', coreMeaning: '목적, 감정의 원인, 결과', keyVerbs: 'in order to, glad to see' },
    { form: '의미상 주어', pattern: 'for / of + 목적격 + to V', coreMeaning: 'to부정사의 진짜 주인공', keyVerbs: 'easy for me, kind of you' },
    { form: '주요 구문', pattern: 'too...to V / enough to V', coreMeaning: '너무 ~해서 ...못하다 / ...할 만큼 충분히 ~하다', keyVerbs: 'too tired to walk' }
  ],
  units: [
    {
      id: 'unit-20',
      unitNumber: 20,
      title: '명사적 용법',
      pattern: '주어·목적어·보어 (~하는 것)',
      subtitle: '동사가 문장의 핵심 삼총사(주어, 목적어, 보어) 자리로 진출하는 비법',
      coreConcept: 'to부정사가 문장에서 "~하는 것", "~하기"로 해석되며 주어, 목적어, 보어 자리에 쓰이는 것을 명사적 용법이라고 합니다. 주어로 쓰일 때는 가주어 It을 앞에 세우고 진짜 주어 to부정사는 뒤로 보내는 것이 자연스럽습니다.',
      detailedPoints: [
        {
          title: '1. 주어·보어·목적어 역할',
          description: '· 주어: To learn foreign languages is exciting. → 가주어 구문: It is exciting to learn foreign languages.\n· 보어: My dream is to become an astronaut.\n· 목적어: She decided to study abroad next year. (want, hope, wish, plan, promise, decide 등 미래지향 동사는 to부정사만을 목적어로 취함).',
          examples: [
            'It is essential to get adequate sleep every night.',
            'He promised to keep our little secret safe.'
          ]
        },
        {
          title: '2. [의문사 + to부정사] 명사구',
          description: 'what to do(무엇을 할지), where to go(어디로 갈지), how to do(어떻게 할지/하는 방법) 등은 명사구로서 주어, 목적어, 보어로 쓰입니다.',
          examples: [
            'I don\'t know what to wear for the formal ceremony.',
            'Could you teach me how to operate this camera?'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'want to', meaning: '~하기를 원하다', note: '미래 지향 목적어' },
        { verb: 'decide to', meaning: '~하기로 결심하다', note: 'to부정사만 목적어로' },
        { verb: 'how to', meaning: '~하는 방법', note: '의문사 + to V' }
      ],
      sentences: [
        {
          id: 's-ch05-01',
          unitId: 'unit-20',
          sentence: 'It is very important for teenagers to develop healthy daily habits.',
          korean: '십 대 청소년들이 건강한 일상 습관을 기르는 것은 대단히 중요합니다.',
          explanation: '가주어 It을 문두에 두고 진주어 [to develop healthy daily habits]를 뒤로 보낸 자연스러운 명사적 용법입니다.',
          breakdown: { subject: 'It (가주어) ... to develop healthy daily habits (진주어)', verb: 'is', complement: 'very important', modifier: 'for teenagers' },
          tips: 'to부정사 주어가 길면 It ~ to V 가주어 진주어!'
        },
        {
          id: 's-ch05-02',
          unitId: 'unit-20',
          sentence: 'She decided to study environmental engineering at the national university.',
          korean: '그녀는 국립대학교에서 환경공학을 전공하기로 결심했습니다.',
          explanation: 'decide는 미래 지향적 동사이므로 목적어로 to부정사(to study)만을 취합니다.',
          breakdown: { subject: 'She', verb: 'decided', object: 'to study environmental engineering at the national university' },
          tips: 'decide, hope, plan, promise + to부정사!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch05-01',
          unitId: 'unit-20',
          type: 'multiple-choice',
          question: '빈칸에 알맞은 형태는? "My lifelong dream is _____ a warm novel that inspires people."',
          options: ['write', 'writing', 'to write', 'wrote'],
          answer: 'to write',
          explanation: '주격 보어 자리에서 \'소설을 쓰는 것\'이라는 미래의 꿈을 나타내므로 to부정사 to write가 알맞습니다.'
        }
      ]
    },
    {
      id: 'unit-21',
      unitNumber: 21,
      title: '형용사적 용법',
      pattern: '명사 수식 (~할 명사)',
      subtitle: '명사 바로 뒤에 붙어 뒤에서 앞으로 명사를 세련되게 꾸며주기',
      coreConcept: 'to부정사가 명사 바로 뒤에 붙어 "~할", "~하는"의 의미로 명사를 꾸며주는 것을 형용사적 용법이라고 합니다. 특히 전치사가 필요한 동사구(a chair to sit on)의 전치사 탈락에 각별히 유의해야 합니다.',
      detailedPoints: [
        {
          title: '1. 명사 수식 기본 구조',
          description: 'I need some cold water to drink. (마실 시원한 물)\nGive me something sweet to eat. (-thing, -one으로 끝나는 대명사는 형용사가 먼저 꾸미고 to부정사가 그 뒤에 붙음).',
          examples: [
            'Do you have any questions to ask the teacher?',
            'He has a lot of interesting stories to tell.'
          ]
        },
        {
          title: '2. 전치사를 수반하는 형용사적 용법 (시험 1순위)',
          description: 'to부정사의 동사가 자동사여서 전치사가 꼭 필요한 경우, 전치사를 빠뜨리면 절대 안 됩니다!\n· a chair to sit on (sit on the chair이므로 on 필수!)\n· a pen to write with (write with a pen이므로 with 필수!)\n· a friend to talk with/to (talk with a friend이므로 with 필수!).',
          examples: [
            'She needs a piece of paper to write on.',
            'We are looking for a cozy house to live in.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'time to', meaning: '~할 시간', note: 'time to go' },
        { verb: 'water to drink', meaning: '마실 물', note: '명사 수식' },
        { verb: 'to sit on', meaning: '앉을 (전치사 필수)', note: 'sit on a chair' },
        { verb: 'to write with', meaning: '가지고 쓸 (전치사 필수)', note: 'write with a pen' }
      ],
      sentences: [
        {
          id: 's-ch05-03',
          unitId: 'unit-21',
          sentence: 'I brought a soft and comfortable cushion to sit on during the concert.',
          korean: '나는 콘서트 시간 동안 앉을 부드럽고 편안한 방석을 가져왔습니다.',
          explanation: 'cushion을 꾸며주는 to sit 뒤에 \'방석 위에 앉다(sit on a cushion)\'의 관계를 완성하는 전치사 on이 필수입니다.',
          breakdown: { subject: 'I', verb: 'brought', object: 'a soft and comfortable cushion (to sit on)', modifier: 'during the concert' },
          tips: 'sit on a cushion이므로 끝에 on을 빼놓으면 안 돼요!'
        },
        {
          id: 's-ch05-04',
          unitId: 'unit-21',
          sentence: 'Do you have something warm to drink on this chilly winter night?',
          korean: '이 쌀쌀한 겨울밤에 마실 따뜻한 어떤 것 좀 있나요?',
          explanation: '-thing 대명사 뒤에 형용사(warm)가 먼저 오고 to부정사(to drink)가 그 뒤를 잇는 [something + 형 + to V] 어순입니다.',
          breakdown: { verb: 'Do have', subject: 'you', object: 'something warm to drink', modifier: 'on this chilly winter night' },
          tips: 'something + 형용사 + to부정사 어순 암기!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch05-02',
          unitId: 'unit-21',
          type: 'multiple-choice',
          question: '어법상 알맞은 문장은?',
          options: [
            'I need a pen to write.',
            'I need a pen to write with.',
            'I need a pen writing.',
            'I need a pen to write on.'
          ],
          answer: 'I need a pen to write with.',
          explanation: '\'펜을 가지고 쓰다(write with a pen)\'의 관계이므로 전치사 with가 반드시 붙어 있어야 올바른 형용사적 용법입니다.'
        }
      ]
    },
    {
      id: 'unit-22',
      unitNumber: 22,
      title: '부사적 용법',
      pattern: '목적·원인·결과 (~하기 위해)',
      subtitle: '목적(~하기 위해), 감정의 원인(~해서), 판단의 근거, 결과의 다채로운 해석',
      coreConcept: 'to부정사가 동사, 형용사, 부사를 수식하며 문장의 뉘앙스를 풍성하게 해주는 것을 부사적 용법이라고 합니다. 가장 흔한 것은 "목적(~하기 위해)"이며, in order to나 so as to로 바꾸어 쓸 수 있습니다.',
      detailedPoints: [
        {
          title: '1. 부사적 용법의 주요 의미 4가지',
          description: '① 목적 (~하기 위해): He woke up early to catch the first train. (= in order to catch)\n② 감정의 원인 (~해서 ...하다): I am glad to meet you. (만나서 기쁘다)\n③ 판단의 근거 (~하다니): He must be smart to solve that tricky riddle.\n④ 결과 (~해서 결국 ...되다): He grew up to be a world-famous pianist.',
          examples: [
            'She ran fast in order to catch the departing bus.',
            'We were deeply surprised to hear the shocking news.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'in order to', meaning: '~하기 위하여 (목적)', note: 'so as to' },
        { verb: 'glad to', meaning: '~해서 기쁜 (감정의 원인)', note: 'nice to meet' },
        { verb: 'grow up to be', meaning: '자라서 ~가 되다 (결과)', note: '결과 용법' }
      ],
      sentences: [
        {
          id: 's-ch05-05',
          unitId: 'unit-22',
          sentence: 'She exercised diligently every morning in order to stay healthy and energetic.',
          korean: '그녀는 건강하고 활기찬 상태를 유지하기 위하여 매일 아침 부지런히 운동했습니다.',
          explanation: '운동한 \'목적\'을 명확히 밝히기 위해 in order to stay(= to stay)를 사용했습니다.',
          breakdown: { subject: 'She', verb: 'exercised', modifier: 'diligently, every morning, in order to stay healthy and energetic' },
          tips: '~하기 위해(목적)는 to V = in order to V = so as to V!'
        },
        {
          id: 's-ch05-06',
          unitId: 'unit-22',
          sentence: 'The devoted boy grew up to become a compassionate medical doctor.',
          korean: '그 헌신적인 소년은 자라서 결국 따뜻한 마음을 지닌 의사가 되었습니다.',
          explanation: 'grow up to become은 대표적인 to부정사의 \'결과\' 용법으로 \'자라서 결국 ~가 되다\'로 해석합니다.',
          breakdown: { subject: 'The devoted boy', verb: 'grew up', modifier: 'to become a compassionate medical doctor' },
          tips: 'grew up to be는 목적이 아니라 순차적인 결과!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch05-03',
          unitId: 'unit-22',
          type: 'multiple-choice',
          question: '밑줄 친 to부정사의 용법이 나머지와 다른 것은?',
          options: [
            'He went to the library to study math.',
            'I saved money to buy a new laptop.',
            'She was excited to win the first prize.',
            'They ran fast to catch the express bus.'
          ],
          answer: 'She was excited to win the first prize.',
          explanation: '1, 2, 4번은 모두 \'~하기 위해\'(목적)이지만, 3번은 1등 상을 타서 신이 났다는 \'감정의 원인\' 용법입니다.'
        }
      ]
    },
    {
      id: 'unit-23',
      unitNumber: 23,
      title: '의미상 주어와 주요 구문',
      pattern: 'for/of 목적격, too...to, enough to',
      subtitle: 'to부정사의 주인공을 밝히는 방법과 너무나 유명한 관용구문 2총사',
      coreConcept: 'to부정사의 동작을 문장의 주어가 아닌 다른 사람이 할 때는 to 앞에 [for + 목적격]으로 의미상 주어를 밝혀줍니다. 단, 사람의 성격이나 인성을 나타내는 형용사 뒤에서는 for 대신 [of + 목적격]을 씁니다. too...to(너무 ~해서 ...못함)와 enough to(...할 만큼 충분히 ~함)는 영작 필수입니다.',
      detailedPoints: [
        {
          title: '1. 의미상 주어: for vs of',
          description: '· 일반 형용사: It is easy for me to read this book. (for + 목적격)\n· 사람의 성격/태도 형용사 (kind, nice, foolish, polite, careless, generous): It was very kind of you to help me. (of + 목적격).',
          examples: [
            'It is difficult for beginners to speak fluently.',
            'It was careless of him to lose his key again.'
          ]
        },
        {
          title: '2. too ~ to V vs ~ enough to V',
          description: '① too + 형/부 + to V: 너무 ~해서 ...할 수 없다 (= so ~ that S cannot ...)\n② 형/부 + enough + to V: ...할 만큼 충분히 ~하다 (= so ~ that S can ...).',
          examples: [
            'He was too tired to walk another step. (= so tired that he could not walk)',
            'She is brave enough to speak up. (= so brave that she can speak up)'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'for me to', meaning: '내가 ~하는 것 (의미상 주어)', note: '일반 형용사' },
        { verb: 'of you to', meaning: '네가 ~하다니 (인성 형용사)', note: 'kind, nice of you' },
        { verb: 'too...to', meaning: '너무 ~해서 ...못하다', note: 'so...that cannot' },
        { verb: 'enough to', meaning: '~할 만큼 충분히 ...하다', note: 'so...that can' }
      ],
      sentences: [
        {
          id: 's-ch05-07',
          unitId: 'unit-23',
          sentence: 'It was extremely generous of the wealthy man to donate all his fortune to charity.',
          korean: '그 부유한 남자가 자신의 전 재산을 자선단체에 기부하다니 대단히 관대했습니다.',
          explanation: 'generous(관대한)는 사람의 훌륭한 인성과 성격을 나타내는 형용사이므로 의미상 주어 앞에 for가 아닌 of를 씁니다.',
          breakdown: { subject: 'It (가주어) ... to donate all his fortune to charity (진주어)', verb: 'was', complement: 'extremely generous', modifier: 'of the wealthy man' },
          tips: 'kind, nice, generous, careless 뒤 의미상 주어는 of + 목적격!'
        },
        {
          id: 's-ch05-08',
          unitId: 'unit-23',
          sentence: 'The little boy was too short to reach the high book shelf.',
          korean: '그 어린 소년은 키가 너무 작아서 높은 책꽂이에 손이 닿을 수 없었습니다.',
          explanation: '\'too + 형용사 + to부정사\' 구문으로 [so short that he could not reach...]와 같은 부정의 뜻을 가집니다.',
          breakdown: { subject: 'The little boy', verb: 'was', complement: 'too short', modifier: 'to reach the high book shelf' },
          tips: 'too 형용사 to V = 너무 ~해서 ...할 수 없다!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch05-04',
          unitId: 'unit-23',
          type: 'multiple-choice',
          question: '빈칸에 알맞은 전치사는? "It is very polite _____ her to bow to the elders."',
          options: ['for', 'of', 'to', 'with'],
          answer: 'of',
          explanation: 'polite(공손한)는 사람의 인성과 태도를 나타내는 형용사이므로 의미상 주어 앞에 of를 씁니다.'
        }
      ]
    }
  ]
};
