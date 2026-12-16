import { Chapter } from '../types';

export const chapter08Data: Chapter = {
  id: 'chapter-08',
  chapterNumber: 8,
  title: '가정법',
  part: 'PART 2 동사의 의미 확장',
  description: '현재나 과거의 사실과 반대되는 상상, 실현 불가능한 소망을 시제를 한 단계 과거로 돌려 표현하는 가정법의 세계를 배웁니다.',
  quote: '가정법은 현실의 시계를 한 칸 뒤로 돌려 상상의 나래를 펼치는 마음의 마법입니다.',
  overviewTable: [
    { form: '가정법 과거', pattern: 'If + S + 과거동사(were), S + would/could + 동사원형', coreMeaning: '현재 사실의 반대 상상 (만약 ~라면 ...할 텐데)', keyVerbs: 'If I were, could fly' },
    { form: '가정법 과거완료', pattern: 'If + S + had p.p., S + would/could + have p.p.', coreMeaning: '과거 사실의 반대 후회 (만약 ~했더라면 ...했을 텐데)', keyVerbs: 'If I had known, would have helped' },
    { form: '혼합가정법', pattern: 'If + S + had p.p. (과거), S + would + 동사원형 (현재)', coreMeaning: '과거에 ~했더라면 지금 ...할 텐데', keyVerbs: 'had taken, would be fine now' },
    { form: 'I wish 가정법', pattern: 'I wish + 가정법 과거/과거완료', coreMeaning: '~라면 좋을 텐데 (이룰 수 없는 소망)', keyVerbs: 'I wish I were, I wish I had' },
    { form: 'as if 가정법', pattern: 'as if + 가정법 과거/과거완료', coreMeaning: '마치 ~인 것처럼', keyVerbs: 'acts as if he knew' }
  ],
  units: [
    {
      id: 'unit-30',
      unitNumber: 30,
      title: '가정법 과거',
      pattern: 'If + S + 과거동사, S + would/could + 동원',
      subtitle: '현재 사실을 반대로 뒤집는 상상 (시제를 과거로 한 칸 후퇴!)',
      coreConcept: '가정법 과거는 이름만 \'과거\'일 뿐 실제 의미는 [현재 사실의 반대]입니다. 현실과 거리감을 두기 위해 동사 시제를 과거형(be동사는 인칭 상관없이 were 원칙)으로 씁니다.',
      detailedPoints: [
        {
          title: '1. 가정법 과거 기본 공식',
          description: 'If + 주어 + 동사의 과거형 (be동사는 were), 주어 + 조동사과거(would/could/might) + 동사원형.\n해석: "만약 지금 ~라면, 지금 ...할 텐데."\n직설문 전환: As I am not rich, I cannot buy it. (현재 시제 부정)',
          examples: [
            'If I were a bird, I could fly to you across the sea.',
            'If I had enough free time today, I would read the novel.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'were', meaning: '~라면 (가정법 be동사)', note: '인칭 무관 were 원칙' },
        { verb: 'would', meaning: '~할 텐데', note: 'would + 동사원형' },
        { verb: 'could', meaning: '~할 수 있을 텐데', note: 'could + 동사원형' }
      ],
      sentences: [
        {
          id: 's-ch08-01',
          unitId: 'unit-30',
          sentence: 'If I were a bird with strong wings, I could fly anywhere freely.',
          korean: '만약 내가 튼튼한 날개를 가진 새라면, 어디든 자유롭게 날아갈 수 있을 텐데.',
          explanation: '현재 내가 새가 아니라는 현재 사실의 반대를 상상하므로 be동사 과거형 were와 could fly를 씁니다.',
          breakdown: { subject: 'I', verb: 'could fly', modifier: 'If I were a bird with strong wings, anywhere, freely' },
          tips: '가정법 과거에서 be동사는 무조건 were!'
        },
        {
          id: 's-ch08-02',
          unitId: 'unit-30',
          sentence: 'If I had his phone number right now, I would call him immediately.',
          korean: '만약 지금 내가 그의 전화번호를 알고 있다면, 그에게 당장 전화할 텐데.',
          explanation: '지금 번호가 없어서 전화를 못 한다는 현재 상황을 had와 would call로 표현했습니다.',
          breakdown: { subject: 'I', verb: 'would call', object: 'him', modifier: 'If I had his phone number right now, immediately' },
          tips: 'If절 과거동사 → 주절 would/could + 동사원형!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch08-01',
          unitId: 'unit-30',
          type: 'multiple-choice',
          question: '빈칸에 들어갈 가장 알맞은 형태는? "If she _____ here now, she would help us with the work."',
          options: ['is', 'was', 'were', 'had been'],
          answer: 'were',
          explanation: 'now(지금)라는 현재 사실의 반대를 가정하므로 가정법 과거 be동사 were가 정답입니다.'
        }
      ]
    },
    {
      id: 'unit-31',
      unitNumber: 31,
      title: '가정법 과거완료',
      pattern: 'If + S + had p.p., S + would have p.p.',
      subtitle: '이미 지나간 과거 사실에 대한 진한 아쉬움과 후회 표현하기',
      coreConcept: '가정법 과거완료는 [과거 사실의 반대]를 나타냅니다. 과거보다 더 이전의 과거인 had p.p. 형태를 빌려와 "그때 만약 ~했더라면, ...했을 텐데"라는 안타까운 후회를 표현합니다.',
      detailedPoints: [
        {
          title: '1. 가정법 과거완료 기본 공식',
          description: 'If + 주어 + had p.p., 주어 + would/could/might + have p.p.\n해석: "만약 과거에 ~했더라면, 과거에 ...했을 텐데."\n직설문: As I didn\'t study hard, I failed. (과거 시제)',
          examples: [
            'If I had studied harder for the exam, I would have passed.',
            'If you had left home five minutes earlier, you could have caught the bus.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'had studied', meaning: '공부했더라면', note: 'had + p.p.' },
        { verb: 'would have passed', meaning: '통과했을 텐데', note: 'would have + p.p.' },
        { verb: 'could have caught', meaning: '잡을 수 있었을 텐데', note: 'could have + p.p.' }
      ],
      sentences: [
        {
          id: 's-ch08-03',
          unitId: 'unit-31',
          sentence: 'If you had taken my advice, you would not have made that foolish mistake.',
          korean: '만약 당신이 내 조언을 받아들였더라면, 그런 어리석은 실수를 저지르지 않았을 텐데.',
          explanation: '과거에 조언을 듣지 않아 실수를 했다는 과거 사실의 반대를 If had taken, would not have made로 나타냅니다.',
          breakdown: { modifier: 'If you had taken my advice', subject: 'you', verb: 'would not have made', object: 'that foolish mistake' },
          tips: '과거 일에 대한 후회는 had p.p.와 would have p.p. 짝 맞추기!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch08-02',
          unitId: 'unit-31',
          type: 'multiple-choice',
          question: '빈칸에 알맞은 형태는? "If I had known the truth yesterday, I _____ you right away."',
          options: ['will tell', 'would tell', 'would have told', 'told'],
          answer: 'would have told',
          explanation: 'If절이 had known(가정법 과거완료)이므로 주절에는 [would have p.p.]인 would have told가 짝을 이룹니다.'
        }
      ]
    },
    {
      id: 'unit-32',
      unitNumber: 32,
      title: 'I wish & as if 가정법',
      pattern: 'I wish + 가정법 / as if + 가정법',
      subtitle: '"~라면 참 좋을 텐데" 이룰 수 없는 소망과 "마치 ~인 것처럼" 비유',
      coreConcept: 'I wish 뒤에 가정법 과거가 오면 "지금 ~라면 좋을 텐데", 가정법 과거완료가 오면 "과거에 ~했더라면 좋았을 텐데"를 뜻합니다. as if(= as though) 뒤에 가정법이 오면 사실은 그렇지 않은데 "마치 ~인 것처럼" 행동한다는 뉘앙스를 풍깁니다.',
      detailedPoints: [
        {
          title: '1. I wish + 가정법',
          description: 'I wish + 주어 + 과거동사: 현재 이룰 수 없는 안타까운 소망 ("지금 ~하면 좋을 텐데").\nI wish + 주어 + had p.p.: 과거에 대한 후회 ("그때 ~했더라면 좋았을 텐데").',
          examples: [
            'I wish I were on vacation on a tropical beach right now.',
            'I wish I had spent more quality time with my grandparents.'
          ]
        },
        {
          title: '2. as if + 가정법',
          description: 'He talks as if he were a doctor. (그는 마치 자기가 의사인 것처럼 말한다 - 실제로는 의사가 아님)',
          examples: [
            'She smiled as if she had already known the surprise secret.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'I wish', meaning: '~라면 좋을 텐데', note: 'I wish + 가정법' },
        { verb: 'as if', meaning: '마치 ~인 것처럼', note: 'as though' }
      ],
      sentences: [
        {
          id: 's-ch08-04',
          unitId: 'unit-32',
          sentence: 'I wish I had more free time to travel around scenic countryside villages.',
          korean: '경치 좋은 시골 마을들을 여행할 자유 시간이 내게 더 많다면 참 좋을 텐데.',
          explanation: '지금 자유 시간이 부족한 현재 현실에 대한 아쉬움을 나타내므로 I wish 뒤에 과거동사 had를 썼습니다.',
          breakdown: { subject: 'I', verb: 'wish', object: 'I had more free time to travel around scenic countryside villages' },
          tips: 'I wish + 과거동사 = 지금 ~라면 얼마나 좋을까!'
        },
        {
          id: 's-ch08-05',
          unitId: 'unit-32',
          sentence: 'He always talks with confidence as if he knew every single mystery in universe.',
          korean: '그는 마치 우주의 모든 신비를 다 알고 있다는 듯이 언제나 자신만만하게 말합니다.',
          explanation: '실제로는 다 모르는 현실과 반대로 마치 아는 것처럼 행동하므로 as if 뒤에 과거형 knew를 썼습니다.',
          breakdown: { subject: 'He', verb: 'talks', modifier: 'always, with confidence, as if he knew every single mystery in universe' },
          tips: 'as if + 과거동사 = 마치 지금 ~인 것처럼!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch08-03',
          unitId: 'unit-32',
          type: 'multiple-choice',
          question: '"그는 마치 그 영화를 전에 본 것처럼 말한다." 빈칸에 알맞은 형태는? "He talks as if he _____ the movie before."',
          options: ['sees', 'saw', 'had seen', 'has seen'],
          answer: 'had seen',
          explanation: '말하는 시점(현재)보다 더 이전에 영화를 이미 보았다는 과거 일을 가정하므로 가정법 과거완료 had seen이 정답입니다.'
        }
      ]
    }
  ]
};
