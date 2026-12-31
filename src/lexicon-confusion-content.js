/* Cross-cutting high-confusion comparison atlas and shared-character index.
   Kept independent from WORDS / STAGES so story discovery and vocabulary lifecycle stay intact. */
(() => {
  const SETS = [
    {
      id: 'conf-reversal',
      titleKo: '역접과 역전',
      axisKo: '꺾임 · 방향 전환 · 정반대 반동',
      glyphSign: 'faner',
      items: [
        {
          word: '卻',
          pron: 'ㄑㄩㄝˋ',
          meaningKo: '도리어, 오히려, ~지만',
          sign: 'que',
          axisKo: '문장 안에서 흐름을 꺾는 부사',
          imageKo: '주어 뒤 서술어 앞에서 곧게 가던 흐름을 한 번 꺾는다.',
          exampleZh: '這項規定已經公告多日，現場的承辦窗口卻仍未收到通知。',
          exampleKo: '이 규정은 이미 여러 날 공고되었지만, 현장 담당 창구는 아직도 통지를 받지 못했다.'
        },
        {
          word: '然而',
          pron: 'ㄖㄢˊㄦˊ',
          meaningKo: '그러나, 그렇지만',
          sign: 'raner',
          axisKo: '앞 사실을 두고 뒤 문장 전체 방향을 전환',
          imageKo: '앞선 상황을 세워 둔 뒤 경계선을 긋고 반대편 현실로 시선을 돌린다.',
          exampleZh: '這套系統在測試階段表現穩定；然而，正式上線後仍出現延遲。',
          exampleKo: '이 시스템은 테스트 단계에서는 안정적이었다. 그러나 정식 가동 후에는 여전히 지연이 생겼다.'
        },
        {
          word: '反而',
          pron: 'ㄈㄢˇㄦˊ',
          meaningKo: '오히려, 반대로',
          sign: 'faner',
          axisKo: '기대와 정반대 방향으로 튕겨 나가는 역전',
          imageKo: '당연히 예상한 결과를 뒤집고 정반대 쪽으로 되튀어 나간다.',
          exampleZh: '為了縮短工期而省略檢核步驟，結果反而造成更多返工。',
          exampleKo: '공기를 줄이려고 점검 단계를 생략했더니, 결과는 오히려 더 많은 재작업을 불렀다.'
        }
      ],
      pairs: [
        {
          label: '卻 vs 反而',
          aZh: '他原本想節省時間，卻忘了帶關鍵資料。',
          aKo: '시간을 아끼려 했지만 핵심 자료를 빼먹었다. (단순 엇갈림)',
          bZh: '他原本想節省時間，反而多花了兩倍工夫。',
          bKo: '시간을 아끼려 했는데 오히려 두 배나 더 걸렸다. (기대와 정반대 역전)'
        },
        {
          label: '卻 vs 然而',
          aZh: '計畫看似周全，執行時卻屢屢受阻。',
          aKo: '문장 내부 주어 뒤에서 가볍게 꺾는다.',
          bZh: '計畫看似周全；然而，實際資源遠遠不足。',
          bKo: '절 첫머리에서 호흡을 끊고 문장 전체의 논지를 전환한다.'
        }
      ],
      aliases: {
        '但是': '然而',
        '但': '然而',
        '不過': '然而',
        '可是': '然而',
        '反之': '反而',
        '則': '卻'
      },
      practiceStages: [
        { stageId: 'academic-tower-turn-01-que', labelKo: '학술탑 1-1 · 卻', words: ['卻'] },
        { stageId: 'academic-tower-turn-02-raner', labelKo: '학술탑 1-2 · 然而', words: ['然而'] },
        { stageId: 'academic-tower-turn-04-faner', labelKo: '학술탑 1-4 · 反而', words: ['反而'] },
        { stageId: 'academic-tower-turn-05-synthesis', labelKo: '학술탑 1-5 · 종합', words: ['卻', '然而', '反而'] }
      ]
    },
    {
      id: 'conf-expectation',
      titleKo: '예상과 의외',
      axisKo: '예상 적중 · 뜻밖의 이탈',
      glyphSign: 'guoran',
      items: [
        {
          word: '果然',
          pron: 'ㄍㄨㄛˇㄖㄢˊ',
          meaningKo: '과연, 예상대로',
          sign: 'guoran',
          axisKo: '미리 짐작한 결과가 그대로 맞음',
          imageKo: '점선으로 그려 둔 예상이 실제 결과 과녁에 정확히 꽂힌다.',
          exampleZh: '氣象站清晨發布強風特報，到了午後果然風勢大作。',
          exampleKo: '기상청이 새벽에 강풍 특보를 냈는데, 오후가 되자 과연 바람이 거세졌다.'
        },
        {
          word: '竟然',
          pron: 'ㄐㄧㄥˋㄖㄢˊ',
          meaningKo: '뜻밖에도, 설마 ~하다니',
          sign: 'jingran',
          axisKo: '예상을 크게 벗어난 결과에 대한 놀람',
          imageKo: '예상 궤도를 훌쩍 벗어나 뜻밖의 지점에 떨어져 놀라움을 남긴다.',
          exampleZh: '這段路平時很少積水，沒想到昨晚一場陣雨竟然淹過路面。',
          exampleKo: '이 구간은 평소 물이 잘 고이지 않는데, 어젯밤 소나기에 뜻밖에도 노면이 잠겼다.'
        },
        {
          word: '居然',
          pron: 'ㄐㄩㄖㄢˊ',
          meaningKo: '뜻밖에도, 의외로',
          sign: 'jingran',
          axisKo: '예상 이탈 · 竟然과 대부분 호환 (약간 더 구어·감정적)',
          imageKo: '竟然과 같은 예상 이탈이지만, 화자의 어이없음·감탄이 조금 더 묻어난다.',
          exampleZh: '這份十年前遺失的手稿，前幾天居然在舊書攤裡被人找到。',
          exampleKo: '10년 전에 잃어버린 이 원고가 며칠 전 뜻밖에도 헌책방에서 발견됐다.'
        }
      ],
      pairs: [
        {
          label: '果然 vs 竟然',
          aZh: '大家早就擔心橋面撐不住，大雨過後果然出現裂縫。',
          aKo: '미리 걱정하던 대로 균열이 생겼다. (예상 일치)',
          bZh: '這座橋上個月才剛整修完，大雨過後竟然出現裂縫。',
          bKo: '지난달 막 보수했는데 뜻밖에도 균열이 생겼다. (예상 이탈)'
        },
        {
          label: '竟然 ↔ 居然',
          aZh: '這麼複雜的程序，他只看一遍竟然就記住了。',
          aKo: '문어·보고문에서도 자연스럽게 쓰이는 예상 이탈.',
          bZh: '這麼複雜的程序，他只看一遍居然就記住了。',
          bKo: '의미는 거의 같고 호환 가능. 말투가 조금 더 생생하다.'
        }
      ],
      practiceStages: [
        { stageId: 'academic-tower-turn-03-expectation', labelKo: '학술탑 1-3 · 果然 · 竟然', words: ['果然', '竟然', '居然'] }
      ]
    },
    {
      id: 'conf-premise-fork',
      titleKo: '전제 · 조건 · 분기',
      axisKo: '기정 사실 · 가정 · 대안 분기 · 순서',
      glyphSign: 'jiran',
      items: [
        {
          word: '既然',
          pron: 'ㄐㄧˋㄖㄢˊ',
          meaningKo: '이미 ~인 바에야, ~한 이상',
          sign: 'jiran',
          axisKo: '이미 확정된 사실을 바닥으로 삼아 뒤 결정을 이끌어냄',
          imageKo: '단단한 기정 사실 바닥을 딛고 그러니 이렇게 하자고 밀어준다.',
          exampleZh: '既然各部門都已確認時程，我們就按原定方案啟動前置作業。',
          exampleKo: '각 부서가 이미 일정을 확인한 이상, 원래 안대로 사전 작업을 시작하자.'
        },
        {
          word: '如果',
          pron: 'ㄖㄨˊㄍㄨㄛˇ',
          meaningKo: '만약 ~라면',
          sign: 'ruguo',
          axisKo: '아직 일어나지 않은 조건을 가정',
          imageKo: '점선 조건문을 세워 두고, 이 문이 열릴 때의 결과를 가늠한다.',
          exampleZh: '如果明天清晨濃霧仍未散去，首班渡輪將順延一小時發船。',
          exampleKo: '만약 내일 새벽에도 짙은 안개가 걷히지 않으면 첫 배는 한 시간 늦춰진다.'
        },
        {
          word: '不然',
          pron: 'ㄅㄨˋㄖㄢˊ',
          meaningKo: '그렇지 않으면',
          sign: 'buran',
          axisKo: '앞 조치를 따르지 않을 때 갈라지는 결과 (구어·일상)',
          imageKo: '앞길을 벗어나는 순간 아래 갈래로 빠져 다른 결과가 열린다.',
          exampleZh: '趁天色還亮先把帳篷固定好，不然入夜後風一大就不好處理了。',
          exampleKo: '아직 밝을 때 텐트를 고정해 두자. 안 그러면 밤에 바람이 세질 때 손쓰기 어렵다.'
        },
        {
          word: '否則',
          pron: 'ㄈㄡˇㄗㄜˊ',
          meaningKo: '그렇지 않으면',
          sign: 'buran',
          axisKo: '앞 조건을 어길 때의 분기 (서면·공고·규정)',
          imageKo: '不然과 같은 분기 표지판이지만, 공고·보고서의 공식 문체에 쓰인다.',
          exampleZh: '申請人須於截止日前補齊證明文件，否則將視同放棄資格。',
          exampleKo: '신청자는 마감일 전까지 증빙 서류를 보완해야 하며, 그렇지 않으면 자격 포기로 간주된다.'
        },
        {
          word: '然後',
          pron: 'ㄖㄢˊㄏㄡˋ',
          meaningKo: '그러고 나서, 그 뒤에',
          sign: 'ranhou',
          axisKo: '분기 없이 1단계 다음 2단계로 이어지는 시간 순서',
          imageKo: '조건을 뒤집지 않고 1단계를 마친 뒤 곧장 다음 단계로 넘어간다.',
          exampleZh: '先將管線內部的殘水排淨，然後再重新接上壓力閥測試。',
          exampleKo: '먼저 배관 안의 남은 물을 완전히 빼고, 그러고 나서 압력 밸브를 다시 연결해 점검한다.'
        }
      ],
      pairs: [
        {
          label: '既然 vs 如果',
          aZh: '既然已經下了大雨，今天就不必勉強上山。',
          aKo: '이미 비가 오고 있는 확정 사실을 전제로 결론을 내린다.',
          bZh: '如果明天也下大雨，行程就改成室內參訪。',
          bKo: '아직 확정되지 않은 미래 조건을 가정한다.'
        },
        {
          label: '不然 / 否則 vs 然後',
          aZh: '出發前務必核對清單，否則到了現場會缺東漏西。',
          aKo: '앞 행동을 하지 않을 때 벌어질 다른 갈래를 경고한다.',
          bZh: '出發前先核對清單，然後把備用電池放進側袋。',
          bKo: '앞 행동을 마친 뒤 이어지는 다음 순서를 잇는다.'
        }
      ],
      aliases: {
        '若': '如果',
        '假如': '如果',
        '假使': '如果',
        '一旦': '如果',
        '只要': '如果',
        '除非': '否則',
        '接著': '然後',
        '隨後': '然後',
        '於是': '然後'
      },
      practiceStages: [
        { stageId: 'academic-tower-turn-03a-ran-family', labelKo: '학술탑 2-2 · 既然 · 不然', words: ['既然', '不然', '否則', '如果', '然後'] }
      ]
    },
    {
      id: 'conf-concession',
      titleKo: '양보와 지속',
      axisKo: '가치 저울질 · 사실 양보 · 극한 가정 · 불변 지속',
      glyphSign: 'guran',
      items: [
        {
          word: '固然',
          pron: 'ㄍㄨˋㄖㄢˊ',
          meaningKo: '물론 ~하지만, ~인 점은 인정하지만',
          sign: 'guran',
          axisKo: '장점·타당성을 먼저 인정하고 더 무거운 한계로 넘김',
          imageKo: '왼쪽 접시에 장점을 올린 뒤, 오른쪽의 더 무거운 한계 쪽으로 저울을 기울인다.',
          exampleZh: '延長營業時間固然能吸引晚歸的顧客，但人力成本與輪班負擔也會同步增加。',
          exampleKo: '영업시간을 늘리면 늦게 귀가하는 손님을 끌 수 있는 점은 맞지만, 인건비와 교대 부담도 함께 커진다.'
        },
        {
          word: '雖然',
          pron: 'ㄙㄨㄟㄖㄢˊ',
          meaningKo: '비록 ~이지만',
          sign: 'suiran',
          axisKo: '이미 있는 사실을 인정하고 뒤의 다른 사실로 연결',
          imageKo: '앞의 사실 바위를 지우지 않고 위로 부드럽게 넘어 뒤 결론으로 잇는다.',
          exampleZh: '這棟老屋的外牆雖然略顯斑駁，裡頭的木構樑柱卻保養得相當完整。',
          exampleKo: '이 오래된 집 외벽은 비록 다소 낡았지만, 안쪽 목조 기둥과 들보는 매우 온전하다.'
        },
        {
          word: '縱然',
          pron: 'ㄗㄨㄥˋㄖㄢˊ',
          meaningKo: '설령 ~한다 해도',
          sign: 'zongran',
          axisKo: '극한·가상 조건을 최대로 밀어도 뒤 결론은 불변',
          imageKo: '점선 가상 파도가 밀려와도 실선 기둥 뒤의 결론은 흔들리지 않는다.',
          exampleZh: '縱然明天的審議仍會面對不少反對意見，這份調查報告還是必須如實公開。',
          exampleKo: '설령 내일 심의에서 적지 않은 반대에 부딪히더라도, 이 조사 보고서는 사실대로 공개해야 한다.'
        },
        {
          word: '仍然',
          pron: 'ㄖㄥˊㄖㄢˊ',
          meaningKo: '여전히, 변함없이',
          sign: 'yiran',
          axisKo: '시간·상황 변화 속에서도 기존 상태가 유지됨',
          imageKo: '위아래 배경이 바뀌어도 가운데 흐름 한 줄기는 끊기지 않고 이어진다.',
          exampleZh: '經過兩輪改道與號誌調整，尖峰時段北側出口仍然經常回堵。',
          exampleKo: '두 차례 우회와 신호 조정을 거쳤지만, 혼잡 시간대 북쪽 출구는 여전히 자주 정체된다.'
        },
        {
          word: '依然',
          pron: 'ㄧㄖㄢˊ',
          meaningKo: '여전히, 예전 그대로',
          sign: 'yiran',
          axisKo: '仍然과 대부분 호환 · 세월·여운이 담긴 서면어 감각',
          imageKo: '仍然과 같은 지속 표지판이지만, 긴 시간이 흐른 뒤에도 그대로인 인상에 잘 어울린다.',
          exampleZh: '儘管港口的貨運重心早已轉移，老街上的茶行依然沿用百年前的焙茶工法。',
          exampleKo: '항구의 화물 중심이 오래전에 옮겨갔지만, 옛 거리의 찻집은 여전히 백 년 전 제다 방식을 지킨다.'
        }
      ],
      pairs: [
        {
          label: '固然 vs 縱然',
          aZh: '線上課程固然省去通勤時間，實際討論的深度仍不如面對面。',
          aKo: '이미 인정하는 현실 장점을 두고, 더 큰 한계 쪽으로 저울을 넘긴다.',
          bZh: '縱然完全免除學費，缺乏練習環境也很難維持學習動能。',
          bKo: '아직 일어나지 않은 극한 조건을 가정해도 결론이 바뀌지 않는다.'
        },
        {
          label: '仍然 ↔ 依然',
          aZh: '這項措施公布三週後，地方上的疑慮仍然沒有消散。',
          aKo: '중립적·객관적으로 상태 지속을 서술한다.',
          bZh: '多年過去，他對這片濕地的記憶依然清晰如昨。',
          bKo: '의미는 호환되며, 시간 경과 속 변함없는 여운에 자연스럽다.'
        }
      ],
      aliases: {
        '儘管': '雖然',
        '即使': '縱然',
        '即便': '縱然',
        '縱使': '縱然',
        '無論': '縱然',
        '不論': '縱然'
      },
      practiceStages: [
        { stageId: 'academic-tower-turn-03d-concession', labelKo: '학술탑 2-1 · 固然 · 雖然 · 縱然 · 依然', words: ['固然', '雖然', '縱然', '依然'] },
        { stageId: 'academic-tower-turn-03b-ran-village', labelKo: '학술탑 2-3 · 옛 지도 (仍然 · 固然)', words: ['仍然', '固然'] }
      ]
    },
    {
      id: 'conf-epistemic',
      titleKo: '추론 · 필연 · 확신 · 제한',
      axisKo: '단서 추론 · 인과 필연 · 화자 당연시 · 부분 반박',
      glyphSign: 'xianran',
      items: [
        {
          word: '顯然',
          pron: 'ㄒㄧㄢˇㄖㄢˊ',
          meaningKo: '분명히, 명백히 (보아하니)',
          sign: 'xianran',
          axisKo: '눈앞 단서를 근거로 끌어낸 명백한 추론',
          imageKo: '단서에서 빛이 비춰져 숨어 있던 결론의 윤곽이 분명히 드러난다.',
          exampleZh: '現場不但找不到任何維修紀錄，連備料清單也空白，顯然長期缺乏巡檢。',
          exampleKo: '현장에 수리 기록이 전혀 없을 뿐더러 예비 부품 목록도 비어 있으니, 분명 오랫동안 점검이 빠진 셈이다.'
        },
        {
          word: '必然',
          pron: 'ㄅㄧˋㄖㄢˊ',
          meaningKo: '반드시, 필연적으로',
          sign: 'biran',
          axisKo: '구조·조건상 피할 수 없는 인과 귀결',
          imageKo: '조건 문이 열리는 순간 경사로를 따라 예외 없이 굴러가는 필연 궤도다.',
          exampleZh: '若只追求單季產量而忽略設備保養，停機故障必然會在高峰期集中爆發。',
          exampleKo: '분기 생산량만 쫓아 설비 정비를 소홀히 하면, 가동 중단은 필연적으로 성수기에 몰려 터진다.'
        },
        {
          word: '當然',
          pron: 'ㄉㄤㄖㄢˊ',
          meaningKo: '당연히, 물론',
          sign: 'dangran',
          axisKo: '화자 관점에서 의심 없이 당연시하는 태도',
          imageKo: '화자 말풍선 안에서는 당연하지만, 바깥의 객관 검증과는 분리되어 있다.',
          exampleZh: '外地訪客總認為這裡的早市當然每天開張，卻不知道每逢農曆初一都會休市。',
          exampleKo: '외지 방문객은 이곳 아침 시장이 당연히 매일 연다고 여기지만, 음력 초하루마다 쉰다는 걸 모른다.'
        },
        {
          word: '不盡然',
          pron: 'ㄅㄨˊㄐㄧㄣˋㄖㄢˊ',
          meaningKo: '반드시 그렇지만은 않다',
          sign: 'bujinran',
          axisKo: '100% 단정에서 반례 한 조각만 떼어내는 부분 반박',
          imageKo: '전체를 다 뒤집지 않고 100% 원에서 예외 조각 하나만 떼어낸다.',
          exampleZh: '許多人以為地段越熱鬧越容易留住熟客，但從近年的經營數據來看其實不盡然。',
          exampleKo: '많은 이들이 번화가일수록 단골을 붙잡기 쉽다고 여기지만, 최근 운영 데이터를 보면 꼭 그렇지만은 않다.'
        }
      ],
      pairs: [
        {
          label: '顯然 vs 必然',
          aZh: '兩份提案在關鍵數字上完全一致，顯然事前已經協調過。',
          aKo: '눈앞의 흔적·증거를 보고 과거/현재 상태를 추론한다.',
          bZh: '若兩邊各自修改卻不同步版本，後續對帳必然出錯。',
          bKo: '조건이 성립하면 앞으로 피할 수 없이 벌어질 인과를 말한다.'
        },
        {
          label: '當然 vs 不盡然',
          aZh: '事前通知當然有助於減少現場混亂。',
          aKo: '화자가 당연하다고 인정·전제하는 태도.',
          bZh: '但通知發出後是否人人都能及時看到，卻不盡然。',
          bKo: '전면 부정이 아니라 예외가 있음을 짚어 100% 단정을 누그러뜨린다.'
        }
      ],
      practiceStages: [
        { stageId: 'academic-tower-turn-03c-epistemic', labelKo: '학술탑 4-1 · 顯然 · 必然 · 當然 · 不盡然', words: ['顯然', '必然', '當然', '不盡然'] }
      ]
    },
    {
      id: 'conf-er-family',
      titleKo: '첨가 · 정정 · 한정 · 진전',
      axisKo: '더함 · 교체 · 끝맺음 · 인과 · 수단 경유 · 단계 확장',
      glyphSign: 'jiner',
      items: [
        {
          word: '而且',
          pron: 'ㄦˊㄑㄧㄝˇ',
          meaningKo: '게다가, 그리고 또한',
          sign: 'erqie',
          axisKo: '같은 방향의 정보를 한 겹 더 얹는 첨가',
          imageKo: '앞 내용 위에 같은 방향의 근거·특징을 `+`로 덧붙인다.',
          exampleZh: '這套折疊棚架不僅重量輕，而且單人十分鐘內就能完成搭設。',
          exampleKo: '이 접이식 천막은 무게가 가벼울 뿐 아니라, 혼자서도 10분 안에 설치할 수 있다.'
        },
        {
          word: '而是',
          pron: 'ㄦˊㄕˋ',
          meaningKo: '~가 아니라 (바로) ~이다',
          sign: 'ershi',
          axisKo: '앞의 아닌 후보를 지우고 뒤의 진짜 원인으로 정정',
          imageKo: '不是 A를 사선으로 지우고, 화살표를 꺾어 진짜 답인 B에 꽂는다.',
          exampleZh: '這次延誤並不是因為材料短缺，而是交接名單漏記了北區倉庫。',
          exampleKo: '이번 지연은 자재 부족 때문이 아니라, 인수인계 명단에 북구 창고가 빠졌기 때문이다.'
        },
        {
          word: '而已',
          pron: 'ㄦˊㄧˇ',
          meaningKo: '~일 뿐이다',
          sign: 'eryi',
          axisKo: '문장 끝에서 범위를 여기까지로 닫는 한정',
          imageKo: '그 이상 확대 해석하지 않도록 문장 끝에 닫는 괄호 `]`를 세운다.',
          exampleZh: '今天這場簡報只是先對齊基本方向而已，細部預算還要等下週再議。',
          exampleKo: '오늘 브리핑은 기본 방향만 먼저 맞추는 것일 뿐이고, 세부 예산은 다음 주에 다시 논의한다.'
        },
        {
          word: '因而',
          pron: 'ㄧㄣㄦˊ',
          meaningKo: '그로 인해, 그래서',
          sign: 'yiner',
          axisKo: '앞 원인을 받아 뒤 결과 앞에 붙는 인과 (因為와 반대 자리)',
          imageKo: '因為는 원인 앞에 붙어 이유를 열지만, 因而는 앞 원인을 받아 결과 앞에 붙어 뒤 결과로 밀어 보낸다(所以·因此의 서면어 결).',
          exampleZh: '山區連日豪雨沖斷了支線電纜，附近三個聚落因而暫時停電。',
          exampleKo: '산간 지역에 연일 폭우가 쏟아져 지선 전선이 끊겼고, 인근 세 마을이 그로 인해 일시 정전됐다.'
        },
        {
          word: '從而',
          pron: 'ㄘㄨㄥˊㄦˊ',
          meaningKo: '그로써, 그것을 통해',
          sign: 'conger',
          axisKo: '앞 조치·수단을 거쳐 뒤의 목표/결과에 도달',
          imageKo: '앞 행동을 관문처럼 통과해 자연스레 뒤 성과에 닿는다.',
          exampleZh: '圖書館重新規劃了動線與照明，從而大幅提升了自修區的實際使用率。',
          exampleKo: '도서관이 동선과 조명을 새로 짜서, 그로써 열람실 실제 이용률을 크게 높였다.'
        },
        {
          word: '進而',
          pron: 'ㄐㄧㄣˋㄦˊ',
          meaningKo: '더 나아가, 한 걸음 더 나아가',
          sign: 'jiner',
          axisKo: '1차 단계에서 멈추지 않고 한 계단 더 확장',
          imageKo: '첫 계단을 밟은 뒤 거기서 끝내지 않고 더 넓은 다음 계단으로 올라선다.',
          exampleZh: '團隊先在單一門市試行減塑包裝，進而將經驗推廣到全台據點。',
          exampleKo: '팀은 먼저 단일 매장에서 플라스틱 감축 포장을 시험했고, 더 나아가 그 경험을 전국 지점으로 넓혔다.'
        }
      ],
      pairs: [
        {
          label: '因為(원인 앞) vs 因而(결과 앞)',
          aZh: '因為連日豪雨沖斷電纜，附近三個聚落只好暫時停電。',
          aKo: '因為는 원인 앞에 붙어 이유를 연다.',
          bZh: '連日豪雨沖斷了電纜，附近三個聚落因而暫時停電。',
          bKo: '因而는 앞 원인을 받아 결과 앞에 붙는다(所以·因此의 서면어 결).'
        },
        {
          label: '因而 vs 從而 vs 進而',
          aZh: '原料價格大漲，許多小廠因而縮減產線。',
          aKo: '원인이 결과를 바로 낳는다. (직접 인과)',
          bZh: '團隊公開了原料履歷，從而贏得消費者的信任，進而拓展海外通路。',
          bKo: '수단을 거쳐 신뢰를 얻고(從而), 한 단계 더 해외로 확장한다(進而).'
        },
        {
          label: '而且 vs 而是',
          aZh: '這份資料不但完整，而且附上了原始來源。',
          aKo: '앞과 뒤가 둘 다 맞고, 뒤에 하나를 더한다.',
          bZh: '問題不在資料太少，而是關鍵指標沒有統一標準。',
          bKo: '앞을 부정하고 뒤로 정정한다.'
        }
      ],
      aliases: {
        '並且': '而且',
        '除此之外': '而且',
        '另外': '而且',
        '再者': '而且',
        '不但': '而且',
        '不僅': '而且',
        '甚至': '進而',
        '況且': '而且',
        '何況': '而且',
        '所以': '因而',
        '由於': '因而',
        '因為': '因而'
      },
      practiceStages: [
        { stageId: 'academic-tower-turn-04b-er-progression', labelKo: '학술탑 3-1 · 원인·방법·진전', words: ['因而', '從而', '進而'] },
        { stageId: 'academic-tower-turn-04a-er-family', labelKo: '학술탑 3-2 · 비가 그친 물길', words: ['而且', '而是', '而已', '因而', '從而', '進而'] }
      ]
    },
    {
      id: 'conf-reference',
      titleKo: '서면어 지시와 관점',
      axisKo: '작성 주체 · 앞선 대상 · 그것의 일부 · 앞 내용 전체 · 결론',
      glyphSign: 'gai',
      items: [
        {
          word: '本',
          pron: 'ㄅㄣˇ',
          meaningKo: '이, 본~(문서·기관 자신)',
          sign: 'ben',
          axisKo: '문서를 쓰는 바로 이곳·우리 쪽을 가리킴',
          imageKo: '작성 주체가 서 있는 바로 자기 자리 위에 동심원을 그린다.',
          exampleZh: '本館將於下週一進行館藏盤點，當日暫停對外開放。',
          exampleKo: '본 도서관은 다음 주 월요일 장서 점검을 진행하며, 당일 외부 개방을 중단한다.'
        },
        {
          word: '該',
          pron: 'ㄍㄞ',
          meaningKo: '해당, 앞서 말한 그',
          sign: 'gai',
          axisKo: '바로 앞 문장에서 언급한 특정 대상을 다시 집어 가리킴',
          imageKo: '점선 화살표가 뒤에서 앞으로 되돌아가 앞서 나온 명사 하나를 콕 집는다.',
          exampleZh: '調查小組已訪談北區倉庫負責人，該負責人表示當晚並未收到出貨單。',
          exampleKo: '조사팀이 북구 창고 책임자를 면담했는데, 해당 책임자는 그날 밤 출고표를 받지 못했다고 밝혔다.'
        },
        {
          word: '其',
          pron: 'ㄑㄧˊ',
          meaningKo: '그, 그것의',
          sign: 'qi',
          axisKo: '앞선 대상의 일부·속성·범위를 가리킴 (其中 · 其實 · 其次)',
          imageKo: '앞선 전체 대상에서 한 조각이나 속성을 떼어내 가리킨다.',
          exampleZh: '這次共徵集了四十件設計草案，其中有六件已進入最終評選。',
          exampleKo: '이번에 설계 초안 40건이 모였으며, 그중 6건이 최종 심사에 올라갔다.'
        },
        {
          word: '此',
          pron: 'ㄘˇ',
          meaningKo: '이, 이 일(앞 내용 전체)',
          sign: 'ci',
          axisKo: '바로 앞의 문장·사건 전체를 하나로 묶어 받음 (因此 · 此外 · 對此)',
          imageKo: '앞 문장 전체를 괄호로 감싸 한 덩어리로 만든 뒤 다음 판단으로 넘긴다.',
          exampleZh: '新路線縮短了近一半的轉乘時間，對此多數通勤族都表示滿意。',
          exampleKo: '새 노선이 환승 시간을 절반 가까이 줄였고, 이에 대해 대다수 통근객이 만족을 표했다.'
        },
        {
          word: '因此',
          pron: 'ㄧㄣㄘˇ',
          meaningKo: '그러므로, 따라서',
          sign: 'yinci',
          axisKo: '앞에서 설명한 사정을 근거로 결과나 결론을 이어 줌',
          imageKo: '앞 문장을 감싼 괄호에서 결론을 향해 화살표가 뻗는다.',
          exampleZh: '不少居民反映平日下班後已趕不上圖書館的開放時間，因此館方決定每週三延長開放至晚上九點。',
          exampleKo: '평일 퇴근 후에는 도서관이 이미 문을 닫는다는 주민 의견이 많아, 도서관은 매주 수요일 밤 9시까지 운영하기로 했다.'
        }
      ],
      pairs: [
        {
          label: '本 vs 該',
          aZh: '本會議所已派員前往北口勘查。',
          aKo: '공고를 쓰고 있는 바로 우리 기관(작성 주체)을 가리킨다.',
          bZh: '該會議所昨日發布的公告尚未更新。',
          bKo: '앞 문장에서 언급한 그 회의소를 제3자처럼 다시 가리킨다.'
        },
        {
          label: '其中(其) vs 此外(此)',
          aZh: '報告列出了五項風險，其中兩項最急迫。',
          aKo: '앞에 나온 집합의 일부를 집어낸다.',
          bZh: '報告列出了五項風險；此外，也附上了備援方案。',
          bKo: '앞 내용 전체를 한 덩어리로 묶고 그 바깥에 하나를 더한다.'
        },
        {
          label: '對此 vs 因此',
          aZh: '班次減少了，對此，乘客有不同的看法。',
          aKo: '배차가 줄어든 일에 대한 승객들의 의견을 소개한다.',
          bZh: '班次減少了，因此，乘客得提早出門。',
          bKo: '배차가 줄어든 결과 승객들이 일찍 나서야 한다.'
        }
      ],
      aliases: {
        '其中': '其',
        '其次': '其'
      },
      practiceStages: [
        { stageId: 'council-stage-01-minutes', labelKo: '2장 회의소 · 該 · 本', words: ['本', '該', '其', '此'] },
        { stageId: 'council-stage-02-joint', labelKo: '2장 회의소 02 · 其 · 此 · 因此', words: ['其', '此', '因此'] }
      ]
    },
    {
      id: 'conf-path-boundary',
      titleKo: '경로와 경계',
      axisKo: '관통 · 경유 · 안으로 · 바깥으로',
      glyphSign: 'tongguo',
      items: [
        {
          word: '通過',
          pron: 'ㄊㄨㄥㄍㄨㄛˋ',
          meaningKo: '통과하다, 지나가다',
          sign: 'tongguo',
          axisKo: '구간·관문·심사를 한쪽에서 반대편까지 끝까지 지남',
          imageKo: '영역 안을 가로질러 반대편 출구까지 빠져나가는 관통선이다.',
          exampleZh: '重型車輛須先通過載重檢驗，才能駛上這座跨河大橋。',
          exampleKo: '대형 차량은 먼저 하중 검사를 통과해야 이 강을 건너는 다리에 올라설 수 있다.'
        },
        {
          word: '經由',
          pron: 'ㄐㄧㄥㄧㄡˊ',
          meaningKo: '~을 경유하다, ~을 거쳐',
          sign: 'jingyou',
          axisKo: '전체 경로에서 거쳐 가는 중간 지점·경로에 초점',
          imageKo: '출발지에서 목적지로 향하는 선이 중간 경유 핀 하나를 찍고 이어진다.',
          exampleZh: '由於山路施工封閉，公車暫時改道經由河岸道路前往車站。',
          exampleKo: '산길 공사로 통제되어 버스가 임시로 강변 도로를 경유해 역으로 간다.'
        },
        {
          word: '進入',
          pron: 'ㄐㄧㄣˋㄖㄨˋ',
          meaningKo: '들어가다, 진입하다',
          sign: 'jinru',
          axisKo: '경계선 바깥에서 안쪽 영역·단계로 들어섬',
          imageKo: '바깥에서 경계선을 넘어 안쪽 공간으로 들어가는 화살표다.',
          exampleZh: '這項法案在委員會討論三週後，本週正式進入逐條審查階段。',
          exampleKo: '이 법안은 위원회에서 3주간 논의된 뒤, 이번 주 정식으로 축조 심사 단계에 들어갔다.'
        },
        {
          word: '退出',
          pron: 'ㄊㄨㄟˋㄔㄨ',
          meaningKo: '물러나다, 빠져나오다, 탈퇴하다',
          sign: 'tuichu',
          axisKo: '안쪽 영역·조직·역할에서 경계 바깥으로 나옴',
          imageKo: '머물던 안쪽 영역에서 경계선 바깥으로 빠져나오는 화살표다.',
          exampleZh: '因長期虧損加上人手不足，這家老字號商行最終決定退出聯營計畫。',
          exampleKo: '장기 적자와 인력 부족 탓에 이 오래된 상점은 결국 공동 운영 계획에서 빠지기로 했다.'
        }
      ],
      pairs: [
        {
          label: '通過 vs 經由',
          aZh: '列車通過隧道後，視野立刻開闊起來。',
          aKo: '터널 구간을 끝까지 관통해 빠져나온 사건에 초점.',
          bZh: '這班列車將經由台中前往高雄。',
          bKo: '목적지로 가는 길에 어느 지점을 거치는지에 초점.'
        },
        {
          label: '通過 vs 進入',
          aZh: '申請案已經通過初審。',
          aKo: '심사 관문을 무사히 넘어섰음을 말한다.',
          bZh: '申請案已經進入複審。',
          bKo: '다음 단계의 영역 안으로 들어섰음을 말한다.'
        }
      ],
      practiceStages: [
        { stageId: 'stage-3', labelKo: '숲길 · 通過', words: ['通過'] },
        { stageId: 'gate-stage-1', labelKo: '길목 1 · 進入 · 退出', words: ['進入', '退出'] },
        { stageId: 'gate-stage-3', labelKo: '길목 3 · 經由', words: ['經由'] }
      ]
    },
    {
      id: 'conf-notice-limit',
      titleKo: '시점 · 임시 · 제한',
      axisKo: '현재 상황 · 한동안 이어지는 조치 · 허용 범위',
      glyphSign: 'xianzhi',
      items: [
        {
          word: '目前',
          pron: 'ㄇㄨˋㄑㄧㄢˊ',
          meaningKo: '현재, 지금 시점에',
          sign: 'muqian',
          axisKo: '상황을 살피는 기준 시점이 지금임을 밝힘',
          imageKo: '시간선에서 지금 서 있는 자리에 점을 찍는다.',
          exampleZh: '雖然社區已經提出增設公車站的建議，但目前仍在蒐集居民的意見，尚未決定站牌的位置。',
          exampleKo: '지역 주민들이 버스 정류장 신설을 제안했지만, 아직 주민 의견을 모으는 중이라 정류장 위치는 정해지지 않았다.'
        },
        {
          word: '暫時',
          pron: 'ㄓㄢˋㄕˊ',
          meaningKo: '잠시, 임시로',
          sign: 'zanshi',
          axisKo: '상태나 조치가 한동안 이어짐을 나타냄',
          imageKo: '시간선에서 한동안 이어지는 구간을 표시한다.',
          exampleZh: '由於老街的排水工程尚未完工，原本在廣場擺攤的店家暫時搬到附近的活動中心繼續營業。',
          exampleKo: '옛 거리의 배수 공사가 아직 끝나지 않아 광장에서 장사하던 상인들은 임시로 근처 주민센터로 옮겨 영업을 이어 간다.'
        },
        {
          word: '限制',
          pron: 'ㄒㄧㄢˋㄓˋ',
          meaningKo: '제한하다, 제한',
          sign: 'xianzhi',
          axisKo: '허용되는 대상이나 수량, 활동의 범위를 정함',
          imageKo: '경계선을 그어 허용되는 범위를 표시한다.',
          exampleZh: '為了讓每位參加者都有機會親手操作，主辦單位將每場陶藝工作坊的報名人數限制在十五人以內。',
          exampleKo: '참가자 모두가 직접 실습할 수 있도록 주최 측은 도예 워크숍마다 신청 인원을 15명 이내로 제한했다.'
        }
      ],
      pairs: [
        {
          label: '目前 vs 暫時',
          aZh: '目前，展覽在二樓舉行。',
          aKo: '지금 전시가 열리는 장소를 알려 준다.',
          bZh: '展覽暫時改在二樓舉行。',
          bKo: '한동안 전시 장소를 2층으로 옮겼음을 알려 준다.'
        },
        {
          label: '暫時 vs 限制',
          aZh: '游泳池暫時改為預約制。',
          aKo: '예약제를 한동안 시행한다는 뜻이다.',
          bZh: '游泳池限制每人每天只能預約一次。',
          bKo: '하루에 한 사람당 예약할 수 있는 횟수를 정한다.'
        }
      ],
      practiceStages: [
        { stageId: 'border-stage-01-notice', labelKo: '2장 끝마을 01 · 공고', words: ['目前', '暫時', '限制'] }
      ]
    },
    {
      id: 'conf-order-addition',
      titleKo: '전자 · 후자 · 추가',
      axisKo: '먼저 나온 항목 · 나중에 나온 항목 · 덧붙이는 정보',
      glyphSign: 'qianzhe',
      items: [
        {
          word: '前者',
          pron: 'ㄑㄧㄢˊㄓㄜˇ',
          meaningKo: '전자, 앞의 항목',
          sign: 'qianzhe',
          axisKo: '앞에서 나란히 언급한 두 항목 중 첫 번째를 가리킴',
          imageKo: '나란한 두 칸 중 첫 칸으로 화살표가 돌아간다.',
          exampleZh: '這家書店提供宅配和門市取貨兩種服務，前者雖然需要額外支付運費，卻能省下往返的時間。',
          exampleKo: '이 서점은 택배와 매장 수령 두 가지 서비스를 제공한다. 전자는 배송비를 더 내야 하지만 오가는 시간을 아낄 수 있다.'
        },
        {
          word: '後者',
          pron: 'ㄏㄡˋㄓㄜˇ',
          meaningKo: '후자, 뒤의 항목',
          sign: 'houzhe',
          axisKo: '앞에서 나란히 언급한 두 항목 중 두 번째를 가리킴',
          imageKo: '나란한 두 칸 중 둘째 칸으로 화살표가 돌아간다.',
          exampleZh: '學生可以選擇整理訪談紀錄或製作短片，選擇後者的同學還得事先取得受訪者的拍攝同意。',
          exampleKo: '학생들은 인터뷰 기록 정리와 단편 영상 제작 중 하나를 선택할 수 있다. 후자를 택한 학생은 인터뷰 대상자의 촬영 동의도 미리 받아야 한다.'
        },
        {
          word: '此外',
          pron: 'ㄘˇㄨㄞˋ',
          meaningKo: '이 밖에, 게다가',
          sign: 'ciwai',
          axisKo: '앞에서 소개한 내용에 새로운 정보를 덧붙임',
          imageKo: '앞 내용을 감싼 괄호 바깥에 새 칸을 하나 더 붙인다.',
          exampleZh: '市立美術館每週末都安排免費導覽，此外，為了方便外地遊客安排行程，館方也在網站上提供預約服務。',
          exampleKo: '시립 미술관은 주말마다 무료 해설을 진행한다. 이 밖에 외지 관광객이 일정을 편하게 짤 수 있도록 홈페이지에서 예약도 받는다.'
        }
      ],
      pairs: [
        {
          label: '前者 vs 後者',
          aZh: '可選擇紙本或電子票券，前者須到櫃檯領取。',
          aKo: '먼저 나온 종이 입장권을 창구에서 받아야 한다.',
          bZh: '可選擇紙本或電子票券，後者可直接用手機出示。',
          bKo: '뒤에 나온 전자 입장권은 휴대폰으로 바로 보여 줄 수 있다.'
        },
        {
          label: '後者 vs 此外',
          aZh: '課程分為講座和實習，後者須事先報名。',
          aKo: '두 번째 과정인 실습에 사전 신청이 필요하다.',
          bZh: '課程分為講座和實習，此外，還有一場座談會。',
          bKo: '두 과정에 더해 좌담회도 열린다는 정보를 덧붙인다.'
        }
      ],
      practiceStages: [
        { stageId: 'border-stage-02-departure', labelKo: '2장 끝마을 02 · 출발', words: ['前者', '後者', '此外'] }
      ]
    }
  ];

  /* Horizontal shared-character index: orthogonal to functional sets so learners
     can disambiguate same-character lookalikes (然 / 而 / 서면 지시어) in 1 tap. */
  const CHARACTER_INDEX = [
    {
      char: '然',
      groups: [
        { labelKo: '전환', words: ['然而'] },
        { labelKo: '예상', words: ['果然', '竟然', '居然'] },
        { labelKo: '전제·분기', words: ['既然', '不然'] },
        { labelKo: '양보·지속', words: ['雖然', '固然', '縱然', '仍然', '依然'] },
        { labelKo: '판단', words: ['顯然', '必然', '當然', '不盡然'] }
      ]
    },
    {
      char: '而',
      groups: [
        { labelKo: '전환·역전', words: ['然而', '反而'] },
        { labelKo: '첨가·정정', words: ['而且', '而是', '而已'] },
        { labelKo: '인과·진전', words: ['因而', '從而', '進而'] }
      ]
    },
    {
      char: '지시',
      groups: [
        { labelKo: '서면어', words: ['本', '該', '其', '此', '因此'] }
      ]
    }
  ];

  const byId = new Map(SETS.map(set => [set.id, set]));
  const directWordMap = new Map();
  const aliasWordMap = new Map();

  for (const set of SETS) {
    for (const item of set.items) {
      if (!directWordMap.has(item.word)) directWordMap.set(item.word, { setId: set.id, word: item.word, exact: true });
    }
    if (set.aliases) {
      for (const [alias, targetWord] of Object.entries(set.aliases)) {
        if (!aliasWordMap.has(alias)) aliasWordMap.set(alias, { setId: set.id, word: targetWord, exact: false, alias });
      }
    }
  }

  function findPrimaryMatch(surface) {
    const key = String(surface || '').trim();
    if (!key) return null;
    return directWordMap.get(key) || aliasWordMap.get(key) || null;
  }

  globalThis.LexiconConfusion = Object.freeze({
    SETS,
    CHARACTER_INDEX,
    setById: id => byId.get(id) || null,
    findPrimaryMatch
  });
})();
