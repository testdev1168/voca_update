# 프로젝트 구조 및 아키텍처 (ARCHITECTURE.md)

## 1. 디렉터리 구조 (Folder Structure - 예정)

```plaintext
English/
├── GEMINI.md                    # 기술 스택 및 개발 원칙
├── SPEC.md                      # 서비스 기능 명세서
├── TODO.md                      # 단계별 구현 체크리스트
├── ARCHITECTURE.md              # 아키텍처 및 폴더 구조
├── 학습책/                      # 원본 교재 PDF (챕터 1~5, 답지)
└── src/                         # (초기화 후 구성 예정)
    ├── assets/                  # 정적 리소스
    ├── components/              # 재사용 UI 컴포넌트
    │   ├── common/              # Header, Layout 등 공통 컴포넌트
    │   ├── chapter/             # 챕터 선택 그리드, 챕터 카드
    │   ├── study/               # 문장 학습 카드, TTS 음성 버튼
    │   └── quiz/                # 퀴즈 풀이 및 답지 피드백 뷰
    ├── data/                    # PDF에서 추출/가공된 챕터별 학습 JSON 데이터
    │   ├── chapter1.json
    │   ├── chapter2.json
    │   └── ...
    ├── hooks/                   # useSpeech(TTS 음성 제어), useBookmark 등
    └── types/                   # 학습 데이터 및 상태 TypeScript 타입 정의
```

---

## 2. 주요 모듈 및 파일 역할

| 파일 / 폴더 | 역할 설명 |
| :--- | :--- |
| `src/data/chapter*.json` | PDF에서 가공한 챕터별 문법 핵심, 예문, 퀴즈, 정답 데이터 |
| `src/hooks/useSpeech.ts` | 브라우저 Web Speech API를 활용한 원클릭 발음 재생 및 속도 제어 |
| `src/components/chapter/` | 사용자가 원하는 챕터(1~5)를 한눈에 보고 선택할 수 있는 네비게이션 |
| `src/components/study/` | 문장 카드와 발음 청취 버튼이 결합된 핵심 학습 화면 |
| `src/components/quiz/` | 챕터별 연습문제 인터랙티브 퀴즈 및 자동 채점/답지 확인 |
