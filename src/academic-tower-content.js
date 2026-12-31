/* Academic Tower: shared claim-revision workbench data and the first two rooms. */
(() => {
  Object.assign(WORDS, {
    '卻': {
      p: 'ㄑㄩㄝˋ',
      k: '그런데, 하지만; 앞에서 생긴 예상과 다른 내용을 뒤에서 덧붙이다',
      ex: '這條水道比較短，雨天卻更危險。',
      rule: '앞뒤 사실은 함께 남을 수 있어. 卻 뒤 내용을 읽고, 앞 사실에서 너무 빨리 내린 판단이 없는지 다시 살펴봐.'
    },
    '然而': {
      p: 'ㄖㄢˊ ㄦˊ',
      k: '그러나, 그렇지만; 앞 기록을 인정하면서 뒤 기록으로 판단을 제한하다',
      ex: '修復舊水道後，水量增加了。然而，這個裝置還沒有恢復正常。',
      rule: '앞 기록을 지우는 말이 아니야. 뒤 기록까지 읽고, 부분적인 결과를 전체 결론으로 넓힌 곳이 없는지 확인해.'
    },
    '果然': {
      p: 'ㄍㄨㄛˇ ㄖㄢˊ',
      k: '과연, 역시; 실제 결과가 앞서 세운 예상과 맞았음을 나타내다',
      ex: '水量增加後，水車果然轉得更快了。',
      rule: '결과가 좋다는 뜻이 아니라 예상과 실제가 맞았다는 표지야. 나쁜 결과도 예상대로라면 果然을 쓸 수 있어.'
    },
    '竟然': {
      p: 'ㄐㄧㄥˋ ㄖㄢˊ',
      k: '뜻밖에도; 실제 결과가 앞서 세운 예상에서 벗어났음을 나타내다',
      ex: '齒輪修復後，水車竟然還是沒有轉動。',
      rule: '결과가 나쁘다는 뜻이 아니라 예상과 실제가 달랐다는 표지야. 좋은 결과도 뜻밖이라면 竟然을 쓸 수 있어.'
    },
    '反而': {
      p: 'ㄈㄢˇ ㄦˊ',
      k: '오히려; 예상한 결과는 생기지 않고 그 대신 다른 결과가 생겼음을 나타내다',
      ex: '水量增加以後，水車沒有轉得更快，反而停了下來。',
      rule: '뜻밖이라는 평가만 붙이는 말이 아니야. 생기지 않은 예상과 그 자리를 대신해 실제로 생긴 결과를 이어 줘.'
    }
  });

  const bundle = {
    id: 'academic-tower-turning-directions-v0.1',
    regionId: 'academic-tower',
    hubId: 'academic-tower-hub',
    titleKo: '방향이 바뀌는 문장',
    titleZh: '改變方向的句子',
    floors: [
      {
        id: 'floor-1', floor: 1, labelKo: '1층',
        nameKo: '수로 기록대', nameZh: '水道初稿層',
        themeKo: '기대와 전환',
        noteKo: '장인골과 길목에서 올라온 수로 초고와 검토 메모를 살펴보는 층.'
      },
      {
        id: 'floor-2', floor: 2, labelKo: '2층',
        nameKo: '옛 지도·연혁실', nameZh: '舊圖沿革層',
        themeKo: '갈림과 유지',
        noteKo: '물길마을 옛 지도와 옛길·새길 기록을 대조하는 층.',
        plannedSlots: [
          { code: '2-4', titleKo: '예외와 필수 조건', expressions: ['除非', '一旦'] }
        ]
      },
      {
        id: 'floor-3', floor: 3, labelKo: '3층',
        nameKo: '현장 답사·검증실', nameZh: '踏查核對層',
        themeKo: '전개와 정정',
        noteKo: '서류상의 추정을 확인하고 원인과 다음 단계를 정리하는 층.',
        plannedSlots: [
          { code: '3-3', titleKo: '첨가와 초점 정정', expressions: ['而且', '不是…而是'] },
          { code: '3-4', titleKo: '범위 한정과 제한', expressions: ['而已', '只是', '不過'] }
        ]
      },
      {
        id: 'floor-4', floor: 4, labelKo: '4층',
        nameKo: '보고서 대조실', nameZh: '各方報告層',
        themeKo: '판단과 시점',
        noteKo: '마을 각지에서 올라온 보고서에서 사실과 추론의 선을 가르는 층.',
        plannedSlots: [
          { code: '4-2', titleKo: '화제·대상·비교 기준', expressions: ['至於', '對於…而言', '相較於'] }
        ]
      },
      {
        id: 'floor-5', floor: 5, labelKo: '5층',
        nameKo: '바깥 서신·편찬실', nameZh: '外信編纂層',
        themeKo: '문단 조직',
        noteKo: '검증된 기록을 긴 서신으로 엮어 바깥 정착지와 주고받는 층.',
        plannedSlots: [
          { code: '5-1', titleKo: '예시와 재진술', expressions: ['換句話說', '也就是說'] },
          { code: '5-2', titleKo: '추론·회귀·요약', expressions: ['由此可知', '總而言之'] },
          { code: '5-3', titleKo: '복합 문단·실전 열람실', expressions: ['該', '本', '其', '此'] }
        ]
      }
    ],
    rooms: [
      {
        id: 'academic-tower-turn-01-que', number: '1-1', floor: 1, floorCode: '1-1', roomKind: 'story',
        introStoryId: 'academic-tower-turn-intro',
        titleKo: '수로 이용 검토',
        titleZh: '卻要重新判斷', expressions: ['卻'], implemented: true, requires: []
      },
      {
        id: 'academic-tower-turn-02-raner', number: '1-2', floor: 1, floorCode: '1-2', roomKind: 'story',
        titleKo: '장치 복구 검토',
        titleZh: '然而，記錄還沒結束', expressions: ['然而'], implemented: true,
        requires: ['academic-tower-turn-01-que']
      },
      {
        id: 'academic-tower-turn-03-expectation', number: '1-3', floor: 1, floorCode: '1-3', roomKind: 'story',
        titleKo: '예상과 실제',
        titleZh: '果然，還是竟然？', expressions: ['果然', '竟然'], implemented: true,
        requires: ['academic-tower-turn-01-que']
      },
      {
        id: 'academic-tower-turn-04-faner', number: '1-4', floor: 1, floorCode: '1-4', roomKind: 'story',
        titleKo: '예상 대신 생긴 결과',
        titleZh: '沒有更快，反而停下來', expressions: ['反而'], implemented: true,
        requires: ['academic-tower-turn-02-raner', 'academic-tower-turn-03-expectation']
      },
      {
        id: 'academic-tower-turn-05-synthesis', number: '1-5', floor: 1, floorCode: '1-5', roomKind: 'story',
        titleKo: '접속어 복원',
        titleZh: '把褪色的連接詞補回去', expressions: ['卻', '然而', '果然', '竟然', '反而'], implemented: true,
        requires: ['academic-tower-turn-04-faner']
      }
    ]
  };

  const v03Opt = (id, textZh, feedbackKo = '') => ({ id, textZh, feedbackKo });
  const v03Gloss = (word, pron, meaningKo, inferHintKo = '') => ({ word, pron, meaningKo, inferHintKo });

  STAGES.push({
    id: 'academic-tower-turn-01-que',
    title: '卻',
    subtitle: '수로 이용 검토',
    kicker: '학술탑 · 1층 수로 기록대 1-1',
    grid: ['S'],
    goal: '找出句中轉折後的關鍵事實，保留前後兩端再作判斷。',
    rule: '앞 사실을 지우지 말고, 문장 안에서 방향이 꺾인 뒤 내용까지 함께 읽어.',
    words: ['卻'],
    win: [],
    story: '수로가 짧다는 사실과 비 오는 날의 위험을 함께 남기고, 성급한 이용 판단만 고쳤다.',
    completionTitle: '✓ 두 사실을 살려 메모를 고침',
    completionAction: '이야기 계속',
    academicTower: {
      kind: 'reading-v03',
      schemaVersion: 1,
      introStory: 'academic-tower-turn-intro',
      terms: ['卻', '而且'],
      sign: 'que',
      tasks: [
        {
          id: 'f1-que-lab',
          kind: 'contrast-lab',
          title: '의미 흐름 표지판 · 卻 / 而且',
          variants: [
            {
              id: 'que',
              sign: 'que',
              label: '卻',
              pron: 'ㄑㄩㄝˋ',
              meaning: '그런데, 하지만 (문장 안 역접)',
              sentence: '這家位於巷尾的老麵攤不僅位置偏僻、店面也相當簡陋，每到傍晚卻總是吸引不少上班族特地繞路前來排隊。',
              markers: ['卻'],
              note: '앞의 사실(외지고 허름함)을 지우지 않은 채, 한 문장 안에서 예상과 어긋나는 흐름으로 꺾어 낸다.',
              glosses: [
                v03Gloss('偏僻', 'ㄆㄧㄢ ㄆㄧˋ', '외지다, 한적하다', '중심가에서 떨어진 위치'),
                v03Gloss('簡陋', 'ㄐㄧㄢˇ ㄌㄡˋ', '허름하다, 소박하다', '가게 시설이 단출한 모습'),
                v03Gloss('繞路', 'ㄖㄠˋ ㄌㄨˋ', '길을 돌아가다', '일부러(特地) 먼 길로 들름')
              ]
            },
            {
              id: 'erqie',
              sign: 'erqie',
              label: '而且',
              pron: 'ㄦˊ ㄑㄧㄝˇ',
              meaning: '게다가, 또한 (같은 방향 추가)',
              sentence: '這家新開的社區圖書館距離車站步行只要五分鐘，而且週末傍晚也照常開放給民眾借閱圖書。',
              markers: ['而且'],
              note: '앞 흐름의 방향을 꺾지 않고, 같은 방향의 장점이나 조건을 하나 더 얹어 힘을 보탠다.',
              glosses: [
                v03Gloss('照常', 'ㄓㄠˋ ㄔㄤˊ', '평소대로, 변함없이', '주말에도 평소와 같이 문을 염'),
                v03Gloss('借閱', 'ㄐㄧㄝˋ ㄩㄝˋ', '대출해 열람하다', '도서관에서 책을 빌려 읽음')
              ]
            }
          ]
        },
        {
          id: 'f1-que-forward',
          kind: 'forward-clause',
          sign: 'que',
          flowTag: '앞 사실을 남긴 채 문장 안에서 방향 꺾기',
          prefix: '這條通往工坊谷的舊水道比山坡外圍的新渠短了將近一半，一到連日陰雨的季節，石階卻',
          markers: ['卻'],
          question: '앞 문장에 자연스럽게 이어질 중국어 구절은?',
          options: [
            v03Opt('same-add', '不僅視野開闊，也省下不少往返搬運貨物的體力。', '그건 길이가 짧다는 장점을 같은 방향으로 보태는 내용이야. 문장 안에서 방향이 꺾이는 뒤 내용을 골라.'),
            v03Opt('slippery-danger', '因苔蘚溼滑而格外危險，連熟悉路況的工匠都得放慢腳步。'),
            v03Opt('cancel-short', '因此根本比不上外圍新渠短，早就沒人願意改道了。', '앞의 "짧다"는 사실 자체를 지워 버렸어. 앞 사실은 남긴 채 예상과 어긋나는 위험을 잇는 구절을 찾아.')
          ],
          answer: 'slippery-danger',
          result: '수로가 짧다는 사실은 그대로 남긴 채, 비 오는 날 이끼 때문에 미끄럽고 위험하다는 반전으로 자연스럽게 이어졌어.',
          glosses: [
            v03Gloss('外圍', 'ㄨㄞˋ ㄨㄟˊ', '바깥쪽, 외곽', '산비탈 바깥을 도는 새 수로 위치'),
            v03Gloss('苔蘚', 'ㄊㄞˊ ㄒㄧㄢˇ', '이끼', '비 오는 날 돌계단을 미끄럽게 만드는 원인'),
            v03Gloss('格外', 'ㄍㄜˊ ㄨㄞˋ', '유난히, 특히', '평소보다 한층 더 심한 정도')
          ]
        },
        {
          id: 'f1-que-scope',
          kind: 'in-text-scope',
          sign: 'que',
          flowTag: '앞 사실 보존과 뒤쪽 반전 짚기',
          question: '앞 사실에서 생길 법한 예상을 꺾고 뒤에서 새로 붙은 사실을 원문에서 눌러 보자.',
          promptHint: '',
          segments: [
            { text: '這座共用的舊調節器' },
            { id: 'q-old', text: '外殼滿是水垢，連銘牌上的刻痕也早已磨得模糊不清', role: 'fact', roleLabel: '앞 사실', feedbackKo: '이 부분은 겉모습이 낡고 닳았다는 앞 사실이야. 여기서 예상과 다르게 꺾여 나온 뒤 사실을 찾아봐.' },
            { text: '，內部齒輪卻' },
            { id: 'q-working', text: '至今依然咬合緊密，每次拉動水閘都能穩定分流', role: 'target', roleLabel: '꺾인 뒤 사실', feedbackKo: '' },
            { text: '，' },
            { id: 'q-note', text: '因此工坊谷的師傅仍固定在月初上油保養並記錄轉速', role: 'observed', roleLabel: '후속 관리', feedbackKo: '이 부분은 정상 작동을 바탕으로 이어지는 정기 관리 기록이야. 앞의 낡음과 맞서 방향이 꺾인 핵심 사실을 골라.' },
            { text: '。' }
          ],
          answer: 'q-working',
          result: '겉이 낡았다는 사실은 지우지 않으면서도, 내부 톱니가 여전히 안정적으로 맞물려 돌아간다는 핵심 반전을 정확히 짚었어.',
          glosses: [
            v03Gloss('水垢', 'ㄕㄨㄟˇ ㄍㄡˋ', '물때, 침전물', '오래된 수로 장치 겉면에 낀 자국'),
            v03Gloss('咬合緊密', 'ㄧㄠˇ ㄏㄜˊ ㄐㄧㄣˇ ㄇㄧˋ', '톱니가 단단히 맞물리다', '내부 기계가 헐겁지 않고 정확히 돌아가는 상태'),
            v03Gloss('分流', 'ㄈㄣ ㄌㄧㄡˊ', '물을 나누어 흘려보내다', '여러 공방으로 수량을 배분하는 기능')
          ]
        },
        {
          id: 'f1-que-reading',
          kind: 'reading',
          paragraph: '工坊谷南側的這條捷徑水道距離最短，平日挑水往返十分省力，雨天卻因坡度較陡、石面容易積泥而格外濕滑。去年剛進工坊的新徒弟只看了距離紀錄，便在審閱筆記裡寫道「此路較短，雨天也最適合通行」，結果差點在石階轉角滑倒。師傅看完後提醒他，短與危險兩件事同時成立，做判斷時不能只挑方便的那一半來讀。',
          question: '원문의 내용과 맞는 판단은?',
          options: [
            v03Opt('ban-all', '這條水道既然在雨天容易濕滑，表示距離紀錄有誤，平日也不該通行。', '비가 올 때 미끄럽다고 해서 평소에 짧고 편하다는 사실까지 틀린 건 아니야.'),
            v03Opt('keep-both', '這條水道平日固然短而省力，雨天卻較濕滑，審閱通行時須同時考量兩者。'),
            v03Opt('always-best', '只要是距離最短的水道，不論晴天或雨天都同樣適合搬運通行。', '짧다는 앞 사실만 읽고 빗길의 위험을 짚은 뒷내용을 빠뜨렸어.')
          ],
          answer: 'keep-both',
          result: '길이가 짧다는 사실과 빗길 위험을 함께 남기고, 한쪽만 보고 성급히 내린 통행 판단을 바로잡았어.',
          glosses: [
            v03Gloss('捷徑', 'ㄐㄧㄝˊ ㄐㄧㄥˋ', '지름길', '距離最短(가장 짧은 길)과 이어지는 표현'),
            v03Gloss('積泥', 'ㄐㄧ ㄋㄧˊ', '진흙이 쌓이다', '비 오는 날 돌 표면에 흙이 고여 미끄러워지는 이유'),
            v03Gloss('審閱筆記', 'ㄕㄣˇ ㄩㄝˋ ㄅㄧˇ ㄐㄧˋ', '검토 메모', '기록을 살펴본 뒤 적어 둔 판단 메모')
          ]
        }
      ]
    },
    wordContext: {
      '卻': {
        ex: '這條水道比較短，雨天卻更危險。',
        rule: '但是／可是／不過처럼 앞뒤를 대조해. 앞 사실을 취소하기보다, 뒤 사실을 읽고 앞에서 생긴 예상이나 판단을 다시 살펴보게 해.'
      }
    }
  });

  const expectationStage = {
    id: 'academic-tower-turn-03-expectation',
    title: '果然／竟然',
    subtitle: '예상과 실제',
    kicker: '학술탑 · 1층 수로 기록대 1-3',
    grid: ['S'],
    goal: '比較事前預計與實際結果，不以好壞誤判兩者關係。',
    rule: '결과의 좋고 나쁨이 아니라, 앞서 세운 예상과 실제 결과가 맞았는지 어긋났는지 비교해.',
    words: ['果然', '竟然'],
    win: [],
    story: '좋은 결과와 나쁜 결과를 기준으로 삼지 않고, 예상과 실제의 일치 여부로 네 기록을 다시 분류했다.',
    completionTitle: '✓ 예상과 실제의 관계를 분류함',
    completionAction: '연구실로',
    academicTower: {
      kind: 'reading-v03',
      schemaVersion: 1,
      terms: ['果然', '竟然'],
      sign: 'guoran',
      tasks: [
        {
          id: 'f1-exp-lab',
          kind: 'contrast-lab',
          title: '의미 흐름 표지판 · 果然 / 竟然',
          variants: [
            {
              id: 'guoran',
              sign: 'guoran',
              label: '果然',
              pron: 'ㄍㄨㄛˇ ㄖㄢˊ',
              meaning: '과연, 역시 (예상 적중)',
              sentence: '氣象預報昨天就提醒山區午後會起濃霧，我們今天下午開車上山，半路果然遇上白茫茫一片、能見度極低。',
              markers: ['果然'],
              note: '결과가 좋다는 뜻이 아니다. 나쁜 상황이라도 앞서 세운 예상과 실제로 딱 맞아떨어지면 果然을 쓴다.',
              glosses: [
                v03Gloss('濃霧', 'ㄋㄨㄥˊ ㄨˋ', '짙은 안개', '오후 산간 지역에 끼는 자욱한 안개'),
                v03Gloss('白茫茫', 'ㄅㄞˊ ㄇㄤˊ ㄇㄤˊ', '온통 희뿌연 모양', '안개로 앞이 하얗게 가려진 모습'),
                v03Gloss('能見度', 'ㄋㄥˊ ㄐㄧㄢˋ ㄉㄨˋ', '가시거리, 시야 확보 거리', '운전할 때 앞을 볼 수 있는 거리')
              ]
            },
            {
              id: 'jingran',
              sign: 'jingran',
              label: '竟然',
              pron: 'ㄐㄧㄥˋ ㄖㄢˊ',
              meaning: '뜻밖에도 (예상 이탈)',
              sentence: '大家原本以為這間偏遠小鎮的二手書店沒幾天就會歇業，沒想到半年過去，它竟然成了週末旅人最愛造訪的去處。',
              markers: ['竟然'],
              note: '결과가 나쁘다는 뜻이 아니다. 좋은 결과라도 앞서 세운 예상 궤도에서 크게 벗어나면 竟然을 쓴다.',
              glosses: [
                v03Gloss('歇業', 'ㄒㄧㄝ ㄧㄝˋ', '폐업하다, 문을 닫다', '장사를 그만둠'),
                v03Gloss('去處', 'ㄑㄩˋ ㄔㄨˋ', '갈 만한 곳, 명소', '여행객들이 즐겨 찾는 장소')
              ]
            }
          ]
        },
        {
          id: 'f1-exp-forward-neg-match',
          kind: 'forward-clause',
          sign: 'guoran',
          flowTag: '나쁜 결과라도 예상 적중',
          prefix: '工匠上午巡查時就發現水車齒輪的裂痕比上週深了許多，擔心午後滿載運轉撐不住；到了傍晚，水車果然',
          markers: ['果然'],
          question: '앞 문장의 흐름에 자연스럽게 이어질 실제 결과는?',
          options: [
            v03Opt('neg-matched', '在滿載運轉不久後就發出異響，最後徹底停了下來。'),
            v03Opt('pos-surprise', '不僅毫髮無傷，轉速還比剛裝好那年快上許多。', '균열이 깊어져 버티지 못하리라 걱정했던 예상과 정반대야. 예상과 실제가 맞아떨어지는 결과를 골라.'),
            v03Opt('unrelated', '改由鎮上另一處新開的市集負責日常維護與記帳。', '앞에서 우려한 톱니 균열과 무관한 화제야. 걱정하던 예상이 그대로 적중한 결과를 찾아.')
          ],
          answer: 'neg-matched',
          result: '멈추는 나쁜 결과라도, 앞서 우려한 예상과 그대로 맞아떨어졌기 때문에 자연스럽게 이어졌어.',
          glosses: [
            v03Gloss('滿載運轉', 'ㄇㄢˇ ㄗㄞˋ ㄩㄣˋ ㄓㄨㄢˇ', '최대 부하로 가동되다', '수차가 최대 힘으로 돌아가는 상태'),
            v03Gloss('異響', 'ㄧˋ ㄒㄧㄤˇ', '이상한 소리', '고장 직전 기계에서 나는 비정상적인 소리'),
            v03Gloss('毫髮無傷', 'ㄏㄠˊ ㄈㄚˇ ㄨˊ ㄕㄤ', '털끝 하나 다치지 않다', '전혀 손상이 없다는 뜻')
          ]
        },
        {
          id: 'f1-exp-forward-pos-surprise',
          kind: 'forward-clause',
          sign: 'jingran',
          flowTag: '좋은 결과라도 예상 이탈',
          prefix: '上游舊水道的石壁還沒排期修繕，研究員原先判斷這個月的水量絕不可能回升；沒想到今早實測時，水量竟然',
          markers: ['竟然'],
          question: '앞 문장의 흐름에 자연스럽게 이어질 실제 결과는?',
          options: [
            v03Opt('still-low', '照著原先的推算持續偏低，跟上個月的數據幾乎完全相同。', '예상대로 낮았다면 예상에서 벗어난 상황이 아니야. 기존 판단을 깬 뜻밖의 결과를 골라.'),
            v03Opt('pos-surprising', '悄悄恢復了平日的穩定標準，連下游幾座水車都順利轉了起來。'),
            v03Opt('never-checked', '因為沒人記得帶水尺出門，只好改天再重新測量一次。', '측정을 못 한 사정일 뿐, 수량에 대한 기존 예상을 벗어난 실제 결과가 아니야.')
          ],
          answer: 'pos-surprising',
          result: '수량이 회복된 좋은 결과여도 "회복되지 않으리라"는 기존 예상에서 벗어났기 때문에 뜻밖의 흐름으로 이어졌어.',
          glosses: [
            v03Gloss('排期', 'ㄆㄞˊ ㄑㄧˊ', '작업 일정을 배정하다', '보수 날짜를 잡음'),
            v03Gloss('回升', 'ㄏㄨㄟˊ ㄕㄥ', '다시 올라가다, 회복되다', '줄었던 수량이 다시 늘어남'),
            v03Gloss('實測', 'ㄕˊ ㄘㄜˋ', '직접 측정하다', '현장에서 실제로 수치를 잼')
          ]
        },
        {
          id: 'f1-exp-scope',
          kind: 'in-text-scope',
          sign: 'jingran',
          flowTag: '예상 궤도에서 벗어난 실제 결과 짚기',
          question: '앞에서 세운 예상 궤도에서 벗어나 실제로 확인된 결과를 원문에서 눌러 보자.',
          promptHint: '',
          segments: [
            { text: '上週修好水車齒輪後，工坊上下原本以為' },
            { id: 'e-exp', text: '只要一拉開上游水閘，水車就會立刻恢復原先的轉速', role: 'premise', roleLabel: '사전 예상', feedbackKo: '이 부분은 수리 뒤에 품었던 "사전 예상"이야. 그 예상에서 벗어나 실제로 확인된 결과를 찾아봐.' },
            { text: '，沒想到試轉了半個時辰，' },
            { id: 'e-actual', text: '水輪竟然依舊卡在原處紋絲不動，只有水流白白從側槽溢了出去', role: 'target', roleLabel: '예상 밖 실제', feedbackKo: '' },
            { text: '，' },
            { id: 'e-action', text: '師傅只好暫時放回木栓，把這份異常紀錄送往學術塔對照', role: 'observed', roleLabel: '후속 조치', feedbackKo: '이건 이상을 확인한 뒤 취한 후속 조치야. 예상과 어긋난 실제 결과를 원문에서 눌러 봐.' },
            { text: '。' }
          ],
          answer: 'e-actual',
          result: '수리했으니 곧장 돌 것이라는 예상과, 실제로는 꼼짝도 않고 물만 넘쳤다는 예상 밖 결과를 정확히 갈라냈어.',
          glosses: [
            v03Gloss('半個時辰', 'ㄅㄢˋ ㄍㄜ˙ ㄕˊ ㄔㄣˊ', '약 한 시간', '옛 시간 단위인 1시진(2시간)의 절반'),
            v03Gloss('紋絲不動', 'ㄨㄣˊ ㄙ ㄅㄨˊ ㄉㄨㄥˋ', '조금도 움직이지 않다', '수차가 꽉 막혀 꼼짝도 하지 않는 상태'),
            v03Gloss('溢了出去', 'ㄧˋ ㄌㄜ˙ ㄔㄨ ㄑㄩˋ', '넘쳐 흘러나갔다', '수차가 돌지 못해 물이 옆으로 넘친 모습')
          ]
        },
        {
          id: 'f1-exp-reading',
          kind: 'reading',
          paragraph: '這個月工坊連續記下兩回水車測試。第一回測試前，師傅見主軸已有些微鬆動，便預先記下「加壓後恐怕會停轉」；開閘後不到一刻鐘，水車果然發出悶響停了下來。第二回測試時，舊水道尚未清淤，眾人本以為水流絕無可能達標，結果那座水車竟然平穩運轉了整整半日。研究員合上本子說，看這兩個詞別光憑結果是好是壞，得先對照前面原本怎麼預計。',
          question: '원문의 두 기록을 바르게 정리한 문장은?',
          options: [
            v03Opt('valence-wrong', '第一回停轉是壞消息，第二回運轉是好消息，因此兩回分別代表「壞結果」與「好結果」。', '결과의 좋고 나쁨으로만 나눴어. 원문은 두 기록 모두 앞선 예상과 맞았는지 어긋났는지가 기준이라고 강조해.'),
            v03Opt('expectation-match', '第一回雖是停轉卻符合事前擔憂；第二回雖是平穩運轉，卻超出原本以為無法達標的預計。'),
            v03Opt('both-expected', '兩回測試的實際結果都跟工坊事先寫下的預計完全一致，沒有任何意外。', '두 번째 시험은 기준에 못 미치리라는 예상을 깨고 반나절이나 안정적으로 돌아갔어.')
          ],
          answer: 'expectation-match',
          result: '결과의 좋고 나쁨이 아니라, 앞서 세운 예상과 맞았는지 어긋났는지를 기준으로 두 기록을 깔끔하게 읽어 냈어.',
          glosses: [
            v03Gloss('悶響', 'ㄇㄣˋ ㄒㄧㄤˇ', '둔탁하고 묵직한 소리', '기계가 멈추기 직전에 난 무거운 소리'),
            v03Gloss('清淤', 'ㄑㄧㄥ ㄩ', '퇴적물을 치우다, 준설하다', '수로 바닥에 쌓인 진흙을 걷어내는 작업'),
            v03Gloss('達標', 'ㄉㄚˊ ㄅㄧㄠ', '기준에 도달하다', '정해진 표준 수량에 미침')
          ]
        }
      ]
    },
    wordContext: {
      '果然': {
        ex: '水車果然停了下來。',
        rule: '긍정적인 결과가 아니라 예상과 실제의 일치를 표시해. 예상한 나쁜 결과가 그대로 생겨도 果然을 쓸 수 있어.'
      },
      '竟然': {
        ex: '水量竟然恢復正常了。',
        rule: '부정적인 결과가 아니라 예상과 실제의 불일치를 표시해. 뜻밖의 좋은 결과에도 竟然을 쓸 수 있어.'
      }
    }
  };

  STAGES.push({
    id: 'academic-tower-turn-02-raner',
    title: '然而',
    subtitle: '장치 복구 검토',
    kicker: '학술탑 · 1층 수로 기록대 1-2',
    grid: ['S'],
    goal: '讀完兩份記錄，辨清局部改善與整體判斷的界線。',
    rule: '앞 기록의 성과를 지우지 말고, 뒤 기록으로 판단 범위를 어디까지 제한해야 하는지 읽어.',
    words: ['然而'],
    win: [],
    story: '수량이 늘어난 부분 성과와 아직 정상은 아닌 장치 상태를 함께 남겨 복구 보고를 고쳤다.',
    completionTitle: '✓ 두 기록을 살려 보고를 고침',
    completionAction: '연구실로',
    academicTower: {
      kind: 'reading-v03',
      schemaVersion: 1,
      terms: ['卻', '然而'],
      sign: 'raner',
      tasks: [
        {
          id: 'f1-raner-lab',
          kind: 'contrast-lab',
          title: '의미 흐름 표지판 · 卻 / 然而',
          variants: [
            {
              id: 'que',
              sign: 'que',
              label: '卻',
              pron: 'ㄑㄩㄝˋ',
              meaning: '그런데 (한 문장 안에서 꺾임)',
              sentence: '這間巷弄裡的修錶鋪已經營業超過四十年，店內陳設雖然老舊，老師傅修起精密機芯卻依然手勢沉穩。',
              markers: ['卻'],
              note: '한 문장의 주어·술어 흐름 안에서 곧바로 기대를 꺾는다. 문장 맨 앞을 끊고 새 문장을 열지는 않는다.',
              glosses: [
                v03Gloss('陳設', 'ㄔㄣˊ ㄕㄜˋ', '진열, 가게 안 배치', '가게 내부의 가구와 꾸밈'),
                v03Gloss('精密機芯', 'ㄐㄧㄥ ㄇㄧˋ ㄐㄧ ㄒㄧㄣ', '정밀 시계 무브먼트(내부 부품)', '시계 안의 정교한 기계 장치'),
                v03Gloss('沉穩', 'ㄔㄣˊ ㄨㄣˇ', '침착하고 안정적이다', '오랜 경력의 장인이 다루는 안정된 손놀림')
              ]
            },
            {
              id: 'raner',
              sign: 'raner',
              label: '然而',
              pron: 'ㄖㄢˊ ㄦˊ',
              meaning: '그러나, 그렇지만 (기록·문장 전환)',
              sentence: '這條捷運支線通車後，平日尖峰時段的通勤時間大幅縮短了。然而，夜間末班車班距過長的問題至今仍未改善。',
              markers: ['然而'],
              note: '앞 문장의 성과를 그대로 인정해 세워 둔 뒤, 경계선 너머 새 문장에서 남은 한계로 시선을 전환한다.',
              glosses: [
                v03Gloss('支線', 'ㄓ ㄒㄧㄢˋ', '지선, 보조 노선', '본선에서 갈라져 나온 노선'),
                v03Gloss('通勤', 'ㄊㄨㄥ ㄑㄧㄣˊ', '통근하다', '출퇴근 이동'),
                v03Gloss('班距', 'ㄅㄢ ㄐㄩˋ', '배차 간격', '대만 교통 안내에서 자주 쓰이는 표현')
              ]
            }
          ]
        },
        {
          id: 'f1-raner-forward',
          kind: 'forward-clause',
          sign: 'raner',
          flowTag: '앞 기록 인정 뒤 한계로 전환',
          prefix: '工坊修補完北段舊水道的裂縫後，流進水車槽的水量確實比上個月充沛許多。然而，',
          markers: ['然而'],
          question: '앞 기록 뒤에 자연스럽게 이어질 후속 점검 내용은?',
          options: [
            v03Opt('all-fixed', '這正好證明水車的所有零件都已經徹底恢復正常，不必再檢修。', '부분 성과(수량 증가)를 장치 전체의 완전 복구로 넓혀 버렸어. 앞 성과를 인정하되 남은 한계를 짚는 뒤 기록이 필요해.'),
            v03Opt('still-off', '調節器主軸的轉速依然忽快忽慢，整體運作尚未恢復正常。'),
            v03Opt('same-good', '而且附近幾間工坊的蓄水槽也跟著在半日內順利注滿。', '앞 성과에 좋은 결과를 더 보태는 흐름이야. 경계선 너머로 판단 방향을 전환하는 내용을 골라.')
          ],
          answer: 'still-off',
          result: '수량이 늘어난 부분 성과는 그대로 둔 채, 조절기 회전이 여전히 불안정하다는 후속 기록으로 전체 결론을 제한했어.',
          glosses: [
            v03Gloss('充沛', 'ㄔㄨㄥ ㄆㄟˋ', '충분하다, 풍부하다', '물의 양이 넉넉하게 차오른 상태'),
            v03Gloss('主軸', 'ㄓㄨˇ ㄓㄡˊ', '주축, 중심 축', '회전 장치의 중심이 되는 축'),
            v03Gloss('忽快忽慢', 'ㄏㄨ ㄎㄨㄞˋ ㄏㄨ ㄇㄢˋ', '빨라졌다 느려졌다 하다', '일정하지 않고 흔들리는 회전 속도')
          ]
        },
        {
          id: 'f1-raner-scope',
          kind: 'in-text-scope',
          sign: 'raner',
          flowTag: '경계선 너머로 판단을 제한하는 기록 짚기',
          question: '앞 기록만 보고 성급히 결론 내리지 못하게 판단 범위를 제한하는 기록을 원문에서 눌러 보자.',
          promptHint: '',
          segments: [
            { id: 'r-old-pipe', text: '舊水道東側的引水石槽尚未完成修補，這份報修單上週才剛送交工坊', role: 'fact', roleLabel: '앞 기록 (미수리)', feedbackKo: '이 부분은 옛 수로 동쪽이 아직 수리 전이라는 첫 기록이야. 뒤에서 판단을 제한하며 전환하는 기록을 찾아봐.' },
            { text: '。然而，' },
            { id: 'r-adjusted', text: '工匠先依據現場水壓微調了分流閘門，目前下游水車槽的水量已經恢復穩定', role: 'target', roleLabel: '전환 기록', feedbackKo: '' },
            { text: '；' },
            { id: 'r-keep-watch', text: '工坊仍打算待月底物料送達後，再排程徹底補砌東側石槽', role: 'observed', roleLabel: '후속 계획', feedbackKo: '이건 앞으로 자재가 오면 수리하겠다는 후속 계획이야. 앞 기록과 맞서 현재 수량 판단을 바꾸게 한 기록을 골라.' },
            { text: '。' }
          ],
          answer: 'r-adjusted',
          result: '옛 수로가 아직 미수리라는 기록은 지우지 않으면서도, 수문 미세 조정으로 현재 수량이 안정됐다는 전환 기록을 정확히 짚었어.',
          glosses: [
            v03Gloss('報修單', 'ㄅㄠˋ ㄒㄧㄡ ㄉㄢ', '수리 요청서', '고장이나 파손을 접수하는 문서'),
            v03Gloss('微調', 'ㄨㄟˊ ㄊㄧㄠˊ', '미세 조정하다', '수압에 맞춰 조금씩 조절함'),
            v03Gloss('排程', 'ㄆㄞˊ ㄔㄥˊ', '일정을 잡다', '자재 도착 뒤 작업 순서를 배치함')
          ]
        },
        {
          id: 'f1-raner-reading',
          kind: 'reading',
          paragraph: '上個月工坊清理了舊水道的淤泥並修補了破損的木槽，引進來的水量很快比原先增加了三成。單看入口水尺的數字，大家一度以為整套引水裝置已經完全復原。然而，連日試轉的紀錄顯示，只要同時開啟兩間工坊的分支水門，主軸轉速就會明顯掉下來，顯示內部的老舊齒輪仍承受不住高負荷。整理報告時若只抄錄前半段的水量數據，就會把局部改善誤寫成全面正常。',
          question: '이 보고를 정리할 때 가장 알맞은 요약은?',
          options: [
            v03Opt('all-ok', '修補木槽使水量增加了三成，可見整套引水裝置已經全面恢復正常。', '앞 기록의 수량 증가만 보고, 동시 개방 시 회전이 떨어지는 뒤 점검 기록을 빼먹었어.'),
            v03Opt('cancel-water', '因為主軸轉速在高負荷時會下降，先前水量增加三成的測量紀錄應予作廢。', '장치에 한계가 남았다고 해서 수량이 늘어난 사실 자체를 폐기할 수는 없어.'),
            v03Opt('balanced-report', '清理與修補確實讓水量明顯增加，但高負荷下轉速仍會下降，裝置尚未全面復原。')
          ],
          answer: 'balanced-report',
          result: '수량 증가라는 부분 개선과 부하가 클 때 회전이 떨어지는 한계를 모두 남겨, 과장 없는 복구 보고를 읽어 냈어.',
          glosses: [
            v03Gloss('水尺', 'ㄕㄨㄟˇ ㄔˇ', '수위 자, 수량 눈금자', '물의 높이와 양을 재는 눈금'),
            v03Gloss('復原', 'ㄈㄨˋ ㄩㄢˊ', '원상태로 회복되다', '고장이나 손상에서 완전히 되돌아옴'),
            v03Gloss('高負荷', 'ㄍㄠ ㄈㄨˋ ㄏㄜˋ', '높은 부하, 과중한 부담', '두 공방 수문을 동시에 열어 장치에 걸리는 큰 힘'),
            v03Gloss('局部', 'ㄐㄩˊ ㄅㄨˋ', '부분적인, 국부적인', '전체(全面)와 대비되는 일부 범위')
          ]
        }
      ]
    },
    wordContext: {
      '然而': {
        ex: '修復舊水道後，水量增加了。然而，這個裝置還沒有恢復正常。',
        rule: '앞 기록을 틀렸다고 지우지 않아. 뒤 기록을 연결해, 앞 기록만으로 넓혀 버린 전체 판단을 다시 제한해.'
      }
    }
  });

  STAGES.push(expectationStage);

  const replacementStage = {
    id: 'academic-tower-turn-04-faner',
    title: '反而',
    subtitle: '예상 대신 생긴 결과',
    kicker: '학술탑 · 1층 수로 기록대 1-4',
    grid: ['S'],
    goal: '看清未發生的期待與反方向出現的替代結果。',
    rule: '단순한 놀람이나 대조를 넘어, 기대한 방향 대신 정반대 결과가 되튀어 나타난 역전을 읽어.',
    words: ['反而'],
    win: [],
    story: '생기지 않은 예상과 그 대신 생긴 실제 결과를 함께 남겨 두 기록을 고쳤다.',
    completionTitle: '✓ 예상과 대체 결과를 연결함',
    completionAction: '이야기 계속',
    academicTower: {
      kind: 'reading-v03',
      schemaVersion: 1,
      terms: ['竟然', '反而', '卻'],
      sign: 'faner',
      tasks: [
        {
          id: 'f1-faner-lab',
          kind: 'contrast-lab',
          title: '의미 흐름 표지판 · 竟然 / 反而 / 卻',
          variants: [
            {
              id: 'jingran',
              sign: 'jingran',
              label: '竟然',
              pron: 'ㄐㄧㄥˋ ㄖㄢˊ',
              meaning: '뜻밖에도 (예상 이탈 놀람)',
              sentence: '這間老茶行平時連熟客都很少推門進來，今天這場新茶試喝會竟然坐滿了從外縣市特地趕來的年輕人。',
              markers: ['竟然'],
              note: '예상 궤도에서 벗어난 결과 자체에 놀라움의 느낌표를 찍는다. 앞 행동이 정반대 효과를 불렀다는 역전이 꼭 필요하진 않다.',
              glosses: [
                v03Gloss('試喝會', 'ㄕˋ ㄏㄜ ㄏㄨㄟˋ', '시음회', '새 차를 맛보는 행사'),
                v03Gloss('外縣市', 'ㄨㄞˋ ㄒㄧㄢˋ ㄕˋ', '다른 현·시, 타지역', '대만 일상에서 다른 지방을 가리키는 말')
              ]
            },
            {
              id: 'faner',
              sign: 'faner',
              label: '反而',
              pron: 'ㄈㄢˇ ㄦˊ',
              meaning: '오히려 (기대 방향의 정반대 역전)',
              sentence: '他原本想熬夜多背幾頁單字來衝高分數，沒想到隔天精神不濟，考試成績沒有進步，反而比平時退步了不少。',
              markers: ['沒有', '反而'],
              note: '기대한 방향(성적 향상)으로 가지 못하고, 그 행동 때문에 정반대 결과(성적 하락)로 되튀어 대체되는 역전을 강조한다.',
              glosses: [
                v03Gloss('熬夜', 'ㄠˊ ㄧㄝˋ', '밤을 새우다', '잠을 안 자고 공부함'),
                v03Gloss('精神不濟', 'ㄐㄧㄥ ㄕㄣˊ ㄅㄨˊ ㄐㄧˋ', '기력이 떨어지다, 집중력이 흐려지다', '밤샘 뒤 피로로 컨디션이 나쁜 상태'),
                v03Gloss('退步', 'ㄊㄨㄟˋ ㄅㄨˋ', '뒤처지다, 떨어지다', '進步(향상)와 정반대 방향의 결과')
              ]
            },
            {
              id: 'que',
              sign: 'que',
              label: '卻',
              pron: 'ㄑㄩㄝˋ',
              meaning: '그런데 (사실 간 문장 내 대조)',
              sentence: '這家手工麵包店開在捷運站出口旁、人潮一向眾多，店裡卻只保留了四張木桌，其餘空間全拿來擺放發酵箱。',
              markers: ['卻'],
              note: '기대한 효과가 거꾸로 뒤집혔다기보다, 앞의 사실(유동 인구가 많음)과 어긋나는 뒤 사실(좌석이 적음)을 차분히 대조한다.',
              glosses: [
                v03Gloss('人潮', 'ㄖㄣˊ ㄔㄠˊ', '인파, 오가는 사람 물결', '역 출구 앞의 붐비는 사람들'),
                v03Gloss('發酵箱', 'ㄈㄚ ㄐㄧㄠˋ ㄒㄧㄤ', '발효기, 반죽 숙성고', '빵 반죽을 부풀리는 장비')
              ]
            }
          ]
        },
        {
          id: 'f1-faner-forward-increase',
          kind: 'forward-clause',
          sign: 'faner',
          flowTag: '가속 기대 대신 멈춤으로 역전',
          prefix: '工匠為了趕在傍晚前磨完穀物，特地把進水閘門多拉高了兩格；不料水量增加以後，水車沒有轉得更快，反而',
          markers: ['沒有', '反而'],
          question: '기대한 방향과 맞서 자연스럽게 이어질 중국어 구절은?',
          options: [
            v03Opt('faster', '在短短半個時辰內就提早完成了原本排定的全部工作。', '그건 물을 늘리며 기대했던 방향 그대로야. 기대한 효과 대신 정반대로 되튄 결과를 골라.'),
            v03Opt('stopped', '因水壓過大導致齒輪卡死，整座水車當場停了下來。'),
            v03Opt('same-speed', '照著原本不快不慢的節奏，一路平穩轉到天黑才收工。', '그냥 평소와 같은 상태가 이어졌을 뿐, 기대 방향과 정반대로 뒤집힌 역전이 아니야.')
          ],
          answer: 'stopped',
          result: '더 빨라질 것이라는 기대가 이뤄지지 않고, 수압 과다로 아예 멈춰 버린 정반대 역전을 정확히 이어 붙였어.',
          glosses: [
            v03Gloss('磨完穀物', 'ㄇㄛˊ ㄨㄢˊ ㄍㄨˇ ㄨˋ', '곡식을 다 빻다', '수차 동력으로 제분 작업을 마침'),
            v03Gloss('水壓過大', 'ㄕㄨㄟˇ ㄧㄚ ㄍㄨㄛˋ ㄉㄚˋ', '수압이 지나치게 세다', '수문을 두 칸 더 올려 생긴 원인'),
            v03Gloss('卡死', 'ㄎㄚˇ ㄙˇ', '꽉 끼어 멈추다', '톱니가 물려 돌아가지 않는 상태')
          ]
        },
        {
          id: 'f1-faner-forward-decrease',
          kind: 'forward-clause',
          sign: 'faner',
          flowTag: '정지 우려 대신 정상 회복으로 역전',
          prefix: '這座舊水車原本水量就不算充裕，師傅決定再把進水口調小一格時，旁人都擔心它會徹底停擺；沒想到水量減少以後，水車反而',
          markers: ['反而'],
          question: '우려하던 방향과 정반대로 이어질 중국어 구절은?',
          options: [
            v03Opt('normal', '卸下了過重的水壓，重新恢復了均勻而穩定的轉速。'),
            v03Opt('stopped-soon', '如大家事前擔心的那樣，沒轉幾圈便徹底停擺不動。', '그건 주변 사람들이 우려한 그대로야. 우려와 정반대로 뒤집힌 결과를 골라.'),
            v03Opt('broke-all', '連同旁邊另一條備用水道的石牆也一併被沖出了裂縫。', '물을 줄였는데 수압으로 옆 수로가 부서진다는 건 앞 맥락과 맞지 않아. 멈출 것이라는 우려와 정반대 역전을 찾아.')
          ],
          answer: 'normal',
          result: '물을 줄이면 멈추리라던 우려를 뒤집고, 과한 수압이 빠져 정상으로 돌아온 역전을 정확히 잡았어.',
          glosses: [
            v03Gloss('充裕', 'ㄔㄨㄥ ㄩˋ', '넉넉하다, 여유롭다', '수량이 충분한 상태'),
            v03Gloss('停擺', 'ㄊㄧㄥˊ ㄅㄞˇ', '가동이 멈추다', '기계나 작업이 완전히 중단됨'),
            v03Gloss('卸下', 'ㄒㄧㄝˋ ㄒㄧㄚˋ', '내려놓다, 덜어내다', '무거운 수압 부담을 덜어 냄')
          ]
        },
        {
          id: 'f1-faner-scope',
          kind: 'in-text-scope',
          sign: 'faner',
          flowTag: '기대 효과 대신 나타난 정반대 결과 짚기',
          question: '기대했던 효과 대신 정반대로 나타난 결과를 원문에서 눌러 보자.',
          promptHint: '',
          segments: [
            { text: '工匠替舊水車換上更厚的木板，原以為' },
            { id: 'f-expect', text: '葉片吃水更深之後，就能大幅提高每小時的轉動效率', role: 'premise', roleLabel: '기대한 효과', feedbackKo: '이 부분은 두꺼운 판자로 바꾸며 기대했던 효과야. 그 대신 정반대로 나타난 실제 결과를 찾아봐.' },
            { text: '，然而實際放水試轉後，' },
            { id: 'f-reverse', text: '過重的木板沒有帶來更快轉速，反而拖慢了主軸並加重軸承磨損', role: 'target', roleLabel: '정반대 역전', feedbackKo: '' },
            { text: '，' },
            { id: 'f-fix', text: '最後只好拆下厚板，改回原先輕巧的舊式規格重新測試', role: 'observed', roleLabel: '사후 조치', feedbackKo: '이건 역전 결과를 확인한 뒤 원래 규격으로 되돌린 조치야. 기대와 반대로 벌어진 결과를 골라.' },
            { text: '。' }
          ],
          answer: 'f-reverse',
          result: '효율이 오르리라는 기대가 사라지고, 무거운 판자가 회전 속도를 늦추고 마모까지 키운 정반대 역전을 정확히 짚었어.',
          glosses: [
            v03Gloss('葉片', 'ㄧㄝˋ ㄆㄧㄢˋ', '수차 날개(물받이 판)', '물을 받아 수차를 돌리는 판자'),
            v03Gloss('軸承磨損', 'ㄓㄡˊ ㄔㄥˊ ㄇㄛˊ ㄙㄨㄣˇ', '축받이 마모', '무거운 하중으로 축이 닳는 현상'),
            v03Gloss('規格', 'ㄍㄨㄟ ㄍㄜˊ', '규격, 치수 기준', '부품의 원래 크기와 무게 기준')
          ]
        },
        {
          id: 'f1-faner-reading',
          kind: 'reading',
          paragraph: '工坊谷的老水車近期留下兩則令人意外的操作紀錄。頭一回，新來的學徒以為水越大轉得越快，便一口氣把進水閘門拉到最高，結果水車沒有加快，反而因軸心受力過猛而突然卡停。第二回，老師傅反向將水門往下壓回兩格，旁人原擔心水勢減弱會讓輪子停擺，水車卻在減壓後卸去了阻力，反而平穩地恢復了正常運轉。可見調控水量並非越多越好，得先弄清裝置能承受的範圍。',
          question: '원문의 두 조작 기록을 바르게 이해한 문장은?',
          options: [
            v03Opt('more-better', '拉高進水閘門雖然讓軸心受力增加，但只要維持最大水量，水車就能一直轉得最快。', '수문을 최대로 올렸더니 빨라지기는커녕 축에 무리가 가 멈춰 버렸어.'),
            v03Opt('reverse-both', '急著加大水量沒有提速，反而使水車卡停；適度減小水量並未停擺，反而讓水車恢復平穩。'),
            v03Opt('always-less', '這兩則紀錄證明水量越少越好，日後只要把水門壓到最低就能確保永遠正常。', '적정 범위를 확인해야 한다고 했을 뿐, 무조건 최소로 줄이면 영원히 안전하다는 뜻은 아니야.')
          ],
          answer: 'reverse-both',
          result: '물을 늘릴 때의 역전(가속 기대 → 정지)과 물을 줄일 때의 역전(정지 우려 → 정상 회복)을 한 번에 읽어 냈어.',
          glosses: [
            v03Gloss('軸心', 'ㄓㄡˊ ㄒㄧㄣ', '중심축', '수차 날개를 지탱하며 도는 중심 막대'),
            v03Gloss('阻力', 'ㄗㄨˇ ㄌㄧˋ', '저항력, 걸리는 힘', '회전을 방해하는 힘'),
            v03Gloss('調控', 'ㄊㄧㄠˊ ㄎㄨㄥˋ', '조절하고 제어하다', '수량을 알맞게 맞추는 작업')
          ]
        }
      ]
    },
    wordContext: {
      '反而': {
        ex: '水量增加以後，水車沒有轉得更快，反而停了下來。',
        rule: '竟然처럼 결과를 뜻밖이라고 평가하는 데서 멈추지 않아. 생기지 않은 예상과 그 대신 나타난 실제 결과를 연결해.'
      }
    }
  };

  const synthesisStage = {
    id: 'academic-tower-turn-05-synthesis',
    title: '接續詞',
    subtitle: '접속어 복원',
    kicker: '학술탑 · 1층 수로 기록대 1-5',
    grid: ['S'],
    goal: '讀完整句子，選回褪色的連接詞。',
    rule: '빈칸만 보지 말고 앞뒤 문장을 끝까지 읽어. 순서·결과·덧붙임과 예상·대조·대체 관계를 구별해.',
    words: ['卻', '然而', '果然', '竟然', '反而'],
    win: [],
    story: '기록의 관계를 복원하고, 적정 수량은 아직 확정할 수 없다는 주의사항을 전달용 사본에 남겼다.',
    completionTitle: '✓ 기록과 전달할 판단을 정리함',
    completionAction: '이야기 계속',
    academicTower: {
      schemaVersion: 2,
      kind: 'connector-cloze',
      connectorFeedback: {
        '卻': '한 문장 안의 예상과 다른 사실을 대조하는 말이야. 지금 빈칸이 요구하는 관계와 범위를 다시 봐.',
        '然而': '앞 기록을 인정하면서 뒤 기록으로 판단을 제한하는 말이야. 지금은 기록 사이의 전환이 필요한지 확인해.',
        '果然': '실제 결과가 앞선 예상과 맞았다는 표지야. 예상과 실제가 같은지 먼저 비교해.',
        '竟然': '실제 결과가 예상 밖이라는 평가를 붙이는 말이야. 예상에서 벗어났는지 먼저 비교해.',
        '反而': '예상한 결과 대신 다른 결과가 생겼음을 잇는 말이야. 사라진 예상과 대체 결과가 모두 있는지 살펴봐.',
        '然後': '앞뒤를 시간 순서로 잇는 말이야. 시간 순서만으로 이 문장의 관계가 남는지 다시 봐.',
        '所以': '뒤 내용을 앞 내용의 결과로 잇는 말이야. 단순한 원인과 결과를 말하는 자리인지 다시 봐.',
        '而且': '같은 방향의 정보를 하나 더 보태는 말이야. 앞뒤가 같은 방향으로 쌓이는지 다시 봐.'
      },
      blanks: [
        {
          id: 'r1', sectionKo: '기록 1', sign: 'guoran',
          questionKo: '앞뒤 문맥에 맞는 표현을 골라 복원해 보자.',
          contextZh: '研究員在初次測試前先記下預計：「只要適度增加進水量，水車轉速應會明顯提升。」',
          beforeZh: '第一次調高進水閘門後，水車', afterZh: '如先前預計般轉得更快，蓄水槽也很快注滿。',
          correctConnectorId: '果然', options: ['果然', '竟然', '然後', '所以'],
          successFeedbackKo: '더 빨라질 것이라는 사전 예상과 실제 결과가 그대로 맞아떨어져 果然이야.'
        },
        {
          id: 'r2-a', sectionKo: '기록 2 · 첫 문장', sign: 'que',
          questionKo: '앞뒤 문맥에 맞는 표현을 골라 복원해 보자.',
          contextZh: '第二次測試前，研究員仍依照上次經驗，預計水勢加大後轉速會再提高。',
          beforeZh: '第二次再度增加水量後，進水口的水勢明顯比上回更強，水車', afterZh: '始終沒有轉得更快。',
          correctConnectorId: '卻', options: ['卻', '所以', '而且', '然後'],
          successFeedbackKo: '물살이 세졌다는 앞 사실과 빨라지지 않은 뒤 사실을 한 문장 안에서 卻로 대조했어.'
        },
        {
          id: 'r2-b', sectionKo: '기록 2 · 둘째 문장', sign: 'jingran',
          questionKo: '앞뒤 문맥에 맞는 표현을 골라 복원해 보자.',
          contextZh: '記錄旁另有一行小字註明：「眾人原以為最多只是轉速停滯，誰也沒想到會徹底停擺。」',
          beforeZh: '開閘不到半刻鐘，水車', afterZh: '發出悶響並完全停了下來。',
          correctConnectorId: '竟然', options: ['竟然', '果然', '然後', '所以'],
          successFeedbackKo: '완전히 멈춰 선 실제 결과가 모두의 예상에서 크게 벗어나 竟然이야.'
        },
        {
          id: 'r3-a', sectionKo: '기록 3 · 첫 문장', sign: 'raner',
          questionKo: '앞뒤 문맥에 맞는 표현을 골라 복원해 보자.',
          contextZh: '',
          beforeZh: '依過往經驗，適度增加水量通常能讓這類舊水車轉得更順暢。', afterZh: '，第三回測試的現場紀錄顯示，這次加大水量並沒有帶來任何幫助。',
          correctConnectorId: '然而', options: ['然而', '果然', '所以', '而且'],
          successFeedbackKo: '앞의 일반 경험을 인정하면서 이번 현장 기록으로 판단을 제한해 然而가 맞아.'
        },
        {
          id: 'r3-b', sectionKo: '기록 3 · 둘째 문장', sign: 'faner',
          questionKo: '앞뒤 문맥에 맞는 표현을 골라 복원해 보자.',
          contextZh: '工匠原本希望藉由再次加壓，把先前卡住的輪軸重新帶動起來。',
          beforeZh: '這次加大水量不僅沒有帶動輪軸，', afterZh: '讓另一側原本完好的齒輪承受過度衝擊而受損。',
          correctConnectorId: '反而', options: ['反而', '果然', '所以', '而且'],
          optionFeedback: {
            '而且': '앞의 不僅沒有와 짝을 이뤄 기대한 효과와 반대되는 결과를 강조하는 자리야. 단순 추가보다 역전 흐름을 봐.'
          },
          successFeedbackKo: '도움이 되지 않았을 뿐 아니라 정반대로 톱니 손상까지 이어져 反而가 맞아.'
        },
        {
          id: 's-a', sectionKo: '안전 기록 · 첫 빈칸', sign: 'raner',
          questionKo: '앞뒤 문맥에 맞는 표현을 골라 복원해 보자.',
          contextZh: '舊圖邊角另有小字警語：「水量一旦超過安全範圍，裝置便有損壞之虞。」但圖紙受潮，水量刻度早已模糊不清。',
          beforeZh: '適度增加水量固然能加快水流、提升轉速。', afterZh: '，若水量超過裝置所能負荷的安全範圍，',
          tailZh: '剛修復好的齒輪便可能再次受損。',
          correctConnectorId: '然而', options: ['然而', '果然', '所以', '而且'],
          successFeedbackKo: '앞의 효과를 인정한 뒤 안전 범위 조건으로 판단을 전환해 然而가 맞아.'
        },
        {
          id: 's-b', sectionKo: '안전 기록 · 둘째 빈칸', sign: 'faner',
          questionKo: '앞뒤 문맥에 맞는 표현을 골라 복원해 보자.',
          contextZh: '適度增加水量固然能加快水流、提升轉速。然而，若水量超過裝置所能負荷的安全範圍，',
          beforeZh: '急著加大水量不但無法維持效率，剛修復好的裝置', afterZh: '可能因負荷過重而損壞。',
          correctConnectorId: '反而', options: ['反而', '果然', '然後', '所以'],
          successFeedbackKo: '효율을 유지하려던 조작이 정반대로 손상을 부를 수 있어 反而가 맞아.'
        },
        {
          id: 'dispatch', kind: 'decision', sectionKo: '전달할 판단',
          contextZh: '同一座水車在不同日期的測試裡出現了截然不同的結果。舊圖雖提醒不可超過安全範圍，但標示刻度早已受潮模糊。',
          promptZh: '現在應該把哪一項判斷附在副本裡送往工坊？',
          questionKo: '관찰된 사실에 맞고, 아직 모르는 범위는 단정하지 않는 판단은?',
          correctConnectorId: '不能只憑這幾份舊紀錄決定水量，須先確認裝置現況與安全範圍。',
          options: [
            '不能只憑這幾份舊紀錄決定水量，須先確認裝置現況與安全範圍。',
            '第一次增加水量確實有效，往後運作一律繼續加大水量即可。',
            '增加水量曾造成齒輪受損，今後只要全面減少水量就絕對安全。',
            '舊圖已經記下確切的安全水量刻度，工坊可直接照圖操作不必再測。'
          ],
          optionFeedback: {
            '第一次增加水量確實有效，往後運作一律繼續加大水量即可。': '첫 기록의 효과를 다른 시기와 장치 상태까지 넓힌 판단이야. 뒤 기록도 함께 봐.',
            '增加水量曾造成齒輪受損，今後只要全面減少水量就絕對安全。': '증가가 위험했던 사례만으로 항상 감소가 안전하다고 단정할 수는 없어.',
            '舊圖已經記下確切的安全水量刻度，工坊可直接照圖操作不必再測。': '주의사항은 남았지만 눈금은 습기에 흐려졌어. 정확한 적정량은 아직 확인하지 못했어.'
          },
          successFeedbackKo: '무조건 늘리거나 줄이지 않고 장치 상태와 안전 범위를 먼저 확인해야 한다는 주의사항을 남겼어.'
        }
      ]
    }
  };

  STAGES.push(replacementStage);
  STAGES.push(synthesisStage);

  Object.assign(WORDS, {
    '既然': { p: 'ㄐㄧˋ ㄖㄢˊ', k: '이미 그러한 이상; 확인된 상황을 뒤 판단의 전제로 삼다', ex: '既然已經確認齒輪損壞，就先修復它。', rule: '아직 모르는 조건이 아니라 이미 성립한 사실에서 다음 판단을 시작해.' },
    '不然': { p: 'ㄅㄨˋ ㄖㄢˊ', k: '그렇지 않으면; 앞 행동을 하지 않을 경우의 귀결을 잇다', ex: '先把記錄綁好，不然紙張會散開。', rule: '앞 행동 다음에 일어난다는 순서가 아니라, 그렇게 하지 않을 경우를 읽어.' }
  });
  bundle.rooms.push({ id: 'academic-tower-turn-03a-ran-family', number: '2-2', floor: 2, floorCode: '2-2', roomKind: 'story', titleKo: '색인 옆의 메모', titleZh: '索引旁的筆記', expressions: ['既然', '不然'], implemented: true, optional: true, sideGroup: 'branch', requires: ['academic-tower-turn-02-raner', 'academic-tower-turn-03-expectation'] });
  STAGES.push({
    id: 'academic-tower-turn-03a-ran-family', title: '색인 옆의 메모', subtitle: '색인 옆의 메모', kicker: '학술탑 · 2층 옛 지도·연혁실 2-2',
    grid: ['S'], goal: '比較字形和句子的關係。', rule: '같은 글자가 보여도 문장 속 역할은 따로 읽어.', words: ['既然', '不然'], win: [],
    story: '일곱 표현의 문장 관계를 비교하고, 확인된 손상과 흩어질 기록에 맞는 두 문장을 완성했다.', completionTitle: '✓ 같은 흔적, 다른 쓰임', completionAction: '관찰 메모 남기기',
    academicTower: {
      kind: 'ran-observation', schemaVersion: 1, noticeWords: ['然而', '果然', '竟然'],
      cards: [
        { word: '然而', sentence: '水量增加了。然而，裝置還沒有恢復正常。', position: 'first', relation: '앞 성과와 뒤 상태의 대조', options: ['앞 성과와 뒤 상태의 대조', '두 행동의 순서', '확인된 사실을 전제로 판단'], sense: '然의 그러함 + 而의 이어 전환하는 감각', explanation: '수량 증가를 취소하지 않고 장치 상태를 함께 읽는다.', compareWord: '卻', compareKo: '둘 다 앞뒤를 대조하지만, 卻는 한 문장 안에서 예상과 다른 사실을 밀어 넣고, 然而는 앞 기록을 인정한 채 뒤 기록으로 판단을 제한한다.' },
        { word: '果然', sentence: '原先預計水車會停。水車果然停了。', position: 'last', relation: '예상과 실제의 일치', options: ['예상과 실제의 일치', '예상과 실제의 불일치', '하지 않았을 경우의 귀결'], sense: '果의 과연·실제로라는 감각 + 然의 그러함', explanation: '멈춘 것이 좋은지 나쁜지가 아니라 예상과 맞는지를 본다.', compareWord: '竟然', compareKo: '둘 다 예상과 실제를 비교한다. 果然은 둘이 맞을 때, 竟然은 어긋날 때 쓴다.' },
        { word: '竟然', sentence: '原先預計水車會停。水車竟然恢復正常了。', position: 'last', relation: '예상과 실제의 불일치', options: ['예상과 실제의 일치', '예상과 실제의 불일치', '두 행동의 순서'], sense: '竟의 뜻밖의 귀결 감각 + 然의 그러함', explanation: '회복은 좋은 결과지만 멈추리라는 예상과는 다르다.', compareWord: '果然', compareKo: '둘 다 예상과 실제를 비교한다. 竟然은 둘이 어긋날 때, 果然은 맞을 때 쓴다.' },
        { word: '然後', sentence: '先檢查裝置，然後調整水量。', position: 'first', relation: '두 행동의 순서', options: ['두 행동의 순서', '하지 않았을 경우의 귀결', '앞 사실을 인정하는 양보'], sense: '然의 그렇게 + 後의 뒤라는 감각', explanation: '점검한 다음 수량을 조절한다.', compareWord: '果然／竟然', compareKo: '果然·竟然은 예상과 실제의 관계를 표시하지만, 然後는 두 사건의 순서만 잇는다.' },
        { word: '雖然', sentence: '雖然水道比較短，雨天卻更危險。', position: 'last', relation: '앞 사실을 인정하는 양보', options: ['앞 사실을 인정하는 양보', '두 행동의 순서', '예상과 실제의 일치'], sense: '雖의 비록 + 然의 그러함', explanation: '짧다는 사실을 인정하면서 비 오는 날의 위험을 남긴다.', compareWord: '卻', compareKo: '雖然은 앞 사실을 먼저 인정해 양보를 열고, 卻는 뒤에서 그와 어긋나는 사실을 제시한다. 둘은 한 문장에서 함께 쓰이기도 한다.' },
        { word: '既然', sentence: '既然已經確認齒輪損壞，就先修復它。', position: 'last', relation: '확인된 사실을 전제로 판단', options: ['확인된 사실을 전제로 판단', '아직 모르는 조건의 가정', '두 행동의 순서'], sense: '既의 이미 + 然의 그러함', explanation: '손상이 확인되었으므로 수리를 먼저 한다.', compareWord: '果然', compareKo: '둘 다 이미 드러난 사실과 닿아 있지만, 果然은 예상이 실제로 맞았음을 확인하고, 既然은 확인된 사실을 다음 판단의 전제로 삼는다.' },
        { word: '不然', sentence: '先把鬆開的記錄綁好，不然紙張會散開。', position: 'last', relation: '하지 않았을 경우의 귀결', options: ['하지 않았을 경우의 귀결', '두 행동의 순서', '예상과 실제의 일치'], sense: '不의 아니다 + 然의 그러함', explanation: '묶은 뒤 흩어진다는 말이 아니라, 묶지 않으면 흩어진다는 경고다.', compareWord: '然而', compareKo: '然而는 이미 있는 앞뒤 사실을 대조하지만, 不然은 앞 행동을 하지 않았을 경우의 결과를 이어 준다.' }
      ],
      applications: [
        { id: 'premise', context: '損壞已經確認，不是假設。', before: '', after: '齒輪損壞，就先修復。', options: ['既然', '如果'], correct: '既然', feedback: '如果도 문법적으로 가능하지만, 이미 확인한 사실을 아직 모르는 조건으로 바꾸게 돼.' },
        { id: 'alternative', context: '沒有綁好的紙張可能散開。', before: '先綁好，', after: '紙張會散開。', options: ['不然', '然後'], correct: '不然', feedback: '然後를 넣으면 묶은 다음 종이가 흩어진다는 순서가 돼. 원문은 묶지 않을 경우를 경고해.' }
      ]
    }
  });

  // 03A meaning-links observation tasks (Floor 1 rooms 01-04 now use reading-v03 and 05 uses connector-cloze).
  const room = suffix => STAGES.find(stage => stage.id === `academic-tower-turn-${suffix}`).academicTower;
  const ran=room('03a-ran-family');
  const observed = (id,word,left,right,leftLabel,rightLabel,extra={}) => ({
    id,word,title:'표현을 읽고, 앞뒤 구절을 이어 보자.',
    sources:[{id:'before',text:left},{id:'after',text:right}],
    slots:[{id:'from',label:leftLabel},{id:'to',label:rightLabel}],
    answer:{from:'before',to:'after'}, ...extra
  });
  ran.tasks=[
    observed('observe-raner','然而','水量增加了。','然而，裝置還沒有恢復正常。','앞에서 확인한 사실','함께 남길 뒤 사실'),
    observed('observe-guoran','果然','原先預計水車會停。','水車果然停了。','어떻게 될 거라고 봤어?','실제로는 어떻게 됐어?',{slots:[{id:'from',label:'어떻게 될 거라고 봤어?',style:'expected'},{id:'to',label:'실제로는 어떻게 됐어?',style:'actual'}],linkText:'果然 · 예상과 실제를 함께 읽어 봐.'}),
    observed('observe-jingran','竟然','原先預計水車會停。','水車竟然恢復正常了。','어떻게 될 거라고 봤어?','실제로는 어떻게 됐어?',{slots:[{id:'from',label:'어떻게 될 거라고 봤어?',style:'expected'},{id:'to',label:'실제로는 어떻게 됐어?',style:'actual'}],linkText:'竟然 · 예상과 실제를 함께 읽어 봐.'}),
    observed('observe-ranhou','然後','先檢查裝置，','然後調整水量。','먼저 할 일','그다음에 할 일',{linkText:'然後 →'}),
    observed('observe-suiran','雖然','雖然水道比較短，','雨天卻更危險。','그대로 인정할 앞 사실','함께 읽어야 할 뒤 사실',{linkText:'雖然 … 卻 …'}),
    observed('observe-jiran','既然','既然已經確認齒輪損壞，','就先修復它。','받아들이고 출발할 사실','그 사실에서 이어지는 판단',{linkText:'既然 … 就 …'}),
    observed('observe-buran','不然','先把鬆開的記錄綁好，','不然紙張會散開。','앞에서 권한 행동','이 결과는 언제 생길까?',{
      relations:[{id:'not-done',text:'앞 행동을 하지 않으면'}, {id:'after-done',text:'앞 행동을 하고 나면'}],relation:'not-done',
      slots:[{id:'from',label:'앞에서 권한 행동'},{id:'to',label:'이 결과는 언제 생길까?',style:'possible'}],
      wrong:{'after-done':'묶은 다음 종이가 흩어진다는 순서가 아니야. 不然은 묶지 않았을 경우를 이어 줘.'}})
  ];
  ran.tasks.forEach((task,i)=>{const card=ran.cards[i]; task.success=card.explanation;task.memo=card.compareKo;task.translation=card.explanation;});
  ran.tasks.push(
    observed('apply-premise','既然','既然齒輪損壞，','就先修復。','판단의 출발점으로 삼은 사실','이어서 할 일',{
      context:'損壞已經確認，不是假設。',success:'손상을 받아들이고 수리 판단을 이었어.',
      memo:'既然은 받아들인 사실에서 판단을 시작해. 如果는 조건으로 제시하는 표현이야. 같은 사실도 조건으로 말할 수 있어.'}),
    observed('apply-alternative','不然','先綁好，','不然紙張會散開。','앞에서 권한 행동','이어지는 결과',{
      relations:[{id:'not-done',text:'묶지 않으면'}, {id:'after-done',text:'묶고 나면'}],relation:'not-done',
      slots:[{id:'from',label:'앞에서 권한 행동'},{id:'to',label:'이어지는 결과',style:'possible'}],
      success:'묶지 않았을 경우에 종이가 흩어진다는 경고를 붙였어.',wrong:{'after-done':'然後처럼 묶은 뒤의 일을 말하는 게 아니야. 묶지 않을 경우를 다시 읽어 봐.'}})
  );
  WORDS['既然'].rule='이미 받아들인 사실을 전제로 삼아 다음 판단을 시작해. 如果는 조건으로 제시하는 말이며, 반드시 모르는 사실만 가리키는 것은 아니야.';
  ran.applications[0].feedback='如果도 문법적으로 가능해. 여기서는 이미 확인한 손상을 전제로 삼아 다음 판단을 잇는 既然을 골라 봐.';

  const showPair = task => {
    task.displayPaths = task.slots.map(slot => ({...slot, sourceId:task.answer[slot.id]}));
    task.slots=[]; task.answer={};
  };
  for (const task of ran.tasks) {
    showPair(task);
    if (!task.relations) {task.type='read';task.title=task.word;task.confirmLabel='다음 기록';}
    else task.title='종이가 흩어지는 건 어느 경우일까?';
  }
  const premise=ran.tasks.find(task=>task.id==='apply-premise');
  premise.type='judgment';premise.title='확인한 손상을 어떤 출발점으로 삼았을까?';
  premise.relations=[{id:'accepted',text:'손상을 받아들이고 수리를 결정한다'},{id:'conditional',text:'손상됐을 경우에만 수리하기로 한다'}];
  premise.relation='accepted';premise.confirmLabel='판단 확인';
  premise.wrong={conditional:'여기서는 손상을 이미 확인했어. 既然은 그 사실을 받아들이고 다음 판단을 이어 줘.'};

  ran.introStory = 'academic-tower-ran-intro';
  ran.introduction = [
    {speaker:'소년',zh:'這幾個詞裡都有「然」。它是什麼意思？',ko:'이 표현들에는 모두 ‘然’이 들어가네요. 무슨 뜻이에요?'},
    {speaker:'연구원',zh:'「然」有「如此、這樣」的意思。我們先從這裡看起。',ko:'‘然’에는 “그러하다·그렇게”라는 뜻이 있어. 여기서부터 살펴보자.'},
    {speaker:'연구원',zh:'它和不同的字組成詞，用法也會不同。字義是線索，還要看整個詞和句子。',ko:'다른 글자와 만나면 쓰임도 달라져. 글자 뜻을 단서로 삼되, 단어와 문장 전체에서 확인해 보자.'}
  ];
  ran.characterGuides = {
    '然而':{character:'而',clue:'而는 앞뒤를 이어 줘. 여기서는 대조하는 방향으로 이어져.',meaning:'然而는 앞말을 받아들이면서도 다른 사실을 덧붙이는 “그러나”라는 뜻이야.'},
    '果然':{character:'果',clue:'果에는 “정말·실제로”라는 뜻이 있어.',meaning:'果然은 예상했던 일이 실제로 이루어졌다는 “과연·예상대로”라는 뜻이야.'},
    '竟然':{character:'竟',clue:'竟에는 “뜻밖에도”라는 뜻이 있어.',meaning:'竟然은 예상이나 상식을 벗어난 일에 대한 놀라움을 나타내.'},
    '然後':{character:'後',clue:'後는 “뒤”를 뜻해.',meaning:'然後는 그렇게 한 뒤에 다음 일이 이어진다는 “그다음에”라는 뜻이야.'},
    '雖然':{character:'雖',clue:'雖는 “비록 ~이지만”이라는 양보를 나타내.',meaning:'雖然은 앞의 사실을 인정하면서 뒤에 다른 내용을 이어 갈 준비를 해.'},
    '既然':{character:'既',clue:'既의 “이미”라는 뜻을 단서로 삼아 봐.',meaning:'既然은 어떤 상황을 받아들인 전제로 삼아, “그러한 이상” 다음 판단을 이어 가.'},
    '不然':{character:'不',clue:'不는 “아니다”라는 부정이야.',meaning:'不然은 “그렇지 않다”, 연결 표현으로는 “그렇지 않으면”이라는 뜻이야.'}
  };
  for (const task of ran.tasks) {
    if (task.id.startsWith('observe-')) task.characterGuide=ran.characterGuides[task.word];
  }


  // Optional 03B: a thank-you visit becomes a small joint study of the village.
  // Append only: legacy tactical saves persist STAGES indexes.
  Object.assign(WORDS, {
    '仍然': { p:'ㄖㄥˊ ㄖㄢˊ', k:'여전히, 아직도; 어떤 상태나 행동이 계속됨',
      ex:'通往市集的那條路現在仍然有人走。',
      rule:'남아 있는 대상과 기간을 살펴봐. 한 부분이 이어진다고 마을 전체가 똑같은 것은 아니야.' },
    '突然': { p:'ㄊㄨˊ ㄖㄢˊ', k:'갑자기; 예고 없이 일이 일어남',
      ex:'一張摺好的紙突然滑了出來。',
      rule:'사건이 갑작스럽게 일어나는 시점이 중심이야. 놀라움의 평가와는 구별해.' },
    '當然': { p:'ㄉㄤ ㄖㄢˊ', k:'당연히, 물론; 말하는 이가 자연스럽게 옳다고 여김',
      ex:'當然認得！我走過那條路。',
      rule:'말하는 사람의 확신을 표현해. 확신 자체가 근거의 증명이나 오류는 아니야.' },
    '固然': { p:'ㄍㄨˋ ㄖㄢˊ', k:'물론, ~인 것은 사실이지만; 먼저 인정하면서 다른 면을 함께 말함',
      ex:'舊圖上固然畫著幾間工坊，但現在的市集也有各種買賣。',
      rule:'앞 내용을 먼저 인정한 뒤 다른 면을 덧붙여. 흔히 양보 흐름에 쓰이지만, 반드시 대조만 잇는 것은 아니야.' },
    '不盡然': { p:'ㄅㄨˋ ㄐㄧㄣˋ ㄖㄢˊ', k:'꼭 그렇지만은 않다; 전부가 맞는 것은 아님',
      ex:'說舊圖完全沒有參考價值，也不盡然。',
      rule:'전부를 부정하는 말이 아니야. 맞는 일부와 지나친 부분을 나눠 봐.' }
  });

  bundle.rooms.push({
    id:'academic-tower-turn-03b-ran-village', number:'2-3', floor:2, floorCode:'2-3', roomKind:'story',
    titleKo:'옛 지도, 지금의 마을', titleZh:'舊地圖上的三溪鎮',
    expressions:[], implemented:true, optional:true, sideGroup:'branch',
    introStoryId:'academic-tower-ran-village-intro',
    requires:['academic-tower-turn-03a-ran-family'],
    requiresStories:['academic-tower-ran-result','market-after-m4']
  });

  const villageTask = (id, word, title, sources, extra={}) => ({
    id,word,title,sources,slots:[],answer:{},...extra
  });
  const villageStudy = {
    kind:'meaning-links', schemaVersion:1, introStory:'academic-tower-ran-village-intro',
    villageResearch:true, tasks:[
      villageTask('village-path','仍然','옛 기록과 지금의 모습을 비교해 볼까?',[
        {id:'old-map',label:'옛 지도와 옆 메모',text:'舊圖上標著一條通往市集的路，路旁畫著兩處歇腳的地方。圖邊寫著：「這條路常有人走。」'},
        {id:'boy-now',label:'소년이 지금 본 것',text:'我走過那條路，路上還有人來往。不過，我只看見一處歇腳的地方。'}
      ],{
        sourceLabel:'대조할 자료',workLabel:'소년의 비교 메모',workKind:'observe',
        question:'소년이 仍然을 써서 남길 수 있는 관찰은?',confirmLabel:'소년의 메모 남기기',
        relations:[
          {id:'road-used',text:'通往市集的那條路現在仍然有人走。'},
          {id:'two-rests',text:'路旁兩處歇腳的地方現在仍然都在。'},
          {id:'same-crowd',text:'那條路現在仍然每天都跟以前一樣熱鬧。'}
        ], relation:'road-used',
        wrong:{
          'two-rests':'소년은 쉼터 하나만 봤어. 나머지 한 곳이 지금도 있는지는 아직 몰라.',
          'same-crowd':'그 길을 다니는 사람은 있지만, 옛날과 지금이 매일 똑같이 붐빈다는 근거는 없어.'
        },
        success:'그 길을 다니는 사람이 지금도 있다는 것만 남겼어. 다른 쉼터와 길의 혼잡도는 아직 확인하지 않았어.',
        translation:'옛 지도에는 장터로 향하는 길과 쉼터 두 곳이 그려져 있어. 옆 메모에는 사람들이 그 길을 자주 다닌다고 적혀 있지. 소년은 지금도 사람이 다니는 걸 봤지만, 쉼터는 한 곳만 봤대.'
      }),
      villageTask('village-paper','突然','지도 사이에서 나온 쪽지',[
        {id:'paper',label:'연구실에서 생긴 일',text:'研究員剛翻開地圖的一角，一張摺好的紙突然滑了出來。'}
      ],{
        type:'read', readOnly:true, confirmLabel:'쪽지 펼치기',
        success:'종이가 갑자기 미끄러져 나온 짧은 순간이었어.'
      }),
      villageTask('village-assumption','當然','지도에서 확인한 정보와 쪽지의 생각은?',[
        {id:'map-workshops',label:'옛 지도',text:'水道旁畫著幾間工坊。舊圖標著通往市集的路。'},
        {id:'loose-margin',label:'작성자 미상의 쪽지',text:'水道旁有幾間工坊，鎮上的買賣當然都離不開水道。'}
      ],{
        question:'소년은 쪽지의 어디를 작성자의 당연한 단정으로 표시할까?',
        targets:[
          {id:'map-fact',text:'水道旁畫著幾間工坊。'},
          {id:'author-claim',text:'鎮上的買賣當然都離不開水道。'},
          {id:'map-path',text:'舊圖標著通往市集的路。'}
        ],
        slots:[{id:'to',label:'작성자의 판단'}],answer:{to:'author-claim'},directSlot:'to',
        workLabel:'소년의 검토 표시',workKind:'decision',confirmLabel:'작성자의 주장 표시',
        slotFeedback:{to:'그건 지도에서 직접 볼 수 있는 정보야. 쪽지에서 마을 전체까지 넓힌 판단을 찾아봐.'},
        success:'당연하다고 쓴 것은 작성자의 확신이야. 지도가 마을의 모든 거래를 증명한 건 아니지.',
        translation:'옛 지도에는 수로 옆 공방과 장터 방향 길이 그려져 있어. 하지만 쪽지는 마을의 모든 거래가 수로에서 벗어날 수 없다고 단정했어.'
      }),
      villageTask('village-concession','固然','지도의 사실을 남기고 다른 모습도 덧붙이자',[
        {id:'old-fact',label:'옛 지도의 기록',text:'水道旁畫著幾間工坊。'},
        {id:'boy-market',label:'소년이 본 지금 장터',text:'我在市集也看過各種買賣。光看舊圖上的工坊，還不知道現在全鎮的樣子。'}
      ],{
        sourceLabel:'대조할 자료',workLabel:'연구원의 해설 초안',workKind:'interpretation',
        workContext:'연구원이 옛 지도에 그려진 공방을 먼저 적었어. 소년이 본 지금 장터의 이야기를 이어 보자.',
        question:'연구원이 적은 문장에 소년의 장터 경험을 어떻게 덧붙일까?',
        choicePrefix:'舊圖上固然畫著水道旁的幾間工坊，但',prefixLabel:'연구원이 적기 시작한 문장',
        relations:[
          {id:'present-market',text:'現在的市集也有各種買賣，不能只憑舊圖推斷今天全鎮的生活。'},
          {id:'old-only-workshops',text:'這表示舊時全鎮的人一定都住在工坊附近。'},
          {id:'all-gone',text:'圖上的那幾間工坊現在一定全都消失了。'}
        ],relation:'present-market',confirmLabel:'연구원의 문장 이어 쓰기',
        wrong:{
          'old-only-workshops':'옛 지도에 공방이 그려져 있다고 모든 사람이 그 근처에 살았던 것은 아니야.',
          'all-gone':'소년은 지금 공방이 모두 사라졌다고 말하지 않았어. 알고 있는 사실만 더하자.'
        },
        success:'옛 지도에 공방이 표시된 건 그대로 인정하고, 소년이 오늘날 장터에서 본 여러 거래를 덧붙였어.',
        translation:'옛 지도에 수로 주변 공방이 그려진 것은 사실이야. 소년은 지금 장터에서 여러 거래를 봤고, 옛 지도만으로 현재 마을 전체를 판단할 수 없다고 말했어.'
      }),
      villageTask('village-scope','不盡然','옛 지도는 지금도 쓸모가 있을까?',[
        {id:'folder-opinion',label:'자료 봉투에 적힌 평가 · 작성자 미상',text:'這張舊圖太舊了，對現在的三溪鎮已經完全沒有參考價值。'}
      ],{
        draft:'這張舊圖很舊，所以對現在的三溪鎮已經完全沒有參考價值。',
        sourceLabel:'봉투 원문',workLabel:'봉투 평가의 검토문',workKind:'decision',
        workContext:'연구원이 봉투의 주장을 검토하려고 옮겨 적었어. 소년과 연구원이 내린 결론은 아니야.',
        draftLabel:'봉투 평가를 요약한 검토용 문장',
        question:'함께 쓸 해설에 넣기 전에, 어디를 지나치게 단정했는지 골라.',
        targets:[
          {id:'old-fact',text:'這張舊圖很舊'},
          {id:'present-target',text:'對現在的三溪鎮'},
          {id:'no-value',text:'完全沒有參考價值'}
        ],
        slots:[{id:'to',label:'고칠 판단'}],answer:{to:'no-value'},directSlot:'to',
        confirmLabel:'과장된 평가 고치기',
        correction:'舊圖雖然不能告訴我們現在每個地方的樣子，但至少能用來對照那條通往市集的路。',
        wrong:{},
        slotFeedback:{to:'옛 지도가 오래됐고, 지금의 마을을 비교하려는 건 맞아. 완전히 쓸모없다는 판단만 다시 봐.'},
        success:'지금 마을의 모든 것을 설명할 수는 없지만, 옛날과 지금의 길을 비교할 자료는 남아 있지.',
        translation:'자료 봉투에는 옛 지도가 너무 오래돼 지금 마을에는 전혀 참고할 가치가 없다고 쓰여 있어. 하지만 적어도 길을 비교할 단서는 남아 있어.'
      }),
      villageTask('village-reread','仍然','오늘의 연구 기록을 완성하자',[
        {id:'final-map',label:'옛 지도에 표시된 것',text:'舊圖標著通往市集的路，水道旁也畫著幾間工坊。'},
        {id:'final-boy',label:'소년이 현재 직접 본 것',text:'我走過那條路，現在還有人往來。我也看過市集裡的各種買賣。'},
        {id:'final-comments',label:'출처가 불분명한 기록',text:'地圖旁還夾著沒有署名的紙條和封套評語，這些說法都需要另外核對。'}
      ],{
        type:'cloze', workLabel:'두 사람의 공동 연구 기록',workKind:'restore',
        sourceLabel:'기록의 근거',confirmLabel:'기록 검토',
        workContext:'연구실에서 있었던 일, 쪽지의 주장, 두 사람이 함께 쓴 해설을 구분해 적자. 인용한 주장이 곧 두 사람의 결론은 아니야.',
        question:'다섯 표현을 알맞은 자리에 한 번씩 배치해 기록을 완성하자.',
        wordBank:['固然','突然','不盡然','當然','仍然'],
        blanks:[
          {id:'incident',section:'연구실에서 있었던 일',
           before:'整理舊地圖時，一張摺好的紙',after:'滑了出來。',
           meaningKo:'종이가 갑자기 빠져나온 순간'},
          {id:'claim',section:'옛 쪽지 · 작성자 미상의 주장',
           before:'「鎮上的買賣',after:'都離不開水道。」',
           meaningKo:'쪽지 작성자가 당연하다고 여긴 주장'},
          {id:'continuity',section:'소년과 연구원의 공동 해설',
           before:'通往市集的那條路，現在',after:'有人走。',
           meaningKo:'옛길을 이용하는 사람이 지금도 있음'},
          {id:'concession',section:'소년과 연구원의 공동 해설',
           before:'舊圖上',after:'畫著水道旁的幾間工坊，但不能只憑這張圖推斷今天全鎮的生活。',
           meaningKo:'옛 지도의 사실을 인정하면서 전체 판단은 제한함'},
          {id:'qualification',section:'소년과 연구원의 공동 해설',
           before:'有人認為舊圖已經毫無參考價值，但這樣說也',after:'。',
           meaningKo:'전혀 쓸모없다는 평가를 부분적으로 반박함'}
        ],
        slots:[
          {id:'incident',label:'연구실에서 있었던 일'},
          {id:'claim',label:'쪽지 작성자의 주장'},
          {id:'continuity',label:'현재도 이어지는 길'},
          {id:'concession',label:'인정하며 덧붙일 해설'},
          {id:'qualification',label:'평가의 범위'}
        ],
        answer:{
          incident:'突然',claim:'當然',continuity:'仍然',
          concession:'固然',qualification:'不盡然'
        },
        success:'다섯 표현을 각자의 자리에서 사용해 공동 연구 기록을 완성했어.',
        sourceNote:'원본에 적힌 표시와 작성자 미상의 의견, 소년이 실제로 본 것을 혼동하지 말자.'
      })
    ]
  };

  // Both intermediate scenes use the same shared StoryRuntime UI as the intro/outcome.
  // They are checkpoint scenes within one stable stage, not extra Journey nodes.
  villageStudy.scenes = {
    paper: {
      id:'academic-tower-03b-scene-paper', titleKo:'갑자기 나온 종이',
      background:'academic-tower', placeZh:'學術塔研究室', placeKo:'학술탑 연구실',
      beats:[
        {speaker:'towerResearcher',zh:'原來你真的走過。那我不能只看舊圖了。',ko:'정말 다녀왔구나. 그럼 옛 지도만 보고 있을 순 없겠네.'},
        {speaker:'narrator',zh:'研究員剛翻開地圖的一角，一張摺好的紙突然滑了出來。',ko:'연구원이 지도 한쪽을 펼치자 접힌 종이가 갑자기 미끄러져 나왔다.'},
        {speaker:'boy',zh:'這張紙怎麼突然跑出來了？',ko:'이 종이는 왜 갑자기 튀어나온 거예요?'},
        {speaker:'towerResearcher',zh:'咦？我明明記得已經整理好了……',ko:'어? 분명 다 정리해 뒀다고 생각했는데……'},
        {speaker:'narrator',zh:'少年忍不住笑了一下。研究員也笑了，把紙攤開。',ko:'소년이 웃음을 터뜨리자 연구원도 따라 웃으며 종이를 펼쳤다.'}
      ]
    },
    market: {
      id:'academic-tower-03b-scene-market', titleKo:'이번에는 내가 배울 차례',
      background:'academic-tower', placeZh:'學術塔研究室', placeKo:'학술탑 연구실',
      beats:[
        {speaker:'boy',zh:'剛才那張紙說得那麼肯定，怎麼會知道全鎮的事呢？',ko:'아까 그 쪽지는 그렇게 단정 지어 적었으면서, 마을 전체 사정을 어떻게 다 알았을까요?'},
        {speaker:'towerResearcher',zh:'你說得對。原來現在的市集還有那麼多買賣。',ko:'네 말이 맞아. 지금 장터에는 그렇게 다양한 거래가 이뤄지고 있구나.'},
        {speaker:'boy',zh:'你沒去看過嗎？',ko:'연구원님은 가 보신 적 없어요?'},
        {speaker:'towerResearcher',zh:'舊記錄我看得多，現在的市集倒是你比較熟。這一段就一起寫吧。',ko:'옛 기록은 내가 많이 봤지만 지금 장터는 네가 더 잘 알겠네. 이 부분은 함께 적자.'}
      ]
    }
  };

  STAGES.push({
    id:'academic-tower-turn-03b-ran-village', title:'옛 지도, 지금의 마을',
    subtitle:'옛 지도, 지금의 마을', kicker:'학술탑 · 2층 옛 지도·연혁실 2-3',
    grid:['S'], goal:'舊地圖與現在的三溪鎮。', rule:'옛 기록·소년의 경험·작성자 미상의 주장을 구별해 읽어.',
    words:['仍然','突然','當然','固然','不盡然'], win:[],
    story:'연구원과 옛 지도에 지금의 마을에 관한 해설을 덧붙이고 함께 도시락을 나눠 먹었다.',
    completionTitle:'✓ 옛 지도, 지금의 마을', completionAction:'함께 쓴 기록 보기',
    academicTower:villageStudy
  });


  // 04A is one optional study with five internal fieldwork tasks.
  // Append only: older tactical saves persist numeric STAGES indices.
  Object.assign(WORDS, {
    '而且': { p:'ㄦˊ ㄑㄧㄝˇ', k:'게다가, 또한; 다른 사실을 보태거나 더 강조함',
      ex:'石壁上有高水痕，而且石縫裡還卡著草葉。',
      rule:'서로 다른 관측 사실을 함께 남겨. 앞 근거를 다시 누르는 반복은 아니야.' },
    '而是': { p:'ㄦˊ ㄕˋ', k:'~이 아니라 ~이다; 不是 A，而是 B에서 잘못 짚은 대상을 바로잡음',
      ex:'這不是自然裂開的縫，而是有人鑿出的通道。',
      rule:'그냥 다른 이야기를 덧붙이는 게 아니라 잘못된 해석을 더 근거 있는 해석으로 고쳐.' },
    '而已': { p:'ㄦˊ ㄧˇ', k:'~일 뿐이다, 그뿐이다; 진술 범위를 한정함',
      ex:'這張原圖沒有標出通道而已。',
      rule:'확인한 범위가 어디까지인지 살펴봐. 다른 관측까지 없던 일로 만들지는 않아.' },
    '因而': { p:'ㄧㄣ ㄦˊ', k:'그래서, 그러므로; 앞 사정을 받아 뒤의 결과·판단으로 이음',
      ex:'發現了新的出水口，因而需要通知管理人員。',
      rule:'앞에서 확인한 일이 뒤의 판단이나 조치를 왜 필요하게 했는지 읽어.' },
    '從而': { p:'ㄘㄨㄥˊ ㄦˊ', k:'그리하여, 그 결과; 앞의 방법·사정을 받아 결과나 목적을 이음',
      ex:'我們對照現場和原圖，從而確認了不同之處。',
      rule:'앞에서 한 일과 그로써 확인한 결과를 연결해. 因而와 뜻이 겹치는 문맥도 있어.' },
    '進而': { p:'ㄐㄧㄣˋ ㄦˊ', k:'더 나아가; 먼저 한 일을 발판으로 다음 단계로 나아감',
      ex:'先記下水流方向，進而安排下一次調查。',
      rule:'단순한 시간 순서가 아니라 앞 단계의 확인에서 다음 조사로 나아가는 이유가 중요해.' }
  });
  bundle.rooms.push({
    id:'academic-tower-turn-04a-er-family', number:'3-2', floor:3, floorCode:'3-2', roomKind:'fieldwork',
    titleKo:'비가 그친 물길', titleZh:'雨後的水道',
    expressions:[], implemented:true, optional:true, sideGroup:'synthesis',
    sideParentId:'academic-tower-turn-04-faner',
    introStoryId:'academic-tower-er-intro',
    requires:['academic-tower-turn-04-faner'], requiresRainPassed:true
  });
  STAGES.push({
    id:'academic-tower-turn-04a-er-family', title:'비가 그친 물길',
    subtitle:'남은 흔적', kicker:'학술탑 · 3층 현장 답사·검증실 3-2',
    grid:['S'], goal:'現場的觀察和原圖上的記錄。', rule:'확인한 사실과 아직 모르는 것을 구별하며 조사해.',
    words:['而且','然而','反而','而是','而已','從而','因而','進而'], win:[],
    story:'설계도에 없던 물의 갈래를 발견하고, 직접 관찰한 사실과 다음 조사 질문을 나누어 남겼다.',
    completionTitle:'✓ 비가 그친 물길', completionAction:'현장 기록 마무리',
    academicTower:{
      kind:'er-fieldwork', schemaVersion:1, introStory:'academic-tower-er-intro',
      scenes:{
        retrace:{
          id:'academic-tower-er-scene-retrace',titleKo:'다른 쪽의 물소리',
          background:'academic-tower',placeZh:'工坊水道旁',placeKo:'공방 수로 점검길',
          beats:[
            {speaker:'towerResearcher',zh:'光看水門的紀錄，還不能知道中間每一段的情況。',ko:'수문 기록만으로는 중간 구간의 상황을 다 알 수 없어.'},
            {speaker:'towerResearcher',zh:'我們沿著安全的路，往回看一段吧。',ko:'안전한 길을 따라 조금 되짚어 보자.'},
            {speaker:'boy',zh:'等一下，那邊也有水聲！',ko:'잠깐만요. 저쪽에서도 물소리가 나요!'},
            {speaker:'boy',zh:'這條水道通往工坊，怎麼旁邊也有水聲？',ko:'이 수로는 공방으로 이어지는데, 왜 옆에서도 물소리가 날까요?'}
          ]
        },
        record:{
          id:'academic-tower-er-scene-record',titleKo:'원래 도면을 펼치다',
          background:'academic-tower',placeZh:'工坊水道旁',placeKo:'공방 수로 점검길',
          beats:[
            {speaker:'boy',zh:'原來有一部分水從旁邊流走了！那個小孔是怎麼來的？',ko:'물 일부가 옆으로 빠져나가고 있었네요! 저 구멍은 어떻게 생긴 거죠?'},
            {speaker:'towerResearcher',zh:'我帶了原來的圖，先和現場對照看看。',ko:'원래 도면을 가져왔어. 먼저 현장과 비교해 보자.'},
            {speaker:'narrator',zh:'研究員把圖攤開，少年又看了一眼石壁上的孔口。',ko:'연구원이 도면을 펼쳤다. 소년은 돌벽의 구멍을 다시 살펴봤다.'}
          ]
        }
      }
    }
  });

  // v0.3 Reading studies (Floor 2 concession & Floor 4 epistemic).
  // Append only: legacy tactical saves persist numeric STAGES indices.
  Object.assign(WORDS, {
    '雖然': {
      p: 'ㄙㄨㄟ ㄖㄢˊ',
      k: '비록 ~이지만; 이미 있는 사실을 인정하고 뒤의 다른 내용으로 이어 가다',
      ex: '這台二手相機雖然外殼有些刮痕，但鏡頭保養得相當仔細。',
      rule: '앞의 사실을 지우지 않고 인정한 채, 但·卻·可是 뒤의 핵심 내용으로 이어 가.'
    },
    '縱然': {
      p: 'ㄗㄨㄥˋ ㄖㄢˊ',
      k: '설령 ~하더라도; 극단적이거나 가상인 조건을 양보해도 뒤 결론은 바뀌지 않음을 나타내다',
      ex: '縱然舊道彎路較多、坡度也陡，依然是雨季裡最可靠的選擇。',
      rule: '이미 일어난 사실이 아니라 거센 가정을 최대로 밀어 놓고도 유지되는 뒤 결론을 끝까지 잡아.'
    },
    '依然': {
      p: 'ㄧ ㄖㄢˊ',
      k: '여전히, 예전 그대로; 주변 상황이나 시간이 바뀌어도 기존 상태가 이어지다',
      ex: '老一輩的車夫依然偏愛河邊那條舊道。',
      rule: '仍然과 뜻은 같고 서사·문어 결이 조금 더 부드러워. 바뀐 배경 속에서 그대로 이어지는 대상을 짚어.'
    },
    '顯然': {
      p: 'ㄒㄧㄢˇ ㄖㄢˊ',
      k: '분명히, 명백히; 눈앞의 단서나 근거에서 뚜렷하게 드러나는 추론을 표시하다',
      ex: '二十年前繪製的河岸舊圖裡已經標出這座石橋。顯然，這座橋並不是這幾年才新蓋起來的。',
      rule: '직접 본 관찰에서 근거를 딛고 끌어낸 추론이야. 근거 없는 비약이나 미래 조건 예측과 구별해.'
    },
    '必然': {
      p: 'ㄅㄧˋ ㄖㄢˊ',
      k: '필연적으로, 반드시; 조건이나 구조상 피할 수 없이 따르는 인과 귀결을 표시하다',
      ex: '若不趁旱季修繕，汛期一到必然會釀成災情。',
      rule: '화자의 개인적 확신(當然)이나 관찰 추론(顯然)과 달리, 조건이 맞물리면 피할 수 없는 인과 궤도를 말해.'
    }
  });

  bundle.rooms.push({
    id: 'academic-tower-turn-03d-concession',
    number: '2-1',
    floor: 2,
    floorCode: '2-1',
    roomKind: 'reading-v03',
    titleKo: '옛길과 새길의 기록',
    titleZh: '舊道與新路',
    expressions: ['固然', '雖然', '縱然', '依然'],
    implemented: true,
    optional: true,
    freeEntry: true,
    introStoryId: 'academic-tower-f2-concession-intro',
    requires: []
  });

  STAGES.push({
    id: 'academic-tower-turn-03d-concession',
    title: '옛길과 새길의 기록',
    subtitle: '양보와 지속',
    kicker: '학술탑 · 2층 옛 지도·연혁실 2-1',
    grid: ['S'],
    goal: '在舊圖與新路記錄裡分辨讓步與持續。',
    rule: '앞의 인정·가정을 끝까지 들고 읽으면서, 뒤에서 기울어지거나 유지되는 결론을 잡아.',
    words: ['固然', '雖然', '縱然', '依然'],
    win: [],
    story: '새길의 장점과 옛길의 조건을 나란히 대조해, 양보와 지속의 흐름을 스스로 읽어 냈다.',
    completionTitle: '✓ 옛길과 새길의 기록을 대조함',
    completionAction: '정리 마치기',
    academicTower: {
      kind: 'reading-v03',
      schemaVersion: 1,
      introStory: 'academic-tower-f2-concession-intro',
      terms: ['固然', '雖然', '縱然', '依然'],
      sign: 'guran',
      tasks: [
        {
          id: 'f2-lab-concession',
          kind: 'contrast-lab',
          title: '의미 흐름 표지판 · 固然 / 雖然 / 縱然 / 依然',
          variants: [
            {
              id: 'guran',
              sign: 'guran',
              label: '固然',
              pron: 'ㄍㄨˋ ㄖㄢˊ',
              meaning: '물론 ~이기는 하지만',
              sentence: '這家巷口的老書店固然藏書豐富、氣氛也很安靜，但這幾年房租連年調漲，老闆恐怕很難再撐下去。',
              markers: ['固然', '但'],
              note: '저울 왼쪽에 앞의 가치를 먼저 인정해 올리고, 오른쪽에 더 무거운 한계를 얹어 흐름을 기울인다.',
              glosses: [
                v03Gloss('藏書', 'ㄘㄤˊ ㄕㄨ', '장서, 보유한 책', '서점이 갖춘 책의 양'),
                v03Gloss('調漲', 'ㄊㄧㄠˊ ㄓㄤˇ', '인상되다, 오르다', '대만 뉴스·일상에서 임대료·물가 인상에 자주 쓰임'),
                v03Gloss('撐下去', 'ㄔㄥ ㄒㄧㄚˋ ㄑㄩˋ', '버텨 나가다', '어려운 상황에서 가게를 계속 유지함')
              ]
            },
            {
              id: 'suiran',
              sign: 'suiran',
              label: '雖然',
              pron: 'ㄙㄨㄟ ㄖㄢˊ',
              meaning: '비록 ~이지만',
              sentence: '這台二手相機雖然外殼有些刮痕，但鏡頭保養得相當仔細，拿來拍街景還是非常清晰。',
              markers: ['雖然', '但'],
              note: '길 위 바위(사실)를 지우지 않고 옆으로 돌아 넘어간다. 刮痕(흠집) 같은 결함을 받을 때도 자연스럽다.',
              glosses: [
                v03Gloss('二手', 'ㄦˋ ㄕㄡˇ', '중고', '남이 쓰던 물건'),
                v03Gloss('外殼', 'ㄨㄞˋ ㄎㄜˊ', '외관 껍데기, 바디', '카메라의 겉면'),
                v03Gloss('刮痕', 'ㄍㄨㄚ ㄏㄣˊ', '긁힌 자국, 스크래치', '중고 외관에 남은 흠집')
              ]
            },
            {
              id: 'zongran',
              sign: 'zongran',
              label: '縱然',
              pron: 'ㄗㄨㄥˋ ㄖㄢˊ',
              meaning: '설령 ~하더라도',
              sentence: '縱然將來捷運一路延伸到郊區，往返市區方便得多，老街裡那家手工茶行也會有熟客特地造訪。',
              markers: ['縱然', '也'],
              note: '아직 안 일어난 점선 파도(극단적 가정)가 밀려와도, 뒤의 실선 결론 기둥은 흔들리지 않고 서 있다.',
              glosses: [
                v03Gloss('延伸', 'ㄧㄢˊ ㄕㄣ', '연장되다, 뻗어 나가다', '지하철 노선이 교외까지 이어짐'),
                v03Gloss('熟客', 'ㄕㄨˊ ㄎㄜˋ', '단골손님', '熟(익숙한) + 客(손님)'),
                v03Gloss('造訪', 'ㄗㄠˋ ㄈㄤˇ', '방문하다, 찾아가다', '먼 길을 일부러(特地) 들르는 동작')
              ]
            },
            {
              id: 'yiran',
              sign: 'yiran',
              label: '依然',
              pron: 'ㄧ ㄖㄢˊ',
              meaning: '여전히 (문어·서사 결)',
              sentence: '這十年來夜市入口換了好幾輪招牌，連原本的騎樓都重新整修過，那攤賣豆花的老夫妻依然每天傍晚準時出攤。',
              markers: ['依然'],
              note: '위아래 배경(간판·건물)은 계속 바뀌지만 가운데 한 줄기만 끊기지 않고 이어진다. 仍然과 뜻은 같고 문어·서사 어감이 조금 더 부드럽다.',
              glosses: [
                v03Gloss('騎樓', 'ㄑㄧˊ ㄌㄡˊ', '대만 특유의 1층 아케이드 보행로', '건물 1층 안쪽으로 비를 피하며 걷는 통로'),
                v03Gloss('整修', 'ㄓㄥˇ ㄒㄧㄡ', '보수·리모델링하다', '낡은 곳을 새로 고쳐 단장함'),
                v03Gloss('出攤', 'ㄔㄨ ㄊㄢ', '노점을 열다, 장사를 시작하다', '야시장 좌판을 차림')
              ]
            }
          ]
        },
        {
          id: 'f2-forward-guran',
          kind: 'forward-clause',
          sign: 'guran',
          flowTag: '인정 뒤 더 무거운 한계로 기울기',
          prefix: '舊圖上的標記固然能幫我們找出三十年前的水道走向，不過',
          markers: ['固然', '不過'],
          question: '앞 문장에 자연스럽게 이어질 중국어 구절은?',
          options: [
            v03Opt('skip-check', '因此我們根本不必親自去現場查看現在的河道。', '앞의 장점만으로 현장 확인을 생략하는 결론이야. 固然…不過… 뒤에는 앞 가치를 인정하되 한계나 주의점을 짚는 내용이 와야 해.'),
            v03Opt('same-dir', '而且它也詳細記錄了當年每一座石橋的建造年份。', '그건 앞의 장점을 같은 방향으로 더 보태는 말(而且)이야. 不過로 방향을 꺾은 뒤에는 달라진 한계가 이어져야 해.'),
            v03Opt('limit-change', '經過幾次大雨沖刷與河岸改建，部分區段的流向恐怕已經跟從前不同了。')
          ],
          answer: 'limit-change',
          result: '옛 지도의 쓸모는 그대로 살려 둔 채, 큰비 침식과 개조로 달라졌을 현재의 한계로 자연스럽게 전환했어.',
          glosses: [
            v03Gloss('走向', 'ㄗㄡˇ ㄒㄧㄤˋ', '뻗어 나간 방향, 추이', '수로가 走(흘러가는) 向(방향)'),
            v03Gloss('建造年份', 'ㄐㄧㄢˋ ㄗㄠˋ ㄋㄧㄢˊ ㄈㄣˋ', '지어진 연도', '다리를 세운 해'),
            v03Gloss('沖刷', 'ㄔㄨㄥ ㄕㄨㄚ', '물살에 씻겨 깎이다', '大雨(큰비) 뒤에 강둑이 변하는 원인으로 추론 가능'),
            v03Gloss('恐怕', 'ㄎㄨㄥˇ ㄆㄚˋ', '아마 ~일 것이다 (우려·추측)', '단정이 아니라 가능성을 열어 두는 화자 태도')
          ]
        },
        {
          id: 'f2-forward-zongran',
          kind: 'forward-clause',
          sign: 'zongran',
          flowTag: '거센 가정에도 흔들리지 않는 결론',
          prefix: '縱然一場豪雨讓北邊的舊橋暫時無法讓重車通行，',
          markers: ['縱然'],
          question: '앞 문장에 자연스럽게 이어질 중국어 구절은?',
          options: [
            v03Opt('past-collapse', '所以那座舊橋早就從去年開始徹底坍塌了。', '縱然은 이미 오래전부터 확정된 과거 원인을 인과(所以)로 잇는 말이 아니야. 장애를 양보해도 유지되는 결론을 기다려야 해.'),
            v03Opt('still-pass', '村民們也依然能沿著高處的石階步行往來，不至於與外界完全斷聯。'),
            v03Opt('optimistic-cond', '只要等天一晴，所有大型貨車就會立刻照常通過。', '縱然으로 열어 둔 통행 장애와 어긋나는 조건절(只要…就…)이야. 장애에도 불구하고 유지되는 대안이나 태도가 자연스러워.')
          ],
          answer: 'still-pass',
          result: '중량 수레 통행이 막히는 상황을 양보하면서도, 也依然…不至於…로 도보 왕래가 유지된다는 결론을 끝까지 잡았어.',
          glosses: [
            v03Gloss('豪雨', 'ㄏㄠˊ ㄩˇ', '호우, 폭우', '대만 기상·뉴스에서 자주 쓰는 큰비 표현'),
            v03Gloss('坍塌', 'ㄊㄢ ㄊㄚ', '무너져 내리다, 붕괴하다', '다리나 구조물이 무너진 상태'),
            v03Gloss('不至於', 'ㄅㄨˊ ㄓˋ ㄩˊ', '~하는 지경에까지 이르지는 않다', '극단적 결과를 부정하며 안도·제한을 표시'),
            v03Gloss('斷聯', 'ㄉㄨㄢˋ ㄌㄧㄢˊ', '연락·연결이 끊기다', '斷(끊기다) + 聯(연결)')
          ]
        },
        {
          id: 'f2-scope-yiran',
          kind: 'in-text-scope',
          sign: 'yiran',
          flowTag: '변화하는 배경 속 관통하는 한 줄',
          question: '시간이 지나도 이어지는 내용을 원문에서 눌러 보자.',
          promptHint: '',
          segments: [
            { text: '雖然這十幾年來' },
            { id: 's-shops', text: '市集兩旁的攤位換了好幾批主人', role: 'changed', roleLabel: '변화 1 (雖然)', feedbackKo: '이 구절은 雖然 안에서 주인이 여러 번 바뀌었다는 「변화」야. 아직 결론이 나오지 않았어.' },
            { text: '，' },
            { id: 's-alley', text: '原本泥濘的巷道也重新鋪上了石板', role: 'changed', roleLabel: '변화 2 (雖然)', feedbackKo: '진흙 골목에 돌을 새로 깐 것도 雖然 안에 묶인 두 번째 「변화」야. 但 뒤를 끝까지 따라가 봐.' },
            { text: '，但' },
            { id: 's-farmers', text: '每天清晨挑著青菜進鎮的農戶，依然習慣沿著河邊那條老路走進城門', role: 'same', roleLabel: '지속 (依然)', feedbackKo: '' },
            { text: '。' }
          ],
          answer: 's-farmers',
          result: '긴 雖然 절 안에 변화 두 가지(상인 교체와 골목 포장)가 겹쳐 있었지만, 但…依然 뒤에서 변함없이 이어지는 습관을 한 번에 짚어 냈어.',
          glosses: [
            v03Gloss('泥濘', 'ㄋㄧˊ ㄋㄧㄥˋ', '진흙투성이인, 질퍽한', '뒤의 重新鋪上了石板(돌판을 새로 깔았다)에서 옛 길 상태를 추론 가능'),
            v03Gloss('挑著', 'ㄊㄧㄠ ㄓㄜ˙', '어깨에 메고', '농부가 青菜(채소)를 지고 장터로 가는 동작'),
            v03Gloss('農戶', 'ㄋㄨㄥˊ ㄏㄨˋ', '농가, 농민', '農(농사) + 戶(가구)')
          ]
        },
        {
          id: 'f2-reading-final',
          kind: 'reading',
          paragraph: '雖然近幾年鎮外修了比較寬闊的新路，不少商隊改走新路以節省時間，老一輩的車夫依然偏愛河邊那條舊道。新路固然平整好走，但每逢連日豪雨，低窪處容易積水，反而耽誤行程。縱然舊道彎路較多、坡度也陡，只要路基穩固，依然是雨季裡最可靠的選擇。',
          question: '원문의 내용과 맞는 문장은?',
          options: [
            v03Opt('always-new', '新路既然寬闊平整，在任何天氣下都比舊道省時又可靠。', '固然平整好走만 읽고, 연일 호우 때 저지대 침수(低窪處積水)로 오히려 지체된다는 但…反而… 전환을 놓쳤어.'),
            v03Opt('balanced', '新路平時固然省時好走，但遇豪雨容易積水；舊道雖多彎坡，雨季裡依然較為可靠。'),
            v03Opt('old-closed', '因為舊道已經沒有人使用，鎮上打算只在雨季才臨時開放舊道。', '노련한 수레꾼들은 지금도 依然偏愛하고 있어. 폐쇄나 임시 개방은 원문에 없는 내용이야.')
          ],
          answer: 'balanced',
          result: '雖然…依然, 固然…但…反而, 縱然…依然으로 이어지는 양보·역전·지속의 흐름을 한 호흡으로 읽어 냈어.',
          glosses: [
            v03Gloss('低窪', 'ㄉㄧ ㄨㄚ', '저지대, 움푹 패어 낮은 곳', '뒤의 容易積水(물이 고이기 쉽다)로 뜻 추론 가능'),
            v03Gloss('耽誤', 'ㄉㄢ ㄨˋ', '지체시키다, 늦추다', '節省時間(시간 절약)과 反而로 맞서는 반대 결과'),
            v03Gloss('坡度也陡', 'ㄆㄛ ㄉㄨˋ ㄧㄝˇ ㄉㄡˇ', '경사도 가파르다', '彎路較多(굽은 길 많음)와 나란히 놓인 험한 길 조건'),
            v03Gloss('路基穩固', 'ㄌㄨˋ ㄐㄧ ㄨㄣˇ ㄍㄨˋ', '노반(길바닥 기초)이 튼튼하다', '비 올 때 신뢰할 수 있는 조건')
          ]
        }
      ]
    }
  });

  bundle.rooms.push({
    id: 'academic-tower-turn-03c-epistemic',
    number: '4-1',
    floor: 4,
    floorCode: '4-1',
    roomKind: 'reading-v03',
    titleKo: '보고서 위의 선',
    titleZh: '報告上的界線',
    expressions: ['顯然', '必然', '當然', '不盡然'],
    implemented: true,
    optional: true,
    freeEntry: true,
    introStoryId: 'academic-tower-f4-judgment-intro',
    requires: []
  });

  STAGES.push({
    id: 'academic-tower-turn-03c-epistemic',
    title: '보고서 위의 선',
    subtitle: '근거 · 필연 · 확신',
    kicker: '학술탑 · 4층 보고서 대조실 4-1',
    grid: ['S'],
    goal: '在各方報告裡分清直接觀察、依據推論與過度斷言。',
    rule: '직접 본 사실, 근거 추론(顯然), 조건 필연(必然), 화자 확신(當然), 부분 반박(不盡然)의 선을 나눠 읽어.',
    words: ['顯然', '必然', '當然', '不盡然'],
    win: [],
    story: '현장 보고서 속에서 직접 본 사실, 근거 추론, 조건 필연, 지나친 단정의 경계를 나누어 정리했다.',
    completionTitle: '✓ 보고서 위의 선을 정리함',
    completionAction: '정리 마치기',
    academicTower: {
      kind: 'reading-v03',
      schemaVersion: 1,
      introStory: 'academic-tower-f4-judgment-intro',
      terms: ['顯然', '必然', '當然', '不盡然'],
      sign: 'xianran',
      tasks: [
        {
          id: 'f4-lab-epistemic',
          kind: 'contrast-lab',
          title: '의미 흐름 표지판 · 顯然 / 必然 / 當然 / 不盡然',
          variants: [
            {
              id: 'xianran',
              sign: 'xianran',
              label: '顯然',
              pron: 'ㄒㄧㄢˇ ㄖㄢˊ',
              meaning: '명백히, 분명히',
              sentence: '客廳的窗台積了一層雨水，陽台上的衣服卻還沒收進來。顯然，出門前屋主根本沒料到午後會突然變天。',
              markers: ['卻', '顯然'],
              note: '눈앞 단서(빗물 고인 창틀·안 걷은 빨래)에서 빛이 비춰져 숨은 상황이 선명히 드러나는 추론이다.',
              glosses: [
                v03Gloss('窗台', 'ㄔㄨㄤ ㄊㄞˊ', '창틀, 창턱', '빗물이 고인 창문 아래턱'),
                v03Gloss('沒料到', 'ㄇㄟˊ ㄌㄧㄠˋ ㄉㄠˋ', '미처 예상하지 못하다', '料(짐작하다) + 到'),
                v03Gloss('變天', 'ㄅㄧㄢˋ ㄊㄧㄢ', '날씨가 갑자기 바뀌다', '맑던 하늘이 급변해 비가 옴')
              ]
            },
            {
              id: 'biran',
              sign: 'biran',
              label: '必然',
              pron: 'ㄅㄧˋ ㄖㄢˊ',
              meaning: '필연적으로, 반드시',
              sentence: '這條山區公路的邊坡已經出現鬆動；如果在颱風登陸前仍不加固，豪雨一來必然會發生坍方。',
              markers: ['如果', '仍', '必然'],
              note: '조건 문이 열리면 경사로 위 구슬처럼 인과 법칙상 피할 수 없이 굴러떨어지는 단선 귀결이다.',
              glosses: [
                v03Gloss('邊坡', 'ㄅㄧㄢ ㄆㄛ', '도로 옆 비탈면', '산악 도로 가장자리의 경사면'),
                v03Gloss('鬆動', 'ㄙㄨㄥ ㄉㄨㄥˋ', '느슨해지다, 지반이 약해지다', '단단하던 흙·돌이 풀어진 상태'),
                v03Gloss('坍方', 'ㄊㄢ ㄈㄤ', '산사태, 도로 붕괴', '대만 뉴스에서 비탈면 붕괴를 가리키는 핵심 어휘')
              ]
            },
            {
              id: 'dangran',
              sign: 'dangran',
              label: '當然',
              pron: 'ㄉㄤ ㄖㄢˊ',
              meaning: '당연히, 물론',
              sentence: '網路評論裡有人寫道：「這家餐廳開在車站正對面，平日中午當然一位難求。」',
              markers: ['當然'],
              note: '바깥 근거가 아니라 화자의 말풍선 안에 찍힌 확신이다. 실제 만석 여부는 말풍선 밖에서 따로 확인한다.',
              glosses: [
                v03Gloss('網路評論', 'ㄨㄤˇ ㄌㄨˋ ㄆㄧㄥˊ ㄌㄨㄣˋ', '온라인 리뷰·댓글', '누군가의 주관적 평가 출처'),
                v03Gloss('一位難求', 'ㄧˊ ㄨㄟˋ ㄋㄢˊ ㄑㄧㄡˊ', '자리 잡기가 하늘의 별 따기다', '손님이 몰려 빈자리를 구하기 매우 어려움')
              ]
            },
            {
              id: 'bujinran',
              sign: 'bujinran',
              label: '不盡然',
              pron: 'ㄅㄨˋ ㄐㄧㄣˋ ㄖㄢˊ',
              meaning: '꼭 그렇지만은 않다',
              sentence: '朋友說：「現在大家都在手機上看新聞，紙本雜誌早就完全沒人買了。」我搖搖頭說：「這話倒也不盡然，至少幾本專題刊物還是有固定讀者。」',
              markers: ['不盡然', '至少'],
              note: '100% 주장("完全沒人買")을 전부 뒤집지 않고, 반례 한 조각만 떼어내 지나친 단정을 깨는 심상이다.',
              glosses: [
                v03Gloss('紙本', 'ㄓˇ ㄅㄣˇ', '종이책·인쇄본', '手機(디지털)와 대비되는 종이 매체'),
                v03Gloss('專題刊物', 'ㄓㄨㄢ ㄊㄧˊ ㄎㄢ ㄨˋ', '기획 특집 간행물', '특정 주제를 깊게 다루는 잡지')
              ]
            }
          ]
        },
        {
          id: 'f4-forward-xianran',
          kind: 'forward-clause',
          sign: 'xianran',
          flowTag: '단서에서 바로 비춰지는 추론',
          prefix: '二十年前繪製的河岸舊圖裡已經標出這座石橋。顯然，',
          markers: ['顯然'],
          question: '앞 문장에 자연스럽게 이어질 중국어 구절은?',
          options: [
            v03Opt('future-collapse', '只要明年再下一次豪雨，橋墩就會立刻被沖毀。', '20년 전 도면에 다리가 표시돼 있다는 단서만으로 내년 붕괴를 顯然으로 이끌어 낼 수는 없어. 그건 조건에 따른 예측이야.'),
            v03Opt('not-new', '這座橋並不是這幾年為了擴建市集才新蓋起來的。'),
            v03Opt('photographer', '當年繪製舊地圖的研究員一定也親自走過這座橋。', '옛 도면에 다리가 표시돼 있다는 관찰에서 과도하게 비약한 추측이야.')
          ],
          answer: 'not-new',
          result: '20년 전 강변 옛 도면에 이미 다리가 표시돼 있었다는 근거에서, 최근에 새로 지은 다리가 아니라는 명백한 추론으로 바로 이어졌어.',
          glosses: [
            v03Gloss('繪製', 'ㄏㄨㄟˋ ㄓˋ', '그리다, 도면을 작성하다', '지도나 도면을 그려 완성함'),
            v03Gloss('擴建', 'ㄎㄨㄛˋ ㄐㄧㄢˋ', '확장해 짓다', '擴(넓히다) + 建(짓다)'),
            v03Gloss('橋墩', 'ㄑㄧㄠˊ ㄉㄨㄣ', '교각, 다리 기둥', '다리 아래를 받치는 기둥')
          ]
        },
        {
          id: 'f4-forward-bujinran',
          kind: 'forward-clause',
          sign: 'bujinran',
          flowTag: '100% 원에서 반례 한 조각 도려내기',
          prefix: '有人看了舊圖後斷言：「那張圖年代太久遠了，對現在的防災規劃完全沒有參考價值。」研究員搖搖頭說：「這話也不盡然，',
          markers: ['不盡然'],
          question: '연구원의 말 뒤에 자연스럽게 이어질 중국어 구절은?',
          options: [
            v03Opt('all-same', '圖上的每一條小巷和每一間屋子，到今天都還一模一樣。', '不盡然은 반대쪽 극단("100% 똑같다")으로 뒤집는 말이 아니야. 지나친 단정("完全沒有")만 깨는 반례가 필요해.'),
            v03Opt('agree-useless', '它確實一點用處都沒有，我們乾脆直接把它收進倉庫吧。', '그건 앞의 주장에 전적으로 동의하는 말이야. 不盡然은 "꼭 다 그렇지만은 않다"며 범위를 제한해.'),
            v03Opt('partial-value', '圖上標出的幾處古河道與低窪區，至今仍能幫我們判斷積水方向。')
          ],
          answer: 'partial-value',
          result: '完全沒有라는 지나친 단정을 통째로 뒤집지 않고, 옛 물길과 저지대 표시라는 반례 한 조각으로 정확히 짚어 냈어.',
          glosses: [
            v03Gloss('斷言', 'ㄉㄨㄢˋ ㄧㄢˊ', '단언하다, 잘라 말하다', '근거 검토 없이 확신해 말함'),
            v03Gloss('防災規劃', 'ㄈㄤˊ ㄗㄞ ㄍㄨㄟ ㄏㄨㄚˋ', '방재 계획', '큰비 등 재해를 막는 계획'),
            v03Gloss('乾脆', 'ㄍㄢ ㄘㄨㄟˋ', '아예, 차라리', '망설이지 않고 단번에 결정하는 어기'),
            v03Gloss('古河道', 'ㄍㄨˇ ㄏㄜˊ ㄉㄠˋ', '옛 하천 길', '예전에 물이 흐르던 자리')
          ]
        },
        {
          id: 'f4-scope-epistemic',
          kind: 'in-text-scope',
          sign: 'biran',
          flowTag: '관찰 → 顯然 추론 → 必然 필연 궤도',
          question: '조건이 겹치면 피할 수 없다고 보는 결과를 원문에서 눌러 보자.',
          promptHint: '',
          segments: [
            { text: '研究員在檢修閘門時，發現' },
            { id: 'e-obs', text: '門板底部已經滲水，木栓也有明顯腐蝕', role: 'observed', roleLabel: '직접 관찰', feedbackKo: '이건 연구원이 현장에서 눈으로 직접 확인한 「관찰 사실」이야.' },
            { text: '。他隨即在報告中寫道：「' },
            { id: 'e-inf', text: '顯然，這座閘門早已超過原定的使用年限', role: 'inferred', roleLabel: '근거 추론 (顯然)', feedbackKo: '이건 누수·부식 흔적을 보고 내린 「현재·과거 추론(顯然)」이야. 조건에 따른 미래 귀결을 찾아봐.' },
            { text: '；' },
            { id: 'e-proj', text: '若不趁旱季修繕，汛期一到必然會釀成災情', role: 'projected', roleLabel: '조건부 필연 (必然)', feedbackKo: '' },
            { text: '。」' }
          ],
          answer: 'e-proj',
          result: '한 보고서 안에서 눈으로 본 사실, 顯然 추론, 若…必然으로 이어지는 미래 귀결을 원문 위에서 깔끔하게 갈라냈어.',
          glosses: [
            v03Gloss('閘門', 'ㄓㄚˊ ㄇㄣˊ', '수문', '물을 열고 막는 문'),
            v03Gloss('滲水', 'ㄕㄣˋ ㄕㄨㄟˇ', '물이 스며 새다', '문판 바닥에서 물이 배어 나오는 상태'),
            v03Gloss('腐蝕', 'ㄈㄨˇ ㄕˊ', '부식되다, 썩어 삭다', '목재 마개(木栓)가 낡아 상한 상태'),
            v03Gloss('旱季', 'ㄏㄢˋ ㄐㄧˋ', '건기, 가뭄철', '뒤의 汛期(홍수기)와 대비되는 비 적은 계절'),
            v03Gloss('釀成災情', 'ㄋㄧㄤˋ ㄔㄥˊ ㄗㄞ ㄑㄧㄥˊ', '재해를 빚어내다', '수리하지 않을 때 벌어질 심각한 피해')
          ]
        },
        {
          id: 'f4-reading-final',
          kind: 'reading',
          paragraph: '原本大家以為那座荒廢多年的老水閘早已卡死，前幾天試著轉動把手時，閘門竟然還能勉強開合。不過，工匠細看後發現底部石槽已有裂縫，而且水流從旁滲出。顯然，光靠還能開合並不能證明結構安全；如果豪雨再次來襲，裂縫必然會進一步擴大。有人說老水閘已毫無留用價值，這倒也不盡然，至少它的引水位置仍值得新工程參考。',
          question: '관리자에게 전달할 알맞은 보고는?',
          options: [
            v03Opt('safe-now', '老水閘既然還能開合，表示結構依然安全，不必急著處理底部的裂縫。', '竟然還能開合만 보고, 그 뒤의 不過·顯然·如果…必然… 경고를 전부 놓쳤어.'),
            v03Opt('balanced-report', '水閘雖仍能勉強開合，但已有裂縫滲水，遇豪雨恐惡化；雖須防範風險，其引水位置仍有參考價值。'),
            v03Opt('total-discard', '老水閘已經徹底卡死且毫無參考價值，應該立刻拆除並放棄原有的引水位置。', '여닫히긴 하며(勉強開合), 這倒也不盡然으로 인용한 "引水位置의 참고 가치"까지 지워 버렸어.')
          ],
          answer: 'balanced-report',
          result: '竟然(예상 밖) → 不過(전환) → 顯然(근거 추론) → 如果…必然(조건 필연) → 不盡然(부분 제한)의 다섯 흐름을 차분히 읽어 냈어.',
          glosses: [
            v03Gloss('卡死', 'ㄎㄚˇ ㄙˇ', '꽉 끼어 움직이지 않다', '오래 방치된(荒廢) 수문이 굳어 버린 상태'),
            v03Gloss('勉強開合', 'ㄇㄧㄢˇ ㄑㄧㄤˇ ㄎㄞ ㄏㄜˊ', '간신히 여닫히다', '완전 정상은 아니지만 움직이긴 함'),
            v03Gloss('石槽', 'ㄕˊ ㄘㄠˊ', '돌 홈, 석조 수로 틀', '수문 바닥을 받치는 돌 홈'),
            v03Gloss('來襲', 'ㄌㄞˊ ㄒㄧˊ', '덮치다, 몰아치다', '폭우가 다시 들이닥침')
          ]
        }
      ]
    }
  });

  bundle.rooms.push({
    id: 'academic-tower-turn-04b-er-progression',
    number: '3-1',
    floor: 3,
    floorCode: '3-1',
    roomKind: 'reading-v03',
    titleKo: '원인·방법·진전',
    titleZh: '因而、從而、進而',
    expressions: ['因而', '從而', '進而'],
    implemented: true,
    optional: true,
    freeEntry: true,
    introStoryId: 'academic-tower-f3-er-progression-intro',
    requires: []
  });

  STAGES.push({
    id: 'academic-tower-turn-04b-er-progression',
    title: '원인·방법·진전',
    subtitle: '원인·방법·진전',
    kicker: '학술탑 · 3층 현장 답사·검증실 3-1',
    grid: ['S'],
    goal: '在檢修與調查報告裡分辨原因、方法與進一步推進。',
    rule: '앞의 원인이 낳은 결과인지, 조치로 달성한 성과인지, 다음 단계로의 확장인지 흐름을 가려 읽어.',
    words: ['因而', '從而', '進而'],
    win: [],
    story: '지하 수로 점검 보고서에서 원인·조치·다음 계획의 세 갈래 흐름을 읽어 냈다.',
    completionTitle: '✓ 원인·방법·진전의 흐름을 가름',
    completionAction: '정리 마치기',
    academicTower: {
      kind: 'reading-v03',
      schemaVersion: 1,
      introStory: 'academic-tower-f3-er-progression-intro',
      terms: ['因為', '因而', '從而', '進而'],
      sign: 'yiner',
      tasks: [
        {
          id: 'f3-lab-progression',
          kind: 'contrast-lab',
          title: '의미 흐름 표지판 · 因為 / 因而 / 從而 / 進而',
          variants: [
            {
              id: 'yinwei',
              sign: 'yinwei',
              label: '因為',
              pron: 'ㄧㄣ ㄨㄟˋ',
              meaning: '~이기 때문에 (원인 앞 · 기초 비교)',
              sentence: '因為連日山區午後強降雨導致土石鬆動，這條觀光步道只好暫時封閉，預計等邊坡穩固後再重新開放。',
              markers: ['因為'],
              note: '「원인」 앞에 붙어 이유를 먼저 연다. 뒤에는 所以·只好 같은 결과 절이 이어지며, 결과 자리에 바로 넣을 수는 없다.',
              glosses: [
                v03Gloss('強降雨', 'ㄑㄧㄤˊ ㄐㄧㄤˋ ㄩˇ', '강한 비, 집중호우', '기상 예보·보도에서 폭우를 가리킬 때 자주 쓰임'),
                v03Gloss('土石鬆動', 'ㄊㄨˇ ㄕˊ ㄙㄨㄥ ㄉㄨㄥˋ', '토석이 느슨해지다', '비로 산비탈 흙과 돌이 흔들리는 상태'),
                v03Gloss('只好', 'ㄓˇ ㄏㄠˇ', '어쩔 수 없이 ~하다', '다른 선택이 없어 불가피하게 내리는 조치')
              ]
            },
            {
              id: 'yiner',
              sign: 'yiner',
              label: '因而',
              pron: 'ㄧㄣ ㄦˊ',
              meaning: '그래서, 그로 인해 (결과 앞)',
              sentence: '連日山區午後強降雨導致土石鬆動，這條觀光步道因而暫時封閉，預計等邊坡穩固後再重新開放。',
              markers: ['因而'],
              note: '因為와 반대로 앞의 원인을 받아 「결과」 앞에 붙는다(所以·因此의 서면어 결). 같은 因으로 시작해도 붙는 자리가 정반대다.',
              glosses: [
                v03Gloss('強降雨', 'ㄑㄧㄤˊ ㄐㄧㄤˋ ㄩˇ', '강한 비, 집중호우', '기상 예보·보도에서 폭우를 가리킬 때 자주 쓰임'),
                v03Gloss('土石鬆動', 'ㄊㄨˇ ㄕˊ ㄙㄨㄥ ㄉㄨㄥˋ', '토석이 느슨해지다', '비로 산비탈 흙과 돌이 흔들리는 상태'),
                v03Gloss('邊坡穩固', 'ㄅㄧㄢ ㄆㄛ ㄨㄣˇ ㄍㄨˋ', '비탈면이 안정되다', '길 옆 경사면이 무너지지 않을 만큼 단단해짐')
              ]
            },
            {
              id: 'conger',
              sign: 'conger',
              label: '從而',
              pron: 'ㄘㄨㄥˊ ㄦˊ',
              meaning: '그로써, 그것을 통해 (조치 → 달성)',
              sentence: '社區圖書館重新整理了借還動線並增設自助機台，從而大幅縮短週末尖峰時段的排隊時間。',
              markers: ['從而'],
              note: '앞의 조치·수단을 관문처럼 거쳐 뒤의 성과에 도달한다. 단순 원인보다 「방법 실행 → 효과 달성」의 결.',
              glosses: [
                v03Gloss('借還動線', 'ㄐㄧㄝˋ ㄏㄨㄢˊ ㄉㄨㄥˋ ㄒㄧㄢˋ', '대출·반납 동선', '도서관에서 책을 빌리고 반납하는 이동 경로'),
                v03Gloss('自助機台', 'ㄗˋ ㄓㄨˋ ㄐㄧ ㄊㄞˊ', '무인 기기, 셀프 단말기', '스스로 대출·반납을 처리하는 기계'),
                v03Gloss('尖峰時段', 'ㄐㄧㄢ ㄈㄥ ㄕˊ ㄉㄨㄢˋ', '혼잡 시간대, 피크 타임', '주말 등 이용객이 가장 몰리는 시간')
              ]
            },
            {
              id: 'jiner',
              sign: 'jiner',
              label: '進而',
              pron: 'ㄐㄧㄣˋ ㄦˊ',
              meaning: '더 나아가, 한 걸음 더 (1차 → 확장)',
              sentence: '這份調查先記錄了老街各店家的營業時間與客源分布，進而規劃出適合平日午間的導覽路線。',
              markers: ['進而'],
              note: '앞의 1차 성과를 발판 삼아 한 계단 더 높은 2차 목표·계획으로 나아간다. 「기초 작업 → 다음 단계 확장」.',
              glosses: [
                v03Gloss('客源分布', 'ㄎㄜˋ ㄩㄢˊ ㄈㄣ ㄅㄨˋ', '손님층·방문객 분포', '어디서 어떤 손님이 오는지 나뉜 현황'),
                v03Gloss('規劃', 'ㄍㄨㄟ ㄏㄨㄚˋ', '기획하다, 계획을 짜다', '조사 자료를 바탕으로 노선·일정을 설계함'),
                v03Gloss('導覽路線', 'ㄉㄠˇ ㄌㄢˇ ㄌㄨˋ ㄒㄧㄢˋ', '안내 코스, 투어 동선', '옛 거리를 둘러보도록 짠 탐방 경로')
              ]
            }
          ]
        },
        {
          id: 'f3-forward-conger',
          kind: 'forward-clause',
          sign: 'conger',
          flowTag: '조치·수단을 거쳐 성과 달성',
          prefix: '工坊把三處分流閘門的刻度全部重新校準，從而',
          markers: ['從而'],
          question: '앞 문장에 자연스럽게 이어질 중국어 구절은?',
          options: [
            v03Opt('achieved', '讓下游各座水車在枯水期也能穩定維持相近的轉速。'),
            v03Opt('contradict', '卻發現這批閘門早在十年前就已經徹底停用了。', '앞 조치를 통해 달성한 성과가 아니라 흐름을 꺾는 역접(卻)이야. 눈금을 다시 맞춘 조치 덕분에 얻은 효과를 골라.'),
            v03Opt('prior-cause', '是因為去年秋天的枯水期比往年來得更早一些。', '조치의 결과를 말해야 할 자리에 앞선 배경 원인을 거꾸로 붙였어. 조치를 거쳐 도달한 성과를 찾아.')
          ],
          answer: 'achieved',
          result: '수문 눈금을 다시 맞춘 조치(수단)를 거쳐 하류 수차 회전이 안정되는 성과에 도달하는 흐름을 정확히 잡았어.',
          glosses: [
            v03Gloss('分流閘門', 'ㄈㄣ ㄌㄧㄡˊ ㄓㄚˊ ㄇㄣˊ', '분류 수문', '물길을 나누어 흘려보내는 수문'),
            v03Gloss('重新校準', 'ㄔㄨㄥˊ ㄒㄧㄣ ㄐㄧㄠˋ ㄓㄨㄣˇ', '다시 눈금을 맞추다, 재보정하다', '오차가 난 刻度(눈금)를 정확히 조정함'),
            v03Gloss('枯水期', 'ㄎㄨ ㄕㄨㄟˇ ㄑㄧˊ', '갈수기, 물이 적은 시기', '수량이 줄어들어 수차 유지가 까다로운 계절')
          ]
        },
        {
          id: 'f3-forward-jiner',
          kind: 'forward-clause',
          sign: 'jiner',
          flowTag: '1차 성과를 디딤돌로 다음 단계 확장',
          prefix: '研究員先將這五年來各河段的淤積紀錄按季節歸類，進而',
          markers: ['進而'],
          question: '앞 문장에 자연스럽게 이어질 중국어 구절은?',
          options: [
            v03Opt('cancel-work', '決定把五年前所有的舊筆記都直接丟棄不再保留。', '앞선 1차 정리를 발판으로 확장하는 대신 작업을 뒤엎고 있어. 분류 결과를 토대로 한 단계 더 나아가는 내용을 골라.'),
            v03Opt('next-step', '整理出一套汛期前優先清淤的巡查順序，交給鎮上參考。'),
            v03Opt('weather-cause', '造成今年春天的溪水水位比去年同期明顯偏低。', '기록을 분류했다고 강 수위가 낮아지는 자연 인과가 생기지는 않아. 기록 정리를 딛고 이어지는 다음 계획을 찾아.')
          ],
          answer: 'next-step',
          result: '5년 치 퇴적 기록을 계절별로 분류한 1차 작업을 디딤돌 삼아, 홍수기 전 우선 준설 순찰표라는 다음 단계로 확장했어.',
          glosses: [
            v03Gloss('淤積', 'ㄩ ㄐㄧ', '흙과 모래가 쌓이다, 퇴적되다', '물길 바닥에 진흙이 쌓이는 현상'),
            v03Gloss('歸類', 'ㄍㄨㄟ ㄌㄟˋ', '분류하다', '계절별로 기록을 나누어 정리함'),
            v03Gloss('清淤', 'ㄑㄧㄥ ㄩ', '준설하다, 퇴적물을 치우다', '清(치우다) + 淤(퇴적물)')
          ]
        },
        {
          id: 'f3-scope-yiner',
          kind: 'in-text-scope',
          sign: 'yiner',
          flowTag: '원인이 낳은 직결 결과 짚기',
          question: '앞선 사정 때문에 실제로 벌어진 결과를 원문에서 눌러 보자.',
          promptHint: '',
          segments: [
            { text: '由於' },
            { id: 's-cause1', text: '上游引水渠的石縫長期未經補砌', role: 'premise', roleLabel: '원인 1', feedbackKo: '이 부분은 由於(因為의 문어형) 뒤에 나온 첫 번째 「원인」이야. 원인 뒤에 이어진 실제 「결과」를 찾아봐.' },
            { text: '，再加上' },
            { id: 's-cause2', text: '近期夜間氣溫驟降使石材接縫進一步收縮', role: 'premise', roleLabel: '원인 2', feedbackKo: '기온 급강하로 이음새가 줄어든 것도 원인을 보태는 절이야. 원인이 낳은 뒤쪽 결과를 끝까지 읽어 봐.' },
            { text: '，' },
            { id: 's-effect', text: '該區段因而出現持續滲水，連帶影響了鄰近農田的灌溉進度', role: 'conclusion', roleLabel: '직결 결과', feedbackKo: '' },
            { text: '。' }
          ],
          answer: 's-effect',
          result: '由於(因為와 같은 원인 표지)가 두 겹의 원인을 열고, 因而가 그 원인을 받아 뒤의 지속 누수·관개 지연 「결과」를 여는 방향을 정확히 짚어 냈어.',
          glosses: [
            v03Gloss('補砌', 'ㄅㄨˇ ㄑㄧˋ', '돌이나 벽돌 틈을 메워 보수하다', '石縫(돌틈)을 다시 메워 쌓는 작업'),
            v03Gloss('驟降', 'ㄗㄡˋ ㄐㄧㄤˋ', '갑자기 뚝 떨어지다', '기온이 급격히 내려가는 상황'),
            v03Gloss('滲水', 'ㄕㄣˋ ㄕㄨㄟˇ', '물이 스며 나오다, 누수되다', '틈새로 물이 새어 나오는 현상'),
            v03Gloss('灌溉進度', 'ㄍㄨㄢˋ ㄍㄞˋ ㄐㄧㄣˋ ㄉㄨˋ', '농지 관개(물 대기) 일정', '인근 논밭에 물을 대는 작업 진행')
          ]
        },
        {
          id: 'f3-reading-final',
          kind: 'reading',
          paragraph: '三溪鎮北側的引水暗渠建於二十多年前，由於多年來只做表面清理而未徹底檢修，渠道內壁逐漸出現裂紋，因而每到雨季就容易發生滲漏。這回工匠與研究員先逐段繪製了裂紋分布圖，從而準確鎖定三處失水最嚴重的接點，進而擬定了分階段修補與後續監測的方案，避免整條暗渠同時停水影響下游工坊。',
          question: '원문의 흐름과 일치하는 내용은?',
          options: [
            v03Opt('skip-map', '因為北側暗渠早就全面停水，工匠無須繪製分布圖便直接一次翻修整條水道。', '단계별 보수로 전체 단수를 피하려 했고, 먼저 균열 분포도를 그려 누수 지점을 좁혔어. 원문과 반대야.'),
            v03Opt('accurate', '暗渠因長年未徹底檢修而出現雨季滲漏；團隊先繪製分布圖鎖定關鍵接點，再擬定分階段修補與監測方案。'),
            v03Opt('no-leak', '表面清理已經完全解決了滲漏問題，因此往後不再需要任何後續監測。', '표면 청소만 해 온 탓에 균열과 누수가 생겼고, 보수 뒤에도 후속 점검 계획을 세웠어.')
          ],
          answer: 'accurate',
          result: '원인에서 누수로, 분포도 작성에서 핵심 지점 특정으로, 다시 단계별 보수·점검 계획으로 이어지는 세 갈래 흐름을 한 호흡으로 읽어 냈어.',
          glosses: [
            v03Gloss('引水暗渠', 'ㄧㄣˇ ㄕㄨㄟˇ ㄢˋ ㄑㄩˊ', '물을 끌어오는 지하 수로(암거)', '땅속이나 덮개 아래로 물을 보내는 수로'),
            v03Gloss('逐段繪製', 'ㄓㄨˊ ㄉㄨㄢˋ ㄏㄨㄟˋ ㄓˋ', '구간마다 하나씩 그리다', '수로 각 구역을 차례대로 도면에 옮김'),
            v03Gloss('準確鎖定', 'ㄓㄨㄣˇ ㄑㄩㄝˋ ㄙㄨㄛˇ ㄉㄧㄥˋ', '정확히 좁혀 특정하다', '가장 심각한 누수 지점 세 곳을 정확히 집어냄'),
            v03Gloss('擬定', 'ㄋㄧˇ ㄉㄧㄥˋ', '초안을 잡다, 계획을 수립하다', '단계별 보수와 후속 점검 방안을 마련함')
          ]
        }
      ]
    }
  });

  globalThis.AcademicTowerContent = Object.freeze({
    bundle: Object.freeze({
      ...bundle,
      floors: Object.freeze(bundle.floors.map(floor => Object.freeze({
        ...floor,
        ...(floor.plannedSlots ? { plannedSlots: Object.freeze(floor.plannedSlots.map(slot => Object.freeze(slot))) } : {})
      }))),
      rooms: Object.freeze(bundle.rooms.map(room => Object.freeze(room)))
    })
  });
})();
