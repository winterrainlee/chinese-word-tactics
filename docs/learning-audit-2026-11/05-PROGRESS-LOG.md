# 언어 학습·직독직해 감사 — 진행 상황판 (Progress Log)

- **최종 갱신:** 2026-11-30
- **기준 커밋:** Step 2 반영 중 (`main`)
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
| **Phase 4** | 핵심 아키텍처 결정표(**ADR-01~06**) 및 4단계 수직 슬라이스 로드맵 **사용자 확정** | **완료** | [04-ARCHITECTURE-DECISIONS.md](04-ARCHITECTURE-DECISIONS.md) |
| **Step 1 (파일럿)** | `tower-reading-v03-pilot/` (2층 4탭 `固然·雖然·縱然·依然` + 4층 4탭 `顯然·必然·當然·不盡然`) — **조정안 A · 소재 분리 · 답 후 도식 공개 · 스포일러/불필요 안내문 제거 완료** | **방향 합의 완료 · Step 2 전환 준비** | [tower-reading-v03-pilot/](../../tower-reading-v03-pilot/index.html) |
| **Step 2** | 단어장 「혼동 비교」 횡단 도감 MVP (`src/flow-signs.js`, `src/lexicon-confusion-content.js`) + `읽기 연습` 표지어 비교 서랍 비침습 연결 | **구현·자동검증 완료 · 실기기 확인 대기** | `src/flow-signs.js`, `src/lexicon-confusion-content.js`, `tests/smoke_lexicon_confusion.py` |
| **Step 3** | 2장 회의소 01 · 끝마을 01 원문 직접 지목 + `本鎮/該鎮` 관점 대조 개편 | **대기** | — |
| **Step 4** | 학술탑 5개 층 허브 개편 · 본편 순차 반영 · 1장 조작 3곳 핀포인트 패치 | **대기** | — |

---

## 2. Step 1 (`9dc9489`) 검증 및 GitHub Actions 장애 원인 기록

### 로컬 자동검증 (모두 통과)
- `node --check tower-reading-v03-pilot/{model.js,app.js}` 통과
- `node tools/verify-content.cjs` 통과 (신규 `tests/tower-reading-v03-pilot.test.cjs` + 기존 `tests/tower-reading-p1.test.cjs` 및 전체 어휘·주음·UX·계약 감사 포함)
- `python3 tests/smoke_tower_reading_v03_pilot.py` 통과 (Chromium · WebKit, `375×812` & `320×568`)

### GitHub Actions 실행 `46362049234` 원인 분석
- **실행 링크:** https://github.com/winterrainlee/chinese-word-tactics/actions/runs/46362049234
- **통과 구간 (Step 1~44):** 전체 JS 문법, 전체 단위검사, 전체 콘텐츠 감사, 전체 브라우저 회귀, **Step 40 `Deploy`(GitHub Pages 정적 배포)**, `Verify published reader`, `Verify published inn` 모두 정상 통과.
- **공개 URL 확인:** `https://winterrainlee.github.io/chinese-word-tactics/tower-reading-v03-pilot/` → `HTTP/2 200` 정상 응답 확인 (`last-modified: Mon, 30 Nov 2026 05:57:31 GMT`).
- **실패 지점 (Step 45 — `Verify published inn interaction version and assets`):**
  - 에러 원문: `urllib.error.HTTPError: HTTP Error 503: Service Unavailable` (실행 1초 만에 발생)
  - 원인: 이번 커밋의 코드 결함이 아니라, 기존 `.github/workflows/deploy.yml`의 Step 45가 `inn-interaction-test/` 하위 230여 개 정적 파일을 `ThreadPoolExecutor(max_workers=8)`로 동시 요청하면서 **HTTP 503 재시도 로직이 없어 GitHub Pages CDN의 일시적 503 응답에 즉시 실패**한 것.
  - 영향: Step 40 Pages 배포 자체는 이미 완료되어 `tower-reading-v03-pilot/` 실기기 테스트는 바로 가능. Step 46·48·49(공개 사이트 후속 검증)만 스킵됨.
  - 조치 완료(2026-11-30): 이미 본편 통합·검수가 끝난 구 여관 스냅샷(`inn-interaction-test/`, `inn-integration-test/`) 및 `deploy.yml`의 해당 CI 스텝을 사용자 승인으로 일괄 정리하고, `deploy.yml`에 `smoke_tower_reading_v03_pilot.py` 검증을 추가함. (`inn-layer-test/` 및 본편 공개 검증 `smoke_inn_public.py`는 그대로 보존.)

---

## 3. 다음 작업 (Immediate Next)

1. **Step 2 실기기(iPhone Safari) G6 체감 확인:**
   - 단어장 → `혼동 비교` 탭(8개 혼동 묶음 + `然·而·지시` 같은 한자 색인 + 표지판 도식)
   - `읽기 연습` → 글 읽기 → 하단 `표지어 비교 (N)` 서랍 → 비교 카드 → `←`로 읽기 위치 복귀
2. 피드백 반영 후 **Step 3 (2장 회의소 01 · 끝마을 01 원문 직접 지목 + `本鎮/該鎮` 관점 대조 개편)** 착수.
