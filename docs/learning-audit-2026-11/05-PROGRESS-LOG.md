# 언어 학습·직독직해 감사 — 진행 상황판 (Progress Log)

- **최종 갱신:** 2026-12-31
- **직전 배포 기준:** `2815310` (`main` 푸시 · GitHub Pages 배포 완료 `#46803413138` · **게임 2.0 릴리즈 마감(Post-Audit 2) Stage 1~3 완료 · Stage 4~6 예정** · 이전 기준 `33c1e3f`)
- **기존 저장·해금 상태:** 무변경 보존 (구 독립 시험판 `tower-reading-p1-test/` · `tower-reading-v03-pilot/` · `inn-layer-test/` 껍데기는 2026-12-01 정리 완료, 여관 로비 자산은 `assets/inn-lobby-c/`로 정식 이전, 현역 시험판은 `playtest.html` 단일 유지)

---

**2026-12-31 · [종합 진단과 확정 원칙](../GAME-REVIEW-2026-12.md)** — 현실 예문 유지·소재 라벨 구분, 복습 추천 없는 완전 자율과 문맥 속 재사용, 1장·북쪽 숲 동결 및 본편 핵심 표현과 실전 읽기 연습의 지속 확장, 이야기·여관 전체 주음과 장문 낯선 말 주음·선택형 대만 중국어 듣기를 기준으로 삼는다.

**A-1/A-2 + 문서화 패치(로컬)** — 초반 4편 원본 통합·관문 호칭 복원, 高負荷 주음·2-2 배지·학술탑 소재 라벨, 2장 여행 메뉴·여관 아이콘과 기념품 간격·짧은 화면·주음 가독성, 설정·단어장·여관·시험판 문구를 정비했다.

**Stage 4 로컬 구현 완료 · 배포 및 실기기 검수 대기** — 12인 전용 초상화와 학술탑 공통 기호, 11개 장소별 배경색, 북쪽 숲 아이콘, 여관에서 내 방으로 바뀌는 장소명과 주음을 적용했다. 혼동 비교는 10묶음으로 확장해 `因此`와 끝마을 6어를 비교하고 해당 스테이지로 이동할 수 있다.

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
| **Step 4 (학술탑 1차 개편)** | 학술탑 **5개 기능 층 허브 개편·1~5층 진입부 통일** · v0.3 공용 엔진 본편 통합(**1층 `1-1~1-4` + `1-5` 복원 정제 · 2층 `2-1` · 3층 `3-3`(`因為·因而·從而·進而`) 신설 + `3-4 04A` 중국어화 · 4층 `4-1`**) · 1장 조작 마찰 3곳 패치 · 장별 격리 시험판(`playtest.html`) | **완료 (실기기 확인 완료)** | `5e1250b` → `dd9dca8` → `fd5ac23` → `cf3c0a8` → `4f4888a` · [playtest.html](../../playtest.html), [academic-tower-v03-runtime.js](../../src/academic-tower-v03-runtime.js), [academic-tower-er-04a-runtime.js](../../src/academic-tower-er-04a-runtime.js), [academic-tower-content.js](../../src/academic-tower-content.js) |
| **Step 3 (2장 P2 개편)** | **2장 회의소 01 · 끝마을 01** 현장 직독직해 개편 — 회의소 4스텝(`本/該` 작성자 시점 대조 탭 · `該批貨` 원문 직접 지목 · 발언↔회의록 대조 · `邊境村來信` 외부 관점 판정) + 끝마을 5스텝(소문 vs 공고 제한 구간 직접 지목 · `限制` 표지판 · 보행/손수레/짐수레 현장 사례 3건 · `目前·暫時` 미확정 검수 및 표지판), B2 초중반(30~50자) + 접이식 무료 힌트 + 구형 P2 저장 호환 + 지명 `물길마을` 통일 | **완료 (실기기 확인 완료)** | `13e14a7` → `d979f21` · [chapter2-field-content.js](../../src/chapter2-field-content.js), [chapter2-field-runtime.js](../../src/chapter2-field-runtime.js), [flow-signs.js](../../src/flow-signs.js), [smoke_chapter2_p2.py](../../tests/smoke_chapter2_p2.py) |
| **Post-Audit 1 (2장 완결 P3)** | **회의소 02(합동 회의 · 대도시 요청서, `其·此·因此`) → 여관 방(짐 추스르기) → 끝마을 02(대도시 출발 관문, `前者·後者·此外`)** — B2 후반 복문 · 신규 표지판 SVG 4종(`yinci·qianzhe·houzhe·ciwai`) · 회의소 01·02 완료 직후 여관 이야기 자동 연결 · `chapter2-complete` 마일스톤 · `playtest.html` `chapter2-p3` 프리셋 | **완료 (Pages 배포 · 실기기 1차 확인 + 자동연결 반영)** | `dd31ca6` → `33c1e3f` · [chapter2-field-content.js](../../src/chapter2-field-content.js), [flow-runtime.js](../../src/flow-runtime.js), [flow-signs.js](../../src/flow-signs.js), [chapter2-p3.test.cjs](../../tests/chapter2-p3.test.cjs), [smoke_chapter2_p3.py](../../tests/smoke_chapter2_p3.py) |
| **Post-Audit 2 · Stage 1~3 (2.0 전반 마감)** | **Stage 1:** 2.0 릴리즈 명세 확정 · **Stage 2:** 월드맵 1탭 진입/마커↔패 분리/2장 세계 반응/여관 Lv.2/학술탑 시리얼번호 통일 + 시험판 여관 마커 복구 · **Stage 3:** 프롤로그~2장 95편 전체 통독·윤문·주음부호 100% 동기화 | **완료 (Pages 배포 · Stage 2 본편 실기기 확인, Stage 3 검토 대기)** | `291b0ef` → `1f8e3a2` → `2815310` · [RELEASE-2.0-SPEC-v0.1.md](../RELEASE-2.0-SPEC-v0.1.md) |
| **Post-Audit 2 · Stage 4~6 (Stage 4 로컬 구현 완료)** | **Stage 4:** 12인 초상화 개성 정비(안 A · 학술탑 공통 기호) · 장면 연출 · 혼동 비교 7어 추가 → **Stage 5:** 릴리즈 QA(P3 CI·2장 핸드오프 편입·구저장 호환·실기기 완주) → **Stage 6:** 2.0 정식 선언 & 문서 현행화 | **Stage 4 로컬 구현 완료 · 배포 및 실기기 검수 대기** | 기준: [RELEASE-2.0-SPEC-v0.1.md](../RELEASE-2.0-SPEC-v0.1.md) |

---

## 2. Step 1 ~ Step 4 확정된 설계·구현 원칙 (새 세션 인계용)

Step 4 실기기 피드백 반영 및 Step 3 이후 작업을 진행할 때 반드시 유지할 합의 사항:

1. **표지판 심상 언어 (ADR-07):** 화려한 일러스트나 반복 텍스트 박스 대신 좌→우 의미 흐름을 1초에 보여 주는 미니멀 도로표지판 SVG([src/flow-signs.js](../../src/flow-signs.js)) 사용.
2. **학습·적용 리듬 (조정안 A):**
   - 학습/비교: `단어 뜻·주음 → 표지판 도식 + 1줄 심상 → B2 후반 예문`
   - 적용 문제: 문장·선택지 먼저 제시 → 답 선택 후 표지판 도식 공개, 학습 문장과 적용 문장은 소재를 완전히 분리.
3. **스포일러·메타 문구 금지:** 문제 질문/힌트에 목표 표지어나 답을 좁히는 메타 힌트를 넣지 않고, 기능·흐름을 설명하는 불필요한 안내문구도 빼고 학습자에게 필요한 문장만 남김.
4. **진도 연동 방식 (안 C 확장형):**
   - 단어장 `혼동 비교`는 본편에서 1개 이상 만난 묶음을 기본 노출하고, 미조우 묶음은 `아직 안 만난 묶음 더 보기 (N)` 토글로 자유 열람.
   - `읽기 연습` → `표지어 비교 (N)`에서 진입할 때는 진도와 무관하게 즉시 열람하며 본편 발견 기록을 오염시키지 않음.
   - 해금된 스테이지/연구실은 비교 카드에서 `연습하러 가기` / `다시 연습하기`(리플레이 · 본편 저장 불변)로 직행.
5. **학술탑 5개 기능 층 허브 & v0.3 본편 계약:**
   - 1층(수로 기록대)~5층(바깥 서신·편찬실) 탭 바는 표시 계층으로 분리하고 기존 `stageId`·저장·해금(`hasRainPassed` 04A 큰비 전 숨김, 03B 구 세이브 예외, `academic-tower-arrival` beat 5 분기 인덱스)을 100% 보존.
   - 신규 자유 연구실(`2-1 academic-tower-turn-03d-concession`, `4-1 academic-tower-turn-03c-epistemic`)은 공용 [src/academic-tower-v03-runtime.js](../../src/academic-tower-v03-runtime.js) 엔진으로 실행하며, 여정·단어장 「혼동 비교」 직행과 동기화 유지.
   - **전 층 공통 vs 층별 특색 구분 (2026-12-01 확정 · [01B §6](01B-ACADEMIC-TOWER-BLUEPRINT.md#6-전-층-공통-뼈대-vs-층별-특색-구분-2026-12-01-사용자-확정)):** 시각 언어·연구 시트·`FlowSigns`·중국어 4종 과제(`reading-v03`)·B2 후반 난이도·기본 방 자유 진입은 전 층 공통으로 통일하고, 문서 장르·독해 시선·시그니처 변주(`1-5` 복원 cloze, 3층 `04A` 현장 답사 SVG 도면 분리, 5층 장문 열람실 등)로 층별 개성을 부여.
6. **보존해야 할 기존 계약:**
   - `index.html`의 `<meta name="cwt-build" content="2026-11-02-inn-interaction-c-v1">`는 [tests/smoke_inn_public.py](../../tests/smoke_inn_public.py) 공개 검증과 묶여 있으므로 별도 갱신 합의 없이 변경하지 않음.
   - 수정한 JS/CSS 파일은 `index.html`의 `?v=` 쿼리를 반드시 올려 iPhone Safari 캐시를 무효화.
   - 기존 저장 키·백업 포맷·`assets/inn-lobby-c/`·`playtest.html`은 별도 합의 전까지 보존.

---

## 3. 커밋 및 검증 기록 (2026-11-30 ~ 2026-12-01)

- `9dc9489`: 언어 학습 감사 문서(`00~05`) + `tower-reading-v03-pilot/` 초기 구현
- `e49eaca`: 완료된 구 여관 스냅샷(`inn-interaction-test/`, `inn-integration-test/`) 및 503 장애 원인이던 중복 CI 스텝 정리, `smoke_tower_reading_v03_pilot.py` CI 추가
- `19b7e1b`: v0.3 파일럿 미니멀 의미 흐름 표지판 SVG 리디자인
- `88d1023`: 조정안 A, 4탭 균형, 소재 분리, 답 선택 후 도식 공개 반영
- `350bdbc`: 적용 문항 힌트/스포일러 제거 + 자동 스포일러 방지 단위검사 추가
- `413a2a9`: 불필요한 기능/흐름 설명 문구 정리
- `caa4707`: 공용 `FlowSigns` SVG + 단어장 「혼동 비교」 8개 묶음/같은 한자 색인 + `읽기 연습` `표지어 비교` 서랍 추가 + `smoke_lexicon_confusion.py` CI 추가
- `9502d2d`: 「혼동 비교」 안 C 진도 연동 + `연습하러 가기 / 다시 연습하기` 스테이지 직행 구현 (`node tools/verify-content.cjs` 420개 단위검사·7개 감사 통과 + `smoke_lexicon.py` / `smoke_reader.py` / `smoke_return_context.py` / `smoke_lexicon_confusion.py` Chromium·WebKit 통과 + 사용자 iPhone Safari 확인 완료)
- `ee41482` → `2d7c999` → `25578ce` → `3cc5296`: 문서 3계층 정비(`docs/`·`docs/reference/`·`docs/archive/`), 구 워크플로 정리, 핵심 학습·게임 지향 명문화, Step 4 선행 및 2장 마감 로드맵 동기화
- `5e1250b` **(2026-12-01 · Step 4 구현·푸시·자동검증 완료):**
  - 학술탑 5개 기능 층 허브 개편(`1층 수로 기록대`~`5층 바깥 서신·편찬실`, 5층 탭 바, 기존 `stageId`/저장/해금/04A 큰비 전 숨김/03B 구 세이브 예외 100% 보존) + `academic-tower-arrival` `地下密庫` vs `整理層` 서사 피벗(beat 5 분기 인덱스 보존, 입장 직후 5층 허브 개방)
  - v0.3 공용 엔진 본편 통합(`src/academic-tower-v03-runtime.js`, `src/academic-tower-v03.css`, `FlowSigns` `{ pending }` 확장) + 신규 자유 진입 2개 방(`2-1 academic-tower-turn-03d-concession`, `4-1 academic-tower-turn-03c-epistemic`, 정사 손질 `一場豪雨`·`河岸舊圖`) + 신규 도입/결말 스토리 4종 및 주음 + TBCL/어휘 생애주기(97어휘)/단어장 「혼동 비교」 2층·4층 직행 연동
  - 1장 조작 마찰 3곳 패치(G5 활성 주체 링·스윙 CSS 특이성 수정, 하단 `#undoBtn` 우측 열 고정, 비통과 인접 대상 1탭 실행)
  - 검증: `node tools/verify-content.cjs` **430개 단위검사·7개 감사 전수 통과**, Playwright 브라우저 스모크 21종 통과 (`smoke_academic_tower*`, `smoke_tower_unlock_conditions`, `smoke_lexicon_confusion` Chromium+WebKit, `smoke_journey*`, `smoke_ux`, `smoke_return_context`, `smoke_reader`, `smoke_gate_*`, `smoke_north_forest*`, `smoke_first_free_quest`, `smoke_tower_reading_*`) — `main` 푸시·GitHub Pages 배포 완료, 사용자 iPhone Safari 실기기 피드백 대기.
- **2026-12-01 (실기기 검수용 장별 시험판 추가 · 합의 문서화 · 학술탑 허브 1~5층 진입부 통일):**
  - [01B §6](01B-ACADEMIC-TOWER-BLUEPRINT.md#6-전-층-공통-뼈대-vs-층별-특색-구분-2026-12-01-사용자-확정): 학술탑 전 층 공통 뼈대(`reading-v03` · `FlowSigns` · B2 후반 · 자유 진입)와 층별 특색(`1-5` 복원 cloze, 3층 `04A` 현장 답사 분리 등) 구분 확정.
  - `dd9dca8` · [playtest.html](../../playtest.html) + [src/playtest-runtime.js](../../src/playtest-runtime.js): 기기 본편 저장(`localStorage`)을 전혀 건드리지 않고 메모리 격리 저장소로 **1장 / 북쪽 숲 / 2장 / 학술탑** 진입 지점을 자유롭게 선택할 수 있는 별도 시험판 페이지 추가 (`tests/playtest-launcher.test.cjs` · `tests/smoke_playtest.py` 검증).
  - `fd5ac23` · 학술탑 허브 1~5층 진입부 통일(1안 적용): 1층 전용 `renderFloorOne`(어두운 가로 띠·연결선·별도 요약문·배지 예외)을 제거하고 전 층 동일 `renderFloor` 단일 카드 목록·`themeKo · noteKo` 요약·통일 배지(`이야기 연구`/`자유 연구`/`현장 답사`)로 정비, 3층 `04A` 번호를 `3-4`로 분리해 `3-1` 중복 해소 (`node tools/verify-content.cjs` 434개 단위검사·7개 감사 + Playwright 5종 통과).
- `cf3c0a8` **(2026-12-01 · 학술탑 1·3층 v0.3 공통 뼈대 정렬 3단계 완료):**
  - **1단계 (3층 `3-3` 자유 연구실 신설):** `academic-tower-turn-04b-er-progression`(`因而 · 從而 · 進而`) `reading-v03` 방, 도입·결말 이야기 2종 및 주음(90편·890문자열 감사 통과), 어휘 생애주기, 단어장 「혼동 비교」 3층 직행 연동 추가(큰비 전에도 3층 자유 진입 가능).
  - **2단계 (1층 `1-1~1-5` v0.3 전환 및 `1-5` 정제):** 안정 `stageId`·`STAGES` 순서·`stage.words`·해금·스토리·`04-faner` `ranPrelude`를 100% 보존한 채 `1-1~1-4`를 `reading-v03` B2 후반 복문·표지판 SVG·중국어 조작으로 전환, `1-5`는 구 `tasks` 덮어쓰기를 걷어내고 `connector-cloze`(B2 후반 밀도 · 메타 스포일러 질문 제거 · 확인 후 `FlowSigns` 공개)로 정제.
  - **3단계 (3층 `3-4 04A` 현장 답사 중국어화):** 기존 SVG 관찰 도면 3종·체크포인트 저장(`sideResearchProgress`)·G3 발견 계약을 100% 보존하면서 T2~T5 선택지를 중국어 현장 보고 문장으로 전환, 상시 번역 대신 접이식 어휘 힌트(`<details class="academicErGloss">`) 도입, 확인 후 `FlowSigns` SVG 공개 연동.
  - 검증: `node tools/verify-content.cjs` 전수 통과 + Playwright 모바일 회귀 12종 전수 통과(`smoke_academic_tower*`, `smoke_tower_unlock_conditions`, `smoke_lexicon_confusion` Chromium·WebKit, `smoke_playtest`, `smoke_ux`, `smoke_journey*`).
- `4f4888a` **(2026-12-01 · 3층 `3-3` `因為` vs `因而` 자리·방향 대조 추가 · 학술탑 1차 개편 완료):**
  - `FlowSigns`에 `yinwei`(`因為 · 원인 앞`) 표지판 신설 및 `yiner`(`因而 · 결과 앞`) 짝 정비, 3층 `3-3` 비교 탭을 4탭(`因為·因而·從而·進而`)으로 확장(목표어 `stage.words` 불변), 단어장 「혼동 비교」 `conf-er-family`에도 `因為 vs 因而` 최소 대조쌍 추가 (`node tools/verify-content.cjs` + `smoke_lexicon_confusion.py` + `smoke_playtest.py` 통과 · 사용자 학술탑 1차 개편 완료 확정).

- **2026-12-01 (CI 배포 파이프라인 병렬화·캐시 개편 & 구 시험판·자산 경로 정리):**
  - `.github/workflows/deploy.yml`을 단일 직렬 잡에서 `static-checks` → 5개 병렬 브라우저 스모크 잡(`smoke-core-ch1` · `smoke-tower` · `smoke-layouts` · `smoke-journey` · `smoke-safari`) → `deploy` 구조로 개편, `docs/**`/`**/*.md` 경로 제외(`paths-ignore`), 실패 시 스크린샷 업로드, 공용 캐시 액션(`.github/actions/setup-playwright/action.yml`) 도입.
  - 여관 로비 런타임 자산(`scene.json` · `assets/`)을 `assets/inn-lobby-c/`로 정식 이전(`src/inn-lobby-runtime.js` · `index.html` `?v=` · `tools/build-inn-mobile-assets.py` · `tests/inn-layer-model.test.cjs` 갱신).
  - 역할 종료된 구 독립 시험판(`tower-reading-p1-test/` · `tower-reading-v03-pilot/` · `inn-layer-test/` 껍데기) 및 고아 `inn-integration-test` 테스트·하네스 파일 정리 (`playtest.html` 단일 시험판 유지).

- **2026-12-01 (Step 3 구현·자동검증·1차 실기기 피드백 반영 — 2장 회의소 01 · 끝마을 01 직독직해 개편):**
  - 사용자 방향 확정: Step 3 먼저 완성·실기기 검수 → P3는 **회의소 02(합동 회의·요청서) → 여관 방 → 끝마을 02(대도시 출발 관문)** 후반 2판 구조로 확정. 2장 P2 문장 밀도는 **B2 초중반(30~50자)** + 접이식 무료 어휘·주음·해석 서랍으로 시작해 P3에서 B2 후반으로 올리는 계단식 구성 채택.
  - **회의소 01(`council-stage-01-minutes`, `該·本`, 4스텝):** ① 물길마을 회의록 ↔ 끝마을 회신 작성자 시점 대조 탭(`FlowSigns` `ben`/`gai`) → ② 연속 발언+회의록 원문 위 `該批貨` 선행사(`新一批貨`) 직접 탭 → ③ 장인골·물가 주민 발언 vs 회의록 대조(오답 시 원문 근거 하이라이트) → ④ `邊境村來信` 외부 시점 `該鎮` 판정.
  - **끝마을 01(`border-stage-01-notice`, `目前·暫時·限制`, 5스텝):** ① 행상 소문 vs 현장 공고 제한 구간(`通往外地的部分路段`) 원문 직접 탭 + 확인 후 `限制` 표지판(`FlowSigns` `xianzhi`) 공개 → ②~④ 현장 도착 여행자·수레 사례 3건(보행자/경량 손수레/대형 짐수레) 공고 기준 판정 + 상단 공고 원문 근거 하이라이트 → ⑤ 공고만으로 단정할 수 없는 내용 판별 + 확인 후 `目前 · 暫時` 표지판(`muqian`·`zanshi`) 나란히 공개.
  - **실기기 1차 피드백 반영:** 1장과 맞춰 한국어 지명 표기를 모두 `물길마을`로 통일(중국어 원문 `三溪鎮` 유지, 학술탑 2층 안내 문구 1곳 포함) + 공용 `FlowSigns`에 `xianzhi · muqian · zanshi` 3종 도로표지판 SVG 신설 및 끝마을 01 핵심 순간 공개(안 A) 적용.
  - **보존·호환:** 기존 `STAGES`(49개)·목표어 5개·도입/결과/여관보고 스토리·`prior` 선방문 대사·단어장 「혼동 비교」 직행·`cwt-build` 메타 100% 보존, `validDraft`/`upgradeDraft`로 구형 P2 진행 중 저장·백업과 신형 v2 draft 양방향 호환 구현, `index.html` `?v=20261201-step3b` 갱신.
  - **검증:** `node tools/verify-content.cjs`(420개 단위검사·7개 감사 전수 통과), `node tools/vocabulary-lifecycle-audit.cjs`(97어휘·137배치 통과), `tests/smoke_chapter2_p2.py`(Chromium·WebKit 양순서·legacy·중단/백업복원·오답 하이라이트·표지판 SVG 공개·여관보고·재플레이 불변·44px 터치타겟·가로 스크롤 0 전수 통과).

- `dd31ca6` → `33c1e3f` **(2026-12-01 · 2장 완결 P3 배포 완료 · 회의소→여관 자동 연결 패치 · `AGENTS.md` 배포 확인 규칙 추가):**
  - **회의소 02(`council-stage-02-joint`, `其·此·因此`, 4스텝, B2 후반):** 회의소 01 + 끝마을 01 모두 완료(순서 무관) 시 해금. 도입 7 beats → ① `其` vs `此/因此` 대조 탭 → ② 합동 회의록 연속 원문 위 `其` 선행사 직접 탭 → ③ `因此` 근거 범위 판정 → ④ 대도시 공식 지원 요청서 초안 정밀 검수(`上述情況`) → 결과 4 beats.
  - **여관 방 짐 추스르기(`chapter2-inn-departure-prep`, 5 beats) & 자동 연결(`33c1e3f`):** 회의소 01 완료 직후 `회의 이야기 전하기`가 바로 이어서 재생(종료 시 여관 로비)되고, 회의소 02 완료 직후 `떠나기 전, 방에서`(여관 로비 인사 2 beats + 소년의 방 짐 추스르기 3 beats)가 바로 이어서 재생(종료 시 월드맵 · 끝마을 02 개방). 중단 시 여관 로비 안전망 유지 + 합동 회의 이후 과거 첫 회의 보고 노출 차단.
  - **끝마을 02(`border-stage-02-departure`, `前者·後者·此外`, 4스텝, B2 후반):** 도입 4 beats → ① `前者/後者` 두 출발 편(도보+북쪽 역참 환승 vs 경량 연락편 동행) · `此外` 추가 조건 비교 탭 → ② 대도시행 안내문 원문 위 `前者` 직접 탭 → ③ 공식 요청서 지참 여행자의 `此外` 추가 절차(`路程回執`) 판정 → ④ 오늘 바로 요청서를 전하려는 소년의 최종 출발 편 선택 → 2장 완결 에필로그 6 beats(`milestone: 'chapter2-complete'`, 이후 물길마을 자유 여행 유지).
  - **시스템·데이터·표지판·플레이테스트:** `FlowSigns` 4종(`yinci·qianzhe·houzhe·ciwai`) 신설, 신규 6어휘 `WORDS`/TBCL/생애주기(103어휘·143배치)/단어장 등록 및 「혼동 비교」 `conf-reference`에 `회의소 02` 직행 추가, 스토리 5편 주음(95편·936문자열) 및 공간 바인딩 등록, `stage-reference` 지역별 `01/02` 그룹핑, `world-runtime` 다중 스테이지 진입·대기 안내 지원, `playtest.html`에 `2장 · 후반부 (합동 회의부터)`(`chapter2-p3`) 프리셋 추가.
  - **운영 규칙(`AGENTS.md` §6):** `main` 푸시 시 백그라운드 작업(`gh run watch` 등)으로 GitHub Actions/Pages 배포 완료를 확인한 뒤에 최종 보고하도록 명문화.
  - **검증·배포:** `node tools/verify-content.cjs`(425개 단위검사·7개 감사 전수 통과), `node tools/vocabulary-lifecycle-audit.cjs`(103어휘·143배치 통과), Playwright 모바일 회귀 8종 전수 통과(`smoke_chapter2_p2`, `smoke_chapter2_p3` Chromium·WebKit, `smoke_ux`, `smoke_playtest`, `smoke_inn`, `smoke_chapter2_rain`, `smoke_lexicon_confusion`, `smoke_journey_numbering`), GitHub Pages 배포 및 실배포 공개 URL 검증 성공(`#46601330611` → `#46605489805`).

- `291b0ef` → `1f8e3a2` **(2026-12-01~02 · Post-Audit 2 Stage 1~2 완료 · 배포 `#46674607675` → `#46790720094`):**
  - **Stage 1 (명세 확정):** [RELEASE-2.0-SPEC-v0.1.md](../RELEASE-2.0-SPEC-v0.1.md) 확정 — 2.0을 「물길마을 편 완결(서장 마감)」으로 정의, 6개 마감 축 및 3장 이관 범위(일러스트 화풍 초상화 안 B · 여관 2차 대정비 · 학술탑 빈 슬롯) 합의, 단계별 완료 후 사용자 검토 주기 확정.
  - **Stage 2 (구조·거점·번호 마감):**
    - 월드맵 진입 3원칙 적용(잠김·대기·최초 방문 1회·다갈래만 시트; 재방문 여관/학술탑/진행 중/완료 후 다시 연습하기만 남은 구역 1탭 즉시 이동; 북쪽 숲 이중 시트 제거 및 단일 시트 통합).
    - 마커↔`○○패` 역할 분리(마커 `🪧`·시트 `받은 증표` 중복 제거 → 소년의 방 단일 전시; 회의소·끝마을 완료 `✓` 통일; 큰비 후 미확인 첫 풍경 `✦` 새 소식 표시).
    - 2장 완결 세계 반응(`2장 완결 · 떠날 채비` 헤더, 여정 안내, 백업 요약 `chapter2Complete`, `회의 이야기 전하기` 여정 재열람, 끝마을 01 선방문 후 여관 보고 `after-border` 분기, 학술탑 04A 완료 시 회의소 02 `after-04a` 2줄 연결).
    - 여관 레벨 2 정비(2장 완결 후 맑은 로비 복원, 시점별 주인 대사 4단계·루비 주음, 로비 사물·기념품 주음 전면 보강, 주인 대기 황금빛 알림, 로비 1장 결말 `이야기하기` 버튼, 열쇠 보유 시만 방 제목 `⌑` 표시, 방 가구 1줄 문구, 책상→「읽기 연습」 왕복 연결, 2장 완결 기념품 `路程回執` 책상 배치).
    - 학술탑 시리얼번호 통일(1~4층 `층-순번` 통일, 3층 화면 번호만 `3-1` 원인·방법·진전 / `3-2` 비가 그친 물길 / 예정 `3-3·3-4`로 정렬, 내부 ID·저장 100% 보존).
  - **실기기 피드백 핫픽스 (`1f8e3a2`):** 시험판(`playtest.html`) 1장 완료 이후 8개 프리셋에 누락됐던 `inn-unlocked` 마일스톤을 복구해 2장·북쪽 숲 시험판에서도 여관 마커 및 1탭 로비 입장이 정상 동작하도록 수정 + 자동 회귀 테스트 추가.
- `2815310` **(2026-12-02 · Post-Audit 2 Stage 3 완료 · 배포 `#46803413138`):**
  - **프롤로그~2장 95편 전체 통독·윤문:**
    - 1장·결말: `chapter1-room-finale` 기념품 배치를 실제 방(상자 위 통행패 · 벽의 짐수레 길잡이패와 공방 수리패)과 한·중 일치, `market-after-m8` 중국어 오기(`從哪裡回來`→`回到哪裡`)·구지명(`市場/路口`→`市集/關口`) 교정, 소년/길지기/수레꾼/여관 주인 말투 및 확정 용어 통일.
    - 북쪽 숲·학술탑: 대사 내 마크다운 백틱(`` `卻` `` 등) UI 노출 수정, 현대어(`카운터·펜·베어링·후속 모니터링·암거`) 및 메타 피드백 문구 순화, `舊錄`→`舊記錄`·`연구원분`→`연구원님` 통일.
    - 2장 전체: 여관 주인 호칭 오기(`주인아저씨`/`老闆`→`주인아주머니`/`老闆娘`) 교정 및 `여관 주인` 표기 통일, `chapter2-inn-departure-prep` 방 기념품 배치 일치, 회의소 01 문서 시점 어긋남(`昨日召開會議`→`即將召開會議`, 사전 서신/연락 통지) 교정, 끝마을 02 현대 교통·행정 용어(`接駁車·客車·午後班車·鎮公所`→`輕車·輕便車隊·午後定期車班·會議所`) 세계관 순화, 2장 엔딩 마지막 beat 서사 여운 윤문.
  - **주음부호 100% 동기화 & 검증:** 변경된 중국어 스토리 10문장 + 2장 현장 문서 24건 주음 동기화(`story-pronunciation-audit.cjs`: 95편 940문자열 0오류, `story-handoff-audit.cjs`: 111건 0이슈, `vocabulary-lifecycle-audit.cjs`: OK, 전 브라우저 스모크 및 공개 URL 검증 3종 통과).

---

## 4. 다음 세션 시작 지점 (Post-Audit 2 · 게임 2.0 Stage 4~6)

> **진행 규칙:** 사용자 합의에 따라 **단계별로 구현·배포한 뒤 멈추고 검토 시간**을 갖는다. 상세 명세는 [RELEASE-2.0-SPEC-v0.1.md](../RELEASE-2.0-SPEC-v0.1.md) 기준.

### 시작 시 먼저 확인할 것
- 직전 배포된 **Stage 3(전체 윤문, `2815310`)** 및 시험판 여관 마커 복구(`1f8e3a2`)에 대한 사용자 실기기 검토 피드백이 있으면 Stage 4 검토에 반영.

### Stage 4 · 비주얼 · 연출 · 도감 마감 (로컬 구현 완료 · 배포 및 실기기 검수 대기)
1. **12인 초상화 개성 정비 (안 A · 깔끔한 벡터 아이콘 통일, 인물당 기본 1종, 표정 분기 없음):**
   - **신규 전용 4종:** `소년`(전용 상반신), `서기`(2장 회의소 누락 해소), `수로 기록 연구원`(장인 중복 해소), `학술탑 문지기`(길지기 중복 해소).
   - **학술탑 소속 표시:** `수로 기록 연구원`과 `학술탑 문지기`는 **가슴 중간에 공통의 학술탑 기호**를 표시하고, 얼굴·머리·인상·소품으로 개성을 뚜렷하게 구분.
   - **기존 8종 개성 강화:** 행상·길지기·장인·장터지기·여관주인·수레꾼·채집인·주민이 40px에서도 0.5초 만에 구분되도록 실루엣·헤어·포인트 컬러·소품 리디자인.
2. **스토리 장면 연출 보강:**
   - 스토리 상단 배경색을 지역별 분위기에 맞게 구분 + 미연결된 `subplace-north-forest.svg` 연결.
   - 한 이야기 안의 장소 전환(`beat.scene`, 예: `떠나기 전, 방에서`의 `여관` → `내 방`)을 일반화.
3. **단어장 「혼동 비교」 7어 추가:**
   - 단어장 「혼동 비교」에 끝마을 어휘(`目前·暫時·限制`, `前者·後者·此外`)와 `因此` 비교·스테이지 직행 보강.

### Stage 5 · 릴리즈 QA & 안전망 보강 (Stage 4 검토 후)
- `.github/workflows/deploy.yml` 및 `tools/verify-content.cjs --browser`에 `tests/smoke_chapter2_p3.py` 등 최신 스모크 편입, `tools/story-handoff-audit.cjs`에 `src/chapter2-field-content.js` 포함, 주음 자동 감사에 학술탑 어휘 힌트·2장 문서·혼동 도감 편입.
- 구버전(1장 완료 · 2장 중간) 저장 호환성 점검 및 iPhone Safari 실기기 최종 완주 검수.

### Stage 6 · 2.0 정식 런칭 & 문서 현행화 (Stage 5 검토 후)
- 최종 `main` 배포 확인 + 구버전 문구(“2장 미구현” 등)가 남아 있는 기획·현황 문서 2.0 기준 동기화 → 3장(대도시 · 초상화 안 B 일러스트 전환 · 여관 2차 대정비) 출발선 정리.
