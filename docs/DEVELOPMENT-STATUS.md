# 개발 상황판 · 현행 요약 (2026-12-01)

> **현재 주력 작업:** B2 후반 직독직해 전면 개편 로드맵([ADR-01~07](learning-audit-2026-11/04-ARCHITECTURE-DECISIONS.md)). 세부 진행·커밋·다음 세션 착수 지점은 [학습 감사 진행 로그](learning-audit-2026-11/05-PROGRESS-LOG.md)에서 관리한다.
>
> **과거 상세 일지:** 2026-09 ~ 2026-11-25 누적 개발·검증 로그는 [archive/DEVELOPMENT-STATUS-2026-09-11.md](archive/DEVELOPMENT-STATUS-2026-09-11.md)에 원문 보존한다.

---

## 1. 영역별 현행 상태

| 영역 | 현재 구현 상태 | 검수·다음 단계 | 기준 문서 |
|---|---|---|---|
| **1장 · 북쪽 숲** | 튜토리얼 6판, 길목 G1~G7, 장인골 W1~W7, 장터 M1~M8, 1장 결말, 북쪽 숲 F1~F8 및 후속 의뢰 | `✅` iPhone 13 mini Safari 완주 완료 + 조작 마찰 3곳 패치 완료(`5e1250b`) | [reference/](README.md#3-완료된-본편-구역-확정-스펙-docsreference) |
| **여관 (C 화풍)** | C 로비·소년의 방, 사건 레이어(큰비·의뢰·게시판·기념품), 하단 조사·탐색 헤일로 본편 통합 | `✅` 사용자 실기기 검수 후 본편 반영 완료 (`inn-integration-test/` 등 구 스냅샷 2026-11-30 정리) | [INN-C-INTEGRATION-v0.1.md](INN-C-INTEGRATION-v0.1.md) |
| **읽기 연습 (Reader)** | A1/A2 규칙 + 다글자 표지어 v0.2 + 선택형 구두점 강조 + 하단 `표지어 비교 (N)` 서랍 | `✅` 본편 배포·공개 Chromium/WebKit 검증 및 Step 2 실기기 연동 확인 완료 | [READER-IMPLEMENTATION-v0.1.md](READER-IMPLEMENTATION-v0.1.md) |
| **단어장 · 혼동 비교** | 기존 지역별 보기 + **「혼동 비교」 횡단 도감**(8개 혼동 묶음, `然·而·지시` 한자 색인, 공용 `FlowSigns` SVG, 진도 연동 안 C + 스테이지 직행) | `✅` 2026-11-30 `9502d2d` 배포 및 iPhone Safari 실기기 확인 완료 | [05-PROGRESS-LOG.md](learning-audit-2026-11/05-PROGRESS-LOG.md) |
| **2장 본편** | 큰비 도입 + P1 세 갈래 첫 풍경 + P2 회의소 01·끝마을 01 + **P3 회의소 02(합동 회의·요청서) · 여관 자동 연결 · 끝마을 02(대도시 출발)** | `✅` 2장 완결 배포 완료 (`33c1e3f`, Pages `#46605489805`). **다음 세션: 프롤로그~2장 전체 윤문·디테일 업** | [CHAPTER2-STORYLINE-v0.1.md](CHAPTER2-STORYLINE-v0.1.md) |
| **학술탑 (5개 기능 층)** | 1~5층 통합 허브 + `reading-v03` 본편(`1-1~1-4` · `2-1` · `3-3` · `4-1`) + `1-5` 복원 정제 + `03A·03B` + `3-4 04A` 중국어 현장 답사 + 장별 `playtest.html` | `✅` **학술탑 1차 개편 완료(`4f4888a`)** — 남은 확장 슬롯(`2-4·3-1·3-2·4-2·5층`)은 실수요에 맞춰 추가 | [01B-ACADEMIC-TOWER-BLUEPRINT.md](learning-audit-2026-11/01B-ACADEMIC-TOWER-BLUEPRINT.md) |
| **월드 공간 데이터** | G1 읽기 전용 격자(`world-grid-test/`), G2 최소 사실 카탈로그, G3 지도·이야기·의뢰 비가시 조회 연결 | `🧪` 자동검사 완료. 기존 지도 화면·이동·저장 불변. 실제 도로/수로 edge는 미확정 | [WORLD-SPATIAL-DATA-DESIGN-v0.1.md](WORLD-SPATIAL-DATA-DESIGN-v0.1.md) |

---

## 2. 현재 실행 트랙 (2026-11-30 전면 학습 감사 로드맵)

| 단계 | 범위 | 상태 |
|---|---|---|
| **Phase 0~4** | 전 구역 학습 감사 + **ADR-01~07** 확정 (B2 후반 기준선, 3대 조작 문법, 5개 기능 층, 혼동 비교, 표지판 SVG) | `✅` 완료 |
| **Step 1** | `tower-reading-v03-pilot/` (2층 4탭 + 4층 4탭, 조정안 A, 스포일러·메타 문구 제거) | `✅` 실기기 방향 합의 완료 |
| **Step 2** | 단어장 「혼동 비교」 횡단 도감(진도 연동 + 스테이지 직행) + `읽기 연습` 하단 서랍 연결 | `✅` `9502d2d` 실기기 만족 확인 |
| **Step 4** | 학술탑 **5개 기능 층 허브 개편·1~5층 통일** + `1·2·3·4층` v0.3 본편 정렬(`3-3` 신설·`1-1~1-5`·`04A` 중국어화) + 1장 조작 3곳 + `playtest.html` | `✅` **학술탑 1차 개편 완료 (`4f4888a`)** |
| **Step 3** | **2장 회의소 01 · 끝마을 01** — 원문 직접 지목 + `本鎮 / 該鎮` 관점 대조 + 현장 사례 판정 + `限制·目前·暫時` 표지판 (B2 초중반 · `물길마을` 통일) | `✅` **실기기 확인 완료 (`d979f21`)** |
| **2장 완결 (P3)** | **회의소 02(합동 회의 · 대도시 요청서, `其·此·因此`) → 여관 자동 연결 → 끝마을 02(대도시 출발, `前者·後者·此外`)** (B2 후반 · 표지판 4종 · `chapter2-p3` 프리셋) | `✅` **구현·배포 완료 (`dd31ca6` → `33c1e3f`)** |
| **1~2장 전체 마감** | **프롤로그~2장 전체 스토리라인 재점검 · 윤문 · 디테일 업** (3장 진입 전 물길마을 편 완성도 끌어올리기 — 상세 체크리스트 [05-PROGRESS-LOG.md §4](learning-audit-2026-11/05-PROGRESS-LOG.md#4-다음-세션-시작-지점-post-audit-2--프롤로그2장-전체-재점검--윤문--디테일-업)) | `🟨` **다음 세션 주력 착수** |

---

## 3. 문서 책임 경계 & 상태 표기

- **지금 진행·결정:** [학습 감사 진행 로그](learning-audit-2026-11/05-PROGRESS-LOG.md) · [ADR-01~07](learning-audit-2026-11/04-ARCHITECTURE-DECISIONS.md)
- **전체 구조·해금·디자인:** [GAME-CONTENT-FRAMEWORK-v0.1.md](GAME-CONTENT-FRAMEWORK-v0.1.md) · [STORY-JOURNEY-SYSTEM-v0.1.md §16](STORY-JOURNEY-SYSTEM-v0.1.md#16-실제-해금과-이야기-분기-계약-2026-10-31) · [DESIGN-PRINCIPLES-v0.3.md](DESIGN-PRINCIPLES-v0.3.md)
- **세계·공간·2장 서사:** [WORLD-v0.6.md](WORLD-v0.6.md) · [WORLD-SPATIAL-DATA-DESIGN-v0.1.md](WORLD-SPATIAL-DATA-DESIGN-v0.1.md) · [CHAPTER2-STORYLINE-v0.1.md](CHAPTER2-STORYLINE-v0.1.md)
- **완료 구역 확정 스펙:** `docs/reference/` ([문서 색인 §3](README.md#3-완료된-본편-구역-확정-스펙-docsreference))

| 표기 | 뜻 |
|---|---|
| `✅` | 구현·자동검증·필요한 실기기 사용자 검수까지 완료 |
| `🧪` | 구현·자동검사 완료, 통합 또는 실기기 검수 전 |
| `🟨` | 설계/방향 확정, 구현 착수 전 |
| `⬜` | 후속 단계 대기 |

---

## 4. 과거 개발 기록 보존본

- [2026-09 ~ 2026-11-25 누적 개발 상황판 원문](archive/DEVELOPMENT-STATUS-2026-09-11.md) — v1.0 마감(Q07), 북쪽 숲, 여관 C 통합, 학술탑 01~05·03B·04A, 2장 P1/P2, 읽기 연습 v0.1의 상세 빌드·CI·검증 로그 보존본.
- [v0.5 개발 상황판 보존본](archive/DEVELOPMENT-STATUS-v0.5.md) — 초기 튜토리얼·월드 연결 기준선 기록.
