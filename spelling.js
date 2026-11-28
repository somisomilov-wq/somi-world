// 소미 월드 2단계: 1학년 2학기 받아쓰기 급수표(2022 개정 교육과정) 16회 × 10문장으로 하루를 보내요.
// 하루 = 받아쓰기 1회. 1단계와 같은 길(15층 우리 집 → 단지 → 학교 → 방과후 → 태권도장 → 놀이터 → 밤에 우리 집)을 걸으며
// 그날의 문장 10개를 연습하고, 자기 전 엄마와 시험을 보면 다음 날(다음 회)이 저절로 시작돼요. 16회가 끝나면 1회부터 다시.
// 문제는 모두 키보드 한 글자 입력: 듣고 고르기·띄어쓰기는 번호(1~3), 받침 채우기는 자음 키, 공 받기·두더지·총쏘기는 방향키와 스페이스.
// 코인 id: b(회 두 자리)-(미션 두 자리), 예 b03-07. 이미 받은 id는 바꾸지 마세요.
(function () {
  const ROUNDS = [
    ['1. 기분을 말해요', ['둥실둥실 떠 있습니다.', '가을바람에 살랑살랑', '귀여운 고양이들', '씽씽 지나갑니다.', '활짝 피었습니다.', '매미가 맴맴', '울긋불긋 물들었습니다.', '나뭇가지를 흔들어요.', '병아리가 삐악삐악', '바스락 소리가 났다.']],
    ['1. 기분을 말해요', ['노랫말이 떠오르지 않아.', '얼음처럼 꽁꽁!', '뜀틀에 올랐어.', '보석처럼 반짝반짝!', '번개처럼 찌지직!', '와장창 무너졌어.', '화산처럼 우르릉 쾅쾅!', '쨍그랑 깨졌다.', '복슬강아지 같잖아.', '사랑도 많은 아이야.']],
    ['2. 낱말을 정확하게 읽어요', ['우산을 잃어버렸어요.', '학교 운동장이 넓다.', '철수가 머리를 긁는다.', '바구니에 사과가 없다.', '닭과 병아리', '연필심이 닳았다.', '연필의 길이보다 짧다.', '썩은 동아줄이었어요.', '뚝 떨어졌어요.', '붉게 물들었어요.']],
    ['2. 낱말을 정확하게 읽어요', ['쓰윽 입을 닦아요.', '쉽지 않아.', '아주 넓고 위험하거든.', '흙 속에 들어가서', '제자리에 둡니다.', '앞 발등에 통!', '바람이 씽씽 불어서', '안전하게 귀가하는 날', '하늘이 이렇게 맑아서', '페인트칠하기 좋은 날']],
    ['3. 그림일기를 써요', ['과수원을 하시는 할머니', '빨갛게 익은 사과', '된장찌개를 먹었다.', '알맞은 크기의 목소리', '허리를 펴고', '바른 자세로 서서', '또박또박 말한다.', '귀 기울여 듣는다.', '자세히 썼나요?', '차례대로 차근차근']],
    ['3. 그림일기를 써요', ['봉지째 가져오지 말고', '돗자리와 물', '열심히 할 거예요.', '나, 잘할 수 있겠죠?', '시끄럽고 복잡해요.', '사람들도 많고요.', '한눈팔지 않아요.', '부딪히지 않게', '앞이 보이지 않는', '집중할 거예요.']],
    ['4. 감동을 나누어요', ['신기한 맷돌이었답니다.', '“그쳐라, 밥!”', '궁궐로 숨어들었습니다.', '‘부자가 될 수 있겠어.’', '쏟아져 나왔고', '쌓여 갔습니다.', '잊어버렸습니다.', '가라앉고 말았습니다.', '쉬지 않고 돌았습니다.', '세상에서 가장 귀한 소금']],
    ['4. 감동을 나누어요', ['거북알을 발견했다.', '책을 읽습니다.', '얼굴을 씻습니다.', '밥을 먹습니다.', '이를 닦습니다.', '공을 찹니다.', '그림을 그립니다.', '양 떼를 몰고', '“칫, 거짓말쟁이.”', '“심심해서 장난쳤어요.”']],
    ['5. 생각을 키워요', ['한 장 한 장 넘기면', '어떻게 해?', '충전해 놓을게.', '스크롤 안 해.', '내 책 돌려줄래?', '몸이 둥둥 뜨지 않게', '물건을 묶거나', '발걸이와 손잡이', '사람이 갈 수 없구나.', '꽉 움켜쥐고 있어야 해.']],
    ['5. 생각을 키워요', ['훌라후프 돌리기', '나만 “어휴.”라고 했다.', '금방 뚝 떨어진다.', '포기하지 않고', '잘 돌리면 좋겠다.', '야생 동물의 먹이', '다람쥐에게 도토리를', '연필 한 자루', '신발 한 켤레', '수저 한 벌']],
    ['6. 문장을 읽고 써요', ['꽃향기를 맡습니다.', '멀리 떨어진 곳으로', '대피해야 합니다.', '위험에 처한 사람들', '갈 수 없게 됩니다.', '빨개지고 가려워지니까', '아름다운 깃털', '꾀꼬리처럼 예쁜 목소리', '애쓰는 게 좋단다.', '새하얘졌어요.']],
    ['6. 문장을 읽고 써요', ['머리 모양을 만들었지요.', '“오, 괜찮은데?”', '숫자를 세었어요.', '아저씨가 낮잠을 자는데', '세 개씩 묶었어요.', '머리에 매달려 흔들흔들', '머리카락 한 올', '가르마를 탔어요.', '꼬불꼬불 말았어요.', '머리카락을 땋았어요.']],
    ['7. 무엇이 중요할까요', ['작은 바위섬 89개', '밤에도 불을 밝혀', '땅 밖으로 모이는 곳', '빨판을 본떠', '잘 달라붙습니다.', '흔히 쓰는 칫솔걸이', '도꼬마리 열매에는', '붙였다 뗐었다', '갈고리 모양의 가시', '낙하산을 이용하면']],
    ['7. 무엇이 중요할까요', ['아무리 찾아도 없어.', '뚫어지게 쳐다봤어.', '깨끗이 깎아 오기', '잃어버리나 봐라!', '엄마한테 혼날 텐데.', '철석같이 약속을 하고는', '가방을 열어젖혔어.', '얄밉게 끼어들었지.', '“필통도 잘 다녀왔고?”', '낙엽 잡기를 했어.']],
    ['8. 느끼고 표현해요', ['재채기했다.', '고장 난 시계', '같이 가기 싫은데.', '자그마한 실수', '토라지기도 했습니다.', '뉘우치지 않았습니다.', '한번 내뱉으면', '한 움큼 주며', '하나도 없었습니다.', '바람에 날아간 깃털']],
    ['8. 느끼고 표현해요', ['내가 뽑혔다는 걸.', '싫어하는 채소 1위', '진짜 같게. 안녕!', '달달 볶은 다음', '브로콜리 씻어 주고', '보글보글 끓여 주면', '그래, 바로 이거야.', '아무도 없는 곳으로', '맛있다고 한 거야?', '밤새도록 펑펑 운 까닭']]
  ];

  // ---------- 한글 조각 ----------
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const JONG = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
  const isH = ch => { const k = ch.charCodeAt(0); return k >= 0xAC00 && k <= 0xD7A3; };
  const dec = ch => { const k = ch.charCodeAt(0) - 0xAC00; return { c: Math.floor(k / 588), v: Math.floor((k % 588) / 28), j: k % 28 }; };
  const enc = (c, v, j) => String.fromCharCode(0xAC00 + c * 588 + v * 28 + j);
  // 겹받침 → [앞, 뒤] (자음 글자)
  const SPLIT = { 3: ['ㄱ', 'ㅅ'], 5: ['ㄴ', 'ㅈ'], 6: ['ㄴ', 'ㅎ'], 9: ['ㄹ', 'ㄱ'], 10: ['ㄹ', 'ㅁ'], 11: ['ㄹ', 'ㅂ'], 12: ['ㄹ', 'ㅅ'], 13: ['ㄹ', 'ㅌ'], 14: ['ㄹ', 'ㅍ'], 15: ['ㄹ', 'ㅎ'], 18: ['ㅂ', 'ㅅ'] };
  // 헷갈리기 쉬운 받침 (틀린 답 만들기)
  const JCONF = { 2: [1], 3: [1], 5: [4], 6: [4], 7: [19], 9: [1, 8], 10: [16], 11: [8, 17], 13: [8], 14: [17], 15: [8], 18: [17], 19: [20, 7], 20: [19], 22: [19, 23], 23: [19, 22], 24: [1], 25: [19, 23], 26: [17], 27: [19, 0] };
  const VCONF = { 1: [5], 5: [1], 3: [7], 7: [3], 10: [11, 15], 11: [15, 10], 15: [11], 19: [20] };
  const OBSTR = new Set([1, 2, 3, 7, 9, 11, 13, 14, 17, 18, 19, 20, 22, 23, 24, 25, 26]);
  const TENSE = { 0: 1, 3: 4, 7: 8, 9: 10, 12: 13 };
  const ji = a => JONG.indexOf(a), ci = a => CHO.indexOf(a);
  const pad = n => (n < 10 ? '0' : '') + n;
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const plain = s => s.replace(/[“”‘’"'.,!?]/g, '');

  // 소리 나는 대로 잘못 쓴 문장들 (한 군데만 틀림)
  function misspell(s) {
    const a = Array.from(s), out = new Set();
    const put = (i, ch, k, ch2) => { const b = a.slice(); b[i] = ch; if (k != null) b[k] = ch2; const t = b.join(''); if (t !== s) out.add(t); };
    for (let i = 0; i < a.length; i++) {
      if (!isH(a[i])) continue;
      const { c, v, j } = dec(a[i]);
      const k = i + 1, nx = k < a.length && isH(a[k]) ? dec(a[k]) : null;
      (JCONF[j] || []).forEach(j2 => put(i, enc(c, v, j2)));
      (VCONF[v] || []).forEach(v2 => put(i, enc(c, v2, j)));
      if (!j || !nx) continue;
      // 연음: 있어요 → 이써요, 닭이 → 달기, 좋은 → 조은, 않아 → 아나
      if (nx.c === 11 && j !== 21) {
        if (j === 27) put(i, enc(c, v, 0));
        else if (j === 6 || j === 15) put(i, enc(c, v, 0), k, enc(ci(SPLIT[j][0]), nx.v, nx.j));
        else if (SPLIT[j]) put(i, enc(c, v, ji(SPLIT[j][0])), k, enc(ci(SPLIT[j][1]), nx.v, nx.j));
        else if (j === 25 && nx.v === 20) put(i, enc(c, v, 0), k, enc(14, nx.v, nx.j));   // 같이 → 가치
        else if (ci(JONG[j]) >= 0) put(i, enc(c, v, 0), k, enc(ci(JONG[j]), nx.v, nx.j));
      }
      // 콧소리: 습니다 → 슴니다, 먹는 → 멍는, 있는 → 인는
      if (nx.c === 2 || nx.c === 6) {
        if (j === 17 || j === 18 || j === 26) put(i, enc(c, v, 16));
        else if (j === 1 || j === 2 || j === 24 || j === 9) put(i, enc(c, v, 21));
        else if ([7, 19, 20, 22, 23, 25].includes(j)) put(i, enc(c, v, 4));
      }
      // 된소리: 학교 → 학꾜
      if (OBSTR.has(j) && TENSE[nx.c] != null) put(k, enc(TENSE[nx.c], nx.v, nx.j));
      // ㅎ 받침: 좋다 → 조타, 않고 → 안코
      const ASP = { 0: 15, 3: 16, 12: 14 };
      if ((j === 27 || j === 6 || j === 15) && ASP[nx.c] != null) put(i, enc(c, v, j === 27 ? 0 : ji(SPLIT[j][0])), k, enc(ASP[nx.c], nx.v, nx.j));
    }
    return Array.from(out);
  }
  // 띄어쓰기를 잘못한 문장들
  function misspace(s) {
    const w = s.split(' '), out = new Set();
    for (let i = 0; i < w.length - 1; i++) out.add(w.slice(0, i).concat([w[i] + w[i + 1]], w.slice(i + 2)).join(' '));
    w.forEach((x, i) => {
      const syl = Array.from(x), hs = syl.map(isH);
      for (let p = 1; p < syl.length; p++) {
        if (!hs[p] || !hs[p - 1]) continue;
        if (syl.slice(p).filter(isH).length > 2 || syl.slice(0, p).filter(isH).length < 2) continue;
        const y = syl.slice(0, p).join('') + ' ' + syl.slice(p).join('');
        out.add(w.slice(0, i).concat([y], w.slice(i + 1)).join(' '));
      }
    });
    out.delete(s);
    return Array.from(out);
  }
  // 받침 채우기에 쓸 어려운 글자 (점수가 높은 받침)
  function hardSyllable(s) {
    const a = Array.from(s); let best = [], bs = 0;
    a.forEach((ch, i) => {
      if (!isH(ch)) return;
      const { j } = dec(ch); if (!j) return;
      let sc = SPLIT[j] ? 6 : [20, 2, 27, 22, 23, 25, 26, 24].includes(j) ? 4 : [19, 7].includes(j) ? 3 : [1, 17].includes(j) ? 2 : 1;
      if (a[i + 1] && isH(a[i + 1]) && dec(a[i + 1]).c === 11) sc += 2;
      if (sc > bs) { bs = sc; best = [i]; } else if (sc === bs) best.push(i);
    });
    return best.length ? pick(best) : -1;
  }
  // 공 받기·두더지·총쏘기에 쓸 낱말들: [문장, 낱말, 틀린 낱말들]
  function wordItems(sents) {
    const items = [];
    sents.forEach(s => s.split(' ').forEach(raw => {
      const w = plain(raw); if (Array.from(w).length < 2 || Array.from(w).length > 6) return;
      const bad = misspell(w).filter(x => x !== w);
      if (bad.length >= 2) items.push({ sent: s, word: w, raw, bad });
    }));
    return items;
  }

  // ---------- 하루 일과 (퀘스트 10개) ----------
  // ch: 그 시간에 친구들이 어디 있는지와 하늘 색 (1단계 장 번호를 빌려 씀). idx: 그날 문장 번호(0부터)
  const DAY = [
    { k: 1, ch: 2, title: '아침 받아쓰기 연습', npc: '엄마', place: '우리 집 15층', spot: 0,
      game: { game: 'spellpick', idx: [0, 1, 2], need: 2, who: '엄마', say: '엄마가 문장을 읽어 줄게. 잘 듣고 바르게 쓴 문장의 번호를 눌러요!' },
      intro: [['엄마', '소미야, 좋은 아침! 오늘은 받아쓰기 {r}회 연습하는 날이야.'], ['엄마', '학교 가기 전에 1번부터 3번 문장을 같이 들어 볼까?']],
      outro: [['엄마', '잘했어! 엘리베이터 타고 내려가면 단지에서 하은이가 기다릴 거야.'], ['소미', '다녀오겠습니다!']] },
    { k: 2, ch: 2, title: '등굣길 받침 채우기', npc: '하은이', place: '단지', spot: 0,
      game: { game: 'spellblank', idx: [3, 4, 5], need: 2, who: '하은이', say: '빈칸 글자에 들어갈 받침을 자음 키로 눌러! 4번부터 6번 문장이야.' },
      intro: [['하은이', '소미야, 안녕! 오늘 받아쓰기 {r}회지?'], ['하은이', '학교 가면서 받침 퀴즈 하자!']],
      outro: [['하은이', '와, 받침 박사다! 초록불에 건너서 학교 가자. 선생님이 교실에서 기다리셔.']] },
    { k: 3, ch: 2, title: '1교시 띄어쓰기', npc: '선생님', place: '교실',
      game: { game: 'spellspace', idx: [6, 7, 8], need: 2, who: '선생님', say: '칸 공책처럼 한 칸씩 써 봤어요. 바르게 띄어 쓴 문장의 번호를 눌러요.' },
      intro: [['선생님', '20번 소미, 좋은 아침! 오늘은 받아쓰기 {r}회예요.'], ['선생님', '띄어 쓰는 곳에는 한 칸을 비워요. 7번부터 9번 문장으로 연습해요!']],
      outro: [['선생님', '띄어쓰기 최고예요! 쉬는 시간이니까 복도에서 소정이랑 놀아요.']] },
    { k: 4, ch: 3, title: '쉬는 시간 낱말 공 받기', npc: '소정이', place: '복도',
      game: { game: 'catch', kind: 'spell', need: 4, who: '소정이', say: '빈칸에 들어갈 바른 낱말 공만 바구니로 받아! 틀린 공은 피해.' },
      intro: [['소정이', '소미야! 오늘 받아쓰기 낱말로 공 받기 놀이 하자!']],
      outro: [['소정이', '역시 소미야! 수업 끝나면 돌봄교실 가자.']] },
    { k: 5, ch: 5, title: '방과후 받침 복습', npc: '돌봄 선생님', place: '돌봄교실',
      game: { game: 'spellblank', idx: [6, 7, 8, 9], need: 3, who: '돌봄 선생님', say: '7번부터 10번 문장이에요. 빈칸 받침을 자음 키로 눌러요.' },
      intro: [['돌봄 선생님', '소미 왔구나! 방과후 시간에 받아쓰기 {r}회를 복습해 볼까?']],
      outro: [['돌봄 선생님', '아주 잘했어! 운동장에서 선율이가 태권도장에 같이 가재.']] },
    { k: 6, ch: 5, title: '운동장 낱말 두더지', npc: '선율이', place: '운동장', spot: 7,
      game: { game: 'mole', mode: 'answer', kind: 'spell', need: 5, who: '선율이', say: '바르게 쓴 낱말 두더지만 스페이스로 콩! 틀린 두더지는 참아.' },
      intro: [['선율이', '소미야, 도장 가기 전에 낱말 두더지 잡기 하자!']],
      outro: [['선율이', '좋아! 이제 상경태권도로 가자. 상가 3층이야.']] },
    { k: 7, ch: 7, title: '태권도장 낱말 격파', npc: '관장님', place: '태권도장', spot: 0,
      game: { game: 'shooter', mode: 'answer', kind: 'spell', need: 5, who: '관장님', say: '바르게 쓴 낱말만 쏴서 격파해요! 스페이스가 발사예요. 태권!' },
      intro: [['관장님', '소미, 어서 와요! 오늘은 받아쓰기 낱말 격파 수련이에요.']],
      outro: [['관장님', '또박또박 기합 좋아요! 수련 끝. 놀이터에서 수호가 기다려요.']] },
    { k: 8, ch: 8, title: '수호에게 읽어 주기', npc: '수호', place: '놀이터', spot: 1,
      game: { game: 'spellpick', idx: [3, 4, 5, 6], need: 3, who: '수호', say: '누나, 내가 읽어 볼게! 바르게 쓴 거 번호 눌러 봐!' },
      intro: [['수호', '누나! 누나 받아쓰기 나도 해 볼래.'], ['소미', '좋아, 누나가 맞히는 거 잘 봐!']],
      outro: [['수호', '우와, 누나 최고! 아빠가 벤치에서 부르셔.']] },
    { k: 9, ch: 9, title: '노을 지는 길', npc: '아빠', place: '놀이터', spot: 0, follow: ['아빠', '수호'],
      task: { type: 'elevator', place: '우리 동 앞', text: '아빠, 수호와 우리 동 엘리베이터 타고 15층 가기' },
      game: { game: 'spellspace', idx: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], n: 4, need: 3, who: '아빠', say: '바르게 띄어 쓴 문장의 번호를 눌러요. 네 문제 중에 세 개!' },
      intro: [['아빠', '소미야, 노을 좀 봐. 이제 집에 가자!'], ['아빠', '우리 동 엘리베이터 타고 15층으로!']],
      back: [['아빠', '15층 도착! 들어가기 전에 띄어쓰기 한 번만 더 해 볼까?']],
      outro: [['아빠', '좋았어! 엄마가 기다리셔.']] },
    { k: 10, ch: 10, title: '자기 전 받아쓰기 시험', npc: '엄마', place: '우리 집 15층', spot: 0, follow: ['아빠', '수호'],
      game: { game: 'spellpick', idx: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], need: 7, test: true, who: '엄마', say: '받아쓰기 {r}회 시험! 엄마가 불러 주는 문장을 듣고 바르게 쓴 것을 골라요. 10문제 중에 7개!' },
      intro: [['엄마', '우리 소미 왔구나! 오늘 하루 어땠어?'], ['엄마', '자기 전에 받아쓰기 {r}회 시험을 볼까?']],
      outro: [['엄마', '{r}회 통과! 정말 잘했어, 우리 딸.'], ['아빠', '내일은 {next}회야. 푹 자고 내일 또 하자!'], ['소미', '엄마 아빠, 안녕히 주무세요!']] }
  ];
  const THEMES = { bg: '#f3eefc', deco: '✏️📒🔤', drop: '📕', goal: '💯', food: '🍎', items: '✏️📒📚🖍️📏🎒' };
  const fill = (t, r) => t.replace(/\{r\}/g, r).replace(/\{next\}/g, r % ROUNDS.length + 1);
  const qid = (r, k) => 'b' + pad(r) + '-' + pad(k);
  function dayQuests(r) {
    const R = ROUNDS[(r - 1) % ROUNDS.length], sents = R[1];
    return DAY.map(d => {
      const g = Object.assign({}, d.game, { round: r, say: fill(d.game.say, r) });
      g.sents = (d.game.idx || [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).map(i => sents[i]);
      if (g.kind === 'spell') g.items = wordItems(sents);
      const lines = l => l && l.map(([w, t]) => [w, fill(t, r)]);
      return { id: qid(r, d.k), stage2: true, round: r, ch: d.ch, title: d.title, npc: d.npc, place: d.place, spot: d.spot, follow: d.follow, task: d.task,
        intro: lines(d.intro), back: lines(d.back), outro: lines(d.outro), game: g, theme: THEMES };
    });
  }
  const NAMES = {};
  ROUNDS.forEach((R, i) => DAY.forEach(d => { NAMES[qid(i + 1, d.k)] = (i + 1) + '회 · ' + d.title; }));

  window.SomiSpell = { ROUNDS, DAY, NAMES, dayQuests, misspell, misspace, hardSyllable, wordItems, dec, enc, isH, JONG, SPLIT, JCONF, plain, shuffle, pick };
})();
