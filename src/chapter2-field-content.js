/* Two independent post-rain field notebooks. Keys identify evidence and destinations in saves. */
(() => {
  const council = {
    id: 'council-stage-01-minutes', words: ['該','本'],
    region: 'council-town', prefix: 'chapter2-council-first', placeZh: '會議所', placeKo: '회의소',
    title: '누가 무엇을 말했을까', book: '소년의 회의 메모',
    intro: [
      ["innkeeper", "今天大家要去會議所開會。我得留下來顧客棧。", "오늘 회의소에 사람들이 모인대. 난 여관을 지켜야겠어.", "inn"],
      ["innkeeper", "你願意去聽聽嗎？回來再告訴我大家談了些什麼。", "가서 들어 보고 올래? 돌아오면 다들 무슨 얘길 했는지 들려줘.", "inn"],
      ["boy", "好啊。市集管理人說，他想談談那批還沒到的貨。", "그럴게요. 장터지기 아저씨도 아직 안 온 짐 얘기를 하신댔어요.", "inn"],
      ["narrator", "少年走到會議所門口，遇見一位從河邊來的居民。", "회의소 문 앞에서 소년은 물가에서 온 주민 한 사람을 만났다."],
      ["boy", "您也是為了市集的貨來的嗎？", "장터에 올 짐 때문에 오셨어요?"],
      ["resident", "貨？我是想問，下次再下大雨，住在低處的人怎麼辦。", "짐? 난 다음에 또 큰비가 오면 낮은 데 사는 사람들은 어떡해야 하나 물어보러 왔어."],
      ["narrator", "居民進了門。少年留在門口。桌旁的人放下筆，朝他招了招手。", "주민은 안으로 들어갔다. 소년이 문가에 머물자 책상 옆 사람이 펜을 내려놓고 손짓했다."],
      ["clerk", "你也想聽嗎？坐這裡吧。", "너도 듣고 싶니? 여기 앉으렴."],
      ["marketkeeper", "上次的貨已經分好了。新一批貨還沒到。", "지난번 물자는 다 나눴습니다. 새로 올 짐은 아직 안 왔어요."],
      ["artisan", "送貨的人有消息嗎？", "짐을 나르는 분한테서 소식은 왔어요?"],
      ["marketkeeper", "還沒收到消息。我想先問問送貨的人。", "아직 소식이 없어요. 운반하는 분께 먼저 물어보고 싶습니다."],
      ["artisan", "有消息也跟我們說一聲吧。工坊那邊，水車還在轉。不過下了這麼大的雨，我想再去看看水道。", "소식이 오면 우리한테도 좀 알려 주세요. 우리 공방은 수차가 여태 잘 돌아가요. 그래도 비가 그렇게 왔으니 수로는 다시 한번 살펴보고 싶어요."],
      ["resident", "去看的時候，也能到河邊看看嗎？我擔心下次再下大雨。", "살피러 갈 때 물가에도 들러 줄 수 있나요? 다음에 또 큰비가 올까 걱정이에요."],
      ["clerk", "我記下來了。我念一遍，大家聽聽有沒有漏掉什麼。", "적어 뒀습니다. 제가 한번 읽을 테니 빠진 말이 있는지 들어 보세요."],
      ["boy", "我也理一理，回去才好說給客棧主人聽。", "나도 들은 말을 정리해 두자. 그래야 여관주인께 들려드릴 수 있겠어."]
    ],
    prior: ['boy','我看過村口的公告。大家說的話，我會另外記。','마을 어귀에서 공고를 봤어요. 여기서 들은 말은 따로 적을게요.'],
    result: [
      ['narrator','大家看過記錄，決定先請人去現場確認。','주민들은 회의록을 돌려 보고 우선 현장을 살펴봐 달라고 부탁하기로 했다.'],
      ['boy','我可以回去告訴客棧主人了。先修哪裡，還沒決定。','이제 돌아가서 여관주인께 말씀드릴 수 있겠어. 어디부터 고칠지는 아직 정해지지 않았어.']
    ],
    sources: {
      'town-compare': [
        '물길마을 회의록 · 작성 三溪鎮',
        '本鎮已收到市集與工坊的意見，後續會向該村確認路況。',
        '우리 마을(三溪鎮)은 장터와 장인골의 의견을 이미 접수했으며, 후속으로 해당 마을(邊境村)에 도로 상황을 확인할 예정이다.'
      ],
      'border-compare': [
        '끝마을 회신 · 작성 邊境村',
        '本村口已貼出通行公告，該鎮若有需要，可派人前來確認。',
        '우리 마을(邊境村) 어귀에 이미 통행 공고를 붙여 두었으니, 해당 마을(三溪鎮)에서 필요하면 사람을 보내 확인해도 좋다.'
      ],
      market: [
        '장터 대표 발언',
        '上次的貨已經分好了。新一批貨還沒到，我們想先問問送貨的人。',
        '지난 물자는 이미 나눴어요. 새 물자가 아직 안 와서 운반하는 분에게 먼저 물어보고 싶어요.'
      ],
      'minutes-goods': [
        '물길마을 회의록',
        '會議先記下市集的請求，決定先確認該批貨的運送情況。',
        '회의에서 장터의 요청을 먼저 기록하고, 해당 물자의 운반 상황부터 확인하기로 결정했다.'
      ],
      workshop: [
        '장인골 대표',
        '工坊那邊，水車還在轉，不過下了這麼大的雨，我想再去看看水道。',
        '공방 쪽은 수차가 여전히 돌아가요. 그래도 비가 이렇게 많이 왔으니 수로는 다시 가서 살펴보고 싶어요.'
      ],
      resident: [
        '물가 주민',
        '我擔心下次再下大雨時，住在低處的人會受影響，盼能一起留意。',
        '다음에 또 큰비가 올 때 낮은 곳에 사는 사람들이 영향을 받을까 걱정이에요. 함께 살펴 주시면 좋겠어요.'
      ],
      'border-letter': [
        '邊境村來信 · 작성 邊境村',
        '三溪鎮昨日召開會議，據悉該鎮尚未排定修繕順序；本村則先整理村口路況。',
        '물길마을은 어제 회의를 열었으며, 전해 듣기로 해당 마을(三溪鎮)은 아직 보수 순서를 정하지 않았다고 한다. 우리 마을(邊境村)은 먼저 마을 어귀 도로 상황부터 정리한다.'
      ]
    },
    readings: {
      'town-compare': 'ㄅㄣˇ ㄓㄣˋ ㄧˇ ㄕㄡ ㄉㄠˋ ㄕˋ ㄐㄧˊ ㄩˇ ㄍㄨㄥ ㄈㄤ ㄉㄜ˙ ㄧˋ ㄐㄧㄢˋ ㄏㄡˋ ㄒㄩˋ ㄏㄨㄟˋ ㄒㄧㄤˋ ㄍㄞ ㄘㄨㄣ ㄑㄩㄝˋ ㄖㄣˋ ㄌㄨˋ ㄎㄨㄤˋ',
      'border-compare': 'ㄅㄣˇ ㄘㄨㄣ ㄎㄡˇ ㄧˇ ㄊㄧㄝ ㄔㄨ ㄊㄨㄥ ㄒㄧㄥˊ ㄍㄨㄥ ㄍㄠˋ ㄍㄞ ㄓㄣˋ ㄖㄨㄛˋ ㄧㄡˇ ㄒㄩ ㄧㄠˋ ㄎㄜˇ ㄆㄞˋ ㄖㄣˊ ㄑㄧㄢˊ ㄌㄞˊ ㄑㄩㄝˋ ㄖㄣˋ',
      market: 'ㄕㄤˋ ㄘˋ ㄉㄜ˙ ㄏㄨㄛˋ ㄧˇ ㄐㄧㄥ ㄈㄣ ㄏㄠˇ ㄌㄜ˙ ㄒㄧㄣ ㄧˋ ㄆㄧ ㄏㄨㄛˋ ㄏㄞˊ ㄇㄟˊ ㄉㄠˋ ㄨㄛˇ ㄇㄣ˙ ㄒㄧㄤˇ ㄒㄧㄢ ㄨㄣˋ ㄨㄣˋ ㄙㄨㄥˋ ㄏㄨㄛˋ ㄉㄜ˙ ㄖㄣˊ',
      'minutes-goods': 'ㄏㄨㄟˋ ㄧˋ ㄒㄧㄢ ㄐㄧˋ ㄒㄧㄚˋ ㄕˋ ㄐㄧˊ ㄉㄜ˙ ㄑㄧㄥˇ ㄑㄧㄡˊ ㄐㄩㄝˊ ㄉㄧㄥˋ ㄒㄧㄢ ㄑㄩㄝˋ ㄖㄣˋ ㄍㄞ ㄆㄧ ㄏㄨㄛˋ ㄉㄜ˙ ㄩㄣˋ ㄙㄨㄥˋ ㄑㄧㄥˊ ㄎㄨㄤˋ',
      workshop: 'ㄍㄨㄥ ㄈㄤ ㄋㄚˋ ㄅㄧㄢ ㄕㄨㄟˇ ㄔㄜ ㄏㄞˊ ㄗㄞˋ ㄓㄨㄢˋ ㄅㄨˊ ㄍㄨㄛˋ ㄒㄧㄚˋ ㄌㄜ˙ ㄓㄜˋ ㄇㄜ˙ ㄉㄚˋ ㄉㄜ˙ ㄩˇ ㄨㄛˇ ㄒㄧㄤˇ ㄗㄞˋ ㄑㄩˋ ㄎㄢˋ ㄎㄢˋ ㄕㄨㄟˇ ㄉㄠˋ',
      resident: 'ㄨㄛˇ ㄉㄢ ㄒㄧㄣ ㄒㄧㄚˋ ㄘˋ ㄗㄞˋ ㄒㄧㄚˋ ㄉㄚˋ ㄩˇ ㄕˊ ㄓㄨˋ ㄗㄞˋ ㄉㄧ ㄔㄨˋ ㄉㄜ˙ ㄖㄣˊ ㄏㄨㄟˋ ㄕㄡˋ ㄧㄥˇ ㄒㄧㄤˇ ㄆㄢˋ ㄋㄥˊ ㄧˋ ㄑㄧˇ ㄌㄧㄡˊ ㄧˋ',
      'border-letter': 'ㄙㄢ ㄒㄧ ㄓㄣˋ ㄗㄨㄛˊ ㄖˋ ㄓㄠˋ ㄎㄞ ㄏㄨㄟˋ ㄧˋ ㄐㄩˋ ㄒㄧ ㄍㄞ ㄓㄣˋ ㄕㄤˋ ㄨㄟˋ ㄆㄞˊ ㄉㄧㄥˋ ㄒㄧㄡ ㄕㄢˋ ㄕㄨㄣˋ ㄒㄩˋ ㄅㄣˇ ㄘㄨㄣ ㄗㄜˊ ㄒㄧㄢ ㄓㄥˇ ㄌㄧˇ ㄘㄨㄣ ㄎㄡˇ ㄌㄨˋ ㄎㄨㄤˋ'
    },
    steps: [
      {
        id: 'perspective',
        kind: 'perspective-compare',
        prompt: '두 마을의 문서를 번갈아 읽고 「本」과 「該」가 누구를 가리키는지 비교해 보세요.',
        readyLabel: '회의록 검수 시작',
        tabs: [
          {
            id: 'town',
            label: '물길마을 회의록',
            author: '작성 · 三溪鎮',
            sourceId: 'town-compare',
            switchLabel: '물길마을 회의록도 비교해 보기',
            focusTerms: ['本鎮', '該村'],
            signs: [
              { sign: 'ben', term: '本鎮', desc: '이 회의록을 쓰는 <strong>三溪鎮</strong>' },
              { sign: 'gai', term: '該村', desc: '앞에서 언급된 상대 마을 <strong>邊境村</strong>' }
            ],
            hints: [
              ['意見', 'ㄧˋ ㄐㄧㄢˋ', '의견'],
              ['後續', 'ㄏㄡˋ ㄒㄩˋ', '후속, 이어지는 절차'],
              ['路況', 'ㄌㄨˋ ㄎㄨㄤˋ', '도로 상황']
            ]
          },
          {
            id: 'border',
            label: '끝마을 회신',
            author: '작성 · 邊境村',
            sourceId: 'border-compare',
            switchLabel: '끝마을 회신도 비교해 보기',
            focusTerms: ['本村', '該鎮'],
            signs: [
              { sign: 'ben', term: '本村', desc: '이 회신을 쓰는 <strong>邊境村</strong>' },
              { sign: 'gai', term: '該鎮', desc: '끝마을 입장에서 앞서 말한 <strong>三溪鎮</strong>' }
            ],
            hints: [
              ['貼出', 'ㄊㄧㄝ ㄔㄨ', '붙여 내걸다'],
              ['若有需要', 'ㄖㄨㄛˋ ㄧㄡˇ ㄒㄩ ㄧㄠˋ', '만약 필요가 있다면'],
              ['派人', 'ㄆㄞˋ ㄖㄣˊ', '사람을 보내다']
            ]
          }
        ]
      },
      {
        id: 'antecedent',
        kind: 'in-text-tap',
        prompt: '회의록의 「該批貨」가 가리키는 말을 위 발언에서 직접 눌러 보세요.',
        answer: 'incoming',
        revealSigns: ['gai'],
        blocks: [
          {
            sourceId: 'market',
            segments: [
              { id: 'old', text: '上次的貨' },
              { text: '已經分好了。' },
              { id: 'incoming', text: '新一批貨' },
              { text: '還沒到，我們想先問問' },
              { id: 'carrier', text: '送貨的人' },
              { text: '。' }
            ]
          },
          {
            sourceId: 'minutes-goods',
            focusTerms: ['該批貨']
          }
        ],
        feedback: {
          old: '「上次的貨」는 이미 나누어 끝난 물자예요. 회의록에서 확인하려는 대상이 아니에요.',
          incoming: '「該批貨」는 앞 발언의 「新一批貨」를 공식 회의록에서 다시 가리킨 말이에요.',
          carrier: '「送貨的人」은 물자를 나르는 사람이에요. 「該批貨」는 물자 자체를 가리켜요.'
        },
        evidence: {
          old: [{ sourceId: 'market', quotes: ['已經分好了'] }],
          incoming: [{ sourceId: 'minutes-goods', quotes: ['該批貨'] }],
          carrier: [{ sourceId: 'minutes-goods', quotes: ['該批貨'] }]
        },
        hints: [
          ['分好', 'ㄈㄣ ㄏㄠˇ', '나누어 마치다'],
          ['批', 'ㄆㄧ', '물자·화물을 세는 단위'],
          ['請求', 'ㄑㄧㄥˇ ㄑㄧㄡˊ', '요청'],
          ['運送情況', 'ㄩㄣˋ ㄙㄨㄥˋ ㄑㄧㄥˊ ㄎㄨㄤˋ', '운반 상황']
        ]
      },
      {
        id: 'minutes-check',
        kind: 'case-judge',
        prompt: '위 두 발언과 어긋나지 않게 옮겨 적은 회의록은?',
        answer: 'accurate',
        revealSigns: ['ben'],
        blocks: [
          { sourceId: 'workshop' },
          { sourceId: 'resident' }
        ],
        choices: [
          {
            id: 'wrong-wheel',
            label: '工坊的水車已經停擺，本鎮決定先修水車，再檢查水道。',
            feedback: '장인골 대표는 수차가 아직 돌아간다고 했고, 보수 순서도 아직 정해지지 않았어요.',
            evidence: [{ sourceId: 'workshop', quotes: ['水車還在轉'] }]
          },
          {
            id: 'wrong-flood',
            label: '河邊低處多戶已經淹水，該區居民要求立刻動工。',
            feedback: '물가 주민은 이미 침수됐다고 말한 것이 아니라, 다음에 큰비가 올 때를 걱정했어요.',
            evidence: [{ sourceId: 'resident', quotes: ['我擔心下次再下大雨時'] }]
          },
          {
            id: 'accurate',
            label: '工坊水車仍正常運轉，但需再檢視水道；本鎮尚未決定修繕順序。',
            feedback: '두 발언의 사실과 요청을 과장하지 않고 정확히 옮겼어요. 「本鎮」은 이 회의록을 쓰는 물길마을이에요.',
            evidence: [
              { sourceId: 'workshop', quotes: ['水車還在轉', '看看水道'] },
              { sourceId: 'resident', quotes: ['下次再下大雨'] }
            ]
          }
        ],
        hints: [
          ['停擺', 'ㄊㄧㄥˊ ㄅㄞˇ', '멈춰 서다'],
          ['淹水', 'ㄧㄢ ㄕㄨㄟˇ', '침수되다'],
          ['動工', 'ㄉㄨㄥˋ ㄍㄨㄥ', '공사를 시작하다'],
          ['檢視', 'ㄐㄧㄢˇ ㄕˋ', '점검하다'],
          ['尚未', 'ㄕㄤˋ ㄨㄟˋ', '아직 ~하지 않다'],
          ['修繕順序', 'ㄒㄧㄡ ㄕㄢˋ ㄕㄨㄣˋ ㄒㄩˋ', '보수 순서']
        ]
      },
      {
        id: 'external-view',
        kind: 'case-judge',
        prompt: '끝마을이 보낸 이 문서에서 「該鎮」은 어느 쪽을 가리킬까?',
        answer: 'target-town',
        revealSigns: ['ben', 'gai'],
        blocks: [
          { sourceId: 'border-letter', focusTerms: ['該鎮'] }
        ],
        choices: [
          {
            id: 'writer-border',
            label: '寫這封信的邊境村',
            feedback: '이 편지를 쓰는 쪽인 끝마을은 문서 안에서 「本村」으로 가리켜요.',
            evidence: [{ sourceId: 'border-letter', quotes: ['本村'] }]
          },
          {
            id: 'target-town',
            label: '昨日開會的三溪鎮',
            feedback: '맞아요. 끝마을이 쓰는 편지이므로 자신은 「本村」, 앞에서 말한 「三溪鎮」은 「該鎮」으로 가리켜요.',
            evidence: [{ sourceId: 'border-letter', quotes: ['三溪鎮昨日召開會議'] }]
          },
          {
            id: 'outside-merchants',
            label: '還沒送貨的外地商隊',
            feedback: '「該鎮」은 앞절에서 먼저 언급한 마을(鎮)을 다시 받아 가리키는 말이에요.',
            evidence: [{ sourceId: 'border-letter', quotes: ['三溪鎮昨日召開會議'] }]
          }
        ],
        hints: [
          ['召開', 'ㄓㄠˋ ㄎㄞ', '소집해 열다'],
          ['據悉', 'ㄐㄩˋ ㄒㄧ', '전해 듣기로'],
          ['排定', 'ㄆㄞˊ ㄉㄧㄥˋ', '일정·순서를 정하다'],
          ['整理', 'ㄓㄥˇ ㄌㄧˇ', '정리하다']
        ]
      }
    ],
    legacySets: {
      speakers: {market:'장터 대표',workshop:'장인골 대표',resident:'물가 주민'},
      kinds: {report:'현재 상황에 대한 증언',request:'현장 확인 요청',concern:'다음 큰비에 대한 걱정'},
      goods: {old:'지난번 분배를 마친 물자',incoming:'아직 도착하지 않은 새 물자'},
      places: {border:'끝마을 邊境村',town:'회의록을 쓰는 물길마을 三溪鎮'}
    },
    legacyRows: [
      ['shipment','market','새 물자가 아직 오지 않았다','speakers','market'],
      ['inspection','workshop','수로를 다시 점검하고 싶다','kinds','request'],
      ['wheel','workshop','수차는 여전히 돌아간다','kinds','report'],
      ['river','resident','낮은 곳에 사는 사람들은 어떡할까','kinds','concern'],
      ['river-speaker','resident','물가의 걱정을 전한 사람','speakers','resident'],
      ['goods','minutes','該批貨가 받는 물자','goods','incoming'],
      ['town','minutes','本鎮이 가리키는 곳','places','town']
    ]
  };

  const border = {
    id: 'border-stage-01-notice', words: ['目前','暫時','限制'],
    region: 'border-village', prefix: 'chapter2-border-first', placeZh: '邊境村', placeKo: '끝마을',
    title: '막힌 것은 어느 길일까', book: '통행 조사표',
    intro: [
      ['narrator','少年沿著北路到了邊境村。村口貼著一張公告。','소년은 북쪽 길을 따라 끝마을에 닿았다. 마을 어귀에 공고 한 장이 붙어 있었다.'],
      ['merchant','聽說路都不通了。真的是這樣嗎？','길이 다 막혔다던데, 정말 그럴까?']
    ],
    prior: ['boy','會議上有人想知道貨怎麼運。我先看看公告。','회의에서 물자를 어떻게 옮길지 궁금해했지. 공고부터 읽어 보자.'],
    result: [
      ['boy','我自己走到了村口。要往外地走，還得看是人還是車。','난 걸어서 마을 어귀까지 왔어. 여기서 바깥으로 가려면 사람인지 수레인지도 살펴야 해.'],
      ['narrator','少年收好記錄。公告沒有說原因，也沒有說何時解除限制。','소년은 기록을 챙겼다. 공고에는 제한 이유도, 언제 풀릴지도 적혀 있지 않았다.']
    ],
    sources: {
      notice: [
        '끝마을 현장 공고',
        '目前，通往外地的部分路段暫時限制重載貨車雙向通行。行人仍可通過，輕型手推車須先確認通行條件。',
        '현재 외부로 이어지는 일부 구간에서 무거운 짐수레의 양방향 통행을 임시로 제한한다. 보행자는 여전히 통행할 수 있고 가벼운 손수레는 먼저 통행 조건을 확인해야 한다.'
      ],
      rumor: [
        '길 위 행상의 말',
        '聽說路都不通了。',
        '길이 다 막혔다고 들었어.'
      ],
      'case-walker': [
        '현장 도착 사례 1',
        '一位要到鄰村探親的居民背著隨身包袱，打算徒步走出邊境村。',
        '이웃 마을에 친척을 만나러 가는 주민이 짐 보따리만 메고 걸어서 끝마을 밖으로 나가려 한다.'
      ],
      'case-handcart': [
        '현장 도착 사례 2',
        '市集商販推著裝了幾籃蔬果的輕型手推車，想沿外地方向送貨。',
        '장터 상인이 채소와 과일 몇 바구니를 실은 가벼운 손수레를 밀고 바깥 마을 쪽으로 짐을 보내려 한다.'
      ],
      'case-freight': [
        '현장 도착 사례 3',
        '外地商隊趕著一輛滿載長木料與重石材的貨車，準備雙向往返運貨。',
        '외지 상단이 긴 목재와 무거운 석재를 가득 실은 짐수레를 몰고 양방향으로 오가며 짐을 나르려 한다.'
      ]
    },
    readings: {
      notice: 'ㄇㄨˋ ㄑㄧㄢˊ ㄊㄨㄥ ㄨㄤˇ ㄨㄞˋ ㄉㄧˋ ㄉㄜ˙ ㄅㄨˋ ㄈㄣˋ ㄌㄨˋ ㄉㄨㄢˋ ㄓㄢˋ ㄕˊ ㄒㄧㄢˋ ㄓˋ ㄓㄨㄥˋ ㄗㄞˋ ㄏㄨㄛˋ ㄔㄜ ㄕㄨㄤ ㄒㄧㄤˋ ㄊㄨㄥ ㄒㄧㄥˊ ㄒㄧㄥˊ ㄖㄣˊ ㄖㄥˊ ㄎㄜˇ ㄊㄨㄥ ㄍㄨㄛˋ ㄑㄧㄥ ㄒㄧㄥˊ ㄕㄡˇ ㄊㄨㄟ ㄔㄜ ㄒㄩ ㄒㄧㄢ ㄑㄩㄝˋ ㄖㄣˋ ㄊㄨㄥ ㄒㄧㄥˊ ㄊㄧㄠˊ ㄐㄧㄢˋ',
      rumor: 'ㄊㄧㄥ ㄕㄨㄛ ㄌㄨˋ ㄉㄡ ㄅㄨˋ ㄊㄨㄥ ㄌㄜ˙',
      'case-walker': 'ㄧˊ ㄨㄟˋ ㄧㄠˋ ㄉㄠˋ ㄌㄧㄣˊ ㄘㄨㄣ ㄊㄢˋ ㄑㄧㄣ ㄉㄜ˙ ㄐㄩ ㄇㄧㄣˊ ㄅㄟ ㄓㄜ˙ ㄙㄨㄟˊ ㄕㄣ ㄅㄠ ㄈㄨˊ ㄉㄚˇ ㄙㄨㄢˋ ㄊㄨˊ ㄅㄨˋ ㄗㄡˇ ㄔㄨ ㄅㄧㄢ ㄐㄧㄥˋ ㄘㄨㄣ',
      'case-handcart': 'ㄕˋ ㄐㄧˊ ㄕㄤ ㄈㄢˋ ㄊㄨㄟ ㄓㄜ˙ ㄓㄨㄤ ㄌㄜ˙ ㄐㄧˇ ㄌㄢˊ ㄕㄨ ㄍㄨㄛˇ ㄉㄜ˙ ㄑㄧㄥ ㄒㄧㄥˊ ㄕㄡˇ ㄊㄨㄟ ㄔㄜ ㄒㄧㄤˇ ㄧㄢˊ ㄨㄞˋ ㄉㄧˋ ㄈㄤ ㄒㄧㄤˋ ㄙㄨㄥˋ ㄏㄨㄛˋ',
      'case-freight': 'ㄨㄞˋ ㄉㄧˋ ㄕㄤ ㄉㄨㄟˋ ㄍㄢˇ ㄓㄜ˙ ㄧˊ ㄌㄧㄤˋ ㄇㄢˇ ㄗㄞˋ ㄔㄤˊ ㄇㄨˋ ㄌㄧㄠˋ ㄩˇ ㄓㄨㄥˋ ㄕˊ ㄘㄞˊ ㄉㄜ˙ ㄏㄨㄛˋ ㄔㄜ ㄓㄨㄣˇ ㄅㄟˋ ㄕㄨㄤ ㄒㄧㄤˋ ㄨㄤˇ ㄈㄢˇ ㄩㄣˋ ㄏㄨㄛˋ'
    },
    steps: [
      {
        id: 'scope-tap',
        kind: 'in-text-tap',
        prompt: '소문과 달리 실제로 제한이 걸린 구간을 공고에서 직접 눌러 보세요.',
        answer: 'part',
        revealSigns: ['xianzhi'],
        blocks: [
          { sourceId: 'rumor' },
          {
            sourceId: 'notice',
            segments: [
              { id: 'when', text: '目前' },
              { text: '，' },
              { id: 'part', text: '通往外地的部分路段' },
              { text: '暫時限制' },
              { id: 'freight', text: '重載貨車雙向通行' },
              { text: '。' },
              { id: 'walker', text: '行人仍可通過' },
              { text: '，輕型手推車須先確認通行條件。' }
            ]
          }
        ],
        feedback: {
          when: '「目前」은 지금 시점을 뜻해요. 제한이 걸린 길의 범위를 찾아 눌러 보세요.',
          part: '제한은 모든 길이 아니라 「通往外地的部分路段(외부로 이어지는 일부 구간)」에만 걸려 있어요.',
          freight: '「重載貨車雙向通行」은 제한되는 대상과 방식이에요. 제한이 걸린 구간을 찾아 눌러 보세요.',
          walker: '「行人仍可通過」는 보행자가 지나갈 수 있다는 내용이에요. 제한 구간을 찾아 눌러 보세요.'
        },
        evidence: {
          when: [{ sourceId: 'notice', quotes: ['暫時限制'] }],
          part: [{ sourceId: 'notice', quotes: ['暫時限制'] }],
          freight: [{ sourceId: 'notice', quotes: ['暫時限制'] }],
          walker: [{ sourceId: 'rumor', quotes: ['路都不通'] }]
        },
        hints: [
          ['通往', 'ㄊㄨㄥ ㄨㄤˇ', '~로 이어지다'],
          ['路段', 'ㄌㄨˋ ㄉㄨㄢˋ', '도로 구간'],
          ['重載', 'ㄓㄨㄥˋ ㄗㄞˋ', '무거운 짐을 실은'],
          ['雙向通行', 'ㄕㄨㄤ ㄒㄧㄤˋ ㄊㄨㄥ ㄒㄧㄥˊ', '양방향 통행']
        ]
      },
      {
        id: 'case-walker',
        kind: 'case-judge',
        prompt: '이 주민은 공고 기준에 따라 어떻게 될까?',
        answer: 'pass',
        blocks: [
          { sourceId: 'notice' },
          { sourceId: 'case-walker', role: 'case' }
        ],
        choices: [
          {
            id: 'pass',
            label: '可直接通過',
            feedback: '도보(徒步)로 이동하는 보행자이므로 공고의 「行人仍可通過」에 따라 바로 지나갈 수 있어요.',
            evidence: [{ sourceId: 'notice', quotes: ['行人仍可通過'] }]
          },
          {
            id: 'check',
            label: '須先確認條件',
            feedback: '통행 조건을 먼저 확인해야 하는 대상은 가벼운 손수레예요. 공고의 보행자 조항을 다시 읽어 보세요.',
            evidence: [{ sourceId: 'notice', quotes: ['行人仍可通過'] }]
          },
          {
            id: 'limit',
            label: '暫時無法通行',
            feedback: '제한 대상은 무거운 짐수레예요. 공고에서 보행자(行人)가 어떻게 적혀 있는지 확인해 보세요.',
            evidence: [{ sourceId: 'notice', quotes: ['行人仍可通過'] }]
          }
        ],
        hints: [
          ['探親', 'ㄊㄢˋ ㄑㄧㄣ', '친척을 찾아뵙다'],
          ['隨身包袱', 'ㄙㄨㄟˊ ㄕㄣ ㄅㄠ ㄈㄨˊ', '몸에 지닌 짐 보따리'],
          ['徒步', 'ㄊㄨˊ ㄅㄨˋ', '걸어서, 도보로'],
          ['仍可通過', 'ㄖㄥˊ ㄎㄜˇ ㄊㄨㄥ ㄍㄨㄛˋ', '여전히 통과할 수 있다']
        ]
      },
      {
        id: 'case-handcart',
        kind: 'case-judge',
        prompt: '이 상인은 공고 기준에 따라 어떻게 될까?',
        answer: 'check',
        blocks: [
          { sourceId: 'notice' },
          { sourceId: 'case-handcart', role: 'case' }
        ],
        choices: [
          {
            id: 'pass',
            label: '可直接通過',
            feedback: '바로 통과할 수 있는 대상은 보행자예요. 가벼운 손수레에 관한 규정을 공고에서 다시 확인해 보세요.',
            evidence: [{ sourceId: 'notice', quotes: ['輕型手推車須先確認通行條件'] }]
          },
          {
            id: 'check',
            label: '須先確認條件',
            feedback: '맞아요. 가벼운 손수레(輕型手推車)는 바로 지나가지 않고 먼저 통행 조건을 확인해야 해요.',
            evidence: [{ sourceId: 'notice', quotes: ['輕型手推車須先確認通行條件'] }]
          },
          {
            id: 'limit',
            label: '暫時無法通行',
            feedback: '양방향 통행이 임시 제한된 것은 무거운 짐수레예요. 가벼운 손수레 조항을 다시 확인해 보세요.',
            evidence: [{ sourceId: 'notice', quotes: ['輕型手推車須先確認通行條件'] }]
          }
        ],
        hints: [
          ['商販', 'ㄕㄤ ㄈㄢˋ', '상인, 장사꾼'],
          ['蔬果', 'ㄕㄨ ㄍㄨㄛˇ', '채소와 과일'],
          ['輕型手推車', 'ㄑㄧㄥ ㄒㄧㄥˊ ㄕㄡˇ ㄊㄨㄟ ㄔㄜ', '가벼운 손수레'],
          ['須先確認', 'ㄒㄩ ㄒㄧㄢ ㄑㄩㄝˋ ㄖㄣˋ', '먼저 확인해야 한다']
        ]
      },
      {
        id: 'case-freight',
        kind: 'case-judge',
        prompt: '이 상단은 공고 기준에 따라 어떻게 될까?',
        answer: 'limit',
        blocks: [
          { sourceId: 'notice' },
          { sourceId: 'case-freight', role: 'case' }
        ],
        choices: [
          {
            id: 'pass',
            label: '可直接通過',
            feedback: '목재와 석재를 가득 실은 화물차예요. 공고에서 무거운 짐수레 규정을 다시 확인해 보세요.',
            evidence: [{ sourceId: 'notice', quotes: ['暫時限制重載貨車雙向通行'] }]
          },
          {
            id: 'check',
            label: '須先確認條件',
            feedback: '조건 확인 대상은 가벼운 손수레예요. 이 차량은 무거운 짐을 실은 화물차예요.',
            evidence: [{ sourceId: 'notice', quotes: ['暫時限制重載貨車雙向通行'] }]
          },
          {
            id: 'limit',
            label: '暫時無法通行',
            feedback: '맞아요. 무거운 짐을 실은 화물차(重載貨車)의 양방향 통행은 지금 임시로 제한되어 있어요.',
            evidence: [{ sourceId: 'notice', quotes: ['暫時限制重載貨車雙向通行'] }]
          }
        ],
        hints: [
          ['滿載', 'ㄇㄢˇ ㄗㄞˋ', '가득 싣다'],
          ['木料', 'ㄇㄨˋ ㄌㄧㄠˋ', '목재'],
          ['重石材', 'ㄓㄨㄥˋ ㄕˊ ㄘㄞˊ', '무거운 석재'],
          ['往返', 'ㄨㄤˇ ㄈㄢˇ', '왕복하다']
        ]
      },
      {
        id: 'unknown-check',
        kind: 'case-judge',
        prompt: '이 공고만 보고 아직 단정할 수 없는 내용은?',
        answer: 'unknown-end',
        revealSigns: ['muqian', 'zanshi'],
        blocks: [
          { sourceId: 'notice' }
        ],
        choices: [
          {
            id: 'known-walker',
            label: '目前行人依然可以徒步通過。',
            feedback: '이 내용은 공고에 분명히 적혀 있어요. 공고만 보고 아직 알 수 없는 내용을 골라 보세요.',
            evidence: [{ sourceId: 'notice', quotes: ['行人仍可通過'] }]
          },
          {
            id: 'known-handcart',
            label: '輕型手推車不能直接放行，須先確認條件。',
            feedback: '이 내용 역시 공고에 명시되어 있어요. 공고만 보고 단정할 수 없는 내용을 찾아보세요.',
            evidence: [{ sourceId: 'notice', quotes: ['輕型手推車須先確認通行條件'] }]
          },
          {
            id: 'unknown-end',
            label: '這次限制何時解除，以及路段受損的真正原因。',
            feedback: '정확해요. 공고에는 「目前(현재)」과 「暫時(임시로)」만 적혀 있을 뿐, 해제 시점과 정확한 원인은 나와 있지 않아요.',
            evidence: [{ sourceId: 'notice', quotes: ['目前', '暫時'] }]
          }
        ],
        hints: [
          ['依然', 'ㄧ ㄖㄢˊ', '여전히'],
          ['放行', 'ㄈㄤˋ ㄒㄧㄥˊ', '통과시키다'],
          ['解除', 'ㄐㄧㄝˇ ㄔㄨˊ', '해제하다'],
          ['受損', 'ㄕㄡˋ ㄙㄨㄣˇ', '손상되다']
        ]
      }
    ],
    legacySets: {
      scope: {all:'끝마을까지 오는 길 전체',part:'외부로 이어지는 일부 구간'},
      time: {forever:'앞으로 계속',temporary:'현재 적용 중 · 해제 시각 미상'},
      travel: {walk:'현재 통행 가능',check:'통행 조건부터 확인',limit:'양방향 임시 제한'},
      source: {official:'공식 공고',hearsay:'전해 들은 말'}
    },
    legacyRows: [
      ['reach','notice','限制가 적용되는 길','scope','part'],
      ['when','notice','目前 · 暫時의 적용 기간','time','temporary'],
      ['walker','notice','보행','travel','walk'],
      ['handcart','notice','가벼운 손수레','travel','check'],
      ['freight','notice','무거운 짐수레','travel','limit'],
      ['traveler','rumor','“길이 다 막혔다”의 출처','source','hearsay']
    ]
  };

  const entries = [council, border];
  const chapter = JourneyContent.JOURNEY.find(item => item.id === 'chapter-2-after-rain');
  function beat([speaker,zh,ko,scene]) { return {speaker,zh,ko,...(scene ? {scene} : {})}; }
  for (const entry of entries) {
    const intro = entry.prefix+'-intro', result = entry.prefix+'-result';
    STAGES.push({id:entry.id, title:entry.placeKo+' 01', subtitle:entry.title, words:entry.words, grid:['S']});
    for (const [id, titleKo, beats] of [[intro,entry.title,entry.intro],[result,entry.placeKo+'에서 남긴 기록',entry.result]]) {
      JourneyContent.STORIES[id] = {id,chapterId:chapter.id,titleKo,placeKo:entry.placeKo,placeZh:entry.placeZh,
        background:entry.region,beats:beats.map(beat)};
    }
    chapter.sections.push({id:entry.prefix,regionId:entry.region,revealAfterRain:true,sequence:[
      {type:'story',id:intro,requiresRainPassed:true,requiresCouncilNotice:entry===council},
      {type:'stage',id:entry.id,requiresRainPassed:true,requires:['story:'+intro]},
      {type:'story',id:result,requiresRainPassed:true,requires:['stage:'+entry.id],returnToWorldAfter:true}
    ].map(node => ({...node, chooseOnMap:true}))});
  }
  const reportId = 'chapter2-council-inn-report';
  JourneyContent.STORIES[reportId] = {
    id:reportId, chapterId:chapter.id, titleKo:'회의 이야기 전하기', background:'inn', placeZh:'客棧', placeKo:'여관 로비',
    beats:[
      ["innkeeper", "回來啦？剛才有客人問，往北送貨的路還能走嗎？會上有人提到嗎？", "왔구나. 아까 손님이 북쪽으로 짐을 보내는 길은 다닐 수 있냐고 묻더라. 회의에서 그 얘기도 나왔니?"],
      ["boy", "市集的新貨還沒到。是不是路上出了問題，市集管理人也不清楚。他說要先問問送貨的人。", "장터에 올 새 짐이 아직 안 왔대요. 길에서 문제가 생긴 건지는 장터지기 아저씨도 모르세요. 운반하는 분한테 먼저 물어보겠다고 하셨어요."],
      ["innkeeper", "那我知道怎麼回他了。等他下樓，我就跟他說，貨是晚了，原因還在打聽。謝謝你跑這一趟。", "그럼 뭐라고 답할지 알겠다. 그 손님이 내려오면 짐은 늦었고 까닭은 아직 알아보는 중이라고 해야겠네. 다녀와 줘서 고마워."]
    ].map(beat)
  };
  chapter.sections.push({id:reportId,hiddenFromJourney:true,sequence:[
    {id:reportId,type:'story',chooseOnMap:true,requires:['story:chapter2-council-first-result'],returnToRegionHubAfter:'inn-lobby'}
  ]});
  Object.assign(WORDS,{
    '該':{p:'ㄍㄞ',k:'앞서 말한 그, 해당하는',ex:'先確認該批貨的運送情況。',rule:'앞에서 특정한 물자를 찾아 회의록에 연결해.'},
    '本':{p:'ㄅㄣˇ',k:'말하거나 쓰는 쪽의 이, 우리',ex:'本鎮還沒有決定修繕順序。',rule:'회의록을 작성하는 마을을 찾아.'},
    '目前':{p:'ㄇㄨˋ ㄑㄧㄢˊ',k:'현재, 지금 시점에',ex:'目前行人仍可通過。',rule:'공고가 설명하는 시점을 확인해.'},
    '暫時':{p:'ㄓㄢˋ ㄕˊ',k:'잠시, 임시로',ex:'部分路段暫時限制通行。',rule:'임시 조치가 언제 끝나는지는 따로 확인해야 해.'},
    '限制':{p:'ㄒㄧㄢˋ ㄓˋ',k:'범위를 정해 제한하다',ex:'部分路段限制重載貨車雙向通行。',rule:'어느 구간에서 무엇이 제한되는지 찾아.'}
  });

  function validStepAnswer(step, value) {
    if (value === null) return true;
    if (typeof value !== 'string') return false;
    if (step.kind === 'perspective-compare') return value === 'compared';
    if (step.kind === 'in-text-tap') {
      return step.blocks.some(block => Array.isArray(block.segments) && block.segments.some(seg => seg.id === value));
    }
    if (step.kind === 'case-judge') {
      return Array.isArray(step.choices) && step.choices.some(choice => choice.id === value);
    }
    return false;
  }

  function validTabIdsFor(entry) {
    return (entry?.steps || []).flatMap(step => step.kind === 'perspective-compare' ? step.tabs.map(t => t.id) : []);
  }

  function createDraft(entry, prior = false) {
    return {
      version: 2,
      prior: Boolean(prior),
      answers: entry.steps.map(() => null)
    };
  }

  function validDraft(entry, draft) {
    if (!entry || !draft || typeof draft !== 'object' || Array.isArray(draft) || typeof draft.prior !== 'boolean') {
      return false;
    }
    if (draft.version === 2) {
      if (draft.step !== undefined && (!Number.isInteger(draft.step) || draft.step < 0 || draft.step >= entry.steps.length)) {
        return false;
      }
      if (!Array.isArray(draft.answers) || draft.answers.length !== entry.steps.length) return false;
      if (!draft.answers.every((ans, i) => validStepAnswer(entry.steps[i], ans))) return false;
      if (draft.viewedTabs !== undefined) {
        const allowed = validTabIdsFor(entry);
        if (!Array.isArray(draft.viewedTabs) || draft.viewedTabs.length > allowed.length) return false;
        const seen = new Set();
        for (const tabId of draft.viewedTabs) {
          if (typeof tabId !== 'string' || !allowed.includes(tabId) || seen.has(tabId)) return false;
          seen.add(tabId);
        }
      }
      return true;
    }
    if (draft.version === undefined && Array.isArray(draft.links)) {
      return (draft.cursor === undefined || (Number.isInteger(draft.cursor) && draft.cursor >= 0 && draft.cursor < entry.legacyRows.length)) &&
        draft.links.length === entry.legacyRows.length &&
        draft.links.every((link, i) => link === null || (typeof link === 'string' && Object.hasOwn(entry.legacySets[entry.legacyRows[i][3]], link)));
    }
    return false;
  }

  function upgradeDraft(entry, draft) {
    if (!entry) return null;
    if (draft && draft.version === 2 && validDraft(entry, draft)) {
      return {
        version: 2,
        prior: Boolean(draft.prior),
        ...(draft.step !== undefined ? { step: draft.step } : {}),
        answers: [...draft.answers],
        ...(Array.isArray(draft.viewedTabs) ? { viewedTabs: [...draft.viewedTabs] } : {})
      };
    }
    return {
      version: 2,
      prior: Boolean(draft?.prior),
      step: 0,
      answers: entry.steps.map(() => null)
    };
  }

  globalThis.Chapter2Fields = {
    entries, beat, reportId,
    byStage: id => entries.find(item => item.id === id),
    byIntro: id => entries.find(item => item.prefix+'-intro' === id),
    createDraft,
    validDraft,
    upgradeDraft
  };
})();
