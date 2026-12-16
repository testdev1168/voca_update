import { Chapter } from '../types';

export const chapter11Data: Chapter = {
  id: 'chapter-11',
  chapterNumber: 11,
  title: '관계사',
  part: 'PART 4 품사와 문장의 연결',
  description: '문장과 문장을 접속사처럼 연결하면서 대명사나 부사 역할을 동시에 수행하여 앞 명사를 풍성하게 꾸며주는 관계사를 정복합니다.',
  quote: '관계사는 명사 뒤에 붙는 가장 정교하고 강력한 형용사 설명문입니다.',
  overviewTable: [
    { form: '주격 관계대명사', pattern: '선행사 + who / which / that + V', coreMeaning: '~하는 (명사)', keyVerbs: 'who lives, which costs' },
    { form: '목적격 관계대명사', pattern: '선행사 + whom / which / that + S + V', coreMeaning: '~가 ...하는 (명사, 생략가능)', keyVerbs: 'that I met, which I bought' },
    { form: '소유격 관계대명사', pattern: '선행사 + whose + 명사', coreMeaning: '~의 (명사)가 ...인', keyVerbs: 'whose name, whose roof' },
    { form: '관계대명사 what', pattern: 'what + 불완전문장 (the thing which)', coreMeaning: '~하는 것 (명사절)', keyVerbs: 'what I need, what happened' },
    { form: '관계부사', pattern: '선행사 + when / where / why / how + 완전한 절', coreMeaning: '시간·장소·이유·방법 수식', keyVerbs: 'where I was born' }
  ],
  units: [
    {
      id: 'unit-39',
      unitNumber: 39,
      title: '관계대명사의 기본과 격',
      pattern: 'who, which, that (주격·목적격·소유격)',
      subtitle: '선행사의 종류(사람/사물)와 뒷문장에서의 역할(격)로 공식 마스터',
      coreConcept: '관계대명사는 [접속사 + 대명사]의 1인 2역입니다. 선행사가 사람이면 who, 사물/동물이면 which, 둘 다 가능하면 that을 씁니다. 뒷문장에서 빠진 자리가 주어면 주격, 목적어면 목적격, 소유격이면 whose를 씁니다.',
      detailedPoints: [
        {
          title: '1. 선행사와 격(Case) 판별 공식',
          description: '선행사가 사람: 주격 who, 목적격 whom/who, 소유격 whose.\n선행사가 사물·동물: 주격 which, 목적격 which, 소유격 whose / of which.\n만능 that: 사람과 사물 모두의 주격/목적격으로 대체 가능합니다(단, 콤마 뒤 계속적 용법이나 전치사 바로 뒤에는 that 사용 불가).',
          examples: [
            'I know a smart boy who can speak French.',
            'This is the laptop which I bought yesterday.',
            'She has a cute dog whose ears are very long.'
          ]
        },
        {
          title: '2. 주격 관계대명사 뒤의 수일치',
          description: '주격 관계대명사(who/which/that) 뒤에 오는 동사의 수는 반드시 바로 앞에 있는 \'선행사\'에 일치시켜야 합니다.',
          examples: [
            'He loves books which inspire people. (books 복수 → inspire 복수동사)',
            'She has a sister who plays the piano well. (sister 단수 → plays 단수동사)'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'who', meaning: '~하는 (사람 주격)', note: '선행사 사람 + who + 동사' },
        { verb: 'which', meaning: '~하는 (사물/동물)', note: '선행사 사물 + which' },
        { verb: 'that', meaning: '~하는 (만능)', note: '사람/사물 겸용' },
        { verb: 'whose', meaning: '~의 (소유격)', note: 'whose + 무관사 명사' }
      ],
      sentences: [
        {
          id: 's-ch11-01',
          unitId: 'unit-39',
          sentence: 'I met an inspiring scientist who designed the solar-powered car.',
          korean: '나는 태양광 구동 자동차를 설계한 감동적인 과학자를 만났습니다.',
          explanation: '선행사가 사람(an inspiring scientist)이고 뒷문장에서 주어 역할을 하므로 주격 관계대명사 who가 쓰였습니다.',
          breakdown: { subject: 'I', verb: 'met', object: 'an inspiring scientist', modifier: 'who designed the solar-powered car' },
          tips: '선행사 사람 + 뒤에 동사가 바로 오면 주격 who!'
        },
        {
          id: 's-ch11-02',
          unitId: 'unit-39',
          sentence: 'The historical novel which my teacher recommended was truly fascinating.',
          korean: '선생님께서 추천해 주신 그 역사 소설은 정말 매혹적이었습니다.',
          explanation: '선행사가 사물(The historical novel)이고 recommended의 목적어가 빠진 목적격 자리이므로 which가 쓰였습니다.',
          breakdown: { subject: 'The historical novel (which my teacher recommended)', verb: 'was', complement: 'truly fascinating' },
          tips: '선행사 사물 + [주어+동사]가 뒤따르면 목적격 which/that!'
        },
        {
          id: 's-ch11-03',
          unitId: 'unit-39',
          sentence: 'We climbed the high mountain whose summit was covered with white snow.',
          korean: '우리는 산봉우리가 하얀 눈으로 뒤덮인 그 높은 산을 등반했습니다.',
          explanation: '\'그 산의 정상(the summit of the mountain)\'이라는 소유 관계를 연결하므로 소유격 관계대명사 whose가 쓰였습니다.',
          breakdown: { subject: 'We', verb: 'climbed', object: 'the high mountain', modifier: 'whose summit was covered with white snow' },
          tips: '선행사의 ~의 소유 관계는 사람이든 사물이든 whose!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch11-01',
          unitId: 'unit-39',
          type: 'multiple-choice',
          question: '빈칸에 알맞은 관계대명사는? "Look at the cheerful boy _____ is waving his hand."',
          options: ['who', 'which', 'whom', 'whose'],
          answer: 'who',
          explanation: '선행사가 사람(the cheerful boy)이고 뒤에 바로 동사 is waving이 오므로 주격 관계대명사 who가 맞습니다.'
        },
        {
          id: 'q-ch11-02',
          unitId: 'unit-39',
          type: 'multiple-choice',
          question: '빈칸에 들어갈 올바른 동사 형태는? "She adopted two cats which _____ abandoned."',
          options: ['was', 'were', 'is', 'being'],
          answer: 'were',
          explanation: '주격 관계대명사 which의 선행사가 복수명사 two cats이므로 복수 과거동사 were가 정답입니다.'
        }
      ]
    },
    {
      id: 'unit-40',
      unitNumber: 40,
      title: '관계대명사 what과 생략',
      pattern: '선행사를 포함하는 what / 목적격 생략',
      subtitle: '선행사를 삼켜버린 what(~하는 것)과 목적격 관계대명사 생략의 규칙',
      coreConcept: '관계대명사 what은 선행사(the thing)를 자체에 품고 있어 앞에 선행사가 없으며, 해석은 "~하는 것"입니다. 목적격 관계대명사(whom, which, that)와 [주격 관계대명사 + be동사]는 문장에서 자유롭게 생략될 수 있습니다.',
      detailedPoints: [
        {
          title: '1. 관계대명사 what의 특징',
          description: 'what = the thing(s) which/that. 앞에 꾸며줄 선행사 명사가 절대 나오지 않으며, what이 이끄는 절 자체가 문장의 주어, 목적어, 보어 역할을 합니다.',
          examples: [
            'What you need most right now is enough rest. (주어절)',
            'Listen carefully to what the speaker says. (전치사의 목적어절)'
          ]
        },
        {
          title: '2. 관계대명사의 생략',
          description: '① 목적격 관계대명사는 단독 생략 가능: The movie (that) I watched yesterday was scary.\n② [주격 관계대명사 + be동사]는 묶어서 통째로 생략 가능 (뒤에 분사나 형용사구만 남음): Look at the baby (who is) sleeping in the crib.',
          examples: [
            'This is the very smartphone (which) I wanted to buy.',
            'The antique clock (which was) made in 1900 still works.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'what', meaning: '~하는 것 (the thing which)', note: '선행사 없음 + 불완전문장' },
        { verb: 'need', meaning: '필요로 하다', note: 'what you need' },
        { verb: 'say', meaning: '말하다', note: 'what he said' }
      ],
      sentences: [
        {
          id: 's-ch11-04',
          unitId: 'unit-40',
          sentence: 'What matters most in learning English is consistent daily practice.',
          korean: '영어를 배우는 데 있어서 가장 중요한 것은 꾸준한 매일의 실천입니다.',
          explanation: 'what이 이끄는 절 전체(What matters most in learning English)가 문장의 주어 역할을 하고 있으며, 단수 취급하여 is가 동사로 쓰였습니다.',
          breakdown: { subject: 'What matters most in learning English', verb: 'is', complement: 'consistent daily practice' },
          tips: 'what절이 주어로 쓰이면 보통 단수 취급(is)!'
        },
        {
          id: 's-ch11-05',
          unitId: 'unit-40',
          sentence: 'The delicious cake my mom baked for my birthday tasted like heaven.',
          korean: '어머니께서 내 생일을 위해 구워주신 그 맛있는 케이크는 천국 같은 맛이었습니다.',
          explanation: 'The delicious cake 뒤에 목적격 관계대명사 (which/that)이 자연스럽게 생략된 형태입니다.',
          breakdown: { subject: 'The delicious cake (that) my mom baked for my birthday', verb: 'tasted', modifier: 'like heaven' },
          tips: '[명사 + 주어 + 동사] 구조가 보이면 목적격 관계대명사 생략 의심!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch11-03',
          unitId: 'unit-40',
          type: 'multiple-choice',
          question: '빈칸에 that과 what 중 알맞은 것은? "This delicious soup is _____ I ordered ten minutes ago."',
          options: ['what', 'that', 'which', 'where'],
          answer: 'what',
          explanation: 'is 뒤에 보어절이 필요한데 앞에 수식받을 선행사 명사가 없으므로 선행사를 포함한 what이 맞습니다.'
        }
      ]
    },
    {
      id: 'unit-41',
      unitNumber: 41,
      title: '관계부사',
      pattern: 'when, where, why, how',
      subtitle: '시간, 장소, 이유, 방법 선행사 뒤에 완전한 문장을 거느리는 관계부사',
      coreConcept: '관계부사는 [전치사 + 관계대명사]의 역할을 압축한 것입니다. 관계대명사 뒤에는 주어나 목적어가 빠진 불완전한 절이 오지만, 관계부사 뒤에는 빠진 것 없는 완벽한 문장이 옵니다.',
      detailedPoints: [
        {
          title: '1. 4대 관계부사와 선행사',
          description: '시간(the time/day) + when\n장소(the place/town) + where\n이유(the reason) + why\n방법(the way) + how (★ the way와 how는 절대로 나란히 쓰지 못하며, 둘 중 하나만 반드시 생략해야 합니다!)',
          examples: [
            'I remember the peaceful day when we first met.',
            'This is the sunny garden where flowers bloom.',
            'Tell me the reason why you were late.',
            'This is how he solved the math problem. (O) / This is the way how... (X)'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'where', meaning: '~하는 (장소)', note: 'in/at which' },
        { verb: 'when', meaning: '~하는 (시간)', note: 'on/at which' },
        { verb: 'why', meaning: '~하는 (이유)', note: 'for which' },
        { verb: 'how', meaning: '~하는 (방법)', note: 'in which / the way와 함께 쓰지 않음' }
      ],
      sentences: [
        {
          id: 's-ch11-06',
          unitId: 'unit-41',
          sentence: 'This is the quiet library where I study English grammar every weekend.',
          korean: '이곳은 내가 주말마다 영문법을 공부하는 조용한 도서관입니다.',
          explanation: '선행사(the quiet library)가 장소이고 뒤따르는 절(I study English grammar every weekend)이 완전하므로 관계부사 where가 쓰였습니다.',
          breakdown: { subject: 'This', verb: 'is', complement: 'the quiet library', modifier: 'where I study English grammar every weekend' },
          tips: '뒤에 주어, 목적어가 다 있는 완전한 문장이 오면 관계부사!'
        },
        {
          id: 's-ch11-07',
          unitId: 'unit-41',
          sentence: 'Nobody really understands the reason why she made such a bold decision.',
          korean: '그녀가 왜 그런 대담한 결정을 내렸는지 그 이유를 진정으로 이해하는 사람은 아무도 없습니다.',
          explanation: '선행사 the reason 뒤에 완전한 절을 이어주는 이유의 관계부사 why가 쓰였습니다.',
          breakdown: { subject: 'Nobody', verb: 'really understands', object: 'the reason (why she made such a bold decision)' },
          tips: 'the reason why = 그 ~하는 이유!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch11-04',
          unitId: 'unit-41',
          type: 'multiple-choice',
          question: '어법상 잘못된 문장은?',
          options: [
            'This is the way I solved the puzzle.',
            'This is how I solved the puzzle.',
            'This is the way how I solved the puzzle.',
            'This is the method by which I solved the puzzle.'
          ],
          answer: 'This is the way how I solved the puzzle.',
          explanation: 'the way와 how는 절대로 나란히 함께 쓸 수 없습니다. 둘 중 하나만 써야 하므로 3번이 틀린 문장입니다.'
        }
      ]
    }
  ]
};
