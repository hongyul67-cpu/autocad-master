/* ══════════════════════════════════════════════════════════════
   slide-materials.js — 오토캐드 교재 수업 슬라이드 52장에서 자료 열기  (connect-cad, 2026-12-14)

   ▸ 공용 뷰어(links/board-pro.js)의 「이 장의 활동지」가 그 장의 그림 · 요점 · 「같이 복습하자」 발문을
     그대로 쓰는 학생 PC 활동지를 열고, 같은 화면에서 A4 로 인쇄한다.
   ▸ 여기서는 장마다 고정 주소(materialId = acad-book-번호)와 관련 자료(materials)만 붙인다.
     주차 유인물 · 모듈 설명은 SP-60 센서 고정판이라는 다른 사례이므로 「응용」을 붙인다.
     시뮬레이터 미션은 그 장의 명령을 학생 PC 에서 직접 해 보는 실습이다.
     같은 개념은 CAD·3D모델링(cad-3d-master) 교재 슬라이드의 장도 잇는다.
   ▸ 주소  index.html?bp-slide=acad-book-9 (교사) · index.html?bp-sheet=acad-book-9 (학생)
   ▸ 단원 형성평가 — 장마다 있는 퀴즈(ansq)를 공용 뷰어가 단원 끝 「형성평가」 묶음으로 따로 연다.
   ══════════════════════════════════════════════════════════════ */
(function (W) {
  'use strict';
  var L = W.LESSON;
  if (!L || !L.length) return;
  /* 자료 키 : [이름, 주소] — 다른 사례는 이름 앞에 「응용」 */
  var R = {
    "c1": ["같은 개념 · CAD·3D모델링 슬라이드 1장 「CAD 란 무엇인가」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-1"],
    "c10": ["같은 개념 · CAD·3D모델링 슬라이드 10장 「정해진 모양 — POLYGON · RECTANG」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-10"],
    "c11": ["같은 개념 · CAD·3D모델링 슬라이드 11장 「둥근 것 — CIRCLE · ARC · ELLIPSE · DONUT」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-11"],
    "c12": ["같은 개념 · CAD·3D모델링 슬라이드 12장 「지우기와 되살리기」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-12"],
    "c13": ["같은 개념 · CAD·3D모델링 슬라이드 13장 「옮기고 복사하기 — COPY · MOVE · MIRROR」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-13"],
    "c14": ["같은 개념 · CAD·3D모델링 슬라이드 14장 「OFFSET — 도면의 대부분을 만드는 명령」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-14"],
    "c15": ["같은 개념 · CAD·3D모델링 슬라이드 15장 「ARRAY — 규칙적으로 여러 개」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-15"],
    "c16": ["같은 개념 · CAD·3D모델링 슬라이드 16장 「TRIM 과 EXTEND — 짝으로 외운다」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-16"],
    "c17": ["같은 개념 · CAD·3D모델링 슬라이드 17장 「모서리 다듬기와 크기 바꾸기」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-17"],
    "c18": ["같은 개념 · CAD·3D모델링 슬라이드 18장 「해칭 — BHATCH」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-18"],
    "c19": ["같은 개념 · CAD·3D모델링 슬라이드 19장 「문자 — STYLE · DTEXT · MTEXT」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-19"],
    "c2": ["같은 개념 · CAD·3D모델링 슬라이드 2장 「왜 CAD 를 쓰게 되었나」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-2"],
    "c20": ["같은 개념 · CAD·3D모델링 슬라이드 20장 「도면층(LAYER) — 투명 도면을 여러 장 겹친 것」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-20"],
    "c21": ["같은 개념 · CAD·3D모델링 슬라이드 21장 「블록 — BLOCK 과 INSERT」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-21"],
    "c22": ["같은 개념 · CAD·3D모델링 슬라이드 22장 「길이 치수 — 선형과 정렬」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-22"],
    "c23": ["같은 개념 · CAD·3D모델링 슬라이드 23장 「둥근 것의 치수 — R · ∅ · 각도」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-23"],
    "c24": ["같은 개념 · CAD·3D모델링 슬라이드 24장 「여러 개를 이어서 — QDIM · 기준선 · 연속」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-24"],
    "c25": ["같은 개념 · CAD·3D모델링 슬라이드 25장 「지시선 · 공차 · 치수 모양 · 출력」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-25"],
    "c26": ["같은 개념 · CAD·3D모델링 슬라이드 26장 「CAD 작업의 순서」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-26"],
    "c3": ["같은 개념 · CAD·3D모델링 슬라이드 3장 「도면 크기를 정한다 — LIMITS」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-3"],
    "c30": ["같은 개념 · CAD·3D모델링 슬라이드 30장 「⑤ 표제란」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-30"],
    "c31": ["같은 개념 · CAD·3D모델링 슬라이드 31장 「⑥ 레이어 6개 — 통째로 외운다」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-31"],
    "c32": ["같은 개념 · CAD·3D모델링 슬라이드 32장 「⑦ 시트형식의 선에 레이어 배정」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-32"],
    "c34": ["같은 개념 · CAD·3D모델링 슬라이드 34장 「⑩ 저장할 때 딱 하나만 조심」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-34"],
    "c4": ["같은 개념 · CAD·3D모델링 슬라이드 4장 「화면 다루기 — GRID · SNAP · ORTHO · ZOOM · PAN」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-4"],
    "c5": ["같은 개념 · CAD·3D모델링 슬라이드 5장 「객체스냅(OSNAP) — 정확히 찍어 주는 도우미」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-5"],
    "c6": ["같은 개념 · CAD·3D모델링 슬라이드 6장 「객체 선택 — 윈도우와 크로싱」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-6"],
    "c7": ["같은 개념 · CAD·3D모델링 슬라이드 7장 「좌표를 넣는 세 가지 방법」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-7"],
    "c9": ["같은 개념 · CAD·3D모델링 슬라이드 9장 「선 그리기 — LINE · XLINE · PLINE」","https://hongyul67-cpu.github.io/cad-3d-master/index.html?bp-slide=cad-book-9"],
    "cl": ["응용 실습 파일 · 좌표와 도면층으로 2차원 부품 그리기(SP-60 판)","coord-layer.html#assignment"],
    "cl1": ["응용 · 1주 모듈 설명 슬라이드(SP-60 판으로 시범)","coord-layer.html?w=1#slides"],
    "cl2": ["응용 · 2주 모듈 설명 슬라이드(SP-60 판으로 시범)","coord-layer.html?w=2#slides"],
    "cl3": ["응용 · 3주 모듈 설명 슬라이드(SP-60 판으로 시범)","coord-layer.html?w=3#slides"],
    "cl4": ["응용 · 4주 모듈 설명 슬라이드(SP-60 판으로 시범)","coord-layer.html?w=4#slides"],
    "cl5": ["응용 · 5주 모듈 설명 슬라이드(SP-60 판으로 시범)","coord-layer.html?w=5#slides"],
    "cl6": ["응용 · 6주 모듈 설명 슬라이드(SP-60 판으로 시범)","coord-layer.html?w=6#slides"],
    "dxf": ["실습 파일 · SP-60 시작 도면(DXF 내려받기)","files/SP-60-start.dxf"],
    "g15": ["응용 · P-27 「검토용 출력본」 (15주 유인물)","https://hongyul67-cpu.github.io/cad-3d-master/handout/w15.html"],
    "m1": ["보충지 1 · 이동량을 한 칸씩 더하기(쉬운 단계)","handout/m1-plus.html"],
    "s1": ["PC 실습 · 명령행 시뮬레이터 미션 1 「가스켓 — 사각형과 구멍 4개」","sim.html?m=1"],
    "s10": ["PC 실습 · 명령행 시뮬레이터 미션 10 「육각 너트 — 극좌표」","sim.html?m=10"],
    "s11": ["PC 실습 · 명령행 시뮬레이터 미션 11 「센서 마운트 — 30° 회전」","sim.html?m=11"],
    "s12": ["PC 실습 · 명령행 시뮬레이터 미션 12 「모터 브래킷 — 종합」","sim.html?m=12"],
    "s2": ["PC 실습 · 명령행 시뮬레이터 미션 2 「L 브래킷 — 상대 좌표와 모깎기」","sim.html?m=2"],
    "s3": ["PC 실습 · 명령행 시뮬레이터 미션 3 「플랜지 — 원과 원형 배열」","sim.html?m=3"],
    "s4": ["PC 실습 · 명령행 시뮬레이터 미션 4 「베이스 판 — 간격 띄우기」","sim.html?m=4"],
    "s5": ["PC 실습 · 명령행 시뮬레이터 미션 5 「센서 브래킷 — 장공 만들기」","sim.html?m=5"],
    "s6": ["PC 실습 · 명령행 시뮬레이터 미션 6 「축 끝면 — 키홈」","sim.html?m=6"],
    "s7": ["PC 실습 · 명령행 시뮬레이터 미션 7 「베이스 판 — 모따기 4곳」","sim.html?m=7"],
    "s8": ["PC 실습 · 명령행 시뮬레이터 미션 8 「커버 판 — 직사각형 배열」","sim.html?m=8"],
    "s9": ["PC 실습 · 명령행 시뮬레이터 미션 9 「포크 레버 — 대칭」","sim.html?m=9"],
    "w01": ["응용 · SP-60 센서 고정판 「원점과 좌표 목록」 (1주 유인물)","handout/w01.html"],
    "w02": ["응용 · SP-60 센서 고정판 「기준 선분 도면 파일」 (2주 유인물)","handout/w02.html"],
    "w03": ["응용 · SP-60 센서 고정판 「윤곽 검토 파일」 (3주 유인물)","handout/w03.html"],
    "w04": ["응용 · SP-60 센서 고정판 「도면층 구분 파일」 (4주 유인물)","handout/w04.html"],
    "w05": ["응용 · SP-60 센서 고정판 「구멍 배치 확인표」 (5주 유인물)","handout/w05.html"],
    "w06": ["응용 · SP-60 센서 고정판 「수정한 2차원 부품도」 (6주 유인물)","handout/w06.html"]
  };
  /* 장 번호 : [장 제목(lesson.js 와 대조), 관련 자료 키] */
  var ROWS = {
    1: ["오토캐드는 종이 제도와 무엇이 다른가", "c1 c2 s1"],
    2: ["작업 화면 네 곳", "s1 c4"],
    3: ["명령 넣기 — Enter 와 Space", "s1 c3"],
    4: ["화면 움직이기 — 휠 하나로", "c4 s1"],
    5: ["객체 고르기 — 윈도우와 걸치기", "c6 s1"],
    6: ["도면층 — 투명지를 여러 장 겹친 것", "w04 c20 cl4"],
    7: ["중심선이 실선처럼 보일 때", "w04 c20"],
    8: ["전구와 눈꽃 — 둘 다 숨기는데", "w04 c20"],
    9: ["좌표 — 절대 · 상대 · 극", "w01 m1 cl1 s2 s10 c7 dxf"],
    10: ["2027 동적 입력 — 무엇이 달라졌나", "w02 m1 c7"],
    11: ["직교 모드 · 극 추적", "w02 s11 c4"],
    12: ["LINE 과 닫기 · 객체 스냅", "w02 m1 cl2 c5 c9 dxf"],
    13: ["직사각형 · 원 — 부품의 출발점", "w05 s1 c10 c11"],
    14: ["이동 · 복사 · 회전 · 대칭", "s9 s11 c13"],
    15: ["간격 띄우기 (OFFSET)", "s4 w03 c14"],
    16: ["자르기 · 연장 — 2021~ 빠른 작업", "w03 s5 s6 c16"],
    17: ["모깎기 · 모따기", "s7 s2 w01 c17"],
    18: ["블록 — 여러 객체를 한 덩어리로", "c21"],
    19: ["블록 만들기 — 기준점이 핵심", "c21"],
    20: ["크기 바꾸기 (SCALE)", "c17"],
    21: ["해치 (HATCH) — 단면을 빗금으로", "c18"],
    22: ["재기 · 그리기 순서", "w05 cl5 c23"],
    23: ["폴리선 · 분해 · 결합", "w03 cl3 s5 c9"],
    24: ["그립 — 명령 없이 바로 고치기", "w06 c17"],
    25: ["신축 (STRETCH)", "w06"],
    26: ["블록 편집기 · 유사 선택 · 신속 선택", "w04 c21"],
    27: ["문자 — 단일 행과 여러 줄", "c19"],
    28: ["치수의 네 부분", "w06 c22"],
    29: ["치수 종류 — 무엇을 재나", "w05 c22 c23"],
    30: ["특성 일치 (MATCHPROP) — 스포이드", "w04"],
    31: ["출력 (PLOT) — 일곱 칸", "c25 g15"],
    32: ["배열 — 직사각형 · 원형 · 경로", "s3 s8 c15"],
    33: ["정렬 (ALIGN)", "s11"],
    34: ["길이 분할 · 등분할 · 점 스타일", "w05"],
    35: ["끊기 · 폴리곤", "s10 s6 c10"],
    36: ["블록과 외부 참조", "c21"],
    37: ["자르기 · 결합 · 보내기", "s12"],
    38: ["엑셀 표 넣기 — 이어지는가", "c30"],
    39: ["기계 부품도의 도면층 — 처음부터 정해 두기", "w04 cl4 c31"],
    40: ["끄기 · 동결 · 잠금", "w04 c31"],
    41: ["도면층 분리 · 일치", "w04 c32"],
    42: ["문자 스타일과 글꼴", "c19 c30"],
    43: ["치수 스타일 · 전체 축척", "w06 c25"],
    44: ["확대 상세도 — 실제 값 넣기", "c25"],
    45: ["연속 · 기준선 · 빠른 치수", "w06 cl6 c24"],
    46: ["AI 새 기능 — 먼저 확인할 것 (2027 기준)", "s12"],
    47: ["AI 비서 · 명령 매크로 (2027 기준)", "s12"],
    48: ["표식 가져오기 · 스마트 블록 (2027 기준)", "c21"],
    49: ["안 열려요 · 날아갔어요", "c34 c12"],
    50: ["느려요 · 고르기가 이상해요", "c6"],
    51: ["나만의 단축키 · 버튼 · 명령", "s1"],
    52: ["16주 — 부품 하나를 처음부터 끝까지", "cl w06 dxf s12 c26"]
  };
  /* 그림이 없던 주차 대표 장 — 같은 주제 그림(빈칸 정답 글자는 쓰지 않음). 원고에 그림이 생기면 원고를 따른다. */
  var FIG = {"22":{"cap":"두 구멍 중심을 중심 스냅으로 찍어 거리를 잰다 · 해치가 치수 글자를 덮으면 그리기 순서를 바꾼다 (숫자는 예시)","svg":"<svg viewBox=\"0 0 640 250\" role=\"img\" aria-label=\"판 위 두 구멍의 중심 사이 거리를 재는 그림과, 해치가 치수 글자를 가렸을 때와 순서를 바꾼 뒤의 비교\" font-family=\"system-ui,sans-serif\" font-size=\"15\" fill=\"#1c2430\"><defs><pattern id=\"h22\" width=\"8\" height=\"8\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"8\" stroke=\"#555\" stroke-width=\"1.6\"/></pattern></defs>\n<rect x=\"20\" y=\"40\" width=\"300\" height=\"180\" fill=\"#f7f9fb\" stroke=\"#1c2430\" stroke-width=\"2.5\"/>\n<circle cx=\"80\" cy=\"160\" r=\"16\" fill=\"#fff\" stroke=\"#1c2430\" stroke-width=\"2\"/><circle cx=\"260\" cy=\"160\" r=\"16\" fill=\"#fff\" stroke=\"#1c2430\" stroke-width=\"2\"/>\n<path d=\"M68 160h24M80 148v24M248 160h24M260 148v24\" stroke=\"#c0392b\" stroke-width=\"1.2\"/>\n<path d=\"M80 160H260\" stroke=\"#1f5fbf\" stroke-width=\"2\" stroke-dasharray=\"7 5\"/><circle cx=\"80\" cy=\"160\" r=\"5\" fill=\"#1f5fbf\"/><circle cx=\"260\" cy=\"160\" r=\"5\" fill=\"#1f5fbf\"/>\n<text x=\"64\" y=\"196\" >① 첫 중심</text><text x=\"222\" y=\"196\" >② 둘째 중심</text>\n<rect x=\"96\" y=\"70\" width=\"148\" height=\"56\" rx=\"6\" fill=\"#eaf2fc\" stroke=\"#1f5fbf\"/><text x=\"110\" y=\"93\" font-weight=\"700\">거리 = 60.00</text><text x=\"110\" y=\"115\" font-size=\"13\">X 증분 60 · Y 증분 0</text>\n<text x=\"20\" y=\"26\" font-weight=\"700\">두 점 거리 재기 — 숫자가 미심쩍을 때 직접 확인</text>\n<text x=\"352\" y=\"26\" font-weight=\"700\">그리기 순서</text>\n<rect x=\"352\" y=\"44\" width=\"268\" height=\"80\" fill=\"#fff\" stroke=\"#9aa5b1\"/><text x=\"420\" y=\"92\" font-size=\"26\" font-weight=\"700\">25</text><rect x=\"400\" y=\"60\" width=\"90\" height=\"48\" fill=\"url(#h22)\" stroke=\"#555\"/><text x=\"500\" y=\"90\" font-size=\"14\">해치가 위</text><text x=\"500\" y=\"110\" font-size=\"14\" fill=\"#c0392b\">→ 숫자가 가려짐</text>\n<rect x=\"352\" y=\"140\" width=\"268\" height=\"80\" fill=\"#fff\" stroke=\"#9aa5b1\"/><rect x=\"400\" y=\"156\" width=\"90\" height=\"48\" fill=\"url(#h22)\" stroke=\"#555\"/><rect x=\"414\" y=\"166\" width=\"34\" height=\"30\" fill=\"#fff\"/><text x=\"420\" y=\"190\" font-size=\"26\" font-weight=\"700\">25</text><text x=\"500\" y=\"186\" font-size=\"14\">해치를 맨 뒤로</text><text x=\"500\" y=\"206\" font-size=\"14\" fill=\"#1e7b45\">→ 숫자가 보임</text>\n</svg>"},"23":{"cap":"장공 외곽 — 왼쪽은 선 2개 · 호 2개가 따로, 오른쪽은 폴리선 한 덩어리 (숫자는 예시)","svg":"<svg viewBox=\"0 0 640 230\" role=\"img\" aria-label=\"같은 장공 외곽을 조각 네 개로 그린 것과 폴리선 하나로 그린 것의 비교\" font-family=\"system-ui,sans-serif\" font-size=\"15\" fill=\"#1c2430\">\n<text x=\"20\" y=\"26\" font-weight=\"700\">조각 4개 — 하나씩 따로 골라진다</text><text x=\"352\" y=\"26\" font-weight=\"700\">폴리선 1개 — 한 번 클릭에 통째로</text>\n<g fill=\"none\" stroke-width=\"3.2\"><path d=\"M90 80H230\" stroke=\"#1f5fbf\"/><path d=\"M90 150H230\" stroke=\"#c0392b\"/><path d=\"M90 80A35 35 0 0 0 90 150\" stroke=\"#1e7b45\"/><path d=\"M230 80A35 35 0 0 1 230 150\" stroke=\"#b7791f\"/></g>\n<g font-size=\"14\"><circle cx=\"160\" cy=\"62\" r=\"11\" fill=\"#fff\" stroke=\"#1f5fbf\"/><text x=\"155\" y=\"67\" >1</text><circle cx=\"160\" cy=\"170\" r=\"11\" fill=\"#fff\" stroke=\"#c0392b\"/><text x=\"155\" y=\"175\" >2</text><circle cx=\"38\" cy=\"115\" r=\"11\" fill=\"#fff\" stroke=\"#1e7b45\"/><text x=\"33\" y=\"120\" >3</text><circle cx=\"282\" cy=\"115\" r=\"11\" fill=\"#fff\" stroke=\"#b7791f\"/><text x=\"277\" y=\"120\" >4</text></g>\n<text x=\"56\" y=\"208\" font-size=\"14\">선 · 선 · 호 · 호 — 간격 띄우기도 네 번</text>\n<path d=\"M318 105h26M344 105l-8-6M344 105l-8 6M344 128h-26M318 128l8-6M318 128l8 6\" stroke=\"#555\" stroke-width=\"2\" fill=\"none\"/><text x=\"310\" y=\"96\" font-size=\"12\">묶기</text><text x=\"306\" y=\"146\" font-size=\"12\">나누기</text>\n<path d=\"M420 80H560A35 35 0 0 1 560 150H420A35 35 0 0 1 420 80Z\" fill=\"#eaf2fc\" stroke=\"#1c2430\" stroke-width=\"3.2\"/>\n<g fill=\"#1f5fbf\"><rect x=\"415\" y=\"75\" width=\"10\" height=\"10\"/><rect x=\"555\" y=\"75\" width=\"10\" height=\"10\"/><rect x=\"555\" y=\"145\" width=\"10\" height=\"10\"/><rect x=\"415\" y=\"145\" width=\"10\" height=\"10\"/><rect x=\"485\" y=\"75\" width=\"10\" height=\"10\"/><rect x=\"485\" y=\"145\" width=\"10\" height=\"10\"/></g>\n<text x=\"380\" y=\"208\" font-size=\"14\">파란 네모(그립) — 한 객체 · 간격 띄우기 한 번</text>\n</svg>"}};
  L.forEach(function (s, i) {
    var row = ROWS[i + 1];
    if (!row || row[0] !== s.t) { if (W.console) console.warn('slide-materials: ' + (i + 1) + '장 제목 확인 필요 — ' + s.t); return; }
    s.materialId = 'acad-book-' + (i + 1);
    s.materials = row[1].split(' ').map(function (k) { return { label: R[k][0], url: R[k][1] }; });
    var f = FIG[i + 1];
    if (f && !s.svg && !s.fig && !s.img) { s.svg = f.svg; if (!s.cap) s.cap = f.cap; }
  });

  /* 교사 bp-slide · 학생 bp-sheet 주소로 들어오면 과목 홈의 수업 슬라이드를 바로 연다 */
  var q = new URLSearchParams(location.search);
  W.addEventListener('load', function () {
    if (!(q.has('bp-slide') || q.has('bp-sheet') || q.has('bp-order')) || !W.BoardPro) return;
    if (document.body.classList.contains('bp-open')) return;
    if (typeof W.openBoard === 'function') W.openBoard();
  });
})(window);
