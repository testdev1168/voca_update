export interface CurriculumPlan {
  id: '2weeks' | '4weeks' | '8weeks';
  title: string;
  subtitle: string;
  badge: string;
  targetDaily: string;
  description: string;
  days: {
    dayNumber: number;
    title: string;
    focus: string;
    chapterId: string;
    unitId: string;
    vocabDay: number;
    goalSummary: string;
  }[];
}

export const curriculumPlans: CurriculumPlan[] = [
  // 1. 2주 스파르타 단기완성 (14일 집중 - 하루 3~4개 유닛 + 단어 60개)
  {
    id: '2weeks',
    title: '🔥 2주 스파르타 완성 플랜',
    subtitle: '하루 1시간 집중! 시험 직전이나 단기간에 문법 뼈대를 꿰뚫는 급행 코스',
    badge: '단기 속성',
    targetDaily: '하루 3~4개 유닛 + 영단어 60개',
    description: '문장의 5형식부터 특수구문까지 14일 동안 밀도 높게 학습하여 영어의 전체 조감도를 완성합니다.',
    days: [
      { dayNumber: 1, title: '문장의 1~3형식', focus: '주어, 동사, 목적어 뼈대 세우기', chapterId: 'chapter-01', unitId: 'unit-01', vocabDay: 1, goalSummary: 'Unit 01~03 & 단어 Day 1~2' },
      { dayNumber: 2, title: '문장의 4~5형식', focus: '누구에게 무엇을 + 목적어 상태 덧칠', chapterId: 'chapter-01', unitId: 'unit-04', vocabDay: 3, goalSummary: 'Unit 04~05 & 단어 Day 3~4' },
      { dayNumber: 3, title: '현재·과거·미래 시제', focus: '동사의 시간표 맞추기', chapterId: 'chapter-02', unitId: 'unit-06', vocabDay: 5, goalSummary: 'Unit 06~08 & 단어 Day 5~6' },
      { dayNumber: 4, title: '완료 시제 & 진행형', focus: '과거부터 지금까지 이어지는 have p.p.', chapterId: 'chapter-02', unitId: 'unit-09', vocabDay: 7, goalSummary: 'Unit 09~10 & 단어 Day 7~8' },
      { dayNumber: 5, title: '조동사 마스터', focus: 'can, may, must, should 뉘앙스', chapterId: 'chapter-03', unitId: 'unit-11', vocabDay: 9, goalSummary: 'Unit 11~15 & 단어 Day 9~10' },
      { dayNumber: 6, title: '수동태의 비밀', focus: '입장 바꿔 말하는 be + p.p.', chapterId: 'chapter-04', unitId: 'unit-16', vocabDay: 11, goalSummary: 'Unit 16~19 & 단어 Day 11~12' },
      { dayNumber: 7, title: 'to부정사의 변신', focus: '동사로 명사·형용사·부사 만들기', chapterId: 'chapter-05', unitId: 'unit-20', vocabDay: 13, goalSummary: 'Unit 20~23 & 단어 Day 13~14' },
      { dayNumber: 8, title: '동명사의 세계', focus: '동사 끝에 -ing 붙여 명사로 쓰기', chapterId: 'chapter-06', unitId: 'unit-24', vocabDay: 15, goalSummary: 'Unit 24~26 & 단어 Day 15~16' },
      { dayNumber: 9, title: '분사와 분사구문', focus: '살아 움직이는 형용사 V-ing vs p.p.', chapterId: 'chapter-07', unitId: 'unit-27', vocabDay: 17, goalSummary: 'Unit 27~29 & 단어 Day 17~18' },
      { dayNumber: 10, title: '상상의 나래 가정법', focus: '사실과 반대되는 일 아쉬워하기', chapterId: 'chapter-08', unitId: 'unit-30', vocabDay: 19, goalSummary: 'Unit 30~32 & 단어 Day 19~20' },
      { dayNumber: 11, title: '전치사의 그림 감각', focus: 'at, on, in 공간과 시간의 지도', chapterId: 'chapter-09', unitId: 'unit-33', vocabDay: 21, goalSummary: 'Unit 33~35 & 단어 Day 21~22' },
      { dayNumber: 12, title: '문장 잇기 접속사', focus: '단문 2개를 끈끈하게 붙여 긴 문장 완성', chapterId: 'chapter-10', unitId: 'unit-36', vocabDay: 23, goalSummary: 'Unit 36~38 & 단어 Day 23~24' },
      { dayNumber: 13, title: '문장 늘리기 관계사', focus: '앞 명사를 뒤에서 꾸며주는 who, which, that', chapterId: 'chapter-11', unitId: 'unit-39', vocabDay: 25, goalSummary: 'Unit 39~41 & 단어 Day 25~26' },
      { dayNumber: 14, title: '명사·비교·특수구문 총정리', focus: '어순 뒤집는 도치와 강조로 영어의 완벽 마침표', chapterId: 'chapter-14', unitId: 'unit-48', vocabDay: 27, goalSummary: 'Unit 42~50 & 총복습' }
    ]
  },

  // 2. 4주 정규 표준완성 (28일 완성 - 초보자 추천 황금 비율: 하루 1~2개 유닛 + 단어 30개)
  {
    id: '4weeks',
    title: '✨ 4주 표준 마스터 플랜 (강력 추천)',
    subtitle: '퇴근 후/방과 후 30분 루틴! 가장 안정적이고 부담 없이 완주하는 베스트셀러 코스',
    badge: '추천 코스',
    targetDaily: '하루 1~2개 유닛 + 영단어 30개 (1 Day)',
    description: '하루 30분씩 꾸준히 따라오면 4주 만에 중고교 영문법 전 범위와 중학 필수 어휘 1,200개를 완주합니다.',
    days: [
      // 1주차: 뼈대와 시간 (Ch 01 ~ 02)
      { dayNumber: 1, title: '1형식 문장 (S + V)', focus: '주어와 동사만으로 뜻 완성하기', chapterId: 'chapter-01', unitId: 'unit-01', vocabDay: 1, goalSummary: 'Unit 01 학습 + 단어 Day 1' },
      { dayNumber: 2, title: '2형식 문장 (S + V + C)', focus: '주어의 상태를 보충하는 보어(=)', chapterId: 'chapter-01', unitId: 'unit-02', vocabDay: 2, goalSummary: 'Unit 02 학습 + 단어 Day 2' },
      { dayNumber: 3, title: '3형식 문장 (S + V + O)', focus: '동사의 대상을 밝히는 목적어', chapterId: 'chapter-01', unitId: 'unit-03', vocabDay: 3, goalSummary: 'Unit 03 학습 + 단어 Day 3' },
      { dayNumber: 4, title: '4형식 문장 (S + V + I.O + D.O)', focus: '사람에게 물건을 주는 수여동사', chapterId: 'chapter-01', unitId: 'unit-04', vocabDay: 4, goalSummary: 'Unit 04 학습 + 단어 Day 4' },
      { dayNumber: 5, title: '5형식 문장 (S + V + O + O.C)', focus: '목적어의 상태를 덧칠하는 목적격보어', chapterId: 'chapter-01', unitId: 'unit-05', vocabDay: 5, goalSummary: 'Unit 05 학습 + 단어 Day 5' },
      { dayNumber: 6, title: '현재시제 vs 현재진행형', focus: '늘 그런 일(현재) vs 지금 하는 중(진행)', chapterId: 'chapter-02', unitId: 'unit-06', vocabDay: 6, goalSummary: 'Unit 06 학습 + 단어 Day 6' },
      { dayNumber: 7, title: '과거시제 & 미래시제', focus: '끝난 과거와 다가올 미래 표현', chapterId: 'chapter-02', unitId: 'unit-07', vocabDay: 7, goalSummary: 'Unit 07~08 학습 + 1주차 복습' },

      // 2주차: 시제의 깊이와 동사의 확장 (Ch 02, 03, 04)
      { dayNumber: 8, title: '현재완료 (have + p.p.)', focus: '과거의 일이 지금까지 영향을 줄 때', chapterId: 'chapter-02', unitId: 'unit-09', vocabDay: 8, goalSummary: 'Unit 09 학습 + 단어 Day 8' },
      { dayNumber: 9, title: '과거완료와 완료진행', focus: '대과거 기준점 잡기', chapterId: 'chapter-02', unitId: 'unit-10', vocabDay: 9, goalSummary: 'Unit 10 학습 + 단어 Day 9' },
      { dayNumber: 10, title: '조동사 기초 (can, may)', focus: '능력, 가능, 허가의 뉘앙스', chapterId: 'chapter-03', unitId: 'unit-11', vocabDay: 10, goalSummary: 'Unit 11~12 학습 + 단어 Day 10' },
      { dayNumber: 11, title: '조동사 심화 (must, should)', focus: '강한 의무와 당위 충고', chapterId: 'chapter-03', unitId: 'unit-13', vocabDay: 11, goalSummary: 'Unit 13~14 학습 + 단어 Day 11' },
      { dayNumber: 12, title: '과거 후회 조동사 (have p.p.)', focus: 'should have p.p. (~했어야 했는데)', chapterId: 'chapter-03', unitId: 'unit-15', vocabDay: 12, goalSummary: 'Unit 15 학습 + 단어 Day 12' },
      { dayNumber: 13, title: '수동태 기본 (be + p.p.)', focus: '당하는 대상의 입장에서 말하기', chapterId: 'chapter-04', unitId: 'unit-16', vocabDay: 13, goalSummary: 'Unit 16~17 학습 + 단어 Day 13' },
      { dayNumber: 14, title: '4·5형식 수동태 & 관용 수동태', focus: '목적어가 2개일 때의 수동태', chapterId: 'chapter-04', unitId: 'unit-18', vocabDay: 14, goalSummary: 'Unit 18~19 학습 + 2주차 복습' },

      // 3주차: 준동사 삼형제 (Ch 05 ~ 07)
      { dayNumber: 15, title: 'to부정사의 명사적 용법', focus: '~하는 것 (주어, 목적어, 보어 자리)', chapterId: 'chapter-05', unitId: 'unit-20', vocabDay: 15, goalSummary: 'Unit 20 학습 + 단어 Day 15' },
      { dayNumber: 16, title: 'to부정사의 형용사·부사 용법', focus: '~할 명사 & ~하기 위해', chapterId: 'chapter-05', unitId: 'unit-21', vocabDay: 16, goalSummary: 'Unit 21~22 학습 + 단어 Day 16' },
      { dayNumber: 17, title: 'to부정사 핵심 구문', focus: 'too...to (너무~해서 못하다), enough to', chapterId: 'chapter-05', unitId: 'unit-23', vocabDay: 17, goalSummary: 'Unit 23 학습 + 단어 Day 17' },
      { dayNumber: 18, title: '동명사의 역할과 용법', focus: '전치사 뒤에는 반드시 -ing!', chapterId: 'chapter-06', unitId: 'unit-24', vocabDay: 18, goalSummary: 'Unit 24 학습 + 단어 Day 18' },
      { dayNumber: 19, title: '동명사 vs to부정사', focus: '동사별 목적어 취향 정리 (stop -ing vs to)', chapterId: 'chapter-06', unitId: 'unit-25', vocabDay: 19, goalSummary: 'Unit 25~26 학습 + 단어 Day 19' },
      { dayNumber: 20, title: '현재분사 vs 과거분사', focus: '능동 진행(~하는) vs 수동 완료(~된)', chapterId: 'chapter-07', unitId: 'unit-27', vocabDay: 20, goalSummary: 'Unit 27~28 학습 + 단어 Day 20' },
      { dayNumber: 21, title: '분사구문의 원리', focus: '접속사와 주어를 떼어내고 가볍게 V-ing', chapterId: 'chapter-07', unitId: 'unit-29', vocabDay: 21, goalSummary: 'Unit 29 학습 + 3주차 복습' },

      // 4주차: 연결과 문장의 확장 (Ch 08 ~ 14)
      { dayNumber: 22, title: '가정법 과거 & 과거완료', focus: '만약 ~라면 좋을 텐데 (시제 한 칸 뒤로)', chapterId: 'chapter-08', unitId: 'unit-30', vocabDay: 22, goalSummary: 'Unit 30~32 학습 + 단어 Day 22' },
      { dayNumber: 23, title: '핵심 전치사 지도', focus: 'at, on, in 시간과 장소의 이미지화', chapterId: 'chapter-09', unitId: 'unit-33', vocabDay: 23, goalSummary: 'Unit 33~35 학습 + 단어 Day 23' },
      { dayNumber: 24, title: '접속사로 문장 합치기', focus: '명사절 that vs 부사절 because, although', chapterId: 'chapter-10', unitId: 'unit-36', vocabDay: 24, goalSummary: 'Unit 36~38 학습 + 단어 Day 24' },
      { dayNumber: 25, title: '관계대명사의 기본', focus: '사람 who, 사물 which, 만능 that', chapterId: 'chapter-11', unitId: 'unit-39', vocabDay: 25, goalSummary: 'Unit 39~40 학습 + 단어 Day 25' },
      { dayNumber: 26, title: '관계부사 (when, where, why, how)', focus: '전치사+관계대명사를 깔끔한 부사로', chapterId: 'chapter-11', unitId: 'unit-41', vocabDay: 26, goalSummary: 'Unit 41 학습 + 단어 Day 26' },
      { dayNumber: 27, title: '비교구문 마스터', focus: 'as~as 원급, 비교급 than, the 최상급', chapterId: 'chapter-13', unitId: 'unit-45', vocabDay: 27, goalSummary: 'Unit 42~47 학습 + 단어 Day 27' },
      { dayNumber: 28, title: '특수구문 (도치·강조) & 최종 완주', focus: '강조하고 싶은 말을 앞으로 끄집어내는 도치', chapterId: 'chapter-14', unitId: 'unit-48', vocabDay: 28, goalSummary: 'Unit 48~50 학습 + 전과정 졸업!' }
    ]
  },

  // 3. 8주 기초탄탄 여유 플랜 (56일 완주 - 하루 1유닛 + 단어 1 Day, 복습일 포함)
  {
    id: '8weeks',
    title: '8주 기초탄탄 힐링 플랜',
    subtitle: '하루 15분! 영어 트라우마가 있어도 절대 지치지 않는 초보자 힐링 코스',
    badge: '기초 케어',
    targetDaily: '하루 1개 유닛 + 영단어 30개 (1 Day)',
    description: '서두르지 않고 56일 동안 하루에 단 하나의 문법 유닛과 30개의 단어만 꾸준히 소화하며 영어 자신감을 세웁니다.',
    days: [
      { dayNumber: 1, title: '1형식 문장', focus: 'S + V', chapterId: 'chapter-01', unitId: 'unit-01', vocabDay: 1, goalSummary: 'Unit 01 학습 + 단어 Day 1' },
      { dayNumber: 2, title: '2형식 문장', focus: 'S + V + C', chapterId: 'chapter-01', unitId: 'unit-02', vocabDay: 2, goalSummary: 'Unit 02 학습 + 단어 Day 2' },
      { dayNumber: 3, title: '3형식 문장', focus: 'S + V + O', chapterId: 'chapter-01', unitId: 'unit-03', vocabDay: 3, goalSummary: 'Unit 03 학습 + 단어 Day 3' },
      { dayNumber: 4, title: '4형식 문장', focus: 'S + V + I.O + D.O', chapterId: 'chapter-01', unitId: 'unit-04', vocabDay: 3, goalSummary: 'Unit 04 학습 + 단어 Day 3' },
      { dayNumber: 5, title: '5형식 문장', focus: 'S + V + O + O.C', chapterId: 'chapter-01', unitId: 'unit-05', vocabDay: 4, goalSummary: 'Unit 05 학습 + 단어 Day 4' },
      { dayNumber: 6, title: '현재시제와 진행형', focus: '동사원형 / be + V-ing', chapterId: 'chapter-02', unitId: 'unit-06', vocabDay: 5, goalSummary: 'Unit 06 학습 + 단어 Day 5' },
      { dayNumber: 7, title: '과거시제와 진행형', focus: '동사과거형 / was,were + V-ing', chapterId: 'chapter-02', unitId: 'unit-07', vocabDay: 5, goalSummary: 'Unit 07 학습 + 단어 Day 5' },
      { dayNumber: 8, title: '미래시제', focus: 'will / be going to', chapterId: 'chapter-02', unitId: 'unit-08', vocabDay: 6, goalSummary: 'Unit 08 학습 + 단어 Day 6' },
      { dayNumber: 9, title: '현재완료', focus: 'have/has + p.p.', chapterId: 'chapter-02', unitId: 'unit-09', vocabDay: 7, goalSummary: 'Unit 09 학습 + 단어 Day 7' },
      { dayNumber: 10, title: '과거완료와 완료진행', focus: 'had + p.p. / have been V-ing', chapterId: 'chapter-02', unitId: 'unit-10', vocabDay: 8, goalSummary: 'Unit 10 학습 + 단어 Day 8' },
      { dayNumber: 11, title: 'can / could', focus: '능력·가능·허가·요청', chapterId: 'chapter-03', unitId: 'unit-11', vocabDay: 8, goalSummary: 'Unit 11 학습 + 단어 Day 8' },
      { dayNumber: 12, title: 'may / might', focus: '불확실한 추측·허가', chapterId: 'chapter-03', unitId: 'unit-12', vocabDay: 9, goalSummary: 'Unit 12 학습 + 단어 Day 9' },
      { dayNumber: 13, title: 'must / have to', focus: '강한 의무·확신', chapterId: 'chapter-03', unitId: 'unit-13', vocabDay: 10, goalSummary: 'Unit 13 학습 + 단어 Day 10' },
      { dayNumber: 14, title: 'should / had better', focus: '권고·충고·당위', chapterId: 'chapter-03', unitId: 'unit-14', vocabDay: 10, goalSummary: 'Unit 14 학습 + 단어 Day 10' },
      { dayNumber: 15, title: '조동사 + have p.p.', focus: '과거 일에 대한 후회·추측', chapterId: 'chapter-03', unitId: 'unit-15', vocabDay: 11, goalSummary: 'Unit 15 학습 + 단어 Day 11' },
      { dayNumber: 16, title: '수동태의 기본 개념', focus: 'be + p.p. (+ by 행위자)', chapterId: 'chapter-04', unitId: 'unit-16', vocabDay: 12, goalSummary: 'Unit 16 학습 + 단어 Day 12' },
      { dayNumber: 17, title: '시제별 수동태 & 조동사 수동태', focus: '진행형/완료형/조동사 + be p.p.', chapterId: 'chapter-04', unitId: 'unit-17', vocabDay: 13, goalSummary: 'Unit 17 학습 + 단어 Day 13' },
      { dayNumber: 18, title: '4·5형식의 수동태', focus: '간접/직접 목적어 수동태 & 보어 유지', chapterId: 'chapter-04', unitId: 'unit-18', vocabDay: 13, goalSummary: 'Unit 18 학습 + 단어 Day 13' },
      { dayNumber: 19, title: '주의해야 할 수동태와 관용표현', focus: 'by 이외의 전치사를 쓰는 수동태', chapterId: 'chapter-04', unitId: 'unit-19', vocabDay: 14, goalSummary: 'Unit 19 학습 + 단어 Day 14' },
      { dayNumber: 20, title: '명사적 용법', focus: '주어·목적어·보어 (~하는 것)', chapterId: 'chapter-05', unitId: 'unit-20', vocabDay: 15, goalSummary: 'Unit 20 학습 + 단어 Day 15' },
      { dayNumber: 21, title: '형용사적 용법', focus: '명사 수식 (~할 명사)', chapterId: 'chapter-05', unitId: 'unit-21', vocabDay: 15, goalSummary: 'Unit 21 학습 + 단어 Day 15' },
      { dayNumber: 22, title: '부사적 용법', focus: '목적·원인·결과 (~하기 위해)', chapterId: 'chapter-05', unitId: 'unit-22', vocabDay: 16, goalSummary: 'Unit 22 학습 + 단어 Day 16' },
      { dayNumber: 23, title: '의미상 주어와 주요 구문', focus: 'for/of 목적격, too...to, enough to', chapterId: 'chapter-05', unitId: 'unit-23', vocabDay: 17, goalSummary: 'Unit 23 학습 + 단어 Day 17' },
      { dayNumber: 24, title: '동명사의 역할', focus: '주어·목적어·보어·전치사의 목적어', chapterId: 'chapter-06', unitId: 'unit-24', vocabDay: 18, goalSummary: 'Unit 24 학습 + 단어 Day 18' },
      { dayNumber: 25, title: '동명사 vs to부정사', focus: '목적어로 둘 다/하나만 취하는 동사', chapterId: 'chapter-06', unitId: 'unit-25', vocabDay: 18, goalSummary: 'Unit 25 학습 + 단어 Day 18' },
      { dayNumber: 26, title: '동명사 필수 관용 표현', focus: 'look forward to -ing, be busy -ing 등', chapterId: 'chapter-06', unitId: 'unit-26', vocabDay: 19, goalSummary: 'Unit 26 학습 + 단어 Day 19' },
      { dayNumber: 27, title: '현재분사 vs 과거분사', focus: 'V-ing (능동·진행) vs p.p. (수동·완료)', chapterId: 'chapter-07', unitId: 'unit-27', vocabDay: 20, goalSummary: 'Unit 27 학습 + 단어 Day 20' },
      { dayNumber: 28, title: '감정을 나타내는 분사', focus: '사람(p.p.) vs 사물·원인(V-ing)', chapterId: 'chapter-07', unitId: 'unit-28', vocabDay: 20, goalSummary: 'Unit 28 학습 + 단어 Day 20' },
      { dayNumber: 29, title: '분사구문의 기본과 변형', focus: '접속사+주어 생략 후 V-ing', chapterId: 'chapter-07', unitId: 'unit-29', vocabDay: 21, goalSummary: 'Unit 29 학습 + 단어 Day 21' },
      { dayNumber: 30, title: '가정법 과거', focus: 'If + S + 과거동사, S + would/could + 동원', chapterId: 'chapter-08', unitId: 'unit-30', vocabDay: 22, goalSummary: 'Unit 30 학습 + 단어 Day 22' },
      { dayNumber: 31, title: '가정법 과거완료', focus: 'If + S + had p.p., S + would have p.p.', chapterId: 'chapter-08', unitId: 'unit-31', vocabDay: 23, goalSummary: 'Unit 31 학습 + 단어 Day 23' },
      { dayNumber: 32, title: 'I wish & as if 가정법', focus: 'I wish + 가정법 / as if + 가정법', chapterId: 'chapter-08', unitId: 'unit-32', vocabDay: 23, goalSummary: 'Unit 32 학습 + 단어 Day 23' },
      { dayNumber: 33, title: '시간의 전치사', focus: 'at, on, in, for, during, by, until', chapterId: 'chapter-09', unitId: 'unit-33', vocabDay: 24, goalSummary: 'Unit 33 학습 + 단어 Day 24' },
      { dayNumber: 34, title: '장소와 위치의 전치사', focus: 'at, on, in, under, over, between', chapterId: 'chapter-09', unitId: 'unit-34', vocabDay: 25, goalSummary: 'Unit 34 학습 + 단어 Day 25' },
      { dayNumber: 35, title: '방향과 기타 핵심 전치사', focus: 'to, toward, into, out of, with, without', chapterId: 'chapter-09', unitId: 'unit-35', vocabDay: 25, goalSummary: 'Unit 35 학습 + 단어 Day 25' },
      { dayNumber: 36, title: '등위접속사와 상관접속사', focus: 'and, but, or, so / both A and B 등', chapterId: 'chapter-10', unitId: 'unit-36', vocabDay: 26, goalSummary: 'Unit 36 학습 + 단어 Day 26' },
      { dayNumber: 37, title: '명사절 접속사', focus: 'that, whether, if, 의문사절', chapterId: 'chapter-10', unitId: 'unit-37', vocabDay: 27, goalSummary: 'Unit 37 학습 + 단어 Day 27' },
      { dayNumber: 38, title: '부사절 접속사', focus: '시간, 이유, 조건, 양보 부사절', chapterId: 'chapter-10', unitId: 'unit-38', vocabDay: 28, goalSummary: 'Unit 38 학습 + 단어 Day 28' },
      { dayNumber: 39, title: '관계대명사의 기본과 격', focus: 'who, which, that (주격·목적격·소유격)', chapterId: 'chapter-11', unitId: 'unit-39', vocabDay: 28, goalSummary: 'Unit 39 학습 + 단어 Day 28' },
      { dayNumber: 40, title: '관계대명사 what과 생략', focus: '선행사를 포함하는 what / 목적격 생략', chapterId: 'chapter-11', unitId: 'unit-40', vocabDay: 29, goalSummary: 'Unit 40 학습 + 단어 Day 29' },
      { dayNumber: 41, title: '관계부사', focus: 'when, where, why, how', chapterId: 'chapter-11', unitId: 'unit-41', vocabDay: 30, goalSummary: 'Unit 41 학습 + 단어 Day 30' },
      { dayNumber: 42, title: '명사의 종류와 복수형', focus: '셀 수 있는 명사 vs 셀 수 없는 명사', chapterId: 'chapter-12', unitId: 'unit-42', vocabDay: 30, goalSummary: 'Unit 42 학습 + 단어 Day 30' },
      { dayNumber: 43, title: '대명사와 재귀대명사', focus: '인칭대명사, 재귀대명사 (-self), 부정대명사', chapterId: 'chapter-12', unitId: 'unit-43', vocabDay: 31, goalSummary: 'Unit 43 학습 + 단어 Day 31' },
      { dayNumber: 44, title: '관사와 수량 형용사', focus: 'a/an vs the / many, much, few, little', chapterId: 'chapter-12', unitId: 'unit-44', vocabDay: 32, goalSummary: 'Unit 44 학습 + 단어 Day 32' },
      { dayNumber: 45, title: '형용사와 부사의 역할', focus: '명사 수식·보어(형) vs 동사·형·부 수식(부)', chapterId: 'chapter-13', unitId: 'unit-45', vocabDay: 33, goalSummary: 'Unit 45 학습 + 단어 Day 33' },
      { dayNumber: 46, title: '원급과 비교급 구문', focus: 'as ~ as 원급 / 비교급 + than', chapterId: 'chapter-13', unitId: 'unit-46', vocabDay: 33, goalSummary: 'Unit 46 학습 + 단어 Day 33' },
      { dayNumber: 47, title: '최상급과 주요 비교 표현', focus: 'the + 최상급 / the 비교급, the 비교급', chapterId: 'chapter-13', unitId: 'unit-47', vocabDay: 34, goalSummary: 'Unit 47 학습 + 단어 Day 34' },
      { dayNumber: 48, title: '도치 구문', focus: '부정어구/장소부사구 도치 (V + S)', chapterId: 'chapter-14', unitId: 'unit-48', vocabDay: 35, goalSummary: 'Unit 48 학습 + 단어 Day 35' },
      { dayNumber: 49, title: '강조 구문', focus: 'It is ~ that 강조구문 & do 강조', chapterId: 'chapter-14', unitId: 'unit-49', vocabDay: 35, goalSummary: 'Unit 49 학습 + 단어 Day 35' },
      { dayNumber: 50, title: '생략과 부정 구문', focus: '반복 생략 & 부분부정 vs 전체부정', chapterId: 'chapter-14', unitId: 'unit-50', vocabDay: 36, goalSummary: 'Unit 50 학습 + 단어 Day 36' },
      { dayNumber: 51, title: '1~2주차 복습: 문장의 형식', focus: '1~5형식 문장 뼈대 총정리', chapterId: 'chapter-01', unitId: 'unit-01', vocabDay: 36, goalSummary: '복습 + 단어 Day 36' },
      { dayNumber: 52, title: '3~4주차 복습: 시제와 조동사', focus: '시제, 완료, 조동사 총정리', chapterId: 'chapter-02', unitId: 'unit-06', vocabDay: 37, goalSummary: '복습 + 단어 Day 37' },
      { dayNumber: 53, title: '5주차 복습: 수동태', focus: 'be + p.p. 수동태 총정리', chapterId: 'chapter-04', unitId: 'unit-16', vocabDay: 38, goalSummary: '복습 + 단어 Day 38' },
      { dayNumber: 54, title: '6주차 복습: 준동사', focus: 'to부정사 vs 동명사 총정리', chapterId: 'chapter-06', unitId: 'unit-24', vocabDay: 39, goalSummary: '복습 + 단어 Day 39' },
      { dayNumber: 55, title: '7주차 복습: 전치사, 접속사, 관계사', focus: '문장을 잇고 늘리는 표현 총정리', chapterId: 'chapter-11', unitId: 'unit-39', vocabDay: 40, goalSummary: '복습 + 단어 Day 40' },
      { dayNumber: 56, title: '8주차 최종 총정리', focus: '특수구문까지 전체 문법 총정리', chapterId: 'chapter-14', unitId: 'unit-48', vocabDay: 40, goalSummary: '복습 + 단어 Day 40' }
    ]
  }
];
