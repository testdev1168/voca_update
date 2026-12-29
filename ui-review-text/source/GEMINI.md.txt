# 프로젝트 설정 및 개발 원칙 (GEMINI.md)

## 1. 사용 기술 스택 (Tech Stack)
- **Frontend Framework**: React + Vite (가볍고 빠른 개발 및 반응형 웹 구성)
- **Language**: TypeScript (정적 타입 안정성 확보)
- **Styling**: Tailwind CSS (깔끔하고 직관적인 카드형 UI 디자인)
- **Speech/Audio**: Web Speech API (브라우저 표준 TTS - 무료, 추가 의존성 없음, 자연스러운 원어민 발음)
- **State / Storage**: React State + LocalStorage (진행률 및 북마크 영구 저장)
- **Icons**: Lucide React (음성, 북마크, 재생 컨트롤 등 깔끔한 아이콘)

---

## 2. 개발 원칙 (Core Principles)
1. **단일 기능 집중 (Single Task Focus)**: 한 번에 한 가지 기능(Phase 단위)만 구현할 것.
2. **기존 코드 보호 (Code Preservation)**: 기존에 잘 작동하는 코드는 임의로 수정하거나 삭제하지 말 것.
3. **의존성 설치 사전 승인 (Pre-approval for Dependencies)**: 새로운 라이브러리나 패키지 설치 전 반드시 사용자 승인을 받을 것.
4. **PDF 폴더 직접 열람 제한 (No Direct PDF Access)**: 사용자가 명시적으로 허용하기 전까지 원본 PDF 폴더를 직접 스캔하거나 열지 말 것.
5. **텍스트 추출 마크다운 참조 (Docs/MD First)**: 모든 교재 PDF는 `docs/md/` 폴더에 동일 파일명의 `.md` 파일로 선행 변환 후 해당 텍스트를 참조할 것.
6. **모듈화 및 관심사 분리 (Modular Architecture)**: UI에 데이터를 하드코딩하지 않고 Data(`src/data/`), Type(`src/types/`), Logic(`src/hooks/`), Component(`src/components/`)로 철저히 분리하여 확장성과 유지보수성을 확보할 것.
