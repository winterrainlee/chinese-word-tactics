/* Shared minimalist road-sign SVG schemas for meaning-flow and word-boundary comparisons. */
(() => {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);

  const drawCls = pending => (pending ? '' : ' class="fs-draw"');
  const popCls = pending => (pending ? '' : ' class="fs-pop"');
  const pOp = pending => (pending ? ' opacity=".34"' : '');
  const pDash = pending => (pending ? ' stroke-dasharray="5 4"' : '');

  const SIGNS = {
    /* ── 1. 역접과 역전 ── */
    que(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="곧게 가던 흐름이 문장 안에서 갑자기 꺾이는 도식">
        <line x1="28" y1="38" x2="152" y2="38" stroke="#9d9586" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="152" y1="38" x2="276" y2="38" stroke="#c8c0b2" stroke-width="2.5" stroke-dasharray="5 5"/>
        <text x="88" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#5b656b">앞 흐름</text>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M152 38 L184 74 H280" fill="none" stroke="#25557a" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"${pDash(pending)}/>
          <path d="M271 65 L287 74 L271 83" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="230" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#25557a">${pending ? '안에서 꺾임 ?' : '안에서 꺾임'}</text>
        </g>
        <circle cx="152" cy="38" r="6" fill="#b35a2b"/>
      </svg>`;
    },

    raner(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="앞 사실을 세워 둔 뒤 경계선 너머로 판단 방향을 전환하는 도식">
        <rect x="28" y="28" width="96" height="44" rx="8" fill="#d9cfc0" stroke="#787166" stroke-width="2"/>
        <text x="76" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#464d52">앞 사실 인정</text>
        <line x1="146" y1="18" x2="146" y2="86" stroke="#b35a2b" stroke-width="3" stroke-linecap="round"/>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M156 50 H282" fill="none" stroke="#25557a" stroke-width="4.5" stroke-linecap="round"${pDash(pending)}/>
          <path d="M273 41 L289 50 L273 59" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="220" y="37" text-anchor="middle" font-size="11" font-weight="700" fill="#25557a">${pending ? '방향 전환 ?' : '방향 전환'}</text>
        </g>
      </svg>`;
    },

    faner(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="기대 방향과 정반대로 되튀어 역전되는 도식">
        <line x1="34" y1="34" x2="262" y2="34" stroke="#b8afa0" stroke-width="2.5" stroke-dasharray="6 5"/>
        <path d="M254 27 L266 34 L254 41" fill="none" stroke="#b8afa0" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="150" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="#787166">예상 방향</text>
        <rect x="248" y="48" width="12" height="36" rx="4" fill="#25557a"/>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M258 70 H52" fill="none" stroke="#b35a2b" stroke-width="4.8" stroke-linecap="round"${pDash(pending)}/>
          <path d="M63 60 L46 70 L63 80" fill="none" stroke="#b35a2b" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="150" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#b35a2b">${pending ? '정반대 역전 ?' : '정반대 역전'}</text>
        </g>
      </svg>`;
    },

    /* ── 2. 예상과 의외 ── */
    guoran(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="점선으로 그리던 예상이 실제 결과 과녁에 정확히 맞는 도식">
        <rect x="26" y="34" width="66" height="34" rx="8" fill="#fcfaf4" stroke="#787166" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="59" y="55" text-anchor="middle" font-size="11" font-weight="700" fill="#5b656b">예상</text>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M98 51 H228" fill="none" stroke="#296548" stroke-width="4.2" stroke-linecap="round"${pDash(pending)}/>
          <path d="M219 42 L235 51 L219 60" fill="none" stroke="#296548" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="262" cy="51" r="22" fill="#e5f2eb" stroke="#296548" stroke-width="2.5"${pDash(pending)}/>
          <circle${popCls(pending)} cx="262" cy="51" r="9" fill="#296548"/>
          <text x="164" y="39" text-anchor="middle" font-size="11" font-weight="700" fill="#296548">${pending ? '예상 적중 ?' : '예상 적중'}</text>
        </g>
      </svg>`;
    },

    jingran(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="예상 궤도에서 크게 벗어나 의외의 지점에 떨어진 도식">
        <line x1="30" y1="68" x2="210" y2="68" stroke="#b8afa0" stroke-width="2.5" stroke-dasharray="5 4"/>
        <circle cx="222" cy="68" r="10" fill="none" stroke="#b8afa0" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="222" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#787166">예상 지점</text>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M92 68 Q154 20 254 28" fill="none" stroke="#b35a2b" stroke-width="4.2" stroke-linecap="round"${pDash(pending)}/>
          <circle${popCls(pending)} cx="262" cy="29" r="12" fill="#b35a2b"/>
          <text x="262" y="33" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">${pending ? '?' : '!'}</text>
          <text x="148" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#b35a2b">${pending ? '예상 이탈 ?' : '예상 이탈'}</text>
        </g>
      </svg>`;
    },

    /* ── 3. 전제 · 조건 · 분기 ── */
    jiran(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="이미 확정된 사실 바닥을 딛고 뒤 판단으로 나아가는 도식">
        <rect x="26" y="42" width="102" height="36" rx="7" fill="#25557a"/>
        <text x="77" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">확정된 사실</text>
        <line x1="20" y1="84" x2="134" y2="84" stroke="#25557a" stroke-width="3" stroke-linecap="round"/>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M134 60 H280" fill="none" stroke="#25557a" stroke-width="4.5" stroke-linecap="round"${pDash(pending)}/>
          <path d="M271 51 L287 60 L271 69" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="210" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#25557a">${pending ? '그러니 결정 ?' : '그러니 결정'}</text>
        </g>
      </svg>`;
    },

    ruguo(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="아직 확정되지 않은 점선 조건문을 가정하고 뒤 결과를 보는 도식">
        <rect x="26" y="34" width="100" height="38" rx="8" fill="#fcfaf4" stroke="#b35a2b" stroke-width="2.5" stroke-dasharray="6 4"/>
        <text x="76" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#b35a2b">가정 (만약 ?)</text>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M132 53 H280" fill="none" stroke="#25557a" stroke-width="4" stroke-dasharray="8 5" stroke-linecap="round"/>
          <path d="M271 44 L287 53 L271 62" fill="none" stroke="#25557a" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="208" y="39" text-anchor="middle" font-size="11" font-weight="700" fill="#25557a">${pending ? '성립 시 결과 ?' : '성립 시 결과'}</text>
        </g>
      </svg>`;
    },

    buran(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="앞 조건을 따르지 않으면 아래의 다른 결과 갈래로 빠지는 분기 도식">
        <line x1="28" y1="34" x2="128" y2="34" stroke="#25557a" stroke-width="4" stroke-linecap="round"/>
        <line x1="128" y1="34" x2="276" y2="34" stroke="#296548" stroke-width="3.5" stroke-linecap="round"/>
        <text x="204" y="23" text-anchor="middle" font-size="11" font-weight="700" fill="#296548">A 실행 시</text>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M128 34 C156 34 156 76 188 76 H280" fill="none" stroke="#b35a2b" stroke-width="4.2" stroke-linecap="round"${pDash(pending)}/>
          <path d="M271 67 L287 76 L271 85" fill="none" stroke="#b35a2b" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="220" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#b35a2b">${pending ? 'A 안 하면 ?' : 'A 안 하면 → 분기'}</text>
        </g>
        <circle cx="128" cy="34" r="6" fill="#b35a2b"/>
      </svg>`;
    },

    ranhou(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="앞 단계를 마친 뒤 시간 순서대로 다음 단계로 이어지는 도식">
        <rect x="28" y="34" width="76" height="36" rx="8" fill="#d9cfc0" stroke="#787166" stroke-width="2"/>
        <text x="66" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#464d52">1단계</text>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M112 52 H194" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round"${pDash(pending)}/>
          <path d="M185 43 L201 52 L185 61" fill="none" stroke="#25557a" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="210" y="34" width="80" height="36" rx="8" fill="#25557a"${pDash(pending)}/>
          <text x="250" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${pending ? '2단계 ?' : '2단계'}</text>
          <text x="155" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b656b">시간 순서</text>
        </g>
      </svg>`;
    },

    /* ── 4. 양보와 지속 (proven v0.3 designs) ── */
    guran(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="왼쪽 장점을 먼저 인정해 올리고 오른쪽의 더 무거운 한계로 저울이 기우는 도식">
        <path d="M148 90 L160 64 L172 90 Z" fill="#c7bfb0"/>
        <line x1="120" y1="90" x2="200" y2="90" stroke="#9d9586" stroke-width="2.5" stroke-linecap="round"/>
        <g class="${pending ? '' : 'fs-tilt'}">
          <line x1="48" y1="62" x2="272" y2="62" stroke="#25557a" stroke-width="4" stroke-linecap="round"/>
          <rect x="64" y="36" width="48" height="22" rx="5" fill="#d9cfc0" stroke="#787166" stroke-width="2"/>
          <text x="88" y="51" text-anchor="middle" font-size="11" font-weight="700" fill="#464d52">인정</text>
          <g${pOp(pending)}>
            <rect x="196" y="22" width="66" height="36" rx="6" fill="#25557a"${pDash(pending)}/>
            <text x="229" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">${pending ? '한계 ?' : '더 큰 한계'}</text>
          </g>
        </g>
        <circle cx="160" cy="62" r="5" fill="#25557a"/>
      </svg>`;
    },

    suiran(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="앞의 사실 바위를 지우지 않고 위로 넘어 뒤 결론으로 이어지는 도식">
        <rect x="92" y="52" width="60" height="30" rx="7" fill="#d9cfc0" stroke="#787166" stroke-width="2"/>
        <text x="122" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="#464d52">사실 유지</text>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M26 68 H70 C90 68 90 26 122 26 C154 26 158 68 186 68 H282" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round"${pDash(pending)}/>
          <path d="M274 59 L289 68 L274 77" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="238" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#25557a">${pending ? '뒤 사실 ?' : '뒤 사실로'}</text>
        </g>
      </svg>`;
    },

    zongran(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="점선 가상 파도가 밀려와도 실선 기둥과 뒤 결론이 흔들리지 않는 도식">
        <g fill="none" stroke="#b35a2b" stroke-width="2.8" stroke-dasharray="6 4" stroke-linecap="round">
          <path d="M26 34 Q52 22 78 34 T130 34"/>
          <path d="M26 54 Q52 42 78 54 T130 54"/>
          <path d="M26 74 Q52 62 78 74 T130 74"/>
        </g>
        <text x="76" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="#b35a2b">가상 · 극한</text>
        <rect x="148" y="16" width="12" height="72" rx="4" fill="#25557a"/>
        <g${pOp(pending)}>
          <line${drawCls(pending)} x1="168" y1="52" x2="282" y2="52" stroke="#25557a" stroke-width="4.5" stroke-linecap="round"${pDash(pending)}/>
          <path d="M273 43 L289 52 L273 61" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="228" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#25557a">${pending ? '유지될 결론 ?' : '결론 불변'}</text>
        </g>
      </svg>`;
    },

    yiran(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="위아래 배경은 변하지만 가운데 한 줄기 흐름이 끊기지 않고 이어지는 도식">
        <path d="M28 24 H116 L138 38 H212 L232 22 H292" fill="none" stroke="#c8946e" stroke-width="2.5" stroke-dasharray="5 4"/>
        <path d="M28 84 H102 L126 72 H198 L224 86 H292" fill="none" stroke="#c8946e" stroke-width="2.5" stroke-dasharray="5 4"/>
        <text x="86" y="16" font-size="10" font-weight="700" fill="#b35a2b">주변 변화</text>
        <g${pOp(pending)}>
          <line${drawCls(pending)} x1="28" y1="52" x2="282" y2="52" stroke="#25557a" stroke-width="5" stroke-linecap="round"${pDash(pending)}/>
          <path d="M273 43 L289 52 L273 61" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="128" y="40" width="64" height="24" rx="12" fill="#fcfaf4" stroke="#25557a" stroke-width="2"${pDash(pending)}/>
          <text x="160" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#25557a">${pending ? '변함없이 ?' : '변함없이'}</text>
        </g>
      </svg>`;
    },

    /* ── 5. 추론 · 필연 · 확신 · 제한 (proven v0.3 designs) ── */
    xianran(cls, pending) {
      const beamAlpha = pending ? '.10' : '.16';
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="눈앞 단서에서 빛이 비춰져 숨은 추론의 윤곽이 드러나는 도식">
        <g${popCls(pending)}>
          <polygon points="74,62 214,18 214,88" fill="#25557a" fill-opacity="${beamAlpha}"/>
        </g>
        <circle cx="62" cy="62" r="15" fill="#296548"/>
        <text x="62" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">단서</text>
        <line${drawCls(pending)} x1="81" y1="60" x2="188" y2="52" stroke="#25557a" stroke-width="3" stroke-linecap="round"${pDash(pending)}/>
        <g${pOp(pending)}>
          <rect x="194" y="32" width="96" height="40" rx="10" fill="#fcfaf4" stroke="#25557a" stroke-width="2.8"${pDash(pending)}/>
          <text x="242" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#25557a">${pending ? '드러난 추론 ?' : '명백한 추론'}</text>
        </g>
      </svg>`;
    },

    biran(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="조건 문이 열리면 경사로를 따라 피할 수 없이 굴러가는 필연 궤도 도식">
        <rect x="26" y="18" width="64" height="28" rx="7" fill="#f8ece4" stroke="#b35a2b" stroke-width="2.2"/>
        <text x="58" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#b35a2b">조건</text>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M96 32 H126 L216 76 H278" fill="none" stroke="#25557a" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"${pDash(pending)}/>
          <path d="M270 67 L286 76 L270 85" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <circle${popCls(pending)} cx="171" cy="54" r="8" fill="#25557a"/>
          <text x="244" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#25557a">${pending ? '필연 귀결 ?' : '필연 귀결'}</text>
        </g>
      </svg>`;
    },

    dangran(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="화자 말풍선 프레임 안에 당연함이 찍혀 있고 바깥의 사실 검증과는 분리된 도식">
        <rect x="26" y="18" width="182" height="62" rx="14" fill="#fcfaf4" stroke="#25557a" stroke-width="3"/>
        <path d="M62 80 L50 94 L78 80" fill="#fcfaf4" stroke="#25557a" stroke-width="3" stroke-linejoin="round"/>
        <text x="117" y="43" text-anchor="middle" font-size="11" font-weight="700" fill="#5b656b">화자의 시선 안</text>
        <text x="117" y="65" text-anchor="middle" font-size="14" font-weight="750" fill="#25557a">${pending ? '당연시 ?' : '✓ 당연시'}</text>
        <line x1="224" y1="20" x2="224" y2="84" stroke="#c8c0b2" stroke-width="2" stroke-dasharray="4 4"/>
        <g${pOp(pending)}>
          <circle cx="268" cy="50" r="22" fill="none" stroke="#b35a2b" stroke-width="2.5" stroke-dasharray="5 4"/>
          <text x="268" y="55" text-anchor="middle" font-size="12" font-weight="700" fill="#b35a2b">사실?</text>
        </g>
      </svg>`;
    },

    bujinran(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="전부라는 회색 원에서 반례 한 조각만 떼어내 100퍼센트 단정을 깨는 도식">
        <path d="M136 54 L136 18 A36 36 0 1 0 172 54 Z" fill="#d9cfc0" stroke="#787166" stroke-width="2"/>
        <text x="122" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#464d52">100% 주장</text>
        <g${popCls(pending)}${pOp(pending)}>
          <path d="M148 44 L148 10 A34 34 0 0 1 182 44 Z" fill="#25557a"${pDash(pending)}/>
          <line x1="186" y1="30" x2="214" y2="30" stroke="#25557a" stroke-width="2.5"${pDash(pending)}/>
          <text x="256" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#25557a">${pending ? '반례 한 조각 ?' : '부분 반례'}</text>
        </g>
        <text x="254" y="66" text-anchor="middle" font-size="11" fill="#5b656b">전면 부정 아님</text>
      </svg>`;
    },

    /* ── 6. 而 계열 (첨가 · 정정 · 한정 · 인과 · 경유 · 진전) ── */
    erqie(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="같은 방향 흐름 위에 조건을 하나 더 얹는 도식">
        <rect x="28" y="34" width="84" height="36" rx="8" fill="#d9cfc0" stroke="#787166" stroke-width="2"/>
        <text x="70" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#464d52">앞 내용 A</text>
        <circle cx="152" cy="52" r="14" fill="#296548"/>
        <text x="152" y="57" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">+</text>
        <g${pOp(pending)}>
          <rect${popCls(pending)} x="184" y="28" width="108" height="48" rx="8" fill="#25557a"${pDash(pending)}/>
          <text x="238" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">${pending ? '같은 방향 추가 ?' : '같은 방향 추가 B'}</text>
        </g>
      </svg>`;
    },

    ershi(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="앞의 잘못된 후보를 지우고 뒤의 진짜 내용으로 정정하는 도식">
        <rect x="28" y="30" width="88" height="42" rx="8" fill="#f8ece4" stroke="#b35a2b" stroke-width="2"/>
        <line x1="36" y1="36" x2="108" y2="66" stroke="#b35a2b" stroke-width="2.6"/>
        <text x="72" y="55" text-anchor="middle" font-size="11" font-weight="700" fill="#787166">不是 A</text>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M124 51 H182" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round"${pDash(pending)}/>
          <path d="M173 42 L189 51 L173 60" fill="none" stroke="#25557a" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="198" y="28" width="94" height="46" rx="8" fill="#25557a"${pDash(pending)}/>
          <text x="245" y="55" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">${pending ? '정정 내용 ?' : '而是 B (정정)'}</text>
        </g>
      </svg>`;
    },

    eryi(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="범위를 여기까지로 닫아 더 커지지 않게 한정하는 도식">
        <line${drawCls(pending)} x1="36" y1="52" x2="196" y2="52" stroke="#25557a" stroke-width="4.8" stroke-linecap="round"${pDash(pending)}/>
        <path d="M188 22 H204 V82 H188" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="116" y="39" text-anchor="middle" font-size="11" font-weight="700" fill="#25557a">${pending ? '딱 이만큼 ?' : '딱 이만큼'}</text>
        <g${pOp(pending)}>
          <line x1="222" y1="52" x2="286" y2="52" stroke="#c8c0b2" stroke-width="2.5" stroke-dasharray="4 4"/>
          <text x="254" y="39" text-anchor="middle" font-size="10.5" font-weight="700" fill="#787166">그 이상 ×</text>
        </g>
      </svg>`;
    },

    yinwei(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="앞의 원인 앞에 붙어 이유를 열고 뒤 결과를 기다리는 도식">
        <rect x="20" y="28" width="108" height="46" rx="8" fill="#b35a2b"/>
        <text x="74" y="48" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">因為 · 원인 A</text>
        <text x="74" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#f8ece4">원인 앞에 붙음</text>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M134 51 H196" fill="none" stroke="#9d9586" stroke-width="3.6" stroke-dasharray="6 4" stroke-linecap="round"/>
          <path d="M188 43 L202 51 L188 59" fill="none" stroke="#9d9586" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="210" y="32" width="88" height="38" rx="8" fill="#fcfaf4" stroke="#787166" stroke-width="2" stroke-dasharray="5 3"/>
          <text x="254" y="55" text-anchor="middle" font-size="11" font-weight="700" fill="#5b656b">${pending ? '뒤 결과 ?' : '뒤 결과 (所以…)'}</text>
        </g>
      </svg>`;
    },

    yiner(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="앞 원인이 뒤 결과로 곧장 이어지는 인과 도식">
        <rect x="24" y="32" width="82" height="40" rx="8" fill="#d9cfc0" stroke="#787166" stroke-width="2"/>
        <text x="65" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#464d52">원인 A</text>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M114 52 H182" fill="none" stroke="#25557a" stroke-width="4.5" stroke-linecap="round"${pDash(pending)}/>
          <path d="M174 43 L190 52 L174 61" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="198" y="28" width="102" height="46" rx="8" fill="#25557a"${pDash(pending)}/>
          <text x="249" y="48" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">${pending ? '결과 ?' : '因而 · 결과 B'}</text>
          <text x="249" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#dbe9f4">${pending ? '' : '결과 앞에 붙음'}</text>
        </g>
      </svg>`;
    },

    conger(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="앞 행동이나 수단을 관문처럼 거쳐 뒤 성과에 도달하는 도식">
        <rect x="22" y="34" width="76" height="36" rx="8" fill="#d9cfc0" stroke="#787166" stroke-width="2"/>
        <text x="60" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#464d52">조치·수단</text>
        <ellipse cx="156" cy="52" rx="16" ry="28" fill="#e5f2eb" stroke="#296548" stroke-width="2.5"/>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M104 52 H204" fill="none" stroke="#25557a" stroke-width="4.2" stroke-linecap="round"${pDash(pending)}/>
          <path d="M196 43 L211 52 L196 61" fill="none" stroke="#25557a" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="218" y="34" width="80" height="36" rx="8" fill="#25557a"${pDash(pending)}/>
          <text x="258" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${pending ? '달성 결과 ?' : '그로써 달성'}</text>
        </g>
      </svg>`;
    },

    jiner(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="첫 단계에서 멈추지 않고 한 계단 더 높은 단계로 나아가는 도식">
        <path d="M28 80 H132 V52 H214 V26 H286" fill="none" stroke="#d4cdc0" stroke-width="3"/>
        <text x="84" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b656b">1차</text>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M44 74 H126 L142 46 H208 L224 22 H276" fill="none" stroke="#25557a" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"${pDash(pending)}/>
          <path d="M268 14 L283 22 L268 30" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="176" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#25557a">더 나아가</text>
          <text x="256" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#25557a">${pending ? '확장 ?' : '확장'}</text>
        </g>
      </svg>`;
    },

    /* ── 7. 서면어 지시 (本 · 該 · 其 · 此) ── */
    ben(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="화자나 문서 작성 주체가 서 있는 바로 자기 자리를 동심원으로 가리키는 도식">
        <circle cx="96" cy="52" r="32" fill="#e3eef6" stroke="#25557a" stroke-width="2" stroke-dasharray="4 3"/>
        <circle${popCls(pending)} cx="96" cy="52" r="14" fill="#25557a"/>
        <text x="96" y="56" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">本</text>
        <g${pOp(pending)}>
          <line x1="136" y1="52" x2="174" y2="52" stroke="#25557a" stroke-width="2.5"${pDash(pending)}/>
          <text x="234" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#25557a">${pending ? '바로 이곳 ?' : '바로 이곳·우리'}</text>
          <text x="234" y="66" text-anchor="middle" font-size="11" fill="#5b656b">작성 주체 기준</text>
        </g>
      </svg>`;
    },

    gai(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="뒤 문장의 該가 앞 문장에서 이미 나온 특정 대상을 다시 집어 가리키는 도식">
        <rect x="28" y="36" width="84" height="36" rx="8" fill="#296548"/>
        <text x="70" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">앞선 대상</text>
        <g${pOp(pending)}>
          <rect x="214" y="36" width="76" height="36" rx="8" fill="#fcfaf4" stroke="#25557a" stroke-width="2.5"${pDash(pending)}/>
          <text x="252" y="58" text-anchor="middle" font-size="12" font-weight="800" fill="#25557a">${pending ? '該 + ?' : '該 + 명사'}</text>
          <path${drawCls(pending)} d="M242 34 C224 10 104 10 80 32" fill="none" stroke="#b35a2b" stroke-width="3.2" stroke-dasharray="5 3" stroke-linecap="round"/>
          <path d="M76 22 L77 35 L89 30" fill="none" stroke="#b35a2b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="160" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#b35a2b">${pending ? '바로 그 대상 ?' : '바로 그(앞서 말한)'}</text>
        </g>
      </svg>`;
    },

    qi(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="앞선 전체 대상에서 그 속의 일부나 속성을 떼어 가리키는 도식">
        <circle cx="88" cy="52" r="30" fill="#d9cfc0" stroke="#787166" stroke-width="2"/>
        <text x="88" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#464d52">앞 대상</text>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M122 52 H194" fill="none" stroke="#25557a" stroke-width="3.8" stroke-linecap="round"${pDash(pending)}/>
          <path d="M186 44 L199 52 L186 60" fill="none" stroke="#25557a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="206" y="32" width="88" height="40" rx="8" fill="#25557a"${pDash(pending)}/>
          <text x="250" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${pending ? '그 일부 ?' : '그것의 일부·속성'}</text>
        </g>
      </svg>`;
    },

    ci(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="앞 문장 전체를 괄호로 묶어 받아 뒤로 넘기는 도식">
        <rect x="24" y="24" width="128" height="54" rx="8" fill="#e3eef6" stroke="#25557a" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="88" y="55" text-anchor="middle" font-size="11" font-weight="700" fill="#25557a">앞 내용 전체</text>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M158 51 H224" fill="none" stroke="#25557a" stroke-width="4.2" stroke-linecap="round"${pDash(pending)}/>
          <path d="M216 42 L231 51 L216 60" fill="none" stroke="#25557a" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="264" cy="51" r="22" fill="#25557a"${pDash(pending)}/>
          <text x="264" y="56" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">${pending ? '此 ?' : '此'}</text>
        </g>
      </svg>`;
    },

    /* ── 8. 경로와 경계 (通過 · 經由 · 進入 · 退出) ── */
    tongguo(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="구간 안을 관통해 반대편까지 빠져나가는 도식">
        <rect x="114" y="20" width="92" height="64" rx="10" fill="#e3eef6" stroke="#25557a" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="160" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b656b">${pending ? '구간 관통 ?' : '구간 관통'}</text>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M30 52 H284" fill="none" stroke="#25557a" stroke-width="4.5" stroke-linecap="round"${pDash(pending)}/>
          <path d="M275 43 L291 52 L275 61" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </svg>`;
    },

    jingyou(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="목적지로 가는 길에 특정 중간 지점을 들러 거쳐 가는 도식">
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M30 68 Q110 68 160 36 Q210 68 282 68" fill="none" stroke="#25557a" stroke-width="4.2" stroke-linecap="round"${pDash(pending)}/>
          <path d="M273 59 L289 68 L273 77" fill="none" stroke="#25557a" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
        <circle${popCls(pending)} cx="160" cy="36" r="11" fill="#b35a2b"/>
        <text x="160" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#b35a2b">${pending ? '경유 지점 ?' : '경유 지점'}</text>
      </svg>`;
    },

    jinru(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="경계선 바깥에서 안쪽 영역으로 들어가는 도식">
        <rect x="166" y="18" width="124" height="68" rx="10" fill="#e5f2eb" stroke="#296548" stroke-width="2.5"/>
        <text x="228" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#296548">안쪽 영역</text>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M36 58 H222" fill="none" stroke="#25557a" stroke-width="4.5" stroke-linecap="round"${pDash(pending)}/>
          <path d="M213 49 L229 58 L213 67" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="86" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b656b">${pending ? '밖 → 안 ?' : '밖 → 안'}</text>
        </g>
      </svg>`;
    },

    tuichu(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="안쪽 영역에서 경계선 바깥으로 물러나 나오는 도식">
        <rect x="30" y="18" width="124" height="68" rx="10" fill="#f8ece4" stroke="#b35a2b" stroke-width="2.5"/>
        <text x="92" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#b35a2b">안쪽 영역</text>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M98 58 H282" fill="none" stroke="#25557a" stroke-width="4.5" stroke-linecap="round"${pDash(pending)}/>
          <path d="M273 49 L289 58 L273 67" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="224" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b656b">${pending ? '안 → 밖 ?' : '안 → 밖'}</text>
        </g>
      </svg>`;
    },

    /* ── 9. 시점 · 임시 · 제한 (目前 · 暫時 · 限制) ── */
    xianzhi(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="모든 길을 막지 않고 정해진 대상과 구간만 차단선으로 제한하는 도식">
        <path d="M30 32 H278" fill="none" stroke="#296548" stroke-width="4" stroke-linecap="round"/>
        <path d="M270 24 L285 32 L270 40" fill="none" stroke="#296548" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="156" y="21" text-anchor="middle" font-size="10.5" font-weight="700" fill="#296548">허용 대상 통과</text>
        <g${pOp(pending)}>
          <line${drawCls(pending)} x1="30" y1="74" x2="176" y2="74" stroke="#25557a" stroke-width="4.2" stroke-linecap="round"${pDash(pending)}/>
          <line x1="184" y1="54" x2="184" y2="94" stroke="#b35a2b" stroke-width="5" stroke-linecap="round"/>
          <line x1="194" y1="74" x2="282" y2="74" stroke="#c8c0b2" stroke-width="2.5" stroke-dasharray="5 5"/>
          <text x="104" y="63" text-anchor="middle" font-size="10.5" font-weight="700" fill="#25557a">지정 대상</text>
          <text x="238" y="63" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b35a2b">${pending ? '제한 ?' : '구간·조건 제한'}</text>
        </g>
      </svg>`;
    },

    muqian(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="시간선 위에서 앞으로 바뀔 수 있는 지금 이 시점을 짚는 도식">
        <line x1="28" y1="62" x2="146" y2="62" stroke="#9d9586" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="174" y1="62" x2="286" y2="62" stroke="#b8afa0" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round"/>
        <path d="M278 55 L290 62 L278 69" fill="none" stroke="#b8afa0" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="72" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#787166">이전</text>
        <text x="242" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#787166">이후 (변동 가능)</text>
        <g${pOp(pending)}>
          <circle cx="160" cy="62" r="22" fill="#e3eef6" stroke="#25557a" stroke-width="2" stroke-dasharray="4 3"/>
          <circle${popCls(pending)} cx="160" cy="62" r="10" fill="#25557a"/>
          <line x1="160" y1="28" x2="160" y2="40" stroke="#25557a" stroke-width="2.5" stroke-linecap="round"/>
          <text x="160" y="21" text-anchor="middle" font-size="11.5" font-weight="800" fill="#25557a">${pending ? '지금 ?' : '지금 이 시점'}</text>
        </g>
      </svg>`;
    },

    zanshi(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="시작되었으나 해제 시점이 열려 있는 임시 구간을 보여 주는 도식">
        <line x1="26" y1="62" x2="294" y2="62" stroke="#c8c0b2" stroke-width="2.5" stroke-linecap="round"/>
        <g${pOp(pending)}>
          <rect x="86" y="42" width="138" height="40" rx="8" fill="#f8ece4" stroke="#b35a2b" stroke-width="2.5" stroke-dasharray="6 4"/>
          <line x1="86" y1="34" x2="86" y2="88" stroke="#25557a" stroke-width="4" stroke-linecap="round"/>
          <circle${popCls(pending)} cx="224" cy="62" r="13" fill="#b35a2b"/>
          <text x="224" y="67" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">?</text>
          <text x="86" y="24" text-anchor="middle" font-size="10.5" font-weight="700" fill="#25557a">적용 시작</text>
          <text x="154" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b35a2b">${pending ? '임시 ?' : '임시 구간'}</text>
          <text x="224" y="24" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b35a2b">해제 시점 미상</text>
        </g>
      </svg>`;
    },

    /* ── 10. 결론 · 전자/후자 · 추가 (因此 · 前者 · 後者 · 此外) ── */
    yinci(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="앞 사정 전체를 묶어 근거로 삼아 오른쪽 공식 결론으로 이어지는 도식">
        <rect x="20" y="24" width="114" height="56" rx="8" fill="#e3eef6" stroke="#25557a" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="77" y="49" text-anchor="middle" font-size="11" font-weight="700" fill="#25557a">앞 사정 전체</text>
        <text x="77" y="66" text-anchor="middle" font-size="10" font-weight="700" fill="#5b656b">근거 묶음</text>
        <g${pOp(pending)}>
          <path${drawCls(pending)} d="M140 52 H188" fill="none" stroke="#25557a" stroke-width="4.8" stroke-linecap="round"${pDash(pending)}/>
          <path d="M180 43 L196 52 L180 61" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <rect${popCls(pending)} x="202" y="26" width="98" height="52" rx="8" fill="#25557a"${pDash(pending)}/>
          <text x="251" y="49" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">${pending ? '결론 ?' : '공식 결론'}</text>
          <text x="251" y="66" text-anchor="middle" font-size="10" font-weight="700" fill="#dbe9f4">因此</text>
        </g>
      </svg>`;
    },

    qianzhe(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="나란히 놓인 두 항목 가운데 앞쪽 첫 번째 항목을 강조하는 도식">
        <g${pOp(pending)}>
          <rect${popCls(pending)} x="24" y="24" width="124" height="56" rx="9" fill="#25557a"${pDash(pending)}/>
          <text x="86" y="48" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">${pending ? '① 앞 항목 ?' : '① 앞 항목'}</text>
          <text x="86" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dbe9f4">前者</text>
        </g>
        <rect x="172" y="28" width="124" height="48" rx="9" fill="#e8e2d6" stroke="#b8afa0" stroke-width="2"/>
        <text x="234" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#787166">② 뒤 항목</text>
      </svg>`;
    },

    houzhe(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="나란히 놓인 두 항목 가운데 뒤쪽 두 번째 항목을 강조하는 도식">
        <rect x="24" y="28" width="124" height="48" rx="9" fill="#e8e2d6" stroke="#b8afa0" stroke-width="2"/>
        <text x="86" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#787166">① 앞 항목</text>
        <g${pOp(pending)}>
          <rect${popCls(pending)} x="172" y="24" width="124" height="56" rx="9" fill="#b35a2b"${pDash(pending)}/>
          <text x="234" y="48" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">${pending ? '② 뒤 항목 ?' : '② 뒤 항목'}</text>
          <text x="234" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f8ece4">後者</text>
        </g>
      </svg>`;
    },

    ciwai(cls, pending) {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="앞 내용 점선 상자 바깥에 추가 조건 블록이 덧대어지는 도식">
        <rect x="22" y="26" width="104" height="52" rx="8" fill="#fcfaf4" stroke="#787166" stroke-width="2" stroke-dasharray="5 4"/>
        <text x="74" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#5b656b">앞 내용</text>
        <g${pOp(pending)}>
          <circle${popCls(pending)} cx="158" cy="52" r="15" fill="#296548"/>
          <text x="158" y="58" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">+</text>
          <rect x="188" y="24" width="110" height="56" rx="8" fill="#25557a"${pDash(pending)}/>
          <text x="243" y="49" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">${pending ? '추가 조건 ?' : '추가 조건'}</text>
          <text x="243" y="66" text-anchor="middle" font-size="10" font-weight="700" fill="#dbe9f4">此外</text>
        </g>
      </svg>`;
    }
  };

  function svg(sign, opts = {}) {
    const fn = SIGNS[sign];
    if (!fn) return '';
    const pending = Boolean(opts && opts.pending);
    const mini = Boolean(opts && opts.mini);
    const cls = ['fs-svg', mini ? 'fs-mini' : '', pending ? 'fs-pending' : ''].filter(Boolean).join(' ');
    return fn(cls, pending, esc);
  }

  const FlowSigns = Object.freeze({
    svg,
    has: sign => Object.prototype.hasOwnProperty.call(SIGNS, sign),
    ids: () => Object.freeze(Object.keys(SIGNS))
  });

  globalThis.FlowSigns = FlowSigns;
  if (typeof module !== 'undefined' && module.exports) module.exports = FlowSigns;
})();
