# data

게임의 원자료, 편집 메타데이터, 평가 데이터셋을 코드(`src/`)와 분리해 관리한다.
런타임과 작성·감사 메타데이터의 경계는 [CONTENT-BOUNDARY.md](CONTENT-BOUNDARY.md)를 따른다.

## 현재 파일 구성 (2026-11-30)

### 어휘 · 생애주기 (TBCL 원자료 / 게임 편집층 분리)
- `tbcl-word-levels-2025-04.json` — 본편 수록 어휘의 2025-04 공식 TBCL 등급 대조 참고자료(게임 설계 때문에 수정하지 않음).
- `vocabulary-lifecycle-v0.1.json` — 목표어 등장·능동 재사용·역할 완료 여부 편집 메타데이터. `node tools/vocabulary-lifecycle-audit.cjs`로 실제 `words[]`와 대조한다.

### 학술탑 담화 표지 후보 (작성용, 모바일 런타임 직접 로드 안 함)
- `tbcl-discourse-candidates-2025-04.json` — 공식 2025-04 TBCL 4·4*·5급 어휘 4,070개와 문법점 255개 전수검토 원자료 후보 221개.
- `academic-tower-discourse-candidates-v0.1.json` — 기능군 분류, TBCL 1~3급 선수 표현, 우선순위, 선수 그래프 편집층. `node tools/academic-tower-candidate-audit.cjs`로 검증한다.

### 월드 공간 데이터 (G1~G3, 읽기 전용)
- `world-spatial-illustration-trace-v0.1.json` — G1 물길마을 삽화 격자·물길/도로 육안 추적 후보(`world-grid-test/` 전용).
- `world-spatial-catalog-v0.1.json` — G2/G3 확정 장소·상대 관계·04A 관측·미확정 항목·2장 향후 사건 조건 최소 목록(`src/world-spatial-context.js`가 읽기 전용으로 로드).

### 읽기 연습 (Reader) 표지어 · 평가 자료
- `reader-markers-v0.1.json` — 정방향 읽기 표지어 규칙 원천 데이터(`tools/build-reader-content.cjs`로 `src/reader-content.js` 생성).
- `reader-cna-corpus-2026-11-13.json` — CNA 10개 기사 평가용 URL·메타데이터 목록.
- `reader-cna-eval-results-v0.1.json` — A0/A1/A2 선별 규칙 비교 평가 결과.
- `reader-runtime-eval-v0.1.json` / `reader-runtime-eval-v0.2.json` — 실제 런타임 매처(`tools/reader-runtime-eval.cjs`) 재측정 결과.
