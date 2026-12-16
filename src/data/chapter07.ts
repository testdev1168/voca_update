import { Chapter } from '../types';

export const chapter07Data: Chapter = {
  id: 'chapter-07',
  chapterNumber: 7,
  title: '분사',
  part: 'PART 3 동사의 변신, 준동사',
  description: '동사가 형용사로 변신하여 명사를 생생하게 꾸미는 현재분사와 과거분사, 그리고 문장을 날렵하게 압축하는 분사구문을 정복합니다.',
  quote: '분사는 동사에 생생한 표정을 불어넣어 명사를 살아 숨 쉬게 만드는 마술입니다.',
  overviewTable: [
    { form: '현재분사', pattern: '동사원형-ing', coreMeaning: '능동·진행 (~하고 있는, ~하는)', keyVerbs: 'falling leaves, barking dog' },
    { form: '과거분사', pattern: '과거분사 (p.p.)', coreMeaning: '수동·완료 (~된, ~당한, 이미 끝난)', keyVerbs: 'fallen leaves, broken window' },
    { form: '감정 분사', pattern: '사물 원인 (-ing) vs 사람 감정 느낌 (p.p.)', coreMeaning: '흥미진진한 vs 신이 난', keyVerbs: 'interesting vs interested' },
    { form: '분사구문 기본', pattern: 'V-ing ~, S + V', coreMeaning: '접속사+주어 생략 후 압축 (~할 때, ~해서)', keyVerbs: 'Hearing the bell, Walking in park' },
    { form: 'with 분사구문', pattern: 'with + 목적어 + 분사(-ing/p.p.)', coreMeaning: '~한 채로 (동시동작 부대상황)', keyVerbs: 'with arms crossed, with eyes closed' }
  ],
  units: [
    {
      id: 'unit-27',
      unitNumber: 27,
      title: '현재분사 vs 과거분사',
      pattern: 'V-ing (능동·진행) vs p.p. (수동·완료)',
      subtitle: '명사와의 능동/수동 관계를 파악하여 -ing와 p.p.를 한 방에 가르는 원리',
      coreConcept: '분사는 동사 출신의 형용사입니다. 수식받는 명사가 스스로 그 행동을 \'능동적·진행형\'으로 하고 있으면 현재분사(-ing), 다른 힘에 의해 행동을 \'수동적·완료\'로 당한 상태이면 과거분사(p.p.)를 씁니다.',
      detailedPoints: [
        {
          title: '1. 능동(-ing) vs 수동(p.p.) 판별법',
          description: '· a sleeping baby: 아기가 잠을 직접 자고 있는 것이므로 능동 진행 sleeping.\n· a broken window: 창문이 깨짐을 당한 것이므로 수동 완료 broken.\n· 명사 앞에서 수식: a rolling stone (구르는 돌), a used car (중고차).\n· 명사 뒤에서 길게 수식: The boy playing the guitar is my brother. / The letter written by Sarah arrived.',
          examples: [
            'Look at the shining stars in the night sky.',
            'He carefully fixed the broken wooden chair.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'shining', meaning: '빛나는 (능동)', note: 'the shining sun' },
        { verb: 'broken', meaning: '부서진 (수동)', note: 'the broken cup' },
        { verb: 'playing', meaning: '~를 연주하고 있는', note: 'the girl playing piano' }
      ],
      sentences: [
        {
          id: 's-ch07-01',
          unitId: 'unit-27',
          sentence: 'The little girl playing the violin on the stage is my cousin.',
          korean: '무대 위에서 바이올린을 연주하고 있는 저 어린 소녀는 내 사촌입니다.',
          explanation: '소녀(The little girl)가 능동적으로 연주하는 입장이므로 현재분사구 playing the violin이 뒤에서 수식합니다.',
          breakdown: { subject: 'The little girl (playing the violin on the stage)', verb: 'is', complement: 'my cousin' },
          tips: '수식받는 명사가 능동적으로 하면 -ing!'
        },
        {
          id: 's-ch07-02',
          unitId: 'unit-27',
          sentence: 'The treasure map discovered inside the dusty cave was three centuries old.',
          korean: '먼지 쌓인 동굴 안에서 발견된 그 보물지도는 3세기나 오래된 것이었습니다.',
          explanation: '보물지도는 스스로 발견하는 것이 아니라 탐험가에 의해 \'발견되어진\' 수동의 입장이므로 과거분사 discovered가 수식합니다.',
          breakdown: { subject: 'The treasure map (discovered inside the dusty cave)', verb: 'was', complement: 'three centuries old' },
          tips: '명사가 동작을 당하는 입장이면 p.p.!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch07-01',
          unitId: 'unit-27',
          type: 'multiple-choice',
          question: '빈칸에 들어갈 알맞은 분사 형태는? "The leaves _____ by the cold autumn wind covered the path."',
          options: ['blowing', 'blown', 'blow', 'blows'],
          answer: 'blown',
          explanation: '나뭇잎이 차가운 가을바람에 의해 \'날려진(수동)\' 것이므로 과거분사 blown이 맞습니다.'
        }
      ]
    },
    {
      id: 'unit-28',
      unitNumber: 28,
      title: '감정을 나타내는 분사',
      pattern: '사람(p.p.) vs 사물·원인(V-ing)',
      subtitle: '감정을 느끼게 만드는 원인(-ing)과 그 감정을 느끼는 주체(p.p.) 구분',
      coreConcept: '원래 영어의 감정 동사(interest, excite, surprise, bore, tire, disappoint)는 모두 "~를 흥분시키다, 놀라게 만들다"라는 타동사입니다. 따라서 감정을 주는 사물/상황에는 현재분사(-ing), 그 감정을 느끼게 된 사람 주어에는 과거분사(p.p.)를 씁니다.',
      detailedPoints: [
        {
          title: '1. 감정 분사 공식 (절대 잊지 마세요!)',
          description: '· 사물 주어/원인 명사 → -ing: The game was exciting. / an interesting movie.\n· 사람 주어/느끼는 주체 → p.p.: I was excited. / He became interested.\n· 감정 유발 짝꿍: interesting vs interested, exciting vs excited, surprising vs surprised, tiring vs tired, boring vs bored.',
          examples: [
            'The documentary was very boring, so I fell asleep.',
            'The bored audience began to leave the cinema early.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'interesting', meaning: '재미있는 (감정 유발)', note: '사물/상황' },
        { verb: 'interested', meaning: '흥미를 느끼는 (감정 느낌)', note: '사람 주어' },
        { verb: 'surprising', meaning: '놀라운 (감정 유발)', note: 'news, result' },
        { verb: 'surprised', meaning: '놀란 (감정 느낌)', note: 'I was surprised' }
      ],
      sentences: [
        {
          id: 's-ch07-03',
          unitId: 'unit-28',
          sentence: 'The thrilling soccer match was so exciting that all the fans stood up.',
          korean: '그 박진감 넘치는 축구 경기가 너무나 흥미진진해서 모든 팬들이 자리에서 일어섰습니다.',
          explanation: '축구 경기(The soccer match)는 사람들에게 흥분을 주는 대상이므로 -ing 형태인 exciting을 씁니다.',
          breakdown: { subject: 'The thrilling soccer match', verb: 'was', complement: 'so exciting', modifier: 'that all the fans stood up' },
          tips: '감정을 일으키는 경기, 영화, 책은 -ing!'
        },
        {
          id: 's-ch07-04',
          unitId: 'unit-28',
          sentence: 'All the excited children were delighted to see the colorful fireworks in the sky.',
          korean: '신이 난 모든 아이들은 하늘에 펼쳐진 다채로운 불꽃놀이를 보고 무척 기뻐했습니다.',
          explanation: '아이들이 흥분이라는 감정을 몸소 느끼고 있는 상태이므로 과거분사 excited가 쓰였습니다.',
          breakdown: { subject: 'All the excited children', verb: 'were', complement: 'delighted', modifier: 'to see the colorful fireworks in the sky' },
          tips: '사람이 감정을 느낄 때는 p.p. (excited, interested)!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch07-02',
          unitId: 'unit-28',
          type: 'multiple-choice',
          question: '빈칸에 들어갈 알맞은 형태는? "I was deeply _____ in his incredible travel stories."',
          options: ['interesting', 'interested', 'interest', 'interests'],
          answer: 'interested',
          explanation: '주어인 내가(I) 흥미를 느끼게 된 감정 상태이므로 be interested in의 과거분사가 맞습니다.'
        }
      ]
    },
    {
      id: 'unit-29',
      unitNumber: 29,
      title: '분사구문의 기본과 변형',
      pattern: '접속사+주어 생략 후 V-ing',
      subtitle: '길고 무거운 부사절을 깔끔한 단 하나의 분사구로 압축하는 비법',
      coreConcept: '접속사와 주어가 딸린 긴 부사절(When I walked in the park)에서 접속사와 동일한 주어를 과감히 생략하고 동사를 -ing로 바꾼 날렵한 문장을 분사구문이라고 합니다. 동시동작을 나타내는 [with + 목적어 + 분사] 구문도 시험에 자주 등장합니다.',
      detailedPoints: [
        {
          title: '1. 분사구문 만드는 3단계 공식',
          description: '① 부사절의 접속사(When, As, Because 등)를 지운다.\n② 부사절의 주어와 주절의 주어가 같으면 부사절 주어를 지운다.\n③ 부사절의 동사를 [동사원형-ing]로 바꾼다 (Being은 생략 가능).',
          examples: [
            'As I felt tired, I went to bed early. → Feeling tired, I went to bed early.',
            'When he heard the bell, he opened the door. → Hearing the bell, he opened the door.'
          ]
        },
        {
          title: '2. with + 목적어 + 분사 (동시동작/부대상황)',
          description: '"목적어가 ~한 채로"의 뜻입니다. 목적어와 분사의 관계가 능동이면 -ing, 수동이면 p.p.를 씁니다.\n· with his arms crossed: 팔짱을 낀 채로 (팔이 꼬아진 수동)\n· with her eyes shining: 눈을 반짝인 채로 (눈이 빛나는 능동).',
          examples: [
            'Don\'t speak with your mouth full of food.',
            'He listened to music with his eyes closed.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'feeling', meaning: '느꼈기 때문에 (분사구문)', note: 'Because I felt' },
        { verb: 'hearing', meaning: '들었을 때 (분사구문)', note: 'When he heard' },
        { verb: 'with eyes closed', meaning: '눈을 감은 채로', note: 'with 부대상황' }
      ],
      sentences: [
        {
          id: 's-ch07-05',
          unitId: 'unit-29',
          sentence: 'Walking along the quiet sandy beach, I saw a bright shooting star.',
          korean: '조용한 모래사장 해변을 따라 걷는 동안, 나는 밝은 유성 하나를 보았습니다.',
          explanation: '부사절 While I was walking along the quiet sandy beach에서 접속사와 주어가 생략되고 Walking으로 압축된 분사구문입니다.',
          breakdown: { modifier: 'Walking along the quiet sandy beach', subject: 'I', verb: 'saw', object: 'a bright shooting star' },
          tips: '문두의 V-ing 뒤에 콤마가 있으면 \'분사구문\'!'
        },
        {
          id: 's-ch07-06',
          unitId: 'unit-29',
          sentence: 'He sat under the giant oak tree with his legs crossed comfortably.',
          korean: '그는 다리를 편안하게 꼰 채로 거대한 참나무 아래에 앉아 있었습니다.',
          explanation: '\'with + 목적어(his legs) + 과거분사(crossed)\' 구문으로 다리가 포개진 수동의 관계를 나타냅니다.',
          breakdown: { subject: 'He', verb: 'sat', modifier: 'under the giant oak tree, with his legs crossed comfortably' },
          tips: 'with + 목적어 + p.p. = ~를 한 채로 (수동 상태)!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch07-03',
          unitId: 'unit-29',
          type: 'multiple-choice',
          question: '"As she arrived at the station, she called her mother."를 분사구문으로 바르게 전환한 것은?',
          options: [
            'Arrived at the station, she called her mother.',
            'Arriving at the station, she called her mother.',
            'She arriving at the station, she called her mother.',
            'To arrive at the station, she called her mother.'
          ],
          answer: 'Arriving at the station, she called her mother.',
          explanation: '접속사 As와 주어 she를 생략하고 arrived의 원형 arrive에 -ing를 붙여 Arriving으로 시작해야 올바른 분사구문입니다.'
        }
      ]
    }
  ]
};
