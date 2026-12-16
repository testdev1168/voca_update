import { Chapter } from '../types';

export const chapter04Data: Chapter = {
  id: 'chapter-04',
  chapterNumber: 4,
  title: '수동태',
  part: 'PART 2 동사의 의미 확장',
  description: '주어가 동작을 직접 하는 능동태와 달리, 동작을 당하거나 받게 되는 입장을 표현하는 수동태의 정수를 배웁니다.',
  quote: '수동태는 주인공의 시선을 바꾸어 행동의 결과를 강조하는 문장의 반전 기법입니다.',
  overviewTable: [
    { form: '기본형', pattern: 'be + 과거분사(p.p.) + by 행위자', coreMeaning: '~에 의해 되어지다, 받다', keyVerbs: 'be made, be broken, be written' },
    { form: '진행/완료 수동태', pattern: 'be being p.p. / have been p.p.', coreMeaning: '~되는 중이다 / ~되어져 왔다', keyVerbs: 'is being repaired, have been cleaned' },
    { form: '4형식 수동태', pattern: '간접/직접 목적어가 주어가 되는 수동태', coreMeaning: '~에게 주어지다, 들려지다', keyVerbs: 'be given, be told, be taught' },
    { form: '5형식 수동태', pattern: 'S + be p.p. + 목적격 보어', coreMeaning: '~라고 불리다, ~하도록 만들어지다', keyVerbs: 'be named, be called, be made to V' },
    { form: 'by 이외의 전치사', pattern: 'be surprised at, be interested in, be covered with', coreMeaning: '감정·상태의 관용적 표현', keyVerbs: 'surprised at, pleased with, known for' }
  ],
  units: [
    {
      id: 'unit-16',
      unitNumber: 16,
      title: '수동태의 기본 개념',
      pattern: 'be + p.p. (+ by 행위자)',
      subtitle: '목적어를 문장의 주인공(주어)으로 내세우는 문장의 시선 전환',
      coreConcept: '능동태 [주어 + 동사 + 목적어]에서 당하는 대상인 [목적어]를 주어 자리로 옮기고, 동사는 [be + p.p.], 원래 주어는 문장 맨 뒤 [by + 목적격]으로 보내는 것이 수동태입니다. 행위자가 일반인이거나 굳이 밝힐 필요가 없을 때는 by 행위자를 생략합니다.',
      detailedPoints: [
        {
          title: '1. 능동태를 수동태로 바꾸는 3단계 공식',
          description: '① 능동태의 목적어를 수동태의 주어로 당겨옵니다.\n② 동사를 [be동사 + 과거분사(p.p.)]로 바꿉니다. 이때 be동사의 시제(현재/과거)와 수(단수/복수)는 새로운 주어에 맞춥니다.\n③ 능동태 주어는 [by + 목적격]으로 문장 끝에 붙입니다.',
          examples: [
            'Edison invented the phonograph. → The phonograph was invented by Edison.',
            'Many tourists visit the island. → The island is visited by many tourists.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'invented', meaning: '발명되다', note: 'was invented by' },
        { verb: 'written', meaning: '쓰여지다', note: 'was written by' },
        { verb: 'built', meaning: '지어지다', note: 'was built in' }
      ],
      sentences: [
        {
          id: 's-ch04-01',
          unitId: 'unit-16',
          sentence: 'This antique brick bridge was built by local artisans in 1920.',
          korean: '이 오래된 벽돌 다리는 1920년에 지역 장인들에 의해 건축되었습니다.',
          explanation: '다리가 건축을 하는 것이 아니라 건축을 당한 입장이므로 [was + 과거분사 built]로 수동태를 구성합니다.',
          breakdown: { subject: 'This antique brick bridge', verb: 'was built', modifier: 'by local artisans, in 1920' },
          tips: '사물 주어는 대개 행동을 당하므로 be + p.p. 형태!'
        },
        {
          id: 's-ch04-02',
          unitId: 'unit-16',
          sentence: 'Korean culture and pop music are loved by millions around the globe.',
          korean: '한국의 문화와 대중음악은 전 세계 수백만 명에게 사랑받고 있습니다.',
          explanation: '주어(Korean culture and pop music)가 복수 개념이고 현재 시제이므로 [are + loved]가 되었습니다.',
          breakdown: { subject: 'Korean culture and pop music', verb: 'are loved', modifier: 'by millions around the globe' },
          tips: '새로운 주어에 be동사의 인칭과 수를 일치시키는 것이 핵심!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch04-01',
          unitId: 'unit-16',
          type: 'multiple-choice',
          question: '빈칸에 알맞은 수동태 동사 형태는? "The famous novel _____ by a young writer ten years ago."',
          options: ['writes', 'is written', 'was written', 'wrote'],
          answer: 'was written',
          explanation: '10년 전(ten years ago) 과거의 일이며 소설이 쓰인 것이므로 과거 수동태 was written이 정답입니다.'
        }
      ]
    },
    {
      id: 'unit-17',
      unitNumber: 17,
      title: '시제별 수동태 & 조동사 수동태',
      pattern: '진행형/완료형/조동사 + be p.p.',
      subtitle: '진행 중인 일(~되는 중이다), 완료된 일(~되어져 왔다), 조동사 결합 공식',
      coreConcept: '수동태는 다양한 시제와 결합합니다. 진행 수동태는 [be being p.p.], 현재완료 수동태는 [have/has been p.p.], 조동사가 붙을 때는 [조동사 + be p.p.]의 어순을 지킵니다.',
      detailedPoints: [
        {
          title: '1. 시제와 조동사의 결합 구조',
          description: '① 진행 수동태: be동사 + being + p.p. ("지금 한창 ~되는 중이다")\n② 완료 수동태: have / has been + p.p. ("~되어져 왔다 / 막 ~되었다")\n③ 조동사 수동태: can / will / must / should + be p.p. ("~될 수 있다 / ~되어야 한다")',
          examples: [
            'The broken elevator is being repaired right now.',
            'All the concert tickets have already been sold out.',
            'The important rules must be obeyed by everyone.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'is being repaired', meaning: '수리되는 중이다', note: '진행 수동태' },
        { verb: 'has been finished', meaning: '완료되었다', note: '완료 수동태' },
        { verb: 'can be solved', meaning: '해결될 수 있다', note: '조동사 수동태' }
      ],
      sentences: [
        {
          id: 's-ch04-03',
          unitId: 'unit-17',
          sentence: 'A brand new science laboratory is being constructed at our middle school.',
          korean: '우리 중학교에 최신식 새 과학 실험실이 지금 지어지고 있는 중입니다.',
          explanation: '현재 건축이 한창 진행 중인 수동태 동작이므로 [is + being + p.p.(constructed)]를 씁니다.',
          breakdown: { subject: 'A brand new science laboratory', verb: 'is being constructed', modifier: 'at our middle school' },
          tips: '~되는 중이다 = be being p.p.!'
        },
        {
          id: 's-ch04-04',
          unitId: 'unit-17',
          sentence: 'The severe plastic waste dilemma can be resolved through collective efforts.',
          korean: '심각한 플라스틱 쓰레기 딜레마는 집단적인 공동의 노력을 통해 해결될 수 있습니다.',
          explanation: '조동사 can 뒤에 수동태 원형 [be + resolved]가 결합했습니다.',
          breakdown: { subject: 'The severe plastic waste dilemma', verb: 'can be resolved', modifier: 'through collective efforts' },
          tips: '조동사 뒤 수동태는 [조동사 + be p.p.]!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch04-02',
          unitId: 'unit-17',
          type: 'multiple-choice',
          question: '"그 낡은 자전거는 지금 수리공에 의해 고쳐지고 있다." 빈칸에 알맞은 형태는? "The old bike _____ right now."',
          options: ['is repairing', 'is being repaired', 'has been repaired', 'was repaired'],
          answer: 'is being repaired',
          explanation: '지금 한창 고쳐지는 중이므로 진행 수동태 is being repaired가 맞습니다.'
        }
      ]
    },
    {
      id: 'unit-18',
      unitNumber: 18,
      title: '4·5형식의 수동태',
      pattern: '간접/직접 목적어 수동태 & 보어 유지',
      subtitle: '목적어가 2개인 4형식과 목적격 보어가 딸려오는 5형식의 정밀 변환',
      coreConcept: '4형식(S+V+IO+DO)은 목적어가 2개이므로 원칙적으로 2가지 수동태가 가능합니다. 사물 목적어가 주어가 될 때는 간접목적어 앞에 전치사 to/for/of를 살려줍니다. 5형식 수동태에서는 목적격 보어가 be p.p. 뒤에 그대로 남습니다.',
      detailedPoints: [
        {
          title: '1. 4형식 수동태의 전치사',
          description: '직접목적어(사물)가 주어로 나갈 때: The award was given to him by the teacher. (give, teach, send는 to / make, buy, cook은 for / ask는 of).',
          examples: [
            'He was given a surprising opportunity.',
            'A delicious dinner was cooked for us.'
          ]
        },
        {
          title: '2. 5형식 수동태와 지각·사역동사의 to부정사 부활',
          description: 'We elected him captain. → He was elected captain.\n★ 중요: 능동태에서 목적격 보어로 동사원형을 쓰던 사역동사 make와 지각동사 see, hear는 수동태가 되면 숨어있던 to가 부활하여 [be made to 동사원형], [be seen to 동사원형]이 됩니다!',
          examples: [
            'Mom made me clean the room. → I was made to clean the room by mom.',
            'He was seen to enter the building.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'was given', meaning: '받았다, 주어졌다', note: '4형식 수동태' },
        { verb: 'was called', meaning: '~라고 불렸다', note: '5형식 수동태' },
        { verb: 'was made to', meaning: '~하도록 시킴을 당했다', note: '사역동사 수동태 to 부활' }
      ],
      sentences: [
        {
          id: 's-ch04-05',
          unitId: 'unit-18',
          sentence: 'Every diligent student was given an honorary certificate of achievement.',
          korean: '모든 근면한 학생들에게 명예로운 성취 수료증이 수여되었습니다.',
          explanation: '간접목적어(학생들)가 주어로 나가서 [was given + 직접목적어] 형태를 취한 4형식 수동태입니다.',
          breakdown: { subject: 'Every diligent student', verb: 'was given', object: 'an honorary certificate of achievement' },
          tips: 'be given + 사물 = 사물을 받다!'
        },
        {
          id: 's-ch04-06',
          unitId: 'unit-18',
          sentence: 'The lazy workers were made to clean the entire warehouse before sunset.',
          korean: '게으른 인부들은 해가 지기 전에 창고 전체를 청소하도록 지시를 받았습니다.',
          explanation: '사역동사 make의 수동태에서는 목적격 보어의 원형동사 clean 앞에 to가 되살아나 [were made to clean]이 됩니다.',
          breakdown: { subject: 'The lazy workers', verb: 'were made', complement: 'to clean the entire warehouse', modifier: 'before sunset' },
          tips: '사역동사 make 수동태는 반드시 [be made to V]!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch04-03',
          unitId: 'unit-18',
          type: 'multiple-choice',
          question: '사역동사 수동태 문장에서 빈칸에 알맞은 형태는? "The boy was made _____ his messy room by his mother."',
          options: ['clean', 'to clean', 'cleaned', 'cleaning'],
          answer: 'to clean',
          explanation: '사역동사 make가 수동태 be made가 되면 목적격 보어 자리에 to부정사(to clean)가 살아납니다.'
        }
      ]
    },
    {
      id: 'unit-19',
      unitNumber: 19,
      title: '주의해야 할 수동태와 관용표현',
      pattern: 'by 이외의 전치사를 쓰는 수동태',
      subtitle: '시험에 100% 출제되는 by 대신 at, in, with, of, for를 쓰는 필수 관용표현',
      coreConcept: '수동태는 보통 행위자 앞에 by를 쓰지만, 감정의 원인이나 상태를 나타내는 많은 숙어적 표현에서는 by 대신 다른 전치사(at, in, with, of, for 등)를 습관적으로 씁니다. 이는 중·고등 내신 시험의 대표 출제 포인트입니다.',
      detailedPoints: [
        {
          title: '1. by 이외의 필수 전치사 수동태 목록',
          description: '· at: be surprised at (~에 놀라다), be shocked at (~에 충격받다)\n· in: be interested in (~에 관심이 있다)\n· with: be satisfied with (~에 만족하다), be pleased with (~에 기뻐하다), be covered with (~로 뒤덮이다), be filled with (~로 가득 차다)\n· of: be tired of (~에 질리다), be made of (~로 만들어지다 - 물리적 변화)\n· for: be known for (~로 유명하다, 명성이 알려지다)',
          examples: [
            'I am deeply interested in learning world history.',
            'The mountaintop was completely covered with white snow.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'be interested in', meaning: '~에 관심이 있다', note: '전치사 in' },
        { verb: 'be surprised at', meaning: '~에 놀라다', note: '전치사 at' },
        { verb: 'be covered with', meaning: '~로 덮여 있다', note: '전치사 with' },
        { verb: 'be known for', meaning: '~로 유명하다', note: '전치사 for' }
      ],
      sentences: [
        {
          id: 's-ch04-07',
          unitId: 'unit-19',
          sentence: 'We were greatly surprised at his remarkable progress in English speaking.',
          korean: '우리는 그의 영어 말하기에 있어서의 눈부신 발전에 대단히 놀랐습니다.',
          explanation: '감정을 나타내는 수동태 표현으로 by 대신 전치사 at(be surprised at)을 씁니다.',
          breakdown: { subject: 'We', verb: 'were surprised', modifier: 'greatly, at his remarkable progress in English speaking' },
          tips: '놀람을 나타낼 때는 be surprised at!'
        },
        {
          id: 's-ch04-08',
          unitId: 'unit-19',
          sentence: 'Jeju Island is widely known for its scenic beaches and unique black stones.',
          korean: '제주도는 경치 좋은 해변과 독특한 검은 돌들로 널리 유명합니다.',
          explanation: '~라는 이유나 특색으로 유명함을 나타낼 때는 be known for를 씁니다.',
          breakdown: { subject: 'Jeju Island', verb: 'is known', modifier: 'widely, for its scenic beaches and unique black stones' },
          tips: '~로 유명하다 = be known for!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch04-04',
          unitId: 'unit-19',
          type: 'multiple-choice',
          question: '빈칸에 알맞은 전치사는? "The whole room was filled _____ cheerful laughter."',
          options: ['by', 'with', 'at', 'in'],
          answer: 'with',
          explanation: '\'~로 가득 차다\'는 be filled with 관용 표현이므로 with가 정답입니다.'
        }
      ]
    }
  ]
};
