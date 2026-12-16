// theme toggle
document.getElementById('theme').addEventListener('click', function () {
  var t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t;
  localStorage.setItem('theme', t);
});

// project tabs: one project visible at a time
{
  const tabs = document.querySelector('.tabs');
  const cards = [...document.querySelectorAll('.panels .card')];
  const btns = cards.map((card, i) => {
    const b = document.createElement('button');
    b.className = 'tab'; b.type = 'button'; b.role = 'tab';
    b.id = 'tab-' + i; card.id = 'panel-' + i;
    b.setAttribute('aria-controls', card.id); card.setAttribute('role', 'tabpanel');
    b.textContent = card.dataset.tab || card.querySelector('h3').textContent;
    b.addEventListener('click', () => show(i));
    tabs.appendChild(b);
    return b;
  });
  function show(i) {
    cards.forEach((c, k) => {
      c.classList.toggle('on', k === i);
      btns[k].setAttribute('aria-selected', k === i);
      btns[k].tabIndex = k === i ? 0 : -1;
      if (k !== i) c.querySelectorAll('video').forEach(v => v.pause());
    });
  }
  tabs.addEventListener('keydown', e => {
    const k = btns.indexOf(document.activeElement); if (k < 0) return;
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return;
    e.preventDefault(); const n = (k + d + btns.length) % btns.length; show(n); btns[n].focus();
  });
  show(0);
}

// play videos only while visible (saves data and CPU); respect reduced motion
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
var io = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    var v = e.target;
    if (e.isIntersecting && !reduce) {
      if (v.preload === 'none') v.preload = 'auto';
      var p = v.play(); if (p) p.catch(function () {});
    } else {
      v.pause();
    }
  });
}, { threshold: 0.25 });
document.querySelectorAll('video').forEach(function (v) {
  io.observe(v);
  if (reduce) { v.controls = true; }
});
