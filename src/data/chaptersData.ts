export interface ChapterMeta {
  id: string;
  chapterNumber: number;
  title: string;
  part: string;
  isReady: boolean;
  units: {
    id: string;
    unitNumber: number;
    title: string;
    pattern: string;
  }[];
}

export const bookSyllabus: ChapterMeta[] = [
  {
    id: 'chapter-01',
    chapterNumber: 1,
    title: '문장의 형식',
    part: 'PART 1 문장의 핵심, 동사',
    isReady: true,
    units: [
      { id: 'unit-01', unitNumber: 1, title: '1형식 문장', pattern: 'S + V' },
      { id: 'unit-02', unitNumber: 2, title: '2형식 문장', pattern: 'S + V + C' },
      { id: 'unit-03', unitNumber: 3, title: '3형식 문장', pattern: 'S + V + O' },
      { id: 'unit-04', unitNumber: 4, title: '4형식 문장', pattern: 'S + V + I.O + D.O' },
      { id: 'unit-05', unitNumber: 5, title: '5형식 문장', pattern: 'S + V + O + O.C' }
    ]
  },
  {
    id: 'chapter-02',
    chapterNumber: 2,
    title: '시제',
    part: 'PART 1 문장의 핵심, 동사',
    isReady: true,
    units: [
      { id: 'unit-06', unitNumber: 6, title: '현재시제와 진행형', pattern: '동사원형 / be + V-ing' },
      { id: 'unit-07', unitNumber: 7, title: '과거시제와 진행형', pattern: '동사과거형 / was,were + V-ing' },
      { id: 'unit-08', unitNumber: 8, title: '미래시제', pattern: 'will / be going to' },
      { id: 'unit-09', unitNumber: 9, title: '현재완료', pattern: 'have/has + p.p.' },
      { id: 'unit-10', unitNumber: 10, title: '과거완료와 완료진행', pattern: 'had + p.p. / have been V-ing' }
    ]
  },
  {
    id: 'chapter-03',
    chapterNumber: 3,
    title: '조동사',
    part: 'PART 2 동사의 의미 확장',
    isReady: true,
    units: [
      { id: 'unit-11', unitNumber: 11, title: 'can / could', pattern: '능력·가능·허가·요청' },
      { id: 'unit-12', unitNumber: 12, title: 'may / might', pattern: '불확실한 추측·허가' },
      { id: 'unit-13', unitNumber: 13, title: 'must / have to', pattern: '강한 의무·확신' },
      { id: 'unit-14', unitNumber: 14, title: 'should / had better', pattern: '권고·충고·당위' },
      { id: 'unit-15', unitNumber: 15, title: '조동사 + have p.p.', pattern: '과거 일에 대한 후회·추측' }
    ]
  },
  {
    id: 'chapter-04',
    chapterNumber: 4,
    title: '수동태',
    part: 'PART 2 동사의 의미 확장',
    isReady: true,
    units: [
      { id: 'unit-16', unitNumber: 16, title: '수동태의 기본 개념', pattern: 'be + p.p. (+ by 행위자)' },
      { id: 'unit-17', unitNumber: 17, title: '시제별 수동태 & 조동사 수동태', pattern: '진행형/완료형/조동사 + be p.p.' },
      { id: 'unit-18', unitNumber: 18, title: '4·5형식의 수동태', pattern: '간접/직접 목적어 수동태 & 보어 유지' },
      { id: 'unit-19', unitNumber: 19, title: '주의해야 할 수동태와 관용표현', pattern: 'by 이외의 전치사를 쓰는 수동태' }
    ]
  },
  {
    id: 'chapter-05',
    chapterNumber: 5,
    title: 'to부정사',
    part: 'PART 3 동사의 변신, 준동사',
    isReady: true,
    units: [
      { id: 'unit-20', unitNumber: 20, title: '명사적 용법', pattern: '주어·목적어·보어 (~하는 것)' },
      { id: 'unit-21', unitNumber: 21, title: '형용사적 용법', pattern: '명사 수식 (~할 명사)' },
      { id: 'unit-22', unitNumber: 22, title: '부사적 용법', pattern: '목적·원인·결과 (~하기 위해)' },
      { id: 'unit-23', unitNumber: 23, title: '의미상 주어와 주요 구문', pattern: 'for/of 목적격, too...to, enough to' }
    ]
  },
  {
    id: 'chapter-06',
    chapterNumber: 6,
    title: '동명사',
    part: 'PART 3 동사의 변신, 준동사',
    isReady: true,
    units: [
      { id: 'unit-24', unitNumber: 24, title: '동명사의 역할', pattern: '주어·목적어·보어·전치사의 목적어' },
      { id: 'unit-25', unitNumber: 25, title: '동명사 vs to부정사', pattern: '목적어로 둘 다/하나만 취하는 동사' },
      { id: 'unit-26', unitNumber: 26, title: '동명사 필수 관용 표현', pattern: 'look forward to -ing, be busy -ing 등' }
    ]
  },
  {
    id: 'chapter-07',
    chapterNumber: 7,
    title: '분사',
    part: 'PART 3 동사의 변신, 준동사',
    isReady: true,
    units: [
      { id: 'unit-27', unitNumber: 27, title: '현재분사 vs 과거분사', pattern: 'V-ing (능동·진행) vs p.p. (수동·완료)' },
      { id: 'unit-28', unitNumber: 28, title: '감정을 나타내는 분사', pattern: '사람(p.p.) vs 사물·원인(V-ing)' },
      { id: 'unit-29', unitNumber: 29, title: '분사구문의 기본과 변형', pattern: '접속사+주어 생략 후 V-ing' }
    ]
  },
  {
    id: 'chapter-08',
    chapterNumber: 8,
    title: '가정법',
    part: 'PART 2 동사의 의미 확장',
    isReady: true,
    units: [
      { id: 'unit-30', unitNumber: 30, title: '가정법 과거', pattern: 'If + S + 과거동사, S + would/could + 동원' },
      { id: 'unit-31', unitNumber: 31, title: '가정법 과거완료', pattern: 'If + S + had p.p., S + would have p.p.' },
      { id: 'unit-32', unitNumber: 32, title: 'I wish & as if 가정법', pattern: 'I wish + 가정법 / as if + 가정법' }
    ]
  },
  {
    id: 'chapter-09',
    chapterNumber: 9,
    title: '전치사',
    part: 'PART 4 품사와 문장의 연결',
    isReady: true,
    units: [
      { id: 'unit-33', unitNumber: 33, title: '시간의 전치사', pattern: 'at, on, in, for, during, by, until' },
      { id: 'unit-34', unitNumber: 34, title: '장소와 위치의 전치사', pattern: 'at, on, in, under, over, between' },
      { id: 'unit-35', unitNumber: 35, title: '방향과 기타 핵심 전치사', pattern: 'to, toward, into, out of, with, without' }
    ]
  },
  {
    id: 'chapter-10',
    chapterNumber: 10,
    title: '접속사',
    part: 'PART 4 품사와 문장의 연결',
    isReady: true,
    units: [
      { id: 'unit-36', unitNumber: 36, title: '등위접속사와 상관접속사', pattern: 'and, but, or, so / both A and B 등' },
      { id: 'unit-37', unitNumber: 37, title: '명사절 접속사', pattern: 'that, whether, if, 의문사절' },
      { id: 'unit-38', unitNumber: 38, title: '부사절 접속사', pattern: '시간, 이유, 조건, 양보 부사절' }
    ]
  },
  {
    id: 'chapter-11',
    chapterNumber: 11,
    title: '관계사',
    part: 'PART 4 품사와 문장의 연결',
    isReady: true,
    units: [
      { id: 'unit-39', unitNumber: 39, title: '관계대명사의 기본과 격', pattern: 'who, which, that (주격·목적격·소유격)' },
      { id: 'unit-40', unitNumber: 40, title: '관계대명사 what과 생략', pattern: '선행사를 포함하는 what / 목적격 생략' },
      { id: 'unit-41', unitNumber: 41, title: '관계부사', pattern: 'when, where, why, how' }
    ]
  },
  {
    id: 'chapter-12',
    chapterNumber: 12,
    title: '명사, 대명사, 관사',
    part: 'PART 5 문장을 채우는 필수 요소',
    isReady: true,
    units: [
      { id: 'unit-42', unitNumber: 42, title: '명사의 종류와 복수형', pattern: '셀 수 있는 명사 vs 셀 수 없는 명사' },
      { id: 'unit-43', unitNumber: 43, title: '대명사와 재귀대명사', pattern: '인칭대명사, 재귀대명사 (-self), 부정대명사' },
      { id: 'unit-44', unitNumber: 44, title: '관사와 수량 형용사', pattern: 'a/an vs the / many, much, few, little' }
    ]
  },
  {
    id: 'chapter-13',
    chapterNumber: 13,
    title: '형용사, 부사, 비교',
    part: 'PART 5 문장을 채우는 필수 요소',
    isReady: true,
    units: [
      { id: 'unit-45', unitNumber: 45, title: '형용사와 부사의 역할', pattern: '명사 수식·보어(형) vs 동사·형·부 수식(부)' },
      { id: 'unit-46', unitNumber: 46, title: '원급과 비교급 구문', pattern: 'as ~ as 원급 / 비교급 + than' },
      { id: 'unit-47', unitNumber: 47, title: '최상급과 주요 비교 표현', pattern: 'the + 최상급 / the 비교급, the 비교급' }
    ]
  },
  {
    id: 'chapter-14',
    chapterNumber: 14,
    title: '특수구문 (도치·강조·생략)',
    part: 'PART 5 문장을 채우는 필수 요소',
    isReady: true,
    units: [
      { id: 'unit-48', unitNumber: 48, title: '도치 구문', pattern: '부정어구/장소부사구 도치 (V + S)' },
      { id: 'unit-49', unitNumber: 49, title: '강조 구문', pattern: 'It is ~ that 강조구문 & do 강조' },
      { id: 'unit-50', unitNumber: 50, title: '생략과 부정 구문', pattern: '반복 생략 & 부분부정 vs 전체부정' }
    ]
  }
];
