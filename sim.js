/* ══════════════════════════════════════════════════════════════
   오토캐드 마스터 — 🖥️ 명령행 시뮬레이터 엔진 + 미션 1~3  (상자 E, 2026-12-07)
   화면은 sim.html. index.html 도 이 파일을 불러 **미션 수만** 센다(홈 카드 「미션 N개」).

   ▸ 지킬 약속 (B 가 정한 틀)
     1) 미션은 전역 배열 window.SIM_MISSIONS 에 push 한다. sim-missions.js(E2)가 4~12 를 이어서 push.
     2) 엔진은 window.SIM 하나에 담고, **SIM.boot(root) 를 부를 때만** 화면을 만든다.
        (불러올 때 DOM·캔버스를 만지는 코드 금지 — index.html 이 이 파일을 불러 미션 수만 센다)
     3) sim.html?m=N 이면 미션 N 을 바로 연다. ?rc= · ?fix= 같은 다른 파라미터는 그대로 둔다.
     4) 결과 제출: ResultCollector.attach(…, { mode:'시뮬레이터 미션 N' }) — tool 은 「오토캐드」(collector.js data-tool).
        계급: Rank.award(점수, { mode:'시뮬레이터 미션 N' }).
     5) 전역 이름은 SIM · SIM_MISSIONS 만. FIG · FIGS · SLIDEFIG 를 만들지 말 것.

   ▸ 이 시뮬레이터가 아는 명령 (단축키는 _작업/오토캐드반영/A2/단축키.csv · 표준 acad.pgp 와 같음)
     LINE(L) · CIRCLE(C: 중심 → 반지름 / D 지름) · RECTANG(REC) · ARC(A: 3점) · OFFSET(O) · TRIM(TR) · EXTEND(EX)
     ERASE(E) · COPY(CO·CP) · MOVE(M) · MIRROR(MI) · ROTATE(RO, 옵션 C 복사) · FILLET(F, 옵션 R) · CHAMFER(CHA, 옵션 D)
     ARRAY(AR: 원형 PO · 직사각형 R) · ARRAYPOLAR · ARRAYRECT · EXPLODE(X) · DIST(DI) · ZOOM(Z: E 범위 · A 전체) · U(되돌리기)
     키: Enter = Space = 입력 끝 · 빈 Enter = 마지막 명령 다시 · Esc = 취소 · Ctrl+Z = U · Delete = 고른 것 지우기
         F3 객체 스냅(끝점 · 중간점 · 중심 · 교차점) · F8 직교 · F12 동적 입력
     좌표: 첫 점 x,y(절대) · 둘째 점부터 — 동적 입력 켜짐(2027 기본)이면 x,y 가 **자동 상대**, `#x,y` = 절대,
           `@dx,dy` = 늘 상대, `거리<각도` = 극좌표, 숫자만 = 마우스 방향으로 그 거리(직교 켜면 가로·세로).
     TRIM/EXTEND 는 2021~ 기본 「빠른 작업」(경계를 고르지 않고 바로 지울 부분 클릭, Shift+클릭 = 반대 명령).
     단순화(화면 도움말에도 적음): 배열은 연관 배열이 아니라 낱개 복사 · FILLET/CHAMFER 는 선과 선만 ·
     EXTEND 는 선만 · 사각형(REC)은 닫힌 폴리선 하나(OFFSET 하면 사각형째), TRIM/FILLET 때는 저절로 분해.

   ▸ 미션 한 개의 모양 — E2 는 이 모양 그대로 sim-missions.js 에 push 한다
     SIM_MISSIONS.push({
       no    : 4,                                   // 화면 번호(1부터, 겹치지 않게)
       title : '베이스 판 — 간격 띄우기',            // 칩·제목
       part  : '베이스 판',                         // 부품 이름(짧게)
       goal  : '무엇을 그리나 한두 문장. 시작점(보통 0,0)을 꼭 밝힌다.',
       uses  : ['REC','O','F'],                     // 쓰는 명령(단축키) — 화면 「쓰는 명령」 칩
       target: [                                    // 정답 도형 — 채점 기준(순서·방향 무관, 오차 0.01 mm 미만 · 겹친 선은 감점)
         {t:'rect', a:[0,0], b:[80,50]},            //   사각형 = 선 4개로 풀어 비교
         {t:'line', a:[0,0], b:[10,0]},
         {t:'circle', c:[8,8], r:3},
         {t:'arc', c:[15,15], r:5, from:180, to:270},  // 호: from° 에서 to° 까지 시계 반대 방향
         {t:'pl', p:[[0,0],[10,0],[10,5]], closed:false}
       ],                                           //   한 직선 위에 이어진 선 조각은 하나로 합쳐 비교한다
       dims  : [                                    // 목표 도면에 그릴 치수(채점과 무관, 보기용) — 꼭 넣을 것
         {k:'h', a:[0,0], b:[80,0], at:-10},        //   가로 치수: 치수선 y=at, 글자는 길이(또는 t:'…')
         {k:'v', a:[80,0], b:[80,50], at:90},       //   세로 치수: 치수선 x=at
         {k:'dia', c:[8,8], r:3, ang:45, t:'4×Ø6'}, //   지름·반지름 지시선(ang = 원 위 어느 각도에서 뺄지)
         {k:'cl', c:[0,0], r:40, t:'PCD 80'},       //   가는 쇄선 원(피치원) + 글씨 — 채점 안 함
         {k:'txt', p:[40,-18], t:'두께 3'}          //   아무 글씨
       ],
       steps : [                                    // 📖 풀이 보기 — 명령행에 차례로 치는 것을 그대로 재생
         {say:'화면에 띄울 설명 한 줄', keys:['REC','0,0','@80,50']},
         {say:'…', keys:['O','5',{pick:[40,0]},{pick:[40,10]},'']}
       ],                                           //   keys: 문자열 = 치고 Enter('' = Enter 만) ·
                                                    //         {pick:[x,y]} = 그 도면 좌표를 클릭(스냅 없이) · {pick:[x,y],shift:true}
                                                    //         {box:[x1,y1,x2,y2]} = 두 구석으로 상자 선택(x1<x2 윈도우, x1>x2 걸치기)
       par   : {cmds:3, sec:150},                   // 별 기준: 명령 수 이하 · 시간(초) 이하 (정확 100점이 별 하나 더)
       tip   : '끝나고 보여 줄 한 줄 팁(선택)'
     });
     💡 힌트 단추는 steps 의 첫 key(명령 이름)만 차례로 알려 준다 — 값·좌표는 보여 주지 않는다(정답 유출 3원칙).
     ✔ 새 미션을 넣으면 sim.html?m=번호 → 📖 풀이 보기를 끝까지 → ✅ 채점 이 **100점**인지 꼭 확인할 것.
   ══════════════════════════════════════════════════════════════ */
window.SIM_MISSIONS = window.SIM_MISSIONS || [];

/* ───────────── 미션 1~3 (파일럿) ───────────── */
(function () {
  var M = window.SIM_MISSIONS;
  var r3 = 34.64101615137755;   // 40 × cos30°
  M.push({
    no: 1, title: '가스켓 — 사각형과 구멍 4개', part: '가스켓',
    goal: '80×50 가스켓 판에 지름 6 구멍 4개를 뚫습니다. 왼쪽 아래 모서리를 0,0 에 놓고, 구멍 중심은 모서리에서 가로·세로 8 안쪽입니다.',
    uses: ['REC', 'C', 'CO'],
    target: [
      { t: 'rect', a: [0, 0], b: [80, 50] },
      { t: 'circle', c: [8, 8], r: 3 }, { t: 'circle', c: [72, 8], r: 3 },
      { t: 'circle', c: [72, 42], r: 3 }, { t: 'circle', c: [8, 42], r: 3 }
    ],
    dims: [
      { k: 'h', a: [0, 0], b: [80, 0], at: -13 },
      { k: 'v', a: [80, 0], b: [80, 50], at: 93 },
      { k: 'h', a: [0, 0], b: [8, 8], at: -6 },
      { k: 'v', a: [0, 0], b: [8, 8], at: -6 },
      { k: 'dia', c: [72, 42], r: 3, ang: 45, t: '4×Ø6' }
    ],
    steps: [
      { say: '사각형부터 — REC, 첫 구석점 0,0 → 다른 구석점은 @80,50 (가로 80 · 세로 50)', keys: ['REC', '0,0', '@80,50'] },
      { say: '왼쪽 아래 구멍 — C, 중심 8,8 → 지름 옵션 D → 6', keys: ['C', '8,8', 'D', '6'] },
      { say: '나머지 3개는 복사 — CO, 원 고르고 Enter → 기준점 8,8 → 떨어진 만큼 @64,0 · @64,34 · @0,34 → Enter', keys: ['CO', { pick: [11, 8] }, '', '8,8', '@64,0', '@64,34', '@0,34', ''] }
    ],
    par: { cmds: 3, sec: 150 },
    tip: '같은 구멍은 하나만 그리고 COPY — 기준점을 구멍 중심으로 잡으면 「얼마나 떨어졌나」만 치면 됩니다.'
  });
  M.push({
    no: 2, title: 'L 브래킷 — 상대 좌표와 모깎기', part: 'L 브래킷',
    goal: '두께 10 인 L 브래킷 옆모습입니다. 왼쪽 아래를 0,0 에서 시작해 LINE 한 번으로 둘레를 그리고, 안쪽 모서리를 R5 로 모깎기합니다. 구멍 Ø5 두 개의 중심은 (45,5) 와 (5,30) 입니다.',
    uses: ['L', 'F', 'C'],
    target: [
      { t: 'line', a: [0, 0], b: [60, 0] }, { t: 'line', a: [60, 0], b: [60, 10] },
      { t: 'line', a: [60, 10], b: [15, 10] }, { t: 'arc', c: [15, 15], r: 5, from: 180, to: 270 },
      { t: 'line', a: [10, 15], b: [10, 40] }, { t: 'line', a: [10, 40], b: [0, 40] },
      { t: 'line', a: [0, 40], b: [0, 0] },
      { t: 'circle', c: [45, 5], r: 2.5 }, { t: 'circle', c: [5, 30], r: 2.5 }
    ],
    dims: [
      { k: 'h', a: [0, 0], b: [60, 0], at: -12 },
      { k: 'v', a: [60, 0], b: [60, 10], at: 67 },
      { k: 'v', a: [0, 0], b: [0, 40], at: -9 },
      { k: 'h', a: [0, 40], b: [10, 40], at: 46 },
      { k: 'h', a: [0, 0], b: [45, 5], at: -5 },
      { k: 'r', c: [15, 15], r: 5, ang: 225, t: 'R5' },
      { k: 'dia', c: [45, 5], r: 2.5, ang: 60, t: '2×Ø5' }
    ],
    steps: [
      { say: '둘레를 LINE 한 번에 — 첫 점 0,0 → 다음 점은 @ 상대 좌표 → 마지막은 C(닫기)', keys: ['L', '0,0', '@60,0', '@0,10', '@-50,0', '@0,30', '@-10,0', 'C'] },
      { say: '안쪽 모서리 모깎기 — F, R → 5, 그다음 가로선과 세로선을 차례로 클릭', keys: ['F', 'R', '5', { pick: [30, 10] }, { pick: [10, 25] }] },
      { say: '구멍 Ø5 — C, 중심 45,5 → D → 5. 두 번째는 빈 Enter 로 CIRCLE 다시 → 5,30 → D → 5', keys: ['C', '45,5', 'D', '5', '', '5,30', 'D', '5'] }
    ],
    par: { cmds: 4, sec: 200 },
    tip: '모깎기 반지름은 R 로 먼저 정하고 선을 고릅니다. 반지름이 0 이면 모서리가 뾰족하게 이어집니다.'
  });
  M.push({
    no: 3, title: '플랜지 — 원과 원형 배열', part: '플랜지',
    goal: '지름 100 플랜지의 정면도입니다. 중심을 0,0 에 놓고 가운데 구멍 Ø40, 볼트 구멍 Ø10 여섯 개를 피치원 지름(PCD) 80 위에 같은 간격으로 둡니다. 첫 볼트 구멍은 맨 위(0,40)입니다.',
    uses: ['C', 'AR'],
    target: [
      { t: 'circle', c: [0, 0], r: 50 }, { t: 'circle', c: [0, 0], r: 20 },
      { t: 'circle', c: [0, 40], r: 5 }, { t: 'circle', c: [-r3, 20], r: 5 }, { t: 'circle', c: [-r3, -20], r: 5 },
      { t: 'circle', c: [0, -40], r: 5 }, { t: 'circle', c: [r3, -20], r: 5 }, { t: 'circle', c: [r3, 20], r: 5 }
    ],
    dims: [
      { k: 'cl', c: [0, 0], r: 40, t: 'PCD 80' },
      { k: 'dia', c: [0, 0], r: 50, ang: 20, t: 'Ø100' },
      { k: 'dia', c: [0, 0], r: 20, ang: -40, t: 'Ø40' },
      { k: 'dia', c: [0, 40], r: 5, ang: 45, t: '6×Ø10' }
    ],
    steps: [
      { say: '바깥 원 — C, 중심 0,0 → 반지름 50', keys: ['C', '0,0', '50'] },
      { say: '가운데 구멍 — 빈 Enter 로 CIRCLE 다시 → 0,0 → D → 40', keys: ['', '0,0', 'D', '40'] },
      { say: '볼트 구멍 하나 — PCD 80 이니 중심에서 위로 40: 0,40 → D → 10', keys: ['C', '0,40', 'D', '10'] },
      { say: '원형 배열 — ARRAYPOLAR, 볼트 구멍 고르고 Enter → 중심 0,0 → 항목 수 6 → 채울 각도는 Enter(360)', keys: ['ARRAYPOLAR', { pick: [5, 40] }, '', '0,0', '6', ''] }
    ],
    par: { cmds: 4, sec: 150 },
    tip: '같은 간격으로 빙 둘러 놓인 구멍은 하나만 그리고 원형 배열 — 개수와 중심만 정하면 됩니다.'
  });
})();

/* ───────────── 엔진 ───────────── */
window.SIM = window.SIM || {};
(function (SIM) {
  'use strict';
  var TAU = Math.PI * 2, TOL = 0.01;

  /* ── 기하 ── */
  function add(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function mul(a, k) { return [a[0] * k, a[1] * k]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1]; }
  function crs(a, b) { return a[0] * b[1] - a[1] * b[0]; }
  function len(a) { return Math.sqrt(dot(a, a)); }
  function dist(a, b) { return len(sub(a, b)); }
  function unit(a) { var l = len(a) || 1; return [a[0] / l, a[1] / l]; }
  function perp(a) { return [-a[1], a[0]]; }
  function angOf(c, p) { return Math.atan2(p[1] - c[1], p[0] - c[0]); }
  function nA(a) { a %= TAU; if (a < 0) a += TAU; return a; }
  function polar(c, r, a) { return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]; }
  function rot(p, c, a) { var d = sub(p, c), s = Math.sin(a), k = Math.cos(a); return [c[0] + d[0] * k - d[1] * s, c[1] + d[0] * s + d[1] * k]; }
  function refl(p, a, b) { var d = unit(sub(b, a)), v = sub(p, a), pr = mul(d, dot(v, d)); return add(a, sub(mul(pr, 2), v)); }
  function deg(r) { return r * 180 / Math.PI; }
  function rad(d) { return d * Math.PI / 180; }
  function fmt(n) { var s = (Math.round(n * 10000) / 10000).toFixed(4); return s.replace(/\.?0+$/, '') || '0'; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function arcEnd(e) { return polar(e.c, e.r, e.a0 + e.sw); }
  function arcStart(e) { return polar(e.c, e.r, e.a0); }
  function onArc(q, p) { if (q.t !== 'arc') return true; return nA(angOf(q.c, p) - q.a0) <= q.sw + 1e-6; }
  function mkArc(c, r, a0, sw) { return { t: 'arc', c: c, r: r, a0: nA(a0), sw: sw }; }

  /* 객체 → 기본 도형(선 · 원 · 호). 폴리선은 선 조각으로 */
  function prims(e) {
    if (e.t !== 'pl') return [e];
    var out = [], p = e.p, n = p.length;
    for (var i = 0; i < n - 1; i++) out.push({ t: 'line', a: p[i], b: p[i + 1] });
    if (e.closed && n > 2) out.push({ t: 'line', a: p[n - 1], b: p[0] });
    return out;
  }
  /* 두 기본 도형의 교점. inf = p(선)를 무한 직선으로 */
  function inter(p, q, inf) {
    if (p.t === 'line' && q.t === 'line') return iLL(p, q, inf);
    if (p.t === 'line') return iLC(p, q, inf);
    if (q.t === 'line') return inf ? [] : iLC(q, p, false);
    return iCC(p, q);
  }
  function iLL(p, q, inf) {
    var r = sub(p.b, p.a), s = sub(q.b, q.a), den = crs(r, s);
    if (Math.abs(den) < 1e-12) return [];
    var qp = sub(q.a, p.a), t = crs(qp, s) / den, u = crs(qp, r) / den, e = 1e-9;
    if (!inf && (t < -e || t > 1 + e)) return [];
    if (u < -e || u > 1 + e) return [];
    return [add(p.a, mul(r, t))];
  }
  function iLC(p, q, inf) {
    var d = sub(p.b, p.a), f = sub(p.a, q.c), A = dot(d, d), B = 2 * dot(f, d), C = dot(f, f) - q.r * q.r;
    var disc = B * B - 4 * A * C;
    if (disc < -1e-9 || A < 1e-18) return [];
    disc = Math.sqrt(Math.max(0, disc));
    var ts = disc < 1e-9 ? [-B / (2 * A)] : [(-B - disc) / (2 * A), (-B + disc) / (2 * A)], out = [];
    ts.forEach(function (t) {
      if (!inf && (t < -1e-9 || t > 1 + 1e-9)) return;
      var pt = add(p.a, mul(d, t));
      if (onArc(q, pt)) out.push(pt);
    });
    return out;
  }
  function iCC(p, q) {
    var d = dist(p.c, q.c);
    if (d < 1e-12 || d > p.r + q.r + 1e-9 || d < Math.abs(p.r - q.r) - 1e-9) return [];
    var a = (p.r * p.r - q.r * q.r + d * d) / (2 * d), h = Math.sqrt(Math.max(0, p.r * p.r - a * a));
    var u = unit(sub(q.c, p.c)), m = add(p.c, mul(u, a)), n = perp(u);
    var pts = h < 1e-9 ? [m] : [add(m, mul(n, h)), add(m, mul(n, -h))];
    return pts.filter(function (pt) { return onArc(p, pt) && onArc(q, pt); });
  }
  function distSeg(p, a, b) {
    var d = sub(b, a), l2 = dot(d, d), t = l2 ? Math.max(0, Math.min(1, dot(sub(p, a), d) / l2)) : 0;
    return dist(p, add(a, mul(d, t)));
  }
  function distPrim(e, p) {
    if (e.t === 'line') return distSeg(p, e.a, e.b);
    var dc = dist(p, e.c);
    if (e.t === 'circle' || onArc(e, p)) return Math.abs(dc - e.r);
    return Math.min(dist(p, arcStart(e)), dist(p, arcEnd(e)));
  }
  function distEnt(e, p) { return Math.min.apply(null, prims(e).map(function (q) { return distPrim(q, p); })); }
  /* 화면 상자 선택용: 객체를 꺾은선으로 */
  function poly(e) {
    if (e.t === 'line') return [e.a, e.b];
    if (e.t === 'pl') { var p = e.p.slice(); if (e.closed) p.push(e.p[0]); return p; }
    var a0 = e.t === 'arc' ? e.a0 : 0, sw = e.t === 'arc' ? e.sw : TAU, n = Math.max(8, Math.ceil(sw / TAU * 72)), out = [];
    for (var i = 0; i <= n; i++) out.push(polar(e.c, e.r, a0 + sw * i / n));
    return out;
  }
  function bboxOf(list) {
    var b = [Infinity, Infinity, -Infinity, -Infinity];
    list.forEach(function (e) {
      var pts = e.t === 'circle' ? [[e.c[0] - e.r, e.c[1] - e.r], [e.c[0] + e.r, e.c[1] + e.r]] : poly(e);
      pts.forEach(function (p) { b[0] = Math.min(b[0], p[0]); b[1] = Math.min(b[1], p[1]); b[2] = Math.max(b[2], p[0]); b[3] = Math.max(b[3], p[1]); });
    });
    return isFinite(b[0]) ? b : null;
  }
  function segRect(a, b, r) {   // r = [x1,y1,x2,y2] 정규화된 상자
    function inside(p) { return p[0] >= r[0] && p[0] <= r[2] && p[1] >= r[1] && p[1] <= r[3]; }
    if (inside(a) || inside(b)) return true;
    var c = [[r[0], r[1]], [r[2], r[1]], [r[2], r[3]], [r[0], r[3]]];
    for (var i = 0; i < 4; i++) if (iLL({ a: a, b: b }, { a: c[i], b: c[(i + 1) % 4] }, false).length) return true;
    return false;
  }

  /* 미션 정의 도형 → 엔진 객체 */
  function fromSpec(s) {
    if (s.t === 'rect') { var a = s.a, b = s.b; return [{ t: 'pl', closed: true, p: [[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]] }]; }
    if (s.t === 'arc') { var sw = nA(rad(s.to) - rad(s.from)) || TAU; return [mkArc(s.c.slice(), s.r, rad(s.from), sw)]; }
    if (s.t === 'line') return [{ t: 'line', a: s.a.slice(), b: s.b.slice() }];
    if (s.t === 'circle') return [{ t: 'circle', c: s.c.slice(), r: s.r }];
    if (s.t === 'pl') return [{ t: 'pl', p: clone(s.p), closed: !!s.closed }];
    return [];
  }

  /* 객체 변환(이동·회전·대칭) */
  function xform(e, f, mirror) {
    var n = clone(e);
    if (e.t === 'line') { n.a = f(e.a); n.b = f(e.b); }
    else if (e.t === 'pl') n.p = e.p.map(f);
    else if (e.t === 'circle') n.c = f(e.c);
    else {
      n.c = f(e.c);
      var s = f(arcStart(e)), t = f(arcEnd(e));
      n.a0 = nA(angOf(n.c, mirror ? t : s));
    }
    return n;
  }

  /* ── 채점: 도형 정규화 → 짝 맞추기 ── */
  function normalize(list, off) {
    off = off || [0, 0];
    var lines = [], circles = [], arcs = [];
    list.forEach(function (e) {
      prims(e).forEach(function (q) {
        if (q.t === 'line') { if (dist(q.a, q.b) > 1e-6) lines.push([add(q.a, off), add(q.b, off)]); }
        else if (q.t === 'circle') circles.push({ c: add(q.c, off), r: q.r });
        else if (q.sw >= TAU - 1e-6) circles.push({ c: add(q.c, off), r: q.r });
        else arcs.push({ c: add(q.c, off), r: q.r, a0: q.a0, sw: q.sw });
      });
    });
    /* 이어서 그린 직선은 하나로 보되, 겹쳐 그린 구간은 여분으로 남긴다 */
    var groups = [];
    lines.forEach(function (s) {
      var d = unit(sub(s[1], s[0]));
      if (d[0] < -1e-9 || (Math.abs(d[0]) < 1e-9 && d[1] < 0)) d = mul(d, -1);
      var n = perp(d), off2 = dot(n, s[0]);
      var g = groups.filter(function (g) { return Math.abs(crs(g.d, d)) < 1e-6 && Math.abs(g.off - off2) < TOL / 2; })[0];
      if (!g) { g = { d: d, off: off2, n: n, iv: [] }; groups.push(g); }
      var t0 = dot(g.d, s[0]), t1 = dot(g.d, s[1]);
      g.iv.push([Math.min(t0, t1), Math.max(t0, t1)]);
    });
    var merged = [];
    groups.forEach(function (g) {
      g.iv.sort(function (a, b) { return a[0] - b[0]; });
      var cur = null;
      g.iv.forEach(function (iv) {
        if (cur && iv[0] <= cur[1] + TOL / 2) {
          if (iv[0] < cur[1] - TOL) merged.push([g, [iv[0], Math.min(iv[1], cur[1])]]);
          cur[1] = Math.max(cur[1], iv[1]);
        }
        else { if (cur) merged.push([g, cur]); cur = iv.slice(); }
      });
      if (cur) merged.push([g, cur]);
    });
    var segs = merged.map(function (m) {
      var g = m[0], base = mul(g.n, g.off);
      return { t: 'line', a: add(base, mul(g.d, m[1][0])), b: add(base, mul(g.d, m[1][1])) };
    });
    return segs.concat(circles.map(function (c) { return { t: 'circle', c: c.c, r: c.r }; }),
                       arcs.map(function (a) { return mkArc(a.c, a.r, a.a0, a.sw); }));
  }
  function same(p, q) {
    if (p.t !== q.t) return false;
    if (p.t === 'line') return (dist(p.a, q.a) < TOL && dist(p.b, q.b) < TOL) || (dist(p.a, q.b) < TOL && dist(p.b, q.a) < TOL);
    if (p.t === 'circle') return dist(p.c, q.c) < TOL && Math.abs(p.r - q.r) < TOL;
    return dist(p.c, q.c) < TOL && Math.abs(p.r - q.r) < TOL && dist(arcStart(p), arcStart(q)) < TOL && dist(arcEnd(p), arcEnd(q)) < TOL;
  }
  function gradeShapes(target, drawn) {
    function run(off) {
      var T = normalize(target), D = normalize(drawn, off), used = [], ok = [], miss = [];
      T.forEach(function (t) {
        var j = -1;
        for (var i = 0; i < D.length; i++) if (!used[i] && same(t, D[i])) { j = i; break; }
        if (j >= 0) { used[j] = true; ok.push(D[j]); } else miss.push(t);
      });
      var extra = D.filter(function (d, i) { return !used[i]; });
      return { ok: ok, miss: miss, extra: extra, total: T.length, off: off };
    }
    var a = run([0, 0]), best = a;
    var bt = bboxOf(target.map(function (s) { return s; })), bd = bboxOf(drawn);
    if (bt && bd && drawn.length) {
      var b = run([bt[0] - bd[0], bt[1] - bd[1]]);
      // 원점이 정해진 과제다. 평행 이동은 진단에만 쓰고 실제 좌표로 채점한다.
      if (b.ok.length > a.ok.length) best.off = b.off;
    }
    best.score = Math.max(0, Math.round(100 * best.ok.length / Math.max(1, best.total)) - 5 * best.extra.length);
    return best;
  }
  function describe(s) {
    function P(p) { return '(' + fmt(p[0]) + ', ' + fmt(p[1]) + ')'; }
    if (s.t === 'line') return '선 ' + P(s.a) + '–' + P(s.b);
    if (s.t === 'circle') return '원 중심 ' + P(s.c) + ' 지름 ' + fmt(s.r * 2);
    return '호 중심 ' + P(s.c) + ' 반지름 ' + fmt(s.r);
  }

  var CMDS = {
    LINE: 'LINE', L: 'LINE', CIRCLE: 'CIRCLE', C: 'CIRCLE', RECTANG: 'RECTANG', RECTANGLE: 'RECTANG', REC: 'RECTANG',
    ARC: 'ARC', A: 'ARC', OFFSET: 'OFFSET', O: 'OFFSET', TRIM: 'TRIM', TR: 'TRIM', EXTEND: 'EXTEND', EX: 'EXTEND',
    ERASE: 'ERASE', E: 'ERASE', COPY: 'COPY', CO: 'COPY', CP: 'COPY', MOVE: 'MOVE', M: 'MOVE', MIRROR: 'MIRROR', MI: 'MIRROR',
    ROTATE: 'ROTATE', RO: 'ROTATE', FILLET: 'FILLET', F: 'FILLET', CHAMFER: 'CHAMFER', CHA: 'CHAMFER',
    ARRAY: 'ARRAY', AR: 'ARRAY', ARRAYPOLAR: 'ARRAYPOLAR', ARRAYRECT: 'ARRAYRECT', EXPLODE: 'EXPLODE', X: 'EXPLODE',
    DIST: 'DIST', DI: 'DIST', ZOOM: 'ZOOM', Z: 'ZOOM', U: 'U', UNDO: 'U'
  };
  var KO = { LINE: '선', CIRCLE: '원', RECTANG: '직사각형', ARC: '호', OFFSET: '간격띄우기', TRIM: '자르기', EXTEND: '연장',
    ERASE: '지우기', COPY: '복사', MOVE: '이동', MIRROR: '대칭', ROTATE: '회전', FILLET: '모깎기', CHAMFER: '모따기',
    ARRAY: '배열', ARRAYPOLAR: '원형 배열', ARRAYRECT: '직사각형 배열', EXPLODE: '분해', DIST: '거리', ZOOM: '줌', U: '명령 취소' };
  SIM.cmdLabel = function (k) { var c = CMDS[String(k).toUpperCase()]; return c ? c + (c !== String(k).toUpperCase() ? '(' + String(k).toUpperCase() + ')' : '') + ' · ' + KO[c] : k; };

  /* ══════════════ 화면 ══════════════ */
  var CSS = '' +
    '.sim{--cad:#212830;--cad2:#2b3440;--ink:#e6edf3;--acc:#0f766e}' +
    '.sim .card{background:#fff;border:1px solid #e2e5ea;border-radius:14px;padding:12px 14px;margin:0 0 12px}' +
    '.sim-chips{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}' +
    '.sim-chip{border:1px solid #d5dae1;background:#fff;border-radius:999px;padding:6px 12px;font:inherit;font-size:13px;font-weight:700;cursor:pointer;color:#1c2430}' +
    '.sim-chip.on{background:#0f766e;border-color:#0f766e;color:#fff}' +
    '.sim-chip .st{color:#e0a800;margin-left:4px}' +
    '.sim h2{font-size:17px;margin:0 0 4px}.sim .goal{margin:0 0 8px;color:#333}' +
    '.sim .uses{display:flex;gap:5px;flex-wrap:wrap;margin:0 0 8px}.sim .uses span{background:#eef6f5;color:#0f5f59;border-radius:6px;padding:2px 7px;font-size:12px;font-weight:700}' +
    '.sim-btns{display:flex;gap:6px;flex-wrap:wrap;align-items:center}' +
    '.sim .b{border:1px solid #d5dae1;background:#fff;border-radius:10px;padding:8px 12px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;color:#1c2430}' +
    '.sim .b.pri{background:#0f766e;border-color:#0f766e;color:#fff}.sim .b:disabled{opacity:.45;cursor:default}' +
    '.sim .hud{margin-left:auto;font-size:13px;color:#555;font-variant-numeric:tabular-nums}' +
    '.sim .hint{margin-top:8px;background:#fff8e1;border:1px solid #f3d27a;border-radius:10px;padding:6px 10px;font-size:14px;display:none}' +
    '.sim-main{display:grid;grid-template-columns:280px 1fr;gap:12px;align-items:start}' +
    '.sim-tgt .lbl{font-weight:800;font-size:14px;margin-bottom:6px}.sim-tgt canvas{width:100%;height:240px;display:block;border-radius:8px;background:#fff;border:1px solid #eef0f3}' +
    '.sim-tgt .note{font-size:12px;color:#6b7684;margin-top:6px}' +
    '.sim-cad{position:relative;border-radius:12px;overflow:hidden;background:var(--cad);border:1px solid #11161c}' +
    '.sim-cad canvas{display:block;width:100%;height:460px;touch-action:none;cursor:none}' +
    '.sim-cap{position:absolute;left:10px;right:10px;top:10px;background:rgba(15,118,110,.93);color:#fff;border-radius:10px;padding:8px 12px;font-size:14px;font-weight:700;display:none;pointer-events:none}' +
    '.sim-zoom{position:absolute;right:8px;bottom:8px;display:flex;gap:4px}' +
    '.sim-zoom button{border:1px solid #3b4654;background:#2b3440;color:#dfe6ee;border-radius:8px;padding:4px 9px;font:inherit;font-size:13px;cursor:pointer}' +
    '.sim-stat{display:flex;gap:6px;flex-wrap:wrap;align-items:center;background:#2b3440;color:#c9d3dd;padding:6px 8px;font-size:12px;font-variant-numeric:tabular-nums}' +
    '.sim-stat .xy{min-width:150px}.sim-stat button{border:1px solid #46525f;background:#212830;color:#8794a1;border-radius:6px;padding:3px 8px;font:inherit;font-size:12px;cursor:pointer}' +
    '.sim-stat button.on{background:#0f766e;border-color:#14a397;color:#fff}' +
    '.sim-cmd{background:#1a2027;color:#d7dee6;font:13px/1.5 Consolas,"D2Coding","맑은 고딕",monospace;padding:6px 10px;border-radius:0 0 12px 12px}' +
    '.sim-cmd .hist{max-height:66px;overflow:hidden;color:#93a1ae;white-space:pre-wrap}.sim-cmd.big .hist{max-height:260px;overflow:auto}' +
    '.sim-cmd .row{display:flex;gap:6px;align-items:center;border-top:1px solid #2f3944;padding-top:4px;margin-top:2px}' +
    '.sim-cmd .pr{color:#ffd166;white-space:pre-wrap}.sim-cmd input{flex:1;min-width:60px;background:transparent;border:0;outline:0;color:#fff;font:inherit;font-size:14px;text-transform:uppercase}' +
    '.sim-pad{margin-top:8px;display:none}.sim-pad.on{display:block}' +
    '.sim-pad .cmds,.sim-pad .opts{display:flex;gap:4px;flex-wrap:wrap;margin-bottom:5px}' +
    '.sim-pad .keys{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-bottom:5px;max-width:420px}' +
    '.sim-pad .keys button{min-width:0}' +
    '.sim-pad .opts{flex-wrap:nowrap}.sim-pad .opts button{flex:1 1 0;min-width:0;padding:9px 2px;background:#fff8e1;border-color:#f3d27a;color:#7a5600}' +
    '.sim-pad button{flex:1 0 auto;min-width:40px;border:1px solid #cfd5dc;background:#fff;border-radius:8px;padding:9px 6px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;color:#1c2430}' +
    '.sim-pad .cmds button{background:#eef6f5;color:#0f5f59;font-size:12.5px;min-width:46px}' +
    '.sim-pad .keys button.w{background:#0f766e;color:#fff;border-color:#0f766e}' +
    '.sim-res{display:none}.sim-res .big{font-size:30px;font-weight:900}.sim-res .stars{font-size:24px;letter-spacing:2px;color:#e0a800}' +
    '.sim-res ul{margin:6px 0 0;padding-left:18px;font-size:13px}.sim-res .leg{font-size:13px;margin:6px 0}' +
    '.sim-res .leg i{display:inline-block;width:14px;height:3px;vertical-align:middle;margin:0 4px 0 10px}' +
    '.sim-help{font-size:13px;color:#444}.sim-help summary{font-weight:800;cursor:pointer}.sim-help td{padding:2px 8px;vertical-align:top}.sim-help code{background:#f1f3f6;border-radius:4px;padding:0 4px}' +
    '@media (max-width:760px){.sim-main{grid-template-columns:1fr}.sim-tgt canvas{height:180px}.sim-cad canvas{height:min(52vh,340px)}.sim .hud{margin-left:0;width:100%}}';

  var S;   // 화면 상태(하나)

  SIM.boot = function (root) {
    if (!root) return;
    if (!document.getElementById('simCss')) { var st = document.createElement('style'); st.id = 'simCss'; st.textContent = CSS; document.head.appendChild(st); }
    var Ms = window.SIM_MISSIONS.slice().sort(function (a, b) { return a.no - b.no; });
    root.innerHTML =
      '<div class="sim">' +
      '<div class="sim-chips"></div>' +
      '<div class="card sim-mis"><h2></h2><p class="goal"></p><div class="uses"></div>' +
      '<div class="sim-btns"><button class="b" data-a="show">📖 풀이 보기</button><button class="b" data-a="new">✍️ 새로 그리기</button>' +
      '<button class="b" data-a="hint">💡 힌트</button><button class="b pri" data-a="grade">✅ 채점</button><span class="hud"></span></div>' +
      '<div class="hint"></div></div>' +
      '<div class="card sim-res"></div>' +
      '<div class="sim-main">' +
      '<div class="card sim-tgt"><div class="lbl">🎯 목표 도면</div><canvas class="tgtc"></canvas><div class="note">치수 단위 mm · 채점은 모양과 위치(오차 0.01 mm 미만 · 겹친 선은 감점)</div></div>' +
      '<div><div class="sim-cad"><canvas class="cadc"></canvas><div class="sim-cap"></div>' +
      '<div class="sim-zoom"><button data-z="in" title="확대">＋</button><button data-z="out" title="축소">－</button><button data-z="ext" title="ZOOM 범위">범위</button></div></div>' +
      '<div class="sim-stat"><span class="xy">0, 0</span><button data-t="osnap" title="객체 스냅 (F3)">F3 스냅</button><button data-t="ortho" title="직교 (F8)">F8 직교</button>' +
      '<button data-t="dyn" title="동적 입력 (F12)">F12 동적 입력</button><button data-t="pad" title="명령 단추 · 숫자 키패드">⌨️ 키패드</button><button data-t="big" title="명령 기록 크게 (F2)">F2 기록</button></div>' +
      '<div class="sim-cmd"><div class="hist"></div><div class="row"><span class="pr">명령:</span><input class="cin" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="명령 입력"></div></div>' +
      '<div class="sim-pad"><div class="cmds"></div><div class="keys"></div><div class="opts"></div></div>' +
      '</div></div>' +
      '<details class="card sim-help"><summary>❓ 사용법 · 이 시뮬레이터가 아는 명령</summary>' + helpHTML() + '</details>' +
      '</div>';

    S = {
      root: root, ms: Ms, mi: null, ents: [], sel: [], undo: [], cur: null, cmd: null, last: null, lastPt: null,
      osnap: true, ortho: false, dyn: true, view: { x: 40, y: 25, s: 6 }, mouse: null, mscr: null, snap: null, hover: null,
      box: null, down: null, pan: null, mode: 'draw', graded: null, playing: false, cmdCount: 0, t0: 0, hintI: 0,
      offD: 10, filR: 0, chaD1: 0, chaD2: 0, arN: 6, arF: 360, rcN: 4, rrN: 3, rcD: 10, rrD: 10
    };
    S.q = function (sel) { return root.querySelector(sel); };
    S.cv = S.q('.cadc'); S.cx = S.cv.getContext('2d'); S.tv = S.q('.tgtc'); S.tx = S.tv.getContext('2d');
    S.inp = S.q('.cin'); S.pr = S.q('.pr'); S.hist = S.q('.hist');

    /* 미션 칩 */
    var chips = S.q('.sim-chips');
    Ms.forEach(function (m, i) {
      var b = document.createElement('button'); b.className = 'sim-chip'; b.setAttribute('data-i', i);
      b.innerHTML = '미션 ' + m.no + ' · ' + esc(m.part || m.title) + '<span class="st"></span>';
      b.onclick = function () { openMission(i); };
      chips.appendChild(b);
    });
    var fb = document.createElement('button'); fb.className = 'sim-chip'; fb.setAttribute('data-i', 'free'); fb.textContent = '✏️ 자유 연습';
    fb.onclick = function () { openMission(-1); };
    chips.appendChild(fb);

    /* 단추 */
    S.q('.sim-btns').onclick = function (e) {
      var a = e.target.getAttribute && e.target.getAttribute('data-a'); if (!a) return;
      if (a === 'show') playSolution(); else if (a === 'new') newDrawing(true); else if (a === 'hint') showHint(); else if (a === 'grade') grade();
    };
    S.q('.sim-stat').onclick = function (e) {
      var t = e.target.getAttribute && e.target.getAttribute('data-t'); if (!t) return;
      if (t === 'pad') { S.q('.sim-pad').classList.toggle('on'); padInputMode(); }
      else if (t === 'big') bigHist();
      else toggle(t);
      if (!isTouch()) S.inp.focus();
    };
    S.q('.sim-zoom').onclick = function (e) {
      var z = e.target.getAttribute && e.target.getAttribute('data-z'); if (!z) return;
      if (z === 'ext') zoomExt(); else zoomAt(z === 'in' ? 1.4 : 1 / 1.4, null);
      draw();
    };
    buildPad();
    if (isTouch() || window.innerWidth < 760) S.q('.sim-pad').classList.add('on');
    padInputMode();

    /* 캔버스 · 키 */
    var cv = S.cv;
    cv.addEventListener('pointerdown', onDown); cv.addEventListener('pointermove', onMove);
    cv.addEventListener('pointerup', onUp); cv.addEventListener('pointerleave', function () { S.mouse = null; S.mscr = null; S.snap = null; draw(); });
    cv.addEventListener('wheel', function (e) { e.preventDefault(); zoomAt(e.deltaY < 0 ? 1.2 : 1 / 1.2, scr(e)); draw(); }, { passive: false });
    cv.addEventListener('contextmenu', function (e) { e.preventDefault(); if (!S.playing) submit(''); });
    cv.addEventListener('dblclick', function (e) { if (e.button === 1) { zoomExt(); draw(); } });
    S.inp.addEventListener('keydown', onKey);
    document.addEventListener('keydown', function (e) {
      if (e.target === S.inp) return;
      var tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable) return;
      if (/^F(2|3|8|12)$/.test(e.key) || e.key === 'Escape' || e.key === 'Enter' || e.key === ' ' || e.key === 'Delete' || (e.ctrlKey && /^z$/i.test(e.key))) return onKey(e);
      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && !S.playing) S.inp.focus();
    });
    window.addEventListener('resize', function () { fitCanvas(); draw(); drawTarget(); });

    paintToggles();
    var m = (location.search.match(/[?&]m=(\d+)/) || [])[1], idx = 0;
    if (m) { for (var i = 0; i < Ms.length; i++) if (Ms[i].no === +m) idx = i; }
    if (!Ms.length) idx = -1;
    openMission(idx, true);
    paintChipStars();
  };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function isTouch() { return window.matchMedia && matchMedia('(pointer:coarse)').matches; }
  function padInputMode() { S.inp.setAttribute('inputmode', S.q('.sim-pad').classList.contains('on') && isTouch() ? 'none' : 'text'); }

  function helpHTML() {
    return '<table>' +
      '<tr><td>명령 치기</td><td>아래 명령행에 <code>L</code> · <code>C</code> 처럼 치고 <b>Enter</b> 또는 <b>Space</b>. 빈 Enter = 방금 쓴 명령 다시. <b>Esc</b> = 취소. 오른쪽 클릭 = Enter.</td></tr>' +
      '<tr><td>좌표</td><td>첫 점은 <code>0,0</code> 처럼 절대 좌표. 둘째 점부터는 <b>동적 입력(F12)이 켜져 있으면</b> <code>80,50</code> 이 앞 점에서 잰 <b>상대 좌표</b>(2027 기본) — 절대로 하려면 <code>#80,50</code>. ' +
      '<code>@80,50</code> 은 늘 상대, <code>50&lt;30</code> 은 거리 50 · 각도 30° 극좌표, 숫자만 치면 마우스 쪽으로 그 거리(F8 직교와 함께).</td></tr>' +
      '<tr><td>고르기</td><td>객체를 클릭. 빈 곳 클릭 → 두 번째 클릭(또는 끌기): 왼→오른쪽 = <b>윈도우</b>(완전히 든 것만, 파랑) · 오른→왼쪽 = <b>걸치기</b>(닿기만 해도, 초록). Shift+클릭 = 빼기. 다 골랐으면 Enter.</td></tr>' +
      '<tr><td>화면</td><td>휠 = 확대·축소, 가운데 단추 끌기 = 이동, <code>Z</code> ↵ <code>E</code> = 범위. 폰은 한 손가락으로 끌면 이동, 오른쪽 아래 ＋/－/범위.</td></tr>' +
      '<tr><td>아는 명령</td><td>LINE(L) · CIRCLE(C) · RECTANG(REC) · ARC(A, 3점) · OFFSET(O) · TRIM(TR) · EXTEND(EX) · ERASE(E) · COPY(CO) · MOVE(M) · MIRROR(MI) · ROTATE(RO) · FILLET(F) · CHAMFER(CHA) · ARRAY(AR) · ARRAYPOLAR · ARRAYRECT · EXPLODE(X) · DIST(DI) · ZOOM(Z) · U</td></tr>' +
      '<tr><td>진짜와 다른 점</td><td>배우기 쉽게 줄였습니다 — 배열은 낱개 복사(연관 배열 아님) · FILLET/CHAMFER 는 선과 선만 · EXTEND 는 선만 · TRIM 은 2021~ 「빠른 작업」 방식만(Shift+클릭 = 연장) · 사각형은 TRIM·FILLET 때 저절로 분해됩니다.</td></tr>' +
      '<tr><td>미션</td><td>📖 풀이 보기로 명령 순서를 먼저 보고 → ✍️ 새로 그리기 → ✅ 채점. 채점은 한 판에 <b>한 번</b>, 다시 하려면 새로 그리기. 💡 힌트는 다음에 쓸 <b>명령 이름</b>만 알려 줍니다.</td></tr>' +
      '</table>';
  }

  function buildPad() {
    var cmds = ['L', 'C', 'REC', 'A', 'O', 'TR', 'EX', 'E', 'CO', 'M', 'MI', 'RO', 'F', 'CHA', 'AR', 'X', 'Z', 'U'];
    /* 숫자 · 기호 — 옵션 글자(D 지름 · R 반지름 · C 닫기/복사 · E 종료/범위 · U 취소 · PO 원형 · Y/N)는 아래 줄.
       폰에서 키패드가 켜져 있으면 화면 자판이 뜨지 않으므로(inputmode none) 미션에 쓰는 옵션은 여기 다 있어야 한다 */
    var keys = ['7', '8', '9', ',', '@', '#', '4', '5', '6', '<', '-', '⌫', '1', '2', '3', '.', '0', '⏎',   // 6칸 격자 3줄
                'Esc', 'D', 'R', 'C', 'E', 'U', 'PO', 'Y', 'N'];                                         // 옵션 한 줄
    var cb = S.q('.sim-pad .cmds'), kb = S.q('.sim-pad .keys'), ob = S.q('.sim-pad .opts');
    cmds.forEach(function (c) {
      var b = document.createElement('button'); b.textContent = c; b.title = SIM.cmdLabel(c);
      b.onclick = function () { if (S.playing) return; if (S.cur && S.cmd) cancel(); S.inp.value = ''; submit(c); };
      cb.appendChild(b);
    });
    keys.forEach(function (k, i) {
      var b = document.createElement('button'); b.textContent = k; if (k === '⏎') b.className = 'w';
      b.onclick = function () {
        if (S.playing) return;
        if (k === '⏎') { var v = S.inp.value; S.inp.value = ''; submit(v); }
        else if (k === '⌫') S.inp.value = S.inp.value.slice(0, -1);
        else if (k === 'Esc') cancel();
        else S.inp.value += k;
      };
      (i >= 18 ? ob : kb).appendChild(b);
    });
  }

  /* ── 미션 열기 ── */
  function openMission(i, first) {
    if (S.playing) stopPlay();
    S.mi = i >= 0 ? S.ms[i] : null;
    [].forEach.call(S.q('.sim-chips').children, function (b) { b.classList.toggle('on', b.getAttribute('data-i') === String(i >= 0 ? i : 'free')); });
    var m = S.mi;
    S.q('.sim-mis h2').textContent = m ? '미션 ' + m.no + ' — ' + m.title : '✏️ 자유 연습';
    S.q('.sim-mis .goal').textContent = m ? m.goal : '마음껏 그려 보는 곳입니다. 채점은 없습니다. 미션 칩을 누르면 목표 도면이 나옵니다.';
    S.q('.sim-mis .uses').innerHTML = m && m.uses ? '<b style="font-size:12px;color:#555;margin-right:2px">쓰는 명령</b>' + m.uses.map(function (u) { return '<span>' + esc(SIM.cmdLabel(u)) + '</span>'; }).join('') : '';
    S.q('[data-a="show"]').style.display = S.q('[data-a="hint"]').style.display = S.q('[data-a="grade"]').style.display = m ? '' : 'none';
    S.q('.sim-tgt').style.display = m ? '' : 'none';
    S.q('.sim-main').style.gridTemplateColumns = m ? '' : '1fr';
    /* 주소 ?m= 만 바꾸고 나머지 파라미터(?rc= 등)는 그대로 */
    if (!first && history.replaceState) {
      var q = location.search.replace(/^\?/, '').split('&').filter(function (p) { return p && !/^m=/.test(p); });
      if (m) q.unshift('m=' + m.no);
      history.replaceState(null, '', location.pathname + (q.length ? '?' + q.join('&') : '') + location.hash);
    }
    fitCanvas(); drawTarget();
    newDrawing(false);
    if (!isTouch()) S.inp.focus();
  }

  function newDrawing(focus) {
    if (S.playing) stopPlay();
    S.ents = []; S.sel = []; S.undo = []; S.cur = null; S.cmd = null; S.last = null; S.lastPt = null;
    S.graded = null; S.mode = 'draw'; S.cmdCount = 0; S.t0 = 0; S.hintI = 0; S.box = null;
    S.q('.sim-res').style.display = 'none'; S.q('.sim-res').innerHTML = '';
    S.q('.hint').style.display = 'none';
    S.q('[data-a="grade"]').disabled = false; S.q('[data-a="hint"]').disabled = false;
    S.lines = [S.mi ? '미션 ' + S.mi.no + ' — 목표 도면을 보고 명령행에 명령을 치세요. 막히면 📖 풀이 보기.' : '자유 연습 — 명령을 쳐 보세요. (❓ 사용법 참고)'];
    renderHist();
    setPrompt('명령:');
    fitView(); paintHud(); draw();
    if (focus && !isTouch()) S.inp.focus();
  }

  function fitView() {
    var b = S.mi ? bboxOf([].concat.apply([], S.mi.target.map(fromSpec))) : [0, 0, 100, 60];
    if (!b) b = [0, 0, 100, 60];
    var w = S.cv.clientWidth || 600, h = S.cv.clientHeight || 400;
    var bw = Math.max(b[2] - b[0], 10), bh = Math.max(b[3] - b[1], 10);
    S.view.s = Math.min(w / (bw * 1.5), h / (bh * 1.5));
    S.view.x = (b[0] + b[2]) / 2; S.view.y = (b[1] + b[3]) / 2;
  }
  function zoomExt() {
    var b = bboxOf(S.ents);
    if (!b) { fitView(); return; }
    var w = S.cv.clientWidth, h = S.cv.clientHeight, bw = Math.max(b[2] - b[0], 1), bh = Math.max(b[3] - b[1], 1);
    S.view.s = Math.min(w / (bw * 1.2), h / (bh * 1.2));
    S.view.x = (b[0] + b[2]) / 2; S.view.y = (b[1] + b[3]) / 2;
  }
  function zoomAt(k, sp) {
    var before = sp ? toW(sp) : null;
    S.view.s = Math.max(0.05, Math.min(400, S.view.s * k));
    if (before) { var after = toW(sp); S.view.x += before[0] - after[0]; S.view.y += before[1] - after[1]; }
  }

  /* ── 좌표 변환 ── */
  function fitCanvas() {
    [[S.cv, S.cx], [S.tv, S.tx]].forEach(function (p) {
      var c = p[0], r = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight;
      if (!w || !h) return;
      if (c.width !== Math.round(w * r) || c.height !== Math.round(h * r)) { c.width = Math.round(w * r); c.height = Math.round(h * r); }
      p[1].setTransform(r, 0, 0, r, 0, 0);
    });
  }
  function toS(p) { var v = S.view; return [(p[0] - v.x) * v.s + S.cv.clientWidth / 2, S.cv.clientHeight / 2 - (p[1] - v.y) * v.s]; }
  function toW(s) { var v = S.view; return [(s[0] - S.cv.clientWidth / 2) / v.s + v.x, (S.cv.clientHeight / 2 - s[1]) / v.s + v.y]; }
  function scr(e) { var r = S.cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }

  /* ── 명령행 ── */
  function log(t) {
    S.lines = (S.lines || []).concat(String(t).split('\n'));
    if (S.lines.length > 300) S.lines = S.lines.slice(-300);
    renderHist();
  }
  function renderHist() {
    var big = S.q('.sim-cmd').classList.contains('big');
    S.hist.textContent = (big ? S.lines : S.lines.slice(-3)).join('\n');
    S.hist.scrollTop = S.hist.scrollHeight;
  }
  function bigHist() { S.q('.sim-cmd').classList.toggle('big'); renderHist(); }
  function setPrompt(t) { S.pr.textContent = t; }
  function onKey(e) {
    if (S.playing) { if (e.key === 'Escape') stopPlay(); e.preventDefault(); return; }
    var k = e.key;
    if (k === 'F3') { e.preventDefault(); toggle('osnap'); return; }
    if (k === 'F8') { e.preventDefault(); toggle('ortho'); return; }
    if (k === 'F12') { e.preventDefault(); toggle('dyn'); return; }
    if (k === 'F2') { e.preventDefault(); bigHist(); return; }
    if (k === 'Escape') { e.preventDefault(); cancel(); return; }
    if ((e.ctrlKey || e.metaKey) && /^z$/i.test(k)) { e.preventDefault(); if (!S.cur) { S.inp.value = ''; submit('U'); } return; }
    if (k === 'Delete' && !S.cur && S.sel.length && !S.inp.value) { e.preventDefault(); submit('E'); return; }
    if (k === 'Enter' || k === ' ') { e.preventDefault(); var v = S.inp.value; S.inp.value = ''; submit(v); }
  }
  function toggle(t) {
    S[t] = !S[t];
    log('<' + { osnap: '객체 스냅', ortho: '직교', dyn: '동적 입력' }[t] + ' ' + (S[t] ? '켜기' : '끄기') + '>');
    paintToggles(); draw();
  }
  function paintToggles() {
    ['osnap', 'ortho', 'dyn'].forEach(function (t) { var b = S.q('[data-t="' + t + '"]'); if (b) b.classList.toggle('on', !!S[t]); });
  }

  /* ask: 지금 묻는 것. {msg, point, base, preview(ctx,w), select, pick, onPoint, onText, onEnter, onSel, onPick} */
  function ask(spec) { S.cur = spec; setPrompt(spec.msg); S.hover = null; draw(); }
  function finish(msg) {
    if (msg) log(msg);
    if (S.cmd && S.cmd.snap != null && JSON.stringify(S.ents) === S.cmd.snap) S.undo.pop();
    S.cur = null; S.cmd = null; S.box = null; S.sel = []; setPrompt('명령:'); draw(); paintHud();
  }
  function cancel() {
    if (S.cur) { log('*취소*'); finish(); }
    else if (S.sel.length) { S.sel = []; draw(); }
    S.inp.value = '';
  }

  function submit(raw) {
    if (S.mode !== 'draw' && !S.playing) { log(S.mode === 'demo' ? '풀이 화면입니다 — ✍️ 새로 그리기를 눌러 직접 그려 보세요.' : '채점이 끝난 판입니다 — ✍️ 새로 그리기를 누르세요.'); return; }
    var str = String(raw == null ? '' : raw).trim(), up = str.toUpperCase();
    if (!S.cur) {
      if (!str) { if (S.last) { log('명령: (Enter — ' + S.last + ' 다시)'); startCmd(S.last); } return; }
      log('명령: ' + up);
      var c = CMDS[up.replace(/^[_.\-']+/, '')];
      if (!c) { log('알 수 없는 명령 "' + up + '"입니다. ❓ 사용법에서 아는 명령을 보세요.'); return; }
      startCmd(c); return;
    }
    var cur = S.cur;
    log(S.pr.textContent + ' ' + (str || '(Enter)'));
    if (!str) { if (cur.onEnter) cur.onEnter(); return; }
    if (cur.onText && cur.onText(up, str) !== false) return;
    if (cur.point) {
      var p = parsePt(str, cur.base);
      if (p === 'nodir') { log('방향을 정하려면 마우스를 원하는 쪽에 두고 숫자를 치세요.'); return; }
      if (p) { S.lastPt = p; cur.onPoint(p); return; }
      log('점 좌표(예: 10,20 · @30,0 · 50<45) 또는 옵션 글자가 필요합니다.'); return;
    }
    if (cur.select || cur.pick) { log('화면에서 객체를 클릭하세요. 다 골랐으면 Enter.'); return; }
    log('잘못된 입력입니다.');
  }

  function num(s) { return /^[-+]?(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : null; }
  function parsePt(str, base) {
    var s = str.replace(/\s+/g, ''), abs = false, rel = false;
    if (s[0] === '#') { abs = true; s = s.slice(1); } else if (s[0] === '@') { rel = true; s = s.slice(1); }
    var from = [0, 0];
    if (rel) from = base || S.lastPt || [0, 0];
    else if (!abs && base && S.dyn) from = base;
    var m;
    if ((m = s.match(/^([-+]?[\d.]+),([-+]?[\d.]+)$/))) {
      var x = parseFloat(m[1]), y = parseFloat(m[2]); if (isNaN(x) || isNaN(y)) return null;
      return [from[0] + x, from[1] + y];
    }
    if ((m = s.match(/^([-+]?[\d.]+)<([-+]?[\d.]+)$/))) {
      var d = parseFloat(m[1]), a = rad(parseFloat(m[2])); if (isNaN(d) || isNaN(a)) return null;
      return [from[0] + d * Math.cos(a), from[1] + d * Math.sin(a)];
    }
    var n = num(s);
    if (n != null && !abs && !rel && base) {
      if (!S.mouse) return 'nodir';
      var dir = sub(S.mouse, base);
      if (S.ortho) dir = Math.abs(dir[0]) >= Math.abs(dir[1]) ? [Math.sign(dir[0]) || 1, 0] : [0, Math.sign(dir[1]) || 1];
      if (len(dir) < 1e-9) return 'nodir';
      return add(base, mul(unit(dir), n));
    }
    return null;
  }

  /* ── 명령 시작 ── */
  function startCmd(c) {
    if (c === 'U') { doUndo(); return; }
    if (c === 'ZOOM') { S.cmd = { name: c }; return zoomCmd(); }
    if (S.mi && S.mode === 'draw') { if (!S.t0) S.t0 = Date.now(); S.cmdCount++; }
    S.last = c;
    S.undo.push(JSON.stringify(S.ents));
    S.cmd = { name: c, snap: S.undo[S.undo.length - 1] };
    paintHud();
    ({ LINE: cLine, CIRCLE: cCircle, RECTANG: cRect, ARC: cArc, OFFSET: cOffset, TRIM: cTrim, EXTEND: cExtend, ERASE: cErase,
       COPY: cCopy, MOVE: cMove, MIRROR: cMirror, ROTATE: cRotate, FILLET: cFillet, CHAMFER: cChamfer, ARRAY: cArray,
       ARRAYPOLAR: cArrayPolar, ARRAYRECT: cArrayRect, EXPLODE: cExplode, DIST: cDist })[c]();
  }
  function doUndo() {
    if (!S.undo.length) { log('되돌릴 것이 없습니다.'); return; }
    S.ents = JSON.parse(S.undo.pop()); S.sel = []; log('명령 취소(U) — 한 단계 되돌렸습니다.'); draw();
  }
  function zoomCmd() {
    ask({ msg: '줌 [전체(A)/범위(E)] <범위>:', onEnter: function () { zoomExt(); finish(); },
      onText: function (u) { if (u === 'E' || u === 'A') { if (u === 'A') fitView(); else zoomExt(); finish(); return; } return false; } });
  }

  function rubber(ctx, a, b, col) { var p = toS(a), q = toS(b); ctx.strokeStyle = col || '#ffd166'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.setLineDash([]); }
  function ghost(ctx, list) { ctx.save(); ctx.globalAlpha = 0.55; list.forEach(function (e) { stroke(ctx, e, '#ffd166', 1.2); }); ctx.restore(); }

  function cLine() {
    var pts = [], segs = [];
    ask({ msg: '첫 번째 점 지정:', point: true, onPoint: function (p) { pts.push(p); next(); } });
    function next() {
      var b = pts[pts.length - 1];
      ask({ msg: '다음 점 지정 또는 [' + (segs.length >= 2 ? '닫기(C)/' : '') + '명령 취소(U)]:', point: true, base: b,
        preview: function (ctx, w) { rubber(ctx, b, w); },
        onPoint: function (p) {
          if (dist(p, b) < 1e-9) { log('같은 점입니다.'); return; }
          var e = { t: 'line', a: b, b: p }; S.ents.push(e); segs.push(e); pts.push(p); next();
        },
        onEnter: function () { finish(); },
        onText: function (u) {
          if (u === 'C' && segs.length >= 2) { var e = { t: 'line', a: b, b: pts[0] }; S.ents.push(e); S.lastPt = pts[0]; finish(); return; }
          if (u === 'U') {
            if (!segs.length) { pts = []; cLine(); return; }
            var e2 = segs.pop(); S.ents.splice(S.ents.indexOf(e2), 1); pts.pop(); next(); return;
          }
          return false;
        } });
    }
  }
  function cCircle() {
    ask({ msg: '원에 대한 중심점 지정:', point: true, onPoint: function (c) {
      var lastR = S.circR || 5;
      ask({ msg: '원의 반지름 지정 또는 [지름(D)] <' + fmt(lastR) + '>:', point: true, base: c,
        preview: function (ctx, w) { stroke(ctx, { t: 'circle', c: c, r: dist(c, w) }, '#ffd166', 1); rubber(ctx, c, w); },
        onEnter: function () { mk(lastR); },
        onText: function (u) {
          var n = num(u);
          if (n != null) { if (n <= 0) { log('0 보다 커야 합니다.'); return; } mk(n); return; }
          if (u === 'D') {
            ask({ msg: '원의 지름을 지정함 <' + fmt(lastR * 2) + '>:', point: true, base: c,
              preview: function (ctx, w) { stroke(ctx, { t: 'circle', c: c, r: dist(c, w) / 2 }, '#ffd166', 1); rubber(ctx, c, w); },
              onEnter: function () { mk(lastR); },
              onText: function (u2) { var d = num(u2); if (d != null) { if (d <= 0) { log('0 보다 커야 합니다.'); return; } mk(d / 2); return; } return false; },
              onPoint: function (p) { mk(dist(c, p) / 2); } });
            return;
          }
          return false;
        },
        onPoint: function (p) { mk(dist(c, p)); } });
      function mk(r) { if (r <= 1e-9) { log('반지름이 0 입니다.'); return; } S.circR = r; S.ents.push({ t: 'circle', c: c, r: r }); finish(); }
    } });
  }
  function cRect() {
    ask({ msg: '첫 번째 구석점 지정:', point: true, onPoint: function (a) {
      ask({ msg: '다른 구석점 지정:', point: true, base: a,
        preview: function (ctx, w) { stroke(ctx, rectPl(a, w), '#ffd166', 1); },
        onPoint: function (b) {
          if (Math.abs(a[0] - b[0]) < 1e-9 || Math.abs(a[1] - b[1]) < 1e-9) { log('가로·세로 길이가 0 이 아니어야 합니다.'); return; }
          S.ents.push(rectPl(a, b)); finish();
        } });
    } });
  }
  function rectPl(a, b) { return { t: 'pl', closed: true, p: [[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]] }; }
  function arc3(p1, p2, p3) {
    var d = 2 * (p1[0] * (p2[1] - p3[1]) + p2[0] * (p3[1] - p1[1]) + p3[0] * (p1[1] - p2[1]));
    if (Math.abs(d) < 1e-12) return null;
    var s1 = dot(p1, p1), s2 = dot(p2, p2), s3 = dot(p3, p3);
    var c = [(s1 * (p2[1] - p3[1]) + s2 * (p3[1] - p1[1]) + s3 * (p1[1] - p2[1])) / d, (s1 * (p3[0] - p2[0]) + s2 * (p1[0] - p3[0]) + s3 * (p2[0] - p1[0])) / d];
    var r = dist(c, p1), a1 = angOf(c, p1), a2 = angOf(c, p2), a3 = angOf(c, p3);
    var ccw = crs(sub(p2, p1), sub(p3, p1)) > 0;   // p1→p2→p3 가 시계 반대면 시작 p1
    return ccw ? mkArc(c, r, a1, nA(a3 - a1)) : mkArc(c, r, a3, nA(a1 - a3));
  }
  function cArc() {
    ask({ msg: '호의 시작점 지정:', point: true, onPoint: function (p1) {
      ask({ msg: '호의 두 번째 점 지정:', point: true, base: p1, preview: function (ctx, w) { rubber(ctx, p1, w); }, onPoint: function (p2) {
        ask({ msg: '호의 끝점 지정:', point: true, base: p2,
          preview: function (ctx, w) { var a = arc3(p1, p2, w); if (a) stroke(ctx, a, '#ffd166', 1); },
          onPoint: function (p3) { var a = arc3(p1, p2, p3); if (!a) { log('세 점이 한 줄 위에 있어 호를 만들 수 없습니다.'); return; } S.ents.push(a); finish(); } });
      } });
    } });
  }

  /* 고르기 공통: 미리 고른 것이 있으면 그대로 쓴다(pickfirst) */
  function selectThen(msg, done) {
    if (S.sel.length) { var l = S.sel.slice(); log('객체 ' + l.length + '개를 미리 골랐습니다.'); done(l); return; }
    ask({ msg: msg || '객체 선택:', select: true, onEnter: function () {
      if (!S.sel.length) { finish(); return; }
      var l = S.sel.slice(); log('객체 ' + l.length + '개를 골랐습니다.'); done(l);
    } });
  }
  function cErase() { selectThen('객체 선택:', function (l) { S.ents = S.ents.filter(function (e) { return l.indexOf(e) < 0; }); finish(); }); }
  function cExplode() {
    selectThen('객체 선택:', function (l) {
      var n = 0;
      l.forEach(function (e) { if (e.t === 'pl') { explode(e); n++; } });
      finish(n ? '폴리선 ' + n + '개를 선으로 분해했습니다.' : '분해할 폴리선이 없습니다(선·원·호는 더 쪼개지지 않음).');
    });
  }
  function explode(e) { var i = S.ents.indexOf(e); if (i < 0 || e.t !== 'pl') return [e]; var ls = prims(e).map(function (q) { return { t: 'line', a: q.a.slice(), b: q.b.slice() }; }); S.ents.splice.apply(S.ents, [i, 1].concat(ls)); return ls; }

  function moveLike(copy) {
    selectThen('객체 선택:', function (l) {
      S.sel = l;
      ask({ msg: '기본점 지정 또는 [변위(D)] <변위>:', point: true,
        onEnter: function () { ask({ msg: '변위 지정 <0,0>:', point: true, onPoint: function (p) { place(l, [0, 0], p); if (copy) finish(); else finish(); }, onEnter: function () { finish(); } }); },
        onText: function (u) { if (u === 'D') { this.onEnter(); return; } return false; },
        onPoint: function (b) { second(b, true); } });
      function second(b, firstTime) {
        ask({ msg: copy ? (firstTime ? '두 번째 점 지정 <첫 번째 점을 변위로 사용>:' : '두 번째 점 지정 또는 [종료(E)/명령 취소(U)] <종료>:') : '두 번째 점 지정 또는 <첫 번째 점을 변위로 사용>:',
          point: true, base: b,
          preview: function (ctx, w) { rubber(ctx, b, w); var d = sub(w, b); ghost(ctx, l.map(function (e) { return xform(e, function (p) { return add(p, d); }); })); },
          onEnter: function () { if (firstTime) place(l, [0, 0], b); finish(); },
          onText: function (u) {
            if (copy && !firstTime && u === 'E') { finish(); return; }
            if (copy && !firstTime && u === 'U') { if (S.copies && S.copies.length) { S.copies.pop().forEach(function (e) { S.ents.splice(S.ents.indexOf(e), 1); }); } second(b, !(S.copies && S.copies.length)); draw(); return; }
            return false;
          },
          onPoint: function (p) { place(l, b, p); if (copy) second(b, false); else finish(); } });
      }
      function place(list, b, p) {
        var d = sub(p, b);
        if (copy) { S.copies = S.copies || []; var made = list.map(function (e) { var n = xform(e, function (q) { return add(q, d); }); S.ents.push(n); return n; }); S.copies.push(made); }
        else list.forEach(function (e) { var i = S.ents.indexOf(e); if (i >= 0) S.ents[i] = xform(e, function (q) { return add(q, d); }); });
        draw();
      }
      S.copies = [];
    });
  }
  function cCopy() { moveLike(true); }
  function cMove() { moveLike(false); }
  function cMirror() {
    selectThen('객체 선택:', function (l) {
      S.sel = l;
      ask({ msg: '대칭선의 첫 번째 점 지정:', point: true, onPoint: function (a) {
        ask({ msg: '대칭선의 두 번째 점 지정:', point: true, base: a,
          preview: function (ctx, w) { rubber(ctx, a, w, '#7fd1ff'); if (dist(a, w) > 1e-9) ghost(ctx, l.map(function (e) { return xform(e, function (p) { return refl(p, a, w); }, true); })); },
          onPoint: function (b) {
            if (dist(a, b) < 1e-9) { log('두 점이 같습니다.'); return; }
            var made = l.map(function (e) { return xform(e, function (p) { return refl(p, a, b); }, true); });
            ask({ msg: '원본 객체를 지우시겠습니까? [예(Y)/아니오(N)] <아니오>:',
              onEnter: function () { done(false); },
              onText: function (u) { if (u === 'Y' || u === '예') { done(true); return; } if (u === 'N' || u === '아니오') { done(false); return; } return false; } });
            function done(del) { if (del) S.ents = S.ents.filter(function (e) { return l.indexOf(e) < 0; }); S.ents = S.ents.concat(made); finish(); }
          } });
      } });
    });
  }
  function cRotate() {
    selectThen('객체 선택:', function (l) {
      S.sel = l;
      ask({ msg: '기준점 지정:', point: true, onPoint: function (c) {
        var cp = false;
        function angAsk() {
          ask({ msg: '회전 각도 지정 또는 [복사(C)] <0>:', point: true, base: c,
            preview: function (ctx, w) { rubber(ctx, c, w); var a = angOf(c, w); ghost(ctx, l.map(function (e) { return xform(e, function (p) { return rot(p, c, a); }); })); },
            onEnter: function () { finish(); },
            onText: function (u) {
              if (u === 'C') { cp = true; log('선택한 객체의 사본을 회전합니다.'); angAsk(); return; }
              var n = num(u); if (n != null) { go(rad(n)); return; }
              return false;
            },
            onPoint: function (p) { go(angOf(c, p)); } });
        }
        function go(a) {
          var made = l.map(function (e) { return xform(e, function (p) { return rot(p, c, a); }); });
          if (cp) S.ents = S.ents.concat(made);
          else l.forEach(function (e, i) { var k = S.ents.indexOf(e); if (k >= 0) S.ents[k] = made[i]; });
          finish();
        }
        angAsk();
      } });
    });
  }

  /* 한 객체 집기: pl 이면 먼저 분해하고 그 자리 선을 다시 집는다 */
  function pickAt(p, want) {
    var tol = 8 / S.view.s, best = null, bd = Infinity;
    S.ents.forEach(function (e) { var d = distEnt(e, p); if (d < bd) { bd = d; best = e; } });
    if (!best || bd > tol) return null;
    if (want === 'seg' && best.t === 'pl') { explode(best); return pickAt(p, want); }
    return best;
  }

  function cOffset() {
    ask({ msg: '간격띄우기 거리 지정 <' + fmt(S.offD) + '>:', onEnter: function () { pickObj(); },
      onText: function (u) { var n = num(u); if (n != null && n > 0) { S.offD = n; pickObj(); return; } return false; } });
    function pickObj() {
      ask({ msg: '간격띄우기할 객체 선택 또는 [종료(E)] <종료>:', pick: true, onEnter: function () { finish(); },
        onText: function (u) { if (u === 'E') { finish(); return; } return false; },
        onPick: function (e) {
          S.sel = [e]; draw();
          ask({ msg: '간격띄우기할 면의 점 지정:', point: true,
            preview: function (ctx, w) { var n = offsetEnt(e, w, S.offD); if (n) ghost(ctx, [n]); },
            onPoint: function (p) { var n = offsetEnt(e, p, S.offD); if (n) S.ents.push(n); else log('그 쪽으로는 간격을 띄울 수 없습니다(반지름이 0 이하).'); S.sel = []; pickObj(); } });
        } });
    }
  }
  function offsetEnt(e, p, d) {
    if (e.t === 'line') {
      var n = unit(perp(sub(e.b, e.a))), s = crs(sub(e.b, e.a), sub(p, e.a)) >= 0 ? 1 : -1, v = mul(n, d * s);
      return { t: 'line', a: add(e.a, v), b: add(e.b, v) };
    }
    if (e.t === 'circle' || e.t === 'arc') {
      var r = dist(p, e.c) > e.r ? e.r + d : e.r - d;
      if (r <= 1e-9) return null;
      var o = clone(e); o.r = r; return o;
    }
    if (e.t === 'pl') {
      var P = e.p, n2 = P.length, area = 0;
      for (var i = 0; i < n2; i++) area += crs(P[i], P[(i + 1) % n2]);
      var segs = prims(e), k = 0, bd = Infinity;
      segs.forEach(function (q, i2) { var dd = distSeg(p, q.a, q.b); if (dd < bd) { bd = dd; k = i2; } });
      var side = crs(sub(segs[k].b, segs[k].a), sub(p, segs[k].a)) >= 0 ? 1 : -1;
      var sh = segs.map(function (q) { var nn = mul(unit(perp(sub(q.b, q.a))), d * side); return { t: 'line', a: add(q.a, nn), b: add(q.b, nn) }; });
      var out = [];
      if (e.closed) {
        /* 이웃한 두 변을 같은 쪽으로 옮긴 뒤, 그 두 직선의 교점이 새 꼭짓점 */
        out = sh.map(function (q, j2) { var pr = sh[(j2 - 1 + sh.length) % sh.length]; return infInter(pr, q) || q.a; });
        var a2 = 0; for (var i3 = 0; i3 < out.length; i3++) a2 += crs(out[i3], out[(i3 + 1) % out.length]);
        if (a2 * area <= 0) return null;   /* 안쪽으로 너무 깊이 띄워 뒤집힘 */
        return { t: 'pl', closed: true, p: out };
      }
      out.push(sh[0].a);
      for (var j3 = 1; j3 < sh.length; j3++) out.push(infInter(sh[j3 - 1], sh[j3]) || sh[j3].a);
      out.push(sh[sh.length - 1].b);
      return { t: 'pl', closed: false, p: out };
    }
    return null;
  }
  function infInter(p, q) {
    var r = sub(p.b, p.a), s = sub(q.b, q.a), den = crs(r, s);
    if (Math.abs(den) < 1e-12) return null;
    return add(p.a, mul(r, crs(sub(q.a, p.a), s) / den));
  }

  /* TRIM · EXTEND (빠른 작업) */
  function cTrim() { log('현재 설정: 모드 = 빠른 작업 (경계를 고르지 않습니다)'); trimLoop(false); }
  function cExtend() { log('현재 설정: 모드 = 빠른 작업'); trimLoop(true); }
  function trimLoop(ext) {
    ask({ msg: (ext ? '연장할 객체 선택 또는 Shift 키를 누른 채 선택하여 자르기' : '자를 객체 선택 또는 Shift 키를 누른 채 선택하여 연장') + ' [명령 취소(U)]:', pick: true, pickSeg: true,
      onEnter: function () { finish(); },
      onText: function (u) { var ts = S.cmd.ts || []; if (u === 'U') { if (ts.length) { S.ents = JSON.parse(ts.pop()); draw(); } else log('되돌릴 것이 없습니다.'); trimLoop(ext); return; } return false; },
      onPick: function (e, p, shift) {
        var before = JSON.stringify(S.ents);
        var ok = (ext !== !!shift) ? extendAt(e, p) : trimAt(e, p);
        if (ok && JSON.stringify(S.ents) !== before) (S.cmd.ts = S.cmd.ts || []).push(before);
        draw(); trimLoop(ext);
      } });
  }
  function otherPrims(e) { var out = []; S.ents.forEach(function (o) { if (o !== e) out = out.concat(prims(o)); }); return out; }
  function trimAt(e, p) {
    var oth = otherPrims(e), pts = [];
    oth.forEach(function (q) { pts = pts.concat(inter(e, q, false)); });
    var i = S.ents.indexOf(e);
    if (e.t === 'line') {
      var d = sub(e.b, e.a), L2 = dot(d, d), tp = dot(sub(p, e.a), d) / L2, lo = 0, hi = 1;
      pts.forEach(function (q) { var t = dot(sub(q, e.a), d) / L2; if (t > 1e-7 && t < 1 - 1e-7) { if (t <= tp && t > lo) lo = t; if (t > tp && t < hi) hi = t; } });
      var rep = [];
      if (lo > 0) rep.push({ t: 'line', a: e.a, b: add(e.a, mul(d, lo)) });
      if (hi < 1) rep.push({ t: 'line', a: add(e.a, mul(d, hi)), b: e.b });
      S.ents.splice.apply(S.ents, [i, 1].concat(rep));
      return true;
    }
    if (e.t === 'circle') {
      var pa = angOf(e.c, p), offs = [];
      pts.forEach(function (q) { var o = nA(angOf(e.c, q) - pa); if (offs.every(function (x) { return Math.abs(x - o) > 1e-7; })) offs.push(o); });
      if (!offs.length) { S.ents.splice(i, 1); return true; }
      if (offs.length < 2) { log('원은 교점이 2개 이상이어야 자를 수 있습니다.'); return false; }
      var mn = Math.min.apply(null, offs), mx = Math.max.apply(null, offs);
      S.ents[i] = mkArc(e.c, e.r, pa + mn, mx - mn);
      return true;
    }
    if (e.t === 'arc') {
      var ps = nA(angOf(e.c, p) - e.a0); if (ps > e.sw) ps = ps - e.sw > TAU - ps ? 0 : e.sw;
      var lo2 = 0, hi2 = e.sw;
      pts.forEach(function (q) { var s = nA(angOf(e.c, q) - e.a0); if (s > 1e-7 && s < e.sw - 1e-7) { if (s <= ps && s > lo2) lo2 = s; if (s > ps && s < hi2) hi2 = s; } });
      var rep2 = [];
      if (lo2 > 0) rep2.push(mkArc(e.c, e.r, e.a0, lo2));
      if (hi2 < e.sw) rep2.push(mkArc(e.c, e.r, e.a0 + hi2, e.sw - hi2));
      S.ents.splice.apply(S.ents, [i, 1].concat(rep2));
      return true;
    }
    return false;
  }
  function extendAt(e, p) {
    if (e.t !== 'line') { log('이 시뮬레이터에서는 선만 연장합니다.'); return false; }
    var endB = dist(p, e.b) <= dist(p, e.a), d = sub(e.b, e.a), L2 = dot(d, d), best = null;
    otherPrims(e).forEach(function (q) {
      inter(e, q, true).forEach(function (x) {
        var t = dot(sub(x, e.a), d) / L2;
        if (endB ? t > 1 + 1e-7 : t < -1e-7) { var k = endB ? t - 1 : -t; if (!best || k < best.k) best = { k: k, x: x }; }
      });
    });
    if (!best) { log('연장할 경계가 없습니다.'); return false; }
    var i = S.ents.indexOf(e), n = clone(e); if (endB) n.b = best.x; else n.a = best.x; S.ents[i] = n;
    return true;
  }

  /* FILLET · CHAMFER — 선과 선 */
  function corner(l1, p1, l2, p2) {
    var P = infInter(l1, l2); if (!P) return null;
    function side(l, pk) {
      var d = unit(sub(l.b, l.a)), u = dot(sub(pk, P), d) >= 0 ? d : mul(d, -1);
      var far = dot(sub(l.a, P), u) >= dot(sub(l.b, P), u) ? l.a : l.b;
      return { u: u, far: far, room: dot(sub(far, P), u) };
    }
    return { P: P, s1: side(l1, p1), s2: side(l2, p2) };
  }
  function cFillet() {
    log('현재 설정: 모드 = 자르기, 반지름 = ' + fmt(S.filR));
    first();
    function first() {
      ask({ msg: '첫 번째 객체 선택 또는 [반지름(R)]:', pick: true, pickSeg: true,
        onText: function (u) {
          if (u === 'R') { ask({ msg: '모깎기 반지름 지정 <' + fmt(S.filR) + '>:', onEnter: first, onText: function (v) { var n = num(v); if (n != null && n >= 0) { S.filR = n; first(); return; } return false; } }); return; }
          return false;
        },
        onPick: function (e1, p1) {
          if (e1.t !== 'line') { log('이 시뮬레이터에서는 선과 선만 모깎기합니다.'); return; }
          S.sel = [e1]; draw();
          ask({ msg: '두 번째 객체 선택 또는 [반지름(R)]:', pick: true, pickSeg: true,
            onText: function (u) { if (u === 'R') { ask({ msg: '모깎기 반지름 지정 <' + fmt(S.filR) + '>:', onText: function (v) { var n = num(v); if (n != null && n >= 0) { S.filR = n; log('반지름을 바꿨습니다 — 두 번째 객체를 고르세요.'); S.cur = null; reAsk(); return; } return false; } }); return; } return false; },
            onPick: function (e2, p2) { doFil(e1, p1, e2, p2); } });
          function reAsk() { S.sel = [e1]; ask({ msg: '두 번째 객체 선택:', pick: true, pickSeg: true, onPick: function (e2, p2) { doFil(e1, p1, e2, p2); } }); }
        } });
    }
    function doFil(e1, p1, e2, p2) {
      if (e2 === e1 || e2.t !== 'line') { log('다른 선을 고르세요.'); return; }
      var k = corner(e1, p1, e2, p2);
      if (!k) { log('두 선이 나란해서 모깎기할 수 없습니다.'); return; }
      var r = S.filR, i1 = S.ents.indexOf(e1), i2 = S.ents.indexOf(e2), add2 = [];
      if (r <= 1e-9) { S.ents[i1] = { t: 'line', a: k.P, b: k.s1.far }; S.ents[i2] = { t: 'line', a: k.P, b: k.s2.far }; finish(); return; }
      var th = Math.acos(Math.max(-1, Math.min(1, dot(k.s1.u, k.s2.u)))), t = r / Math.tan(th / 2);
      if (t > k.s1.room + 1e-9 || t > k.s2.room + 1e-9) { log('반지름이 너무 큽니다.'); return; }
      var T1 = add(k.P, mul(k.s1.u, t)), T2 = add(k.P, mul(k.s2.u, t)), c = add(k.P, mul(unit(add(k.s1.u, k.s2.u)), r / Math.sin(th / 2)));
      var A1 = angOf(c, T1), A2 = angOf(c, T2), sw = nA(A2 - A1), arc = sw <= Math.PI ? mkArc(c, r, A1, sw) : mkArc(c, r, A2, nA(A1 - A2));
      S.ents[i1] = { t: 'line', a: T1, b: k.s1.far }; S.ents[i2] = { t: 'line', a: T2, b: k.s2.far };
      if (dist(T1, k.s1.far) < 1e-9) S.ents[i1] = null; if (dist(T2, k.s2.far) < 1e-9) S.ents[i2] = null;
      S.ents = S.ents.filter(Boolean); add2.push(arc); S.ents = S.ents.concat(add2);
      finish();
    }
  }
  function cChamfer() {
    log('(자르기 모드) 현재 모따기 거리1 = ' + fmt(S.chaD1) + ', 거리2 = ' + fmt(S.chaD2));
    first();
    function first() {
      ask({ msg: '첫 번째 선 선택 또는 [거리(D)]:', pick: true, pickSeg: true,
        onText: function (u) {
          if (u === 'D') {
            ask({ msg: '첫 번째 모따기 거리 지정 <' + fmt(S.chaD1) + '>:', onEnter: d2, onText: function (v) { var n = num(v); if (n != null && n >= 0) { S.chaD1 = n; S.chaD2 = n; d2(); return; } return false; } });
            return;
          }
          return false;
        },
        onPick: function (e1, p1) {
          if (e1.t !== 'line') { log('이 시뮬레이터에서는 선과 선만 모따기합니다.'); return; }
          S.sel = [e1]; draw();
          ask({ msg: '두 번째 선 선택:', pick: true, pickSeg: true, onPick: function (e2, p2) {
            if (e2 === e1 || e2.t !== 'line') { log('다른 선을 고르세요.'); return; }
            var k = corner(e1, p1, e2, p2); if (!k) { log('두 선이 나란해서 모따기할 수 없습니다.'); return; }
            var a = S.chaD1, b = S.chaD2;
            if (a > k.s1.room + 1e-9 || b > k.s2.room + 1e-9) { log('모따기 거리가 너무 깁니다.'); return; }
            var T1 = add(k.P, mul(k.s1.u, a)), T2 = add(k.P, mul(k.s2.u, b)), i1 = S.ents.indexOf(e1), i2 = S.ents.indexOf(e2);
            S.ents[i1] = { t: 'line', a: T1, b: k.s1.far }; S.ents[i2] = { t: 'line', a: T2, b: k.s2.far };
            if (dist(T1, T2) > 1e-9) S.ents.push({ t: 'line', a: T1, b: T2 });
            S.ents = S.ents.filter(function (e) { return e.t !== 'line' || dist(e.a, e.b) > 1e-9; });
            finish();
          } });
        } });
    }
    function d2() {
      ask({ msg: '두 번째 모따기 거리 지정 <' + fmt(S.chaD2) + '>:', onEnter: first, onText: function (v) { var n = num(v); if (n != null && n >= 0) { S.chaD2 = n; first(); return; } return false; } });
    }
  }

  /* 배열 — 낱개 복사(배우기용으로 줄임) */
  function cArray() {
    selectThen('객체 선택:', function (l) {
      S.sel = l;
      ask({ msg: '배열 유형 입력 [직사각형(R)/원형(PO)] <직사각형>:', onEnter: function () { rect(l); },
        onText: function (u) { if (u === 'R') { rect(l); return; } if (u === 'PO' || u === 'P') { polarA(l); return; } if (u === 'PA') { log('경로 배열은 이 시뮬레이터에 없습니다.'); return; } return false; } });
    });
  }
  function cArrayPolar() { selectThen('객체 선택:', function (l) { S.sel = l; polarA(l); }); }
  function cArrayRect() { selectThen('객체 선택:', function (l) { S.sel = l; rect(l); }); }
  function polarA(l) {
    log('유형 = 원형  (이 시뮬레이터는 낱개로 복사합니다)');
    ask({ msg: '배열의 중심점 지정:', point: true, onPoint: function (c) {
      ask({ msg: '항목 수 입력 <' + S.arN + '>:', onEnter: function () { fill(S.arN); },
        onText: function (u) { var n = num(u); if (n != null && n >= 2 && n === Math.round(n) && n <= 360) { S.arN = n; fill(n); return; } if (n != null) { log('2 이상의 정수를 치세요.'); return; } return false; } });
      function fill(n) {
        ask({ msg: '채울 각도 지정(+=시계 반대 방향, -=시계 방향) <' + fmt(S.arF) + '>:', onEnter: function () { go(n, S.arF); },
          onText: function (u) { var f = num(u); if (f != null && f !== 0 && Math.abs(f) <= 360) { S.arF = f; go(n, f); return; } return false; } });
      }
      function go(n, f) {
        var step = Math.abs(Math.abs(f) - 360) < 1e-9 ? rad(f) / n : rad(f) / (n - 1);
        for (var k = 1; k < n; k++) { var a = step * k; l.forEach(function (e) { S.ents.push(xform(e, function (p) { return rot(p, c, a); })); }); }
        finish('항목 ' + n + '개로 배열했습니다.');
      }
    } });
  }
  function rect(l) {
    log('유형 = 직사각형  (이 시뮬레이터는 낱개로 복사합니다)');
    ask({ msg: '열 수 입력 <' + S.rcN + '>:', onEnter: function () { a2(S.rcN); }, onText: function (u) { var n = num(u); if (n != null && n >= 1 && n === Math.round(n)) { S.rcN = n; a2(n); return; } return false; } });
    function a2(cols) { ask({ msg: '열 사이의 거리 지정 <' + fmt(S.rcD) + '>:', onEnter: function () { a3(cols, S.rcD); }, onText: function (u) { var n = num(u); if (n != null) { S.rcD = n; a3(cols, n); return; } return false; } }); }
    function a3(cols, dx) { ask({ msg: '행 수 입력 <' + S.rrN + '>:', onEnter: function () { a4(cols, dx, S.rrN); }, onText: function (u) { var n = num(u); if (n != null && n >= 1 && n === Math.round(n)) { S.rrN = n; a4(cols, dx, n); return; } return false; } }); }
    function a4(cols, dx, rows) {
      if (rows === 1) return go(cols, dx, 1, 0);
      ask({ msg: '행 사이의 거리 지정 <' + fmt(S.rrD) + '>:', onEnter: function () { go(cols, dx, rows, S.rrD); }, onText: function (u) { var n = num(u); if (n != null) { S.rrD = n; go(cols, dx, rows, n); return; } return false; } });
    }
    function go(cols, dx, rows, dy) {
      for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) { if (!r && !c) continue; l.forEach(function (e) { S.ents.push(xform(e, function (p) { return [p[0] + c * dx, p[1] + r * dy]; })); }); }
      finish(cols + '열 × ' + rows + '행으로 배열했습니다.');
    }
  }
  function cDist() {
    ask({ msg: '첫 번째 점 지정:', point: true, onPoint: function (a) {
      ask({ msg: '두 번째 점 지정:', point: true, base: a, preview: function (ctx, w) { rubber(ctx, a, w, '#7fd1ff'); }, onPoint: function (b) {
        var d = sub(b, a);
        finish('거리 = ' + fmt(len(d)) + ',  XY 평면에서의 각도 = ' + fmt(nA(Math.atan2(d[1], d[0])) * 180 / Math.PI) + '\nX증분 = ' + fmt(d[0]) + ',  Y증분 = ' + fmt(d[1]));
      } });
    } });
  }

  /* ── 객체 스냅 ── */
  function snapAt(sp) {
    if (!S.osnap) return null;
    var w = toW(sp), ap = (isTouch() ? 22 : 13) / S.view.s, best = null;
    function cand(p, kind, pri) { var d = dist(p, w); if (d <= ap && (!best || d + pri * ap * 0.15 < best.d + best.pri * ap * 0.15)) best = { p: p, kind: kind, d: d, pri: pri }; }
    var near = S.ents.filter(function (e) { return distEnt(e, w) < ap * 3 || (e.t !== 'line' && e.t !== 'pl' && dist(e.c, w) < ap * 2); });
    near.forEach(function (e) {
      prims(e).forEach(function (q) {
        if (q.t === 'line') { cand(q.a, 'end', 0); cand(q.b, 'end', 0); cand(mul(add(q.a, q.b), 0.5), 'mid', 1); }
        else { cand(q.c, 'cen', 1); if (q.t === 'arc') { cand(arcStart(q), 'end', 0); cand(arcEnd(q), 'end', 0); cand(polar(q.c, q.r, q.a0 + q.sw / 2), 'mid', 1); } }
      });
    });
    var ps = []; near.forEach(function (e) { ps = ps.concat(prims(e)); });
    for (var i = 0; i < ps.length; i++) for (var j = i + 1; j < ps.length; j++) inter(ps[i], ps[j], false).forEach(function (x) { cand(x, 'int', 0); });
    return best;
  }

  /* ── 마우스 · 손가락 ── */
  function wantsPoint() { return S.cur && S.cur.point; }
  function wantsSel() { return (S.cur && S.cur.select) || !S.cur; }
  function onDown(e) {
    if (S.playing) return;
    S.cv.setPointerCapture && S.cv.setPointerCapture(e.pointerId);
    var sp = scr(e);
    S.down = { sp: sp, btn: e.button, type: e.pointerType, moved: false, shift: e.shiftKey };
    if (e.button === 1) { S.pan = { sp: sp, v: { x: S.view.x, y: S.view.y } }; e.preventDefault(); }
  }
  function onMove(e) {
    var sp = scr(e);
    S.mscr = e.pointerType === 'mouse' ? sp : null;
    var d = S.down;
    if (d && !d.moved && dist(sp, d.sp) > 8) {
      d.moved = true;
      if (!S.pan && d.btn === 0 && !S.playing) {
        if (S.mode === 'draw' && wantsSel() && !(d.type === 'touch' && !S.cur)) { if (!S.box) S.box = { a: d.sp, drag: true }; }
        else if (d.type !== 'mouse') S.pan = { sp: d.sp, v: { x: S.view.x, y: S.view.y } };
      }
    }
    if (S.pan) { S.view.x = S.pan.v.x - (sp[0] - S.pan.sp[0]) / S.view.s; S.view.y = S.pan.v.y + (sp[1] - S.pan.sp[1]) / S.view.s; }
    S.mouse = cursorPt(sp);
    if (S.box) S.box.b = sp;
    S.hover = null;
    if (S.cur && (S.cur.pick || S.cur.select) || (!S.cur && S.mode === 'draw')) S.hover = pickRaw(toW(sp));
    S.q('.xy').textContent = fmt(S.mouse[0]) + ', ' + fmt(S.mouse[1]);
    draw();
  }
  function cursorPt(sp) {
    S.snap = wantsPoint() ? snapAt(sp) : null;
    if (S.snap) return S.snap.p;
    var w = toW(sp), base = S.cur && S.cur.base;
    if (base && S.ortho && wantsPoint()) { var d = sub(w, base); w = Math.abs(d[0]) >= Math.abs(d[1]) ? [w[0], base[1]] : [base[0], w[1]]; }
    return w;
  }
  function pickRaw(w) {
    var tol = (isTouch() ? 12 : 7) / S.view.s, best = null, bd = Infinity;
    S.ents.forEach(function (e) { var d = distEnt(e, w); if (d < bd) { bd = d; best = e; } });
    return bd <= tol ? best : null;
  }
  function onUp(e) {
    var d = S.down; S.down = null;
    if (S.playing || !d) return;
    if (S.pan) { S.pan = null; draw(); return; }
    if (d.btn === 2) return;
    var sp = scr(e);
    if (S.box && S.box.drag && d.moved) { S.box.b = sp; endBox(d.shift); return; }
    if (d.moved && d.type !== 'mouse') return;
    clickAt(sp, d.shift || e.shiftKey);
    if (!isTouch()) S.inp.focus();
  }
  function clickAt(sp, shift) {
    if (S.mode !== 'draw') { log(S.mode === 'demo' ? '풀이 화면입니다 — ✍️ 새로 그리기를 눌러 직접 그려 보세요.' : '채점이 끝난 판입니다 — ✍️ 새로 그리기를 누르세요.'); return; }
    var w = toW(sp);
    if (S.cur && S.cur.point) {
      var p = cursorPt(sp);
      log(S.pr.textContent + ' (클릭 ' + fmt(p[0]) + ',' + fmt(p[1]) + ')');
      S.lastPt = p; S.cur.onPoint(p); return;
    }
    if (S.cur && S.cur.pick) {
      var e = pickAt(w, S.cur.pickSeg ? 'seg' : null);
      if (!e) { log('객체를 찾지 못했습니다 — 선 위를 정확히 클릭하세요.'); return; }
      S.cur.onPick(e, w, shift); return;
    }
    if (wantsSel()) {
      if (S.box) { S.box.b = sp; endBox(shift); return; }
      var h = pickRaw(w);
      if (h) {
        if (shift) S.sel = S.sel.filter(function (x) { return x !== h; });
        else if (S.sel.indexOf(h) < 0) S.sel.push(h);
        draw(); return;
      }
      S.box = { a: sp, b: sp, drag: false }; draw();
    }
  }
  function endBox(shift) {
    var a = toW(S.box.a), b = toW(S.box.b), win = S.box.b[0] >= S.box.a[0];
    var r = [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])];
    S.box = null;
    var got = S.ents.filter(function (e) {
      var pl = poly(e);
      if (win) return pl.every(function (p) { return p[0] >= r[0] && p[0] <= r[2] && p[1] >= r[1] && p[1] <= r[3]; });
      for (var i = 0; i < pl.length - 1; i++) if (segRect(pl[i], pl[i + 1], r)) return true;
      return false;
    });
    if (shift) S.sel = S.sel.filter(function (x) { return got.indexOf(x) < 0; });
    else got.forEach(function (g) { if (S.sel.indexOf(g) < 0) S.sel.push(g); });
    if (S.cur && S.cur.select) log((win ? '윈도우' : '걸치기') + ' 선택: ' + got.length + '개 찾음');
    draw();
  }

  /* ── 그리기 ── */
  function stroke(ctx, e, col, lw, dash) {
    ctx.strokeStyle = col; ctx.lineWidth = lw || 1.4; ctx.setLineDash(dash || []);
    ctx.beginPath();
    if (e.t === 'circle' || e.t === 'arc') {
      var c = toS(e.c), r = e.r * S.view.s;
      if (e.t === 'circle') ctx.arc(c[0], c[1], r, 0, TAU);
      else ctx.arc(c[0], c[1], r, -e.a0, -(e.a0 + e.sw), true);
    } else {
      var pl = poly(e); pl.forEach(function (p, i) { var q = toS(p); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); });
    }
    ctx.stroke(); ctx.setLineDash([]);
  }
  function draw() {
    if (!S || !S.cx) return;
    var ctx = S.cx, W = S.cv.clientWidth, H = S.cv.clientHeight;
    ctx.fillStyle = '#212830'; ctx.fillRect(0, 0, W, H);
    /* UCS 원점 표시 */
    var o = toS([0, 0]);
    ctx.lineWidth = 1.5; ctx.strokeStyle = '#d9534f'; ctx.beginPath(); ctx.moveTo(o[0], o[1]); ctx.lineTo(o[0] + 26, o[1]); ctx.stroke();
    ctx.strokeStyle = '#3fb950'; ctx.beginPath(); ctx.moveTo(o[0], o[1]); ctx.lineTo(o[0], o[1] - 26); ctx.stroke();
    ctx.fillStyle = '#8b98a5'; ctx.font = '11px sans-serif'; ctx.fillText('X', o[0] + 28, o[1] + 4); ctx.fillText('Y', o[0] - 4, o[1] - 30); ctx.fillText('0,0', o[0] + 4, o[1] + 14);

    if (S.graded) {
      var g = S.graded, off = g.off;
      S.ents.forEach(function (e) { stroke(ctx, xform(e, function (p) { return add(p, off); }), '#4a5563', 1); });
      g.ok.forEach(function (e) { stroke(ctx, e, '#3fb950', 2.4); });
      g.extra.forEach(function (e) { stroke(ctx, e, '#f0883e', 2.4); });
      g.miss.forEach(function (e) { stroke(ctx, e, '#ff5f56', 2.2, [7, 5]); });
    } else {
      S.ents.forEach(function (e) {
        var sel = S.sel.indexOf(e) >= 0, hov = e === S.hover;
        stroke(ctx, e, sel ? '#79b8ff' : (hov ? '#ffffff' : '#e6edf3'), hov ? 2.6 : 1.4, sel ? [6, 4] : null);
      });
    }
    if (S.cur && S.cur.preview && S.mouse && !S.playing) { ctx.save(); S.cur.preview(ctx, S.mouse); ctx.restore(); }
    if (S.box && S.box.b) {
      var a = S.box.a, b = S.box.b, win = b[0] >= a[0];
      ctx.fillStyle = win ? 'rgba(70,130,255,.14)' : 'rgba(60,200,90,.14)'; ctx.strokeStyle = win ? '#6aa0ff' : '#5fd37a';
      ctx.setLineDash(win ? [] : [6, 4]); ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); ctx.setLineDash([]);
    }
    if (S.snap && !S.playing) {
      var s = toS(S.snap.p), k = S.snap.kind; ctx.strokeStyle = '#ffd400'; ctx.lineWidth = 2; ctx.beginPath();
      if (k === 'end') ctx.rect(s[0] - 6, s[1] - 6, 12, 12);
      else if (k === 'mid') { ctx.moveTo(s[0], s[1] - 7); ctx.lineTo(s[0] + 7, s[1] + 5); ctx.lineTo(s[0] - 7, s[1] + 5); ctx.closePath(); }
      else if (k === 'cen') ctx.arc(s[0], s[1], 7, 0, TAU);
      else { ctx.moveTo(s[0] - 6, s[1] - 6); ctx.lineTo(s[0] + 6, s[1] + 6); ctx.moveTo(s[0] + 6, s[1] - 6); ctx.lineTo(s[0] - 6, s[1] + 6); }
      ctx.stroke();
      ctx.fillStyle = '#ffd400'; ctx.font = '11px sans-serif'; ctx.fillText({ end: '끝점', mid: '중간점', cen: '중심', int: '교차점' }[k], s[0] + 10, s[1] - 9);
    }
    if (S.mscr && !S.playing) {
      var m = S.mscr; ctx.strokeStyle = 'rgba(230,237,243,.55)'; ctx.lineWidth = 1; ctx.beginPath();
      ctx.moveTo(0, m[1] + .5); ctx.lineTo(W, m[1] + .5); ctx.moveTo(m[0] + .5, 0); ctx.lineTo(m[0] + .5, H); ctx.stroke();
      if (!wantsPoint()) { ctx.strokeStyle = '#fff'; ctx.strokeRect(m[0] - 5, m[1] - 5, 10, 10); }
    }
  }

  /* 목표 도면(보기용, 흰 종이) */
  function drawTarget() {
    var m = S.mi, ctx = S.tx, c = S.tv, W = c.clientWidth, H = c.clientHeight;
    if (!m || !W) return;
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
    var ents = [].concat.apply([], m.target.map(fromSpec)), b = bboxOf(ents);
    var ex = b.slice();
    (m.dims || []).forEach(function (d) {
      if (d.k === 'h') { ex[1] = Math.min(ex[1], d.at - 3); ex[3] = Math.max(ex[3], d.at + 3); }
      if (d.k === 'v') { ex[0] = Math.min(ex[0], d.at - 3); ex[2] = Math.max(ex[2], d.at + 3); }
      if (d.k === 'dia' || d.k === 'r') { var p = polar(d.c, d.r + 12, rad(d.ang)); ex[0] = Math.min(ex[0], p[0] - 2); ex[2] = Math.max(ex[2], p[0] + 14); ex[1] = Math.min(ex[1], p[1] - 2); ex[3] = Math.max(ex[3], p[1] + 2); }
    });
    var bw = ex[2] - ex[0], bh = ex[3] - ex[1], s = Math.min((W - 24) / bw, (H - 24) / bh);
    var cx = (ex[0] + ex[2]) / 2, cy = (ex[1] + ex[3]) / 2;
    function T(p) { return [(p[0] - cx) * s + W / 2, H / 2 - (p[1] - cy) * s]; }
    function line(a, b2, col, lw, dash) { var p = T(a), q = T(b2); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.setLineDash([]); }
    function arrow(p, dir) { var q = T(p), a = Math.atan2(-dir[1], dir[0]); ctx.fillStyle = '#1565c0'; ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] - 7 * Math.cos(a - 0.3), q[1] - 7 * Math.sin(a - 0.3)); ctx.lineTo(q[0] - 7 * Math.cos(a + 0.3), q[1] - 7 * Math.sin(a + 0.3)); ctx.closePath(); ctx.fill(); }
    function text(p, t, align) { var q = T(p); ctx.fillStyle = '#1565c0'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle'; var w = ctx.measureText(t).width; ctx.fillStyle = 'rgba(255,255,255,.85)'; var x0 = align === 'left' ? q[0] : (align === 'right' ? q[0] - w : q[0] - w / 2); ctx.fillRect(x0 - 2, q[1] - 7, w + 4, 14); ctx.fillStyle = '#1565c0'; ctx.fillText(t, q[0], q[1]); ctx.textAlign = 'left'; }
    (m.dims || []).forEach(function (d) { if (d.k === 'cl') { var q = T(d.c); ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 0.9; ctx.setLineDash([9, 3, 2, 3]); ctx.beginPath(); ctx.arc(q[0], q[1], d.r * s, 0, TAU); ctx.stroke(); ctx.setLineDash([]); } });
    ents.forEach(function (e) {
      ctx.strokeStyle = '#1c2430'; ctx.lineWidth = 1.8; ctx.beginPath();
      if (e.t === 'circle' || e.t === 'arc') { var q = T(e.c); if (e.t === 'circle') ctx.arc(q[0], q[1], e.r * s, 0, TAU); else ctx.arc(q[0], q[1], e.r * s, -e.a0, -(e.a0 + e.sw), true); }
      else poly(e).forEach(function (p, i) { var q2 = T(p); if (i) ctx.lineTo(q2[0], q2[1]); else ctx.moveTo(q2[0], q2[1]); });
      ctx.stroke();
    });
    (m.dims || []).forEach(function (d) {
      if (d.k === 'h' || d.k === 'v') {
        var h = d.k === 'h', A = h ? [d.a[0], d.at] : [d.at, d.a[1]], B = h ? [d.b[0], d.at] : [d.at, d.b[1]];
        line(d.a, A, '#1565c0', 0.8); line(d.b, B, '#1565c0', 0.8); line(A, B, '#1565c0', 0.9);
        var dv = unit(sub(B, A)); arrow(A, mul(dv, -1)); arrow(B, dv);
        var mid = mul(add(A, B), 0.5), val = d.t || fmt(Math.abs(h ? d.b[0] - d.a[0] : d.b[1] - d.a[1]));
        if (h) text([mid[0], mid[1] + 9 / s], val); else { var q = T(mid); ctx.save(); ctx.translate(q[0] - 9, q[1]); ctx.rotate(-Math.PI / 2); ctx.fillStyle = '#1565c0'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(val, 0, 0); ctx.restore(); }
      } else if (d.k === 'dia' || d.k === 'r') {
        var a = rad(d.ang), on = polar(d.c, d.r, a), out = polar(d.c, d.r + 9, a), right = Math.cos(a) >= 0, end = [out[0] + (right ? 6 : -6), out[1]];
        line(d.k === 'r' ? d.c : on, out, '#1565c0', 0.9); line(out, end, '#1565c0', 0.9);
        arrow(on, d.k === 'r' ? [Math.cos(a), Math.sin(a)] : [-Math.cos(a), -Math.sin(a)]);
        text([end[0] + (right ? 2 / s : -2 / s), end[1]], d.t, right ? 'left' : 'right');
      } else if (d.k === 'cl') {
        text(polar(d.c, d.r, rad(d.ang != null ? d.ang : 135)), d.t);
      } else if (d.k === 'txt') text(d.p, d.t);
    });
  }

  /* ── 힌트 · 풀이 보기 · 채점 ── */
  function showHint() {
    var m = S.mi; if (!m || !m.steps) return;
    var names = [], prev = '';
    m.steps.forEach(function (s) { var k = typeof s.keys[0] === 'string' ? s.keys[0] : ''; names.push(k ? SIM.cmdLabel(k) : '빈 Enter — 앞 명령 ' + (prev ? SIM.cmdLabel(prev) : '') + ' 다시'); if (k) prev = k; });
    var i = Math.min(S.hintI, names.length - 1), box = S.q('.hint');
    box.style.display = 'block';
    box.innerHTML = '💡 ' + (i + 1) + '번째로 쓸 명령: <b>' + esc(names[i]) + '</b>' +
      (i < names.length - 1 ? ' <span style="color:#777">(한 번 더 누르면 다음 명령)</span>' : ' <span style="color:#777">(마지막 명령)</span>') +
      '<br><span style="font-size:12px;color:#777">값과 좌표는 목표 도면의 치수를 보고 직접 정하세요.</span>';
    S.hintI++;
  }

  function playSolution() {
    var m = S.mi; if (!m || !m.steps) return;
    newDrawing(false);
    S.playing = true; S.mode = 'draw';
    ['show', 'new', 'hint', 'grade'].forEach(function (a) { S.q('[data-a="' + a + '"]').disabled = a !== 'show'; });
    var showBtn = S.q('[data-a="show"]'); showBtn.textContent = '⏹ 그만 보기'; showBtn.onclick = function (e) { e.stopPropagation(); stopPlay(); };
    var cap = S.q('.sim-cap'); cap.style.display = 'block';
    log('── 📖 풀이 보기 — 명령행에 무엇을 치는지 그대로 보여 줍니다 ──');
    var si = 0, ki = 0;
    S.playT = setTimeout(stepIt, 500);
    function stepIt() {
      if (!S.playing) return;
      if (si >= m.steps.length) {
        cap.textContent = '✅ 풀이 끝! 이제 ✍️ 새로 그리기를 눌러 직접 그려 보세요.';
        S.playing = false; restoreBtns(); S.mode = 'demo'; S.cur = null; S.cmd = null; setPrompt('명령:');
        S.q('[data-a="grade"]').disabled = true; S.q('[data-a="hint"]').disabled = true;
        log('── 풀이 끝 — 이 그림은 채점하지 않습니다. ✍️ 새로 그리기 → 직접 그려 보세요. ──');
        var nb = S.q('[data-a="new"]'); if (window.FX && FX.punch) FX.punch(nb); draw();
        return;
      }
      var st = m.steps[si], k = st.keys[ki];
      cap.textContent = (si + 1) + '/' + m.steps.length + '  ' + st.say;
      if (typeof k === 'string') {
        S.inp.value = k ? k.toUpperCase() : '';
        S.playT = setTimeout(function () { if (!S.playing) return; S.inp.value = ''; submit(k); next(); }, k ? 650 : 400);
      } else if (k && k.pick) {
        var sp = toS(k.pick); S.mscr = sp; S.mouse = k.pick; draw();
        S.playT = setTimeout(function () {
          if (!S.playing) return;
          var c = S.cur;
          if (c && c.point) { log(S.pr.textContent + ' (클릭)'); S.lastPt = k.pick; c.onPoint(k.pick); }
          else if (c && c.pick) { var e = pickAt(k.pick, c.pickSeg ? 'seg' : null); if (e) c.onPick(e, k.pick, !!k.shift); else log('(풀이 오류: 그 자리에 객체 없음)'); }
          else { var h = pickRaw(k.pick) || pickAt(k.pick); if (h && S.sel.indexOf(h) < 0) S.sel.push(h); draw(); }
          next();
        }, 650);
      } else if (k && k.box) {
        S.box = { a: toS([k.box[0], k.box[1]]), b: toS([k.box[2], k.box[3]]), drag: true }; draw();
        S.playT = setTimeout(function () { if (!S.playing) return; endBox(false); next(); }, 700);
      } else next();
      function next() { ki++; if (ki >= st.keys.length) { si++; ki = 0; S.playT = setTimeout(stepIt, 900); } else S.playT = setTimeout(stepIt, 300); }
    }
  }
  function restoreBtns() {
    ['show', 'new', 'hint', 'grade'].forEach(function (a) { S.q('[data-a="' + a + '"]').disabled = false; });
    var b = S.q('[data-a="show"]'); b.textContent = '📖 풀이 보기'; b.onclick = null;
    S.mscr = null;
  }
  function stopPlay() {
    clearTimeout(S.playT); S.playing = false; restoreBtns();
    S.q('.sim-cap').style.display = 'none';
    newDrawing(true);
  }

  function paintHud() {
    var h = S.q('.hud'); if (!h) return;
    if (!S.mi) { h.textContent = ''; return; }
    var sec = S.t0 ? Math.round((Date.now() - S.t0) / 1000) : 0;
    h.textContent = '명령 ' + S.cmdCount + '번 · ⏱ ' + Math.floor(sec / 60) + ':' + ('0' + sec % 60).slice(-2) + '  (별 기준: 명령 ' + S.mi.par.cmds + '번 · ' + Math.round(S.mi.par.sec / 60 * 10) / 10 + '분)';
    clearTimeout(S.hudT);
    if (S.t0 && S.mode === 'draw' && !S.playing) S.hudT = setTimeout(paintHud, 1000);
  }

  function grade() {
    var m = S.mi; if (!m || S.playing) return;
    if (S.mode === 'graded') { log('이미 채점했습니다 — 다시 하려면 ✍️ 새로 그리기.'); return; }
    if (S.mode === 'demo') { log('풀이로 그린 그림은 채점하지 않습니다 — ✍️ 새로 그리기.'); return; }
    if (!S.ents.length) { log('아직 아무것도 그리지 않았습니다.'); return; }
    if (S.cur) { log('*취소*'); S.cur = null; S.cmd = null; setPrompt('명령:'); }
    var tg = [].concat.apply([], m.target.map(fromSpec)), g = gradeShapes(tg, S.ents);
    S.graded = g; S.mode = 'graded'; S.sel = [];
    S.q('[data-a="grade"]').disabled = true; S.q('[data-a="hint"]').disabled = true;
    var sec = S.t0 ? Math.round((Date.now() - S.t0) / 1000) : 0;
    var st = [g.score === 100, S.cmdCount <= m.par.cmds, sec <= m.par.sec], stars = st.filter(Boolean).length;
    if (g.score < 60) stars = Math.min(stars, 1);
    clearTimeout(S.hudT);
    saveBest(m.no, g.score, stars);
    var res = S.q('.sim-res'), mode = '시뮬레이터 미션 ' + m.no;
    res.style.display = 'block';
    var nextM = S.ms.indexOf(m) + 1 < S.ms.length;
    res.innerHTML = '<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><div class="big">' + g.score + '점</div>' +
      '<div class="stars">' + '★★★'.slice(0, stars) + '<span style="color:#d5dae1">' + '★★★'.slice(stars) + '</span></div>' +
      '<div style="font-size:13px;color:#555">' + (st[0] ? '✅' : '▫️') + ' 정확(100점) · ' + (st[1] ? '✅' : '▫️') + ' 명령 ' + S.cmdCount + '번(기준 ' + m.par.cmds + ') · ' +
      (st[2] ? '✅' : '▫️') + ' ' + Math.floor(sec / 60) + '분 ' + sec % 60 + '초(기준 ' + Math.round(m.par.sec / 60 * 10) / 10 + '분)</div></div>' +
      '<div class="leg">도면창 색: <i style="background:#3fb950"></i>맞은 도형 ' + g.ok.length + '/' + g.total + '<i style="background:#ff5f56"></i>빠진 도형 ' + g.miss.length + '<i style="background:#f0883e"></i>남는 도형 ' + g.extra.length + (g.extra.length ? ' (하나에 −5점)' : '') + '</div>' +
      (g.miss.length ? '<div><b>빠진 것</b><ul>' + g.miss.slice(0, 8).map(function (s) { return '<li>' + esc(describe(s)) + '</li>'; }).join('') + (g.miss.length > 8 ? '<li>…</li>' : '') + '</ul></div>' : '') +
      (g.off && (g.off[0] || g.off[1]) ? '<div style="font-size:13px;color:#a15c00;margin-top:4px">※ 도형의 전체 위치가 다릅니다. 지정된 좌표를 기준으로 채점했습니다. 다음엔 시작점을 목표 그대로(예: 0,0) 잡아 보세요.</div>' : '') +
      (m.tip ? '<div style="margin-top:8px;font-size:14px">💡 ' + esc(m.tip) + '</div>' : '') +
      '<div class="sim-btns" style="margin-top:10px"><button class="b" data-r="again">✍️ 새로 그리기</button>' + (nextM ? '<button class="b" data-r="next">다음 미션 →</button>' : '') + '</div>' +
      '<div class="subA" style="margin-top:10px"></div><div class="rankBox" style="margin-top:8px"></div>';
    res.querySelector('[data-r="again"]').onclick = function () { newDrawing(true); };
    if (nextM) res.querySelector('[data-r="next"]').onclick = function () { openMission(S.ms.indexOf(m) + 1); };
    var last = { mode: mode, score: g.score, correct: g.ok.length, total: g.total, wrong: g.miss.map(describe).slice(0, 20), durationSec: sec };
    try {
      if (window.ResultCollector && ResultCollector.attach) {
        var btn = ResultCollector.attach(res.querySelector('.subA'), function () { return last; },
          { className: 'b pri', mode: mode, extra: ['오토캐드 ' + mode + ' ' + g.score + '점 · 별 ' + stars] });
        if (btn) { btn.style.width = '100%'; btn.textContent = '📤 [' + mode + '] 결과 제출'; }
      }
    } catch (e) { console.warn('collector', e); }
    try { if (window.Rank && Rank.award) { var rr = Rank.award(g.score, { mode: mode }); if (Rank.resultBox) res.querySelector('.rankBox').innerHTML = Rank.resultBox(rr); } } catch (e) { console.warn('Rank', e); }
    try {
      if (window.FX) {
        if (g.score >= 60 && FX.banner) FX.banner({ title: g.score === 100 ? '미션 클리어!' : '통과!', sub: m.part + ' ' + g.score + '점 · 별 ' + stars + '개', stars: stars });
        else if (FX.no) FX.no(res);
        if (g.score >= 60 && FX.burst) FX.burst(res.querySelector('.big'));
      }
    } catch (e) { console.warn('FX', e); }
    log('── 채점: ' + g.score + '점 (맞음 ' + g.ok.length + '/' + g.total + ', 빠짐 ' + g.miss.length + ', 남음 ' + g.extra.length + ') ──');
    paintChipStars(); draw();
    res.scrollIntoView && res.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function bestKey() { return 'autocad-sim-best'; }
  function saveBest(no, score, stars) {
    try { var b = JSON.parse(localStorage.getItem(bestKey()) || '{}'), o = b[no] || {}; if (!o.s || stars > o.s || (stars === o.s && score > o.p)) b[no] = { s: stars, p: score }; localStorage.setItem(bestKey(), JSON.stringify(b)); } catch (e) { }
  }
  function paintChipStars() {
    var b = {}; try { b = JSON.parse(localStorage.getItem(bestKey()) || '{}'); } catch (e) { }
    [].forEach.call(S.q('.sim-chips').children, function (c) {
      var i = c.getAttribute('data-i'); if (i === 'free') return;
      var m = S.ms[+i], o = b[m.no], st = c.querySelector('.st');
      if (st) st.textContent = o ? ' ' + '★★★'.slice(0, o.s) : '';
    });
  }

  /* 시험용(개발자 확인) — 콘솔에서 SIM._grade(SIM_MISSIONS[0]) 처럼 풀이 결과가 100점인지 검사 */
  SIM._test = { normalize: normalize, gradeShapes: gradeShapes, fromSpec: fromSpec,
    ents: function () { return S ? S.ents : []; },                 // 지금 도면창에 그려진 객체
    toS: function (p) { return S ? toS(p) : null; },                // 도면 좌표 → 캔버스 안 화면 좌표(실클릭 검사용)
    check: function (no) {                                          // 풀이 보기가 끝난 뒤 그 그림이 몇 점인지
      var m = window.SIM_MISSIONS.filter(function (x) { return x.no === no; })[0]; if (!m || !S) return null;
      return gradeShapes([].concat.apply([], m.target.map(fromSpec)), S.ents).score;
    } };
})(window.SIM);
