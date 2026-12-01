# AGENTS.md

번체 중국어 단어 전술·독해 여행 RPG `chinese-word-tactics` 저장소. 정적 GitHub Pages(`/chinese-word-tactics/`)에서 동작하는 HTML/CSS/Vanilla JS/JSON 프로젝트다.

## 1. 문서 진입점 및 계층

- **현황·결정 우선 확인:** [개발 상황판](docs/DEVELOPMENT-STATUS.md) · [학습 개편 진행 로그](docs/learning-audit-2026-11/05-PROGRESS-LOG.md) · [ADR-01~07](docs/learning-audit-2026-11/04-ARCHITECTURE-DECISIONS.md) · [문서 색인](docs/README.md)
- **문서 3계층:** `docs/` 루트와 `docs/learning-audit-2026-11/` = 현행 기준 / `docs/reference/` = 완료 구역 확정 스펙(수정 시 참조) / `docs/archive/` = 구버전·이력(**새 설계 근거 금지**)

## 2. 전역 보존 계약 (위반 금지)

- **기술·경로:** 새 프레임워크 도입 금지. 절대 루트 경로(`/...`) 금지(GitHub Pages 하위 경로 호환).
- **Safari 캐시:** 수정한 JS/CSS의 `?v=` 쿼리를 반드시 올린다.
- **공개 검증·자산:** `index.html`의 `<meta name="cwt-build" content="2026-11-02-inn-interaction-c-v1">`(`tests/smoke_inn_public.py` 연동)은 합의 없이 바꾸지 않는다. `assets/inn-lobby-c/`(`src/inn-lobby-runtime.js` 참조)는 삭제·이동하지 않는다.
- **저장·호환:** 기존 본편 저장·완료·백업 형식 및 튜토리얼 v0.3 기준선을 훼손하지 않는다. 재플레이는 최초 완료 기록을 덮어쓰지 않고, 기존 실험판은 덮어쓰지 않는다.

## 3. 제품 · 학습 · 데이터 원칙

- **학습·게임 방향:** 1:1 뜻 암기 퀴즈 금지. 문장·문단의 의미·방향·지시·조건을 직접 해석해 푸는 **비전투·무압박** 여행 RPG(시간 제한·별점·목숨·에너지·반복 파밍 금지, 단어 조회 무페널티, 추천 경로와 실제 잠금 조건 구분).
- **개편 기준(ADR-01~07):** 2장·학술탑·읽기 계열은 **B2 후반**(40~90자 복문 중심)을 유지하고, 중국어 중심 3대 조작(전방 예측·최소 대조·원문 직접 지목)과 표지판 심상 SVG(`src/flow-signs.js`)를 사용한다.
- **스포일러·메타 문구 금지:** 질문·힌트에 답을 좁히는 스포일러나 기능 설명 메타 문구를 넣지 않는다.
- **모바일 우선:** iPhone 13 mini Safari 세로 화면 기준, 최소 44px 터치 영역과 `safe-area` 준수.
- **데이터·어휘:** TBCL 원자료(발음·등급·출처)와 게임 편집층(뜻·기믹·대비어)을 분리하며 원자료는 임의 수정하지 않는다. 스테이지당 새 목표어는 1~3개 권장, 기존 어휘의 자연스러운 능동 재사용을 우선한다. 신규 중국어 이야기는 `src/story-pronunciation-content.js` 주음과 함께 유지한다.

## 4. 작업 방식 및 영역별 기준 문서

- 요청 범위 외 리팩터링과 이른 범용 엔진화를 피한다. `main`에 작게 완결된 단위로 반영 → GitHub Pages 배포 → 실기기 확인 주기를 따른다.
- 해당 영역을 건드릴 때만 아래 기준 문서를 읽고 계약을 준수한다:
  - **디자인:** [DESIGN-PRINCIPLES-v0.3.md](docs/DESIGN-PRINCIPLES-v0.3.md) · [v0.2](docs/DESIGN-PRINCIPLES-v0.2.md)
  - **신규 지역·기믹:** [REGION-STAGE-DEVELOPMENT-STANDARD-v0.1.md](docs/REGION-STAGE-DEVELOPMENT-STANDARD-v0.1.md) · [REUSABLE-MECHANICS-v0.2.md](docs/REUSABLE-MECHANICS-v0.2.md)
  - **학술탑:** [01B-ACADEMIC-TOWER-BLUEPRINT.md](docs/learning-audit-2026-11/01B-ACADEMIC-TOWER-BLUEPRINT.md) · [ACADEMIC-TOWER-UI-GUIDE-v0.1.md](docs/ACADEMIC-TOWER-UI-GUIDE-v0.1.md) · [ACADEMIC-TOWER-READING-DESIGN-v0.1.md](docs/ACADEMIC-TOWER-READING-DESIGN-v0.1.md)
  - **2장(P1~P3):** [CHAPTER2-STORYLINE-v0.1.md](docs/CHAPTER2-STORYLINE-v0.1.md) · [CHAPTER2-FIRST-PLAY-SLICE-v0.1.md](docs/CHAPTER2-FIRST-PLAY-SLICE-v0.1.md) · [02-CHAPTER2-COUNCIL-BORDER-AUDIT.md](docs/learning-audit-2026-11/02-CHAPTER2-COUNCIL-BORDER-AUDIT.md) — 회의소·끝마을 자유 방문, P1 선택형, 주장·공고·관찰 구분, P2 저장 호환 유지.
  - **월드 공간 데이터(G2/G3):** [WORLD-SPATIAL-DATA-DESIGN-v0.1.md](docs/WORLD-SPATIAL-DATA-DESIGN-v0.1.md) — `WorldSpatialContext` 읽기 전용 명시 ID 조회, 미확정 좌표·edge 임의 생성 금지, 04A D 발견 전 비공개, 짐수레 제한 `active:false` 유지.

## 5. 오케스트레이터 운용 (Neon Orchestrator)

- **역할 분리:** 오케스트레이터는 **기획·설계·작업 분해·제약 정리·결과 검토 및 통합 판단**에 집중한다.
- **위임 판단:** 범위와 완료 기준(대상 파일·보존 계약·검증 명령)을 명확히 넘길 수 있는 작업은 서브에이전트에 위임한다 — 광범위한 코드·문서 탐색(`research`), 독립된 구현·수정·테스트 작성, 브라우저 UI 검증(`browser`), 상호 독립된 다수 작업의 병렬 처리.
- **직접 처리 예외:** 1~2회 조회나 아주 작은 단발 수정처럼 위임 오버헤드가 더 큰 작업만 오케스트레이터가 직접 처리한다.

## 6. 검증 및 보고

- **사용자 설명 방식:** 사용자는 게임의 방향성을 담당하며 개발 전문 지식은 낮다. 결과물과 변경 사항은 코드·내부 구현보다 **실제 게임 화면과 플레이가 어떻게 작동하고 달라졌는지** 위주로 쉽게 설명한다.
- 빠른 콘텐츠 게이트: `node tools/verify-content.cjs` (Playwright 브라우저 회귀 포함: `node tools/verify-content.cjs --browser`)
- 목표어·스테이지 변경 시: `node tools/vocabulary-lifecycle-audit.cjs`
- **배포 완료 확인:** `main`에 푸시한 경우, 푸시 직후 바로 보고하지 말고 백그라운드 작업(예: `gh run watch` 등)을 활용해 GitHub Actions/Pages 배포가 실제로 완료된 것을 확인한 뒤에 최종 보고한다.
- 자동검사·Pages 배포·실기기 검수 상태와 정식 본편·시험판을 구분해 보고한다.
