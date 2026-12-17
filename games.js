/* ══════════════════════════════════════════════════════════════
   오토캐드 마스터 — 🎮 게임  (상자 F, 2026-12-07)
   index.html 의 「🎮 게임」 화면이 GAMES 를 카드로 늘어놓고, 누르면 start(box, api) 를 부른다.
   위쪽 「🏠 처음으로 / ← 뒤로」 줄은 index.html 이 그린다 — 게임은 box 안에만 그린다.

   ▸ 게임 한 개의 모양
     GAMES.push({
       id   : 'shortcut',                  // 주소에 쓰는 영문 id (#game/shortcut)
       icon : '⌨️',
       name : '단축키 러시',                // 결과 제출 mode = 「게임 — 단축키 러시」
       desc : '하는 일이 뜨면 단축키를 쳐서 맞힙니다.',
       start: function (box, api) {
         // box : 이 게임이 그릴 <div>
         // api.el(html) · api.esc(s) · api.shuffle(arr, r) · api.rnd(key)  — 화면·난수 도우미
         //     api.rnd(key) 는 수업용 ?fix= 링크면 모두 같은 난수, 아니면 Math.random
         // api.fx        — 공용 fx.js (FX.burst · punch · shake · flash · banner …). 없을 수 있으니 확인 후 사용
         // api.pushWrong({unit, q, mine, right, ex})  — 오답노트에 한 개 넣기(글자로)
         // api.done({ score:0~100, correct, total, wrong:['틀린 것 글자'…], wrongCards:[{unit,q,mine,right,ex}…], sec })
         //     → 결과 화면(점수·계급·클리어 배너·📤 결과 제출·다시 하기)을 index.html 이 그린다. 한 번만 불림.
         // api.back()    — 게임 목록으로
       }
     });
     · 반응·콤보·진행 막대는 게임 안에서(api.fx). 클리어 배너·계급·제출은 api.done 이 맡는다.
     · 기존 cad-3d-master 의 「명령어 찾기 · 좌표 입력 · 레이어 배정」과 겹치지 않게(작업지시 5절 F).
     · 폰 390 에서 넘치지 않게. 진행도 잠금 금지.

   ▸ 이 파일의 게임 3종 (모두 「한 번 답하면 끝」 — 채점 1회, 힌트·발문에 정답 글자 없음)
     ⌨️ 단축키 러시     — 하는 일(내 말로 쓴 설명)이 뜨면 단축키를 친다. 12문제 · 문제마다 15초.
                          단축키 대신 전체 명령 이름을 쳐도 맞음(오토캐드에서도 되므로) — 대신 단축키를 알려 줌.
                          단축키는 _작업/오토캐드반영/A2/단축키.csv(교재 부록 표) + 배우기 카드의 단축과 같다.
     🔀 명령 순서 맞추기 — 기계 부품 하나를 그리는 명령 카드를 순서대로 놓는다. 부품 8개 중 5개.
                          카드마다 앞 카드의 결과를 써야 하도록 짜서 순서가 하나로 정해진다.
     🗂️ 도면층 상황 판단 — 현장 상황을 읽고 끄기 · 동결 · 잠금 · 분리 중 고른다. 12상황(답마다 3개씩).
   ══════════════════════════════════════════════════════════════ */
var GAMES = [];

(function () {
  'use strict';
  var UNIT_TAG = { short: '게임 — 단축키 러시', order: '게임 — 명령 순서 맞추기', layer: '게임 — 도면층 상황 판단' };

  /* 게임 공용 작은 꾸밈 — index.html 의 .card · .btn · .progress · .pill · .explain 을 그대로 쓰고 모자란 것만 */
  function css() {
    if (document.getElementById('gmCss')) return;
    var s = document.createElement('style'); s.id = 'gmCss';
    s.textContent =
      '.gm-top{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:4px;font-size:13.5px;color:#556}' +
      '.gm-top .sp{margin-left:auto}' +
      '.gm-task{font-size:19px;font-weight:800;line-height:1.5;margin:6px 0 12px;word-break:keep-all}' +
      '.gm-time{height:6px;background:#eef0f3;border-radius:99px;overflow:hidden;margin:0 0 12px}' +
      '.gm-time>i{display:block;height:100%;background:#f5a524;width:100%;transition:width .2s linear}' +
      '.gm-in{display:flex;gap:6px;flex-wrap:wrap}' +
      '.gm-in input{flex:1 1 140px;min-width:0;font:700 20px/1.2 Consolas,"D2Coding",monospace;padding:10px 12px;border:2px solid #cfd5dc;' +
      'border-radius:10px;text-transform:uppercase;letter-spacing:1px}' +
      '.gm-in input:focus{outline:0;border-color:#0f766e}' +
      '.gm-res{margin-top:12px;font-size:15px}' +
      '.gm-res .ok{color:#12a150;font-weight:800}.gm-res .no{color:#e5484d;font-weight:800}' +
      '.gm-key{display:inline-block;font:800 15px Consolas,monospace;background:#1c2430;color:#ffd166;border-radius:6px;padding:1px 8px;margin:0 2px}' +
      '.gm-slots{display:flex;flex-direction:column;gap:6px;margin:8px 0 12px}' +
      '.gm-slot{display:flex;gap:8px;align-items:center;border:2px dashed #cfd5dc;border-radius:10px;padding:8px 10px;min-height:44px;background:#fafbfc;font-size:14.5px;cursor:pointer;text-align:left;font-family:inherit;color:inherit;width:100%}' +
      '.gm-slot.on{border-style:solid;border-color:#0f766e;background:#fff}' +
      '.gm-slot.good{border-color:#12a150;background:#eafaf1}.gm-slot.bad{border-color:#e5484d;background:#fdecec}' +
      '.gm-slot b{flex:0 0 auto;min-width:22px;color:#0f766e}' +
      '.gm-pool{display:flex;flex-direction:column;gap:6px}' +
      '.gm-card{border:1px solid #cfd5dc;border-radius:10px;padding:9px 10px;background:#fff;text-align:left;font:inherit;font-size:14.5px;cursor:pointer;color:inherit;width:100%}' +
      '.gm-card:hover{border-color:#0f766e}.gm-card:disabled{opacity:.35;cursor:default}' +
      '.gm-card code,.gm-slot code{font:700 13px Consolas,monospace;background:#eef6f5;color:#0f5f59;border-radius:5px;padding:0 5px;margin-right:4px}' +
      '.gm-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:6px}' +
      '.gm-opt{border:2px solid #cfd5dc;border-radius:12px;background:#fff;padding:12px 8px;font:inherit;font-weight:800;font-size:15px;cursor:pointer;color:inherit}' +
      '.gm-opt small{display:block;font-weight:600;font-size:12px;color:#6b7684;margin-top:2px}' +
      '.gm-card,.gm-slot,.gm-opt{-webkit-tap-highlight-color:transparent}' +
      '.gm-opt:hover{border-color:#0f766e}.gm-opt:disabled{cursor:default}' +
      '.gm-opt.correct{border-color:#12a150;background:#eafaf1}.gm-opt.wrong{border-color:#e5484d;background:#fdecec}' +
      '.gm-scene{background:#f8fafc;border:1px solid #e2e5ea;border-radius:12px;padding:12px 14px;font-size:16px;line-height:1.65;margin:6px 0 10px;word-break:keep-all}';
    document.head.appendChild(s);
  }
  function fxOk(api, el) { try { if (api.fx && api.fx.ok) api.fx.ok(el); } catch (e) { } }
  function fxNo(api, el) { try { if (api.fx && api.fx.no) api.fx.no(el); } catch (e) { } }
  function isTouch() { return window.matchMedia && matchMedia('(pointer:coarse)').matches; }

  /* ═════════════ ⌨️ 단축키 러시 ═════════════
     d = 하는 일(직접 쓴 설명 — 명령 이름·단축키를 쓰지 않는다), k = 맞는 단축키(여럿이면 모두), en = 전체 명령 이름, ko = 한글 메뉴명, u = 배우는 단원 */
  var SC = [
    { d: '점을 차례로 찍어 곧은 선 긋기', k: ['L'], en: 'LINE', ko: '선', u: 'Ⅲ' },
    { d: '곧은 선과 호를 이어 <b>한 객체</b>로 한붓그리기', k: ['PL'], en: 'PLINE', ko: '폴리선', u: 'Ⅴ' },
    { d: '중심과 반지름으로 둥근 볼트 구멍 그리기', k: ['C'], en: 'CIRCLE', ko: '원', u: 'Ⅲ' },
    { d: '세 점을 지나는 둥근 선(원의 일부) 그리기', k: ['A'], en: 'ARC', ko: '호', u: 'Ⅲ' },
    { d: '두 구석을 찍어 네모난 베이스 판 외곽 그리기', k: ['REC'], en: 'RECTANG', ko: '직사각형', u: 'Ⅲ' },
    { d: '육각 너트처럼 변 길이가 모두 같은 다각형 그리기', k: ['POL'], en: 'POLYGON', ko: '폴리곤', u: 'Ⅶ' },
    { d: '단면도의 닫힌 영역에 빗금 채우기', k: ['H'], en: 'HATCH', ko: '해치', u: 'Ⅳ' },
    { d: '객체를 기준점에서 다른 자리로 <b>옮기기</b>(원본은 남지 않음)', k: ['M'], en: 'MOVE', ko: '이동', u: 'Ⅲ' },
    { d: '객체를 기준점에서 다른 자리에 <b>하나 더</b> 만들기', k: ['CO', 'CP'], en: 'COPY', ko: '복사', u: 'Ⅲ' },
    { d: '기준점을 중심으로 레버를 돌리기', k: ['RO'], en: 'ROTATE', ko: '회전', u: 'Ⅲ' },
    { d: '대칭축을 기준으로 뒤집은 사본 만들기', k: ['MI'], en: 'MIRROR', ko: '대칭', u: 'Ⅲ' },
    { d: '고른 선과 나란한 사본을 정한 거리만큼 띄워 만들기', k: ['O'], en: 'OFFSET', ko: '간격 띄우기', u: 'Ⅲ' },
    { d: '교차점 너머로 튀어나온 선 부분 잘라 없애기', k: ['TR'], en: 'TRIM', ko: '자르기', u: 'Ⅲ' },
    { d: '모자란 선을 다음 경계까지 늘이기', k: ['EX'], en: 'EXTEND', ko: '연장', u: 'Ⅲ' },
    { d: '두 선이 만나는 모서리를 <b>둥글게(R)</b> 만들기', k: ['F'], en: 'FILLET', ko: '모깎기', u: 'Ⅲ' },
    { d: '두 선이 만나는 모서리를 <b>비스듬히</b> 깎기', k: ['CHA'], en: 'CHAMFER', ko: '모따기', u: 'Ⅲ' },
    { d: '고른 객체 지우기', k: ['E'], en: 'ERASE', ko: '지우기', u: 'Ⅲ' },
    { d: '폴리선·블록을 낱개 선으로 쪼개기', k: ['X'], en: 'EXPLODE', ko: '분해', u: 'Ⅴ' },
    { d: '걸치기로 고른 점들만 옮겨 브래킷 길이를 고무줄처럼 늘이기', k: ['S'], en: 'STRETCH', ko: '신축', u: 'Ⅴ' },
    { d: '기준점을 두고 객체 크기를 몇 배로 바꾸기', k: ['SC'], en: 'SCALE', ko: '축척', u: 'Ⅳ' },
    { d: '같은 객체를 줄이나 원 둘레를 따라 규칙 있게 여러 개 놓기', k: ['AR'], en: 'ARRAY', ko: '배열', u: 'Ⅶ' },
    { d: '끝점이 붙은 선·호들을 하나의 폴리선으로 합치기', k: ['J'], en: 'JOIN', ko: '결합', u: 'Ⅴ' },
    { d: '폴리선의 폭(굵기)이나 정점 고치기', k: ['PE'], en: 'PEDIT', ko: '폴리선 편집', u: 'Ⅴ' },
    { d: '한 줄이 한 객체인 <b>단일 행</b> 문자 쓰기', k: ['DT'], en: 'DTEXT', ko: '단일 행 문자', u: 'Ⅵ' },
    { d: '주서처럼 긴 글을 문단 하나로 쓰는 <b>여러 줄</b> 문자', k: ['T', 'MT'], en: 'MTEXT', ko: '여러 줄 문자', u: 'Ⅵ' },
    { d: '판의 가로 또는 세로 거리만 재는 치수 넣기', k: ['DLI'], en: 'DIMLINEAR', ko: '선형 치수', u: 'Ⅵ' },
    { d: '기울어진 변의 빗변 길이 치수 넣기', k: ['DAL'], en: 'DIMALIGNED', ko: '정렬 치수', u: 'Ⅵ' },
    { d: '볼트 구멍(원)에 Ø 가 붙는 치수 넣기', k: ['DDI'], en: 'DIMDIAMETER', ko: '지름 치수', u: 'Ⅵ' },
    { d: '앞 치수의 끝에서 이어 사슬처럼 치수 넣기', k: ['DCO'], en: 'DIMCONTINUE', ko: '연속 치수', u: 'Ⅹ' },
    { d: '한 기준면에서 잰 누적 거리 치수를 계단처럼 쌓기', k: ['DBA'], en: 'DIMBASELINE', ko: '기준선 치수', u: 'Ⅹ' },
    { d: '글꼴·높이를 묶어 이름 붙인 문자 스타일 만들기', k: ['ST'], en: 'STYLE', ko: '문자 스타일', u: 'Ⅹ' },
    { d: '화살표·치수 문자 크기를 묶은 치수 스타일 관리자 열기', k: ['D'], en: 'DIMSTYLE', ko: '치수 스타일', u: 'Ⅹ' },
    { d: '도면층 특성 관리자 열기', k: ['LA'], en: 'LAYER', ko: '도면층 특성 관리자', u: 'Ⅱ' },
    { d: '여러 객체를 이름 붙인 한 덩어리로 정의하기', k: ['B'], en: 'BLOCK', ko: '블록 작성', u: 'Ⅳ' },
    { d: '만들어 둔 블록을 도면에 넣기(블록 팔레트)', k: ['I'], en: 'INSERT', ko: '삽입', u: 'Ⅳ' },
    { d: '블록 원본을 고치는 편집기 열기', k: ['BE'], en: 'BEDIT', ko: '블록 편집기', u: 'Ⅴ' },
    { d: '본보기 객체의 색·도면층·글자 크기를 다른 객체에 덮어쓰기(스포이드)', k: ['MA'], en: 'MATCHPROP', ko: '특성 일치', u: 'Ⅵ' },
    { d: '외부 참조 팔레트(참조 파일 목록과 상태) 열기', k: ['ER', 'XR', 'IM'], en: 'XREF', ko: '외부 참조', u: 'Ⅷ' },
    { d: '두 점 사이 거리와 각도·좌표 차 확인', k: ['DI'], en: 'DIST', ko: '거리', u: 'Ⅳ' },
    { d: '선을 N 개로 똑같이 나누는 자리에 점 찍기', k: ['DIV'], en: 'DIVIDE', ko: '등분할', u: 'Ⅶ' },
    { d: '정한 길이마다 선 위에 점 찍기', k: ['ME'], en: 'MEASURE', ko: '길이 분할', u: 'Ⅶ' },
    { d: '선의 두 점 사이를 잘라 없애기(경계선 없이)', k: ['BR'], en: 'BREAK', ko: '끊기', u: 'Ⅶ' },
    { d: '점 두 쌍을 찍어 부품을 경사면에 옮기며 돌려 붙이기', k: ['AL'], en: 'ALIGN', ko: '정렬', u: 'Ⅶ' },
    { d: '닫힌 영역 안쪽을 클릭해 테두리 폴리선을 새로 만들기', k: ['BO'], en: 'BOUNDARY', ko: '경계', u: 'Ⅶ' },
    { d: '안 쓰는 블록·도면층·스타일을 한꺼번에 지워 도면 가볍게 하기', k: ['PU'], en: 'PURGE', ko: '소거', u: 'Ⅻ' },
    { d: '옵션(작업 환경 설정) 창 열기', k: ['OP'], en: 'OPTIONS', ko: '옵션', u: 'Ⅻ' }
  ];
  function norm(s) { return String(s || '').trim().toUpperCase().replace(/^[_.\-']+/, ''); }

  GAMES.push({
    id: 'shortcut', icon: '⌨️', name: '단축키 러시',
    desc: '하는 일이 뜨면 <b>단축키</b>를 쳐서 맞힙니다. 12문제 · 한 문제 15초 · 콤보!',
    start: function (box, api) {
      css();
      var N = 12, LIMIT = 15, r = api.rnd('game|shortcut');
      var list = api.shuffle(SC, r).slice(0, N);
      var i = 0, ok = 0, combo = 0, best = 0, wrong = [], cards = [], t0 = Date.now(), tick = null, qStart = 0, answered = false;
      box.innerHTML = '';
      var card = api.el('<div class="card">' +
        '<div class="gm-top"><span class="num"></span><span class="pill cb" style="display:none"></span><span class="sp">맞힘 <b class="okn">0</b></span></div>' +
        '<div class="progress"><i></i></div>' +
        '<div class="muted" style="font-size:13px">이 일을 하는 명령의 <b>단축키</b>는?</div>' +
        '<div class="gm-task"></div>' +
        '<div class="gm-time"><i></i></div>' +
        '<div class="gm-in"><input type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="단축키 입력" placeholder="단축키 ↵">' +
        '<button class="btn btn-primary go">확인</button><button class="btn pass">모르겠어요</button></div>' +
        '<div class="gm-res"></div></div>');
      box.appendChild(card);
      var inp = card.querySelector('input'), res = card.querySelector('.gm-res');
      card.querySelector('.go').onclick = function () { check(inp.value); };
      card.querySelector('.pass').onclick = function () { check(null); };
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); check(inp.value); } });

      function show() {
        var q = list[i]; answered = false;
        card.querySelector('.num').textContent = (i + 1) + ' / ' + N;
        card.querySelector('.progress > i').style.width = (i / N * 100) + '%';
        card.querySelector('.gm-task').innerHTML = q.d;
        res.innerHTML = '';
        inp.value = ''; inp.disabled = false;
        card.querySelector('.go').disabled = card.querySelector('.pass').disabled = false;
        qStart = Date.now();
        clearInterval(tick);
        tick = setInterval(function () {
          var left = LIMIT - (Date.now() - qStart) / 1000;
          card.querySelector('.gm-time > i').style.width = Math.max(0, left / LIMIT * 100) + '%';
          if (left <= 0) check(null, true);
        }, 150);
        card.querySelector('.gm-time > i').style.width = '100%';
        if (!isTouch()) inp.focus();
      }
      function check(val, timeout) {
        if (answered) return;           /* 채점 1회 */
        answered = true; clearInterval(tick);
        var q = list[i], v = norm(val), good = val != null && (q.k.indexOf(v) >= 0 || v === q.en || (q.en === 'DTEXT' && v === 'TEXT') || (q.en === 'XREF' && (v === 'EXTERNALREFERENCES' || v === 'IMAGE')));
        inp.disabled = true; card.querySelector('.go').disabled = card.querySelector('.pass').disabled = true;
        var keys = q.k.map(function (k) { return '<span class="gm-key">' + k + '</span>'; }).join(' 또는 ');
        var name = q.en + ' · ' + q.ko + ' <span class="muted">(' + q.u + '단원)</span>';
        var palette = q.en === 'XREF';
          var pairs = 'ER → EXTERNALREFERENCES, XR → XREF, IM → IMAGE';
          var detail = palette ? '<div style="overflow-wrap:anywhere">' + pairs + '</div>세 명령 모두 외부 참조 팔레트를 엽니다.' : keys + ' = ' + name;
          if (good) {
          ok++; combo++; best = Math.max(best, combo);
          res.innerHTML = '<span class="ok">✅ 맞았습니다!</span> ' + detail +
            (v === q.en && q.k.indexOf(v) < 0 ? '<div class="muted" style="margin-top:4px">명령 이름 전체도 되지만, 단축키로 치면 더 빠릅니다.</div>' : '');
          fxOk(api, card.querySelector('.gm-task'));
        } else {
          combo = 0;
          var mine = timeout ? '(시간 초과)' : (val == null || !v ? '(모르겠어요)' : v);
          res.innerHTML = '<span class="no">' + (timeout ? '⏰ 시간 초과' : '❌ 아쉬워요') + '</span> — 정답은 ' + detail;
          fxNo(api, card.querySelector('.gm-task'));
          var plain = q.d.replace(/<[^>]+>/g, '');
          var w = { unit: UNIT_TAG.short, q: '이 일을 하는 명령의 단축키는? — ' + plain, mine: mine, right: palette ? pairs : q.k.join(' 또는 ') + ' (' + q.en + ' · ' + q.ko + ')', ex: palette ? '세 명령 모두 외부 참조 팔레트를 엽니다.' : q.u + '단원 배우기 카드에서 다시 보세요.' };
          wrong.push(plain + ' → ' + q.k.join('/')); cards.push(w); api.pushWrong(w);
        }
        card.querySelector('.okn').textContent = ok;
        var cb = card.querySelector('.cb'); cb.style.display = combo >= 2 ? '' : 'none'; cb.textContent = '🔥 ' + combo + '콤보';
        var nx = api.el('<div class="row" style="margin-top:10px"><button class="btn btn-primary">' + (i + 1 >= N ? '결과 보기' : '다음 →') + '</button></div>');
        res.appendChild(nx);
        var b = nx.querySelector('button'); b.onclick = next;
        if (!isTouch()) b.focus();
        if (good) setTimeout(function () { if (b.isConnected && !b.disabled) next(); }, 1100);   /* 맞으면 저절로 넘어감 */
        function next() { if (b.disabled) return; b.disabled = true; i++; if (i >= N) finish(); else show(); }
      }
      function finish() {
        clearInterval(tick);
        api.done({ score: Math.round(ok / N * 100), correct: ok, total: N, wrong: wrong, wrongCards: cards, sec: Math.round((Date.now() - t0) / 1000) });
      }
      show();
    }
  });

  /* ═════════════ 🔀 명령 순서 맞추기 ═════════════
     부품마다 카드(명령 + 할 일). 카드마다 앞 카드가 만든 것을 쓰도록 짜서 순서가 하나로 정해진다.
     why = 채점 뒤에 보여 줄 「왜 이 순서인가」 */
  var PUZ = [
    { part: '가스켓 80×50 · 구멍 4×Ø6', steps: [
      ['REC', '0,0 에서 80×50 판 외곽 사각형 그리기'],
      ['C', '사각형 왼쪽 아래 구석에서 8,8 들어간 곳에 Ø6 구멍 하나'],
      ['CO', '그 구멍을 나머지 세 구석 자리로 복사'],
      ['DDI', '구멍 하나에 지름 치수 넣고 문자를 4×Ø6 으로'],
      ['Ctrl+P', 'monochrome.ctb 로 PDF 출력']],
      why: '구멍 위치는 판 구석을 기준으로 잡으므로 판이 먼저, 복사할 구멍이 있어야 COPY, 그린 뒤에 치수, 마지막에 출력입니다.' },
    { part: '플랜지 Ø100 · 볼트 구멍 6×Ø10', steps: [
      ['C', '중심 0,0 에 바깥 원 Ø100'],
      ['O', '바깥 원을 안쪽으로 10 띄워 볼트 중심원(PCD 80) 만들기'],
      ['C', 'PCD 원의 맨 위 점(사분점)에 볼트 구멍 Ø10 하나'],
      ['AR → PO', '볼트 구멍을 중심 0,0 둘레로 6개 원형 배열'],
      ['DDI', '볼트 구멍에 지름 치수 6×Ø10']],
      why: 'PCD 원은 바깥 원을 띄워 만들고, 볼트 구멍은 그 PCD 원 위에 놓고, 배열은 구멍이 하나 있어야 할 수 있습니다.' },
    { part: '센서 브래킷 장공(슬롯)', steps: [
      ['REC', '브래킷 판 60×30 그리기'],
      ['C', '판 안에 장공 한쪽 끝 Ø8 원 그리기'],
      ['CO', '그 원을 오른쪽으로 20 복사(장공 다른 끝)'],
      ['L', '두 원의 위쪽 끝끼리, 아래쪽 끝끼리 선 두 줄 긋기'],
      ['TR', '두 원의 안쪽 반원을 잘라 내 장공 완성']],
      why: '선 두 줄은 두 원의 위·아래 사분점을 잡아야 하고, 안쪽 반원은 그 선이 경계가 되어야 TRIM 으로 잘립니다.' },
    { part: '볼트 구멍 블록으로 베이스 판 고치기', steps: [
      ['C · L', 'Ø9 구멍과 십자 중심선 그리기'],
      ['B', '구멍 중심을 기준점으로 「볼트구멍_M8」 블록 정의'],
      ['I', '판의 구멍 자리마다 블록 넣기'],
      ['BE', '블록 편집기에서 원을 Ø11 로 고치기'],
      ['BSAVE → BCLOSE', '저장하고 닫기 — 넣은 구멍 전부가 한꺼번에 바뀜']],
      why: '블록은 묶을 객체가 있어야 만들고, 넣은 다음에야 원본을 고쳐 「모두 바뀜」을 쓸 수 있습니다.' },
    { part: '계단 축(2단) 옆모습 치수', steps: [
      ['LA', '외형선·중심선·치수 도면층부터 만들기'],
      ['REC', '외형선 도면층에서 큰 지름 단 그리기'],
      ['REC', '큰 단 오른쪽 변 가운데에 붙여 작은 지름 단 그리기'],
      ['DLI', '큰 단 길이에 선형 치수'],
      ['DCO', '그 치수 끝에서 이어 작은 단 길이 연속 치수']],
      why: '도면층은 그리기 전에 정합니다. 작은 단은 큰 단에 붙여 그리고, 연속 치수(DCO)는 앞 선형 치수가 있어야 이어집니다.' },
    { part: '부싱 단면도 해칭', steps: [
      ['L', '단면 외곽을 선으로 그리고 C 로 닫기'],
      ['H', '잘린 면 안쪽을 클릭해 ANSI31 빗금'],
      ['DLI', '외곽에 길이 치수 넣기'],
      ['HATCHTOBACK', '해치를 맨 뒤로 보내 치수 글자가 보이게']],
      why: '해치는 닫힌 외곽이 있어야 들어가고, 해치 밑에 깔린 치수를 살리는 HATCHTOBACK 는 치수가 생긴 뒤에야 쓸모가 있습니다.' },
    { part: '부품도 PDF 출력(플롯 창 칸 순서)', steps: [
      ['프린터', 'DWG To PDF.pc3 고르기'],
      ['용지', 'ISO A3 고르기'],
      ['플롯 대상', '윈도우 → 도면 틀 두 구석 클릭'],
      ['플롯 간격 띄우기', '플롯의 중심 체크'],
      ['방향', '가로'],
      ['축척', '용지에 맞춤 끄고 1:1'],
      ['플롯 스타일', 'monochrome.ctb → 미리 보기 → 확인']],
      why: '배우기 Ⅵ단원 「출력 — 순서대로 일곱 칸」 차례입니다. 위에서부터 내려가며 채우면 빠뜨리지 않습니다.' },
    { part: '무거워진 지그 도면 정리', steps: [
      ['AUDIT', '오류 검사 · 수정(Y)'],
      ['PU', '안 쓰는 블록·도면층·스타일 모두 소거'],
      ['SCALELISTEDIT', '쌓인 주석 축척 목록 재설정'],
      ['OVERKILL', '겹친 선·똑같은 객체를 하나로'],
      ['Ctrl+S', '저장']],
      why: '오류부터 고쳐야 소거가 제대로 되고, 소거·축척 정리로 가벼워진 뒤 겹친 객체를 합칩니다. 배우기 Ⅻ단원의 차례입니다.' }
  ];

  GAMES.push({
    id: 'order', icon: '🔀', name: '명령 순서 맞추기',
    desc: '기계 부품 하나를 그리는 명령 카드를 <b>순서대로</b> 놓습니다. 부품 5개.',
    start: function (box, api) {
      css();
      var r = api.rnd('game|order'), list = api.shuffle(PUZ, r).slice(0, 5);
      var pi = 0, totalSlots = 0, goodSlots = 0, perfect = 0, wrong = [], cards = [], t0 = Date.now();
      box.innerHTML = '';
      var card = api.el('<div class="card"></div>');
      box.appendChild(card);
      function show() {
        var P = list[pi], n = P.steps.length, placed = [], graded = false;
        var order = api.shuffle(P.steps.map(function (_, k) { return k; }), api.rnd('game|order|' + P.part));
        card.innerHTML =
          '<div class="gm-top"><span>부품 ' + (pi + 1) + ' / ' + list.length + '</span><span class="sp">제자리 ' + goodSlots + ' / ' + totalSlots + '</span></div>' +
          '<div class="progress"><i style="width:' + (pi / list.length * 100) + '%"></i></div>' +
          '<div class="gm-task">🔩 ' + api.esc(P.part) + '</div>' +
          '<div class="muted" style="font-size:13.5px">아래 카드를 <b>수업 예시 순서</b>로 누르세요. 도형 완성 → 치수 → 표시 정리 → 출력 순서입니다. 놓은 칸을 다시 누르면 뺄 수 있습니다. 다 놓으면 「채점」 — 한 번만 채점합니다.</div>' +
          '<div class="gm-slots"></div><div class="gm-pool"></div>' +
          '<div class="row" style="margin-top:12px"><button class="btn btn-primary grade" disabled>채점</button></div><div class="gm-res"></div>';
        var slots = card.querySelector('.gm-slots'), pool = card.querySelector('.gm-pool');
        for (var s = 0; s < n; s++) slots.appendChild(api.el('<button class="gm-slot" data-s="' + s + '"><b>' + (s + 1) + '</b><span class="muted">—</span></button>'));
        order.forEach(function (k) {
          var st = P.steps[k];
          var b = api.el('<button class="gm-card" data-k="' + k + '"><code>' + api.esc(st[0]) + '</code>' + api.esc(st[1]) + '</button>');
          b.onclick = function () { if (graded || b.disabled) return; placed.push(k); b.disabled = true; paint(); };
          pool.appendChild(b);
        });
        slots.onclick = function (e) {
          var t = e.target.closest && e.target.closest('.gm-slot'); if (!t || graded) return;
          var s2 = +t.getAttribute('data-s'); if (s2 >= placed.length) return;
          var k = placed.splice(s2, 1)[0];
          pool.querySelector('[data-k="' + k + '"]').disabled = false; paint();
        };
        function paint() {
          [].forEach.call(slots.children, function (el, s3) {
            var k = placed[s3];
            el.classList.toggle('on', k != null);
            el.innerHTML = '<b>' + (s3 + 1) + '</b>' + (k != null ? '<span><code>' + api.esc(P.steps[k][0]) + '</code>' + api.esc(P.steps[k][1]) + '</span>' : '<span class="muted">—</span>');
          });
          card.querySelector('.grade').disabled = placed.length < n;
        }
        card.querySelector('.grade').onclick = function () {
          if (graded || placed.length < n) return;
          graded = true; this.disabled = true;
          var g = 0;
          [].forEach.call(slots.children, function (el, s4) {
            var good = placed[s4] === s4; if (good) g++;
            el.classList.remove('on'); el.classList.add(good ? 'good' : 'bad'); el.disabled = true;
          });
          [].forEach.call(pool.children, function (b2) { b2.disabled = true; });
          totalSlots += n; goodSlots += g; if (g === n) perfect++;
          var right = P.steps.map(function (st2, k2) { return (k2 + 1) + '. ' + st2[0] + ' — ' + st2[1]; });
          var res = card.querySelector('.gm-res');
          res.innerHTML = (g === n ? '<span class="ok">✅ 완벽한 순서!</span>' : '<span class="no">제자리 ' + g + ' / ' + n + '</span>') +
            '<div class="explain" style="margin-top:8px"><b>수업 예시 순서</b><br>' + right.map(api.esc).join('<br>') + '<br><br>' + api.esc(P.why) + '</div>';
          if (g === n) fxOk(api, card.querySelector('.gm-task')); else {
            fxNo(api, card.querySelector('.gm-task'));
            var mine = placed.map(function (k3) { return P.steps[k3][0]; }).join(' → ');
            var w = { unit: UNIT_TAG.order, q: '「' + P.part + '」 을 그리는 명령 순서', mine: mine, right: P.steps.map(function (st3) { return st3[0]; }).join(' → '), ex: P.why };
            wrong.push(P.part + ' → ' + w.right); cards.push(w); api.pushWrong(w);
          }
          var nx = api.el('<div class="row" style="margin-top:10px"><button class="btn btn-primary">' + (pi + 1 >= list.length ? '결과 보기' : '다음 부품 →') + '</button></div>');
          res.appendChild(nx);
          nx.querySelector('button').onclick = function () {
            this.disabled = true; pi++;
            if (pi >= list.length) api.done({ score: Math.round(goodSlots / totalSlots * 100), correct: perfect, total: list.length, wrong: wrong, wrongCards: cards, sec: Math.round((Date.now() - t0) / 1000) });
            else { show(); card.scrollIntoView && card.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
          };
        };
      }
      show();
    }
  });

  /* ═════════════ 🗂️ 도면층 상황 판단 ═════════════
     답 4가지(끄기 · 동결 · 잠금 · 분리) — 상황마다 하나만 맞게. 배우기 Ⅱ·Ⅸ단원 내용. */
  var OPTS = [
    { id: 'off', ic: '💡', name: '끄기', cmd: 'LAYOFF' },
    { id: 'frz', ic: '❄️', name: '동결', cmd: 'LAYFRZ' },
    { id: 'lck', ic: '🔒', name: '잠금', cmd: 'LAYLCK' },
    { id: 'iso', ic: '🎯', name: '분리', cmd: 'LAYISO' }
  ];
  var SCN = [
    { a: 'off', s: '지금 그리고 있는 <b>현재 도면층</b>(외형선)을 잠깐 안 보이게 하고 싶다. 다른 도면층은 건드리지 않고 지금 도면층도 유지한다.',
      ex: '현재 도면층은 동결할 수 없습니다. 잠깐 숨기기만 할 때는 끄기 — 현재 도면층도 끌 수 있습니다.' },
    { a: 'off', s: '경계(BO)를 잡는 동안 <b>치수 도면층 하나만</b> 1~2분 숨겼다가 바로 다시 보이게 할 것이다. 재생성 대상에는 남겨 두며 동결하지 않는다.',
      ex: '잠깐만 숨길 도면층 하나 — 끄기면 충분합니다. 동결은 오래 안 쓸 때 계산에서 빼려는 것, 분리는 나머지를 다 숨기는 것입니다.' },
    { a: 'off', s: '도면층 특성 관리자에서 <b>전구</b> 아이콘을 눌러 한 것과 같은 일을, 화면의 객체를 클릭해서 하고 싶다.',
      ex: '전구 = 켜기/끄기입니다. 객체를 클릭해 그 도면층을 끄는 명령이 LAYOFF 입니다.' },
    { a: 'frz', s: '설비 배치도가 너무 무겁다. 오늘은 안 쓸 배관 도면층을 안 보이게 하고 <b>재생성 계산에서도 빼서</b> 가볍게 하고 싶다.',
      ex: '동결은 안 보이게 할 뿐 아니라 재생성 계산에서도 빠져 큰 도면이 가벼워집니다.' },
    { a: 'frz', s: '숨겨 둔 치수가 <b>Ctrl+A → 지우기</b>에 같이 지워지는 사고를 막으면서, 화면에서는 <b>안 보이게</b> 하고 싶다.',
      ex: '끄기는 숨기기만 해서 Ctrl+A 에 잡힙니다. 동결은 컴퓨터가 인식하지 않아 전체 선택에도 안 잡힙니다. 잠금은 보이는 채로 두는 것이라 「안 보이게」가 안 됩니다.' },
    { a: 'frz', s: '도면층 특성 관리자에서 <b>해(눈꽃)</b> 아이콘을 눌러 한 것과 같은 일을, 화면의 객체를 클릭해서 하고 싶다.',
      ex: '해 ↔ 눈꽃 = 해동/동결입니다. 객체를 클릭해 그 도면층을 동결하는 명령이 LAYFRZ 입니다.' },
    { a: 'lck', s: '중심선은 <b>보면서 객체 스냅으로 잡아야</b> 하지만, 실수로 옮기거나 지우지는 않게 하고 싶다.',
      ex: '잠금은 보이고 객체 스냅도 잡히지만 고칠 수 없습니다. 끄기·동결은 숨기고, 분리는 나머지 도면층의 상태를 바꿉니다.' },
    { a: 'lck', s: '표제란을 <b>화면에 그대로 둔 채</b>, 외형선만 걸치기로 STRETCH 할 때 표제란이 같이 움직이지 않게 하고 싶다.',
      ex: '잠긴 도면층의 객체는 걸치기로 함께 골라도 움직이지 않습니다. 보이는 채로 지키려면 잠금입니다.' },
    { a: 'lck', s: '<b>흐리게 보이더라도</b> 괜찮으니 보이는 채로 두고, 손댈 수만 없게 하고 싶다.',
      ex: '잠금 = 보이지만(흐리게) 못 고침. 나중에 LAYULK 로 풉니다.' },
    { a: 'iso', s: '조립도에서 <b>볼트 도면층 하나만 남기고 나머지를 한꺼번에</b> 숨겨 볼트 개수를 센 뒤 원래대로 되돌리고 싶다.',
      ex: '분리(LAYISO)는 설정에 따라 고른 객체의 도면층만 남기고 나머지를 한꺼번에 끄거나 흐리게 합니다. 다 보면 LAYUNISO 로 직전 상태로 돌아갑니다.' },
    { a: 'iso', s: '센서 도면층 하나만 놓고 작업하고 싶다. 다른 도면층 스무 개를 <b>하나씩 끄기는 너무 번거롭다</b>.',
      ex: '하나씩 LAYOFF 하는 대신 분리 한 번 — 남길 도면층의 객체만 고르면 됩니다.' },
    { a: 'iso', s: '화면의 객체 하나를 클릭해 <b>그 도면층만 보이게</b> 하고, 다 보고 나면 명령 한 번으로 직전 상태로 돌리고 싶다.',
      ex: '「그것만 보이게 + 직전 상태로 되돌리기」가 분리(LAYISO)와 분리 해제(LAYUNISO)의 짝입니다.' }
  ];

  GAMES.push({
    id: 'layer', icon: '🗂️', name: '도면층 상황 판단',
    desc: '현장 상황을 읽고 <b>끄기 · 동결 · 잠금 · 분리</b> 중 맞는 것을 고릅니다. 12상황.',
    start: function (box, api) {
      css();
      var r = api.rnd('game|layer'), list = api.shuffle(SCN, r), N = list.length;
      var i = 0, ok = 0, combo = 0, wrong = [], cards = [], t0 = Date.now();
      box.innerHTML = '';
      var card = api.el('<div class="card"></div>');
      box.appendChild(card);
      function name(id) { var o = OPTS.filter(function (x) { return x.id === id; })[0]; return o.ic + ' ' + o.name + '(' + o.cmd + ')'; }
      function show() {
        var q = list[i];
        card.innerHTML =
          '<div class="gm-top"><span>' + (i + 1) + ' / ' + N + '</span>' + (combo >= 2 ? '<span class="pill">🔥 ' + combo + '콤보</span>' : '') + '<span class="sp">맞힘 <b>' + ok + '</b></span></div>' +
          '<div class="progress"><i style="width:' + (i / N * 100) + '%"></i></div>' +
          '<div class="muted" style="font-size:13px">이 상황에 맞는 도면층 처리는?</div>' +
          '<div class="gm-scene">' + q.s + '</div>' +
          '<div class="gm-opts"></div><div class="gm-res"></div>';
        var opts = card.querySelector('.gm-opts');
        OPTS.forEach(function (o) {
          var b = api.el('<button class="gm-opt" data-id="' + o.id + '">' + o.ic + ' ' + o.name + '<small>' + o.cmd + '</small></button>');
          b.onclick = function () { pick(o.id, b); };
          opts.appendChild(b);
        });
      }
      function pick(id, btn) {
        var q = list[i];
        if (card.querySelector('.gm-opt:disabled')) return;     /* 채점 1회 */
        var good = id === q.a;
        [].forEach.call(card.querySelectorAll('.gm-opt'), function (b) {
          b.disabled = true;
          if (b.getAttribute('data-id') === q.a) b.classList.add('correct');
          else if (b === btn) b.classList.add('wrong');
        });
        if (good) { ok++; combo++; fxOk(api, btn); } else {
          combo = 0; fxNo(api, btn);
          var plain = q.s.replace(/<[^>]+>/g, '');
          var w = { unit: UNIT_TAG.layer, q: plain, mine: name(id), right: name(q.a), ex: q.ex };
          wrong.push(plain.slice(0, 30) + '… → ' + name(q.a)); cards.push(w); api.pushWrong(w);
        }
        var res = card.querySelector('.gm-res');
        res.innerHTML = '<div class="explain"><b>' + (good ? '맞았습니다' : '정답은 ' + name(q.a)) + '</b><br>' + q.ex + '</div>';
        var nx = api.el('<div class="row" style="margin-top:10px"><button class="btn btn-primary">' + (i + 1 >= N ? '결과 보기' : '다음 상황 →') + '</button></div>');
        res.appendChild(nx);
        nx.querySelector('button').onclick = function () {
          this.disabled = true; i++;
          if (i >= N) api.done({ score: Math.round(ok / N * 100), correct: ok, total: N, wrong: wrong, wrongCards: cards, sec: Math.round((Date.now() - t0) / 1000) });
          else show();
        };
      }
      show();
    }
  });
})();
