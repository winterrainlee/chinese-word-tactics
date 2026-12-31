# 문서 색인

> **현행 기준 (2026-12-31):** 문서들은 **논의·진행 중인 현행 기준(`docs/` · `learning-audit-2026-11/`)**, **완료된 본편 구역 확정 스펙(`reference/`)**, **구버전·폐기 초안·과거 일지(`archive/`)**의 3계층으로 분리 관리한다.
>
> **읽기 순서:** [개발 상황판](DEVELOPMENT-STATUS.md) → [학습 개편 진행 로그](learning-audit-2026-11/05-PROGRESS-LOG.md) → [아키텍처 결정표(ADR-01~07)](learning-audit-2026-11/04-ARCHITECTURE-DECISIONS.md) → 아래 해당 영역 문서.

---

**2026-12-31 · [종합 진단과 확정 원칙](GAME-REVIEW-2026-12.md)** — 현실 예문 유지·소재 라벨 구분, 복습 추천 없는 완전 자율과 문맥 속 재사용, 1장·북쪽 숲 동결 및 본편 핵심 표현과 실전 읽기 연습의 지속 확장, 이야기·여관 전체 주음과 장문 낯선 말 주음·선택형 대만 중국어 듣기를 기준으로 삼는다.

**A-1/A-2 + 문서화 패치(로컬)** — 초반 4편 원본 통합·관문 호칭 복원, 高負荷 주음·2-2 배지·학술탑 소재 라벨, 2장 여행 메뉴·여관 아이콘과 기념품 간격·짧은 화면·주음 가독성, 설정·단어장·여관·시험판 문구를 정비했다. 다음 Stage 4 단위는 **12인 초상화 리디자인·장면 배경과 장소 전환·혼동 비교 7어 추가**다.

## 1. 현재 진행 중 — 게임 2.0 릴리즈 마감 (`learning-audit-2026-11/` · `RELEASE-2.0-SPEC-v0.1.md`)

현재 주력 개발 트랙이다. 2026-11 학습 감사(Step 1~4) 및 2장 완결(Post-Audit 1)을 마쳤고, **Post-Audit 2(게임 2.0 릴리즈 마감)의 Stage 1~3(명세 확정 · 월드맵/여관 Lv.2/학술탑 번호 · 프롤로그~2장 전체 윤문)**까지 배포 완료했다. 다음 세션은 **Stage 4(12인 초상화 개성 정비 · 장면 연출 · 혼동 비교 7어) → Stage 5(QA) → Stage 6(2.0 런칭)** 순서로 진행한다.

- [게임 2.0 릴리즈 명세서 v0.1](RELEASE-2.0-SPEC-v0.1.md) — **2.0 마감 6개 축, 제외 범위, Stage 1~6 진도표**.

- [진행 상황판 (Progress Log)](learning-audit-2026-11/05-PROGRESS-LOG.md) — **현재 세션 인계 진입점**. Step 1~4 현황, 합의 원칙, 커밋·검증 이력.
- [아키텍처 결정표 (ADR-01~07) 및 4단계 로드맵](learning-audit-2026-11/04-ARCHITECTURE-DECISIONS.md) — B2 후반 기준선, 3대 조작 문법, 학술탑 5개 기능 층, 혼동 비교, 표지판 심상 SVG(ADR-07).
- [취지 및 실행 계획](learning-audit-2026-11/00-CHARTER-AND-PLAN.md) — 학습자 기준선과 5대 평가 루브릭(R1~R5).
- [Phase 1 · 학술탑 전수 감사](learning-audit-2026-11/01-ACADEMIC-TOWER-AUDIT.md) — 본선 01~05, 03 시리즈, 04A 진단.
- [Phase 1B · 학술탑 5개 기능 층 청사진](learning-audit-2026-11/01B-ACADEMIC-TOWER-BLUEPRINT.md) — Step 4 허브 개편 설계 기준.
- [Phase 2 · 2장 회의소·끝마을 감사](learning-audit-2026-11/02-CHAPTER2-COUNCIL-BORDER-AUDIT.md) — **Step 3 착수 기준**. 서면어 지시·재지칭(`該·本·其·此·目前·暫時·限制`) 개편안.
- [Phase 3 · 1장 조작 및 학습 루프 감사](learning-audit-2026-11/03-CORE-UX-AND-LOOP-AUDIT.md) — 단어장 혼동 비교, `읽기 연습` 연결, 1장 조작 마찰 3곳.

---

## 2. 살아있는 공통 규범 & 현행 설계 (`docs/` 루트)

매 세션에서 기준으로 삼는 제품·디자인·스토리·개발 규범과, 현재 진행 중이거나 코드·데이터에서 직접 참조하는 현행 문서다.

### 제품 구조 · 스토리 · 공통 규범
- [개발 상황판](DEVELOPMENT-STATUS.md) — 전 영역 구현·검수 상태 요약과 현재 트랙.
- [게임 전체 구조와 콘텐츠 설계 기준 v0.1](GAME-CONTENT-FRAMEWORK-v0.1.md) — 본편과 상설 공간의 역할, 중복·재사용 기준.
- [스토리·여정 시스템 및 해금·분기 계약 v0.1](STORY-JOURNEY-SYSTEM-v0.1.md) — `월드맵 / 여정 / 단어장` 구조 및 [§16 실제 해금·분기 계약](STORY-JOURNEY-SYSTEM-v0.1.md#16-실제-해금과-이야기-분기-계약-2026-10-31).
- [디자인 원칙 v0.3](DESIGN-PRINCIPLES-v0.3.md) — 전체 공통 디자인 진입점(화면 역할별 개성과 공통 조작 계약).
- [디자인 원칙 v0.2](DESIGN-PRINCIPLES-v0.2.md) — v0.3과 함께 따르는 §5.4 전술 예산·판 고정 및 §10 단어장 상세 계약.
- [지역·스테이지 개발 표준 v0.1](REGION-STAGE-DEVELOPMENT-STANDARD-v0.1.md) — G0~G6 게이트, 사양 템플릿, Definition of Ready/Done.
- [재사용 가능한 게임 규칙·기믹 도감 v0.2](REUSABLE-MECHANICS-v0.2.md) — 공용(C)·지역 공통(R)·전용(S)·미구현(P) 기믹 색인.
- [한국어 제목 및 시나리오 작성·윤문 가이드 v0.1](KOREAN-TITLE-SCENARIO-GUIDE-v0.1.md) — 제목·대사·용어·정답 누설 검수 기준.
- [상태 언어 UX 규범 v0.1](STATUS-LANGUAGE-UX-v0.1.md) — `tools/status-language-audit.cjs`가 검사하는 전술 상태 문구 기준.
- [C 화풍 어셋 제작 가이드 v0.1](C-STYLE-ASSET-GUIDE-v0.1.md) — C 화풍 배경·기물·인물의 광원·좌표·모바일 변환 규칙.

### 세계 · 공간 데이터 · 2장 현행
- [v0.6 세계 구조 — 물길마을（三溪鎮）](WORLD-v0.6.md) — 현재 세계관·생활권·지리 기준선.
- [세계관 및 이름짓기 원칙 v0.1](WORLD-NAMING-PRINCIPLES-v0.1.md) — 정착지·구역·번체/한국어 작명 기준.
- [월드 공간 데이터 G0~G3 설계·검증 v0.1](WORLD-SPATIAL-DATA-DESIGN-v0.1.md) — G1 격자 시험판, G2 최소 사실 목록, G3 읽기 전용 조회 연결.
- [2장 스토리라인 v0.1](CHAPTER2-STORYLINE-v0.1.md) — 큰비 이후 회의소·끝마을·합동 회의의 확정 서사 방향.
- [2장 첫 플레이 G0~G2 설계 및 P1/P2 사양](CHAPTER2-FIRST-PLAY-SLICE-v0.1.md) — P1 세 갈래 첫 풍경 및 [§11 P2 회의소·끝마을 구현 사양](CHAPTER2-FIRST-PLAY-SLICE-v0.1.md#11-2026-11-03--p2-구현-사양).
- [회의소 서면어 지시 표현 후보 v0.1](COUNCIL-REFERENCE-EXPRESSIONS-v0.1.md) — 2장 회의소·공문서 학습 후보(`本·該·其·此` 등).
- [끝마을 컨셉·스토리 v0.1](END-VILLAGE-CONCEPT-STORY-v0.1.md) — 통행 제한과 바깥세계 인물 서사.

### 학술탑 현행 · 읽기 연습 · 여관 C
- [학술탑 UI 통합 기준 v0.1](ACADEMIC-TOWER-UI-GUIDE-v0.1.md) — 원본/작업 영역 위계와 연구실 공간 디자인 계약.
- [학술탑 담화 표지 후보·선수 관계 v0.1](ACADEMIC-TOWER-CANDIDATE-CURRICULUM-v0.1.md) — TBCL 4·4*·5급 전수검토 후보 221개와 14개 기능군.
- [학술탑 의미 방향 중심 독해 설계 원칙 v0.1](ACADEMIC-TOWER-READING-DESIGN-v0.1.md) — P0 정방향 독해 상위 원칙(장기 개편은 [ADR-01~07](learning-audit-2026-11/04-ARCHITECTURE-DECISIONS.md)과 함께 적용).
- [학술탑 04A 현장 관찰형 구현·검증 기록](ACADEMIC-TOWER-ER-04A-OBSERVATION-IMPLEMENTATION-2026-10-29.md) — 현행 04A T1~T5 구현 및 `data/world-spatial-catalog-v0.1.json` 근거 문서.
- [내 글 읽기 — 정방향 읽기 표지어 기획 v0.1](MY-TEXT-READER-PLAN-v0.1.md) — `읽기 연습` 기능 원칙 및 표지어 선별 기준.
- [내 글 읽기 구현·재측정 기록 v0.1](READER-IMPLEMENTATION-v0.1.md) — A1/A2 규칙 구현 및 공개 배포 검증 기록.
- [읽기 연습 다글자 표지어 확장 v0.2](READER-MARKER-EXPANSION-v0.2.md) — 현행 `src/reader-content.js` 확장 규칙 근거.
- [읽기 연습 CNA 10개 기사 분석 결과](READER-CNA-ANALYSIS-RESULT-2026-11-13.md) — A0/A1/A2 정밀도·오탐 평가 결과.
- [여관 C 본편 통합 이력 v0.1](INN-C-INTEGRATION-v0.1.md) — C 로비·소년의 방 본편 통합 계약 및 `data/world-spatial-catalog-v0.1.json` 근거 문서.

---

## 3. 완료된 본편 구역 확정 스펙 (`docs/reference/`)

이미 본편에 완성·배포되어 살아 돌아가고 있는 구역과 시스템의 확정 설계서다. 평소에는 열어보지 않다가 **해당 구역을 수정·검수·재사용할 때** 참고한다.

### 1장 · 물길마을 3구역 & 2장 큰비 도입
- [물길마을 1차 구역 스토리라인 v0.1](reference/TIER1-STORYLINE-v0.1.md)
- [물길마을 1장 결말 설계 v0.1](reference/CHAPTER1-FINALE-DESIGN-v0.1.md)
- [2장 공통 큰비 도입 설계 v0.1](reference/CHAPTER2-RAIN-OPENING-DESIGN-v0.1.md)
- [길목 G1 설계](reference/GATE-TOWN-G1-DESIGN-v0.1.md) · [G2 설계](reference/GATE-TOWN-G2-DESIGN-v0.1.md) · [G3 설계](reference/GATE-TOWN-G3-DESIGN-v0.1.md) · [G4~G7 통합 설계](reference/GATE-TOWN-G4-G7-DESIGN-v0.1.md)
- [장인골 1차 묶음 설계 v0.1](reference/WORKSHOP-DESIGN-v0.1.md)
- [장터 1차 묶음 설계 v0.1](reference/MARKET-DESIGN-v0.1.md) · [장터 M1~M8 상세 설계 v0.1](reference/MARKET-STAGES-M1-M8-DESIGN-v0.1.md)

### 북쪽 숲 (자유 의뢰 F1~F8)
- [북쪽 숲 자유 의뢰 확장 v0.1](reference/NORTH-FOREST-QUEST-EXPANSION-v0.1.md)
- [북쪽 숲 F2~F8 구현 수준 사양 v0.1](reference/NORTH-FOREST-STAGES-F2-F8-SPEC-v0.1.md)
- [북쪽 숲 자유 의뢰 스토리 v0.1](reference/NORTH-FOREST-STORY-v0.1.md)
- [북쪽 숲 오브젝트 아트 가이드 v0.1](reference/NORTH-FOREST-OBJECT-ART-GUIDE-v0.1.md)

### 여관 · 게시판 · 단어장 · 아이콘 · 학술탑 완료 구역
- [물길마을 여관 거점 설계 v0.2](reference/INN-HUB-DESIGN-v0.2.md)
- [물길마을 의뢰 게시판 설계 v0.2](reference/QUEST-BOARD-DESIGN-v0.2.md)
- [단어장 설계 v0.1](reference/WORD-BOOK-DESIGN-v0.1.md) · [단어장 시각 리디자인 v0.2](reference/WORD-BOOK-VISUAL-REDESIGN-v0.2.md)
- [스토리 어휘 강조 설계 v0.1](reference/STORY-VOCABULARY-HIGHLIGHT-DESIGN-v0.1.md)
- [아이콘 시스템 v0.1](reference/ICON-SYSTEM-v0.1.md) · [아이콘 선택 확정안 v0.1](reference/ICON-SELECTION-v0.1.md) · [아이콘 자산 제작 v0.1](reference/ICON-ASSETS-v0.1.md)
- [학술탑 시작 이야기 v0.1](reference/ACADEMIC-TOWER-OPENING-STORY-v0.1.md) · [첫 연구 묶음(본선 01~05·03A) v0.1](reference/ACADEMIC-TOWER-FIRST-RESEARCH-BUNDLE-v0.1.md) · [03B 《옛 지도, 지금의 마을》 상세 설계 v0.1](reference/ACADEMIC-TOWER-RAN-REVISIT-03B-DETAIL-v0.1.md)

### 검수 · 평가 · 운영 참고서
- [1.0 UX 자동 검수 기준 v0.1](reference/UX-AUTOMATED-REVIEW-v0.1.md) — `UX-01~UX-12` 모바일 회귀 기준.
- [읽기 연습 CNA 10개 기사 참고 자료](reference/READER-CNA-ANALYSIS-REFERENCE-2026-11-13.md) — 말뭉치 출처 및 저작권 경계.
- [안티그래비티 콘텐츠 감사 호출 가이드 v0.1](reference/ANTIGRAVITY-COPY-AUDIT-GUIDE-v0.1.md) — 읽기 전용 콘텐츠 감사 절차.

---

## 4. 보존 이력 (`docs/archive/`)

대체된 구버전, 폐기·보존 초안, 이미 종료된 일회성 구현 일지·감사 스냅샷·구 인수인계서를 보관한다. **새 설계의 근거로 사용하지 않는다.**

- **과거 개발 상황판 보존본:** [2026-09~11 누적 상황판](archive/DEVELOPMENT-STATUS-2026-09-11.md) · [v0.5 상황판](archive/DEVELOPMENT-STATUS-v0.5.md)
- **대체된 구버전:** `DESIGN-PRINCIPLES-v0.1`, `INN-HUB-DESIGN-v0.1`, `QUEST-BOARD-DESIGN-v0.1`, `REUSABLE-MECHANICS-v0.1`, `WORLD-v0.5`
- **학술탑 과거 초안·구현 일지:** 04A 초기 초안/G2 검토/UX 검토/구안(8편), 03B 구목표, P1 독립 시험판 문서, 구 MVP·확장·Slice A·재구축 계획/구현 기록, 구 로드맵
- **종료된 계획·감사·일지:** `MIGRATION-PLAN`, `V0.6-*`, `CHAPTER2-P2-HANDOFF-2026-11-02`, `DOCUMENTATION-AUDIT-2026-11-02`, `DESIGN-AUDIT`, `DESIGN-BORDER-NUMBERING-AUDIT`, `UX-*-2026-09-12`, `TACTICAL-LAYOUT-*`, `VOCABULARY-LIFECYCLE-AUDIT`, `INN-LOBBY-*`, `MARKET-M*-IMPLEMENTATION`, `NORTH-FOREST-STAGES-F1-F8-DESIGN`, `TIER2-CONCEPT-DRAFT`, `THREE-STREAMS-WATERWAYS-GEOGRAPHY-DRAFT`, `HERO-REACTION-PLAN`
