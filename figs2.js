/* ══════════════════════════════════════════════════════════════
   오토캐드 마스터 — 배우기 Ⅶ~Ⅻ 그림 모음  (상자 D · 2026-12-07)
   모양은 figs1.js 머리 주석과 똑같다. 이름은 반드시 FIG2 (var), 키는 l2_ 로 시작.
   FIG · FIGS · SLIDEFIG 를 새로 만들지 말 것 — index.html 이 FIG1 + FIG2 를 합쳐 window.FIGS 로 만든다.
   모든 그림은 직접 그린 단순한 SVG — 책 그림 · AutoCAD 화면 캡처 아님. 예시 숫자는 캡션에 (숫자는 예시).
   ══════════════════════════════════════════════════════════════ */
var FIG2 = (function () {
  var F = window.FIG;
  if (!F) return {};
  var C = F.C;

  /* 두 칸(전 → 후) 그림 틀: 왼쪽 0~240, 오른쪽 240~480 */
  function two(h, capL, capR, body) {
    return F.svg(480, h,
      F.t(120, 26, capL, { size: 15, b: 1, a: 'm', c: C.sub }) +
      F.t(360, 26, capR, { size: 15, b: 1, a: 'm', c: C.sub }) +
      F.line(240, 44, 240, h - 14, { c: C.edge, w: 1.4 }) +
      F.arrow(228, h / 2 + 12, 252, h / 2 + 12, { c: C.blue, w: 2.4 }) + body);
  }
  /* 작은 × 점 표시 */
  function xmark(x, y, c) {
    return F.line(x - 5, y - 5, x + 5, y + 5, { c: c || C.red, w: 2 }) + F.line(x - 5, y + 5, x + 5, y - 5, { c: c || C.red, w: 2 });
  }
  /* 수평 치수(크기 배율 s 로 화살 · 글자를 함께 키움) */
  function dimH(x1, x2, yEdge, yDim, txt, s, c) {
    c = c || C.ink;
    return F.line(x1, yEdge - 3, x1, yDim - 6 * s, { c: c, w: 1 }) + F.line(x2, yEdge - 3, x2, yDim - 6 * s, { c: c, w: 1 }) +
      F.arrow(x1, yDim, x2, yDim, { c: c, w: 1, head: 9 * s, both: true }) +
      F.t((x1 + x2) / 2, yDim - 9 * s, txt, { size: 12 * s, a: 'm', c: c });
  }
  /* 구름형 수정 기호 — 원 둘레를 따라 바깥으로 볼록한 호 n 개 */
  function cloud(cx, cy, R, n, c) {
    var d = '', i, a0, a1, x0, y0, x1, y1, r;
    for (i = 0; i < n; i++) {
      a0 = i / n * Math.PI * 2; a1 = (i + 1) / n * Math.PI * 2;
      x0 = cx + R * Math.cos(a0); y0 = cy + R * Math.sin(a0);
      x1 = cx + R * Math.cos(a1); y1 = cy + R * Math.sin(a1);
      r = Math.hypot(x1 - x0, y1 - y0) * 0.6;
      d += (i ? '' : 'M' + x0.toFixed(1) + ',' + y0.toFixed(1)) + ' A' + r.toFixed(1) + ',' + r.toFixed(1) + ' 0 0 0 ' + x1.toFixed(1) + ',' + y1.toFixed(1);
    }
    return F.path(d, { c: c || C.red, w: 2 });
  }
  /* 2차 베지어 위의 점 */
  function qb(p0, p1, p2, t) {
    var u = 1 - t;
    return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]];
  }

  return {

  /* ─────────── Ⅶ. 빨라지는 명령 ─────────── */
  l2_mline: { cap: '여러 줄 — 중심 경로를 따라 찍으면(왼쪽) 정한 간격의 두 줄이 한 번에(오른쪽) (숫자는 예시)',
    draw: function () {
      var L = F.poly([[40, 200], [40, 80], [200, 80]], { c: C.blue, w: 2, dash: 'center' }) +
        F.num(40, 200, '1', { r: 11 }) + F.num(40, 80, '2', { r: 11 }) + F.num(200, 80, '3', { r: 11 }) +
        F.t(120, 230, '중심을 따라 점 찍기', { size: 14, a: 'm', c: C.sub });
      var R = F.poly([[280, 200], [280, 80], [410, 80]], { c: C.blue, w: 1.2, dash: 'center' }) +
        F.poly([[266, 200], [266, 66], [410, 66]], { w: 2.4 }) +
        F.poly([[294, 200], [294, 94], [410, 94]], { w: 2.4 }) +
        F.dim(410, 66, 410, 94, '25', { off: 22, side: -1, size: 13 }) +
        F.t(360, 230, '두 줄이 한 번에 (간격 25)', { size: 14, a: 'm', c: C.sub });
      return two(250, '① ML 로 중심 경로', '② 결과 — 배관 두 줄', L + R);
    } },

  l2_boundary: { cap: '경계 — 영역 안쪽을 한 번 클릭하면 테두리를 따라 닫힌 폴리선이 새로 생긴다',
    draw: function () {
      function gasket(x, o) {
        o = o || {};
        return F.box(x, 60, 180, 130, { r: 16, fill: o.fill || C.paper, c: o.c || C.ink, w: o.w || 2.2 }) +
          [[x + 22, 82], [x + 158, 82], [x + 22, 168], [x + 158, 168]].map(function (p) {
            return F.circle(p[0], p[1], 9, { fill: C.paper, c: o.c || C.ink, w: o.w || 2.2 });
          }).join('') +
          F.circle(x + 90, 125, 28, { fill: C.paper, c: o.c || C.ink, w: o.w || 2.2 });
      }
      var L = gasket(30) + F.line(64, 125, 80, 125, { c: C.red, w: 2 }) + F.line(72, 117, 72, 133, { c: C.red, w: 2 }) +
        F.callout(72, 125, 100, 222, '안쪽 클릭', { c: C.red });
      var R = gasket(270, { fill: C.blueL, c: C.blue, w: 3.2 }) +
        F.t(360, 222, '둘레 · 면적 → Ctrl+1', { size: 15, a: 'm', b: 1, c: C.blue });
      return two(245, '① BO → 영역 안 클릭', '② 새 닫힌 폴리선', L + R);
    } },

  l2_align: { cap: '정렬 — 점 두 쌍(1→1′, 2→2′)을 찍으면 이동 + 회전이 한 번에 (각도를 몰라도 된다)',
    draw: function () {
      var br = 'M0,0 L80,0 L80,-10 L12,-10 L12,-50 L0,-50 Z';
      var L = F.line(20, 210, 214, 98, { c: C.ink, w: 2.2 }) +
        F.g(F.path(br, { fill: C.grayL, w: 2 }), { x: 40, y: 84 }) +
        F.num(40, 98, '1', { r: 10, size: 12 }) + F.num(120, 98, '2', { r: 10, size: 12 }) +
        F.arrow(40, 108, 62, 184, { c: C.blue, w: 1.4, dash: '4 3' }) + F.arrow(120, 108, 130, 146, { c: C.blue, w: 1.4, dash: '4 3' }) +
        F.t(76, 196, "1′", { size: 14, c: C.blue, b: 1 }) + F.t(140, 160, "2′", { size: 14, c: C.blue, b: 1 }) +
        F.t(150, 226, '경사면', { size: 13, c: C.sub });
      var R = F.line(260, 210, 454, 98, { c: C.ink, w: 2.2 }) +
        F.g(F.path(br, { fill: C.blueL, c: C.blue, w: 2.4 }), { x: 300, y: 187, r: -30 }) +
        F.t(400, 226, '바닥이 경사면에 딱 붙음', { size: 13, a: 'm', c: C.sub });
      return two(245, '① 원래 점 → 붙일 점', '② 결과', L + R);
    } },

  l2_arrayrect: { cap: '직사각형 배열 — 구멍 하나를 5열 × 4행으로, 간격은 중심에서 중심까지 (숫자는 예시)',
    draw: function () {
      var L = F.box(30, 60, 190, 150, { fill: C.paper, r: 4 }) + F.circle(55, 85, 7, { fill: C.blueL, c: C.blue, w: 2.2 }) +
        F.callout(55, 85, 110, 120, 'Φ6 하나', { c: C.blue });
      var R = F.box(270, 60, 190, 150, { fill: C.paper, r: 4 }), i, j;
      for (i = 0; i < 5; i++) for (j = 0; j < 4; j++)
        R += F.circle(295 + i * 35, 85 + j * 34, 7, { fill: i + j ? C.paper : C.blueL, c: C.blue, w: 2 });
      R += F.dim(295, 85, 330, 85, '15', { off: 40, size: 13 }) + F.t(365, 228, '5열 × 4행', { size: 14, a: 'm', c: C.sub });
      return two(245, '① 하나 그리기', '② AR → R', L + R);
    } },

  l2_arraypolar: { cap: '원형 배열 — PCD 위 구멍 하나를 중심을 돌아 6개 (사이 60°) (숫자는 예시)',
    draw: function () {
      function flange(cx, n) {
        var o = F.circle(cx, 140, 80, { fill: C.paper, w: 2.2 }) + F.circle(cx, 140, 26, { fill: C.paper, w: 2.2 }) +
          F.circle(cx, 140, 56, { fill: 'none', c: C.sub, w: 1, dash: 'center' }) +
          F.line(cx - 90, 140, cx + 90, 140, { c: C.sub, w: 1, dash: 'center' }) + F.line(cx, 50, cx, 230, { c: C.sub, w: 1, dash: 'center' });
        for (var k = 0; k < n; k++) {
          var a = -Math.PI / 2 + k * Math.PI / 3;
          o += F.circle(cx + 56 * Math.cos(a), 140 + 56 * Math.sin(a), 9, { fill: k ? C.paper : C.blueL, c: C.blue, w: 2.2 });
        }
        return o;
      }
      var L = flange(120, 1) + F.t(120, 244, 'Φ10 하나 (PCD 위)', { size: 13, a: 'm', c: C.sub });
      var R = flange(360, 6) + F.t(360, 244, 'Φ10 × 6 · PCD Φ90', { size: 13, a: 'm', c: C.blue, b: 1 });
      return two(260, '① 하나 그리기', '② AR → PO → 6', L + R);
    } },

  l2_arraypath: { cap: '경로 배열 — 곡선 경로를 따라 롤러를 고르게 놓는다 (등분 방식)',
    draw: function () {
      var p0 = [20, 200], p1 = [120, 20], p2 = [220, 200];
      var L = F.path('M20,200 Q120,20 220,200', { c: C.sub, w: 1.6, dash: '6 4' }) + F.circle(20, 200, 10, { fill: C.blueL, c: C.blue, w: 2.2 }) +
        F.t(120, 228, '롤러 하나 + 경로', { size: 13, a: 'm', c: C.sub });
      var R = F.path('M260,200 Q360,20 460,200', { c: C.sub, w: 1.6, dash: '6 4' }), k, q;
      for (k = 0; k <= 6; k++) { q = qb([260, 200], [360, 20], [460, 200], k / 6); R += F.circle(q[0], q[1], 10, { fill: C.blueL, c: C.blue, w: 2.2 }); }
      R += F.t(360, 228, '경로를 따라 7개', { size: 13, a: 'm', c: C.sub });
      return two(245, '① 하나 그리기', '② AR → PA', L + R);
    } },

  l2_measure: { cap: '길이 분할(위) · 등분할(아래) — 같은 길이 220 선, 선은 잘리지 않고 점만 찍힌다 (숫자는 예시)',
    draw: function () {
      var x0 = 42, s = 1.8, o = '', k;
      o += F.t(16, 40, 'MEASURE · 50 마다', { size: 15, b: 1 }) + F.line(x0, 80, x0 + 220 * s, 80, { w: 2.2 });
      for (k = 1; k <= 4; k++) o += xmark(x0 + 50 * k * s, 80, C.red);
      o += F.callout(x0, 80, 60, 112, '클릭한 쪽부터 잼', { c: C.red, a: 's' }) +
        F.t(x0 + 211 * s, 104, '자투리 20', { size: 13, a: 'm', c: C.orange });
      o += F.t(16, 150, 'DIVIDE · 5등분', { size: 15, b: 1 }) + F.line(x0, 190, x0 + 220 * s, 190, { w: 2.2 });
      for (k = 1; k <= 4; k++) o += xmark(x0 + 44 * k * s, 190, C.blue);
      o += F.t(240, 222, '점 4개 → 똑같은 다섯 칸', { size: 14, a: 'm', c: C.blue });
      return F.svg(480, 240, o);
    } },

  l2_break: { cap: '끊기 — F 로 첫 점을 다시 정확히 찍고, 두 점 사이를 잘라 없앤다',
    draw: function () {
      var L = F.line(25, 130, 215, 130, { w: 2.4 }) + F.num(90, 106, '1', { r: 11 }) + F.num(160, 106, '2', { r: 11 }) +
        F.line(90, 118, 90, 130, { c: C.blue, w: 1.2 }) + F.line(160, 118, 160, 130, { c: C.blue, w: 1.2 }) +
        F.t(120, 172, 'BR → 선 → F → ① → ②', { size: 14, a: 'm', c: C.sub });
      var R = F.line(265, 130, 330, 130, { w: 2.4 }) + F.line(400, 130, 455, 130, { w: 2.4 }) +
        F.line(330, 130, 400, 130, { c: C.red, w: 1.4, dash: '4 4' }) +
        F.t(365, 172, '두 점 사이가 지워짐', { size: 14, a: 'm', c: C.red });
      return two(210, '① 끊을 두 점', '② 결과', L + R);
    } },

  l2_polygon: { cap: '폴리곤 — 내접(꼭짓점이 원 위) · 외접(변이 원에 닿음). 너트 맞변 13 → 외접, 반지름 6.5 (숫자는 예시)',
    draw: function () {
      function hex(cx, cy, r) { var p = [], k; for (k = 0; k < 6; k++) p.push([cx + r * Math.cos(k * Math.PI / 3), cy + r * Math.sin(k * Math.PI / 3)]); return p; }
      var L = F.circle(120, 150, 70, { fill: 'none', c: C.sub, w: 1.2, dash: '5 4' }) +
        F.poly(hex(120, 150, 70), { close: true, c: C.blue, w: 2.4, fill: C.blueL }) +
        F.t(120, 248, '내접 I — 꼭짓점이 원 위', { size: 14, a: 'm', b: 1 });
      var R = F.poly(hex(368, 150, 70 / Math.cos(Math.PI / 6)), { close: true, c: C.blue, w: 2.4, fill: C.blueL }) +
        F.circle(368, 150, 70, { fill: 'none', c: C.sub, w: 1.2, dash: '5 4' }) +
        F.dim(327.6, 80, 327.6, 220, '13', { off: 46, size: 14 }) +
        F.t(368, 248, '외접 C — 변이 원에 닿음', { size: 14, a: 'm', b: 1 });
      return F.svg(480, 270, F.t(120, 26, '내접', { size: 15, b: 1, a: 'm', c: C.sub }) + F.t(360, 26, '외접', { size: 15, b: 1, a: 'm', c: C.sub }) +
        F.line(240, 44, 240, 256, { c: C.edge, w: 1.4 }) + L + R);
    } },

  /* ─────────── Ⅷ. 외부 참조 ─────────── */
  l2_xref: { cap: '블록은 도면 안으로 복사, 외부 참조는 원본 파일을 링크로 보여 줌',
    draw: function () {
      var o = F.t(120, 26, '블록 = 복사', { size: 16, b: 1, a: 'm' }) + F.t(360, 26, '외부 참조 = 링크', { size: 16, b: 1, a: 'm', c: C.blue }) +
        F.line(240, 44, 240, 236, { c: C.edge, w: 1.4 });
      o += F.box(60, 48, 120, 40, { label: '표제란 원본', size: 14, fill: C.grayL });
      [[20], [90], [160]].forEach(function (p) {
        o += F.arrow(120, 90, p[0] + 30, 146, { c: C.sub, w: 1.4 }) +
          F.box(p[0], 150, 60, 40, { label: '사본', size: 13, fill: C.paper });
      });
      o += F.t(120, 218, '원본 고쳐도 그대로', { size: 14, a: 'm', c: C.red, b: 1 });
      o += F.box(300, 48, 120, 40, { label: '표제란.dwg', size: 14, fill: C.blueL, c: C.blue });
      [[260], [330], [400]].forEach(function (p) {
        o += F.arrow(360, 90, p[0] + 30, 146, { c: C.blue, w: 1.6, dash: '5 4', flow: true }) +
          F.box(p[0], 150, 60, 40, { label: '부품도', size: 13, fill: C.paper, c: C.blue });
      });
      o += F.t(360, 218, '원본 고치면 모두 반영', { size: 14, a: 'm', c: C.green, b: 1 });
      return F.svg(480, 245, o);
    } },

  l2_xclip: { cap: '외부 참조 자르기 — 경계 안만 보이고 나머지는 가려진다(원본 파일은 그대로)',
    draw: function () {
      function layout(x, all) {
        var o = '';
        if (all) {
          o += F.box(x + 10, 50, 40, 40, { fill: C.grayL }) + F.box(x + 40, 160, 60, 40, { fill: C.grayL }) +
            F.box(x + 130, 160, 50, 40, { fill: C.grayL }) + F.box(x + 10, 110, 200, 30, { fill: C.yellowL, label: '컨베이어', size: 13 });
        } else {
          o += F.box(x + 80, 110, 110, 30, { fill: C.yellowL, r: 0, label: '컨베이어', size: 13 });
        }
        o += F.box(x + 100, 50, 50, 40, { fill: C.blueL, c: C.blue, label: '로봇', size: 13 });
        return o;
      }
      var L = layout(20, true) + F.box(100, 40, 110, 110, { fill: 'none', c: C.green, w: 2, dash: '6 4', r: 0 }) +
        F.t(155, 226, '경계(초록 점선)', { size: 13, a: 'm', c: C.green });
      var R = layout(260, false) + F.box(340, 40, 110, 110, { fill: 'none', c: C.sub, w: 1.2, r: 0 }) +
        F.t(395, 226, '내 구간만 보임', { size: 13, a: 'm', c: C.sub });
      return two(245, '① 설비 배치도 참조', '② XCLIP 뒤', L + R);
    } },

  l2_bind: { cap: '외부 참조 결합 — 「결합」은 도면층 이름에 파일명이 붙어 따로 남고, 「삽입」은 같은 이름끼리 합쳐진다',
    draw: function () {
      function list(x, title, rows, c) {
        var o = F.t(x + 100, 30, title, { size: 16, b: 1, a: 'm', c: c }) + F.box(x, 48, 200, 30 + rows.length * 32, { fill: C.paper, r: 6 });
        rows.forEach(function (r, i) { o += F.t(x + 14, 78 + i * 32, r, { size: 15, c: i < 2 ? c : C.ink }); });
        return o;
      }
      return F.svg(480, 200,
        list(20, '결합', ['표제란$0$TEXT', '표제란$0$TITLE', 'TEXT (내 도면)'], C.blue) +
        list(260, '삽입', ['TEXT  ← 합쳐짐', 'TITLE', '받는 도면 설정을 따름'], C.orange));
    } },

  l2_excel: { cap: '엑셀 표를 도면에 넣는 세 가지 — 이어지는지가 다르다',
    draw: function () {
      var o = F.box(20, 80, 110, 90, { fill: C.greenL, c: C.green, r: 4 }), i;
      for (i = 1; i < 4; i++) o += F.line(20, 80 + i * 22.5, 130, 80 + i * 22.5, { c: C.green, w: 1 });
      o += F.line(57, 80, 57, 170, { c: C.green, w: 1 }) + F.line(94, 80, 94, 170, { c: C.green, w: 1 }) +
        F.t(75, 190, '부품표.xlsx', { size: 14, a: 'm', b: 1 });
      var rows = [[44, 'Ctrl+V', 'OLE — 이어지지 않음', C.grayL, C.ink], [114, 'PA', '오토캐드 테이블', C.yellowL, C.ink], [184, 'DL → TB', '엑셀과 이어진 표', C.blueL, C.blue]];
      rows.forEach(function (r) {
        o += F.arrow(134, 125, 262, r[0], { c: r[4], w: 1.6 }) +
          F.t(196, (125 + r[0]) / 2 - 10, r[1], { size: 13, a: 'm', c: r[4], b: 1 }) +
          F.box(266, r[0] - 22, 198, 44, { fill: r[3], c: r[4], label: r[2], size: 14 });
      });
      return F.svg(480, 230, o);
    } },

  /* ─────────── Ⅸ. 도면층 ─────────── */
  l2_layers: { cap: '기계 부품도의 도면층 — 선의 종류마다 도면층을 나눠 둔다 (도면층 이름은 예시)',
    draw: function () {
      var o = F.box(60, 92, 250, 70, { fill: C.paper, r: 0, w: 2.6 }) + F.box(310, 104, 90, 46, { fill: C.paper, r: 0, w: 2.6 }) +
        F.line(60, 116, 170, 116, { c: C.orange, w: 1.6, dash: 'hidden' }) + F.line(60, 138, 170, 138, { c: C.orange, w: 1.6, dash: 'hidden' }) +
        F.line(170, 116, 170, 138, { c: C.orange, w: 1.6, dash: 'hidden' }) +
        F.line(36, 127, 424, 127, { c: C.red, w: 1.2, dash: 'center' }) +
        F.dim(60, 162, 400, 162, '170', { off: 34, side: -1, size: 14, c: C.green });
      o += F.callout(200, 92, 230, 50, 'OUTLINE 외형선', { b: 1 }) +
        F.callout(120, 116, 70, 50, 'HIDDEN 숨은선', { c: C.orange, a: 'm' }) +
        F.callout(420, 127, 440, 70, 'CENTER', { c: C.red, a: 'e' }) +
        F.callout(300, 196, 340, 236, 'DIM 치수', { c: C.green });
      return F.svg(480, 250, o);
    } },

  l2_offset_layer: { cap: '간격 띄우기의 도면층 옵션 — 원본(S)이면 같은 외형선, 현재(C)면 지금 도면층(숨은선)으로',
    draw: function () {
      var L = F.line(25, 90, 215, 90, { w: 2.6 }) + F.line(25, 130, 215, 130, { w: 2.6 }) +
        F.t(120, 70, '원본 외형선', { size: 13, a: 'm', c: C.sub }) + F.t(120, 156, '새 선도 OUTLINE', { size: 13, a: 'm' });
      var R = F.line(265, 90, 455, 90, { w: 2.6 }) + F.line(265, 130, 455, 130, { c: C.orange, w: 1.8, dash: 'hidden' }) +
        F.t(360, 70, '원본 외형선', { size: 13, a: 'm', c: C.sub }) + F.t(360, 156, '새 선은 HIDDEN(현재)', { size: 13, a: 'm', c: C.orange, b: 1 });
      return two(190, 'L → 원본 S (기본)', 'L → 현재 C', L + R);
    } },

  l2_layer_states: { cap: '끄기 · 동결 · 잠금 — 보이는지, 계산하는지, 고칠 수 있는지가 다르다',
    draw: function () {
      function part(x, o) {
        o = o || {};
        return F.g(F.box(x + 18, 62, 80, 56, { fill: C.paper, r: 4 }) + F.circle(x + 58, 90, 14, { fill: C.paper }), { op: o.op == null ? 1 : o.op });
      }
      function lock(x, y) {
        return F.path('M' + (x - 6) + ',' + y + ' v-6 a6,6 0 0 1 12,0 v6', { c: C.ink, w: 2 }) + F.box(x - 9, y, 18, 13, { fill: C.ink, r: 2 });
      }
      var cols = [['켜짐', '보임 · 고침', 1, C.ink], ['끄기', '안 보임', 0.08, C.sub], ['동결', '안 보임 + 계산 X', 0.08, C.blue], ['잠금', '보임 · 못 고침', 0.35, C.orange]];
      var o = '';
      cols.forEach(function (c, i) {
        var x = 4 + i * 118;
        o += F.t(x + 58, 34, c[0], { size: 16, b: 1, a: 'm', c: c[3] }) + part(x, { op: c[2] }) +
          F.t(x + 58, 150, c[1], { size: 13, a: 'm', c: c[3] });
        if (i) o += F.line(x - 2, 20, x - 2, 170, { c: C.edge, w: 1.2 });
      });
      o += lock(4 + 3 * 118 + 58, 92);
      return F.svg(480, 180, o);
    } },

  l2_layiso: { cap: '도면층 분리 — 고른 볼트의 도면층만 남고 나머지는 꺼진다(설정에 따라 잠그고 흐리게)',
    draw: function () {
      function asm(x, iso) {
        var op = iso ? 0.1 : 1;
        var o = F.g(F.box(x + 10, 60, 190, 120, { fill: C.paper, r: 4 }) +
          F.line(x, 120, x + 210, 120, { c: C.red, w: 1, dash: 'center' }) +
          F.dim(x + 10, 180, x + 200, 180, '190', { off: 24, side: -1, size: 13, c: C.green }), { op: op });
        [[35, 85], [175, 85], [35, 155], [175, 155]].forEach(function (p) {
          o += F.circle(x + p[0], p[1], 11, { fill: C.blueL, c: C.blue, w: 2 }) + F.circle(x + p[0], p[1], 5, { fill: C.paper, c: C.blue, w: 1.4 });
        });
        return o;
      }
      return two(245, '① 볼트 하나 클릭', '② 볼트 도면층만', asm(15, false) + asm(255, true));
    } },

  l2_laymch: { cap: 'LAYMCH 와 MA(특성 일치)는 고르는 순서가 반대',
    draw: function () {
      function row(y, name, a, b, c) {
        return F.t(16, y - 20, name, { size: 15, b: 1, c: c }) +
          F.box(30, y, 170, 44, { fill: C.paper, c: c, label: a, size: 14 }) + F.num(30, y, '1', { r: 11, c: c }) +
          F.arrow(206, y + 22, 274, y + 22, { c: c, w: 2 }) +
          F.box(280, y, 170, 44, { fill: C.paper, c: c, label: b, size: 14 }) + F.num(280, y, '2', { r: 11, c: c });
      }
      return F.svg(480, 210, row(52, 'LAYMCH (도면층 일치)', '바꿀 객체 고르기 ↵', '본보기 클릭', C.blue) +
        row(144, 'MA (특성 일치)', '본보기 클릭', '바꿀 객체 클릭', C.orange));
    } },

  /* ─────────── Ⅹ. 문자 · 치수 ─────────── */
  l2_ttf_shx: { cap: '트루타입은 면을 채운 글자, SHX 는 선으로 그린 글자',
    draw: function () {
      var L = F.path('M40,200 L100,60 L130,60 L190,200 L160,200 L146,164 L84,164 L70,200 Z', { fill: C.ink, w: 1 }) +
        F.path('M94,138 L136,138 L115,86 Z', { fill: C.paper, c: C.paper, w: 1 }) +
        F.t(115, 226, '면을 채움', { size: 14, a: 'm', c: C.sub });
      var R = F.poly([[290, 200], [360, 60], [430, 200]], { w: 3 }) + F.line(315, 150, 405, 150, { w: 3 }) +
        F.t(360, 226, '선 몇 개', { size: 14, a: 'm', c: C.sub });
      return F.svg(480, 245, F.t(120, 26, '트루타입(TTF)', { size: 15, b: 1, a: 'm', c: C.sub }) + F.t(360, 26, 'SHX', { size: 15, b: 1, a: 'm', c: C.sub }) +
        F.line(240, 44, 240, 232, { c: C.edge, w: 1.4 }) + L + R);
    } },

  l2_textalign: { cap: '문자 정렬 — 흩어진 수량 숫자를 기준 문자에 맞춰 한 줄로 (오른쪽 맞춤)',
    draw: function () {
      var v = ['2', '12', '4', '1'], L = F.t(70, 64, '수량', { size: 16, b: 1 }), R = F.t(330, 64, '수량', { size: 16, b: 1 });
      [[92, 100], [70, 136], [110, 172], [80, 208]].forEach(function (p, i) { L += F.t(p[0], p[1], v[i], { size: 18 }); });
      v.forEach(function (s, i) { R += F.t(372, 100 + i * 36, s, { size: 18, a: 'e', c: i ? C.blue : C.ink, b: !i }); });
      R += F.line(375, 84, 375, 222, { c: C.blue, w: 1.2, dash: '4 3' }) + F.callout(384, 90, 420, 74, '기준', { c: C.sub });
      return two(240, '① 흩어진 숫자', '② TA → 기준 → 방향', L + R);
    } },

  l2_dimstyle: { cap: '치수의 요소 — 치수 스타일이 이 모양들을 한꺼번에 정한다 (숫자는 예시)',
    draw: function () {
      /* 글자가 틀(480) 밖으로 나가지 않게 부품을 왼쪽으로 당겨 둔 배치(12-07 D 실클릭 검사) */
      var o = F.box(100, 140, 200, 70, { fill: C.paper, r: 0, w: 2.4 }) +
        F.dim(100, 140, 300, 140, '120', { off: 55, size: 16, c: C.blue });
      o += F.callout(220, 70, 260, 36, '치수 문자', { c: C.blue, b: 1 }) +
        F.callout(108, 85, 70, 50, '화살표', { c: C.blue, b: 1 }) +
        F.callout(170, 85, 150, 36, '치수선', { c: C.blue, b: 1, a: 'e' }) +
        F.callout(300, 110, 330, 130, '치수 보조선', { c: C.blue, b: 1 });
      return F.svg(480, 230, o);
    } },

  l2_dimscale: { cap: '전체 치수 축척 — 값 하나로 문자 · 화살표가 함께 커진다 (숫자는 예시)',
    draw: function () {
      var L = F.box(30, 130, 180, 60, { fill: C.paper, r: 0, w: 2.2 }) + dimH(30, 210, 130, 100, '120', 1, C.blue) +
        F.t(120, 222, 'DIMSCALE 1', { size: 14, a: 'm', b: 1 });
      var R = F.box(270, 130, 180, 60, { fill: C.paper, r: 0, w: 2.2 }) + dimH(270, 450, 130, 90, '120', 2, C.blue) +
        F.t(360, 222, 'DIMSCALE 2', { size: 14, a: 'm', b: 1 });
      return two(240, '작은 출력 도면', '크게 출력할 도면', L + R);
    } },

  l2_dimlfac: { cap: '2배로 그린 상세도 — 재면 20 이 나오지만 축척 비율 0.5 로 실제 값 10 을 표시 (숫자는 예시)',
    draw: function () {
      var L = F.path('M40,170 L90,170 L90,140 L120,140 L120,170 L200,170', { w: 2.4 }) +
        F.dim(90, 140, 120, 140, '10', { off: 30, size: 14 }) + F.t(120, 210, '실제 크기 1:1', { size: 14, a: 'm', c: C.sub });
      var R = F.path('M260,190 L330,190 L330,130 L390,130 L390,190 L460,190', { w: 2.4 }) +
        F.dim(330, 130, 390, 130, '10', { off: 32, size: 16, c: C.blue }) +
        F.t(360, 216, '그냥 재면 20 → DIMLFAC 0.5', { size: 13, a: 'm', c: C.red, b: 1 });
      return two(240, '부품 (키홈)', '상세도 2:1', L + R);
    } },

  l2_dco_dba: { cap: '연속 치수(위)는 사슬처럼, 기준선 치수(아래)는 한 기준면에서 누적으로 (숫자는 예시)',
    draw: function () {
      var o = F.box(60, 120, 120, 60, { fill: C.paper, r: 0, w: 2.4 }) + F.box(180, 128, 120, 44, { fill: C.paper, r: 0, w: 2.4 }) +
        F.box(300, 135, 100, 30, { fill: C.paper, r: 0, w: 2.4 }) + F.line(40, 150, 420, 150, { c: C.red, w: 1, dash: 'center' });
      o += F.dim(60, 120, 180, 120, '60', { off: 28, size: 14, c: C.blue }) + F.dim(180, 128, 300, 128, '60', { off: 36, size: 14, c: C.blue }) +
        F.dim(300, 135, 400, 135, '50', { off: 43, size: 14, c: C.blue });
      o += F.dim(60, 180, 180, 180, '60', { off: 26, side: -1, size: 14, c: C.green }) +
        dimBelow(60, 300, 172, 236, '120') + dimBelow(60, 400, 165, 272, '170');
      function dimBelow(x1, x2, yEdge, y, txt) {
        return F.line(x1, 183, x1, y + 6, { c: C.green, w: 1 }) + F.line(x2, yEdge + 3, x2, y + 6, { c: C.green, w: 1 }) +
          F.arrow(x1, y, x2, y, { c: C.green, w: 1, head: 9, both: true }) + F.t((x1 + x2) / 2, y - 11, txt, { size: 14, a: 'm', c: C.green });
      }
      o += F.t(470, 84, '연속 DCO', { size: 15, b: 1, a: 'e', c: C.blue }) + F.t(470, 250, '기준선 DBA', { size: 15, b: 1, a: 'e', c: C.green });
      return F.svg(480, 290, o);
    } },

  l2_qdim: { cap: '빠른 치수 — 구멍들을 걸쳐 한 번에 고르면 간격 치수가 한꺼번에 (숫자는 예시)',
    draw: function () {
      function plate(x) {
        var o = F.box(x, 100, 205, 60, { fill: C.paper, r: 4 });
        for (var k = 0; k < 5; k++) o += F.circle(x + 25 + k * 38.75, 130, 8, { fill: C.paper, c: C.ink, w: 2 });
        return o;
      }
      var L = plate(18) + F.box(30, 112, 180, 36, { fill: 'none', c: C.green, w: 2, dash: '6 4', r: 0 }) +
        F.t(120, 196, '걸치기로 다섯 개', { size: 14, a: 'm', c: C.green });
      var R = plate(258), k;
      for (k = 0; k < 4; k++) R += F.dim(283 + k * 38.75, 130, 283 + (k + 1) * 38.75, 130, '15', { off: 58, size: 12, c: C.blue });
      R += F.t(360, 196, '연속 치수 4개가 한 번에', { size: 14, a: 'm', c: C.blue });
      return two(215, '① QDIM → 걸쳐 고르기', '② 치수선 자리 클릭', L + R);
    } },

  l2_dimspace: { cap: '공간 조정 — 들쭉날쭉한 치수선 간격을 고르게 (숫자는 예시)',
    draw: function () {
      function set(x, ys) {
        var o = F.box(x, 175, 180, 34, { fill: C.paper, r: 0, w: 2.2 }), L = [60, 120, 180], T = ['60', '120', '180'];
        ys.forEach(function (y, i) { o += F.dim(x, 175, x + L[i], 175, T[i], { off: 175 - y, size: 13, c: C.blue }); });
        return o;
      }
      return two(230, '① 간격이 제각각', '② DIMSPACE 자동', set(30, [158, 146, 92]) + set(270, [155, 125, 95]));
    } },

  l2_tolerance: { cap: '기하 공차 기입 틀 — 세로면이 바닥면(데이텀 A)에 대해 직각도 0.02 (숫자는 예시)',
    draw: function () {
      var o = F.path('M60,210 L300,210 L300,180 L92,180 L92,70 L60,70 Z', { fill: C.grayL, w: 2.4 });
      o += F.box(250, 50, 40, 34, { fill: C.paper, r: 0, label: '⊥', size: 18 }) + F.box(290, 50, 70, 34, { fill: C.paper, r: 0, label: '0.02', size: 16 }) +
        F.box(360, 50, 40, 34, { fill: C.paper, r: 0, label: 'A', size: 16 });
      o += F.route([[250, 67], [150, 67], [94, 110]], { c: C.blue, w: 1.4, head: 10 });
      o += F.poly([[192, 211], [208, 211], [200, 224]], { close: true, fill: C.ink, w: 1 }) + F.line(200, 224, 200, 234, { w: 1.4 }) +
        F.box(188, 234, 24, 24, { fill: C.paper, r: 0, label: 'A', size: 15 });
      o += F.t(250, 108, '직각도 · 공차값 · 데이텀', { size: 14, c: C.blue }) + F.callout(212, 246, 260, 246, '데이텀 A (바닥면)', { c: C.sub });
      return F.svg(480, 270, o);
    } },

  /* ─────────── Ⅺ. AI 새 기능 ─────────── */
  l2_ai_timeline: { cap: 'AI 새 기능이 생긴 버전 — 학교 PC 버전에 따라 없을 수 있다',
    draw: function () {
      var ev = [['2023', '트레이스\n(표식 가져오기)'], ['2024', 'Assistant\n스마트 블록 배치·대치'], ['2025', 'BCONVERT\n(검색 및 변환)'],
        ['2026', 'BSEARCH 로\n이름 바뀜'], ['2027', 'Assistant\n대화형']];
      var o = F.arrow(20, 110, 466, 110, { c: C.sub, w: 2 });
      ev.forEach(function (e, i) {
        var x = 52 + i * 94, up = i % 2 === 0, last = i === 4;
        o += F.circle(x, 110, 9, { fill: last ? C.blue : C.paper, c: C.blue, w: 2.4 }) +
          F.t(x, up ? 136 : 84, e[0], { size: 15, b: 1, a: 'm', c: last ? C.blue : C.ink }) +
          F.t(x, up ? 62 : 162, e[1], { size: 12, a: 'm', c: C.sub });
      });
      return F.svg(480, 200, o);
    } },

  l2_markup: { cap: '표식 가져오기 — 사진 속 손글씨 수정 메모를 구름형 수정 기호와 문자로 (숫자는 예시)',
    draw: function () {
      var L = F.box(25, 60, 190, 120, { fill: C.paper, r: 4 }) + F.circle(120, 120, 14, { fill: C.paper }) +
        F.path('M92,94 C80,110 86,140 112,148 C140,154 156,132 150,108 C144,90 116,86 100,92', { c: C.red, w: 2 }) +
        F.t(150, 74, 'Φ8→Φ10', { size: 16, c: C.red, b: 1 }) + F.t(120, 206, '사진(손 메모)', { size: 13, a: 'm', c: C.sub });
      var R = F.box(265, 60, 190, 120, { fill: C.paper, r: 4 }) + F.circle(360, 120, 18, { fill: C.paper }) +
        cloud(360, 120, 34, 10, C.red) + F.t(410, 76, '구멍 Φ10 으로 변경', { size: 13, a: 'm', c: C.red, b: 1 }) +
        F.t(360, 206, '구름형 수정 기호 + 문자', { size: 13, a: 'm', c: C.sub });
      return two(225, '① 마크업 가져오기', '② 도면 객체로', L + R);
    } },

  l2_breplace: { cap: '블록 대치 — 고른 볼트 블록만 다른 규격으로 (나머지는 그대로)',
    draw: function () {
      function plate(x, after) {
        var o = F.box(x + 10, 60, 200, 110, { fill: C.paper, r: 4 });
        [[40, 90, 0], [180, 90, 1], [40, 145, 0], [180, 145, 1]].forEach(function (p) {
          var big = after && p[2];
          o += F.circle(x + p[0], p[1], big ? 13 : 9, { fill: big ? C.blueL : (p[2] && !after ? C.orangeL : C.paper), c: big ? C.blue : (p[2] && !after ? C.orange : C.ink), w: 2 }) +
            F.t(x + p[0] + (p[0] < 100 ? 22 : -22), p[1], big ? 'M8' : 'M6', { size: 13, a: p[0] < 100 ? 's' : 'e', c: big ? C.blue : C.ink, b: big ? 1 : 0 });
        });
        return o;
      }
      return two(215, '① 두 개만 고르기(주황)', '② [대치] → M8', plate(10, false) + plate(250, true));
    } },

  l2_bsearch: { cap: '검색 및 변환 — 분해돼 흩어진 같은 모양(번호 풍선)을 찾아 블록으로 묶는다',
    draw: function () {
      function balloons(x, blk) {
        var o = '';
        [[40, 70, '1'], [150, 80, '2'], [70, 160, '3'], [175, 165, '4']].forEach(function (p) {
          var c = blk ? C.blue : C.ink;
          o += F.line(x + p[0] + 10, p[1] + 10, x + p[0] + 30, p[1] + 30, { c: c, w: 1.4 }) +
            F.circle(x + p[0], p[1], 15, { fill: blk ? C.blueL : C.paper, c: c, w: 2, label: p[2], size: 14 });
          if (blk) o += F.box(x + p[0] - 21, p[1] - 21, 42, 42, { fill: 'none', c: C.blue, w: 1, dash: '3 3', r: 4 });
        });
        return o;
      }
      return two(230, '① 낱개 선과 문자', '② 블록 4개 (번호는 속성)', balloons(10, false) + balloons(250, true));
    } },

  /* ─────────── Ⅻ. 이럴 땐 이렇게 ─────────── */
  l2_versions: { cap: '프로그램과 파일 형식 구분 · AutoCAD 2018~2027은 모두 2018 DWG 형식을 사용',
    draw: function () {
      var o = F.box(20, 44, 150, 44, { fill: C.paper, label: '2018 형식 dwg', size: 14 }) +
        F.arrow(176, 66, 300, 66, { c: C.red, w: 2 }) + F.t(238, 50, '✗ 못 엶', { size: 14, a: 'm', c: C.red, b: 1 }) +
        F.box(306, 44, 154, 44, { fill: C.grayL, label: '2017 오토캐드', size: 14 });
      o += F.box(20, 124, 150, 44, { fill: C.paper, label: '2018 형식 dwg', size: 14 }) +
        F.arrow(176, 146, 300, 146, { c: C.green, w: 2 }) + F.t(238, 130, '✓ 엶', { size: 14, a: 'm', c: C.green, b: 1 }) +
        F.box(306, 124, 154, 44, { fill: C.grayL, label: '2027 오토캐드', size: 14 });
      o += F.t(240, 200, '2017에 보낼 때 → 2013 DWG 형식 사본 저장', { size: 14, a: 'm', c: C.blue, b: 1 });
      return F.svg(480, 220, o);
    } },

  l2_recover: { cap: '자동 저장(.sv$) · 백업(.bak) 파일은 복사한 뒤 사본을 .dwg로 변경 (파일 이름은 예시)',
    draw: function () {
      function row(y, a, b, note) {
        return F.box(20, y, 160, 44, { fill: C.orangeL, c: C.orange, label: a, size: 14 }) +
          F.arrow(186, y + 22, 294, y + 22, { c: C.blue, w: 2 }) + F.t(240, y + 6, note, { size: 12, a: 'm', c: C.sub }) +
          F.box(300, y, 160, 44, { fill: C.blueL, c: C.blue, label: b, size: 14 });
      }
      return F.svg(480, 170, row(30, '브래킷.sv$', '브래킷_복구.dwg', '확장자 바꾸기') + row(100, '브래킷.bak', '브래킷_전판.dwg', '확장자 바꾸기'));
    } },

  l2_purge: { cap: '무거운 도면 정리 순서 — 오류 고치기부터 새 파일로 내보내기까지',
    draw: function () {
      var s = [['AUDIT', '오류 고침'], ['PU', '안 쓰는 것'], ['SCALE\nLISTEDIT', '축척 목록'], ['OVERKILL', '겹친 선'], ['W', '새 파일로']], o = '';
      s.forEach(function (e, i) {
        var x = 10 + i * 94;
        o += F.box(x, 70, 82, 56, { fill: i === 4 ? C.greenL : C.blueL, c: i === 4 ? C.green : C.blue, label: e[0], size: 13 }) +
          F.num(x + 6, 70, String(i + 1), { r: 10, size: 12 }) +
          F.t(x + 41, 150, e[1], { size: 13, a: 'm', c: C.sub });
        if (i < 4) o += F.arrow(x + 84, 98, x + 92, 98, { c: C.sub, w: 1.4, head: 7 });
      });
      return F.svg(480, 180, o);
    } },

  l2_macro: { cap: '매크로 읽기 — 누르고 중심만 찍으면 Φ8 원을 계속 그리는 단추',
    draw: function () {
      var seg = [['*', '반복'], ['^C^C', '취소'], ['_CIRCLE', '원'], [';', 'Enter'], ['\\', '클릭 대기'], ['D', '지름'], [';', 'Enter'], ['8', '값'], [';', 'Enter']];
      var x = 22, o = '';
      seg.forEach(function (e, i) {
        var w = Math.max(30, e[0].length * 12 + 14), up = i % 2 === 0;
        /* 기호는 Consolas 로 — 한글 글꼴에서는 역슬래시가 ₩ 로 보인다(12-07 D 눈 검사) */
        o += '<g font-family="Consolas,D2Coding,monospace">' + F.box(x, 70, w, 40, { fill: i === 4 ? C.orangeL : C.blueL, c: i === 4 ? C.orange : C.blue, label: e[0], size: 16 }) + '</g>';
        o += F.line(x + w / 2, 112, x + w / 2, up ? 132 : 158, { c: C.sub, w: 1 }) +
          F.t(x + w / 2, up ? 142 : 168, e[1], { size: 12, a: 'm', c: C.sub });
        x += w + 6;
      });
      return F.svg(480, 190, '<g font-family="Consolas,D2Coding,monospace">' + F.t(16, 34, '*^C^C_CIRCLE;\\D;8;', { size: 17, b: 1 }) + '</g>' + o);
    } },

  l2_pgp: { cap: 'acad.pgp 한 줄 = 단축,*전체명령 — 저장한 뒤 REINIT (별칭은 예시)',
    draw: function () {
      var o = F.box(20, 40, 300, 150, { fill: C.paper, r: 4 }) + F.box(20, 40, 300, 26, { fill: C.grayL, r: 4, label: 'acad.pgp — 메모장', size: 13 }) +
        F.t(36, 88, '; 내가 만든 단축', { size: 14, c: C.green }) +
        F.t(36, 116, 'RV,', { size: 15, c: C.blue, b: 1 }) + F.t(96, 116, '*REVCLOUD', { size: 15 }) +
        F.t(36, 144, 'ISO,', { size: 15, c: C.blue, b: 1 }) + F.t(96, 144, '*LAYISO', { size: 15 }) +
        F.t(36, 172, 'ON,', { size: 15, c: C.blue, b: 1 }) + F.t(96, 172, '*LAYON', { size: 15 }) +
        F.t(20, 212, '파란 글자 = 단축(내가 정하는 짧은 이름)', { size: 14, c: C.blue, b: 1 });
      o += F.callout(150, 106, 360, 90, '* + 정식 명령', { c: C.blue, b: 1 });
      o += F.box(340, 130, 120, 44, { fill: C.blueL, c: C.blue, label: '저장 → REINIT', size: 14 });
      return F.svg(480, 230, o);
    } }

  };
})();
