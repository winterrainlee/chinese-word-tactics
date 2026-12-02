# 개발 상황판 · 현행 요약 (2026-12-02)

> **현재 주력 작업:** **게임 2.0 릴리즈 마감(Post-Audit 2 · 물길마을 편 완결)** — 공식 명세 [RELEASE-2.0-SPEC-v0.1.md](RELEASE-2.0-SPEC-v0.1.md) · 세부 진행·커밋·다음 세션 착수 지점은 [학습 감사 진행 로그](learning-audit-2026-11/05-PROGRESS-LOG.md)에서 관리한다.
>
> **과거 상세 일지:** 2026-09 ~ 2026-11-25 누적 개발·검증 로그는 [archive/DEVELOPMENT-STATUS-2026-09-11.md](archive/DEVELOPMENT-STATUS-2026-09-11.md)에 원문 보존한다.

---

## 1. 영역별 현행 상태

| 영역 | 현재 구현 상태 | 검수·다음 단계 | 기준 문서 |
|---|---|---|---|
| **1장 · 북쪽 숲** | 튜토리얼 6판, 길목 G1~G7, 장인골 W1~W7, 장터 M1~M8, 1장 결말, 북쪽 숲 F1~F8 및 후속 의뢰 | `✅` 1장 조작 3곳 패치(`5e1250b`) + 2.0 Stage 2(월드맵 1탭 진입·마커 정리) + Stage 3(전체 통독·윤문·방 배치 일치, `2815310`) 배포 완료 | [reference/](README.md#3-완료된-본편-구역-확정-스펙-docsreference) |
| **여관 (C 화풍 · Lv.2)** | C 로비·소년의 방, 시점별 주인 대사(2장 완결 맑은 로비 복원)·주음 전면 보강, 방 가구 문구·책상→읽기 연습 연결·2장 완결 기념품 `路程回執`, 주인 대기 알림 | `✅` 2.0 여관 Lv.2 정비 배포 및 실기기 확인(`291b0ef`, 시험판 여관 마커 수정 `1f8e3a2`) | [RELEASE-2.0-SPEC-v0.1.md](RELEASE-2.0-SPEC-v0.1.md) · [INN-C-INTEGRATION-v0.1.md](INN-C-INTEGRATION-v0.1.md) |
| **읽기 연습 (Reader)** | A1/A2 규칙 + 다글자 표지어 v0.2 + 선택형 구두점 강조 + 하단 `표지어 비교 (N)` 서랍 + 여관 책상 바로가기 복귀 연동 | `✅` 본편 배포·공개 Chromium/WebKit 검증 및 여관 책상 왕복 연동 완료 | [READER-IMPLEMENTATION-v0.1.md](READER-IMPLEMENTATION-v0.1.md) |
| **단어장 · 혼동 비교** | 기존 지역별 보기 + **「혼동 비교」 횡단 도감**(8개 혼동 묶음, `然·而·지시` 한자 색인, 공용 `FlowSigns` SVG, 진도 연동 안 C + 스테이지 직행) | `🟨` 본편 동작 중 — **2.0 Stage 4에서 끝마을 어휘·`因此` 비교 및 2장 지역 설명 보강 예정** | [RELEASE-2.0-SPEC-v0.1.md](RELEASE-2.0-SPEC-v0.1.md) · [05-PROGRESS-LOG.md](learning-audit-2026-11/05-PROGRESS-LOG.md) |
| **2장 본편** | 큰비 도입 + P1 세 갈래 첫 풍경 + P2 회의소 01·끝마을 01 + P3 회의소 02·여관 자동 연결·끝마을 02 + **2장 완결 세계 반응(`✓`·헤더·여정·백업·04A/끝마을 분기) + 전체 윤문(호칭·시점·교통 용어·엔딩)** | `✅` Stage 2~3 배포 완료(`291b0ef` → `2815310`, Pages `#46803413138`). Stage 3 실기기 검수 대기 · **다음: Stage 4(초상화·연출·UI)** | [RELEASE-2.0-SPEC-v0.1.md](RELEASE-2.0-SPEC-v0.1.md) · [CHAPTER2-STORYLINE-v0.1.md](CHAPTER2-STORYLINE-v0.1.md) |
| **학술탑 (5개 기능 층)** | 1~5층 통합 허브 + `reading-v03` 본편(`1-1~1-4` · `2-1` · `3-1` · `4-1`) + `1-5` 복원 정제 + `2-2·2-3` + `3-2` 현장 답사 + 장별 `playtest.html` | `✅` 1차 개편(`4f4888a`) + **2.0 시리얼번호 통일(`291b0ef`, 3층 `3-1·3-2`/예정 `3-3·3-4`)** + 스토리 윤문(`2815310`) 완료. 남은 빈 슬롯은 2.0 범위 외(상시 확장) | [01B-ACADEMIC-TOWER-BLUEPRINT.md](learning-audit-2026-11/01B-ACADEMIC-TOWER-BLUEPRINT.md) |
| **월드 공간 데이터** | G1 읽기 전용 격자(`world-grid-test/`), G2 최소 사실 카탈로그, G3 지도·이야기·의뢰 비가시 조회 연결 | `🧪` 자동검사 완료. 기존 지도 화면·이동·저장 불변. 실제 도로/수로 edge는 미확정 | [WORLD-SPATIAL-DATA-DESIGN-v0.1.md](WORLD-SPATIAL-DATA-DESIGN-v0.1.md) |

---

## 2. 현재 실행 트랙 (2026-11-30 학습 감사 → 게임 2.0 릴리즈 마감)

| 단계 | 범위 | 상태 |
|---|---|---|
| **Phase 0~4 · Step 1~4** | 전면 학습 감사(ADR-01~07) · v0.3 파일럿 · 단어장 「혼동 비교」 · 학술탑 5개 층 개편 · 2장 P2 개편 | `✅` 실기기 확인 완료 (`9dc9489` → `d979f21`) |
| **Post-Audit 1 (2장 P3)** | 회의소 02(`其·此·因此`) → 여관 자동 연결 → 끝마을 02(`前者·後者·此外`) · `chapter2-complete` · `chapter2-p3` 시험판 | `✅` 구현·배포 완료 (`dd31ca6` → `33c1e3f`) |
| **Post-Audit 2 · Stage 1** | **게임 2.0 릴리즈 명세 확정** (물길마을 편 완결 범위 · 월드맵 1탭 원칙 · 초상화 안 A · 여관 Lv.2 · 학술탑 번호) | `✅` 확정 ([RELEASE-2.0-SPEC-v0.1.md](RELEASE-2.0-SPEC-v0.1.md)) |
| **Post-Audit 2 · Stage 2** | **월드맵 진입 원칙·마커↔패 분리·2장 세계 반응 · 여관 Lv.2 · 학술탑 시리얼번호 통일** + 시험판 여관 마커 수정 | `✅` 배포·본편 실기기 확인 (`291b0ef` → `1f8e3a2`) |
| **Post-Audit 2 · Stage 3** | **프롤로그~2장 95편 전체 통독 · 윤문 · 주음부호 100% 동기화** (호칭·방 배치·회의소 01 시점·끝마을 02 용어·2장 엔딩) | `✅` 배포 완료 (`2815310`, Pages `#46803413138`) · 실기기 검토 대기 |
| **Post-Audit 2 · Stage 4** | **12인 초상화 개성 정비(안 A · 학술탑 공통 기호) · 스토리 장면 연출 · UI 구버전 문구 & 혼동 비교 마감** | `🟨` **다음 세션 시작 지점** ([05-PROGRESS-LOG.md §4](learning-audit-2026-11/05-PROGRESS-LOG.md#4-다음-세션-시작-지점-post-audit-2--게임-20-stage-46)) |
| **Post-Audit 2 · Stage 5~6** | **자동 검증망 보강(P3 CI·2장 핸드오프) · 저장 호환 QA · 실기기 완주 · 2.0 정식 선언 & 문서 현행화** | `⬜` Stage 4 완료 후 진행 |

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
