/* ══════════════════════════════════════════════════════════════
   오토캐드 마스터 — 배우기 Ⅰ~Ⅵ 그림 모음  (상자 C 가 채운다)
   공용 그리기 도우미 links/fig.js 를 쓴다 (사본 두지 않음). 그리는 법은 fig.js 머리말 · CONVENTIONS 7장.

   ▸ 이름 — 반드시 FIG1 (var). FIG · FIGS · SLIDEFIG 를 새로 만들지 말 것(이름 겹침 사고).
     index.html 이 FIG1 + FIG2 를 합쳐 window.FIGS 로 만들고, fig.js 는 그것을 읽는다.
   ▸ 키는 l1_ 로 시작 (figs2.js 는 l2_) — 두 파일의 키가 겹치지 않게.

   ▸ 한 칸의 모양
     l1_offset: { cap:'간격 띄우기 — 전(왼쪽) · 후(오른쪽)',   // 캡션 한 줄 필수
                  cards:['간격 띄우기 (OFFSET)'],               // (선택) 붙일 배우기 카드 제목(t) 그대로
                  draw:function(){ var F = window.FIG, C = F.C;
                    return F.svg(480, 240, F.box(…) + F.t(…)); } },
     · 명령 전 → 후 두 칸 그림이 기본. 폭 480, 글자 16(보조 13 이상), 이름표 8개 이하, 강조색 3개 이하.
     · 정답이 되는 글자는 ans:true (슬라이드·문항에서 {labels:false} 로 가린다).
     · AutoCAD 화면 캡처·책 그림 금지 — 필요하면 단순하게 직접 그린다. 예시 숫자는 캡션에 「(숫자는 예시)」.
   ══════════════════════════════════════════════════════════════ */
var FIG1 = (function () {
  var F = window.FIG;
  if (!F) return {};
  var C = F.C;

  /* ── 이 파일 안에서만 쓰는 도우미 ── */
  /* 두 칸 그림: 왼쪽(전) · 오른쪽(후) 제목 + 가운데 화살표 */
  function two(h, tl, tr, a, b) {
    return F.svg(480, h,
      F.t(120, 26, tl, { a: 'm', b: 1, size: 15 }) + F.t(360, 26, tr, { a: 'm', b: 1, size: 15 }) +
      F.line(240, 44, 240, h - 14, { c: C.edge, w: 1.4 }) + a + b);
  }
  /* 마우스 커서 모양 */
  function cur(x, y) {
    return F.poly([[x, y], [x, y + 17], [x + 4, y + 13], [x + 8, y + 20], [x + 11, y + 19], [x + 7, y + 12], [x + 12, y + 12]],
      { close: true, fill: '#fff', c: C.ink, w: 1.4 });
  }
  /* 십자 커서 */
  function cross(x, y, s) {
    s = s || 22;
    return F.line(x - s, y, x + s, y, { c: C.sub, w: 1.2 }) + F.line(x, y - s, x, y + s, { c: C.sub, w: 1.2 }) +
      F.box(x - 4, y - 4, 8, 8, { fill: 'none', c: C.sub, w: 1.2, r: 0 });
  }
  /* 구름형 수정 기호 — 시계 방향으로 돌며 바깥으로 부푼 호를 잇는다 */
  function cloud(x, y, w, h, s, o) {
    var pts = [], i, nx = Math.max(2, Math.round(w / s)), ny = Math.max(2, Math.round(h / s));
    for (i = 0; i < nx; i++) pts.push([x + w * i / nx, y]);
    for (i = 0; i < ny; i++) pts.push([x + w, y + h * i / ny]);
    for (i = 0; i < nx; i++) pts.push([x + w - w * i / nx, y + h]);
    for (i = 0; i < ny; i++) pts.push([x, y + h - h * i / ny]);
    pts.push(pts[0]);
    var r = s * 0.62, d = 'M' + pts[0][0] + ',' + pts[0][1];
    for (i = 1; i < pts.length; i++) d += ' A' + r + ' ' + r + ' 0 0 1 ' + pts[i][0].toFixed(1) + ',' + pts[i][1].toFixed(1);
    return F.path(d, o || {});
  }
  /* 객체 스냅 표식 */
  function mkEnd(x, y) { return F.box(x - 7, y - 7, 14, 14, { fill: 'none', c: C.green, w: 2.2, r: 0 }); }
  function mkMid(x, y) { return F.poly([[x, y - 9], [x + 8, y + 6], [x - 8, y + 6]], { close: true, c: C.green, w: 2.2 }); }
  function mkCen(x, y) { return F.circle(x, y, 7, { fill: 'none', c: C.green, w: 2.2 }); }
  function mkInt(x, y) { return F.line(x - 7, y - 7, x + 7, y + 7, { c: C.green, w: 2.4 }) + F.line(x - 7, y + 7, x + 7, y - 7, { c: C.green, w: 2.4 }); }
  /* 구멍 기호(원 + 짧은 십자 중심선) */
  function hole(x, y, r, c) {
    return F.circle(x, y, r, { fill: '#fff', c: c || C.ink, w: 2 }) +
      F.line(x - r - 5, y, x + r + 5, y, { c: C.red, w: 1, dash: '6 2 2 2' }) +
      F.line(x, y - r - 5, x, y + r + 5, { c: C.red, w: 1, dash: '6 2 2 2' });
  }

  return {

  /* ─────────── Ⅰ ─────────── */
  l1_scale: { cap: '그릴 때는 늘 실제 치수(1:1) — 축척은 종이로 낼 때만 고른다 (숫자는 예시)',
    draw: function () {
      var a = F.box(25, 110, 190, 60, { fill: '#fff', c: C.ink, w: 2.2, r: 0 }) +
        hole(50, 140, 9) + hole(190, 140, 9) +
        F.dim(25, 110, 215, 110, '200', { off: 22 });
      var b = F.box(262, 50, 196, 158, { fill: '#fff', c: C.grayM, w: 1.4, r: 2 }) +
        F.t(450, 64, 'A4', { a: 'e', size: 13, c: C.sub }) +
        F.box(312, 118, 95, 30, { fill: '#fff', c: C.ink, w: 1.8, r: 0 }) +
        hole(324, 133, 4.5) + hole(395, 133, 4.5) +
        F.dim(312, 118, 407, 118, '200', { off: 16, size: 13 }) +
        F.t(360, 186, '치수 숫자는 그대로 200', { a: 'm', size: 13, c: C.blue, b: 1 });
      return two(225, '모형 — 실제 크기로 그림', '종이 — 1:2 로 출력', a, b);
    } },

  l1_screen: { cap: '작업 화면 4곳 — ① 리본 ② 파일 탭 ③ 명령행 ④ 상태 막대',
    draw: function () {
      var s = F.box(20, 20, 440, 252, { fill: '#fff', c: C.grayM, w: 1.4, r: 6 }) +
        F.box(20, 20, 440, 42, { fill: C.blueL, c: C.grayM, w: 1, r: 0 }) +
        F.t(32, 41, '① 리본 메뉴', { size: 15, b: 1 });
      for (var i = 0; i < 6; i++) s += F.box(230 + i * 36, 28, 28, 26, { fill: '#fff', c: C.blue, w: 1, r: 4 });
      s += F.box(20, 62, 150, 24, { fill: '#fff', c: C.grayM, w: 1, r: 0 }) +
        F.t(30, 74, '② 브래킷.dwg *', { size: 13, b: 1 }) +
        F.box(20, 86, 440, 132, { fill: '#1f2937', c: '#1f2937', w: 1, r: 0 }) +
        F.box(150, 115, 170, 70, { fill: 'none', c: '#f9fafb', w: 2, r: 0 }) +
        F.circle(175, 150, 10, { fill: 'none', c: '#f9fafb', w: 1.6 }) +
        F.circle(295, 150, 10, { fill: 'none', c: '#f9fafb', w: 1.6 }) +
        F.box(20, 218, 440, 28, { fill: C.grayL, c: C.grayM, w: 1, r: 0 }) +
        F.t(30, 232, '③ 명령: LINE  첫 번째 점 지정:', { size: 13, b: 1 }) +
        F.t(30, 259, '④ 상태 막대', { size: 13, b: 1 });
      var on = [1, 0, 1, 1, 0, 1];
      for (var j = 0; j < 6; j++) s += F.box(300 + j * 24, 251, 18, 15, { fill: on[j] ? C.blue : C.grayM, c: 'none', w: 0, r: 3 });
      return F.svg(480, 288, s);
    } },

  l1_select: { cap: '윈도우(→ 파랑)는 완전히 든 것만, 걸치기(← 초록)는 걸친 것까지 — 굵은 파랑 = 잡힌 것',
    draw: function () {
      function panel(ox, cross) {
        var selC = C.blue, offC = C.line;
        var s = F.box(ox + 35, 92, 150, 92, { fill: cross ? 'rgba(22,163,74,0.08)' : 'rgba(37,99,235,0.08)',
          c: cross ? C.green : C.blue, w: 1.8, r: 0, dash: cross ? '7 4' : '' });
        s += F.circle(ox + 80, 138, 22, { fill: 'none', c: selC, w: 3.4 });
        s += F.line(ox + 150, 110, ox + 222, 205, { c: cross ? selC : offC, w: cross ? 3.4 : 2.2 });
        s += cross ? F.arrow(ox + 185, 214, ox + 40, 214, { c: C.green, w: 1.6, head: 10 })
                   : F.arrow(ox + 35, 214, ox + 180, 214, { c: C.blue, w: 1.6, head: 10 });
        return s;
      }
      return two(232, '윈도우 — 오른쪽으로 끌기', '걸치기 — 왼쪽으로 끌기', panel(0, false), panel(240, true));
    } },

  /* ─────────── Ⅱ ─────────── */
  l1_ltscale: { cap: '같은 CENTER 선 — 선 종류 축척이 부품에 안 맞으면 실선처럼 보인다',
    draw: function () {
      function shaft(ox, dash) {
        return F.box(ox + 30, 80, 180, 60, { fill: '#fff', c: C.ink, w: 2.2, r: 0 }) +
          F.line(ox + 14, 110, ox + 226, 110, { c: C.red, w: 1.6, dash: dash });
      }
      return two(170, 'LTSCALE 너무 작음', '알맞게 — 일점쇄선', shaft(0, '1.6 1.2'), shaft(240, '22 5 3 5'));
    } },

  l1_layer: { cap: '도면층 = 투명지 여러 장 — 외형선 · 중심선 · 치수를 따로 그려 겹친다',
    draw: function () {
      var s = '', names = ['외형선', '중심선', '치수'];
      for (var k = 0; k < 3; k++) {
        var y = 44 + k * 66;
        s += F.poly([[44, y], [212, y], [192, y + 52], [24, y + 52]], { close: true, fill: '#f8fafc', c: C.grayM, w: 1.4 });
        s += F.t(52, y + 12, names[k], { size: 13, b: 1, c: C.sub });
        if (k === 0) s += F.box(80, y + 18, 80, 26, { fill: 'none', c: C.ink, w: 2.4, r: 0 });
        if (k === 1) s += F.line(70, y + 31, 170, y + 31, { c: C.red, w: 1.4, dash: '14 4 2 4' }) +
          F.line(120, y + 14, 120, y + 48, { c: C.red, w: 1.4, dash: '14 4 2 4' });
        if (k === 2) s += F.dim(80, y + 40, 160, y + 40, '80', { c: C.green, size: 13 });
      }
      s += F.arrow(222, 150, 266, 150, { c: C.sub });
      s += F.t(370, 70, '겹쳐 보면 도면 한 장', { a: 'm', b: 1, size: 15 }) +
        F.box(320, 130, 100, 50, { fill: 'none', c: C.ink, w: 2.4, r: 0 }) +
        F.line(305, 155, 435, 155, { c: C.red, w: 1.4, dash: '14 4 2 4' }) +
        F.line(370, 118, 370, 192, { c: C.red, w: 1.4, dash: '14 4 2 4' }) +
        F.dim(320, 130, 420, 130, '80', { off: 22, c: C.green, size: 13 });
      return F.svg(480, 260, s);
    } },

  l1_coord: { cap: '100×60 판을 좌표로 — 첫 점만 절대(0,0), 나머지는 앞 점 기준 상대(@)',
    draw: function () {
      var A = [120, 215], B = [340, 215], Cc = [340, 83], D = [120, 83];
      var s = F.poly([A, B, Cc, D], { close: true, c: C.ink, w: 2.4, fill: '#f8fafc' }) +
        F.arrow(A[0] + 20, A[1] - 12, B[0] - 20, B[1] - 12, { c: C.blue, w: 1.4, head: 9 }) +
        F.arrow(B[0] - 12, B[1] - 20, Cc[0] - 12, Cc[1] + 20, { c: C.blue, w: 1.4, head: 9 }) +
        F.arrow(Cc[0] - 20, Cc[1] + 12, D[0] + 20, D[1] + 12, { c: C.blue, w: 1.4, head: 9 }) +
        F.circle(A[0], A[1], 4, { fill: C.red, c: C.red }) +
        F.t(A[0] - 10, A[1] + 4, '① 0,0 (원점)', { a: 'e', size: 15, b: 1 }) +
        F.t(B[0] + 10, B[1] + 4, '② @100,0', { size: 15, b: 1 }) +
        F.t(Cc[0] + 10, Cc[1], '③ @0,60', { size: 15, b: 1 }) +
        F.t(D[0] - 10, D[1], '④ @-100,0', { a: 'e', size: 15, b: 1 }) +
        F.t(230, 245, '⑤ C ↵ — 첫 점으로 닫기', { a: 'm', size: 14, c: C.sub }) +
        F.arrow(420, 150, 460, 150, { c: C.sub, w: 1.4, head: 8 }) + F.t(462, 150, 'X', { size: 13, c: C.sub }) +
        F.arrow(420, 150, 420, 110, { c: C.sub, w: 1.4, head: 8 }) + F.t(420, 100, 'Y', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 262, s);
    } },

  l1_polar: { cap: '극 좌표 @거리<각도 — 오른쪽이 0°, 시계 반대 방향이 + (숫자는 예시)',
    draw: function () {
      var O = [170, 150], R = 112, a = Math.PI / 6;
      var E = [O[0] + R * Math.cos(a), O[1] - R * Math.sin(a)];
      var s = F.line(50, 150, 290, 150, { c: C.grayM, w: 1.2 }) + F.line(170, 40, 170, 255, { c: C.grayM, w: 1.2 }) +
        F.t(296, 150, '0°', { size: 15, b: 1 }) + F.t(170, 30, '90°', { a: 'm', size: 15, b: 1 }) +
        F.t(44, 150, '180°', { a: 'e', size: 15, b: 1 }) + F.t(170, 268, '270° (= -90°)', { a: 'm', size: 15, b: 1 }) +
        F.path('M210,150 A40 40 0 0 0 ' + (170 + 40 * Math.cos(a)).toFixed(1) + ',' + (150 - 40 * Math.sin(a)).toFixed(1), { c: C.blue, w: 1.4 }) +
        F.t(220, 136, '30°', { size: 13, c: C.blue, b: 1 }) +
        F.line(O[0], O[1], E[0], E[1], { c: C.blue, w: 3 }) +
        F.circle(O[0], O[1], 4, { fill: C.ink, c: C.ink }) + F.t(160, 166, '앞 점', { a: 'e', size: 13, c: C.sub }) +
        F.t(E[0] + 8, E[1] - 6, '@50<30', { size: 15, b: 1, c: C.blue }) +
        F.path('M' + (170 + 72 * Math.cos(Math.PI / 4)).toFixed(1) + ',' + (150 - 72 * Math.sin(Math.PI / 4)).toFixed(1) +
          ' A72 72 0 0 0 ' + (170 + 72 * Math.cos(3 * Math.PI / 4)).toFixed(1) + ',' + (150 - 72 * Math.sin(3 * Math.PI / 4)).toFixed(1),
          { c: C.orange, w: 1.8 }) +
        F.arrow(124.6, 94.6, 119.1, 99.1, { c: C.orange, head: 10 }) +
        F.t(320, 210, '시계 반대 방향 = +', { size: 15, b: 1, c: C.orange }) +
        F.t(320, 234, '시계 방향 = -', { size: 15, c: C.sub });
      return F.svg(480, 282, s);
    } },

  /* ─────────── Ⅲ ─────────── */
  l1_close: { cap: '마지막 점을 손으로 찍으면 보이지 않는 틈이 남을 수 있다 — 닫기 C 로 끝낸다',
    draw: function () {
      function L(ox) {
        var p = [[0, 0], [80, 0], [80, 10], [10, 10], [10, 60], [0, 60]];
        return p.map(function (q) { return [ox + 25 + q[0] * 2.3, 205 - q[1] * 2.3]; });
      }
      var a = L(0); a.push([a[0][0] + 0.1, a[0][1] - 6]);
      var A = F.poly(a, { c: C.ink, w: 2.4 }) + F.circle(25, 205, 15, { fill: 'none', c: C.red, w: 2 }) +
        F.t(48, 186, '틈!', { size: 15, b: 1, c: C.red });
      var B = F.poly(L(240), { close: true, c: C.ink, w: 2.4, fill: C.greenL }) +
        F.t(395, 130, '완전히 닫힘', { a: 'm', size: 15, b: 1, c: C.green });
      return two(222, '마지막 점을 손으로', 'C ↵ 로 닫기', A, B);
    } },

  l1_osnap: { cap: '객체 스냅 표식 — □ 끝점 · △ 중간점 · ○ 중심 · × 교차점',
    draw: function () {
      var s = F.box(40, 50, 250, 150, { fill: '#fff', c: C.ink, w: 2.2, r: 0 }) +
        F.line(40, 200, 160, 50, { c: C.ink, w: 1.6 }) + F.line(40, 50, 160, 200, { c: C.ink, w: 1.6 }) +
        F.circle(225, 125, 24, { fill: 'none', c: C.ink, w: 2 }) +
        mkEnd(290, 200) + mkMid(165, 50) + mkCen(225, 125) + mkInt(100, 125);
      var lx = 320;
      s += mkEnd(lx + 8, 70) + F.t(lx + 26, 70, '끝점', { size: 16, b: 1 }) +
        mkMid(lx + 8, 110) + F.t(lx + 26, 110, '중간점', { size: 16, b: 1 }) +
        mkCen(lx + 8, 150) + F.t(lx + 26, 150, '중심', { size: 16, b: 1 }) +
        mkInt(lx + 8, 190) + F.t(lx + 26, 190, '교차점', { size: 16, b: 1 });
      return F.svg(480, 230, s);
    } },

  l1_rotate: { cap: 'ROTATE — 그냥 돌리면 원본이 돌아가고, [복사(C)]를 쓰면 원본이 남는다 (30° 예시)',
    draw: function () {
      function lever(c, dash) {
        return F.box(-12, -12, 144, 24, { fill: 'none', c: c, w: 2.2, r: 12, dash: dash }) +
          F.circle(0, 0, 6, { fill: 'none', c: c, w: 1.6 }) + F.circle(120, 0, 6, { fill: 'none', c: c, w: 1.6 });
      }
      function piv(x, y) { return F.circle(x, y, 4, { fill: C.red, c: C.red }) + F.t(x, y + 26, '기준점', { a: 'm', size: 13, c: C.red, b: 1 }); }
      var A = F.g(lever(C.line, '5 4'), { x: 60, y: 175 }) + F.g(lever(C.blue), { x: 60, y: 175, r: -30 }) + piv(60, 175);
      var B = F.g(lever(C.ink), { x: 300, y: 175 }) + F.g(lever(C.blue), { x: 300, y: 175, r: -30 }) + piv(300, 175);
      return two(220, '기본 — 원본이 돈다', '[복사] — 원본도 남는다', A, B);
    } },

  l1_mirror: { cap: 'MIRROR — 반쪽만 그리고 대칭축(중심선)을 기준으로 뒤집어 복사한다',
    draw: function () {
      function half(ax, sign, c) {
        var p = [[0, 70], [50, 70], [50, 120], [90, 120], [90, 195], [0, 195]].map(function (q) { return [ax - sign * q[0], q[1]]; });
        return F.poly(p, { c: c, w: 2.4 }) + F.circle(ax - sign * 68, 165, 9, { fill: 'none', c: c, w: 2 });
      }
      function axis(ax) { return F.line(ax, 52, ax, 210, { c: C.red, w: 1.4, dash: '14 4 2 4' }); }
      var A = half(130, 1, C.ink) + axis(130) + F.t(136, 54, '대칭축', { size: 13, c: C.red, b: 1 });
      var B = half(360, 1, C.ink) + half(360, -1, C.blue) + axis(360);
      return two(222, '반쪽 + 대칭축', 'MI → 축 두 점 → ↵', A, B);
    } },

  l1_offset: { cap: 'OFFSET — 바깥 테두리에서 같은 거리만큼 안쪽 테두리를 만든다 (가스켓, 숫자는 예시)',
    draw: function () {
      var A = F.box(30, 60, 180, 130, { fill: '#fff', c: C.ink, w: 2.4, r: 0 });
      var B = F.box(270, 60, 180, 130, { fill: '#fff', c: C.ink, w: 2.4, r: 0 }) +
        F.box(290, 80, 140, 90, { fill: C.blueL, c: C.blue, w: 2.4, r: 0 }) +
        F.dim(270, 125, 290, 125, '', { c: C.ink }) + F.t(280, 108, '5', { a: 'm', size: 15, b: 1 });
      return two(210, '바깥 사각형 (REC)', 'O ↵ 5 ↵ → 안쪽 클릭', A, B);
    } },

  l1_trim: { cap: 'TRIM 빠른 작업(2021~) — 지울 조각에 커서를 대면 미리 보이고, 클릭하면 잘린다',
    draw: function () {
      function grid(ox, full) {
        var s = F.box(ox + 20, 60, 200, 140, { fill: '#fff', c: C.ink, w: 2.4, r: 0 });
        if (full) {
          s += F.line(ox + 20, 110, ox + 220, 110, { c: C.ink, w: 1.6 }) + F.line(ox + 20, 150, ox + 220, 150, { c: C.ink, w: 1.6 }) +
            F.line(ox + 80, 60, ox + 80, 200, { c: C.ink, w: 1.6 }) + F.line(ox + 160, 60, ox + 160, 200, { c: C.ink, w: 1.6 }) +
            F.line(ox + 20, 110, ox + 80, 110, { c: C.red, w: 3, dash: '6 4' });
        } else {
          s += F.box(ox + 80, 110, 80, 40, { fill: C.blueL, c: C.blue, w: 2.4, r: 0 });
        }
        return s;
      }
      var A = grid(0, true) + cur(46, 104) + F.t(50, 222, '빨간 점선 = 잘릴 조각', { size: 13, c: C.red, b: 1 });
      var B = grid(240, false) + F.t(360, 222, '조각들을 자른 뒤 — 장공 자리', { a: 'm', size: 13, c: C.sub });
      return two(236, 'TR ↵ → 조각에 커서', '잘라 낸 뒤', A, B);
    } },

  l1_fillet: { cap: '모서리 다듬기 — FILLET R(둥글게) · FILLET R0(뾰족하게 정리) · CHAMFER C(비스듬히)',
    draw: function () {
      function base(x0, top) {
        return F.line(x0 + 15, 60, x0 + 15, 170, { c: C.ink, w: 2.2 }) + F.line(x0 + 15, 170, x0 + 115, 170, { c: C.ink, w: 2.2 }) +
          F.line(x0 + 15, 60, top, 60, { c: C.ink, w: 2.2 });
      }
      var s = F.t(80, 30, 'FILLET R5', { a: 'm', b: 1, size: 15 }) + F.t(240, 30, 'FILLET R0', { a: 'm', b: 1, size: 15 }) +
        F.t(400, 30, 'CHAMFER C5', { a: 'm', b: 1, size: 15 });
      s += base(20, 105) + F.path('M105,60 A30 30 0 0 1 135,90', { c: C.blue, w: 3 }) + F.line(135, 90, 135, 170, { c: C.ink, w: 2.2 }) +
        F.t(110, 104, 'R5', { size: 15, b: 1, c: C.blue });
      s += F.line(195, 60, 300, 60, { c: C.line, w: 1.6, dash: '5 4' }) + F.line(275, 40, 275, 170, { c: C.line, w: 1.6, dash: '5 4' }) +
        base(180, 275) + F.line(275, 60, 275, 170, { c: C.ink, w: 2.2 }) + F.box(268, 53, 14, 14, { fill: 'none', c: C.blue, w: 2, r: 0 });
      s += base(340, 405) + F.line(405, 60, 435, 90, { c: C.blue, w: 3 }) + F.line(435, 90, 435, 170, { c: C.ink, w: 2.2 }) +
        F.t(392, 98, 'C5', { size: 15, b: 1, c: C.blue });
      s += F.line(160, 44, 160, 186, { c: C.edge, w: 1.4 }) + F.line(320, 44, 320, 186, { c: C.edge, w: 1.4 }) +
        F.t(240, 196, '점선 = 넘친 원래 선', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 210, s);
    } },

  /* ─────────── Ⅳ ─────────── */
  l1_block: { cap: '블록 기준점 — 구멍 중심으로 정하면 커서에 딱 붙고, 안 정하면 원점(0,0) 기준이라 멀리 떨어진다',
    draw: function () {
      var A = cross(120, 135, 40) + hole(120, 135, 20, C.blue) +
        F.t(120, 200, '커서 = 구멍 중심', { a: 'm', size: 14, b: 1, c: C.blue });
      var B = F.circle(265, 172, 4, { fill: C.red, c: C.red }) + F.t(274, 177, '원점 (0,0)', { size: 13, c: C.red, b: 1 }) +
        cross(300, 95, 26) + F.line(300, 95, 410, 150, { c: C.sub, w: 1.2, dash: '5 4' }) +
        hole(410, 150, 20, C.blue) + F.t(352, 206, '블록이 커서에서 멀리', { a: 'm', size: 14, b: 1, c: C.red });
      return two(222, '기준점 = 구멍 중심', '기준점을 안 정하면', A, B);
    } },

  l1_scaleref: { cap: 'SCALE [참조] — ① 기준점 ② 지금 끝 ③ 새 끝을 찍으면 길이가 딱 맞는다',
    draw: function () {
      var A = F.box(20, 50, 200, 150, { fill: 'none', c: C.ink, w: 2, r: 0 }) +
        F.box(110, 170, 70, 30, { fill: C.blueL, c: C.blue, w: 2, r: 0 }) +
        F.num(110, 214, '1', { c: C.red, r: 10, size: 12 }) + F.num(180, 214, '2', { c: C.red, r: 10, size: 12 }) +
        F.num(220, 214, '3', { c: C.red, r: 10, size: 12 }) + F.t(125, 150, '표제란 블록', { size: 13, c: C.sub });
      var B = F.box(260, 50, 200, 150, { fill: 'none', c: C.ink, w: 2, r: 0 }) +
        F.box(350, 153, 110, 47, { fill: C.blueL, c: C.blue, w: 2, r: 0 }) +
        F.t(355, 138, '폭이 딱 맞음', { size: 13, c: C.blue, b: 1 });
      return two(232, 'SC → 기준점 → R ↵', '③ 클릭 뒤', A, B);
    } },

  l1_hatch: { cap: '단면에 해치 — 재료가 잘린 곳만 ANSI31(45° 사선)로 채운다 (부싱 온단면 예)',
    draw: function () {
      function part(ox, hat) {
        var s = '';
        if (hat) s += F.hatch(ox + 30, 70, 180, 40, { gap: 10 }) + F.hatch(ox + 30, 150, 180, 40, { gap: 10 });
        s += F.box(ox + 30, 70, 180, 120, { fill: 'none', c: C.ink, w: 2.4, r: 0 }) +
          F.line(ox + 30, 110, ox + 210, 110, { c: C.ink, w: 2.2 }) + F.line(ox + 30, 150, ox + 210, 150, { c: C.ink, w: 2.2 }) +
          F.line(ox + 16, 130, ox + 224, 130, { c: C.red, w: 1.2, dash: '14 4 2 4' });
        return s;
      }
      return two(210, '해치 전', 'H ↵ → ANSI31 → 두 곳 클릭', part(0, false), part(240, true));
    } },

  l1_gap: { cap: '모서리에 아주 작은 틈이 있으면 해치가 「닫힌 경계」를 못 찾는다',
    draw: function () {
      var A = F.line(40, 60, 203, 60, { c: C.ink, w: 2.4 }) + F.line(210, 67, 210, 180, { c: C.ink, w: 2.4 }) +
        F.line(210, 180, 40, 180, { c: C.ink, w: 2.4 }) + F.line(40, 180, 40, 60, { c: C.ink, w: 2.4 }) +
        F.circle(210, 60, 16, { fill: 'none', c: C.red, w: 2 }) + F.t(120, 120, '해치 안 됨', { a: 'm', size: 16, b: 1, c: C.red });
      var B = F.hatch(280, 60, 170, 120, { gap: 11 }) + F.box(280, 60, 170, 120, { fill: 'none', c: C.ink, w: 2.4, r: 0 }) +
        F.t(365, 200, 'FILLET R0 로 정리 → 됨', { a: 'm', size: 14, b: 1, c: C.green });
      return two(215, '틈이 있음', '틈을 없앰', A, B);
    } },

  /* ─────────── Ⅴ ─────────── */
  l1_grip: { cap: '그립 — 고르면 파란 네모가 생기고, 가운데 그립을 잡아 거리를 치면 변이 통째로 옮겨진다',
    draw: function () {
      var s = F.box(60, 70, 260, 120, { fill: 'none', c: C.line, w: 1.4, r: 0, dash: '5 4' }) +
        F.box(60, 70, 200, 120, { fill: 'none', c: C.blue, w: 3, r: 0 });
      var g = [[60, 70], [160, 70], [260, 70], [60, 130], [60, 190], [160, 190], [260, 190]];
      g.forEach(function (p) { s += F.box(p[0] - 6, p[1] - 6, 12, 12, { fill: C.blue, c: '#fff', w: 1.2, r: 1 }); });
      s += F.box(254, 124, 12, 12, { fill: C.red, c: '#fff', w: 1.2, r: 1 }) +
        F.arrow(268, 130, 316, 130, { c: C.orange, w: 2 }) +
        F.t(330, 122, '가운데 그립', { size: 15, b: 1 }) + F.t(330, 144, 'F8 · 20 ↵', { size: 15, b: 1, c: C.orange }) +
        F.callout(60, 70, 96, 36, '그립 (파란 네모)', { size: 14 });
      return F.svg(480, 222, s);
    } },

  l1_stretch: { cap: 'STRETCH — 초록 걸치기 안의 점만 움직여 길이가 늘고, 안에 통째로 든 구멍은 따라간다 (숫자는 예시)',
    draw: function () {
      var A = F.box(20, 85, 170, 60, { fill: '#fff', c: C.ink, w: 2.4, r: 0 }) + hole(45, 115, 10) + hole(165, 115, 10) +
        F.box(140, 68, 75, 95, { fill: 'rgba(22,163,74,0.08)', c: C.green, w: 1.8, r: 0, dash: '7 4' }) +
        F.arrow(212, 180, 146, 180, { c: C.green, w: 1.6, head: 9 }) + F.t(178, 198, '걸치기', { a: 'm', size: 13, c: C.green, b: 1 });
      var B = F.line(420, 75, 420, 155, { c: C.line, w: 1.4, dash: '5 4' }) +
        F.box(250, 85, 210, 60, { fill: '#fff', c: C.ink, w: 2.4, r: 0 }) + hole(275, 115, 10) + hole(435, 115, 10, C.blue) +
        F.dim(420, 145, 460, 145, '+30', { off: 22, side: -1, c: C.blue });
      return two(222, 'S ↵ → 오른쪽 끝을 걸치기', '기준점 → F8 · 30 ↵', A, B);
    } },

  l1_revcloud: { cap: '수정한 곳 표시 — 바뀐 구멍을 구름으로 감싸고 개정 번호 삼각형을 붙인다',
    draw: function () {
      var s = F.box(30, 50, 300, 150, { fill: '#fff', c: C.ink, w: 2.2, r: 0 }) +
        hole(60, 80, 9) + hole(300, 80, 9) + hole(60, 170, 9) + hole(300, 170, 9) +
        hole(180, 125, 15, C.blue) +
        cloud(145, 92, 70, 66, 14, { c: C.red, w: 2 }) +
        F.poly([[236, 70], [252, 98], [220, 98]], { close: true, c: C.red, w: 2, fill: '#fff' }) +
        F.t(236, 88, '1', { a: 'm', size: 14, b: 1, c: C.red }) +
        F.t(350, 110, '바뀐 곳 = 구름', { size: 15, b: 1, c: C.red }) +
        F.t(350, 136, '△1 = 개정 번호', { size: 15, c: C.sub });
      return F.svg(480, 225, s);
    } },

  /* ─────────── Ⅵ ─────────── */
  l1_dimparts: { cap: '치수의 네 부분 — ① 치수 보조선 ② 치수선 ③ 화살표 ④ 치수 문자',
    draw: function () {
      var s = F.box(150, 130, 180, 70, { fill: '#fff', c: C.ink, w: 2.4, r: 0 }) +
        F.line(150, 124, 150, 66, { c: C.blue, w: 1.2 }) + F.line(330, 124, 330, 66, { c: C.blue, w: 1.2 }) +
        F.arrow(240, 76, 152, 76, { c: C.blue, w: 1.2, head: 11 }) + F.arrow(240, 76, 328, 76, { c: C.blue, w: 1.2, head: 11 }) +
        F.t(240, 62, '100', { a: 'm', size: 16, b: 1, c: C.blue }) +
        F.callout(150, 105, 120, 150, '① 치수 보조선', { a: 'e', size: 14 }) +
        F.callout(285, 76, 380, 120, '② 치수선', { size: 14 }) +
        F.callout(322, 76, 370, 40, '③ 화살표', { size: 14 }) +
        F.callout(226, 60, 140, 32, '④ 치수 문자', { a: 'e', size: 14 });
      return F.svg(480, 222, s);
    } },

  l1_dims: { cap: '치수 종류 — 선형(가로 · 세로) · 정렬(빗변) · 지름 Ø · 반지름 R · 각도 (숫자는 예시)',
    draw: function () {
      var s = F.path('M60,100 A20 20 0 0 1 80,80 L230,80 L300,150 L300,240 L60,240 Z', { c: C.ink, w: 2.4, fill: '#fff' }) +
        F.circle(130, 170, 16, { fill: 'none', c: C.ink, w: 2 }) +
        F.dim(60, 240, 300, 240, '100', { off: 26, side: -1, c: C.blue }) +
        F.dim(230, 80, 300, 150, '40', { off: 24, c: C.blue }) +
        F.arrow(186, 212, 141.3, 181.3, { c: C.blue, w: 1.2, head: 9 }) + F.t(190, 218, 'Ø9', { size: 16, b: 1, c: C.blue }) +
        F.arrow(36, 60, 65.9, 85.9, { c: C.blue, w: 1.2, head: 9 }) + F.t(32, 54, 'R5', { a: 'e', size: 16, b: 1, c: C.blue }) +
        F.path('M278.8,128.8 A30 30 0 0 0 300,180', { c: C.blue, w: 1.2 }) +
        F.t(262, 168, '135°', { a: 'e', size: 15, b: 1, c: C.blue }) +
        /* 단축 명령 — 한 줄에 하나씩(두 개를 한 줄에 쓰면 오른쪽이 잘렸다) */
        F.t(345, 112, '선형 DLI', { size: 14, c: C.sub }) +
        F.t(345, 134, '정렬 DAL', { size: 14, c: C.sub }) +
        F.t(345, 156, '지름 DDI', { size: 14, c: C.sub }) +
        F.t(345, 178, '반지름 DRA', { size: 14, c: C.sub }) +
        F.t(345, 200, '각도 DAN', { size: 14, c: C.sub });
      return F.svg(480, 292, s);
    } },

  l1_plot: { cap: '출력(PLOT) 순서 — 일곱 칸을 차례로 정하고 미리 보기로 확인',
    draw: function () {
      var names = ['프린터', '용지', '윈도우', '중심', '방향', '축척', 'ctb', '미리 보기'];
      var s = '';
      names.forEach(function (n, i) {
        var row = i < 4 ? 0 : 1, col = i % 4, x = 18 + col * 116, y = 50 + row * 96;
        var last = i === 7;
        s += F.box(x, y, 96, 48, { fill: last ? C.greenL : C.blueL, c: last ? C.green : C.blue, w: 1.6, label: n, size: 15 });
        if (!last) s += F.num(x + 2, y + 2, String(i + 1), { r: 11, size: 12 });
        if (col < 3) s += F.arrow(x + 98, y + 24, x + 114, y + 24, { c: C.sub, w: 1.6, head: 8 });
      });
      s += F.route([[414, 98], [414, 122], [66, 122], [66, 144]], { c: C.sub, w: 1.6, head: 8 });
      return F.svg(480, 210, s);
    } },

  l1_ctb: { cap: '플롯 스타일 — acad 는 화면 색, grayscale 은 회색(색 선이 흐려짐), monochrome 은 모두 검정',
    draw: function () {
      var sets = [['acad.ctb', C.ink, C.red, C.green], ['grayscale.ctb', '#4b5563', '#c4c8ce', '#b3b8bf'], ['monochrome.ctb', C.ink, C.ink, C.ink]];
      var s = '';
      sets.forEach(function (p, i) {
        var x = 15 + i * 155;
        s += F.box(x, 30, 140, 140, { fill: '#fff', c: C.grayM, w: 1.4, r: 2 }) +
          F.box(x + 35, 80, 70, 60, { fill: 'none', c: p[1], w: 2.4, r: 0 }) +
          F.line(x + 22, 110, x + 118, 110, { c: p[2], w: 1.4, dash: '12 4 2 4' }) +
          F.dim(x + 35, 80, x + 105, 80, '70', { off: 18, c: p[3], size: 13 }) +
          F.t(x + 70, 190, p[0], { a: 'm', size: 14, b: 1 });
      });
      return F.svg(480, 210, s);
    } }

  };
})();
