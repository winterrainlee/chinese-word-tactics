/* Small story variants keyed by saved first-play tactical outcomes. */
(() => {
  const VARIANTS = {
    'gate-after-route': {
      stageId: 'gate-stage-3',
      variants: {
        'west-post': [
          { speaker: 'narrator', zh: '少年到了北口，從行李裡拿出西哨站交給他的木牌。', ko: '소년은 북쪽 출구에 도착해 짐 속에서 서쪽 초소에서 받은 나무패를 꺼냈다.' },
          { speaker: 'narrator', zh: '木牌上刻著「西哨通行牌」。', ko: '나무패에는 「西哨通行牌」라고 새겨져 있었다.' },
          { speaker: 'boy', zh: '看到這塊牌，就知道我是經由西路過來的。', ko: '이 패를 보면 내가 서쪽 길을 거쳐서 왔다는 걸 알 수 있겠네.' },
          { speaker: 'narrator', zh: '東西兩條路在北口重新會合。前方不遠處，一輛貨車停在路邊。', ko: '동쪽과 서쪽 두 길은 북쪽 출구에서 다시 만났다. 조금 앞쪽 길가에는 짐수레 한 대가 멈춰 있었다.' },
          { speaker: 'boy', zh: '那輛車……是不是又卡住了？', ko: '저 수레…… 또 어디 걸린 건가?' }
        ],
        'east-post': [
          { speaker: 'narrator', zh: '少年到了北口，從行李裡拿出東哨站交給他的木牌。', ko: '소년은 북쪽 출구에 도착해 짐 속에서 동쪽 초소에서 받은 나무패를 꺼냈다.' },
          { speaker: 'narrator', zh: '木牌上刻著「東哨通行牌」。', ko: '나무패에는 「東哨通行牌」라고 새겨져 있었다.' },
          { speaker: 'boy', zh: '看到這塊牌，就知道我是經由東路過來的。', ko: '이 패를 보면 내가 동쪽 길을 거쳐서 왔다는 걸 알 수 있겠네.' },
          { speaker: 'narrator', zh: '東西兩條路在北口重新會合。前方不遠處，一輛貨車停在路邊。', ko: '동쪽과 서쪽 두 길은 북쪽 출구에서 다시 만났다. 조금 앞쪽 길가에는 짐수레 한 대가 멈춰 있었다.' },
          { speaker: 'boy', zh: '那輛車……是不是又卡住了？', ko: '저 수레…… 또 어디 걸린 건가?' }
        ],
        'east-post+west-post': [
          { speaker: 'narrator', zh: '少年到了北口，從行李裡拿出兩塊木牌。', ko: '소년은 북쪽 출구에 도착해 짐 속에서 나무패 두 개를 꺼냈다.' },
          { speaker: 'narrator', zh: '一塊刻著「西哨通行牌」，另一塊刻著「東哨通行牌」。', ko: '하나는 「西哨通行牌」, 다른 하나는 「東哨通行牌」였다.' },
          { speaker: 'boy', zh: '原來路線不同，經由的哨站也會不同，但最後都能到達北口。', ko: '경로가 다르면 거치는 초소도 달라지지만, 어느 쪽이든 북쪽 출구에 도착하는구나.' },
          { speaker: 'narrator', zh: '兩條路最後都在北口重新會合。前方不遠處，一輛貨車停在路邊。', ko: '두 길은 결국 북쪽 출구에서 다시 만났다. 조금 앞쪽 길가에는 짐수레 한 대가 멈춰 있었다.' },
          { speaker: 'boy', zh: '那輛車……是不是又卡住了？', ko: '저 수레…… 또 어디 걸린 건가?' }
        ]
      }
    },
    'gate-after-narrow-gate': {
      stageId: 'gate-stage-3',
      variants: {
        'west-post': [
          { speaker: 'driver', zh: '過去了！多虧先把車往後退，門打開後總算能往前走了。', ko: '통과했다! 먼저 수레를 뒤로 뺀 덕분에 문을 열고 앞으로 갈 수 있었어.' },
          { speaker: 'boy', zh: '原來只要換個位置，同一輛車就能繼續走。', ko: '위치를 바꿔 주니 같은 수레도 다시 움직일 수 있네요.' },
          { speaker: 'narrator', zh: '貨車過了門，前方的舊路卻被封住了，只剩一條新開的繞道。', ko: '수레가 문을 지나자 앞쪽의 옛길은 막혀 있었고, 새로 난 우회로만 남아 있었다.' },
          { speaker: 'narrator', zh: '車夫看見少年行李旁掛著「西哨通行牌」。', ko: '수레꾼은 소년의 짐 옆에 매달린 「西哨通行牌」를 보았다.' },
          { speaker: 'driver', zh: '你走過西路？那你應該認得這附近的路。', ko: '서쪽 길을 걸어 봤어? 그럼 이 근처 길은 알겠구나.' },
          { speaker: 'boy', zh: '那我來帶路吧。我走在前面探路，您跟著我走。', ko: '그럼 제가 길을 안내할게요. 앞에서 살펴볼 테니 제 뒤를 따라오세요.' }
        ],
        'east-post': [
          { speaker: 'driver', zh: '過去了！多虧先把車往後退，門打開後總算能往前走了。', ko: '통과했다! 먼저 수레를 뒤로 뺀 덕분에 문을 열고 앞으로 갈 수 있었어.' },
          { speaker: 'boy', zh: '原來只要換個位置，同一輛車就能繼續走。', ko: '위치를 바꿔 주니 같은 수레도 다시 움직일 수 있네요.' },
          { speaker: 'narrator', zh: '貨車過了門，前方的舊路卻被封住了，只剩一條新開的繞道。', ko: '수레가 문을 지나자 앞쪽의 옛길은 막혀 있었고, 새로 난 우회로만 남아 있었다.' },
          { speaker: 'narrator', zh: '車夫看見少年行李旁掛著「東哨通行牌」。', ko: '수레꾼은 소년의 짐 옆에 매달린 「東哨通行牌」를 보았다.' },
          { speaker: 'driver', zh: '你走過東路？那你應該認得這附近的路。', ko: '동쪽 길을 걸어 봤어? 그럼 이 근처 길은 알겠구나.' },
          { speaker: 'boy', zh: '那我來帶路吧。我走在前面探路，您跟著我走。', ko: '그럼 제가 길을 안내할게요. 앞에서 살펴볼 테니 제 뒤를 따라오세요.' }
        ],
        'east-post+west-post': [
          { speaker: 'driver', zh: '過去了！多虧先把車往後退，門打開後總算能往前走了。', ko: '통과했다! 먼저 수레를 뒤로 뺀 덕분에 문을 열고 앞으로 갈 수 있었어.' },
          { speaker: 'boy', zh: '原來只要換個位置，同一輛車就能繼續走。', ko: '위치를 바꿔 주니 같은 수레도 다시 움직일 수 있네요.' },
          { speaker: 'narrator', zh: '貨車過了門，前方的舊路卻被封住了，只剩一條新開的繞道。', ko: '수레가 문을 지나자 앞쪽의 옛길은 막혀 있었고, 새로 난 우회로만 남아 있었다.' },
          { speaker: 'narrator', zh: '車夫看見少年帶著西哨和東哨兩塊通行牌。', ko: '수레꾼은 소년이 서쪽과 동쪽 초소의 통행패를 둘 다 지닌 것을 보았다.' },
          { speaker: 'driver', zh: '兩條路你都走過？那這附近就交給你帶路了。', ko: '두 길을 다 걸어 봤어? 그럼 이 근처에서는 네가 앞장서 줘.' },
          { speaker: 'boy', zh: '好。我走在前面探路，您跟著我走。', ko: '네, 앞에서 살펴볼 테니 제 뒤를 따라오세요.' }
        ]
      }
    },
    'chapter2-council-inn-report': {
      stageId: 'border-stage-01-notice',
      requiresStageComplete: true,
      variants: {
        'after-border': [
          { speaker: 'innkeeper', zh: '回來啦？剛才有客人問，往北送貨的路還能走嗎？會上有人提到嗎？', ko: '왔구나. 아까 손님이 북쪽으로 짐을 보내는 길은 다닐 수 있냐고 묻더라. 회의에서 그 얘기도 나왔니?' },
          { speaker: 'boy', zh: '會上市集管理人說新貨還沒到。不過我先前在邊境村口看過公告，往外地的部分路段目前暫時限制重載貨車通行，行人和輕型手推車情況不同。', ko: '회의에서 장터지기 아저씨는 새 짐이 아직 안 왔다고 하셨어요. 하지만 제가 먼저 끝마을 어귀 공고를 보고 왔거든요. 바깥으로 가는 일부 구간에서 무거운 짐수레 통행만 임시로 제한되고 있고, 걸어가는 사람과 가벼운 손수레는 사정이 다르대요.' },
          { speaker: 'innkeeper', zh: '原來你連邊境村的公告都先去確認過了。那等客人下樓，我就照實跟他說，只限制重載貨車，不是整條路都封了。謝謝你跑這一趟。', ko: '네가 벌써 끝마을 공고까지 직접 확인하고 왔구나. 그럼 그 손님이 내려오면 길이 다 막힌 게 아니라 무거운 짐수레만 임시 제한 중이라고 사실대로 전해 줘야겠네. 다녀와 줘서 고마워.' }
        ]
      }
    },
    'chapter2-council-joint-intro': {
      stageId: 'academic-tower-turn-04a-er-family',
      requiresStageComplete: true,
      variants: {
        'after-04a': [
          { speaker: 'boy', zh: '我去了邊境村，親眼看過村口的公告。通往外地的部分路段暫時限制重載貨車雙向通行，不過行人還能走，輕型手推車要先確認條件。', ko: '끝마을에 가서 마을 어귀 공고를 직접 보고 왔어요. 바깥으로 이어지는 일부 구간에서 무거운 짐수레의 양방향 통행이 임시로 제한되고 있지만, 걸어서는 다닐 수 있고 가벼운 손수레는 조건을 먼저 확인해야 한대요.' },
          { speaker: 'clerk', zh: '謝謝你帶回第一手消息。這樣我們就能把鎮內和鎮外的情況分開討論了。', ko: '직접 확인한 소식을 가져와 줘서 고마워. 덕분에 마을 안 사정과 바깥 사정을 나누어 의논할 수 있게 됐어.' },
          { speaker: 'marketkeeper', zh: '市集眼下還沒斷糧，但新貨進來得少了，長期下來存糧的緩衝空間就會越來越小。', ko: '장터 식량이 당장 바닥난 건 아니지만, 새 물자가 적게 들어오면 길게 봤을 때 비축 여력이 점점 줄어듭니다.' },
          { speaker: 'artisan', zh: '要徹底修補外地路段，得運進長木料與重型修繕設備；偏偏現在最過不去限制路段的，就是這批重裝備。', ko: '바깥 구간을 제대로 고치려면 긴 목재와 무거운 보수 장비가 필요한데, 정작 지금 제한 구간을 지나기 어려운 게 바로 그 무거운 장비들입니다.' },
          { speaker: 'resident', zh: '那我們先別乾等。鎮裡自己能做的水道檢查和臨時因應先動起來，大型器材與專業支援就請外地大城協助吧。', ko: '그럼 마냥 기다리지 맙시다. 마을 안에서 우리 힘으로 할 수 있는 수로 점검과 임시 대응은 지금 시작하고, 큰 자재와 전문 지원은 바깥 대도시에 도움을 청해요.' },
          { speaker: 'boy', zh: '說到水道檢查，雨後我和學術塔的研究員沿工坊水道看過，發現原圖沒標出的一道分支水路，已經留了觀察紀錄給管理人員。', ko: '수로 점검 이야기가 나와서 말인데, 비가 그친 뒤 학술탑 연구원님과 공방 수로를 따라 살펴보다가 원래 도면에 없던 갈래 물길을 발견했어요. 관찰 기록은 이미 관리자에게 전해 두었어요.' },
          { speaker: 'artisan', zh: '那正好。這回檢查工坊水道時，我們也把那段分支一併納入查看，看看雨水究竟往哪裡分流。', ko: '잘됐구나. 이번에 공방 수로를 점검할 때 그 갈래 구간도 함께 살펴보자. 빗물이 어디로 갈라져 흐르는지 차근차근 확인해 봐야겠어.' },
          { speaker: 'clerk', zh: '說得有理。我這就把「本鎮自行處理」與「請求大城協助」兩部分整理進合議記錄，並擬出正式請求書。', ko: '맞는 말씀입니다. 지금 바로 ‘우리 마을 자체 대응’과 ‘대도시 지원 요청’ 두 부분으로 합동 회의록을 정리하고 공식 요청서 초안을 쓰겠습니다.' },
          { speaker: 'boy', zh: '我也幫忙核對一次，確定每一句都寫準了，再去送這封信。', ko: '저도 한 번 같이 확인해 볼게요. 한 문장도 어긋나지 않게 점검한 뒤에 이 편지를 전하러 갈게요.' }
        ]
      }
    }
  };
  // The Academy Tower is available after Workshop W7, even when Gate G7
  // remains unfinished. Refer to the other glowing road sign only if the
  // boy has actually seen it. Replace just the Gate-specific beats.
  const towerBeforeGate = Object.freeze({
    'academic-tower-arrival': Object.freeze({ index: 5, beat: Object.freeze({
      speaker: 'boy', zh: '可是舊調節器的銘牌亮了一下。',
      ko: '하지만 오래된 조절기의 명판이 잠깐 빛났어요.'
    }) }),
    'academic-tower-turn-intro': Object.freeze({ index: 3, beat: Object.freeze({
      speaker: 'boy', zh: '舊調節器的銘牌上有這個記號。它亮了一下。',
      ko: '오래된 조절기 명판에 이 표식이 있었어요. 잠깐 빛났고요.'
    }) }),
    'academic-tower-turn-result': Object.freeze({ index: 8, beat: Object.freeze({
      speaker: 'boy', zh: '至少，它不只跟水車有關。',
      ko: '적어도 수차에만 관계된 건 아니네요.'
    }) })
  });
  // 04A: the earlier 03B visit changes one greeting, while the first
  // fieldwork inquiry changes what the pair actually plans to do next.
  // These are replacements of one beat, never new Journey nodes.
  const erVariants = Object.freeze({
    intro: Object.freeze({
      familiar: Object.freeze({ index:1, beat:Object.freeze({
        speaker:'boy', zh:'哎，又在這裡遇到你了！你要去哪裡？',
        ko:'어, 여기서 또 만나네요! 어디 가세요?'
      }) })
    }),
    result: Object.freeze({
      'inquiry-records': Object.freeze({ index:3, beat:Object.freeze({
        speaker:'towerResearcher',
        zh:'我們先查查後來有沒有修繕紀錄。今天的觀察也會告訴管理人員。',
        ko:'나중에 보수 기록이 남았는지 먼저 찾아보자. 오늘 관찰도 관리자에게 알리고.'
      }) }),
      'inquiry-outlet': Object.freeze({ index:3, beat:Object.freeze({
        speaker:'towerResearcher',
        zh:'等管理人員確認安全後，我們再去查看下游出口。今天的觀察也會先告訴他們。',
        ko:'관리자가 안전을 확인한 뒤에 하류 출구를 살펴보자. 오늘 관찰은 먼저 전달하고.'
      }) })
    })
  });
  const ER_STAGE = 'academic-tower-turn-04a-er-family';
  const replaceBeat = (story, replacement) => replacement && story?.beats?.[replacement.index]
    ? { ...story, beats:story.beats.map((beat,index) => index===replacement.index ? replacement.beat : beat) }
    : story;
  const strings = value => Array.isArray(value) ? [...new Set(value.filter(item => typeof item === 'string'))] : [];
  const outcomeKey = outcome => strings(outcome?.viaIds).sort().join('+');
  function resolve(story, progress) {
    if (story?.lateIntroMilestone && progress?.completedMilestones?.includes(story.lateIntroMilestone)) {
      story={...story,beats:story.beats.map((beat,index)=>index===0 ? {...beat,ko:story.lateIntroKo} : beat)};
    }
    if (towerBeforeGate[story?.id] &&
        !strings(progress?.seenStories).includes('gate-after-convoy')) {
      return replaceBeat(story, towerBeforeGate[story.id]);
    }
    if (story?.id === 'academic-tower-er-intro') {
      const saved = progress?.sideResearchProgress?.[ER_STAGE]?.introVariantId;
      const familiar = saved === 'familiar' || (saved == null &&
        progress?.completedStages?.includes('academic-tower-turn-03b-ran-village'));
      return familiar ? replaceBeat(story,erVariants.intro.familiar) : story;
    }
    if (story?.id === 'academic-tower-er-result') {
      const selected = progress?.stageOutcomes?.[ER_STAGE]?.nextInquiryId;
      return replaceBeat(story,erVariants.result[selected]);
    }
    const cfg = VARIANTS[story?.id];
    if (!cfg) return story;
    if (cfg.requiresStageComplete) {
      const done = strings(progress?.completedStages).includes(cfg.stageId);
      const beats = done ? Object.values(cfg.variants)[0] : null;
      return beats ? { ...story, beats } : story;
    }
    const beats = cfg.variants[outcomeKey(progress?.stageOutcomes?.[cfg.stageId])];
    return beats ? { ...story, beats } : story;
  }
  globalThis.StoryOutcomeContent = Object.freeze({ VARIANTS, erVariants, towerBeforeGate, outcomeKey, resolve });
})();
