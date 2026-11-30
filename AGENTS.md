# AGENTS.md

> **현재 문서 진입점 (2026-11-30):** [개발 상황판](docs/DEVELOPMENT-STATUS.md) · [학습 개편 진행 로그](docs/learning-audit-2026-11/05-PROGRESS-LOG.md) · [아키텍처 결정표(ADR-01~07)](docs/learning-audit-2026-11/04-ARCHITECTURE-DECISIONS.md) · [문서 색인](docs/README.md)을 먼저 확인한다.
>
> **문서 3계층 운영 원칙:** `docs/` 루트와 `docs/learning-audit-2026-11/`이 현행 기준이다. `docs/reference/`는 이미 완성된 본편 구역의 확정 스펙(수정 시 참조), `docs/archive/`는 대체된 구버전·폐기 초안·과거 로그(새 설계 근거로 사용 금지)다. 정식 본편과 독립 시험판, 자동검사·Pages·실기기 검수를 구분한다.

이 저장소는 번체 중국어 단어 전술게임 `chinese-word-tactics`의 독립 개발 저장소다.

## 현재 학습 개편 기준 (2026-11-30 · ADR-01~07)

- 2장·학술탑·단어장·읽기 연습의 개편은 [아키텍처 결정표(ADR-01~07)](docs/learning-audit-2026-11/04-ARCHITECTURE-DECISIONS.md)와 [진행 로그](docs/learning-audit-2026-11/05-PROGRESS-LOG.md)를 최우선 기준으로 따른다.
- **난이도·조작 기준:** 주변 문장은 **B2 후반** 수준(40~90자 복문 중심)으로 유지하고, 한국어 라벨·조사표 우회 대신 중국어 중심 3대 조작(전방 예측 · 최소 대조 · 원문 직접 지목)과 미니멀 표지판 심상 SVG(`src/flow-signs.js`)를 사용한다.
- **스포일러·메타 문구 금지:** 적용 문항 질문·힌트에 답을 좁히는 스포일러나 기능 설명 메타 문구를 넣지 않는다.
- **Step 1~2 완료, 다음은 Step 3:** `tower-reading-v03-pilot/`(Step 1)과 단어장 「혼동 비교」 + `읽기 연습` 서랍 연동(Step 2)은 실기기 확인 완료. Step 3(2장 회의소 01·끝마을 01 개편) 착수 시 [Phase 2 감사](docs/learning-audit-2026-11/02-CHAPTER2-COUNCIL-BORDER-AUDIT.md)를 먼저 확인한다.
- **보존 계약:** `index.html`의 `<meta name="cwt-build" content="2026-11-02-inn-interaction-c-v1">`는 공개 검증(`tests/smoke_inn_public.py`)과 묶여 있으므로 별도 합의 없이 바꾸지 않는다. 수정한 JS/CSS의 `?v=` 쿼리는 반드시 올려 Safari 캐시를 무효화한다. `inn-layer-test/`는 본편 `src/inn-lobby-runtime.js`가 직접 참조하는 자산 경로이므로 함부로 삭제·이동하지 않는다.

## 월드맵 내부 공간 데이터 계약 (G2)

- 화면용 `world-v06-content.js`의 x/y와 G1 `trace:` 후보는 **삽화 표시 근거**이지 실제 세계의 측량 좌표·도로/수계 연결이 아니야.
- `data/world-spatial-catalog-v0.1.json`은 현재 승인·구현된 사실의 **최소 부분집합**. 장소 ID·출처·관계 유형·미확정 항목을 유지해.
- 서사 관계(길목→끝마을 방면)와 물리 edge(실제 도로 구간)는 구분해. `networks.*.edges`는 승인된 실제 연결이 없는 한 비워둬.
- 04A의 D 유출은 세계 사실이어도 플레이어에게는 실제 발견 전 공개하지 않아. 큰비를 겪었거나 도입을 봤다는 것만으로 샛구멍을 아는 것으로 처리하지 않아.
- 2장 끝마을 너머 짐수레 제한은 승인된 **향후 사건 조건**일 뿐 현행 게임의 이동 제한이 아니야. 코드·저장·UI에 자동으로 덮어쓰지 않아.

## G3 읽기 전용 세계 조회 연결

- `src/world-spatial-context.js`가 G2 JSON을 검증·공유하는 실제 연결점이야. 지도·이야기·의뢰는 `WorldSpatialContext`의 명시적인 장소·콘텐츠 ID 조회만 사용해. 이미지 배경·이름의 유사성으로 위치를 추측하지 않아.
- 지역/이야기/의뢰의 연결은 현재 **비가시 `data-spatial-...`** 정보에만 반영해. 해금·통행·스토리 진행·저장까지 확장하려면 새로운 근거와 검사가 필요해.
- 04A의 D 발견은 실제 `progress`가 입구 발견이나 완료를 뒷받침할 때에만 소년의 정보로 돌려줘. 2장의 짐수레 제한은 `planningRule`의 `active:false` 조건으로 유지해.
- G3 JSON이 불러와지지 않아도 기존 게임 화면과 이동은 정상 작동해야 해. 미등록 북쪽 숲에는 실제 지도 좌표를 임의로 추가하지 않아.

## 2장 설계·구현의 경계

- 확정 이야기는 [2장 스토리라인](docs/CHAPTER2-STORYLINE-v0.1.md), P1/P2 현행 사양은 [첫 플레이 설계](docs/CHAPTER2-FIRST-PLAY-SLICE-v0.1.md), P2 개편 방향은 [Phase 2 감사](docs/learning-audit-2026-11/02-CHAPTER2-COUNCIL-BORDER-AUDIT.md)를 읽는다.
- 회의소·끝마을의 방문 순서는 자유야. 길목·장터·장인골의 선택형 첫 풍경 세 개를 다 완료해야 열리는 숨은 잠금을 만들지 않아.
- 주민 주장·공고·소년의 직접 관찰·세계 사건을 구별해. 근거 없는 도로 edge·다리 파손·피해 좌표·04A D의 제작 목적을 확정하지 않아.
- 첫 회의는 현장 확인·임시 조치까지만, 끝마을은 도달 가능하되 일부 **외부 구간의 무거운 수레 제한**이라는 범위까지만. 실제 통행 엔진과 후속 합동 회의(P3)는 별도 상세화가 필요해.

## 2장 P1 선택형 첫 풍경 구현 계약

- 본편에 구현된 2장 첫 풍경은 `chapter2-gate-first-look`, `chapter2-market-first-look`, `chapter2-workshop-first-look`야. **각각 선택형 네 장면 이야기**이고 회의소/끝마을 해금 선행 조건이 아니야.
- `Chapter2FirstLook`는 기존 월드 장소 정보 시트에만 별도 버튼을 제공해. 1장의 '다시 연습하기', 기존 그림·마커·C08·학술탑·저장을 바꾸지 않아.
- `optionalFirstLook`를 일반 Continue 추천 대상에서 제외해. 첫 열람을 중단한 경우에만 기존 이야기 재개를 허용하고, 다시 보기는 영구 완료를 덮어쓰지 않아.
- 신규 중국어 이야기는 `src/story-pronunciation-content.js`의 범위별 주음과 함께 유지해. P2(`council-stage-01-minutes`, `border-stage-01-notice`)의 기존 저장·완료 호환은 개편 시에도 보존해.

## 제품 목표

- 모바일 세로 화면, 특히 iPhone 13 mini Safari에서 자연스럽게 플레이할 수 있어야 한다.
- 단어의 뜻을 이용해 플레이어가 직접 해법을 찾는 경험을 우선한다.
- 단어 조회는 페널티 없이 허용한다.
- 시간 제한, 별점, 에너지, 반복 파밍을 핵심 루프에 넣지 않는다.
- 추천 경로와 실제 잠금 조건을 구분한다.

## 구현 원칙

- 기존 튜토리얼 v0.3의 동작을 기준선으로 보존한다.
- 이전 과정에서 새 기능을 섞지 않는다. 먼저 같은 동작을 독립 저장소에서 재현한다.
- 정적 GitHub Pages 환경에서 동작해야 한다.
- 프로젝트 경로 `/chinese-word-tactics/`에서도 깨지지 않도록 절대 루트 경로를 피한다.
- 새 프레임워크를 도입하지 않는다. HTML/CSS/Vanilla JS/JSON을 기본으로 유지한다.
- 단어별 전용 엔진 함수보다 거리, 영역, 상태 변화, 자원 이동 같은 공통 판정을 우선한다.
- 스테이지 데이터는 가능한 한 코드와 분리하되, 모든 규칙을 JSON으로 억지로 옮기지 않는다.

## 데이터 원칙

- TBCL 등 공식 원자료와 게임 편집층을 분리한다.
- 공식 발음·등급·출처 정보는 게임 설계 때문에 수정하지 않는다.
- TBCL 등급은 콘텐츠의 난이도 분포를 점검하는 지표로 사용하되, 단어를 기계적으로 배제하거나 채택하는 절대 기준으로 사용하지 않는다.
- 한국어 뜻, 기믹 태그, 마을 배치, 대비어 등은 게임 편집층에서 관리한다.
- 한 스테이지의 새 목표어는 기본적으로 1~3개를 권장한다.
- 같은 단어의 재등장을 적극적으로 사용한다.
- 새 스테이지를 설계할 때는 새 단어를 추가하기 전에 이전 단어를 자연스럽게 다시 사용할 수 있는지 먼저 확인한다. 반복 횟수를 채우기 위한 억지 재사용은 하지 않는다.
- 목표어로 한 번만 등장한 단어는 `data/vocabulary-lifecycle-v0.1.json`에서 재사용 검토 대상으로 본다. 이후 다른 상황에서 능동 재사용할지, 해당 지역에서 역할을 마친 것으로 볼지 의식적으로 결정한다.
- 스토리에서 단순히 다시 보인 횟수와 다른 스테이지에서 의미를 이용해 다시 쓴 횟수를 구분한다. 전자는 능동 재사용을 대신하지 않는다.

## 변경 방식

- 전체 디자인 변경은 `docs/DESIGN-PRINCIPLES-v0.3.md`에서 시작한다. 랜딩·지도·방을 학습 화면에 종속시키지 않고, 공통 조작 계약과 장소별 개성을 구분한다. `docs/DESIGN-PRINCIPLES-v0.2.md`의 상세 전술·단어장 계약과 지역별 가이드는 보존한다.
- 과거 감사 기록(`docs/archive/DESIGN-AUDIT-v0.1.md`)의 확인 사실·검증 대기·제안을 구분한다. 수집기의 작은 DOM 경계만으로 터치 위반을 단정하지 말고 label·가상 요소·겹침을 확인한다.
- 신규 지역·스테이지·자유 의뢰는 `docs/REGION-STAGE-DEVELOPMENT-STANDARD-v0.1.md`의 게이트, 사양 템플릿, Definition of Ready/Done을 따른다.
- 기믹 선택·재사용·공통화 판단은 `docs/REUSABLE-MECHANICS-v0.2.md`를 따른다. C(공용)·R(지역 공통)·S(전용)·P(미구현)를 구별하고 이 상태를 G4/G5/G6 검증 수준과 혼동하지 않는다. `v0.1`은 `docs/archive/`에 보존한다.
- 학술탑 개편은 `docs/learning-audit-2026-11/01B-ACADEMIC-TOWER-BLUEPRINT.md`, `docs/learning-audit-2026-11/04-ARCHITECTURE-DECISIONS.md`, `docs/ACADEMIC-TOWER-READING-DESIGN-v0.1.md`를 함께 따르며, 구 P1 독립 시험판(`tower-reading-p1-test/`, `docs/archive/ACADEMIC-TOWER-READING-P1-TEST-v0.1.md`)과 기존 완료·해금을 임의로 훼손하지 않는다.
- 학술탑 신규 스테이지·연구는 `docs/ACADEMIC-TOWER-UI-GUIDE-v0.1.md`의 원본/작업 영역 위계와 연구실 공간 디자인을 기본 계약으로 재사용한다.
- 기능을 장기 작업 브랜치에 묵히기보다 `main`에 작게 완결된 단위로 빠르게 반영한다.
- `main` 반영 → GitHub Pages 배포 → iPhone 13 mini Safari 실기기 확인 → 즉시 수정의 짧은 주기를 우선한다.
- 요청 범위를 넘어선 리팩터링을 피한다.
- 기존 실험판을 삭제하거나 덮어쓰지 않는다.
- 모바일 UI는 최소 44px 터치 영역과 safe-area를 고려한다.
- 같은 의미의 규칙이 두 번째 실제 사용처에 등장하면 필요한 범위까지만 공통 기믹으로 일반화한다. 너무 이른 범용 엔진화는 피한다.

## 검증

전체 빠른 콘텐츠 게이트는 `node tools/verify-content.cjs`로 실행한다. Playwright 브라우저 회귀까지 포함하려면 `node tools/verify-content.cjs --browser`를 사용한다.

변경 후 최소한 다음 흐름을 확인한다.

1. 모든 튜토리얼 스테이지 진입
2. 이동/위험 회피/기다리기/살펴보기/되돌리기
3. 단어 카드 열기와 닫기
4. 완료 상태와 로컬 저장
5. iPhone 크기의 세로 뷰포트에서 화면 잘림 여부
6. GitHub Pages 하위 경로에서 정적 자원 로딩
7. 신규 본편 스테이지의 첫 플레이와 재플레이가 본편 저장을 섞지 않는지 확인
8. 목표어 또는 스테이지 구성이 바뀌었다면 `node tools/vocabulary-lifecycle-audit.cjs`를 실행해 생애주기 데이터와 실제 `words[]`가 일치하는지 확인

현재 기준선은 `legacy/tutorial-v03.html`과 루트 `index.html` 조합이다. 길목 G1 `進入 / 退出`은 iPhone 13 mini Safari 실기기에서 판정과 상황형 길표지 조사를 확인했다.
