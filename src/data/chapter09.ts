import { Chapter } from '../types';

export const chapter09Data: Chapter = {
  id: 'chapter-09',
  chapterNumber: 9,
  title: '전치사',
  part: 'PART 4 품사와 문장의 연결',
  description: '명사 앞에 놓여 시간, 장소, 방향, 수단 등의 관계를 명확하게 밝혀주는 언어의 나침반 전치사를 정복합니다.',
  quote: '전치사는 단순한 낱말이 아니라 상황과 위치를 입체적으로 그려주는 그림 언어입니다.',
  overviewTable: [
    { form: '시간', pattern: 'at (시각), on (날짜·요일), in (월·연도·계절)', coreMeaning: '점(at) → 면(on) → 공간(in)', keyVerbs: 'start, meet, leave' },
    { form: '기간', pattern: 'for (숫자 기간), during (특정 행사/사건)', coreMeaning: '~동안', keyVerbs: 'stay, wait, study' },
    { form: '기한', pattern: 'by (완료 기한), until (계속 지속)', coreMeaning: '~까지', keyVerbs: 'submit, finish vs wait, stay' },
    { form: '장소', pattern: 'at (지점), on (표면 접촉), in (내부 공간)', coreMeaning: '위치 지정', keyVerbs: 'live, arrive, stand' },
    { form: '방향', pattern: 'to (~로), into (~안으로), toward (~를 향해)', coreMeaning: '움직임', keyVerbs: 'go, walk, run' }
  ],
  units: [
    {
      id: 'unit-33',
      unitNumber: 33,
      title: '시간의 전치사',
      pattern: 'at, on, in, for, during, by, until',
      subtitle: '시간의 점(at)부터 긴 계절(in), 지속과 마감까지 완벽 구분하기',
      coreConcept: '시간 전치사는 크기에 따라 좁은 시각(at) → 특정한 날(on) → 넓은 연월계절(in) 순서로 넓어집니다. 완료 기한은 by(~까지 끝내다), 지속은 until(~까지 계속하다)입니다.',
      detailedPoints: [
        {
          title: '1. at vs on vs in (시간의 크기)',
          description: 'at은 시계의 바늘이 가리키는 정확한 찰나의 시각(at 7 o\'clock, at noon), on은 달력의 하루짜리 날짜나 요일(on Monday, on my birthday), in은 긴 월·연도·계절이나 아침/오후(in May, in 2026, in summer, in the morning)에 씁니다.',
          examples: [
            'The train arrives at 3:15 PM.',
            'We have a science quiz on Friday.',
            'Flowers bloom beautifully in spring.'
          ]
        },
        {
          title: '2. for vs during (~동안)',
          description: 'for 뒤에는 숫자로 된 구체적 기간(for three hours, for two weeks)이 오고, during 뒤에는 특정 사건이나 기간의 이름(during summer vacation, during the concert)이 옵니다.',
          examples: [
            'I studied English grammar for two hours.',
            'He fell fast asleep during the movie.'
          ]
        },
        {
          title: '3. by vs until (~까지 마감 vs 계속)',
          description: 'by는 동작이 그 시점 이전에 한 번 완료되어야 함을 뜻하고(submit by Friday), until은 그 시점까지 해당 상태나 동작이 중단 없이 계속 이어짐을 뜻합니다(stay until tomorrow).',
          examples: [
            'Please submit your report by 5 PM.',
            'I will wait here until you return.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'at', meaning: '~에 (특정 시각)', note: 'at midnight, at dawn' },
        { verb: 'on', meaning: '~에 (날짜/요일)', note: 'on Christmas Day, on Sunday' },
        { verb: 'in', meaning: '~에 (월/연도/계절)', note: 'in October, in 2026' },
        { verb: 'for', meaning: '~동안 (숫자 기간)', note: 'for 5 days' },
        { verb: 'during', meaning: '~동안 (특정 기간 명사)', note: 'during the class' },
        { verb: 'by', meaning: '~까지 (완료)', note: 'finish by tomorrow' },
        { verb: 'until', meaning: '~까지 (계속)', note: 'sleep until noon' }
      ],
      sentences: [
        {
          id: 's-ch09-01',
          unitId: 'unit-33',
          sentence: 'The library opens at nine o\'clock in the morning.',
          korean: '그 도서관은 아침 9시 정각에 문을 엽니다.',
          explanation: '특정 시각에는 at, 아침/오후 시간대에는 in을 사용합니다.',
          breakdown: { subject: 'The library', verb: 'opens', modifier: 'at nine o\'clock in the morning' },
          tips: '정각 시각은 at, 하루 중 넓은 시간대(in the morning, in the evening)는 in!'
        },
        {
          id: 's-ch09-02',
          unitId: 'unit-33',
          sentence: 'We always exchange warm gifts on Christmas Eve.',
          korean: '우리는 크리스마스이브에 항상 따뜻한 선물을 주고받습니다.',
          explanation: '특정한 하루짜리 날이나 기념일 앞에는 전치사 on을 씁니다.',
          breakdown: { subject: 'We', verb: 'exchange', object: 'warm gifts', modifier: 'always, on Christmas Eve' },
          tips: '특정한 기념일이나 특정 날의 아침(on Monday morning)에도 on!'
        },
        {
          id: 's-ch09-03',
          unitId: 'unit-33',
          sentence: 'I will live and study in Canada for one whole year.',
          korean: '나는 캐나다에서 1년 내내 살면서 공부할 것입니다.',
          explanation: '\'1년\'이라는 구체적 숫자 기간 앞에는 전치사 for를 씁니다.',
          breakdown: { subject: 'I', verb: 'will live and study', modifier: 'in Canada, for one whole year' },
          tips: '숫자 기간 = for, 이름이 붙은 특정 기간 = during!'
        },
        {
          id: 's-ch09-04',
          unitId: 'unit-33',
          sentence: 'You must finish this grammar assignment by Friday.',
          korean: '당신은 이번 주 금요일까지 이 문법 과제를 반드시 끝내야 합니다.',
          explanation: '금요일 이전 어느 한 시점에 과제 제출을 \'완료\'해야 하므로 by가 적절합니다.',
          breakdown: { subject: 'You', verb: 'must finish', object: 'this grammar assignment', modifier: 'by Friday' },
          tips: '동작의 마감 기한은 by, 그때까지 쭉 이어지는 것은 until!'
        },
        {
          id: 's-ch09-05',
          unitId: 'unit-33',
          sentence: 'The cozy cafe remains open until midnight every day.',
          korean: '그 아늑한 카페는 매일 밤 자정까지 계속 영업합니다.',
          explanation: '영업 상태가 자정까지 쉼 없이 \'계속\'되므로 until을 사용합니다.',
          breakdown: { subject: 'The cozy cafe', verb: 'remains open', modifier: 'until midnight every day' },
          tips: '상태의 지속은 until!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch09-01',
          unitId: 'unit-33',
          type: 'multiple-choice',
          question: '빈칸에 들어갈 알맞은 전치사는? "My family was born _____ 2010."',
          options: ['at', 'on', 'in', 'to'],
          answer: 'in',
          explanation: '연도, 월, 계절처럼 비교적 긴 시간 범위 앞에는 in을 씁니다.'
        },
        {
          id: 'q-ch09-02',
          unitId: 'unit-33',
          type: 'multiple-choice',
          question: '빈칸에 알맞은 것은? "I listened carefully _____ the teacher\'s lecture."',
          options: ['for', 'during', 'until', 'by'],
          answer: 'during',
          explanation: '\'선생님의 강의\'라는 특정한 행사·시간 명사이므로 during이 정답입니다.'
        },
        {
          id: 'q-ch09-03',
          unitId: 'unit-33',
          type: 'fill-in',
          question: '다음 빈칸에 알맞은 전치사를 쓰시오. "Please return the borrowed book _____ tomorrow morning." (내일 아침까지 반납 완료)',
          koreanPrompt: '내일 아침까지 빌린 책을 반납해 주세요.',
          answer: 'by',
          explanation: '어떤 시점까지 동작을 완료하는 마감 기한에는 by를 씁니다.'
        }
      ]
    },
    {
      id: 'unit-34',
      unitNumber: 34,
      title: '장소와 위치의 전치사',
      pattern: 'at, on, in, under, over, between',
      subtitle: '점(at), 표면(on), 공간(in)부터 위아래 사이 위치까지 완벽 정복',
      coreConcept: '장소 전치사도 시간과 비슷합니다. at은 지도상의 한 지점(at the bus stop), on은 표면에 맞닿아 붙어 있는 상태(on the desk), in은 3차원 내부 공간(in the room)을 나타냅니다.',
      detailedPoints: [
        {
          title: '1. at vs on vs in (장소의 개념)',
          description: 'at은 좁은 특정 지점이나 번지수(at the station), on은 바닥이나 벽 등 면에 찰떡처럼 붙어 있는 접촉(on the wall, on the 2nd floor), in은 건물 내부, 도시, 국가 등 둘러싸인 공간(in Seoul, in Korea, in the box)에 씁니다.',
          examples: [
            'Let\'s meet at the subway entrance.',
            'There is a lovely painting on the wall.',
            'He lives in a quiet village.'
          ]
        },
        {
          title: '2. over vs under, above vs below (수직 위치)',
          description: 'over는 바로 위를 덮거나 건너는 느낌, under는 바로 아래에 가려진 느낌입니다. above와 below는 기준선보다 더 위나 아래의 높낮이를 비교할 때 자주 씁니다.',
          examples: [
            'The bird flew over the roof.',
            'The cat is sleeping under the warm blanket.'
          ]
        },
        {
          title: '3. between vs among (사이)',
          description: 'between은 명확히 둘(2개/2명) 사이에 있을 때 쓰고, among은 셋 이상의 여럿 사이에 섞여 있을 때 씁니다.',
          examples: [
            'The shop is between the bank and the bakery.',
            'He felt completely happy among his close friends.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'at', meaning: '~에 (특정 지점)', note: 'at the door, at the airport' },
        { verb: 'on', meaning: '~ 위에 (접촉)', note: 'on the table, on the floor' },
        { verb: 'in', meaning: '~ 안에 (내부/도시/나라)', note: 'in the garden, in London' },
        { verb: 'under', meaning: '~ 아래에', note: 'under the bridge' },
        { verb: 'over', meaning: '~ 바로 위에, 건너서', note: 'over the mountain' },
        { verb: 'between', meaning: '~ 사이에 (둘 사이)', note: 'between A and B' },
        { verb: 'among', meaning: '~ 사이에 (셋 이상)', note: 'among the crowd' }
      ],
      sentences: [
        {
          id: 's-ch09-06',
          unitId: 'unit-34',
          sentence: 'I will wait for you at the front gate of the school.',
          korean: '나는 학교 정문 앞 지점에서 너를 기다릴게.',
          explanation: '정문이라는 명확한 만남의 특정 지점이므로 at을 씁니다.',
          breakdown: { subject: 'I', verb: 'will wait', modifier: 'for you, at the front gate of the school' },
          tips: '약속 장소나 버스 정류장 등 한 지점은 at!'
        },
        {
          id: 's-ch09-07',
          unitId: 'unit-34',
          sentence: 'A cute gray squirrel sat on the wooden fence.',
          korean: '귀여운 회색 다람쥐 한 마리가 나무 울타리 표면 위에 앉아 있었다.',
          explanation: '울타리 표면에 몸이 닿아 접촉해 있으므로 on을 사용합니다.',
          breakdown: { subject: 'A cute gray squirrel', verb: 'sat', modifier: 'on the wooden fence' },
          tips: '벽, 천장, 바닥 등 표면 접촉은 모두 on!'
        },
        {
          id: 's-ch09-08',
          unitId: 'unit-34',
          sentence: 'The convenient bookstore sits right between the bakery and the bank.',
          korean: '그 편리한 서점은 빵집과 은행 딱 둘 사이에 자리 잡고 있습니다.',
          explanation: '둘 사이(A and B)의 공간이므로 between이 가장 정확합니다.',
          breakdown: { subject: 'The convenient bookstore', verb: 'sits', modifier: 'right between the bakery and the bank' },
          tips: '둘 사이 = between A and B, 셋 이상 여럿 사이 = among!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch09-04',
          unitId: 'unit-34',
          type: 'multiple-choice',
          question: '빈칸에 들어갈 알맞은 전치사는? "Hang your winter coat _____ the hook on the wall."',
          options: ['at', 'on', 'in', 'under'],
          answer: 'on',
          explanation: '벽의 고리 표면에 걸어 접촉시키는 것이므로 on이 알맞습니다.'
        },
        {
          id: 'q-ch09-05',
          unitId: 'unit-34',
          type: 'multiple-choice',
          question: '"그는 많은 군중들 사이에 서 있었다." 빈칸에 들어갈 말은? "He stood _____ the large crowd."',
          options: ['between', 'among', 'at', 'into'],
          answer: 'among',
          explanation: '셋 이상의 다수(군중) 사이에 둘러싸여 있는 것이므로 among이 맞습니다.'
        }
      ]
    },
    {
      id: 'unit-35',
      unitNumber: 35,
      title: '방향과 기타 핵심 전치사',
      pattern: 'to, toward, into, out of, with, without',
      subtitle: '목적지(to)와 방향(toward), 도구(with)와 제외(without)까지 섭렵',
      coreConcept: '방향 전치사는 도착 지점(to)과 단순한 향함(toward), 안으로 들어감(into)을 구분합니다. 또한 수단·함께함을 나타내는 with(~와 함께, ~를 가지고)와 반대말 without(~없이)은 독해의 필수 무기입니다.',
      detailedPoints: [
        {
          title: '1. to vs toward vs into (이동 방향)',
          description: 'to는 목적지에 확실히 가 닿는 것(go to school), toward는 목적지에 도달하는지 여부와 무관하게 그쪽 방향으로 향해 걷는 것(walk toward the river), into는 경계를 뚫고 안으로 쏙 들어가는 동작(jump into the pool)입니다.',
          examples: [
            'She walked directly to the subway entrance.',
            'The dark ship sailed toward the northern horizon.',
            'He stepped bravely into the cold cave.'
          ]
        },
        {
          title: '2. with vs without (함께·도구 vs 부재)',
          description: 'with는 사람과 동행(~와 함께), 도구·수단(~를 사용하여), 상태(~를 지닌 채)를 나타내며, without은 그것이 결핍되거나 배제된 상태(~없이)를 뜻합니다.',
          examples: [
            'Cut the sweet apple with a sharp knife.',
            'We cannot live without clean air and fresh water.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'to', meaning: '~로 (도착점)', note: 'go to bed' },
        { verb: 'toward', meaning: '~를 향하여', note: 'run toward me' },
        { verb: 'into', meaning: '~ 안으로', note: 'go into the room' },
        { verb: 'out of', meaning: '~ 밖으로', note: 'come out of the building' },
        { verb: 'with', meaning: '~와 함께, ~를 가지고', note: 'with a pencil' },
        { verb: 'without', meaning: '~ 없이', note: 'without doubt' }
      ],
      sentences: [
        {
          id: 's-ch09-09',
          unitId: 'unit-35',
          sentence: 'The curious children ran happily into the playground.',
          korean: '호기심 많은 아이들이 놀이터 안으로 신나게 뛰어 들어갔습니다.',
          explanation: '바깥에서 놀이터 안쪽 공간으로 들어가는 역동적인 이동이므로 into가 어울립니다.',
          breakdown: { subject: 'The curious children', verb: 'ran', modifier: 'happily, into the playground' },
          tips: '안으로 쏙 들어가는 입체적 이동은 into!'
        },
        {
          id: 's-ch09-10',
          unitId: 'unit-35',
          sentence: 'Success never comes easily without continuous effort.',
          korean: '성공은 끊임없는 노력 없이는 결코 쉽게 찾아오지 않습니다.',
          explanation: '\'~없이\'라는 배제와 조건의 결핍을 나타낼 때는 without을 씁니다.',
          breakdown: { subject: 'Success', verb: 'comes', modifier: 'never, easily, without continuous effort' },
          tips: 'without + 명사/동명사 = ~하지 않고는, ~없이는!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch09-06',
          unitId: 'unit-35',
          type: 'fill-in',
          question: '다음 빈칸에 알맞은 전치사를 쓰시오. "Never leave your warm room _____ an umbrella on rainy days." (~없이)',
          koreanPrompt: '비 오는 날 우산 없이 따뜻한 방을 나서지 마라.',
          answer: 'without',
          explanation: '\'우산 없이\'라는 뜻이므로 without이 적절합니다.'
        }
      ]
    }
  ]
};
