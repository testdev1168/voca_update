import { Chapter } from '../types';

export const chapter06Data: Chapter = {
  id: 'chapter-06',
  chapterNumber: 6,
  title: '동명사',
  part: 'PART 3 동사의 변신, 준동사',
  description: '동사에 -ing를 달아 당당한 명사로 활약하며 전치사 뒤까지 완벽히 지배하는 동명사의 세계를 정복합니다.',
  quote: '동명사는 동사의 역동적인 움직임을 명사라는 보석 상자에 온전히 담아낸 것입니다.',
  overviewTable: [
    { form: '동명사의 역할', pattern: '동사원형-ing (주어, 목적어, 보어, 전치사의 목적어)', coreMeaning: '~하는 것, ~하기', keyVerbs: 'learning, speaking, listening' },
    { form: '동명사만 목적어', pattern: 'enjoy, finish, mind, avoid, stop, give up + V-ing', coreMeaning: '과거/현재/중단/회피적 성향', keyVerbs: 'enjoy reading, finish writing' },
    { form: 'to부정사만 목적어', pattern: 'want, hope, wish, plan, decide + to V', coreMeaning: '미래지향/계획적 성향', keyVerbs: 'hope to win, decide to go' },
    { form: '둘 다 취하는 동사', pattern: 'like, love, start vs remember, forget', coreMeaning: '의미 변화 없는 동사 vs 시제 차이 나는 동사', keyVerbs: 'remember doing vs remember to do' },
    { form: '필수 관용 표현', pattern: 'look forward to -ing, be busy -ing, cannot help -ing', coreMeaning: '시험 단골 암기 공식', keyVerbs: 'look forward to meeting' }
  ],
  units: [
    {
      id: 'unit-24',
      unitNumber: 24,
      title: '동명사의 역할',
      pattern: '주어·목적어·보어·전치사의 목적어',
      subtitle: '명사로서의 4대 핵심 자리(주/목/보/전치사 뒤) 완벽 마스터',
      coreConcept: '동명사는 [동사원형 + -ing] 형태로 문장에서 명사 역할을 합니다. to부정사는 전치사 바로 뒤에 올 수 없지만, 동명사는 전치사의 목적어로 완벽하게 쓰입니다. 주어로 쓰일 때는 항상 3인칭 단수 취급(is, was)합니다.',
      detailedPoints: [
        {
          title: '1. 동명사의 4대 자리',
          description: '· 주어: Reading books broadens your mind. (단수 동사 broadens)\n· 목적어: She enjoys listening to classical music.\n· 보어: His favorite hobby is collecting rare stamps.\n· ★ 전치사의 목적어: Thank you for inviting me to your dinner. (전치사 뒤에는 to부정사 절대 불가, 동명사만 가능!).',
          examples: [
            'Walking every morning is good for mental health.',
            'He is very good at playing table tennis.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'reading', meaning: '독서하는 것', note: '주어 역할 (단수 취급)' },
        { verb: 'good at -ing', meaning: '~를 잘하다', note: '전치사 뒤 동명사' },
        { verb: 'thank for -ing', meaning: '~에 감사하다', note: '전치사의 목적어' }
      ],
      sentences: [
        {
          id: 's-ch06-01',
          unitId: 'unit-24',
          sentence: 'Learning English grammar systematically provides great confidence in writing.',
          korean: '영문법을 체계적으로 배우는 것은 글쓰기에 있어서 커다란 자신감을 제공합니다.',
          explanation: '동명사구 [Learning English grammar systematically]가 주어로 쓰여 단수 동사 provides와 일치했습니다.',
          breakdown: { subject: 'Learning English grammar systematically', verb: 'provides', object: 'great confidence', modifier: 'in writing' },
          tips: '동명사 주어는 무조건 단수 취급!'
        },
        {
          id: 's-ch06-02',
          unitId: 'unit-24',
          sentence: 'She is deeply interested in studying marine biology at college.',
          korean: '그녀는 대학에서 해양생물학을 공부하는 것에 깊은 관심을 가지고 있습니다.',
          explanation: '전치사 in 뒤에는 to부정사가 절대 올 수 없으므로 동명사 studying이 전치사의 목적어로 쓰였습니다.',
          breakdown: { subject: 'She', verb: 'is', complement: 'deeply interested', modifier: 'in studying marine biology at college' },
          tips: '전치사 뒤에는 오직 동명사(-ing)만 가능!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch06-01',
          unitId: 'unit-24',
          type: 'multiple-choice',
          question: '어법상 올바른 동사 형태는? "Taking regular daily walks _____ your heart healthy."',
          options: ['keep', 'keeps', 'keeping', 'to keep'],
          answer: 'keeps',
          explanation: '동명사구(Taking regular daily walks)가 주어이므로 3인칭 단수 현재동사 keeps가 정답입니다.'
        }
      ]
    },
    {
      id: 'unit-25',
      unitNumber: 25,
      title: '동명사 vs to부정사',
      pattern: '목적어로 둘 다/하나만 취하는 동사',
      subtitle: '동명사파(MEGAPASS) vs to부정사파 vs 뜻이 달라지는 remember/forget',
      coreConcept: '동사의 성격에 따라 목적어로 동명사(-ing)만 좋아하는 동사와 to부정사만 좋아하는 동사가 나뉩니다. 또한 remember, forget, stop 등은 뒤에 무엇이 오느냐에 따라 시간대와 의미가 180도 달라집니다.',
      detailedPoints: [
        {
          title: '1. 동명사만을 목적어로 취하는 동사 (과거/중단/회피)',
          description: 'enjoy, finish, mind, avoid, practice, give up, stop, admit, deny, consider.\n(암기 팁: MEGAFEPS - Mind, Enjoy, Give up, Avoid, Finish, Escape, Postpone, Stop).',
          examples: [
            'He finished washing his dad\'s car.',
            'Would you mind opening the front window?'
          ]
        },
        {
          title: '2. 둘 다 취하지만 뜻이 완전히 다른 동사 (핵심!)',
          description: '· remember / forget + -ing: 과거에 이미 했던 일을 기억하다 / 잊다.\n· remember / forget + to V: 미래에 앞으로 해야 할 일을 기억하다 / 잊다.\n· stop + -ing: ~하던 것을 멈추다 (동명사 목적어) vs stop + to V: ~하기 위하여 멈춰 서다 (부사적 목적).\n· try + -ing: 시험 삼아 한번 해보다 vs try + to V: ~하려고 온 힘을 다해 애쓰다.',
          examples: [
            'I remember locking the door. (과거에 문 잠근 것을 기억함)',
            'Remember to lock the door! (앞으로 나갈 때 문 잠글 것을 기억해!)',
            'He stopped smoking. (금연했다) vs He stopped to smoke. (담배 피우려고 멈춰 섰다)'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'enjoy -ing', meaning: '~하는 것을 즐기다', note: '동명사만' },
        { verb: 'finish -ing', meaning: '~하는 것을 끝내다', note: '동명사만' },
        { verb: 'remember to V', meaning: '~할 것을 기억하다 (미래)', note: 'to부정사' },
        { verb: 'remember -ing', meaning: '~했던 것을 기억하다 (과거)', note: '동명사' }
      ],
      sentences: [
        {
          id: 's-ch06-03',
          unitId: 'unit-25',
          sentence: 'Please remember to turn off the air conditioner before leaving the classroom.',
          korean: '교실을 떠나기 전에 에어컨을 꺼야 할 것을 꼭 기억해라.',
          explanation: '앞으로 에어컨을 \'꺼야 할 일(미래의 일)\'을 잊지 말고 하라는 뜻이므로 remember to turn off가 쓰였습니다.',
          breakdown: { verb: 'remember', object: 'to turn off the air conditioner', modifier: 'Please, before leaving the classroom' },
          tips: '앞으로 할 일 = remember to V, 과거에 했던 일 = remember -ing!'
        },
        {
          id: 's-ch06-04',
          unitId: 'unit-25',
          sentence: 'After working hard for two full hours, we stopped to take a short break.',
          korean: '2시간 내내 열심히 일한 후, 우리는 잠깐 휴식을 취하기 위하여 멈춰 섰습니다.',
          explanation: '휴식을 취하기 위하여 하던 동작을 멈추고 쉰 것이므로 목적을 나타내는 to부정사 to take가 맞습니다.',
          breakdown: { subject: 'we', verb: 'stopped', modifier: 'After working hard for two full hours, to take a short break' },
          tips: 'stop to V = ~하기 위해 멈추다, stop -ing = ~하던 행동을 그만두다!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch06-02',
          unitId: 'unit-25',
          type: 'multiple-choice',
          question: '"나는 그 유명한 배우를 3년 전에 만났던 것을 생생히 기억한다." 빈칸에 알맞은 형태는? "I vividly remember _____ the famous actor three years ago."',
          options: ['to meet', 'meeting', 'meet', 'met'],
          answer: 'meeting',
          explanation: '3년 전 과거에 만났던 사실을 기억하는 것이므로 동명사 meeting이 정답입니다.'
        }
      ]
    },
    {
      id: 'unit-26',
      unitNumber: 26,
      title: '동명사 필수 관용 표현',
      pattern: 'look forward to -ing, be busy -ing 등',
      subtitle: 'to가 전치사여서 뒤에 동명사가 오는 함정 표현 완벽 공략',
      coreConcept: '관용 표현 중 [전치사 to + 동명사(-ing)] 구조는 to부정사로 착각하기 쉬워 시험에서 오답률이 가장 높은 함정 구문입니다. look forward to -ing(~하기를 고대하다) 등 필수 표현을 반드시 외워두어야 합니다.',
      detailedPoints: [
        {
          title: '1. 전치사 to 뒤에 동명사가 오는 핵심 5총사 (초특급 중요!)',
          description: '· look forward to -ing: ~하기를 학수고대하다\n· be used to -ing: ~하는 데 익숙하다 (cf. used to 동원: ~하곤 했다)\n· object to -ing: ~에 반대하다\n· When it comes to -ing: ~에 관해서라면\n· contribute to -ing: ~에 기여하다.',
          examples: [
            'I am looking forward to seeing you soon. (to see가 아님!)',
            'She is used to waking up early in morning.'
          ]
        },
        {
          title: '2. 기타 빈출 동명사 관용 표현',
          description: '· cannot help -ing: ~하지 않을 수 없다\n· It is no use -ing: ~해도 소용없다\n· feel like -ing: ~하고 싶다\n· spend 시간/돈 -ing: ~하는 데 시간/돈을 쓰다\n· be busy -ing: ~하느라 바쁘다.',
          examples: [
            'I couldn\'t help laughing at his funny face.',
            'He spent three hours playing the guitar.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'look forward to -ing', meaning: '~를 몹시 고대하다', note: '전치사 to + 동명사' },
        { verb: 'cannot help -ing', meaning: '~하지 않을 수 없다', note: '동명사 관용구' },
        { verb: 'be busy -ing', meaning: '~하느라 바쁘다', note: '동명사 관용구' }
      ],
      sentences: [
        {
          id: 's-ch06-05',
          unitId: 'unit-26',
          sentence: 'I am really looking forward to visiting your beautiful hometown this summer.',
          korean: '나는 이번 여름에 당신의 아름다운 고향을 방문하기를 진심으로 손꼽아 기다리고 있습니다.',
          explanation: 'look forward to의 to는 전치사이므로 뒤에 동사원형이 아닌 동명사 visiting이 와야 합니다.',
          breakdown: { subject: 'I', verb: 'am looking forward to', object: 'visiting your beautiful hometown', modifier: 'really, this summer' },
          tips: 'look forward to 뒤에는 무조건 -ing!'
        },
        {
          id: 's-ch06-06',
          unitId: 'unit-26',
          sentence: 'The cheerful students were busy preparing for the annual school music festival.',
          korean: '명랑한 학생들은 연례 학교 음악 축제를 준비하느라 분주했습니다.',
          explanation: '\'be busy -ing\'는 \'~하느라 바쁘다\'는 뜻의 대표적인 동명사 관용 표현입니다.',
          breakdown: { subject: 'The cheerful students', verb: 'were busy', modifier: 'preparing for the annual school music festival' },
          tips: 'be busy -ing = ~하느라 바쁘다!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch06-03',
          unitId: 'unit-26',
          type: 'multiple-choice',
          question: '어법상 가장 올바른 문장은?',
          options: [
            'I look forward to hear from you.',
            'I look forward to hearing from you.',
            'I look forward hear from you.',
            'I look forward to heard from you.'
          ],
          answer: 'I look forward to hearing from you.',
          explanation: 'look forward to의 to는 전치사이므로 뒤에 동명사 hearing이 오는 2번이 올바릅니다.'
        }
      ]
    }
  ]
};
