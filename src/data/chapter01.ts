import { Chapter } from '../types';

export const chapter01Data: Chapter = {
  id: 'chapter-01',
  chapterNumber: 1,
  title: '문장의 형식',
  part: 'PART 1 문장의 핵심, 동사',
  description: '동사의 의미와 성질에 따라 결정되는 영어 문장의 5가지 기본 뼈대(1형식~5형식) 마스터',
  quote: '"Great things never came from comfort zones. 위대한 것들은 주로 안락 지대에서 오지 않는다. 남들보다 앞서 나갈 수 있는 방법이 있다, 남들 놀 때 하면 된다!"',
  overviewTable: [
    {
      form: '1형식',
      pattern: 'S + V (+ M)',
      coreMeaning: '주어가 ~하다 (어디서/어떻게)',
      keyVerbs: 'arrive, exist, stay, die, lie, sweat, rest, sleep, gather, live, laugh'
    },
    {
      form: '2형식',
      pattern: 'S + V + C',
      coreMeaning: '주어는 보어(이다/한 상태이다)',
      keyVerbs: 'be, remain, keep, become, grow, come, seem, appear, smell, feel, look, taste, bloom, sound'
    },
    {
      form: '3형식',
      pattern: 'S + V + O',
      coreMeaning: '주어가 목적어를 ~하다',
      keyVerbs: 'want, buy, lose, know, discuss, attend, marry, reach, join, answer, contact, resemble'
    },
    {
      form: '4형식',
      pattern: 'S + V + I.O + D.O',
      coreMeaning: '주어가 ~에게 ~을/를 하다(주다)',
      keyVerbs: 'give, send, tell, lend, show, offer, throw, make, buy, cook, get, find, ask, charge, require'
    },
    {
      form: '5형식',
      pattern: 'S + V + O + O.C',
      coreMeaning: '주어가 목적어를 ~하게/~로 하다',
      keyVerbs: 'make, consider, keep, find, leave, name, call, elect, appoint'
    }
  ],
  units: [
    {
      id: 'unit-01',
      unitNumber: 1,
      title: '1형식 (S + V)',
      pattern: 'S + V (+ 수식어/부사구)',
      subtitle: '주어와 동사만으로도 완전한 문장',
      coreConcept: '문장의 최소 단위인 주어(S)와 동사(V)만으로도 의미가 완전한 문장입니다. "누가 무엇을 하는지"가 핵심이며, 목적어나 보어 없이도 뜻이 온전히 전달됩니다.',
      detailedPoints: [
        {
          title: '① 1형식 문장의 핵심 원리',
          description: '주어(S)와 동사(V)만으로 의미가 완전한 문장입니다. 주어가 "동사하다"라고 해석합니다. "누가·무엇을 하는지"가 전달하는 내용의 핵심입니다.',
          examples: ['I agree. (나는 동의한다.)', 'We walked. (우리는 걸었다.)', 'The sun shines. (태양이 빛난다.)']
        },
        {
          title: '② 완전한 문장 vs. 불완전한 문장',
          description: '완전한 문장: 필요한 문장 성분을 모두 갖추어 전하고자 하는 내용을 완전하게 전달할 수 있는 문장입니다. 불완전한 문장: 일부 문장 성분이 빠져 있는 문장으로, 전하고자 하는 내용이 완전하지 않은 문장입니다.',
          examples: ['I agree. → 완전한 문장 (주어+동사로 의미 완성)', 'I agree that... → 주절이 없으면 불완전']
        },
        {
          title: '③ 왜 문장의 형식이 달라지는 걸까?',
          description: '문장의 뼈대는 바로 동사입니다. 그리고 그 의미에 따라 문장의 형식이 달라집니다. 주어의 동작이나 상태에 대해 완전한 정보를 줄 수 있는 동사는 1형식, 주어의 존재를 표현하기 위해 보어가 필요한 동사는 2형식, 목적어가 필요한 동사는 3형식, 목적어가 2개(간접목적어+직접목적어) 필요한 동사는 4형식, 그리고 목적어와 목적격보어가 필요한 동사는 5형식 문장을 만듭니다.',
          examples: []
        },
        {
          title: '④ 수식어(부사/부사구)가 결합된 1형식 — 실제로 가장 많이 쓰이는 형태',
          description: '실제 회화나 독해 지문에서 "주어+동사"만으로 이루어진 문장은 거의 보기 힘듭니다. 1형식 문장에 추가적인 뜻을 더하기 위해 부사 또는 부사구(시간·장소·방법)가 추가되는 것이 보통입니다. 하지만 이 수식어(M)는 필수 성분이 아니므로 여전히 1형식입니다.',
          examples: [
            'I slept. → 1형식 기본문',
            'I slept well. → 1형식 + 부사(방법)',
            'I slept well last night. → 1형식 + 부사 + 부사구(시간)'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'agree', meaning: '동의하다', note: 'I agree.' },
        { verb: 'breathe', meaning: '숨쉬다', note: 'He breathed deeply.' },
        { verb: 'appear', meaning: '나타나다', note: 'She didn\'t appear.' },
        { verb: 'disappear', meaning: '사라지다', note: 'The magician disappeared.' },
        { verb: 'happen', meaning: '일어나다, 발생하다', note: 'The accident happened at night.' },
        { verb: 'arrive', meaning: '도착하다', note: 'Columbus arrived in the New World.' },
        { verb: 'walk', meaning: '걷다', note: 'They walk to school every day.' },
        { verb: 'run', meaning: '달리다', note: 'He ran again.' },
        { verb: 'lie', meaning: '눕다, 놓여있다', note: 'She lies on the sofa.' },
        { verb: 'laugh', meaning: '웃다, 웃음 터뜨리다', note: 'The audience laughed.' },
        { verb: 'exercise', meaning: '운동하다', note: 'She exercises every morning.' },
        { verb: 'gather', meaning: '모이다', note: 'Many fans gathered.' },
        { verb: 'shine', meaning: '빛나다', note: 'The sun shines.' },
        { verb: 'exist', meaning: '존재하다', note: 'Dragons don\'t exist.' }
      ],
      sentences: [
        {
          id: 'u1-s1',
          unitId: 'unit-01',
          sentence: 'I agree.',
          korean: '나는 동의한다.',
          explanation: '주어(I)와 1형식 동사(agree)만으로 완전한 뜻을 전달하는 가장 전형적인 1형식 문장입니다.',
          breakdown: { subject: 'I', verb: 'agree' }
        },
        {
          id: 'u1-s2',
          unitId: 'unit-01',
          sentence: 'We walked.',
          korean: '우리는 걸었다.',
          explanation: 'walk는 1형식 자동사로 목적어 없이 주어의 동작만 나타냅니다.',
          breakdown: { subject: 'We', verb: 'walked' }
        },
        {
          id: 'u1-s3',
          unitId: 'unit-01',
          sentence: 'The sun shines.',
          korean: '태양이 빛난다.',
          explanation: 'shine은 목적어 없이 주어 자체의 상태/동작만 나타내는 1형식 자동사입니다.',
          breakdown: { subject: 'The sun', verb: 'shines' }
        },
        {
          id: 'u1-s4',
          unitId: 'unit-01',
          sentence: "She didn't appear.",
          korean: '그녀는 나타나지 않았다.',
          explanation: 'appear는 1형식 자동사입니다. "didn\'t appear"는 과거 부정문 형태입니다.',
          breakdown: { subject: 'She', verb: "didn't appear" }
        },
        {
          id: 'u1-s5',
          unitId: 'unit-01',
          sentence: 'Many fans gathered.',
          korean: '많은 팬들이 모였다.',
          explanation: 'gather는 "모이다"라는 의미의 1형식 자동사입니다. 주어인 Many fans가 스스로 모였습니다.',
          breakdown: { subject: 'Many fans', verb: 'gathered' }
        },
        {
          id: 'u1-s6',
          unitId: 'unit-01',
          sentence: 'I slept.',
          korean: '나는 잠들었다.',
          explanation: 'sleep은 1형식 자동사입니다. 주어(I)와 동사(slept)만으로 완전한 1형식 문장입니다.',
          breakdown: { subject: 'I', verb: 'slept' }
        },
        {
          id: 'u1-s7',
          unitId: 'unit-01',
          sentence: 'I slept well.',
          korean: '나는 푹 잤다.',
          explanation: 'well(잘, 푹)은 동사 slept를 꾸며주는 부사(수식어)입니다. 주어+동사+수식어 형태의 1형식 문장입니다.',
          breakdown: { subject: 'I', verb: 'slept', modifier: 'well' }
        },
        {
          id: 'u1-s8',
          unitId: 'unit-01',
          sentence: 'I slept well last night.',
          korean: '나는 어젯밤에 푹 잤다.',
          explanation: 'well(방법)과 last night(시간) 두 개의 수식어가 붙은 1형식 문장입니다.',
          breakdown: { subject: 'I', verb: 'slept', modifier: 'well / last night' }
        },
        {
          id: 'u1-s9',
          unitId: 'unit-01',
          sentence: 'He ran again.',
          korean: '그는 다시 달렸다.',
          explanation: 'run은 1형식 자동사입니다. again은 추가 의미를 주는 부사(수식어)입니다.',
          breakdown: { subject: 'He', verb: 'ran', modifier: 'again' }
        },
        {
          id: 'u1-s10',
          unitId: 'unit-01',
          sentence: 'The accident happened at night.',
          korean: '그 사고는 밤에 일어났다.',
          explanation: 'happen은 "발생하다"는 1형식 자동사입니다. "at night"은 시간을 나타내는 부사구(수식어)입니다.',
          breakdown: { subject: 'The accident', verb: 'happened', modifier: 'at night' }
        },
        {
          id: 'u1-s11',
          unitId: 'unit-01',
          sentence: 'Columbus arrived in the New World.',
          korean: '콜럼버스는 신대륙에 도착했다.',
          explanation: 'arrive는 자동사이므로 장소를 나타낼 때 반드시 전치사 in/at과 함께 씁니다. "in the New World"는 장소를 나타내는 부사구(수식어)입니다.',
          breakdown: { subject: 'Columbus', verb: 'arrived', modifier: 'in the New World' }
        },
        {
          id: 'u1-s12',
          unitId: 'unit-01',
          sentence: 'They walk to school every day.',
          korean: '그들은 매일 학교로 걸어간다.',
          explanation: '"to school"(장소)과 "every day"(시간) 두 개의 수식어가 붙은 1형식 문장입니다.',
          breakdown: { subject: 'They', verb: 'walk', modifier: 'to school / every day' }
        },
        {
          id: 'u1-s13',
          unitId: 'unit-01',
          sentence: 'She arrived at 9 a.m.',
          korean: '그녀는 오전 9시에 도착했다.',
          explanation: '"at 9 a.m."은 시간을 나타내는 부사구입니다. arrived가 1형식 자동사입니다.',
          breakdown: { subject: 'She', verb: 'arrived', modifier: 'at 9 a.m.' }
        }
      ],
      quizzes: [
        {
          id: 'u1-q1',
          unitId: 'unit-01',
          type: 'identify',
          question: '다음 문장에서 동사를 고르세요: "She arrived at 9 a.m."',
          options: ['She', 'arrived', 'at', '9 a.m.'],
          answer: 'arrived',
          explanation: 'arrive는 1형식 자동사로 "도착하다"라는 뜻입니다. at 9 a.m.은 시간을 나타내는 수식어입니다.'
        },
        {
          id: 'u1-q2',
          unitId: 'unit-01',
          type: 'identify',
          question: '"The accident happened at night."는 몇 형식 문장인가요?',
          options: ['1형식', '2형식', '3형식', '4형식'],
          answer: '1형식',
          explanation: '주어(The accident)와 동사(happened)만으로 의미가 완성됩니다. at night은 수식어(M)이므로 1형식입니다.'
        },
        {
          id: 'u1-q3',
          unitId: 'unit-01',
          type: 'fill-in',
          question: '"나는 어젯밤에 푹 잤다."를 영작할 때 빈칸은? "I slept ____ last night."',
          options: ['well', 'good', 'nice', 'greatly'],
          answer: 'well',
          explanation: '동사를 꾸며주는 자리이므로 부사 well(잘, 푹)이 필요합니다. good은 형용사이므로 오답입니다.'
        },
        {
          id: 'u1-q4',
          unitId: 'unit-01',
          type: 'multiple-choice',
          question: '다음 중 1형식 문장이 아닌 것을 고르세요.',
          options: [
            'He ran again.',
            'The sun shines.',
            'She looks angry.',
            'Many fans gathered.'
          ],
          answer: 'She looks angry.',
          explanation: '"She looks angry."는 주어(She) + 동사(looks) + 보어(angry)로 이루어진 2형식 문장입니다.'
        }
      ]
    },
    {
      id: 'unit-02',
      unitNumber: 2,
      title: '2형식 (S + V + C)',
      pattern: 'S + V + C (보어)',
      subtitle: '주어의 상태·정체를 보충 설명하는 보어가 필수!',
      coreConcept: '주어(S)와 동사(V)만으로는 뜻이 불완전하여, 주어가 어떤 상태인지·누구인지를 보충 설명해 주는 주격 보어(C)가 필요한 문장입니다. "주어(S) = 보어(C)"의 관계가 성립합니다.',
      detailedPoints: [
        {
          title: '① be동사를 알면 2형식은 쉽다',
          description: 'be동사는 "~이다, ~한 상태이다"라는 뜻으로 쓰일 경우 그에 해당하는 말, 보어가 필요합니다. I am a boy. (나는 소년이다.) → "I am"만 가지고는 내가 누구인지 알 길이 없어 보어 a boy가 필요합니다.',
          examples: [
            'I am a student. (나는 학생이다.)',
            'He is busy now. (그는 지금 바쁘다.)',
            'The elevator is out of order. (엘리베이터가 고장 났다.)'
          ]
        },
        {
          title: '② 보어 자리에는 명사 또는 형용사',
          description: '보어 자리에는 명사 또는 형용사 역할을 하는 어구가 옵니다. "주어(S)는 보어(C)이다" 또는 "주어(S)는 보어(C)한 상태이다"라고 해석합니다.',
          examples: [
            'She is a doctor. (명사 보어 - 주어 = 보어)',
            'He stayed awake all night. (형용사 보어 - 주어의 상태)',
            'The situation got worse. (형용사 보어 - 비교급)'
          ]
        },
        {
          title: '③ 주요 2형식 동사: 상태 변화·유지 동사',
          description: 'become/get/grow/come/turn/go (~한 상태가 되다), stay/remain/keep (~한 상태를 유지하다), seem/appear (~처럼 보이다) 등이 대표적인 2형식 동사입니다.',
          examples: [
            'Things will get better. (상황이 좋아질 것이다.)',
            'The situation got worse. (상황이 더 나빠졌다.)',
            'I stayed awake all night. (나는 밤새 깨어 있었다.)',
            'Painting became my great love. (그림이 나의 큰 사랑이 되었다.)'
          ]
        },
        {
          title: '④ 감각동사(look/sound/smell/taste/feel) + 형용사 보어',
          description: '우리말로 "~하게 보이다/들리다/느껴지다"처럼 번역되어 부사를 쓰고 싶어지지만, 감각동사 뒤에는 주어의 상태를 설명하는 형용사 보어가 옵니다. (angrily X → angry O)',
          examples: [
            'She looks angry. (그녀는 화나 보인다.) ← angry (형용사) O / angrily (부사) X',
            'The music sounds beautiful. (음악이 아름답게 들린다.)',
            'This coffee smells good. (이 커피는 향기가 좋다.)'
          ]
        },
        {
          title: '⑤ look은 1형식도 되고 2형식도 된다',
          description: '같은 단어라도 의미가 달라지면 문장 형식도 달라집니다. go도 "가다"라는 뜻일 때는 1형식, "~한 상태가 되다"라는 뜻일 때는 2형식입니다.',
          examples: [
            'She looked at me. (그녀가 나를 봤다.) → 1형식 (look + 전치사구)',
            'She looks tired. (그녀는 피곤해 보인다.) → 2형식 (look + 형용사 보어)'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'be', meaning: '~이다, ~한 상태이다', note: 'I am a student.' },
        { verb: 'become', meaning: '~이 되다', note: 'She became a doctor.' },
        { verb: 'get', meaning: '~한 상태가 되다', note: 'Things will get better.' },
        { verb: 'grow', meaning: '~해지다 (점차)', note: 'It grew dark.' },
        { verb: 'turn', meaning: '~로 변하다', note: 'Leaves turn red in fall.' },
        { verb: 'stay', meaning: '~한 상태로 머물다', note: 'I stayed awake all night.' },
        { verb: 'remain', meaning: '~한 상태로 남아있다', note: 'He remained silent.' },
        { verb: 'seem', meaning: '~인 것 같다', note: 'That seems difficult.' },
        { verb: 'appear', meaning: '~처럼 보이다', note: 'She appeared nervous.' },
        { verb: 'look', meaning: '~하게 보이다', note: 'She looks angry.' },
        { verb: 'sound', meaning: '~하게 들리다', note: 'That sounds great.' },
        { verb: 'smell', meaning: '~한 냄새가 나다', note: 'This smells good.' },
        { verb: 'taste', meaning: '~한 맛이 나다', note: 'This tastes sweet.' },
        { verb: 'feel', meaning: '~한 느낌이 들다', note: 'I feel exhausted.' }
      ],
      sentences: [
        {
          id: 'u2-s1',
          unitId: 'unit-02',
          sentence: 'I am a student.',
          korean: '나는 학생이다.',
          explanation: '명사 a student가 주어 I의 신분을 보충 설명하는 주격 보어(C)입니다. I = a student 관계가 성립합니다.',
          breakdown: { subject: 'I', verb: 'am', complement: 'a student' }
        },
        {
          id: 'u2-s2',
          unitId: 'unit-02',
          sentence: "He's busy now.",
          korean: '그는 지금 바쁘다.',
          explanation: '형용사 busy가 주어 He의 상태를 설명하는 보어입니다. now는 시간 부사(수식어)입니다.',
          breakdown: { subject: 'He', verb: 'is', complement: 'busy', modifier: 'now' }
        },
        {
          id: 'u2-s3',
          unitId: 'unit-02',
          sentence: 'The elevator is out of order.',
          korean: '그 엘리베이터는 고장 났다.',
          explanation: '전치사구 "out of order(고장 난)"가 형용사구처럼 주어의 상태를 설명하는 보어 역할을 합니다.',
          breakdown: { subject: 'The elevator', verb: 'is', complement: 'out of order' }
        },
        {
          id: 'u2-s4',
          unitId: 'unit-02',
          sentence: 'The prize for the winner is a trip to Boston.',
          korean: '우승자를 위한 상품은 보스턴으로 가는 여행이다.',
          explanation: '수식어가 추가되어 길어진 문장입니다. "a trip to Boston"이 보어로 수식어(to Boston)가 붙어 길어졌습니다.',
          breakdown: { subject: 'The prize for the winner', verb: 'is', complement: 'a trip to Boston' }
        },
        {
          id: 'u2-s5',
          unitId: 'unit-02',
          sentence: 'Things will get better.',
          korean: '상황이 좋아질 것이다.',
          explanation: 'get(~한 상태가 되다)의 미래형 뒤에 형용사 better(good의 비교급)가 보어로 쓰였습니다.',
          breakdown: { subject: 'Things', verb: 'will get', complement: 'better' }
        },
        {
          id: 'u2-s6',
          unitId: 'unit-02',
          sentence: 'The situation got worse.',
          korean: '상황이 더 나빠졌다.',
          explanation: 'get의 과거형 got 뒤에 bad의 비교급 형용사 worse가 보어로 쓰였습니다.',
          breakdown: { subject: 'The situation', verb: 'got', complement: 'worse' }
        },
        {
          id: 'u2-s7',
          unitId: 'unit-02',
          sentence: 'I stayed awake all night.',
          korean: '나는 밤새 깨어 있었다.',
          explanation: 'stay(~한 상태를 유지하다) 뒤에 형용사 awake(깨어 있는)가 보어로 쓰였습니다.',
          breakdown: { subject: 'I', verb: 'stayed', complement: 'awake', modifier: 'all night' }
        },
        {
          id: 'u2-s8',
          unitId: 'unit-02',
          sentence: 'Painting became my great love.',
          korean: '그림 그리기는 나의 큰 사랑이 되었다.',
          explanation: 'become의 과거형 became 뒤에 명사구 보어 "my great love"가 쓰인 2형식입니다.',
          breakdown: { subject: 'Painting', verb: 'became', complement: 'my great love' }
        },
        {
          id: 'u2-s9',
          unitId: 'unit-02',
          sentence: 'She looks angry.',
          korean: '그녀는 화나 보인다.',
          explanation: '★감각동사 look 뒤에는 부사 angrily가 아닌 형용사 angry가 주격 보어로 와야 합니다.',
          breakdown: { subject: 'She', verb: 'looks', complement: 'angry' }
        },
        {
          id: 'u2-s10',
          unitId: 'unit-02',
          sentence: 'I feel exhausted lately.',
          korean: '나는 최근에 몹시 지쳐 있다.',
          explanation: '감각동사 feel 뒤에 과거분사 형용사 exhausted가 보어로 쓰였습니다. lately는 시간 부사(수식어)입니다.',
          breakdown: { subject: 'I', verb: 'feel', complement: 'exhausted', modifier: 'lately' }
        },
        {
          id: 'u2-s11',
          unitId: 'unit-02',
          sentence: 'She is busy now.',
          korean: '그녀는 지금 바쁘다.',
          explanation: '거꾸로 훈련: "그녀는 지금 바쁘다." → She is busy now.',
          breakdown: { subject: 'She', verb: 'is', complement: 'busy', modifier: 'now' }
        },
        {
          id: 'u2-s12',
          unitId: 'unit-02',
          sentence: 'He remained silent.',
          korean: '그는 말없이 있었다(침묵을 유지했다).',
          explanation: 'remain(~한 상태를 유지하다)의 보어로 형용사 silent(조용한)가 쓰였습니다.',
          breakdown: { subject: 'He', verb: 'remained', complement: 'silent' }
        }
      ],
      quizzes: [
        {
          id: 'u2-q1',
          unitId: 'unit-02',
          type: 'multiple-choice',
          question: '감각동사 뒤 빈칸에 들어갈 알맞은 표현은? "She looks ____ today."',
          options: ['angry', 'angrily', 'with anger', 'by angry'],
          answer: 'angry',
          explanation: '감각동사 look 뒤에는 주어의 상태를 설명하는 형용사 보어가 옵니다. 부사 angrily는 오답입니다.'
        },
        {
          id: 'u2-q2',
          unitId: 'unit-02',
          type: 'fill-in',
          question: '"상황이 더 좋아질 것이다."를 영작할 때 빈칸은? "Things will get ____."',
          options: ['better', 'well', 'more good', 'best'],
          answer: 'better',
          explanation: 'get(~한 상태가 되다) 뒤에 good의 비교급 형용사 better가 보어로 들어갑니다.'
        },
        {
          id: 'u2-q3',
          unitId: 'unit-02',
          type: 'multiple-choice',
          question: '다음 중 2형식이 아닌 문장은?',
          options: [
            'The situation got worse.',
            'I stayed awake all night.',
            'She looks angry.',
            'She looked at me.'
          ],
          answer: 'She looked at me.',
          explanation: '"She looked at me."는 1형식입니다. look at은 "~을 바라보다"라는 1형식 동사구이며, at me는 전치사구(수식어)입니다.'
        },
        {
          id: 'u2-q4',
          unitId: 'unit-02',
          type: 'multiple-choice',
          question: '"나는 최근에 지쳐 있다."를 올바르게 영작한 것은?',
          options: [
            'I feel exhausted lately.',
            'I feel exhaustedly lately.',
            'I feel to exhausted lately.',
            'I feel with exhaustion lately.'
          ],
          answer: 'I feel exhausted lately.',
          explanation: '감각동사 feel 뒤에는 형용사 exhausted가 보어로 옵니다. 부사형 exhaustedly는 오답입니다.'
        }
      ]
    },
    {
      id: 'unit-03',
      unitNumber: 3,
      title: '3형식 (S + V + O)',
      pattern: 'S + V + O (목적어)',
      subtitle: '동작의 대상(목적어)이 반드시 필요한 타동사 문장',
      coreConcept: '주어가 하는 동작이 미치는 대상, 즉 목적어(~을/를)가 있어야만 의미가 완성되는 타동사 문장입니다. "주어가 목적어를 동사하다"라고 해석합니다.',
      detailedPoints: [
        {
          title: '① 타동사와 목적어의 필연성',
          description: 'want(원하다), buy(사다), lose(잃다) 등은 대상이 없으면 "무엇을?"이라는 질문이 남습니다. 그 대상이 바로 목적어(O)입니다.',
          examples: [
            'They want a smaller cell phone. (그들은 더 작은 휴대폰을 원한다.)',
            'I bought a new watch. (나는 새 시계를 샀다.)'
          ]
        },
        {
          title: '② 자동사 vs. 타동사 — 동사마다 외울 필요 없다',
          description: '동사의 의미에 따라 목적어가 필요하면 타동사, 없어도 되면 자동사라고 보면 됩니다. take(가져가다)는 "무엇을?"이라는 대상이 필요하므로 타동사입니다. go(가다)는 대상 없이 의미가 완전하므로 자동사입니다.',
          examples: [
            'I checked the schedule. (나는 일정을 확인했다.) → 타동사: 무엇을 확인했는지 대상 필요',
            'She goes. (그녀는 간다.) → 자동사: 의미 완전'
          ]
        },
        {
          title: '③ 불필요한 전치사를 붙이지 말아야 할 3형식 타동사',
          description: '우리말 해석에 "~에/~과/~와" 가 포함되어 있어서 전치사를 쓰고 싶어지지만, 이 동사들은 완전 타동사이므로 전치사 없이 목적어를 바로 씁니다.',
          examples: [
            'discuss the problem (O) ↔ discuss about (X) → 의논하다',
            'contact the office (O) ↔ contact to (X) → 연락하다',
            'marry her (O) ↔ marry with (X) → 결혼하다',
            'approach him (O) ↔ approach to (X) → 다가가다',
            'answer the question (O) ↔ answer to (X) → 대답하다',
            'join the club (O) ↔ join in (X) → 가입하다',
            'resemble her mother (O) ↔ resemble with (X) → 닮다',
            'reach the goal (O) ↔ reach to (X) → ~에 도달하다',
            'enter the room (O) ↔ enter into (X) → ~에 들어가다'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'want', meaning: '원하다', note: 'They want a smaller cell phone.' },
        { verb: 'buy', meaning: '사다', note: 'I bought a new watch.' },
        { verb: 'lose', meaning: '잃다', note: 'Many people lost their jobs.' },
        { verb: 'know', meaning: '알다', note: 'I know her parents very well.' },
        { verb: 'check', meaning: '확인하다', note: 'I checked the schedule.' },
        { verb: 'discuss', meaning: '~을 논의하다', note: 'discuss the problem (about X)' },
        { verb: 'contact', meaning: '~에게 연락하다', note: 'contact us (to X)' },
        { verb: 'marry', meaning: '~와 결혼하다', note: 'marry her (with X)' },
        { verb: 'approach', meaning: '~에 다가가다', note: 'approach him (to X)' },
        { verb: 'join', meaning: '~에 가입하다', note: 'join the gym (in X)' },
        { verb: 'answer', meaning: '~에 대답하다', note: 'answer questions (to X)' },
        { verb: 'resemble', meaning: '~을 닮다', note: 'resemble her mother (with X)' },
        { verb: 'attend', meaning: '~에 참석하다', note: 'attend the meeting (at X)' },
        { verb: 'reach', meaning: '~에 도달하다', note: 'reach the summit (to X)' }
      ],
      sentences: [
        {
          id: 'u3-s1',
          unitId: 'unit-03',
          sentence: 'I checked the schedule.',
          korean: '나는 일정을 확인했다.',
          explanation: 'checked(check의 과거형)는 타동사로 "무엇을?" 확인했는지 대상인 목적어 the schedule이 필요합니다.',
          breakdown: { subject: 'I', verb: 'checked', object: 'the schedule' }
        },
        {
          id: 'u3-s2',
          unitId: 'unit-03',
          sentence: 'They want a smaller cell phone.',
          korean: '그들은 더 작은 휴대폰을 원한다.',
          explanation: 'a smaller cell phone이 동사 want의 목적어(O)입니다. 형용사 smaller가 목적어를 수식합니다.',
          breakdown: { subject: 'They', verb: 'want', object: 'a smaller cell phone' }
        },
        {
          id: 'u3-s3',
          unitId: 'unit-03',
          sentence: 'Today, I bought a new watch.',
          korean: '오늘, 나는 새 시계를 샀다.',
          explanation: 'bought(buy의 과거형)의 대상인 "a new watch"가 목적어입니다. Today는 시간 부사(수식어)입니다.',
          breakdown: { modifier: 'Today', subject: 'I', verb: 'bought', object: 'a new watch' }
        },
        {
          id: 'u3-s4',
          unitId: 'unit-03',
          sentence: 'Many people lost their jobs.',
          korean: '많은 사람들이 직장을 잃었다.',
          explanation: 'lost(lose의 과거형) 뒤에 목적어 their jobs가 위치합니다.',
          breakdown: { subject: 'Many people', verb: 'lost', object: 'their jobs' }
        },
        {
          id: 'u3-s5',
          unitId: 'unit-03',
          sentence: 'I know her parents very well.',
          korean: '나는 그녀의 부모님을 아주 잘 안다.',
          explanation: 'know는 "알다"라는 타동사입니다. her parents가 목적어이고 very well은 부사구(수식어)입니다.',
          breakdown: { subject: 'I', verb: 'know', object: 'her parents', modifier: 'very well' }
        },
        {
          id: 'u3-s6',
          unitId: 'unit-03',
          sentence: 'They discussed the problem.',
          korean: '그들은 그 문제를 논의했다.',
          explanation: '★주의: discuss는 타동사이므로 about 없이 바로 the problem을 목적어로 취합니다. "discussed about"은 틀린 표현입니다.',
          breakdown: { subject: 'They', verb: 'discussed', object: 'the problem' }
        },
        {
          id: 'u3-s7',
          unitId: 'unit-03',
          sentence: 'Mr. Brown married my cousin.',
          korean: '브라운 씨는 내 사촌과 결혼했다.',
          explanation: '★주의: marry는 타동사이므로 "married with"가 아닌 목적어를 바로 씁니다.',
          breakdown: { subject: 'Mr. Brown', verb: 'married', object: 'my cousin' }
        },
        {
          id: 'u3-s8',
          unitId: 'unit-03',
          sentence: 'Tom answered several questions.',
          korean: '톰은 몇 가지 질문에 대답했다.',
          explanation: '★주의: answer 뒤에 to를 붙이지 않고 목적어를 바로 씁니다.',
          breakdown: { subject: 'Tom', verb: 'answered', object: 'several questions' }
        },
        {
          id: 'u3-s9',
          unitId: 'unit-03',
          sentence: 'Angry customers contacted the customer service center.',
          korean: '화난 고객들이 고객 서비스 센터에 연락했다.',
          explanation: '★주의: contact 뒤에 to를 쓰지 않고 대상 센터를 바로 목적어로 취합니다.',
          breakdown: { subject: 'Angry customers', verb: 'contacted', object: 'the customer service center' }
        },
        {
          id: 'u3-s10',
          unitId: 'unit-03',
          sentence: 'I joined the gym to lose weight.',
          korean: '나는 살을 빼기 위해 헬스장에 등록했다.',
          explanation: '★주의: join 뒤에 in 없이 목적어를 바로 취합니다. to lose weight는 목적을 나타내는 부사적 수식어구입니다.',
          breakdown: { subject: 'I', verb: 'joined', object: 'the gym', modifier: 'to lose weight' }
        }
      ],
      quizzes: [
        {
          id: 'u3-q1',
          unitId: 'unit-03',
          type: 'multiple-choice',
          question: '다음 중 문법적으로 올바른 문장은?',
          options: [
            'They discussed about the problem.',
            'They discussed the problem.',
            'They discussed on the problem.',
            'They discussed with the problem.'
          ],
          answer: 'They discussed the problem.',
          explanation: 'discuss는 완전 타동사이므로 전치사 about 없이 바로 목적어를 씁니다.'
        },
        {
          id: 'u3-q2',
          unitId: 'unit-03',
          type: 'multiple-choice',
          question: '밑줄 친 부분을 바르게 고친 것은? "She married with Mr. Brown."',
          options: ['married to Mr. Brown', 'married Mr. Brown', 'married about Mr. Brown', 'married for Mr. Brown'],
          answer: 'married Mr. Brown',
          explanation: 'marry는 타동사이므로 전치사 with 없이 목적어를 바로 씁니다.'
        },
        {
          id: 'u3-q3',
          unitId: 'unit-03',
          type: 'multiple-choice',
          question: '밑줄 친 부분을 바르게 고친 것은? "Angry customers contacted to our office."',
          options: [
            'contacted our office',
            'contacted with our office',
            'contacted about our office',
            'contacted at our office'
          ],
          answer: 'contacted our office',
          explanation: 'contact는 타동사이므로 전치사 to 없이 목적어를 바로 씁니다.'
        },
        {
          id: 'u3-q4',
          unitId: 'unit-03',
          type: 'multiple-choice',
          question: '밑줄 친 부분을 바르게 고친 것은? "He answered to several questions."',
          options: [
            'answered several questions',
            'answered about several questions',
            'answered for several questions',
            'answered on several questions'
          ],
          answer: 'answered several questions',
          explanation: 'answer는 타동사이므로 전치사 to 없이 목적어를 바로 씁니다.'
        }
      ]
    },
    {
      id: 'unit-04',
      unitNumber: 4,
      title: '4형식 (S + V + I.O + D.O)',
      pattern: 'S + V + 간접목적어(에게) + 직접목적어(을/를)',
      subtitle: '수여동사: 누군가에게 무언가를 건네주는 문장',
      coreConcept: '목적어가 2개 필요한 문장입니다. 동작을 받는 대상(간접목적어, ~에게)과 전달되는 사물(직접목적어, ~을/를)이 순서대로 옵니다. 수여동사가 대표적 4형식 동사입니다.',
      detailedPoints: [
        {
          title: '① 4형식 문장의 구조: 에게 → 을/를 순서',
          description: '영어는 조사가 없으므로 위치가 의미를 결정합니다. "동사 + 간접목적어(사람/에게) + 직접목적어(사물/을를)" 순서가 반드시 지켜져야 합니다. 간접목적어와 직접목적어의 순서를 절대 바꾸면 안 됩니다.',
          examples: [
            'They gave him lots of money. (그들은 그에게 많은 돈을 주었다.)',
            'He made me a birthday cake. (그는 나에게 생일 케이크를 만들어주었다.)',
            'Please send me your picture. (내게 당신의 사진을 보내주세요.)'
          ]
        },
        {
          title: '② 주요 4형식 수여동사',
          description: '수여동사는 "~에게 ~을 해주다"라는 전달 개념을 포함하는 동사들입니다. 수여동사 외에도 buy, make, write처럼 전달 개념이 없는 동사들도 4형식을 만들 수 있습니다.',
          examples: [
            'give, send, tell, teach, show, lend, offer, pass, throw',
            'make, buy, cook, get, find (전달 개념 없이 4형식 가능)'
          ]
        },
        {
          title: '③ 4형식 → 3형식 전환 (전치사 to / for / of)',
          description: '직접목적어(사물)를 동사 바로 뒤로 당기고, 간접목적어 앞에 전치사를 붙여 뒤로 보내면 3형식이 됩니다. 동사마다 어울리는 전치사가 다릅니다.',
          examples: [
            'to 사용: give, send, tell, teach, show, lend, pass, offer → He told the news to his children.',
            'for 사용: make, buy, cook, get, find → My father bought some presents for me.',
            'of 사용: ask → She asked a favor of me.'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'give', meaning: '~에게 ~을 주다', note: '3형식 전환시 전치사 to' },
        { verb: 'send', meaning: '~에게 ~을 보내다', note: '3형식 전환시 전치사 to' },
        { verb: 'tell', meaning: '~에게 ~을 말해주다', note: '3형식 전환시 전치사 to' },
        { verb: 'teach', meaning: '~에게 ~을 가르쳐주다', note: '3형식 전환시 전치사 to' },
        { verb: 'show', meaning: '~에게 ~을 보여주다', note: '3형식 전환시 전치사 to' },
        { verb: 'lend', meaning: '~에게 ~을 빌려주다', note: '3형식 전환시 전치사 to' },
        { verb: 'offer', meaning: '~에게 ~을 제공하다', note: '3형식 전환시 전치사 to' },
        { verb: 'make', meaning: '~에게 ~을 만들어주다', note: '3형식 전환시 전치사 for' },
        { verb: 'buy', meaning: '~에게 ~을 사주다', note: '3형식 전환시 전치사 for' },
        { verb: 'get', meaning: '~에게 ~을 구해주다', note: '3형식 전환시 전치사 for' },
        { verb: 'ask', meaning: '~에게 ~을 부탁/질문하다', note: '3형식 전환시 전치사 of' }
      ],
      sentences: [
        {
          id: 'u4-s1',
          unitId: 'unit-04',
          sentence: 'They gave him lots of money.',
          korean: '그들은 그에게 많은 돈을 주었다.',
          explanation: 'him이 간접목적어(~에게), lots of money가 직접목적어(~을)인 대표적 4형식 수여동사 문장입니다.',
          breakdown: { subject: 'They', verb: 'gave', indirectObject: 'him', directObject: 'lots of money' }
        },
        {
          id: 'u4-s2',
          unitId: 'unit-04',
          sentence: 'The agent showed us several houses.',
          korean: '중개인은 우리에게 여러 집들을 보여주었다.',
          explanation: 'us(우리에게)가 간접목적어, several houses(여러 집들을)가 직접목적어입니다.',
          breakdown: { subject: 'The agent', verb: 'showed', indirectObject: 'us', directObject: 'several houses' }
        },
        {
          id: 'u4-s3',
          unitId: 'unit-04',
          sentence: 'He made me a birthday cake.',
          korean: '그는 나에게 생일 케이크를 만들어주었다.',
          explanation: 'me(간접목적어) a birthday cake(직접목적어). 3형식 전환: He made a birthday cake for me.',
          breakdown: { subject: 'He', verb: 'made', indirectObject: 'me', directObject: 'a birthday cake' }
        },
        {
          id: 'u4-s4',
          unitId: 'unit-04',
          sentence: 'Please send me your picture.',
          korean: '내게 당신의 사진을 보내주세요.',
          explanation: '명령문 형태로 send 뒤에 me(간접목적어)와 your picture(직접목적어)가 옵니다.',
          breakdown: { verb: 'send', indirectObject: 'me', directObject: 'your picture' }
        },
        {
          id: 'u4-s5',
          unitId: 'unit-04',
          sentence: 'He told his children the news.',
          korean: '그는 자신의 아이들에게 그 소식을 말해주었다.',
          explanation: '3형식 전환 시: He told the news to his children. (전치사 to 사용)',
          breakdown: { subject: 'He', verb: 'told', indirectObject: 'his children', directObject: 'the news' }
        },
        {
          id: 'u4-s6',
          unitId: 'unit-04',
          sentence: 'The company offered her a raise.',
          korean: '회사는 그녀에게 급여 인상을 제안했다.',
          explanation: '3형식 전환 시: The company offered a raise to her. (전치사 to 사용)',
          breakdown: { subject: 'The company', verb: 'offered', indirectObject: 'her', directObject: 'a raise' }
        },
        {
          id: 'u4-s7',
          unitId: 'unit-04',
          sentence: 'My father bought me some presents.',
          korean: '아버지는 내게 몇 가지 선물을 사주셨다.',
          explanation: '3형식 전환 시: My father bought some presents for me. (buy는 for 사용)',
          breakdown: { subject: 'My father', verb: 'bought', indirectObject: 'me', directObject: 'some presents' }
        },
        {
          id: 'u4-s8',
          unitId: 'unit-04',
          sentence: 'She asked me a favor.',
          korean: '그녀는 내게 부탁을 하나 했다.',
          explanation: '3형식 전환 시: She asked a favor of me. (ask는 of 사용)',
          breakdown: { subject: 'She', verb: 'asked', indirectObject: 'me', directObject: 'a favor' }
        }
      ],
      quizzes: [
        {
          id: 'u4-q1',
          unitId: 'unit-04',
          type: 'multiple-choice',
          question: '"He made a cake ____ me." 4형식→3형식 전환 시 make에 알맞은 전치사는?',
          options: ['for', 'to', 'of', 'with'],
          answer: 'for',
          explanation: 'make, buy, cook, get 등은 3형식 전환 시 전치사 for를 씁니다.'
        },
        {
          id: 'u4-q2',
          unitId: 'unit-04',
          type: 'fill-in',
          question: '"She asked a favor ____ me." ask 동사의 3형식 전치사는?',
          options: ['of', 'to', 'for', 'from'],
          answer: 'of',
          explanation: 'ask 동사는 3형식 전환 시 전치사 of를 취합니다.'
        },
        {
          id: 'u4-q3',
          unitId: 'unit-04',
          type: 'multiple-choice',
          question: '다음 중 4형식 문장으로 바꾼 것이 올바른 것은? "He made a cake for me."',
          options: [
            'He made me a cake.',
            'He made a cake me.',
            'He made to me a cake.',
            'He made a cake to me.'
          ],
          answer: 'He made me a cake.',
          explanation: '4형식은 "동사 + 간접목적어(사람) + 직접목적어(사물)" 순서입니다.'
        },
        {
          id: 'u4-q4',
          unitId: 'unit-04',
          type: 'multiple-choice',
          question: '"She told the news ____ her children."의 빈칸에 알맞은 전치사는?',
          options: ['to', 'for', 'of', 'with'],
          answer: 'to',
          explanation: 'tell, give, send, show 등의 동사는 3형식 전환 시 전치사 to를 씁니다.'
        }
      ]
    },
    {
      id: 'unit-05',
      unitNumber: 5,
      title: '5형식 (S + V + O + O.C)',
      pattern: 'S + V + 목적어(O) + 목적격보어(O.C)',
      subtitle: '목적어의 상태·정체를 보충 설명하는 목적격보어',
      coreConcept: '동사 뒤에 목적어만으로는 의미가 불완전하여 목적어를 보충 설명하는 목적격보어(O.C)가 필요한 문장입니다. "목적어(O) = 목적격보어(O.C)"의 관계가 성립합니다.',
      detailedPoints: [
        {
          title: '① 목적격보어의 역할: 목적어 = 목적격보어',
          description: '목적어가 목적격보어의 의미상 주어 역할을 합니다. "목적어를 ~하게 만들다/부르다/생각하다"로 해석합니다. 보어 자리에는 명사 또는 형용사 역할을 하는 어구가 옵니다.',
          examples: [
            'You make me happy. (너는 나를 행복하게 만든다.) → me = happy',
            'People called him an angel. (사람들은 그를 천사라고 불렀다.) → him = an angel'
          ]
        },
        {
          title: '② 어떤 상황에서 목적격보어가 필요할까?',
          description: '목적어만으로 동사의 의미를 완성할 수 없을 때 목적격보어가 필요합니다. "People called him."만으로는 "사람들이 그에게 (전화)했다"라는 뜻이 됩니다. 목적격보어 "an angel"을 추가해야 "천사라고 불렀다"는 의미가 완성됩니다.',
          examples: [
            'They called him. (그에게 전화했다.) → 3형식',
            'They called him a liar. (그를 거짓말쟁이라고 불렀다.) → 5형식'
          ]
        },
        {
          title: '③ 하나의 동사가 여러 형식으로 쓰이는 경우 (동사 find / left)',
          description: '동사의 의미에 따라 하나의 동사가 여러 가지 문장 형식으로 쓰일 수 있습니다. 문맥에 따라 올바르게 해석하는 연습이 필요합니다.',
          examples: [
            'He found the key. (3형식: 열쇠를 찾았다)',
            'We found the house comfortable. (5형식: 그 집이 편안하다고 느꼈다)',
            'Matisse left for Paris. (1형식: 파리로 떠났다)',
            'Chris left the office. (3형식: 사무실을 떠났다)',
            'Sally left her brother a message. (4형식: 오빠에게 메모를 남겼다)',
            'Someone left the door open. (5형식: 문을 열린 채로 두었다)'
          ]
        },
        {
          title: '④ 4형식(I.O + D.O) vs. 5형식(O + O.C) 구별법',
          description: '동사 뒤에 [명사+명사]가 나란히 올 때, 두 명사가 "같지 않으면" 4형식(~에게 ~을), 두 명사가 "같은 대상(O=O.C)"이면 5형식입니다.',
          examples: [
            'She made the children pancakes. → 아이들 ≠ 팬케이크 → 4형식 (아이들에게 팬케이크를 만들어주다)',
            'The movie made Alice an international star. → 앨리스 = 스타 → 5형식 (앨리스를 스타로 만들었다)'
          ]
        }
      ],
      keyVerbs: [
        { verb: 'make', meaning: '~를 ~한 상태/신분으로 만들다', note: 'make me happy' },
        { verb: 'call', meaning: '~를 ~라고 부르다', note: 'call him a liar' },
        { verb: 'name', meaning: '~에게 ~라는 이름을 짓다', note: 'name our son Benjamin' },
        { verb: 'consider', meaning: '~를 ~로 여기다', note: 'consider him a friend' },
        { verb: 'find', meaning: '~가 ~함을 알게 되다', note: 'find the book easy' },
        { verb: 'keep', meaning: '~를 ~한 상태로 유지하다', note: 'keep the room clean' },
        { verb: 'leave', meaning: '~를 ~한 상태로 남겨두다', note: 'leave the door open' },
        { verb: 'elect', meaning: '~를 ~로 선출하다', note: 'elect him president' },
        { verb: 'appoint', meaning: '~를 ~로 임명하다', note: 'appoint her manager' }
      ],
      sentences: [
        {
          id: 'u5-s1',
          unitId: 'unit-05',
          sentence: 'You make me happy.',
          korean: '당신은 나를 행복하게 만든다.',
          explanation: '형용사 happy가 목적어 me의 상태를 설명하는 목적격보어입니다. (우리말로는 "행복하게"지만 부사 happily가 아닌 형용사 사용)',
          breakdown: { subject: 'You', verb: 'make', object: 'me', complement: 'happy' }
        },
        {
          id: 'u5-s2',
          unitId: 'unit-05',
          sentence: 'That case made the lawyer famous.',
          korean: '그 사건은 그 변호사를 유명하게 만들었다.',
          explanation: 'famous(형용사)가 목적어 the lawyer의 상태를 설명하는 목적격보어입니다.',
          breakdown: { subject: 'That case', verb: 'made', object: 'the lawyer', complement: 'famous' }
        },
        {
          id: 'u5-s3',
          unitId: 'unit-05',
          sentence: 'People called him an angel.',
          korean: '사람들은 그를 천사라고 불렀다.',
          explanation: '명사 an angel이 목적어 him과 동격(him = an angel)을 이루는 목적격보어입니다.',
          breakdown: { subject: 'People', verb: 'called', object: 'him', complement: 'an angel' }
        },
        {
          id: 'u5-s4',
          unitId: 'unit-05',
          sentence: 'We named our son Benjamin.',
          korean: '우리는 아들에게 벤자민이라는 이름을 지어주었다.',
          explanation: 'Benjamin(이름)이 목적어 our son의 이름을 보충 설명하는 목적격보어입니다.',
          breakdown: { subject: 'We', verb: 'named', object: 'our son', complement: 'Benjamin' }
        },
        {
          id: 'u5-s5',
          unitId: 'unit-05',
          sentence: 'This music makes me relaxed.',
          korean: '이 음악은 나를 편안하게 해준다.',
          explanation: '과거분사 형용사 relaxed가 목적어 me의 편안해진 상태를 설명하는 목적격보어입니다.',
          breakdown: { subject: 'This music', verb: 'makes', object: 'me', complement: 'relaxed' }
        },
        {
          id: 'u5-s6',
          unitId: 'unit-05',
          sentence: 'They called him a liar.',
          korean: '그들은 그를 거짓말쟁이라고 불렀다.',
          explanation: '명사 a liar가 목적어 him의 정체를 나타내는 목적격보어입니다.',
          breakdown: { subject: 'They', verb: 'called', object: 'him', complement: 'a liar' }
        },
        {
          id: 'u5-s7',
          unitId: 'unit-05',
          sentence: 'I consider him a friend.',
          korean: '나는 그를 친구로 여긴다.',
          explanation: 'consider A B 구문으로 him을 a friend로 간주한다는 5형식 문장입니다.',
          breakdown: { subject: 'I', verb: 'consider', object: 'him', complement: 'a friend' }
        },
        {
          id: 'u5-s8',
          unitId: 'unit-05',
          sentence: 'He found the key.',
          korean: '그는 열쇠를 찾았다.',
          explanation: '3형식: found(타동사) + the key(목적어). 목적격보어 없이 목적어만 있으므로 3형식입니다.',
          breakdown: { subject: 'He', verb: 'found', object: 'the key' }
        },
        {
          id: 'u5-s9',
          unitId: 'unit-05',
          sentence: 'We found the house comfortable.',
          korean: '우리는 그 집이 편안하다는 것을 알았다.',
          explanation: '5형식: comfortable(형용사)이 the house의 상태를 설명하는 목적격보어입니다. the house = comfortable 관계 성립.',
          breakdown: { subject: 'We', verb: 'found', object: 'the house', complement: 'comfortable' }
        },
        {
          id: 'u5-s10',
          unitId: 'unit-05',
          sentence: 'Someone left the door open.',
          korean: '누군가 문을 열린 채로 두었다.',
          explanation: '형용사 open이 목적어 the door가 열려 있는 상태임을 나타내는 목적격보어입니다.',
          breakdown: { subject: 'Someone', verb: 'left', object: 'the door', complement: 'open' }
        },
        {
          id: 'u5-s11',
          unitId: 'unit-05',
          sentence: 'She made the children pancakes.',
          korean: '그녀는 아이들에게 팬케이크들을 만들어주었다.',
          explanation: '4형식: the children(간접목적어) ≠ pancakes(직접목적어) → 아이들에게 팬케이크를 만들어주다.',
          breakdown: { subject: 'She', verb: 'made', indirectObject: 'the children', directObject: 'pancakes' }
        },
        {
          id: 'u5-s12',
          unitId: 'unit-05',
          sentence: 'The movie made Alice an international star.',
          korean: '그 영화는 앨리스를 국제적인 스타로 만들었다.',
          explanation: '5형식: Alice(목적어) = an international star(목적격보어) → 앨리스 = 스타 관계가 성립합니다.',
          breakdown: { subject: 'The movie', verb: 'made', object: 'Alice', complement: 'an international star' }
        }
      ],
      quizzes: [
        {
          id: 'u5-q1',
          unitId: 'unit-05',
          type: 'multiple-choice',
          question: '"This music makes me ____." 빈칸에 올바른 형태는?',
          options: ['happy', 'happily', 'with happiness', 'more happily'],
          answer: 'happy',
          explanation: '목적어(me)의 상태를 설명하는 자리이므로 형용사 happy가 목적격보어로 옵니다.'
        },
        {
          id: 'u5-q2',
          unitId: 'unit-05',
          type: 'multiple-choice',
          question: '다음 두 문장 중 5형식을 고르세요.',
          options: [
            'She made the children pancakes.',
            'The movie made Alice an international star.',
          ],
          answer: 'The movie made Alice an international star.',
          explanation: 'Alice = an international star (목적어 = 목적격보어) → 5형식. "She made the children pancakes"는 children ≠ pancakes이므로 4형식입니다.'
        },
        {
          id: 'u5-q3',
          unitId: 'unit-05',
          type: 'multiple-choice',
          question: '"Someone left the door ____." 빈칸에 알맞은 말은?',
          options: ['open', 'openly', 'to open', 'opening now'],
          answer: 'open',
          explanation: 'leave O + 형용사(목적격보어) 구문입니다. the door의 상태를 설명하므로 형용사 open이 목적격보어로 옵니다.'
        },
        {
          id: 'u5-q4',
          unitId: 'unit-05',
          type: 'multiple-choice',
          question: '"We call him ____."의 빈칸에 들어갈 말로 올바른 것은?',
          options: ['a genius', 'a genius person', 'as a genius', 'to be genius'],
          answer: 'a genius',
          explanation: 'call O + 명사(목적격보어) 구문입니다. "그를 천재라고 부른다"를 나타내므로 명사 a genius가 목적격보어로 옵니다.'
        }
      ]
    }
  ]
};
