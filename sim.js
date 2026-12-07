/* ══════════════════════════════════════════════════════════════
   오토캐드 마스터 — 🖥️ 명령행 시뮬레이터 엔진 + 미션 1~3  (상자 E 가 채운다)
   화면은 sim.html. index.html 도 이 파일을 불러 **미션 수만** 센다(홈 카드 「미션 N개」).

   ▸ 지킬 약속 (B 가 정한 틀 — 바꾸면 진행 기록에 적기)
     1) 미션은 전역 배열 window.SIM_MISSIONS 에 push 한다. sim-missions.js(E2)가 4~12 를 이어서 push.
     2) 엔진은 window.SIM 하나에 담고, **SIM.boot(root) 를 부를 때만** 화면을 만든다.
        sim.html 이 마지막에 SIM.boot(document.getElementById('simApp')) 를 부른다.
        index.html 은 boot 를 부르지 않는다 → 이 파일을 불러도 홈 화면에 아무것도 생기지 않아야 한다.
        (불러올 때 DOM·캔버스를 만지는 코드 금지)
     3) sim.html?m=N 으로 열면 미션 N 을 바로 연다(배우기 카드의 「🖥️ 시뮬레이터 미션 N」 단추).
        ?rc= · ?fix= 같은 다른 파라미터는 그대로 둔다(결과 제출 링크가 끊기지 않게).
     4) 결과 제출: ResultCollector.attach(…, { mode:'시뮬레이터 미션 N' }) — tool 은 collector.js 의 data-tool 「오토캐드」.
        계급: Rank.award(점수, { mode:'시뮬레이터 미션 N' }).
     5) 이름은 SIM · SIM_MISSIONS 만 전역으로. FIG · FIGS · SLIDEFIG 를 새로 만들지 말 것.

   ▸ 미션 한 개의 모양 — E 가 엔진을 만들며 확정해 여기 적는다(E2 가 그대로 따른다)
     SIM_MISSIONS.push({
       no    : 1,
       title : '가스켓 — 사각형과 구멍 4개',
       goal  : '…',            // 무엇을 그리나(한두 문장)
       // 목표 도형 · 풀이 단계 · 힌트(다음 명령 이름까지만) · 허용오차 … ← E 가 정함
     });
   ══════════════════════════════════════════════════════════════ */
window.SIM_MISSIONS = window.SIM_MISSIONS || [];

window.SIM = window.SIM || {
  /* E 가 엔진으로 바꾼다. 지금은 「준비 중」만 보여 준다. */
  boot: function (root) {
    if (!root) return;
    root.innerHTML = '<div class="sim-empty">🚧 명령행 시뮬레이터를 준비하고 있습니다.</div>';
  }
};
