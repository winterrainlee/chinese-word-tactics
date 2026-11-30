# 언어 학습·직독직해 감사 — 진행 상황판 (Progress Log)

- **최종 갱신:** 2026-11-30
- **기준 커밋:** `9502d2d` (`main` 푸시 · GitHub Pages 반영 · 사용자 iPhone Safari 확인 완료)
- **기존 저장·해금·`tower-reading-p1-test/` 상태:** 무변경 보존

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
| **Step 3 (다음 착수)** | **2장 회의소 01 · 끝마을 01** 원문 직접 지목 + `本鎮 / 該鎮` 관점 대조 + B2 후반 서면어 지시(`該·本·其·此·目前·暫時·限制`) 직독직해 개편 | **다음 세션 착수 예정** | 설계 기준: [02-CHAPTER2-COUNCIL-BORDER-AUDIT.md](02-CHAPTER2-COUNCIL-BORDER-AUDIT.md) |
| **Step 4** | 학술탑 **5개 층 허브 개편** · Step 1 v0.3 패턴의 본편 순차 반영 · 1장 조작 마찰 3곳 핀포인트 패치 | **대기** | 설계 기준: [01B-ACADEMIC-TOWER-BLUEPRINT.md](01B-ACADEMIC-TOWER-BLUEPRINT.md), [03-CORE-UX-AND-LOOP-AUDIT.md](03-CORE-UX-AND-LOOP-AUDIT.md) |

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

---

## 4. 다음 세션 시작 지점 (Step 3)

1. [02-CHAPTER2-COUNCIL-BORDER-AUDIT.md](02-CHAPTER2-COUNCIL-BORDER-AUDIT.md)와 [src/chapter2-field-content.js](../../src/chapter2-field-content.js), [src/chapter2-field-runtime.js](../../src/chapter2-field-runtime.js), [tests/smoke_chapter2_p2.py](../../tests/smoke_chapter2_p2.py)를 먼저 확인한다.
2. **2장 회의소 01 · 끝마을 01**을 한국어 라벨 연결 위주에서 **중국어 원문 구절 직접 지목 + `本鎮 / 該鎮` 관점 대조 + B2 후반 서면어 지시 직독직해** 중심으로 개편한다 (기존 저장 키·`council-stage-01-minutes` / `border-stage-01-notice` 완료 호환 유지).
3. Step 3 완료 및 실기기 확인 후 **Step 4(학술탑 5개 층 허브·본편 순차 반영 + 1장 조작 3곳 패치)**로 이어간다.
