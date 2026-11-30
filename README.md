# chinese-word-tactics

> **현행 기준 (2026-11-30):** [개발 상황판](docs/DEVELOPMENT-STATUS.md) · [학습 개편 진행 로그](docs/learning-audit-2026-11/05-PROGRESS-LOG.md) · [문서 색인](docs/README.md)을 먼저 확인한다.

번체 중국어(B1~B2 후반) 어휘와 담화·지시 표지어를 작은 전술 스테이지, 문맥형 의뢰, 직독직해 연습으로 익히는 모바일 우선 웹게임.

> **학습 지향:** 단어를 익히는 최종 목적은 **단어 자체의 암기가 아니라 문장과 문단을 이해하는 것**이다. 시중의 단어장·플래시카드 앱처럼 1:1 뜻 암기에 머물지 않고, 표현이 **상황·행동·문장의 방향·문단 속 지시 대상**을 어떻게 결정하는지 직접 체감해 실제 글 읽기(`읽기 연습`)로 이어지게 한다.
>
> **게임 지향:** 전투·점수·반복 파밍 대신 **조용한 현장 해결형 여행 RPG**를 지향한다. 하나의 고정 미니게임에 모든 장을 억지로 끼워 맞추지 않고 **각 장과 장소의 일에 맞는 연출**을 택한다 — 1장·북쪽 숲은 공간·장치·자원 조작, 2장·학술탑은 사람의 말과 문서를 해석하는 **읽기·추리 몰입감 우선**, 3장 이후는 그 이야기에 맞는 연출로 확장하며, 보상은 점수 대신 **스스로 풀어낸 쾌감·세계와 여관에 남는 여행의 흔적·이어지는 궁금증**에 둔다.

- **목표 기기:** iPhone 13 mini Safari 세로 화면
- **배포:** 정적 GitHub Pages (프레임워크 없음, HTML/CSS/Vanilla JS/JSON)
- **핵심 기준 문서:**
  - 현재 진행 로드맵(ADR-01~07): [`docs/learning-audit-2026-11/04-ARCHITECTURE-DECISIONS.md`](docs/learning-audit-2026-11/04-ARCHITECTURE-DECISIONS.md)
  - 게임 전체 구조: [`docs/GAME-CONTENT-FRAMEWORK-v0.1.md`](docs/GAME-CONTENT-FRAMEWORK-v0.1.md)
  - 공통 디자인 원칙: [`docs/DESIGN-PRINCIPLES-v0.3.md`](docs/DESIGN-PRINCIPLES-v0.3.md)
  - 재사용 기믹 도감: [`docs/REUSABLE-MECHANICS-v0.2.md`](docs/REUSABLE-MECHANICS-v0.2.md)
  - C 화풍 어셋 가이드: [`docs/C-STYLE-ASSET-GUIDE-v0.1.md`](docs/C-STYLE-ASSET-GUIDE-v0.1.md)

---

## 현재 상태 (2026-11-30)

- **v1.0 본편 및 1.0 이후 상설 구역 완료:**
  - 프롤로그 튜토리얼 6판, 물길마을（三溪鎮） 그림지도, 1장 세 구역(길목 G1~G7 · 장인골 W1~W7 · 장터 M1~M8), 1장 결말, 저장 백업·복원(`설정`) — iPhone 13 mini Safari 완주 검수 완료.
  - 북쪽 숲 자유 의뢰 F1~F8 및 후속 의뢰 — 실기기 검수 완료.
  - C 화풍 여관(로비·소년의 방·사건 레이어·하단 탐색 UI) — 실기기 검수 후 본편 통합 완료.
- **읽기 연습 · 단어장 혼동 비교 · 학술탑 · 2장:**
  - **읽기 연습 (Reader):** 정방향 읽기 표지어·구두점 선택 강조 및 하단 `표지어 비교 (N)` 서랍 본편 배포 완료.
  - **단어장 「혼동 비교」 도감:** 기능 경계 혼동 8축 + 같은 한자(`然·而·지시`) 색인 + 공용 `FlowSigns` SVG + 진도 연동 및 스테이지 직행 구현·실기기 확인 완료(Step 2).
  - **학술탑:** 본편 본선 01~05·선택 03A·03B(G6 완료)·04A 현장형 T1~T5 배포. B2 후반 직독직해 개편 파일럿(`tower-reading-v03-pilot/`) 실기기 방향 합의 완료(Step 1) → 다음 작업인 **Step 4**에서 5개 기능 층 허브 개편과 함께 본편에 순차 반영한다.
  - **2장:** 큰비 도입 + 길목·장터·장인골 P1 첫 풍경(사용자 검수 완료) + 회의소 01·끝마을 01 P2 구현. Step 4 후속으로 **Step 3(P2 서면어 직독직해 개편) → P3(합동 회의·대도시 출발) → 프롤로그~2장 전체 스토리라인 재점검·윤문**으로 이어간다.
  - **월드 공간 데이터(G1~G3):** 내부 읽기 전용 카탈로그(`data/world-spatial-catalog-v0.1.json`)와 `src/world-spatial-context.js` 조회 연결 완료(기존 지도 표시·이동·저장 불변).

---

## 핵심 원칙

- 단어의 뜻을 이용해 판을 풀고, 문맥·표지어 방향을 앞에서부터 바로 잡는다(직독직해).
- 단어 조회는 언제든 페널티 없이 허용한다.
- 시간 제한, 목숨, 별점, 에너지, 반복 파밍을 두지 않는다.
- 추천 경로와 실제 잠금 조건을 구분하고, 1장 세 구역과 2장 회의소·끝마을은 자유 순서로 진행한다.
- 이야기 진행은 가상의 날짜 경과보다 **플레이 결과와 세계 상태 변화**로 연다.

---

## 저장소 구조

- `index.html` — 게임 진입점과 전체 화면 셸
- `src/` — 본편 런타임·콘텐츠·스타일 (전술, 월드, 스토리, 여정, 여관, 학술탑, 2장, 단어장·혼동 비교, 읽기 연습, 설정·저장)
- `data/` — 어휘·생애주기, 학술탑 담화 후보, 월드 공간 카탈로그, 읽기 연습 표지어·CNA 평가 JSON ([`data/README.md`](data/README.md))
- `assets/`, `images/`, `icons/` — C 여관 방 원본/모바일 이미지, 월드·여관·타이틀 그림, SVG 아이콘 세트
- `inn-layer-test/` — C 여관 로비 레이어 시험판이자 **본편 `src/inn-lobby-runtime.js`가 직접 참조하는 로비 자산(`scene.json`, 이미지)** 경로 *(삭제·이동 주의)*
- `tower-reading-v03-pilot/`, `tower-reading-p1-test/`, `world-grid-test/` — 본편 저장과 격리된 독립 파일럿·시험판
- `legacy/tutorial-v03.html` — 기존 튜토리얼 기준선 보존본
- `docs/` — 3계층 문서 구조:
  - `docs/` 루트: 살아있는 공통 규범·현행 설계·상황판
  - `docs/learning-audit-2026-11/`: 현재 주력 B2 후반 직독직해 개편 감사·ADR·진행 로그
  - `docs/reference/`: 이미 완성된 1장·북쪽 숲·여관·단어장·아이콘·학술탑 확정 스펙
  - `docs/archive/`: 대체된 구버전·폐기 초안·과거 일지 보존본
- `tests/`, `tools/` — Node 단위검사, 콘텐츠/어휘/UX/주음 감사, Playwright 모바일 회귀(`node tools/verify-content.cjs`)
- `.github/workflows/deploy.yml` — 문법·단위·감사·모바일 브라우저 회귀 및 GitHub Pages 자동 배포
