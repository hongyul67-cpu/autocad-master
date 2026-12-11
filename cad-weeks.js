(() => {
  const packet = document.querySelector('#cadWeeks');
  if (!packet) return;
  const weeks = JSON.parse(packet.textContent);
  const start = Number(Object.keys(weeks)[0]);
  const host = document.querySelector('#cadCompanion');
  const strip = document.querySelector('#slides');
  const cards = [...strip.querySelectorAll('article')];
  function show(week) {
    const item = weeks[week];
    if (!item) return;
    const node = document.getElementById('cad-w' + week);
    [...host.children].forEach(child => {child.hidden = child !== node;});
  }
  const current = () => {
    if (cards.length > 1) return start + cards.findIndex(card => !card.hidden);
    const found = strip.querySelector('h3').textContent.match(/(\d+)주/);
    return found ? Number(found[1]) : start;
  };
  const jump = Number(new URLSearchParams(location.search).get('w'));
  if (weeks[jump]) {
    if (start === 13) {slideNo = jump - start; slide();}
    else showSlide(jump - start);
  }
  show(current());
  new MutationObserver(() => show(current())).observe(strip, {attributes:true, attributeFilter:['hidden'],subtree:true,childList:true});
  host.querySelectorAll('.cad-test').forEach(card => {
    const buttons = [...card.querySelectorAll('button')];
    buttons.forEach((button,i) => button.addEventListener('click', () => {
      if (buttons.some(b => b.disabled)) return;
      const id = card.dataset.week, q=weeks[id].quiz;
      const right = Number(q[4])===i;
      buttons.forEach(b => {b.disabled=true;});
      button.setAttribute('aria-pressed','true');
      card.querySelector('[role=status]').textContent=(right ? '맞았습니다. ' : '다시 살필 곳이 있습니다. ') + q[3];
    }));
  });
  host.querySelectorAll('a[download]').forEach(link => {
    link.addEventListener('click', async event => {
      if (location.protocol === 'file:') return;
      event.preventDefault();
      try {
        const res = await fetch(link.href);
        if (!res.ok) throw Error('도면 파일을 찾지 못했습니다.');
        const file = await res.blob();
        const a = document.createElement('a');
        a.href = URL.createObjectURL(file);
        a.download = link.getAttribute('href').split('/').pop();
        document.body.append(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href),30000);
      } catch (error) {
        const message = document.createElement('p');
        message.setAttribute('role','alert');
        message.textContent = '도면을 받지 못했습니다. 연결을 확인하고 다시 시도하세요.';
        link.parentElement.after(message);
      }
    });
  });
  function focusPractice() {
    if (!/^#quick-\d+$/.test(location.hash)) return;
    const target=document.getElementById(location.hash.slice(1));
    if (target && !target.closest('[hidden]')) target.scrollIntoView({block:'start'});
  }
  window.addEventListener('load',focusPractice);
  window.addEventListener('hashchange',focusPractice);
})();
