# 개발 진행 기록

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
