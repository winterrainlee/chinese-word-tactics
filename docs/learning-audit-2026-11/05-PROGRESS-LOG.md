# 언어 학습·직독직해 감사 — 진행 상황판 (Progress Log)

- **최종 갱신:** 2026-12-01
- **기준 커밋:** Step 4 워킹 트리 반영 완료 (커밋·Pages 푸시 및 iPhone Safari 실기기 확인 대기 · 이전 기준 `9502d2d`)
- **기존 저장·해금·`tower-reading-p1-test/`·`tower-reading-v03-pilot/` 상태:** 무변경 보존

---

## 1. 단계별 현재 진행 현황

| 단계 | 작업 내용 | 상태 | 근거 / 산출물 |
|---|---|---|---|
| **Phase 0** | 감사 취지, 학습자 기준선(**B2 후반 난이도 · 직독직해 최우선**), 5대 평가 루브릭 확정 | **완료** | [00-CHARTER-AND-PLAN.md](00-CHARTER-AND-PLAN.md) |
| **Phase 1** | 학술탑 본선 01~05 · 통합 03 시리즈(03A~C + P1) · 04A 전수 감사 | **완료** | [01-ACADEMIC-TOWER-AUDIT.md](01-ACADEMIC-TOWER-AUDIT.md) |
| **Phase 1B** | 학술탑 최종 **5개 기능 층 + 층별 종합점검 주기** 청사진 수립 (한자 축은 가로 색인으로 직교 분리) | **완료** | [01B-ACADEMIC-TOWER-BLUEPRINT.md](01B-ACADEMIC-TOWER-BLUEPRINT.md) |
| **Phase 2** | 2장(P1 첫 풍경 · P2 회의소/끝마을 · `COUNCIL-REFERENCE-EXPRESSIONS`) 감사 및 서면어 직독직해 방향 도출 | **완료** | [02-CHAPTER2-COUNCIL-BORDER-AUDIT.md](02-CHAPTER2-COUNCIL-BORDER-AUDIT.md) |
| **Phase 3** | 단어장 「혼동 비교」 도감 · `읽기 연습` 비침습 연결 · 1장 조작 마찰 3곳 핀포인트 감사 | **완료** | [03-CORE-UX-AND-LOOP-AUDIT.md](03-CORE-UX-AND-LOOP-AUDIT.md) |
| **Phase 4** | 핵심 아키텍처 결정표(**ADR-01~07**) 및 4단계 수직 슬라이스 로드맵 **사용자 확정** | **완료** | [04-ARCHITECTURE-DECISIONS.md](04-ARCHITECTURE-DECISIONS.md) |
| **Step 1 (파일럿)** | `tower-reading-v03-pilot/` (2층 4탭 `固然·雖然·縱然·依然` + 4층 4탭 `顯然·必然·當然·不盡然`) — 미니멀 표지판 SVG(ADR-07), **조정안 A**, 학습/적용 소재 분리, 답 선택 후 도식 공개, 스포일러·불필요 안내문 제거 | **완료 (실기기 방향 합의)** | `9dc9489` → `19b7e1b` → `88d1023` → `350bdbc` → `413a2a9` · [tower-reading-v03-pilot/](../../tower-reading-v03-pilot/index.html) |
| **Step 2 (단어장·리더)** | 단어장 「혼동 비교」 횡단 도감 (**안 C 확장형 진도 연동** + `연습하러 가기/다시 연습하기` 직행 + 공용 `FlowSigns` SVG + 같은 한자 `然·而·지시` 색인) + `읽기 연습` 하단 `표지어 비교 (N)` 서랍 비침습 연결 | **완료 (실기기 만족 확인)** | `caa4707` → `9502d2d` · [flow-signs.js](../../src/flow-signs.js), [lexicon-confusion-content.js](../../src/lexicon-confusion-content.js), [lexicon-runtime.js](../../src/lexicon-runtime.js), [reader-runtime.js](../../src/reader-runtime.js) |
| **Step 4 (이번 반영)** | 학술탑 **5개 기능 층 허브 개편**(1층 수로 기록대~5층 바깥 서신·편찬실, `地下密庫` vs `整理層` 서사 피벗) · v0.3 공용 엔진 본편 통합(`03d-concession` 2층 + `03c-epistemic` 4층 + 도입/결말 4종·주음·혼동 비교 4층 직행) · 1장 조작 마찰 3곳 패치 | **구현·자동검증 완료 (실기기 확인 대기)** | [academic-tower-v03-runtime.js](../../src/academic-tower-v03-runtime.js), [academic-tower-hub-runtime.js](../../src/academic-tower-hub-runtime.js), [academic-tower-content.js](../../src/academic-tower-content.js), [academic-tower-journey-content.js](../../src/academic-tower-journey-content.js), [movable-entity-runtime.js](../../src/movable-entity-runtime.js), [interaction-runtime.js](../../src/interaction-runtime.js) |
| **Step 3** | **2장 회의소 01 · 끝마을 01** 원문 직접 지목 + `本鎮 / 該鎮` 관점 대조 + B2 후반 서면어 지시(`該·本·其·此·目前·暫時·限制`) 직독직해 개편 | **대기 (Step 4 후속)** | 설계 기준: [02-CHAPTER2-COUNCIL-BORDER-AUDIT.md](02-CHAPTER2-COUNCIL-BORDER-AUDIT.md) |
| **Post-Audit 1** | **2장 완결 (P3 합동 회의 · 대도시 요청서 · 출발)** — `其·此·因此·前者/後者·上述` 서면어 재지칭과 2장 서사 마감 | **예정** | 기준: [CHAPTER2-STORYLINE-v0.1.md](../CHAPTER2-STORYLINE-v0.1.md), [COUNCIL-REFERENCE-EXPRESSIONS-v0.1.md](../COUNCIL-REFERENCE-EXPRESSIONS-v0.1.md) |
| **Post-Audit 2** | **프롤로그~2장 전체 스토리라인 재점검 · 윤문 · 디테일 업** — 3장(대도시) 진입 전 물길마을 편 전체 대사·연결·어감·연출 마감 패스 | **예정** | 기준: [KOREAN-TITLE-SCENARIO-GUIDE-v0.1.md](../KOREAN-TITLE-SCENARIO-GUIDE-v0.1.md) |

---

## 2. Step 1 ~ Step 2 확정된 설계·구현 원칙 (새 세션 인계용)

새 세션에서 Step 3·Step 4를 진행할 때 반드시 유지할 합의 사항:

1. **표지판 심상 언어 (ADR-07):** 화려한 일러스트나 반복 텍스트 박스 대신 좌→우 의미 흐름을 1초에 보여 주는 미니멀 도로표지판 SVG([src/flow-signs.js](../../src/flow-signs.js)) 사용.
2. **학습·적용 리듬 (조정안 A):**
   - 학습/비교: `단어 뜻·주음 → 표지판 도식 + 1줄 심상 → B2 후반 예문`
   - 적용 문제: 문장·선택지 먼저 제시 → 답 선택 후 표지판 도식 공개, 학습 문장과 적용 문장은 소재를 완전히 분리.
3. **스포일러·메타 문구 금지:** 문제 질문/힌트에 목표 표지어나 답을 좁히는 메타 힌트를 넣지 않고, 기능·흐름을 설명하는 불필요한 안내문구도 빼고 학습자에게 필요한 문장만 남김.
4. **진도 연동 방식 (안 C 확장형):**
   - 단어장 `혼동 비교`는 본편에서 1개 이상 만난 묶음을 기본 노출하고, 미조우 묶음은 `아직 안 만난 묶음 더 보기 (N)` 토글로 자유 열람.
   - `읽기 연습` → `표지어 비교 (N)`에서 진입할 때는 진도와 무관하게 즉시 열람하며 본편 발견 기록을 오염시키지 않음.
   - 해금된 스테이지/연구실은 비교 카드에서 `연습하러 가기` / `다시 연습하기`(리플레이 · 본편 저장 불변)로 직행.
5. **보존해야 할 기존 계약:**
   - `index.html`의 `<meta name="cwt-build" content="2026-11-02-inn-interaction-c-v1">`는 [tests/smoke_inn_public.py](../../tests/smoke_inn_public.py) 공개 검증과 묶여 있으므로 별도 갱신 합의 없이 변경하지 않음.
   - 수정한 JS/CSS 파일은 `index.html`의 `?v=` 쿼리를 반드시 올려 iPhone Safari 캐시를 무효화.
   - 기존 저장 키·백업 포맷·`tower-reading-p1-test/`·`inn-layer-test/`는 그대로 보존.

---

## 3. 커밋 및 검증 기록 (2026-11-30)

- `9dc9489`: 언어 학습 감사 문서(`00~05`) + `tower-reading-v03-pilot/` 초기 구현
- `e49eaca`: 완료된 구 여관 스냅샷(`inn-interaction-test/`, `inn-integration-test/`) 및 503 장애 원인이던 중복 CI 스텝 정리, `smoke_tower_reading_v03_pilot.py` CI 추가
- `19b7e1b`: v0.3 파일럿 미니멀 의미 흐름 표지판 SVG 리디자인
- `88d1023`: 조정안 A, 4탭 균형, 소재 분리, 답 선택 후 도식 공개 반영
- `350bdbc`: 적용 문항 힌트/스포일러 제거 + 자동 스포일러 방지 단위검사 추가
- `413a2a9`: 불필요한 기능/흐름 설명 문구 정리
- `caa4707`: 공용 `FlowSigns` SVG + 단어장 「혼동 비교」 8개 묶음/같은 한자 색인 + `읽기 연습` `표지어 비교` 서랍 추가 + `smoke_lexicon_confusion.py` CI 추가
- `9502d2d`: 「혼동 비교」 안 C 진도 연동 + `연습하러 가기 / 다시 연습하기` 스테이지 직행 구현 (`node tools/verify-content.cjs` 420개 단위검사·7개 감사 통과 + `smoke_lexicon.py` / `smoke_reader.py` / `smoke_return_context.py` / `smoke_lexicon_confusion.py` Chromium·WebKit 통과 + 사용자 iPhone Safari 확인 완료)
- **2026-12-01 (Step 4 구현·자동검증 완료):**
  - 학술탑 5개 기능 층 허브 개편(`1층 수로 기록대`~`5층 바깥 서신·편찬실`, 5층 탭 바, 기존 `stageId`/저장/해금/04A 큰비 전 숨김/03B 구 세이브 예외 100% 보존) + `academic-tower-arrival` `地下密庫` vs `整理層` 서사 피벗(beat 5 분기 인덱스 보존, 입장 직후 5층 허브 개방)
  - v0.3 공용 엔진 본편 통합(`src/academic-tower-v03-runtime.js`, `src/academic-tower-v03.css`, `FlowSigns` `{ pending }` 확장) + 신규 자유 진입 2개 방(`2-1 academic-tower-turn-03d-concession`, `4-1 academic-tower-turn-03c-epistemic`, 정사 손질 `一場豪雨`·`河岸舊圖`) + 신규 도입/결말 스토리 4종 및 주음 + TBCL/어휘 생애주기(97어휘)/단어장 「혼동 비교」 2층·4층 직행 연동
  - 1장 조작 마찰 3곳 패치(G5 활성 주체 링·스윙 CSS 특이성 수정, 하단 `#undoBtn` 우측 열 고정, 비통과 인접 대상 1탭 실행)
  - 검증: `node tools/verify-content.cjs` **430개 단위검사·7개 감사 전수 통과**, Playwright 브라우저 스모크 21종 통과 (`smoke_academic_tower*`, `smoke_tower_unlock_conditions`, `smoke_lexicon_confusion` Chromium+WebKit, `smoke_journey*`, `smoke_ux`, `smoke_return_context`, `smoke_reader`, `smoke_gate_*`, `smoke_north_forest*`, `smoke_first_free_quest`, `smoke_tower_reading_*`) — 사용자 iPhone Safari 실기기 확인 및 `tower-reading-p1-test/`·`tower-reading-v03-pilot/` 사후 청소 여부 판단 대기.

---

## 4. 다음 세션 시작 지점 (Step 4 우선 → Step 3 → 2장 완결 · 전체 윤문)

1. **Step 4 (다음 착수):** [01B-ACADEMIC-TOWER-BLUEPRINT.md](01B-ACADEMIC-TOWER-BLUEPRINT.md), [03-CORE-UX-AND-LOOP-AUDIT.md](03-CORE-UX-AND-LOOP-AUDIT.md), [src/academic-tower-hub-runtime.js](../../src/academic-tower-hub-runtime.js), [src/academic-tower-runtime.js](../../src/academic-tower-runtime.js)를 먼저 확인해 **학술탑 5개 기능 층 허브 개편 + v0.3 패턴 본편 순차 반영 + 1장 조작 마찰 3곳 패치**를 진행한다.
   - **Step 4 학술탑 허브 정비 체크리스트 (필수 확인 6항목):**
     1. **안정 `stageId`·저장 100% 보존:** 기존 `academic-tower-turn-01-que`~`05-synthesis`, `03a-ran-family`, `03b-ran-village`, `04a-er-family`, `academic-tower-turn-foundation` ID와 완료·백업 데이터는 불변 유지하고, 허브 표시 계층(1~5층)만 매핑으로 분리.
     2. **해금·분기 계약 정렬:** `hasRainPassed`(04A 큰비 전 숨김), 기존 03B·04A 진행자 소급 잠금 금지, `workshop-finale` 이후 탑 개방 계약을 유지하면서 ADR-03(1~4층 자유 진입)과의 경계를 착수 시 명확히 확정.
     3. **여정(`academic-tower-journey-content.js`) 동기화:** 내부 ID는 유지하되, 여정 화면의 표시 이름·그룹이 새 5개 층 허브와 어긋나지 않게 일치.
     4. **단어장 「혼동 비교」(`lexicon-confusion-content.js`) 직행 동기화:** 비교 카드의 학술탑 `labelKo`와 신규 4층(`顯然·必然·當然·不盡然`) 방 `stageId` 직행 링크를 새 허브 구조에 맞춰 갱신.
     5. **회귀 테스트 정비:** `smoke_academic_tower*.py`·`smoke_tower_unlock_conditions.py`·`academic-tower` 단위테스트에서 구 허브 DOM 전제와 유지해야 할 저장/해금 계약을 구분해 갱신.
     6. **사후 청소 시점:** v0.3 패턴 본편 안착·실기기 확인 후, 역할이 끝난 `tower-reading-p1-test/`·`tower-reading-v03-pilot/` 정리 여부 결정.
2. **Step 3 → 2장 P3 완결 (한 호흡 연결):** [02-CHAPTER2-COUNCIL-BORDER-AUDIT.md](02-CHAPTER2-COUNCIL-BORDER-AUDIT.md)를 기준으로 **2장 회의소 01 · 끝마을 01**을 원문 직접 지목 + `本鎮 / 該鎮` 관점 대조 중심으로 개편한 뒤, 흐름을 끊지 않고 **P3 합동 회의 · 대도시 요청서 · 출발**까지 이어 2장을 완결한다.
3. **1~2장 전체 스토리라인 재점검 · 윤문 · 디테일 업:** 2장이 완결되면 3장(대도시)으로 넘어가기 전 프롤로그~2장(물길마을 편) 전체의 서사 연결·한중 대사 윤문·인물 톤·디테일을 전면 재점검한다. (학술탑 3~5층 빈 슬롯 채우기 및 `읽기 연습` 보강은 실수요에 맞춰 병행, `inn-layer-test/` 자산 경로 분리는 유지보수로 진행.)
