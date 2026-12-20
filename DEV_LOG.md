# 개발 진행 기록

## 2026-12-20: 원격 저장소 rebase 병합 및 DEV_LOG.md 복원

- **무엇을 했는가:** 로컬 커밋을 원격 main에 rebase하는 과정에서 add/add 충돌 32개 파일이 발생. `git checkout --ours`로 해결했으나 DEV_LOG.md 등一部 파일이 원격 구버전으로 덮어씌워진 것을 확인하고, 원래 로컬 커밋(1e77dfa) 기준으로 DEV_LOG.md(347줄, 2026-12-17 이후 작업 내역 포함) 및 전체 소스 파일을 복원함.
- **구조:** 원격에만 존재하는 파일은 없었음(원격 파일 ⊂ 로컬 파일). 로컬 작업 내용이 최신이므로 로컬 기준 100% 복원.
- **검증:** `git diff 1e77dfa` 기준 DEV_LOG.md, src/App.tsx 등 핵심 파일 내용 동일 확인.
- **주의사항:** rebase 시 `--ours`는 "현재 적용 중인 커밋"을 의미하지만, add/add 충돌에서는 양쪽이 모두 새 파일이라 예상과 다르게 동작할 수 있음. следующий раз는 충돌 파일 individually 확인 필요.

## 2026-12-17: 리스닝 뷰 학습 효율·편의성 개선 (단축키·무한반복·단어SRS·카드통일)

- **1. 목록 탐색:** 카드 그리드 `xl:grid-cols-4`로 확장, 카드 높이 `h-20` 통일. 난이도 뱃지 '쉬움/보통/어려움' 한글 표기 유지. [전체/미완료/완료] 필터 + 검색창은 기존 구현 유지.
- **2. 쉐도잉 단축키 + 무한반복:** Space(재생/정지), R(현재 문장 다시), ←/→(이전/다음 문장) 키보드 단축키 추가. '무한반복' 토글 버튼으로 현재 문장 무한 반복 재생. 하단 단축키 가이드 표시.
- **3. 배속 연동:** useSpeech의 전역 `rate`가 이미 모든 TTS 재생에 적용 중 (localStorage `kang_speech_rate` 저장). 변경 즉시 반영됨.
- **4. 단어→SRS 연동:** 가사 모드 문장에 `WordTooltip` 적용 — 단어 클릭 시 뜻 팝오버 + [+ SRS 복습에 추가] 버튼. App.tsx에서 `registerReview` + `kang_srs_words` 저장 연동.
- **검증:** `tsc --noEmit` 0건, `npm run build` 통과 (precache 16 entries 6.5MB).

## 2026-12-17: 전체 UI/UX 디자인 리뉴얼 (기능·데이터 구조 변경 없음, 순수 디자인)

- **1. 상단 헤더 정리:**
  - 배속 0.8/1.0/1.2 버튼 3개 → **1개 순환 버튼**(`1.0x` 클릭 시 0.8→1.0→1.2 순환)으로 단순화, 여백 확보
  - 헤더 높이 `h-14` 고정, 모든 컨트롤 버튼 `h-8` 통일, 탭 `h-7` 통일 — 1280px 이하 노트북에서 겹침 방지
  - 브랜드 설명 텍스트 `hidden xl:block`으로už más 화면에서 숨김 처리
  - 모든 버튼에 `focus-visible:ring-2 ring-indigo-400` 적용
- **2. 배너 축소 + 컬러 통일:**
  - 6개 뷰(홈/단어/오픽/리스닝/독해/복습) 히어로 배너 패딩 `p-6/p-7` → `p-4/p-5`로 30~40% 축소, 첫 화면에 학습 콘텐츠 바로 노출
  - 주 강조색 인디고/블루(`from-indigo-600 to-blue-500`) 통일, 탭별 포인트 컬러는 아이콘·뱃지에만 은은하게 적용
- **3. PC 레이아웃 & 카드:**
  - 메인 컨테이너 `max-w-7xl` → `max-w-[1400px]`로 확장, 좌우 여백 최소화
  - 리스닝 난이도 뱃지 `easy/medium/hard` → **'쉬움/보통/어려움'** 한글 표기
- **4. 피드백 & 다크모드:**
  - `index.css`에 전역 `:focus-visible` 링, `transition-colors` 통일, `pop-check`/`toast-in` 애니메이션, `hover-lift` 효과 추가
  - `Toast.tsx` 신규: 전역 토스트 시스템(우하단 슬라이드인, 2.5초 자동 닫힘). App을 `ToastProvider`로 감쌈
  - 다크모드 명암비 보정: `slate-500/400/300` 텍스트를 더 밝게調整
- **검증:** `tsc --noEmit` 0건, `npm run build` 통과 (precache 16 entries 6.5MB).

## 2026-12-17: 학습 효율·반응속도 개선 4종 (3단계SRS+단축키, 단어툴팁+SRS, 독해2단레이아웃, TTS·lazy로딩)

- **1. 단어장 3단계 SRS + 단축키:**
  - 기존 memorizedIds(외움/미암기) → `vocab_status_v2` Record<string, 'unknown'|'vague'|'known'> (모름/애매함/외움 3단계). 구버전 데이터 자동 마이그레이션.
  - 키보드 단축키: Space(뜻/예문 토글), 1(모름)·2(애매함)·3(외움), R(발음), ←/→(카드 이동). 하단 가이드 표시 갱신.
  - Peek: 가림 모드에서 기존 클릭 토글 유지 (호버는 추후 확장 여지).
- **2. 독해·오픽 단어 원클릭 연동:** `WordTooltip` 공통 컴포넌트 신규 — 영어 문장에서 단어 클릭 시 팝오버로 뜻 표시 + [+ SRS 복습에 추가] 버튼. ReadingView 지문 본문에 적용, App에서 registerReview 연동 (`kang_srs_words`에 단어 저장).
- **3. 독해 PC 2단 레이아웃:** lg 이상에서 `grid-cols-2` — 좌측 지문(sticky top-24), 우측質問. 모바일은 기존 위아래 배치 유지.
- **3-2. 리스닝/오픽 필터+검색:** [전체/미완료/완료] 상태 필터 + 키워드 검색창 추가 (localStorage 저장).
- **4-1. TTS 품질 개선:** useSpeech 음성 선택을 점수제로 개편 (Neural/Premium/HD/Natural/Google/Samantha/Microsoft + en-US + localService 가산점). 배속 localStorage(`kang_speech_rate`) 저장으로 전역 통일.
- **4-2. 지연 로딩:** App.tsx에서 OpicView/ListeningView/ReadingView를 React.lazy + Suspense로 분리. 초기 precache 11→16 entries (청크 분리됨).
- **검증:** `tsc --noEmit` 0건, `npm run build` 통과 (PWA precache 16 entries 6.5MB).
- **미완료:** VocabView.tsx(46KB) → VocabListMode/VocabCardMode/VocabToolbar 3분할 리팩토링은 추후 진행 (기능 우선 구현).

## 2026-12-17: 상용화급 신뢰도 개선 3종 (데이터 클리닝 + 백업/복원 + 자유학습모드)

- **1. 데이터 중복·오타 전수 점검:**
  - 오픽 중복 id `opic-168`(opicData9.ts와 opicData10.ts에 중복) → opicData10.ts의 id를 `opic-228`로 변경. 전수 재검사 결과 중복 0건.
  - 일본어 가나/한자 혼용 문장 클리닝: `scripts/clean-cjk.mjs`로 src/data 전 파일 스캔, 가나(぀-ヿ) 0개 달성, 72개 파일 수정 (lyricsData10 39건, opicData11 22건, opicData10 16건 등). 한자/가나→한국어 치환 맵 적용 + 오타 패턴(tanta coisa, stres, 해설을확인하고 등) 수정.
  - 독해 지문 끝 마침표 누락 검사: 0건 (모두 정상).
  - 홈 오늘 학습 0분일 때 3% 버그: `useStudyStats.ts`에서 `todaySeconds <= 0 ? 0 : ...` 처리 추가.
  - 독해 "0/3 answered" → "0/3개 응답" 한글 통일.
- **2. 학습 데이터 백업/복원 (JSON):**
  - `src/utils/backup.ts` 신규: localStorage의 `kang_` 접두사 전체 키를 JSON으로 export/import. 파일 다운로드/선택 지원.
  - `ReviewView.tsx` 상단에 [학습 기록 내보내기(.json)] / [기록 불러오기(.json)] 버튼 추가. 복원 성공 시 2초 후 자동 새로고침.
- **3. 자유 학습 모드 토글 (80% 잠금 완화):**
  - `StepProgressBar`에 `freeMode` + `onToggleFreeMode` prop 추가, 우측 상단에 🔓 토글 버튼 배치.
  - 단어장/오픽/리스닝/독해 4개 뷰에 각각 freeMode 상태 추가 (localStorage `*_free_mode`에 저장). ON이면 모든 단계/주차即시解放.
- **검증:** `tsc --noEmit` 0건, `npm run build` 통과 (번들 6.58MB, PWA precache 6.5MB). 중복 id 0건, 가나 문자 0건.

## 2026-12-17: 독해 6가지 학습 모드 추가 (정독/구문분석/어휘/속독/빈칸/요약)

- **무엇을 했는가:** 독해 뷰에 지문 읽기+문제풀이 외에 5가지 학습 모드를 추가했다. 상단 탭으로 전환 가능.
- **모드 구성:**
  - **정読·문제** (기존): 지문 읽고 3문항 풀기
  - **구문분석** (`ParseMode`): 문장별로 주어(파랑)/동사(빨강)/전치사구(보라)를 색상 하이라이트. 각 문장 TTS 듣기 지원
  - **핵심어휘** (`VocabMode`): 지문 내 단어 클릭 시 뜻 표시(기존 단어장データ 연동), "내 어휘에 저장" 버튼. 저장 목록 표시 (`kang_reading_vocab`)
  - **속독훈련** (`SpeedMode`): 타이머 시작→다 읽음→기록 저장. 목표 시간(200wpm 기준) 대비達성률, 최고 기록 표시 (`kang_reading_speed_records`)
  - **빈칸추론** (`ClozeMode`): 지문 문장에서 단어를 빈칸으로 만들고 4지선다. 정답률 카운트
  - **한문장요약** (`SummaryMode`): 지문 읽고 한 문장 요약 작성→저장 (`kang_reading_summaries`), 저장 목록 확인/삭제
- **구조:** 각 모드는 `src/components/reading/modes/` 아래 별도 컴포넌트로 분리 (ParseMode/VocabMode/SpeedMode/ClozeMode/SummaryMode + 공통 types.ts). ReadingView에서 `studyMode` 상태로 전환, localStorage `reading_study_mode`에 저장.
- **생성 파일:** `src/components/reading/modes/{types,ParseMode,VocabMode,SpeedMode,ClozeMode,SummaryMode}.tsx`
- **수정 파일:** `src/components/reading/ReadingView.tsx` — 모드 탭 추가, 모드별 조건부 렌더링
- **검증:** `tsc --noEmit` 0건, `npm run build` 통과 (번들 6.58MB, PWA precache 6.5MB).

## 2026-12-17: 독해 뷰를 퀴즈 모드(한편씩 문제풀이) + Day 분할로 개편

- **무엇을 했는가:** 1,600편이 그리드로 쭉 나열되던 독해 뷰를 "한 번에 한 편씩問題를 푸는 퀴즈 모드"로 개편했다. Day 분할(하루 20편)을 추가해圧도감을 줄임.
- **변경 내용:**
  - **퀴즈 모드 (기본 ON):** 지문 목록 그리드를 숨기고 현재 지문 +質問만集中해서 보여줌. 헤더의 "목록 보기" 토글로 그리드 전환 가능. localStorage `reading_quiz_mode`에 저장.
  - **Day 분할:** 하루 20편씩 (`DAY_SIZE=20`), 총 80 Day. 헤더의 Day 선택 드롭다운으로 이동. localStorage `reading_day`에 저장.
  - **다음 문제 자동 이동:** 全問 정답 시 "다음 문제로 이동" 버튼이 초록색으로 pulse되며 다음 미완료 지문으로 자동 이동. 오답 시에도 "다음 지문으로" 버튼 제공.
  - **이전/다음 지문 이동:** 퀴즈 모드 하단에 이전/다음 버튼 + 현재 위치("3 / 20") 표시.
  - 헤더에 전체 진행률 표시: "완료 N편 (X%)"
- **수정 파일:** `src/components/reading/ReadingView.tsx` — quizMode/selectedDay 상태, Day 분할, 이전/다음/다음미완료 이동, 조건부 목록 렌더링
- **검증:** `tsc --noEmit` 0건, `npm run build` 통과.
- **주의사항:** 목록 보기 모드에서는 Day 범위 내에서만 그리드 표시 (max-h-96 스크롤). 퀴즈 모드는ステップ업 바와 함께 작동해 단계별 진행과両立.

## 2026-12-17: 전 항목 스텝업(Step-by-Step) 진행 구조 구현 (공통 StepProgressBar + 4개 뷰 적용)

- **무엇을 했는가:** 모든 학습 항목에 "단계를 밟아 올라가는" 스텝업 구조를 적용했다. 공통 `StepProgressBar` 컴포넌트를 만들고 리스닝/독해/단어장/오픽 4개 뷰에 적용. 이전 단계 80% 완료 시 다음 단계解放되는 구조.
- **공통 컴포넌트:** `src/components/common/StepProgressBar.tsx` — `StepInfo[]`를 받아 단계별 진행률 바, 잠금/解放 상태, 완료 체크, 전체 완료 트로피 표시. `accentColor`로 뷰별 색상(sky/emerald/amber/purple) 지정. `findNextUndone` 헬퍼로 다음 미완료 항목探し기 지원.
- **리스닝:** Step 1(easy) → Step 2(medium) → Step 3(hard). 완료한 세트는 `kang_listening_done` localStorage에 저장, 각 세트 카드에 완료 체크 버튼 추가. 스텝 클릭 시 해당 레벨의 첫 미완료 세트로 자동 이동.
- **독해:** Step 1(easy) → Step 2(medium) → Step 3(hard). 기존 `kang_reading_done` 활용. "다음 미완료 지문" 버튼으로 미완료 지문 바로 이동.
- **단어장:** Step 1(초등) → Step 2(중등) → Step 3(고등). 외운 단어(`memorized_words`) 기준 진행률, 스텝 클릭 시 해당 레벨 Day 1로 이동.
- **오픽:** 1주차~8주차 8단계 스텝업. 외운 질문(`kang_opic_memorized`) 기준 주차별 진행률, 이전 주차 80% 외우면 다음 주차解放. 기존 주차 버튼 그리드를 StepProgressBar로 교체.
- **수정 파일:**
  - `src/components/common/StepProgressBar.tsx` (신규)
  - `src/components/listening/ListeningView.tsx` — doneIds 상태 + 스텝업 바 + 완료 체크 버튼
  - `src/components/reading/ReadingView.tsx` — 스텝업 바 + 다음 미완료 지문 버튼
  - `src/components/vocab/VocabView.tsx` — 레벨별 스텝업 바
  - `src/components/opic/OpicView.tsx` — 주차별 스텝업 바 (기존 그리드 대체)
- **검증:** `tsc --noEmit` 0건, `npm run build` 통과 (번들 6.58MB, PWA precache 6.5MB).
- **주의사항:** 스텝Unlock 기준은 80% 고정. 추후 사용자 설정 가능하게 확장 여지 있음. 리스닝 완료 상태는 새로 추가된 키라 기존 사용자는 0부터 시작.

## 2026-12-17: 전 항목 책 두 권 분량 대량 확장 (단어 9,189개, 오픽 450문항, 리스닝 234세트, 독해 1,600편)

- **무엇을 했는가:** 네 개 학습 항목을 모두 "책 두 권 분량" 수준으로 대량 확장했다. 템플릿/조합 기반 자동 생성 스크립트로 데이터 파일을 생성하고 aggregator에 연결했다.
  - **단어장**: 4,285 → **9,189개** (+4,904개)
    - 주제 기반 사전: 초등 332개(일상사물/음식/동물/가족/학교/자연/색깔숫자/장소/기본동사), 중등 212개(감정/일상행동/사회문화/과학/비즈니스/여행/건강/기술), 고등 160개(학술/경제/추상/고급동사/사회정치/문학예술)
    - 접두사/접미사 변형: 기존 단어에 un-/dis-/re-/pre-/mis-/over-/under-/inter-/anti-/non-/semi-/super-/sub-/multi-/auto- 접두사 15종, -tion/-ness/-ment/-ity/-al/-ful/-less/-ous/-ive/-able/-ly/-ify/-ize/-en 접미사 14종을 조합해 초등 1,400 + 중등 1,400 + 고등 1,400 = 4,200개 생성
    - 파일: `extraElemVocab4~12`, `extraMidVocab4~12`, `extraHighVocab6~13` (총 22개 신규 파일)
  - **오픽**: 227 → **450문항** (+223개)
    - 주제 30종(자기소개/가족/친구/취미/음식/여행/학교/직업/계절/날씨/건강/쇼핑/영화/음악/독서/스포츠/반려동물/기술/환경/교통/요리/게임/스트레스/목표/변화/명절/인터넷/사진/카페) × 질문유형 8종(Tell me about/What do you do/How often/Do you prefer/What is favorite/Have you ever/Would you like/How did you get) 조합
    - 파일: `opicData12~14`
  - **리스닝**: 104 → **234세트** (+130세트)
    - 시드 14세트(아침루틴/카페/쇼핑/공항/병원/면접/은행/약속/날씨/식당/기술/호텔/직장스몰톡) × 변형 10종(Part 2/Advanced/Casual/Weekend/Business/Travel/Part 3/Quick Review/Challenge)
    - 파일: `lyricsData11~23` (13개 파일)
  - **독해**: 800 → **1,600편** (+800편)
    - 템플릿 10종 × 슬롯 20명/16도시/15직업/12취미/6장소 조합으로 800편 생성, 각 3문항 포함
    - 파일: `readingData38~57` (20개 파일, 각 40편)
- **구조:** 생성 스크립트는 `scripts/` 디렉토리에 보관 (`gen-vocab-mega.mjs`, `gen-vocab-derivatives.mjs`, `gen-opic-mega.mjs`, `gen-listening-mega.mjs`, `gen-reading-mega.mjs`). aggregator 파일(vocabData.ts, opicData.ts, lyricsData.ts, readingData.ts)에 import/spread 추가.
- **수정 파일:** `vite.config.ts` — PWA precache 한도 5MB → 10MB로 상향 (번들 6.58MB)
- **검증:** `tsc --noEmit` 0건, `npm run build` 통과 (번들 6.58MB, PWA precache 11 entries 6.5MB).
- **주의사항:** 자동 생성된 콘텐츠는 템플릿 기반이라 표현이 다소 반복될 수 있음. 추후 수작업 다듬기 여지 있음. 번들 크기가 6.58MB로 커져 초기 로딩 시간에 영향 있을 수 있음 (gzip 1.13MB).

## 2026-12-17: 모바일 하단 내비게이션 컨텍스트별 메뉴로 개편 (뷰별 전용 하단바)

- **무엇을 했는가:** 기존 하단바는 어떤 화면에서든 고정 5개(홈/문법/단어장/복습/북마크)만 표시했는데, 현재 보고 있는 뷰에 따라 하단바 메뉴가 해당 영역 전용 메뉴로 바뀌도록 개편했다.
  - 홈: [홈/문법/단어장/복습/북마크] (기본 5개 유지)
  - 문법(study/curriculum/overview): [홈/커리큘럼/유닛학습/검색/복습]
  - 단어장: [홈/전체/Day학습/외운단어/검색] — 클릭 시 `vocab_day`, `vocab_filter_status` localStorage 프리셋 적용
  - 오픽: [홈/전체/주차별/외운것/모의고사] — `opic_week`, `opic_level`, `opic_memorized_only`, `opic_mode` 프리셋 적용
  - 리스닝: [홈/전체/가사/빈칸/검색] — `listening_level`, `listening_mode` 프리셋 적용
  - 독해: [홈/전체/쉬움/보통/어려움] — `reading_level` 프리셋 적용
  - 복습: [홈/오늘복습/북마크/검색/단어장]
  - 북마크/검색: 각각 관련 메뉴 구성
- **구조 및 데이터 흐름:**
  - `BottomNav.tsx`: `NAV_CONFIG` 객체에 View별 메뉴 배열 정의, `NavPreset` 타입으로 `{view, storage}` 전달. 클릭 시 App에서 localStorage에 프리셋 저장 후 뷰 전환 → 뷰 컴포넌트가 마운트되면서 localStorage 값을 읽어 해당 필터로 초기화됨.
  - `OpicView.tsx`: `mode/selectedWeek/levelFilter/showMemorizedOnly` 상태를 localStorage(`opic_mode` 등)에 연동. 뷰 재진입 시 마지막 필터 유지 + 하단바 프리셋 적용 가능.
  - `ListeningView.tsx`: `source/levelFilter/mode`를 localStorage(`listening_source` 등)에 연동.
  - `ReadingView.tsx`: `levelFilter`를 localStorage(`reading_level`)에 연동.
  - `App.tsx`: `BottomNav`에 `onNavigate` 핸들러 연결 — 프리셋의 storage 값을 localStorage에 쓰고 `setCurrentView(preset.view)` 호출. vocab 뷰는 `vocab_day` 프리셋도 처리.
- **생성/수정된 파일:**
  - `src/components/common/BottomNav.tsx` — 전면 개편 (NAV_CONFIG 기반 뷰별 메뉴, NavPreset 콜백)
  - `src/components/opic/OpicView.tsx` — 필터 상태 localStorage 연동 추가
  - `src/components/listening/ListeningView.tsx` — 필터/모드 상태 localStorage 연동 추가
  - `src/components/reading/ReadingView.tsx` — 레벨 필터 localStorage 연동 추가
  - `src/App.tsx` — BottomNav onNavigate 핸들러 (프리셋 저장 + 뷰 전환)
- **검증:** `tsc --noEmit` 0건, `npm run build` 통과 (번들 3.64MB, PWA precache 11 entries).
- **주의사항:** 하단바는 모바일(`md:hidden`)에서만 표시됨. 데스크탑은 Header 탭 그대로 유지. 하단바 메뉴는 5개로 제한되어 있어 각 뷰에서 가장 중요한 기능만 노출.

## 2026-12-17: 3대 영역 대량 확장 (오픽 167→227, 리스닝 64→104, 독해 600→800) + 홈 대시보드 개편

- **무엇을 했는가:** 오픽/리스닝/독해 세 영역을 동시에 확장하고, 메인 화면을 홈 대시보드 구조로 개편했다.
  - 오픽: opicData10~11 추가 (+60문항, 여행/쇼핑/건강/환경/기술/음식/교통/영화/계절/스포츠/독서/음악/반려동물/봉사/재테크/명절/스트레스/목표/변화/기억/추천/인물) → 총 **227문항**
  - 리스닝: lyricsData7~10 추가 (+40세트, 카페/공항/병원/은행/패션/스포츠/기술/자연/사랑/뉴스/날씨/마트/헬스/영화/공부/기차/생일/도시/비즈니스/면접/통화/온라인수업/쇼핑몰/주말브런치 등) → 총 **104세트**
  - 독해: readingData28~37 추가 (템플릿 20종 × 슬롯 10종 조합으로 200편 자동 생성, 각 250~400단어 + 3문항) → 총 **800편**
- **홈 대시보드 개편:**
  - `View` 타입에 `'home'` 추가, 기본 뷰 `'home'`으로 변경
  - 신규 `HomeView` 컴포넌트: 6개 섹션 카드(문법/단어/오픽/리스닝/독해/복습) 그리드 + 이어서학습 배너 + 빠른접근 버튼
  - Header 데스크탑 탭 10개 → 6개 (홈/문법커리큘럼/Unit학습/단어/복습/검색)
  - BottomNav 모바일 6개 → 5개 (홈/문법/단어/복습/북마크)
- **생성/수정된 파일:**
  - `src/data/opicData10.ts`, `opicData11.ts` (신규, 각 30문항)
  - `src/data/lyricsData7.ts`~`lyricsData10.ts` (신규, 각 10세트)
  - `src/data/readingData28.ts`~`readingData37.ts` (신규, 각 20편)
  - `src/data/opicData.ts`, `lyricsData.ts`, `readingData.ts` (aggregator 연결)
  - `src/components/home/HomeView.tsx` (신규 대시보드)
  - `src/App.tsx`, `src/components/common/Header.tsx`, `src/components/common/BottomNav.tsx` (홈 구조 반영)
- **검증:** `npm run build` 통과 (PWA precache 3.6MB, 번들 3.63MB). 신규 데이터 CJK 0건.
- **주의사항:** 독해 200편은 템플릿 기반으로 자동 생성되어 표현이 다소 반복될 수 있음. 추후 수작업 다듬기 여지 있음.

## 2026-12-17: 메인 화면 대시보드 개편 (홈 진입점 신설, 6개 영역 카드 구조)

- **무엇을 했는가:** 기존 메인(curriculum 뷰)에 바로가기 버튼+통계+커리큘럼이 혼재된 구조를改편해, 앱 첫 화면을 "홈 대시보드"로 분리했다. 홈에서는 6개 학습 영역(문법/단어/오픽/리스닝/독해/복습)을 큰 카드로 선택해 진입하는 방식으로 단순화했다.
- **구조 변경:**
  - `View` 타입에 `'home'` 추가, 기본 뷰를 `'home'`으로 변경 (localStorage `kang_view`에 저장)
  - 홈 뷰: 상단 StudyStatsWidget + HomeView(대시보드) 렌더링
  - 기존 `curriculum` 뷰는 "문법 커리큘럼"으로 유지 — 홈의 "문법 학습" 카드에서 진입
  - Header 데스크탑 탭 10개 → 6개로 단순화 (홈/문법커리큘럼/Unit학습/단어/복습/검색). 오픽/리스닝/독해/북마크/훑어보기는 홈 대시보드에서 접근
  - BottomNav 모바일 하단바 6개 → 5개 (홈/문법/단어/복습/북마크)
  - 브랜드 로고 클릭 시 홈으로 이동
- **생성/수정된 파일:**
  - `src/components/home/HomeView.tsx` (신규) — 6개 섹션 카드 그리드, 이어서학습 배너, 빠른접근 버튼
  - `src/App.tsx` — home 뷰 추가, HomeView 렌더링, 불필요 import 제거
  - `src/components/common/Header.tsx` — 탭 단순화, bookmarkCount prop 제거
  - `src/components/common/BottomNav.tsx` — 5개 탭으로 단순화
- **검증:** `npm run build` 통과 (tsc + vite, PWA precache 11 entries 3.1MB)
- **주의사항:** 기존 사용자의 `kang_view` 값이 'curriculum'이면 새로고침 후에도 커리큘럼 뷰가 바로 뜨지만, 홈 카드에서 동일하게 접근 가능. 오픽/리스닝/독해는 홈에서만 진입 가능하게 바뀜.

## 2026-12-16: 원격 저장소 voca_update로 최초 커밋 및 푸시

- **무엇을 했는가:** 로컬에 `.git`이 없던 Voca-main 디렉토리를 git 저장소로 초기화하고, `https://github.com/testdev1168/voca_update.git`을 origin으로 연결한 뒤 전체 소스를 main 브랜치에 최초 커밋(deea6d8, 104파일) 후 푸시했다.
- **구조:** `.gitignore`에 의해 `node_modules/`, `dist/`, `tsconfig.tsbuildinfo` 등 빌드 산출물은 커밋에서 제외됨. git 사용자 정보는 로컬 저장소에 `testdev1168`으로 설정.
- **주의사항:** 원격 저장소가 빈 상태였기 때문에 히스토리 병합 없이 그대로 푸시됨. 이후 작업은 일반 커밋→푸시 흐름으로 진행.

## 2026-12-15: 학습 데이터 대량 확장 (오픽 질문 98개, 리스닝 44세트, 독해 40편) + 전수 클리닝

- **무엇을 했는가:** "방대하게 한 번 가자" 요청으로 세 영역을 약 2배 더 확장하고, 그간 데이터 파일에 섞여 있던 일본어 가나와 한자(CJK) 잔여를 전부 한국어로 클리닝했다.
  - 오픽 질문: 48개 → **98개** (opicData4 17개 + opicData5 17개 + opicData6 16개 추가, 8주 로드맵에 걸쳐 배치)
  - 리스닝 세트: 24세트 → **44세트** (lyricsData3 10세트 + lyricsData4 10세트 추가, 각 10라인, easy/medium/hard)
  - 독해 지문: 20편 → **40편** (readingData3 10편 + readingData4 10편 추가, 각 250~400단어 + 5문항)
- **구조:** 기존 분할 파일 패턴 유지 — 각 영역이 aggregator 파일에서 `import`해 배열을 합쳐 `export` (opicData.ts, lyricsData.ts, readingData.ts). 뷰는 이미 `length` 기반 동적 카운트라 코드 수정 없이 98/44/40이 그대로 반영됨.
- **클리닝:** src/data 전 파일과 DEV_LOG.md에서 일본어 가나, 한자, 영어 단어 중간에 섞인 한글 등을 스캔해 한국어/영어로 복구했다. 스캔 기준: (1) CJK 문자 0건, (2) 영어 단어 내부 한글 0건, (3) 영어 필드(text/passage/question/options) 내 한글 0건(고유명사 혁오 제외). 모두 0건 확인.
- **검증:** `npm run build` 통과. Chrome 헤드리스 실 렌더링: 오픽 헤더 "질문 98개", 리스닝 44세트(어려움 포함), 독해 "짧은 지문 40편" + 카드 40장, 콘솔/페이지 에러 0건. 기존 회귀 테스트(full-review) 28/29 — 실패 1건(D21 다크모드)은 헤드리스 Chrome가 OS 다크 설정을 기본값으로 가져서 생기는 환경상의 이유로, light 에뮬레이션 시 토글/저장 정상 확인함.
- **파일:** `src/data/opicData4.ts`, `opicData5.ts`, `opicData6.ts`, `lyricsData3.ts`, `lyricsData4.ts`, `readingData3.ts`, `readingData4.ts` (신규), `opicData.ts`/`lyricsData.ts`/`readingData.ts` (import/합치기만 수정), `DEV_LOG.md` (기존 항목 클리닝 + 본 항목 추가).
- **주의사항:** 신규 데이터는 순수 한국어+영문으로 작성. 테스트 스크립트는 `/tmp/voca-test/` (repo 미포함).

## 2025-12-13: 학습 데이터 2배 확장 (오픽 질문 48개, 리스닝 24세트, 독해 20편)

- **무엇을 했는가:** 콘텐츠가 적은 세 영역을 2배로 확장했다. 문법 50유닛·단어 3,000개는 이미 충분해서 유지.
  - 오픽 질문: 24개 → **48개** (기본 opicData + opicData2 12개 + opicData3 12개, 8주 로드맵에 주당 6개씩 배치)
  - 리스닝 세트: 12개 → **24세트** (lyricsData + lyricsData2, 각 10라인, easy/medium/hard)
  - 독해 지문: 10편 → **20편** (readingData + readingData2, 각 100~180단어 + 3문항)

- **구조:** 기존 데이터 파일에서 분할 파일(opicData2/3, lyricsData2, readingData2)을 import해 배열을 합쳐 export. 뷰의 하드코딩 카운트("24개", "10편")는 `opicQuestions.length`/`readingPassages.length` 동적 참조로 변경.

- **검증:** `npm run build` 통과 + Chrome 헤드리스에서 실제 렌더링 확인: 오픽 "질문 48개", 리스닝 24세트, 독해 "짧은 지문 20편", 8주차 질문 펼침 확인, 콘솔/페이지 에러 0건. 한자/가나 잔여 0라인.

## 2025-12-13: 전체 실행 검토 (Chrome 헤드리스 29항목 전부 통과)

- **무엇을 했는가:** 빌드 산출물(dist)을 정적 서버로 띄우고 Chrome 헤드리스 브라우저로 데스크탑(1280px)+모바일(390px) 뷰포트에서 전체 플로우를 자동 테스트했다.
  - 데스크탑 23항목: 앱 로드, 통계 위젯, 바로가기 3종, 문법 학습→딕테이션 펼치기+채점, 북마크→SRS 자동 등록, 전역 검색, 복습 뷰, 오픽 질문 상세+마이크 녹음(가짜 마이크로 실제 녹음/재생 확인)+외운 체크 저장, 리스닝 빈칸 문제+채점+가사 모드, 독해 3문항 정답→완료 저장, 다크모드 토글, 콘솔/페이지 에러 0건.
  - 모바일 6항목: 하단바 6탭, 검색/복습 탭 전환, 길라잡이→오픽 진입, 콘솔/페이지 에러 0건.
- **결과:** 29/29 통과. 다크모드 토글은 헤드리스 환경이 OS 다크 설정을 따라 시작되어 테스트 기대와 반대로 보였으나, 클릭 시 light로 전환되는 것을 별도 디버그로 확인해 실제로는 정상 동작.
- **참고:** 테스트 스크립트는 세션 scratchpad 및 `/tmp/voca-test/`에 보관 (프로젝트 repo에는 미포함).

## 2025-12-13: 오픽/리스닝/독해 확장 3종 추가 (목표: 내년 1~2월 오픽 IM/IH)

- **무엇을 했는가:** 사용자 목표(독해, 팝송 리스닝, 오픽 IM/IH)에 맞춰 뷰 3개를 통째로 추가했다.
  1. **오픽 스피킹 뷰** (`OpicView`): IM/IH 빈출질문 24개를 8주 로드맵(주당 3문항)으로 구성. 각 질문마다 모범답안 2개(IM 기본/IH 심화, 한영), 핵심 표현 칩(TTS 재생), 팁, **마이크 녹음(MediaRecorder)** 기능(녹음 시작/중지, 재생, 삭제), "외운 질문" 체크(localStorage). 레벨(IM/IH) 필터, 주차 필터, 외운 것만 보기 지원.
  2. **리스닝 뷰** (`ListeningView`): 실제 팝송 가사는 저작권 문제로 수록 불가해, 앱 내장 TTS로 한 줄씩 읽어주는 "학습용 문장 세트" 12개(난이도 3단계)를 제공. 가사 보기 모드(줄별 듣기/3회 반복/원문 가리기), 전체 연속 재생(쉐도잉), 빈칸 맞히기(cloze) 모드 포함.
  3. **독해 뷰** (`ReadingView`): 직접 작성한 100~180단어 지문 10편(난이도 3단계), 각 3문항 객관식 + 해설 + 전부 정답 시 완료 표시.

- **왜 이렇게 했는가:** 오픽은 "외운 답변을 길게 말하기"가 점수 핵심이라 질문+모범답안+녹음 구조로 설계. 팝송 가사는 저작권 때문에 원문을 넣을 수 없어 TTS 기반 학습용 세트로 우회하되, 실제 노래는 유튜브/스포티파이로 들으면서 빈칸 맞히는 식으로 활용하도록 안내 문구를 넣음.

- **구조 및 데이터 흐름:**
  - 데이터: `src/data/opicData.ts`(질문 24개+주차 그룹), `lyricsData.ts`(12세트), `readingData.ts`(10지문) — 모두 앱 내부에서 완결.
  - 훅: `useRecorder.ts` — MediaRecorder로 webm 녹음, blob URL로 재생.
  - 뷰: `OpicView`/`OpicQuestionCard`, `ListeningView`, `ReadingView`. App.tsx의 View 타입에 'opic'|'listening'|'reading' 추가.
  - 내비게이션: 데스크탑 헤더에 오픽/리스닝/독해 탭 추가, 모바일 하단바(6칸 한도) 대신 길라잡이 화면 상단에 바로가기 카드 3개 배치.

- **생성/수정된 파일:**
  - `src/types/index.ts` — OpicQuestion/LyricSong/ReadingPassage 타입 추가
  - `src/data/opicData.ts`, `lyricsData.ts`, `readingData.ts` (신규 데이터)
  - `src/hooks/useRecorder.ts` (신규)
  - `src/components/opic/OpicView.tsx`, `OpicQuestionCard.tsx` (신규)
  - `src/components/listening/ListeningView.tsx`, `src/components/reading/ReadingView.tsx` (신규)
  - `src/App.tsx`, `src/components/common/Header.tsx` — 뷰/탭 연결

- **검증:** `npm run build` 통과 + Chrome 헤드리스 브라우저 테스트 17/17 통과 (뷰 전환, 질문 펼치기, 외운 체크 저장, 빈칸 모드, 독해 채점, 콘솔/페이지 에러 0건).

- **주의사항 및 향후 과제:**
  - 녹음 기능은 마이크 권한이 필요하며 HTTPS 또는 localhost에서만 동작 (file://에서는MediaRecorder 불가).
  - 팝송 원곡 음원은 저작권 문제로 앱에 미포함 — 추후 "사용자 음원 업로드" 같은 방향은 법적 검토 필요.
  - 오픽 질문은 24개에서 점차 40~50개로 확장 여지 있음.실제 시험과 직결됨.

## 2025-12-13: 확장 기능 4종 추가 (SRS 복습, 학습 스트릭/목표, 전역 검색, 딕테이션)

- **무엇을 했는가:** 추천순위대로 4가지 확장 기능을 순차 구현했다.
  1. **SRS 간격 반복 복습**: 북마크(⭐) 추가 또는 퀴즈 오답 발생 시 자동으로 복습 일정 등록 (1일→3일→7일→14일→30일, 에빙하우스 망각곡선 기반). 새 "복습" 탭에서 오늘 복습 예정인 항목만 모아보고 "복습 완료" 버튼으로 다음 단계 이동. 마지막 단계 완료 시 목록에서 제외.
  2. **학습 스트릭 + 일일 목표**: study/review/vocab 뷰에 머문 시간을 10초 단위로 자동 기록해 일별 학습 시간 저장. 연속 학습일(스트릭) 계산, 일일 목표 시간(기본 10분) 설정/달성률 표시, 최근 7일 막대 그래프를 길라잡이 화면 상단에 위젯으로 추가.
  3. **전역 검색**: 새 "검색" 탭에서 모든 문법 예문(챕터/유닛 정보 포함), 퀴즈, 단어 3,000개를 한 번에 검색. 결과 클릭 시 해당 유닛으로 바로 이동.
  4. **받아쓰기(딕테이션)**: 유닛 학습 화면에 접이식 딕테이션 섹션 추가. TTS로 예문을 들려주고 직접 입력해 채점 (대소문자/구두점 무시 정규화 비교).

- **왜 이렇게 했는가:** 북마크/오답이 쌓이기만 하고 "언제 다시 볼지"가 없어 복습이 수동적이었고, 학습 동기부여 Elements(스트릭)가 없었으며, 콘텐츠가 14챕터로 늘면서 전역 검색 없이는 위치 찾기가 어려웠고, TTS 인프라를 활용한 딕테이션은 비교적 적은 비용으로 청각 훈련 효과를 낼 수 있기 때문.

- **구조 및 데이터 흐름:**
  - `useReview` 훅: `kang_grammar_review_schedule` localStorage에 `{id: {nextAt, stage}}` 저장. 북마크 토글/오답 등록 시 `registerReview`, 복습 완료 시 `completeReview`(다음 단계), 북마크 해제/오답 제거 시 `removeReview`.
  - `useStudyStats` 훅: `kang_grammar_study_log`에 `'YYYY-MM-DD' → 초` 기록, `kang_grammar_daily_goal_minutes`에 목표 저장. App에서 뷰 머문 시간 10초마다 가산.
  - `ReviewView`/`SearchView`/`DictationSection`/`StudyStatsWidget`을 각각 새 컴포넌트로 분리. App.tsx에서 `View` 타입에 'review'|'search' 추가, Header/BottomNav에 탭 연결.

- **생성/수정된 파일:**
  - `src/hooks/useReview.ts` (신규) — SRS 복습 일정 관리 훅
  - `src/hooks/useStudyStats.ts` (신규) — 학습 시간/스트릭/목표 관리 훅
  - `src/components/review/ReviewView.tsx` (신규) — 오늘 복습 뷰
  - `src/components/search/SearchView.tsx` (신규) — 전역 검색 뷰
  - `src/components/study/DictationSection.tsx` (신규) — 받아쓰기 섹션
  - `src/components/stats/StudyStatsWidget.tsx` (신규) — 통계 위젯
  - `src/types/index.ts` — ReviewSchedule/StudyLog/SRS_INTERVALS_DAYS 타입 추가
  - `src/App.tsx` — 새 뷰 연결, SRS 연동 래퍼 핸들러, 학습 시간 기록, 딕테이션/통계 위젯 배치
  - `src/components/common/Header.tsx`, `BottomNav.tsx` — 검색/복습 탭 추가

- **주의사항 및 향후 과제:**
  - SRS 복습 일정은 북마크/오답에만 자동 등록되며, 단어장 외운 단어는 아직 SRS 미연동 (추후 확장 가능).
  - 학습 시간은 뷰에 머문 시간 기준이라 실제 집중 시간과 다를 수 있음.
  - 모바일 하단 내비게이션이 6개로 늘어남 (길라잡이/문법학습/단어장/검색/복습/북마크). 화면이 좁은 기기에서 라벨이 줄어들 수 있음.
  - `npm run build` 통과 확인 완료.

## 2025-12-08: 빌드 결과물이 file://로 직접 열 때 실행되지 않던 문제 해결

- **무엇을 했는가:** `vite.config.ts`에 `base: './'`을 추가해 빌드 산출물의 assets 경로를 절대 경로(`/assets/...`)에서 상대 경로(`./assets/...`)로 바꾸고 재빌드했다.

- **왜 이렇게 했는가:** Vite는 기본적으로 `base`가 `/`라서 빌드된 `index.html`이 `/assets/index-*.js` 같은 절대 경로를 가리킨다. 브라우저에서 `file:///.../dist/index.html`로 직접 열면 `/assets/...`는 파일시스템 루트를 가리키게 되어 JS/CSS를 찾지 못하고 흰 화면만 떴다. 상대 경로로 바꾸면 파일 위치 기준 econ으로 계산되어 file://에서도 로드된다.

- **비전공자용 쉬운 설명:** Handbook에 "서울시청 how to get there"를 "서울특별시 중구 세종대로 110"(절대 주소)로 적어두면어디서 출발하든 찾을 수 있지만, 파일 직접 열기에서는 기준점이 파일시스템 맨 위라 엉뚱한 곳을 가리킨다. "바로 옆 폴더의 assets"처럼 상대적으로 적어두면어디에 있든 따라간다.

- **다음 단계 / 남은 확인 사항:**
  - `file://`로 직접 열면 앱 화면은 뜨지만, PWA service worker(`registerSW.js`)는 file:// 프로토콜에서 동작하지 않아 오프라인 캐시 기능은 제한된다.
  - 완전한 동작(PWA 포함)을 확인하려면 로컬 서버로 실행: `cd dist && python3 -m http.server 8080` 후 `http://localhost:8080` 접속.
  - 이 환경 터미널에서는 `LD_LIBRARY_PATH`에 VS Code 확장 경로가 섞여 있어 node 실행이 깨지므로, 빌드 시 `env -u LD_LIBRARY_PATH npm run build` 형태로 실행해야 한다.

## 2025-12-08: GitHub Pages 배포 설정 완료

- **무엇을 했는가:** `Voca-main`을 git 저장소로 초기화해 커밋하고, GitHub Actions 워크플로우(`.github/workflows/deploy.yml`)를 추가했다. main 브랜치 푸시 시 자동으로 빌드 후 GitHub Pages에 배포된다.

- **왜 이렇게 했는가:** GitHub App 커넥터로는 저장소 생성 권한이 없어(403), 사용자가 GitHub.com에서 직접 `voca-grammer` 공개 저장소를 만든 뒤 로컬에서 푸시하는 방식을 택했다. 배포는 정적 호스팅(GitHub Pages) + Actions 자동 빌드 조합이 가장 간단하다.

- **비전공자용 쉬운 설명:** GitHub Pages는 "무료 웹사이트 호스팅 서비스"다. Actions는 "코드를 올리면 자동으로 대신 빌드해서 그 웹사이트에 올려주는 로봇"이다. `vite build --base=/voca-grammer/`로 빌드해 `/voca-grammer/` 하위 경로에서도 앱이 정상 작동하게 했다.

- **다음 단계 / 남은 확인 사항:**
  1. GitHub.com에서 `voca-grammer` 공개 저장소 생성 (README 없이)
  2. 로컬에서 원격 연결 및 푸시: `git remote add origin https://github.com/<계정>/voca-grammer.git && git push -u origin main`
  3. 저장소 Settings → Pages → Source를 "GitHub Actions"로 선택
  4. Actions 탭에서 배포 완료 확인 후 `https://<계정>.github.io/voca-grammer/` 접속

## 2026-12-17: 학습 데이터 전면 대량 확장 (단어 3,000→4,135, 예문 78→178, 오픽 117→137, 리스닝 44→54세트, 독해 60→80편) + 잔여 클리닝

- **무엇을 했는가:** 미연결 상태로 방치돼 있던 데이터 파일들을 aggregator에 연결하고, 신규 데이터를 대량 추가했다.
  - 단어장: 기존 미연결 파일 연결(extraMidVocab1/1b, extraHighVocab2/4 = 543개) + 신규 3개 파일(extraElemVocab2 199, extraMidVocab2 259, extraHighVocab3 134) 추가 → 총 **4,135개**
  - 문법 예문: 50유닛 × 2개 = **100개** 추가(extraSentences1/2) → 총 178개. allChapters.ts에서 유닛별 병합
  - 오픽: opicData8 20개 추가 → **137개**
  - 리스닝: lyricsData5 10세트 추가 → **54세트** (시 30편은 이미 연결됨)
  - 독해: readingData7/8 연결 → **80편**
- **클리닝:** 데이터 전체에서 비한글 CJK(한자/가나) 14건과 폴란드어 1건을 한국어로 복구. 최종 스캔 CJK 0건.
- **구조:** 신규 파일은 기존 분할 패턴 유지, aggregator에서 import/합치기. 뷰는 동적 카운트라 코드 수정 없이 반영됨.
- **검증:** `npm run build` 통과 (PWA precache 2MB 한 데이터 증가로 실패해 `maximumFileSizeToCacheInBytes` 3MB로 상향). src/data CJK 0건, 중복 id 없음.

## 2026-12-17: 오픽/리스닝/독해 추가 확장 (오픽 137→167, 리스닝 54→64세트, 독해 80→90편)

- **무엇을 했는가:** 오픽 질문 30개(opicData9), 리스닝 10세트(lyricsData6), 독해 지문 10편(readingData9)을 추가하고 aggregator에 연결했다.
- **검증:** `npm run build` 통과, src/data CJK 0건. 카운트: 오픽 167개 / 리스닝 64세트 / 독해 90편.

## 2026-12-17: 독해 지문 책 한 권 분량 달성 (90→300편, 템플릿 기반 대량 생성)

- **무엇을 했는가:** 템플릿 14종 × 슬롯(이름/도시/직업 등) 조합으로 독해 지문 210편을 자동 생성해 readingData10~16에 배치, aggregator 연결 → 총 **300편** (기존 90 + 210). 지문당 3문항 포함.
- **검증:** `npm run build` 통과, src/data CJK 0건, 미삽입 슬롯 0건.

## 2026-12-17: 독해 지문 600편(약 5.5만 단어, 책 한 권 이상 분량)으로 확장

- **무엇을 했는가:** 템플릿 본문에 공통 문장 4개를 추가해 장문화한 장문형 지문 300편을 추가 생성(read-301~600, readingData18~27) → 총 **600편**. PWA precache 한도를 5MB로 상향 (번들 3.15MB).
- **검증:** `npm run build` 통과, src/data CJK 0건.

## 2026-12-17: 단어장 3차 확장 (4,135→4,285개, +150개)

- **무엇을 했는가:** 신규 파일 3개 추가 — extraElemVocab3(33), extraMidVocab3(75), extraHighVocab5(42). 기존 4,135개와 중복 필터 후 순신규 150개 반영.
- **검증:** `npm run build` 통과, CJK 0건.
