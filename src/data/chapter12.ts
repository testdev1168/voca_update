import { Chapter } from '../types';

export const chapter12Data: Chapter = {
  id: 'chapter-12',
  chapterNumber: 12,
  title: '명사, 대명사, 관사',
  part: 'PART 5 문장을 채우는 필수 요소',
  description: '문장의 뼈대를 이루는 명사의 셀 수 있음과 없음, 반복을 피하는 대명사, 섬세한 뉘앙스를 부여하는 관사의 법칙을 정복합니다.',
  quote: '명사와 관사는 언어의 질감을 결정하는 가장 구체적인 옷입니다.',
  overviewTable: [
    { form: '가산 vs 불가산 명사', pattern: '셀 수 있는 명사 (a/an, -s) vs 셀 수 없는 명사 (단수취급)', coreMeaning: '개수 셀 수 있는지 여부', keyVerbs: 'count, measure' },
    { form: '재귀대명사', pattern: '-self, -selves (재귀용법 생략불가 / 강조용법 생략가능)', coreMeaning: '주어 자신에게 되돌아오는 동작', keyVerbs: 'hurt, introduce, pride' },
    { form: '부정대명사', pattern: 'one/another/the other, some/any', coreMeaning: '정해지지 않은 대상 지칭', keyVerbs: 'choose, select' },
    { form: '수량 형용사', pattern: 'many/few (셀 수 있음) vs much/little (셀 수 없음)', coreMeaning: '다수와 소수 표현', keyVerbs: 'have, lack' }
  ],
  units: [
    {
      id: 'unit-42',
      unitNumber: 42,
      title: '명사의 종류와 복수형',
      pattern: '셀 수 있는 명사 vs 셀 수 없는 명사',
      subtitle: '셀 수 있는 가산명사와 물질·추상·고유명사의 규칙적인 복수형과 불규칙 변화',
      coreConcept: '영어 명사는 하나, 둘 셀 수 있는 명사(보통명사, 집합명사)와 쪼개거나 형체가 없어 셀 수 없는 명사(물질명사 water/bread, 추상명사 information/love, 고유명사 Seoul)로 나뉩니다. 셀 수 없는 명사에는 a/an이나 복수형 -s를 붙이지 못하며 항상 단수 취급합니다.',
      detailedPoints: [
        {
          title: '1. 셀 수 있는 명사의 복수형 규칙과 불규칙',
          description: '보통 -s를 붙이지만, -s, -x, -ch, -sh 뒤에는 -es, [자음+y]는 -ies로 바뀝니다.\n불규칙 변화: man→men, woman→women, foot→feet, tooth→teeth, child→children, mouse→mice, 단복수 동일형: sheep, deer, fish.',
          examples: [
            'All the children smiled happily in the photo.',
            'Brush your teeth twice every single day.'
          ]
        },
        {
          title: '2. 대표적인 셀 수 없는 명사 (시험 빈출)',
          description: 'water, milk, bread, cheese, money, advice, information, news, homework, furniture, luggage 등은 절대 a/an이나 -s를 붙이지 않습니다. 수량을 셀 때는 단위 표현(a piece of advice, two cups of coffee, three slices of bread)을 사용합니다.',
          examples: [
            'The internet provides a great deal of useful information.',
            'Could you give me two glasses of cold water?'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'information', meaning: '정보 (셀 수 없음)', note: 'informations (X)' },
        { verb: 'advice', meaning: '조언 (셀 수 없음)', note: 'an advice (X)' },
        { verb: 'homework', meaning: '숙제 (셀 수 없음)', note: 'homeworks (X)' },
        { verb: 'furniture', meaning: '가구 (셀 수 없음)', note: 'furnitures (X)' }
      ],
      sentences: [
        {
          id: 's-ch12-01',
          unitId: 'unit-42',
          sentence: 'The experienced counselor gave me valuable advice about future careers.',
          korean: '경험 많은 상담사께서는 미래 진로에 대해 내게 가치 있는 조언을 해 주셨습니다.',
          explanation: 'advice는 셀 수 없는 명사이므로 an advice나 advices가 아닌 단수형 무관사 또는 some/valuable advice로 씁니다.',
          breakdown: { subject: 'The experienced counselor', verb: 'gave', indirectObject: 'me', directObject: 'valuable advice', modifier: 'about future careers' },
          tips: 'advice, information, furniture는 무조건 셀 수 없는 단수 취급!'
        },
        {
          id: 's-ch12-02',
          unitId: 'unit-42',
          sentence: 'Several white sheep were grazing peacefully on the green hillside.',
          korean: '하얀 양 몇 마리가 초록빛 산비탈에서 평화롭게 풀을 뜯고 있었습니다.',
          explanation: 'sheep은 단수와 복수 형태가 완전히 같은 명사입니다. Several(몇몇의)이 있으므로 복수 취급하여 were가 동사로 쓰였습니다.',
          breakdown: { subject: 'Several white sheep', verb: 'were grazing', modifier: 'peacefully, on the green hillside' },
          tips: 'sheep, deer, fish는 복수여도 -s 안 붙음!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch12-01',
          unitId: 'unit-42',
          type: 'multiple-choice',
          question: '어법상 올바른 문장은?',
          options: [
            'I have too many homeworks tonight.',
            'He bought three furnitures yesterday.',
            'The news from the radio was shocking.',
            'She gave me an useful advice.'
          ],
          answer: 'The news from the radio was shocking.',
          explanation: 'news는 -s로 끝나지만 셀 수 없는 단수 명사여서 was가 올바릅니다. homeworks, furnitures, an advice는 모두 틀린 표현입니다.'
        }
      ]
    },
    {
      id: 'unit-43',
      unitNumber: 43,
      title: '대명사와 재귀대명사',
      pattern: '인칭대명사, 재귀대명사 (-self), 부정대명사',
      subtitle: '동작이 주어 자신에게 되돌아오는 재귀대명사와 짝꿍 부정대명사',
      coreConcept: '주어와 목적어가 동일인물일 때는 목적어 자리에 반드시 재귀대명사(-self, -selves)를 써야 합니다. 정해지지 않은 사물·사람을 가리킬 때는 one, another, the other의 조합 공식을 기억해야 합니다.',
      detailedPoints: [
        {
          title: '1. 재귀대명사의 두 가지 용법',
          description: '① 재귀용법 (생략 불가능): 주어=목적어일 때 필수 (He loves himself).\n② 강조용법 (생략 가능): 주어나 목적어를 직접 강조하기 위해 덧붙임 (I baked this cake myself).',
          examples: [
            'Be careful not to cut yourself with the scissors.',
            'The principal herself handed out the diplomas.'
          ]
        },
        {
          title: '2. 부정대명사 짝꿍 공식 (핵심!)',
          description: '① 둘 중 하나와 나머지 하나: one, the other.\n② 셋 중 하나, 또 다른 하나, 나머지 하나: one, another, the other.\n③ 여럿 중 일부와 나머지 전체: some, the others.',
          examples: [
            'I have two dogs; one is black and the other is pure white.',
            'Some students like sports, while others prefer art.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'oneself', meaning: '자기 자신', note: 'help oneself' },
        { verb: 'one', meaning: '하나 (임의의 것)', note: 'a/an + 명사 대신' },
        { verb: 'the other', meaning: '나머지 하나', note: '2개 중 남은 1개' },
        { verb: 'another', meaning: '또 다른 하나', note: 'an + other' }
      ],
      sentences: [
        {
          id: 's-ch12-03',
          unitId: 'unit-43',
          sentence: 'I accidentally cut myself while chopping fresh onions in the kitchen.',
          korean: '나는 부엌에서 신선한 양파를 썰다가 실수로 내 손을 베었습니다.',
          explanation: '칼로 벤 주체(I)와 베인 대상(나 자신)이 일치하므로 목적어 자리에 me가 아닌 재귀대명사 myself를 씁니다.',
          breakdown: { subject: 'I', verb: 'cut', object: 'myself', modifier: 'accidentally, while chopping fresh onions in the kitchen' },
          tips: '주어와 목적어가 같으면 무조건 -self/selves!'
        },
        {
          id: 's-ch12-04',
          unitId: 'unit-43',
          sentence: 'She holds two lovely flowers; one is a tulip and the other is a daisy.',
          korean: '그녀는 두 송이의 사랑스러운 꽃을 들고 있는데, 하나는 튤립이고 나머지 하나는 데이지입니다.',
          explanation: '딱 2개의 대상 중 하나는 one, 남은 마지막 하나는 정관사 the가 붙은 the other로 칭합니다.',
          breakdown: { subject: 'one', verb: 'is', complement: 'a tulip; and the other is a daisy' },
          tips: '2개 중 1개 = one, 나머지 1개 = the other!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch12-02',
          unitId: 'unit-43',
          type: 'multiple-choice',
          question: '빈칸에 들어갈 알맞은 말은? "There are two sweaters here. You can take one, and I will keep _____."',
          options: ['another', 'other', 'the other', 'the others'],
          answer: 'the other',
          explanation: '전체 2개 중에서 1개(one)를 뺀 나머지 딱 하나이므로 the other가 정답입니다.'
        }
      ]
    },
    {
      id: 'unit-44',
      unitNumber: 44,
      title: '관사와 수량 형용사',
      pattern: 'a/an vs the / many, much, few, little',
      subtitle: '처음 나오는 것(a/an)과 이미 아는 것(the), 긍정(a few/little)과 부정(few/little)',
      coreConcept: '부정관사 a/an은 "어떤 불특정한 하나"를 뜻하고, 정관사 the는 "너도 알고 나도 아는 정해진 것"을 가리킵니다. 수량 형용사는 명사가 셀 수 있는지 여부와 "조금 있는 긍정(a가 있음)"인지 "거의 없는 부정(a가 없음)"인지를 판별해야 합니다.',
      detailedPoints: [
        {
          title: '1. 정관사 the를 반드시 쓰는 경우',
          description: '앞에 이미 언급된 명사를 다시 가리킬 때, 세상에 유일한 것(the sun, the moon, the sky), 악기 연주(play the violin), 서수나 최상급 앞(the first, the tallest).',
          examples: [
            'I saw a movie yesterday. The movie was very moving.',
            'The earth moves gently around the sun.'
          ]
        },
        {
          title: '2. few vs little (수량 형용사 4총사)',
          description: '셀 수 있는 명사 앞: a few (조금 있는, 긍정) vs few (거의 없는, 부정).\n셀 수 없는 명사 앞: a little (조금 있는, 긍정) vs little (거의 없는, 부정).',
          examples: [
            'I have a few close friends here. (긍정: 몇몇 친구가 있다)',
            'He has few true friends in this city. (부정: 친구가 거의 없다)',
            'There is a little water left in the cup. (긍정: 물이 조금 남아있다)',
            'We had little time to review notes. (부정: 복습할 시간이 거의 없었다)'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'a few', meaning: '몇몇의 (셀 수 있음, 긍정)', note: 'a few apples' },
        { verb: 'few', meaning: '거의 없는 (셀 수 있음, 부정)', note: 'few people' },
        { verb: 'a little', meaning: '약간의 (셀 수 없음, 긍정)', note: 'a little water' },
        { verb: 'little', meaning: '거의 없는 (셀 수 없음, 부정)', note: 'little money' }
      ],
      sentences: [
        {
          id: 's-ch12-05',
          unitId: 'unit-44',
          sentence: 'Fortunately, I still have a little time left to complete the science essay.',
          korean: '다행스럽게도, 내게는 과학 에세이를 완성할 시간이 아직 조금 남아있습니다.',
          explanation: 'time은 셀 수 없는 명사이고 문맥이 긍정적(다행스럽게도)이므로 a little을 사용합니다.',
          breakdown: { subject: 'I', verb: 'still have', object: 'a little time left', modifier: 'Fortunately, to complete the science essay' },
          tips: '셀 수 없는 명사 + 조금 있는 긍정 = a little!'
        },
        {
          id: 's-ch12-06',
          unitId: 'unit-44',
          sentence: 'Very few students in our class could solve that extreme challenge.',
          korean: '우리 반에서 그 극도의 난제를 풀 수 있었던 학생은 거의 없었습니다.',
          explanation: 'students는 셀 수 있는 복수명사이며 \'거의 없는\' 부정의 뉘앙스를 나타내므로 a가 없는 few를 씁니다.',
          breakdown: { subject: 'Very few students in our class', verb: 'could solve', object: 'that extreme challenge' },
          tips: 'a가 빠지면 \'거의 없다\'는 부정의 뜻!'
        }
      ],
      quizzes: [
        {
          id: 'q-ch12-03',
          unitId: 'unit-44',
          type: 'multiple-choice',
          question: '"그는 돈이 거의 없어서 점심을 사 먹지 못했다." 빈칸에 알맞은 말은? "He had _____ money, so he couldn\'t buy lunch."',
          options: ['a few', 'few', 'a little', 'little'],
          answer: 'little',
          explanation: 'money는 셀 수 없는 명사이고, 점심을 사 먹지 못할 정도로 \'거의 없다\'는 부정의 뜻이므로 little이 맞습니다.'
        }
      ]
    }
  ]
};
