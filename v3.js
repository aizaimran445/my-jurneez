/* MyJurneez website, design round 3 (review of 15 Dec 2026).
   The new versions of the landing sections and a switcher to compare them, sections that move
   on by themselves (always with a way to pause), and the scroll-driven rail. Runs after v2.js. */
(function () {
  var root = document.documentElement;
  var RM = matchMedia('(prefers-reduced-motion: reduce)');
  var AR = root.lang === 'ar', RTL = root.dir === 'rtl';
  function t(s) { return (AR && window.MJ_AR && MJ_AR[s]) || s; }
  function q(s, el) { return (el || document).querySelector(s); }
  function qa(s, el) { return [].slice.call((el || document).querySelectorAll(s)); }
  function onView(el, cb) {
    if (!window.IntersectionObserver) { cb(true); return; }
    new IntersectionObserver(function (es) { cb(es[0].isIntersecting); }, { threshold: 0.25 }).observe(el);
  }
  var PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  var PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.9l10-6.5a1 1 0 0 0 0-1.8l-10-6.5A1 1 0 0 0 8 5.5Z"/></svg>';

  /* a section that moves on by itself: stops for good when the visitor takes over,
     holds while the pointer or focus is on it or it is off screen */
  function auto(el, secs, pauseBtn, noHover) {
    if (RM.matches) return null;
    var st = { stopped: false, hover: false, vis: false };
    el.setAttribute('data-auto', ''); el.style.setProperty('--auto', secs + 's');
    function upd() {
      el.classList.toggle('is-paused', st.stopped || st.hover || !st.vis);
      if (pauseBtn) { pauseBtn.innerHTML = st.stopped ? PLAY : PAUSE; pauseBtn.setAttribute('aria-label', st.stopped ? t('Play') : t('Pause')); }
    }
    if (!noHover) {
      el.addEventListener('mouseenter', function () { st.hover = true; upd(); });
      el.addEventListener('mouseleave', function () { st.hover = false; upd(); });
    }
    el.addEventListener('focusin', function () { st.hover = true; upd(); });
    el.addEventListener('focusout', function () { st.hover = false; upd(); });
    onView(el, function (v) { st.vis = v; upd(); });
    if (pauseBtn) pauseBtn.addEventListener('click', function () { st.stopped = !st.stopped; upd(); });
    upd();
    return {
      running: function () { return !st.stopped; },
      stop: function () { st.stopped = true; el.removeAttribute('data-auto'); upd(); }
    };
  }

  /* ---------- business development steps: parts for the new versions ---------- */
  qa('[data-steps]').forEach(function (box) {
    var steps = qa('.xs-step', box), list = q('.xs-list', box);
    function lay() { return box.dataset.layout; }
    function curI() { for (var i = 0; i < steps.length; i++) if (steps[i].classList.contains('is-on')) return i; return 0; }

    /* Story: a list of the four that stays in place while the drawings scroll */
    var idx = document.createElement('ol');
    idx.className = 'xs-index'; idx.setAttribute('aria-hidden', 'true');
    steps.forEach(function (s) {
      var li = document.createElement('li');
      li.innerHTML = '<span>' + q('.xs-n', s).textContent + '</span><b>' + q('h3', s).textContent + '</b><p>' + q('.xs-copy p', s).innerHTML + '</p>';
      li.addEventListener('click', function () { s.scrollIntoView({ block: 'center', behavior: RM.matches ? 'auto' : 'smooth' }); });
      idx.appendChild(li);
    });
    box.insertBefore(idx, box.firstChild);
    function story() {
      if (lay() !== 'e' || box.closest('.xs-pinned')) return;
      var mid = innerHeight / 2, best = 0, d = 1e9;
      steps.forEach(function (s, i) { var r = s.getBoundingClientRect(), c = Math.abs(r.top + r.height / 2 - mid); if (c < d) { d = c; best = i; } });
      [].forEach.call(idx.children, function (li, i) { li.classList.toggle('is-on', i === best); });
    }

    /* Rail: the section holds still and the page scroll moves the steps sideways */
    var bar = document.createElement('div');
    bar.className = 'xs-rail-bar'; bar.setAttribute('aria-hidden', 'true'); bar.innerHTML = '<i></i>';
    box.appendChild(bar);
    function rail() {
      if (lay() !== 'f' || innerWidth < 900) { box.style.height = ''; list.style.removeProperty('--rail'); return; }
      var dist = Math.max(0, list.scrollWidth - box.clientWidth);
      box.style.height = (list.offsetHeight + dist + 120) + 'px';
      var top = parseFloat(getComputedStyle(list).top) || 0;
      var p = dist ? Math.min(1, Math.max(0, (top - box.getBoundingClientRect().top) / dist)) : 0;
      list.style.setProperty('--rail', ((RTL ? 1 : -1) * p * dist) + 'px');
      bar.style.setProperty('--railP', p);
    }

    /* Tabs: move on by themselves; a click or key press hands control to the visitor */
    var pause = document.createElement('button');
    pause.type = 'button'; pause.className = 'xs-pause';
    box.appendChild(pause);
    var a = auto(box, 6, pause);
    if (!a) pause.remove();
    box.addEventListener('animationend', function (e) {
      if (e.animationName !== 'xProg' || lay() !== 'a' || !a || !a.running()) return;
      box._pick((curI() + 1) % steps.length);
    });
    q('.xs-tabs', box).addEventListener('click', function (e) { if (e.isTrusted && a) a.stop(); });
    q('.xs-tabs', box).addEventListener('keydown', function () { if (a) a.stop(); });

    var raf = 0;
    function tick() { raf = 0; story(); rail(); }
    addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
    addEventListener('resize', tick);
    box._after = tick;
    tick();
  });

  /* ---------- the ecosystem: cards around the device follow the chosen service; moves on by itself ---------- */
  qa('[data-eco]').forEach(function (eco) {
    var tabs = qa('[role=tab]', eco), fls = qa('.xe-fl', eco);
    var cap = document.createElement('p');
    cap.className = 'xe-cap'; cap.setAttribute('aria-hidden', 'true');
    var side = q('.xe-side', eco); side.parentNode.insertBefore(cap, side.nextSibling);
    function curI() { for (var i = 0; i < tabs.length; i++) if (tabs[i].getAttribute('aria-selected') === 'true') return i; return 0; }
    function sync() {
      var i = curI();
      fls.forEach(function (f) { f.classList.toggle('is-on', +f.dataset.i === i); });
      cap.textContent = q('span span', tabs[i]).textContent;
    }
    new MutationObserver(sync).observe(q('[role=tablist]', eco), { attributes: true, subtree: true, attributeFilter: ['aria-selected'] });
    sync();
    var a = auto(eco, 5, null);
    eco.addEventListener('animationend', function (e) {
      if (!/^xProg/.test(e.animationName) || !a || !a.running()) return;
      tabs[(curI() + 1) % tabs.length].click();
    });
    q('[role=tablist]', eco).addEventListener('click', function (e) { if (e.isTrusted && a) a.stop(); });
    q('[role=tablist]', eco).addEventListener('keydown', function () { if (a) a.stop(); });
  });

  /* ---------- testimonials: move on by themselves, with a pause button ---------- */
  qa('[data-carousel]').forEach(function (c) {
    var dots = q('.xt-dots', c), ctl = q('.xt-ctl', c);
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'xt-play';
    ctl.insertBefore(btn, ctl.firstChild);
    var a = auto(c, 7, btn, true); /* keeps moving under the mouse; the pause button and keyboard focus stop it */
    if (!a) { btn.remove(); return; }
    c.addEventListener('animationend', function (e) {
      if (!/^xDot/.test(e.animationName) || !a.running()) return;
      var n = dots.children.length, i = [].indexOf.call(dots.children, q('[aria-current=true]', dots));
      dots.children[(i + 1) % n].click();
    });
  });

  /* ---------- the chosen versions (review of 15 Dec 2026): Story steps, List ecosystem, Night numbers ---------- */
  var st = q('[data-pick=steps]');
  if (st && st._layout) { st._layout('e'); if (st._after) st._after(); }
  var eco = q('[data-pick=eco]');
  if (eco) eco.dataset.v = 'a';
  try { ['steps', 'eco', 'numbers', 'open'].forEach(function (k) { localStorage.removeItem('mj-pick-' + k); }); } catch (e) {}
})();

/* ---------- rental management hub (16 Dec): lines from MyJurneez to each phone, then the screens play once ---------- */
document.querySelectorAll('[data-hub]').forEach(function (hub) {
  var svg = hub.querySelector('.xh-lines'), node = hub.querySelector('.xh-node'), scroll = hub.querySelector('.xh-scroll');
  var phones = [].slice.call(hub.querySelectorAll('.xh-ph')), num = hub.querySelector('[data-hub-to]');
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, wide = matchMedia('(min-width: 1100px)');
  function box(el) { var r = el.getBoundingClientRect(), h = hub.getBoundingClientRect(); return { x: r.left - h.left, y: r.top - h.top, w: r.width, h: r.height }; }
  function draw() {
    /* the phones' own boxes (the li), not the rising devices, so the lines never chase the animation */
    if (!wide.matches) { svg.innerHTML = ''; } else {
      var n = box(node), x0 = n.x + n.w / 2, y0 = n.y + n.h;
      svg.innerHTML = phones.map(function (p, k) {
        var b = box(p), x = b.x + b.w / 2, y = b.y - 10, m = (y0 + y) / 2;
        return '<path pathLength="1" style="--k:' + k + '" d="M' + x0 + ' ' + y0 + 'C' + x0 + ' ' + m + ' ' + x + ' ' + m + ' ' + x + ' ' + y + '"/>';
      }).join('');
    }
    /* the swipe row on phones is reachable by keyboard only when it actually scrolls */
    var scrolls = scroll.scrollWidth > scroll.clientWidth + 1;
    if (scrolls) { scroll.tabIndex = 0; scroll.setAttribute('role', 'region'); scroll.setAttribute('aria-label', (document.documentElement.lang === 'ar' ? 'شاشات التطبيق' : 'App screens')); }
    else { scroll.removeAttribute('tabindex'); scroll.removeAttribute('role'); scroll.removeAttribute('aria-label'); }
  }
  var t; function later() { cancelAnimationFrame(t); t = requestAnimationFrame(draw); }
  addEventListener('resize', later); if (document.fonts) document.fonts.ready.then(later); draw();
  /* phones (19 Dec): one app screen at a time, sliding on by itself every few seconds; dots show where you are.
     A swipe or a tapped dot only pauses it for a moment, then it carries on; it holds still while it has keyboard focus,
     while it is off screen or the tab is hidden, and never moves at all with reduced motion */
  (function () {
    var phone = matchMedia('(max-width: 599px)'), n = phones.length, cur = 0, seen = false, focus = false, pauseUntil = 0, ours = 0;
    var dots = document.createElement('div'); dots.className = 'xh-dots';
    var ar = document.documentElement.lang === 'ar';
    dots.innerHTML = phones.map(function (p, k) {
      var cap = p.querySelector('.xh-cap'); var name = cap ? cap.textContent.trim() : String(k + 1);
      return '<button type="button" aria-label="' + (ar ? 'عرض ' : 'Show ') + name + '"></button>';
    }).join('');
    scroll.after(dots);
    var btns = [].slice.call(dots.children);
    function dir() { return getComputedStyle(scroll).direction === 'rtl' ? -1 : 1; }
    function mark() { btns.forEach(function (b, k) { b.setAttribute('aria-current', k === cur ? 'true' : 'false'); }); }
    function go(k) { cur = (k + n) % n; ours = performance.now() + 900; scroll.scrollTo({ left: dir() * cur * scroll.clientWidth, behavior: 'smooth' }); mark(); }
    function pause(ms) { pauseUntil = performance.now() + ms; }
    scroll.addEventListener('scroll', function () {
      if (!scroll.clientWidth) return;
      if (performance.now() > ours) pause(6000); /* the visitor swiped */
      var k = Math.round(Math.abs(scroll.scrollLeft) / scroll.clientWidth); if (k !== cur && k < n) { cur = k; mark(); }
    }, { passive: true });
    hub.addEventListener('focusin', function () { focus = true; });
    hub.addEventListener('focusout', function () { focus = false; pause(4000); });
    btns.forEach(function (b, k) { b.addEventListener('click', function () { go(k); pause(8000); }); });
    if (window.IntersectionObserver) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; }, { threshold: 0.35 }).observe(scroll); else seen = true;
    mark();
    if (!still) setInterval(function () {
      if (seen && !focus && phone.matches && !document.hidden && performance.now() > pauseUntil) go(cur + 1);
    }, 3500);
  })();
  if (still || !window.IntersectionObserver) { hub.classList.add('play'); return; }
  var to = +num.dataset.hubTo, shown = num.textContent;
  num.textContent = '0';
  hub.classList.add('is-ready');
  var io = new IntersectionObserver(function (es) {
    if (!es[0].isIntersecting) return;
    io.disconnect(); draw(); hub.classList.add('play');
    setTimeout(function () {
      var t0 = performance.now();
      (function step(now) {
        var p = Math.min(1, (now - t0) / 1300), e = 1 - Math.pow(1 - p, 3);
        num.textContent = p < 1 ? Math.round(to * e).toLocaleString('en-US') : shown;
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    }, 950);
  }, { threshold: 0.3 });
  io.observe(hub);
});

/* business development (16 Dec): on laptops the section holds still, heading and all, while the page
   scroll steps through the four; each drawing swaps in as one whole state, never part of two at once */
(function () {
  var sec = document.getElementById('advisory');
  var box = sec && sec.querySelector('[data-steps]');
  var idx = box && box.querySelector('.xs-index');
  if (!idx) return;
  var steps = [].slice.call(box.querySelectorAll('.xs-step')), lis = [].slice.call(idx.children);
  var n = steps.length, mq = matchMedia('(min-width:900px) and (min-height:600px)');
  var PER = .6; /* scroll for each step, as a share of the screen height */
  var cur = -1, raf = 0;
  function run() { return innerHeight * PER * (n - 1); }
  function set(i) {
    if (i === cur) return;
    cur = i;
    lis.forEach(function (li, k) { li.classList.toggle('is-on', k === i); });
    steps.forEach(function (s, k) {
      s.classList.toggle('is-cur', k === i);
      if (k === i && s.classList.contains('anim')) { s.classList.remove('play'); void s.offsetWidth; s.classList.add('play'); }
    });
  }
  function tick() {
    raf = 0;
    var on = mq.matches && box.dataset.layout === 'e';
    sec.classList.toggle('xs-pinned', on);
    if (!on) {
      sec.style.removeProperty('--xs-run');
      steps.forEach(function (s) { s.classList.remove('is-cur'); });
      cur = -1;
      return;
    }
    sec.style.setProperty('--xs-run', run() + 'px');
    var p = Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / run()));
    set(Math.min(n - 1, Math.floor(p * n)));
  }
  /* a click on a title scrolls to the point where that step is shown */
  idx.addEventListener('click', function (e) {
    if (!sec.classList.contains('xs-pinned')) return;
    var li = e.target.closest('li'); if (!li) return;
    e.stopPropagation();
    var k = lis.indexOf(li);
    var top = sec.getBoundingClientRect().top + scrollY + run() * k / (n - 1) + 2;
    scrollTo({ top: top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, true);
  addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
  addEventListener('resize', tick);
  tick();
})();

/* ---------- legal pages (22 Dec): the contents list marks the section you are reading ---------- */
(function () {
  var toc = document.querySelector('.lg-toc'); if (!toc || !window.IntersectionObserver) return;
  var links = [].slice.call(toc.querySelectorAll('a[href^="#"]')), secs = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  function mark(id) { links.forEach(function (a) { a.setAttribute('aria-current', a.getAttribute('href') === '#' + id ? 'true' : 'false'); }); }
  var io = new IntersectionObserver(function () {
    var cur = secs[0];
    secs.forEach(function (s) { if (s && s.getBoundingClientRect().top < innerHeight * 0.35) cur = s; });
    if (cur) mark(cur.id);
  }, { rootMargin: '0px 0px -60% 0px', threshold: [0, 1] });
  secs.forEach(function (s) { if (s) io.observe(s); });
  addEventListener('scroll', function () { var cur = secs[0]; secs.forEach(function (s) { if (s && s.getBoundingClientRect().top < innerHeight * 0.35) cur = s; }); if (cur) mark(cur.id); }, { passive: true });
  mark(secs[0] && secs[0].id);
})();
