'use strict';

/* Step 1 Pilot (v0.3): B2+ Forward-Reading Architecture
   Pure state model; isolated from main game storage and tower-reading-p1-test. */
const buildPilotStudies = function buildPilotStudies() {
  const opt = (id, textZh, feedbackKo = '') => ({ id, textZh, feedbackKo });
  const gloss = (word, pron, meaningKo, inferHintKo = '') => ({ word, pron, meaningKo, inferHintKo });

  return [
    {
      id: 'floor2-concession',
      floorLabel: '2층 핵심',
      title: '양보와 지속',
      zh: '固然 · 雖然 · 縱然 · 依然',
      summary: '긴 양보절을 머리에 들고 버티며, 바뀌는 사실과 유지되는 결론을 중국어 흐름 그대로 읽는다.',
      tasks: [
        {
          id: 'f2-lab-concession',
          kind: 'contrast-lab',
          title: '어디서 갈리는가 · 固然 vs 雖然 vs 縱然',
          intro: '같은 세 물줄기 마을 기록에서 표지어를 바꿀 때, 앞 절의 사실 성격과 뒤를 꺾는 강도가 어떻게 달라지는지 비교해 봐.',
          variants: [
            {
              id: 'guran',
              label: '固然',
              pron: 'ㄍㄨˋ ㄖㄢˊ',
              meaning: '물론 ~이기는 하지만 (앞 가치를 인정하고 한계를 짚음)',
              sentence: '這份舊圖固然把早年三溪鎮的幾條主要水道都標得很清楚，但經過這幾年的改建，有些支流早就改道了。',
              markers: ['固然', '但'],
              axes: [
                { label: '앞 절의 성격', value: '이미 인정하는 장점·타당성' },
                { label: '뒤를 여는 힘', value: '논설적 반전 · "그것만으로는 부족하다"' },
                { label: '대표 호응', value: '固然 … 但 / 不過 / 然而 …', wide: true }
              ],
              note: '固然은 보통 앞의 장점이나 타당한 면을 먼저 인정하고, 뒤에 더 중요한 한계·변화를 덧붙일 때 자연스럽다.',
              glosses: [
                gloss('改建', 'ㄍㄞˇ ㄐㄧㄢˋ', '개조·재건축', '改(고치다) + 建(짓다) — 물길과 시설을 새로 고친 맥락'),
                gloss('支流', 'ㄓ ㄌㄧㄡˊ', '지류, 갈래 물줄기', '主要水道(주 수로)와 대비되는 작은 갈래'),
                gloss('改道', 'ㄍㄞˇ ㄉㄠˋ', '물길·경로가 바뀌다', '道(길)가 改(바뀌다)')
              ]
            },
            {
              id: 'suiran',
              label: '雖然',
              pron: 'ㄙㄨㄟ ㄖㄢˊ',
              meaning: '비록 ~이지만 (이미 일어난 사실을 중립적으로 양보)',
              sentence: '這份舊圖雖然已經泛黃破損，但圖上標記的幾處舊橋位置，現在仍然能拿來核對。',
              markers: ['雖然', '但', '仍然'],
              axes: [
                { label: '앞 절의 성격', value: '이미 일어난 사실 (장점·결함 모두 가능)' },
                { label: '뒤를 여는 힘', value: '중립적 양보 (구어·서면어 범용)' },
                { label: '대표 호응', value: '雖然 … 但 / 可是 / 仍然 / 還是 …', wide: true }
              ],
              note: '泛黃破損(누렇게 바래고 훼손됨)처럼 불리한 결함을 양보할 때는 固然보다 雖然이 훨씬 자연스럽다.',
              glosses: [
                gloss('泛黃', 'ㄈㄢˋ ㄏㄨㄤˊ', '누렇게 바래다', '오래된 종이(舊圖)가 黃(누런빛)을 띠는 상태'),
                gloss('破損', 'ㄆㄛˋ ㄙㄨㄣˇ', '훼손되다, 낡아 망가지다', '破(찢어지다) + 損(손상되다)'),
                gloss('核對', 'ㄏㄜˊ ㄉㄨㄟˋ', '대조해 확인하다', '지도를 현장과 맞춰 보는 행동')
              ]
            },
            {
              id: 'zongran',
              label: '縱然',
              pron: 'ㄗㄨㄥˋ ㄖㄢˊ',
              meaning: '설령 ~하더라도 (아직 안 일어난 극단적 가정 양보)',
              sentence: '縱然將來鎮上新建了大路，沒人再走這條舊石道，這份早年的地圖也依然值得留存。',
              markers: ['縱然', '也', '依然'],
              axes: [
                { label: '앞 절의 성격', value: '아직 안 일어난 극단적 가정' },
                { label: '뒤를 여는 힘', value: '문어적 · "그렇게 된다 쳐도 결론은 불변"' },
                { label: '대표 호응', value: '縱然 … 也 / 依然 / 仍然 …', wide: true }
              ],
              note: '將來(장차)처럼 아직 일어나지 않은 상황을 가정해도 뒤 결론이 흔들리지 않을 때 쓴다. 이미 확인된 과거 사실에는 보통 雖然을 쓴다.',
              glosses: [
                gloss('依然', 'ㄧ ㄖㄢˊ', '여전히 (문어체 결)', '仍然과 뜻은 같으나 문어체 기록에 잘 어울림'),
                gloss('留存', 'ㄌㄧㄡˊ ㄘㄨㄣˊ', '남겨 보관하다', '留(남기다) + 存(보존하다)')
              ]
            }
          ]
        },
        {
          id: 'f2-forward-guran',
          kind: 'forward-clause',
          prefix: '舊圖上的標記固然能幫我們找出三十年前的水道走向，不過',
          markers: ['固然', '不過'],
          question: '앞의 인정(固然)과 전환(不過)을 받아, 자연스럽게 이어질 중국어 구절은?',
          options: [
            opt('skip-check', '因此我們根本不必親自去現場查看現在的河道。', '앞의 장점만으로 현장 확인을 생략하는 결론이야. 固然…不過… 뒤에는 앞 가치를 인정하되 한계나 주의점을 짚는 내용이 와야 해.'),
            opt('same-dir', '而且它也詳細記錄了當年每一座石橋的建造年份。', '그건 앞의 장점을 같은 방향으로 더 보태는 말(而且)이야. 不過로 방향을 꺾은 뒤에는 달라진 한계가 이어져야 해.'),
            opt('limit-change', '經過幾次大雨沖刷與河岸改建，部分區段的流向恐怕已經跟從前不同了。')
          ],
          answer: 'limit-change',
          result: '옛 지도의 쓸모는 그대로 살려 둔 채, 큰비 침식과 개조로 달라졌을 현재의 한계로 자연스럽게 전환했어.',
          glosses: [
            gloss('走向', 'ㄗㄡˇ ㄒㄧㄤˋ', '뻗어 나간 방향, 추이', '수로가 走(흘러가는) 向(방향)'),
            gloss('沖刷', 'ㄔㄨㄥ ㄕㄨㄚ', '물살에 씻겨 깎이다', '大雨(큰비) 뒤에 강둑이 변하는 원인으로 추론 가능'),
            gloss('恐怕', 'ㄎㄨㄥˇ ㄆㄚˋ', '아마 ~일 것이다 (우려·추측)', '단정이 아니라 가능성을 열어 두는 화자 태도')
          ]
        },
        {
          id: 'f2-forward-zongran',
          kind: 'forward-clause',
          prefix: '縱然這場豪雨讓北邊的舊橋暫時無法讓重車通行，',
          markers: ['縱然'],
          question: '극단적 장애(縱然)를 열어 둔 뒤, 결론이 흔들리지 않고 이어지는 구절은?',
          options: [
            opt('past-collapse', '所以那座舊橋早就從去年開始徹底坍塌了。', '縱然은 이미 오래전부터 확정된 과거 원인을 인과(所以)로 잇는 말이 아니야. 장애를 양보해도 유지되는 결론을 기다려야 해.'),
            opt('still-pass', '村民們也依然能沿著高處的石階步行往來，不至於與外界完全斷聯。'),
            opt('optimistic-cond', '只要等天一晴，所有大型貨車就會立刻照常通過。', '縱然으로 열어 둔 통행 장애와 어긋나는 조건절(只要…就…)이야. 장애에도 불구하고 유지되는 대안이나 태도가 자연스러워.')
          ],
          answer: 'still-pass',
          result: '중량 수레 통행이 막히는 상황을 양보하면서도, 也依然…不至於…로 도보 왕래가 유지된다는 결론을 끝까지 잡았어.',
          glosses: [
            gloss('豪雨', 'ㄏㄠˊ ㄩˇ', '호우, 폭우', '대만 기상·뉴스에서 자주 쓰는 큰비 표현'),
            gloss('不至於', 'ㄅㄨˊ ㄓˋ ㄩˊ', '~하는 지경에까지 이르지는 않다', '극단적 결과를 부정하며 안도·제한을 표시'),
            gloss('斷聯', 'ㄉㄨㄢˋ ㄌㄧㄢˊ', '연락·연결이 끊기다', '斷(끊기다) + 聯(연결)')
          ]
        },
        {
          id: 'f2-scope-yiran',
          kind: 'in-text-scope',
          question: '긴 雖然 절 안에 변화가 두 개 겹쳐 있어. 그 뒤에서 「여전히 이어지는 대상(依然)」을 원문에서 직접 눌러 보자.',
          promptHint: '원문 속 점선 구절을 직접 탭한 뒤 확인해 봐.',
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
          result: '35자짜리 긴 雖然 절 안에 변화 두 개(상인 교체 + 골목 포장)가 들어 있었지만, 但…依然에서 진짜 유지되는 습관을 한 번에 짚어 냈어.',
          glosses: [
            gloss('泥濘', 'ㄋㄧˊ ㄋㄧㄥˋ', '진흙투성이인, 질퍽한', '뒤의 重新鋪上了石板(돌판을 새로 깔았다)에서 옛 길 상태를 추론 가능'),
            gloss('挑著', 'ㄊㄧㄠ ㄓㄜ˙', '어깨에 메고', '농부가 青菜(채소)를 지고 장터로 가는 동작'),
            gloss('農戶', 'ㄋㄨㄥˊ ㄏㄨˋ', '농가, 농민', '農(농사) + 戶(가구)')
          ]
        },
        {
          id: 'f2-reading-final',
          kind: 'reading',
          paragraph: '雖然近幾年鎮外修了比較寬闊的新路，不少商隊改走新路以節省時間，老一輩的車夫依然偏愛河邊那條舊道。新路固然平整好走，但每逢連日豪雨，低窪處容易積水，反而耽誤行程。縱然舊道彎路較多、坡度也陡，只要路基穩固，依然是雨季裡最可靠的選擇。',
          question: '강조 없이 끝까지 읽고, 원문의 논지를 가장 정확하게 담은 중국어 문장을 골라 보자.',
          options: [
            opt('always-new', '新路既然寬闊平整，在任何天氣下都比舊道省時又可靠。', '固然平整好走만 읽고, 연일 호우 때 저지대 침수(低窪處積水)로 오히려 지체된다는 但…反而… 전환을 놓쳤어.'),
            opt('balanced', '新路平時固然省時好走，但遇豪雨容易積水；舊道雖多彎坡，雨季裡依然較為可靠。'),
            opt('old-closed', '因為舊道已經沒有人使用，鎮上打算只在雨季才臨時開放舊道。', '노련한 수레꾼들은 지금도 依然偏愛하고 있어. 폐쇄나 임시 개방은 원문에 없는 내용이야.')
          ],
          answer: 'balanced',
          result: '雖然…依然, 固然…但…反而, 縱然…依然 세 겹의 양보·역전·지속을 되돌아가지 않고 한 호흡으로 읽어 냈어.',
          glosses: [
            gloss('低窪', 'ㄉㄧ ㄨㄚ', '저지대, 움푹 패어 낮은 곳', '뒤의 容易積水(물이 고이기 쉽다)로 뜻 추론 가능'),
            gloss('耽誤', 'ㄉㄢ ㄨˋ', '지체시키다, 늦추다', '節省時間(시간 절약)과 反而로 맞서는 반대 결과'),
            gloss('坡度也陡', 'ㄆㄛ ㄉㄨˋ ㄧㄝˇ ㄉㄡˇ', '경사도 가파르다', '彎路較多(굽은 길 많음)와 나란히 놓인 험한 길 조건'),
            gloss('路基穩固', 'ㄌㄨˋ ㄐㄧ ㄨㄣˇ ㄍㄨˋ', '노반(길바닥 기초)이 튼튼하다', '비 올 때 신뢰할 수 있는 조건')
          ]
        }
      ]
    },
    {
      id: 'floor4-judgment',
      floorLabel: '4층 핵심',
      title: '근거 · 필연 · 확신',
      zh: '顯然 · 必然 · 當然 · 不盡然',
      summary: '같은 현장 단서 위에서 「추론 · 인과 필연 · 화자 확신 · 부분 반박」의 경계를 직독직해로 가른다.',
      tasks: [
        {
          id: 'f4-lab-epistemic',
          kind: 'contrast-lab',
          title: '같은 단서, 다른 판단 · 顯然 vs 必然 vs 當然',
          intro: '모두 화자의 강한 판단처럼 보이지만, 근거에서 추론하는지(顯然)·인과상 피할 수 없는지(必然)·당연시하는지(當然) 작동 지점이 다르다.',
          variants: [
            {
              id: 'xianran',
              label: '顯然',
              pron: 'ㄒㄧㄢˇ ㄖㄢˊ',
              meaning: '명백히, 분명히 (눈앞 단서에서 도출한 추론)',
              sentence: '這片石壁的苔蘚已經乾透，高處卻還卡著新鮮草葉。顯然，前天夜裡的水位一度漲得非常高。',
              markers: ['卻', '顯然'],
              axes: [
                { label: '판단의 출발점', value: '이미 드러난 눈앞 단서·흔적' },
                { label: '시간·방향', value: '단서 → 과거·현재 상태 추론' },
                { label: '독해 주의점', value: '강한 추론일 뿐, 직접 목격한 관찰 사실과는 분리해서 읽는다.', wide: true }
              ],
              note: '앞에 구체적인 근거(乾透한 이끼 + 높은 곳의 새 풀잎)가 깔리고, 그 흔적에서 분명히 드러나는 추론을 顯然으로 연다.',
              glosses: [
                gloss('苔蘚', 'ㄊㄞˊ ㄒㄧㄢˇ', '이끼', '돌벽(石壁)에 붙어 마른 것'),
                gloss('一度', 'ㄧˊ ㄉㄨˋ', '한때, 일시적으로', '지금은 낮지만 그날 밤 한때 올라갔던 시점')
              ]
            },
            {
              id: 'biran',
              label: '必然',
              pron: 'ㄅㄧˋ ㄖㄢˊ',
              meaning: '필연적으로, 반드시 (조건·인과 법칙상 피할 수 없는 귀결)',
              sentence: '水門主軸已經出現一道深裂縫；如果在汛期來臨前仍不更換，水量暴漲時齒輪必然會斷裂。',
              markers: ['如果', '仍', '必然'],
              axes: [
                { label: '판단의 출발점', value: '구조적 원인·조건의 성립' },
                { label: '시간·방향', value: '조건 → 피할 수 없는 미래 귀결' },
                { label: '대표 호응', value: '如果 / 一旦 / 若 … 必然會 …', wide: true }
              ],
              note: '顯然이 "흔적을 보니 분명 ~했구나"라면, 必然은 "이 조건이 겹치면 인과상 ~할 수밖에 없다"는 필연적 귀결에 초점이 있다.',
              glosses: [
                gloss('汛期', 'ㄒㄩㄣˋ ㄑㄧˊ', '홍수기, 장마·범람기', '뒤의 水量暴漲(수량 폭증)으로 시기를 추론 가능'),
                gloss('暴漲', 'ㄅㄠˋ ㄓㄤˇ', '갑자기 불어나다', '暴(갑자기 거세게) + 漲(물이 불다)'),
                gloss('斷裂', 'ㄉㄨㄢˋ ㄌㄧㄝˋ', '부러져 갈라지다', '深裂縫(깊은 균열)이 끝내 부러지는 결과')
              ]
            },
            {
              id: 'dangran',
              label: '當然',
              pron: 'ㄉㄤ ㄖㄢˊ',
              meaning: '당연히, 물론 (화자가 당연하다고 여기는 확신·상식)',
              sentence: '那張泛黃的舊圖旁寫著一行小字：「水道既已通暢，鎮上所有買賣當然都離不開這條水路。」',
              markers: ['既', '當然'],
              axes: [
                { label: '판단의 출발점', value: '화자 본인의 상식·당연시' },
                { label: '독해 핵심', value: '출처(누가 썼는가)와 객관 사실 분리' },
                { label: '독해 주의점', value: '當然은 화자의 주관적 확신이지, 근거가 검증됐다는 보증이 아니다.', wide: true }
              ],
              note: '누군가 "當然"이라고 썼을 때 독자는 곧바로 사실로 받아들이지 않고 "이 작성자가 그렇게 당연시했구나"로 층위를 분리해 읽어야 한다.',
              glosses: [
                gloss('通暢', 'ㄊㄨㄥ ㄔㄤˋ', '막힘없이 잘 통하다', '수로가 막히지 않고 순조로운 상태'),
                gloss('離不開', 'ㄌㄧˊ ㄅㄨˋ ㄎㄞ', '~을 떠날 수 없다, 필수적으로 의존하다', '거래가 수로에 전적으로 매여 있다는 주장')
              ]
            }
          ]
        },
        {
          id: 'f4-forward-xianran',
          kind: 'forward-clause',
          prefix: '二十年前拍下的舊照片裡，河岸北側就已經矗立著這座石橋。顯然，',
          markers: ['顯然'],
          question: '사진 속 단서를 근거로 顯然 뒤에 자연스럽게 이어질 추론은?',
          options: [
            opt('future-collapse', '只要明年再下一次豪雨，橋墩就會立刻被沖毀。', '20년 전 사진에 다리가 있다는 단서만으로 내년 붕괴를 顯然으로 도출할 수 없어. 그건 조건부 예측의 영역이야.'),
            opt('not-new', '這座橋並不是這幾年為了擴建市集才新蓋起來的。'),
            opt('photographer', '當年繪製舊地圖的研究員一定也站在橋上拍照。', '사진에 다리가 찍혀 있다는 관찰에서 과도하게 비약한 추측이야.')
          ],
          answer: 'not-new',
          result: '20년 전 사진에 이미 다리가 서 있었다(矗立)는 근거에서, 최근에 새로 지은 다리가 아니라는 명백한 추론으로 바로 이어졌어.',
          glosses: [
            gloss('矗立', 'ㄔㄨˋ ㄌㄧˋ', '우뚝 서 있다', '河岸北側에 돌다리가 이미 존재함을 묘사'),
            gloss('擴建', 'ㄎㄨㄛˋ ㄐㄧㄢˋ', '확장해 짓다', '擴(넓히다) + 建(짓다)'),
            gloss('橋墩', 'ㄑㄧㄠˊ ㄉㄨㄣ', '교각, 다리 기둥', '다리 아래를 받치는 기둥')
          ]
        },
        {
          id: 'f4-forward-bujinran',
          kind: 'forward-clause',
          prefix: '有人看了舊圖後斷言：「那張圖年代太久遠了，對現在的防災規劃完全沒有參考價值。」研究員搖搖頭說：「這話也不盡然，',
          markers: ['不盡然'],
          question: '전면 부정이 아닌 부분 반박(不盡然) 뒤에 가장 정확하게 이어지는 구절은?',
          options: [
            opt('all-same', '圖上的每一條小巷和每一間屋子，到今天都還一模一樣。', '不盡然은 반대쪽 극단("100% 똑같다")으로 뒤집는 말이 아니야. 지나친 전칭 주장("完全沒有")만 깨는 반례가 필요해.'),
            opt('agree-useless', '它確實一點用處都沒有，我們乾脆直接把它收進倉庫吧。', '그건 앞의 주장에 전적으로 동의하는 말이야. 不盡然은 "꼭 다 그렇지만은 않다"며 범위를 제한해.'),
            opt('partial-value', '圖上標出的幾處古河道與低窪區，至今仍能幫我們判斷積水方向。')
          ],
          answer: 'partial-value',
          result: '完全沒有라는 전칭 주장을 전부 뒤집지 않고, 옛 물길·저지대 표시가 지금도 유용하다는 부분 근거로 정확히 해체했어.',
          glosses: [
            gloss('斷言', 'ㄉㄨㄢˋ ㄧㄢˊ', '단언하다, 잘라 말하다', '근거 검토 없이 확신해 말함'),
            gloss('防災規劃', 'ㄈㄤˊ ㄗㄞ ㄍㄨㄟ ㄏㄨㄚˋ', '방재 계획', '큰비 등 재해를 막는 계획'),
            gloss('古河道', 'ㄍㄨˇ ㄏㄜˊ ㄉㄠˋ', '옛 하천 길', '예전에 물이 흐르던 자리')
          ]
        },
        {
          id: 'f4-scope-epistemic',
          kind: 'in-text-scope',
          question: '현장 보고서 안에서 「직접 확인한 관찰」도, 「근거 추론(顯然)」도 아닌 「조건부 필연 귀결(必然)」 구절을 직접 눌러 보자.',
          promptHint: '원문 속 세 구절 중 조건부 필연 판단을 탭해 봐.',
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
          result: '한 보고서 안에서 「눈으로 본 사실 → 顯然 추론 → 若…必然 조건부 미래 귀결」 세 층위를 원문 위에서 깔끔하게 갈라냈어.',
          glosses: [
            gloss('閘門', 'ㄓㄚˊ ㄇㄣˊ', '수문', '물을 열고 막는 문'),
            gloss('滲水', 'ㄕㄣˋ ㄕㄨㄟˇ', '물이 스며 새다', '문판 바닥에서 물이 배어 나오는 상태'),
            gloss('腐蝕', 'ㄈㄨˇ ㄕˊ', '부식되다, 썩어 삭다', '목재 마개(木栓)가 낡아 상한 상태'),
            gloss('旱季', 'ㄏㄢˋ ㄐㄧˋ', '건기, 가뭄철', '뒤의 汛期(홍수기)와 대비되는 비 적은 계절'),
            gloss('釀成災情', 'ㄋㄧㄤˋ ㄔㄥˊ ㄗㄞ ㄑㄧㄥˊ', '재해를 빚어내다', '수리하지 않을 때 벌어질 심각한 피해')
          ]
        },
        {
          id: 'f4-reading-final',
          kind: 'reading',
          paragraph: '原本大家以為那座荒廢多年的老水閘早已卡死，前幾天試著轉動把手時，閘門竟然還能勉強開合。不過，工匠細看後發現底部石槽已有裂縫，而且水流從旁滲出。顯然，光靠還能開合並不能證明結構安全；如果豪雨再次來襲，裂縫必然會進一步擴大。有人說老水閘已毫無留用價值，這倒也不盡然，至少它的引水位置仍值得新工程參考。',
          question: '강조 없이 끝까지 읽고, 관리자에게 전달할 가장 정확한 중국어 요약은?',
          options: [
            opt('safe-now', '老水閘既然還能開合，表示結構依然安全，不必急著處理底部的裂縫。', '竟然還能開合만 보고, 그 뒤의 不過·顯然·如果…必然… 경고를 전부 놓쳤어.'),
            opt('balanced-report', '水閘雖仍能勉強開合，但已有裂縫滲水，遇豪雨恐惡化；雖須防範風險，其引水位置仍有參考價值。'),
            opt('total-discard', '老水閘已經徹底卡死且毫無參考價值，應該立刻拆除並放棄原有引水位置。', '여닫히긴 하며(勉強開合), 這倒也不盡然으로 인용한 "引水位置의 참고 가치"까지 지워 버렸어.')
          ],
          answer: 'balanced-report',
          result: '竟然(예상 이탈) → 不過(전환) → 顯然(근거 추론) → 如果…必然(조건 필연) → 不盡然(부분 제한) 5단 흐름을 무보조로 완벽히 읽어 냈어.',
          glosses: [
            gloss('卡死', 'ㄎㄚˇ ㄙˇ', '꽉 끼어 움직이지 않다', '오래 방치된(荒廢) 수문이 굳어 버린 상태'),
            gloss('勉強開合', 'ㄇㄧㄢˇ ㄑㄧㄤˇ ㄎㄞ ㄏㄜˊ', '간신히 여닫히다', '완전 정상은 아니지만 움직이긴 함'),
            gloss('石槽', 'ㄕˊ ㄘㄠˊ', '돌 홈, 석조 수로 틀', '수문 바닥을 받치는 돌 홈'),
            gloss('來襲', 'ㄌㄞˊ ㄒㄧˊ', '덮치다, 몰아치다', '폭우가 다시 들이닥침')
          ]
        }
      ]
    }
  ];
};

const buildPilotModel = function buildPilotModel(studies) {
  const tasks = studies.flatMap(s => s.tasks);

  function fresh(studyId) {
    if (!studies.some(s => s.id === studyId)) throw Error('unknown study ' + studyId);
    return {
      study: studyId,
      index: 0,
      variant: null,
      selected: null,
      attempted: false,
      solved: false,
      last: null,
      done: false
    };
  }

  function currentStudy(state) {
    return studies.find(s => s.id === state.study) || null;
  }

  function current(state) {
    return currentStudy(state)?.tasks[state.index] || null;
  }

  function activeVariant(state) {
    const t = current(state);
    if (!t || t.kind !== 'contrast-lab') return null;
    return t.variants.find(v => v.id === state.variant) || t.variants[0];
  }

  function apply(state, action) {
    const s = { ...state };
    const t = current(s);
    if (s.done || !t) return s;

    if (action.type === 'next' && (s.solved || t.kind === 'contrast-lab')) {
      const list = currentStudy(s).tasks;
      if (s.index + 1 >= list.length) return { ...s, done: true };
      return { ...fresh(s.study), index: s.index + 1 };
    }

    if (t.kind === 'contrast-lab') {
      if (action.type === 'explore' && t.variants.some(v => v.id === action.id)) {
        s.variant = action.id;
      }
      return s;
    }

    if (s.solved) return s;

    if ((t.kind === 'forward-clause' || t.kind === 'reading') && action.type === 'answer') {
      const opt = t.options.find(o => o.id === action.id);
      if (!opt) return s;
      s.attempted = true;
      s.selected = opt.id;
      s.solved = opt.id === t.answer;
      s.last = { correct: s.solved, feedback: s.solved ? t.result : opt.feedbackKo };
      return s;
    }

    if (t.kind === 'in-text-scope') {
      if (action.type === 'select-clause' && t.segments.some(seg => seg.id === action.id)) {
        s.selected = action.id;
        s.last = null;
        return s;
      }
      if (action.type === 'check-clause' && s.selected) {
        const seg = t.segments.find(x => x.id === s.selected);
        if (!seg) return s;
        s.attempted = true;
        s.solved = seg.id === t.answer;
        s.last = { correct: s.solved, feedback: s.solved ? t.result : seg.feedbackKo };
        return s;
      }
    }

    return s;
  }

  function completedSentence(state) {
    const t = current(state);
    if (!t) return '';
    if (t.kind === 'contrast-lab') return activeVariant(state).sentence;
    if (t.kind === 'forward-clause') {
      if (!state.solved) return t.prefix + '……';
      const right = t.options.find(o => o.id === t.answer);
      return t.prefix + (right ? right.textZh : '');
    }
    if (t.kind === 'in-text-scope') return t.segments.map(seg => seg.text).join('');
    if (t.kind === 'reading') return t.paragraph;
    return '';
  }

  function validate() {
    const ids = new Set();
    for (const st of studies) {
      if (!st.id || !st.tasks.length) throw Error('invalid study ' + st.id);
      if (st.tasks[0].kind !== 'contrast-lab') throw Error('study must start with contrast-lab ' + st.id);
      if (st.tasks.at(-1).kind !== 'reading') throw Error('study must end with reading ' + st.id);
      for (const t of st.tasks) {
        if (ids.has(t.id)) throw Error('duplicate task ' + t.id);
        ids.add(t.id);
        if (t.kind === 'contrast-lab') {
          if (t.variants.length < 2) throw Error('contrast-lab needs >=2 variants ' + t.id);
          for (const v of t.variants) {
            if (!v.sentence || !v.markers.length || v.markers.some(m => !v.sentence.includes(m))) {
              throw Error('invalid contrast variant ' + t.id + ':' + v.id);
            }
          }
        } else if (t.kind === 'forward-clause' || t.kind === 'reading') {
          if (!t.options.some(o => o.id === t.answer)) throw Error('missing answer ' + t.id);
          if (t.options.some(o => !o.textZh || (o.id !== t.answer && !o.feedbackKo))) {
            throw Error('invalid Chinese option ' + t.id);
          }
          if (t.kind === 'forward-clause' && t.markers.some(m => !t.prefix.includes(m))) {
            throw Error('missing prefix marker ' + t.id);
          }
        } else if (t.kind === 'in-text-scope') {
          const selectable = t.segments.filter(seg => seg.id);
          if (selectable.length < 2 || !selectable.some(seg => seg.id === t.answer)) {
            throw Error('invalid scope segments ' + t.id);
          }
          if (selectable.some(seg => seg.id !== t.answer && !seg.feedbackKo)) {
            throw Error('missing wrong clause feedback ' + t.id);
          }
        } else {
          throw Error('unknown kind ' + t.kind);
        }
      }
    }
    return true;
  }

  return { studies, fresh, current, activeVariant, apply, completedSentence, validate };
};

const TowerPilotV03 = buildPilotModel(buildPilotStudies());
if (typeof module !== 'undefined' && module.exports) module.exports = TowerPilotV03;
else globalThis.TowerPilotV03 = TowerPilotV03;
