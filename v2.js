/* MyJurneez website, design round 2: the shared components.
   Drawings that play when seen, the business development steps (four layouts to compare),
   the ecosystem phone, the client testimonials and the journey route. */
(function () {
  var root = document.documentElement;
  root.classList.add('v2js');
  var RM = matchMedia('(prefers-reduced-motion: reduce)');
  var AR = root.lang === 'ar';
  function t(s) { return (AR && window.MJ_AR && MJ_AR[s]) || s; }
  function replay(el) { el.classList.remove('play'); void el.offsetWidth; el.classList.add('play'); }

  /* ---------- drawings and figures play once when they come into view ---------- */
  var seen = window.IntersectionObserver ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('play'); seen.unobserve(e.target); } });
  }, { threshold: 0.3 }) : null;
  function watch(el) { if (seen) seen.observe(el); else el.classList.add('play'); }

  /* ---------- business development steps ----------
     A: tabs (default). B: expanding panels. C: rows down the page. D: a two-by-two overview.
     Layout from ?steps=a|b|c|d, or the review switcher in the corner; remembered on this device. */
  document.querySelectorAll('[data-steps]').forEach(function (box, n) {
    var steps = [].slice.call(box.querySelectorAll('.xs-step'));
    var list = box.querySelector('.xs-list');
    var tabs = document.createElement('div');
    tabs.className = 'xs-tabs'; tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', t('Our business development services'));
    steps.forEach(function (s, i) {
      var num = s.querySelector('.xs-n').textContent, title = s.querySelector('h3').textContent;
      /* tab (layout A) */
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'xs-tab'; b.id = s.id + '-tab'; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', s.id);
      b.innerHTML = '<span>' + num + '</span><b>' + title + '</b>';
      b.addEventListener('click', function () { pick(i, true); });
      tabs.appendChild(b);
      /* strip header (layout B) and a body wrapper */
      var body = document.createElement('div'); body.className = 'xs-body';
      while (s.firstChild) body.appendChild(s.firstChild);
      var h = document.createElement('button');
      h.type = 'button'; h.className = 'xs-head'; h.setAttribute('aria-expanded', 'false'); h.setAttribute('aria-controls', s.id + '-body');
      h.innerHTML = '<span>' + num + '</span><b>' + title + '</b>';
      h.addEventListener('click', function () { pick(i, true); });
      body.id = s.id + '-body';
      s.appendChild(h); s.appendChild(body);
    });
    box.insertBefore(tabs, list);
    var tabBtns = [].slice.call(tabs.children), cur = 0;
    tabs.addEventListener('keydown', function (e) {
      var k = e.key, d = 0, rtl = root.dir === 'rtl';
      if (k === 'ArrowRight') d = rtl ? -1 : 1; else if (k === 'ArrowLeft') d = rtl ? 1 : -1;
      else if (k === 'Home') { pick(0, true, true); e.preventDefault(); return; } else if (k === 'End') { pick(steps.length - 1, true, true); e.preventDefault(); return; }
      if (!d) return;
      e.preventDefault(); pick((cur + d + steps.length) % steps.length, true, true);
    });
    function pick(i, user, focus) {
      cur = i;
      var lay = box.dataset.layout;
      steps.forEach(function (s, k) {
        var on = k === i;
        s.classList.toggle('is-on', on);
        tabBtns[k].setAttribute('aria-selected', on ? 'true' : 'false');
        tabBtns[k].tabIndex = on ? 0 : -1;
        s.querySelector('.xs-head').setAttribute('aria-expanded', on ? 'true' : 'false');
        if (lay === 'a' || lay === 'b') { if (on) replay(s); else s.classList.remove('play'); }
      });
      if (focus) tabBtns[i].focus();
    }
    function layout(l) {
      box.dataset.layout = l;
      var tabbed = l === 'a';
      steps.forEach(function (s, k) {
        if (tabbed) { s.setAttribute('role', 'tabpanel'); s.setAttribute('aria-labelledby', s.id + '-tab'); s.tabIndex = 0; }
        else { s.removeAttribute('role'); s.setAttribute('aria-labelledby', s.id + '-t'); s.removeAttribute('tabindex'); }
        s.classList.remove('play');
        if (l !== 'a' && l !== 'b') watch(s);
      });
      tabs.hidden = !tabbed;
      pick(cur);
      if (l === 'a' || l === 'b') { if (seen) { var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { replay(steps[cur]); o.disconnect(); } }, { threshold: .3 }); o.observe(box); } }
    }
    /* the layout to show is chosen by the review switcher in v3.js (round 3) */
    box._layout = layout; box._pick = pick;
    layout(box.dataset.layout || 'a');
  });
  /* ---------- the ecosystem: choose a service, the phone shows it (instant swap, then the screen plays) ---------- */
  document.querySelectorAll('[data-eco]').forEach(function (eco) {
    var tabs = [].slice.call(eco.querySelectorAll('[role=tab]'));
    var panel = eco.querySelector('[role=tabpanel]'), scr = [].slice.call(eco.querySelectorAll('.xe-scr'));
    function pick(i, focus) {
      tabs.forEach(function (b, k) { var on = k === i; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; });
      scr.forEach(function (g, k) { g.classList.toggle('is-on', k === i); });
      panel.setAttribute('aria-labelledby', tabs[i].id);
      panel.querySelector('svg').setAttribute('aria-label', tabs[i].querySelector('b').textContent);
      replay(panel);
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (b, i) {
      b.addEventListener('click', function () { pick(i); });
      b.addEventListener('keydown', function (e) {
        var d = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1 : (e.key === 'ArrowUp' || e.key === 'ArrowLeft') ? -1 : 0;
        if (!d) return; e.preventDefault(); pick((i + d + tabs.length) % tabs.length, true);
      });
    });
    panel.classList.remove('play'); watch(panel);
  });

  /* ---------- anything else marked to play when seen ---------- */
  document.querySelectorAll('[data-anim]').forEach(watch);

  /* ---------- testimonials: one at a time; buttons, dots, swipe or scroll ---------- */
  document.querySelectorAll('[data-carousel]').forEach(function (c) {
    var view = c.querySelector('.xt-view'), slides = [].slice.call(view.children);
    var prev = c.querySelector('[data-prev]'), next = c.querySelector('[data-next]'), count = c.querySelector('.xt-count'), dots = c.querySelector('.xt-dots');
    slides.forEach(function (s, i) {
      var d = document.createElement('button'); d.type = 'button';
      d.setAttribute('aria-label', t('Testimonial') + ' ' + (i + 1));
      d.addEventListener('click', function () { go(i); });
      dots.appendChild(d);
    });
    var cur = 0;
    /* the slide glides sideways over 0.9s with an ease, and the photo travels a little slower than the
       quote, so the change reads as one smooth sideways move; swipes and trackpad scrolls get the same depth */
    var anim = 0;
    function go(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      var to = slides[i].offsetLeft - view.offsetLeft;
      if (RM.matches) { view.scrollTo({ left: to, behavior: 'auto' }); return; }
      cancelAnimationFrame(anim);
      var from = view.scrollLeft, t0 = 0, D = 900;
      if (Math.abs(to - from) < 1) return;
      view.classList.add('is-gliding');
      (function step(t) {
        if (!t0) t0 = t;
        var x = Math.min(1, (t - t0) / D), e = x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
        view.scrollLeft = from + (to - from) * e;
        depth();
        if (x < 1) anim = requestAnimationFrame(step); else { view.classList.remove('is-gliding'); sync(); }
      })(performance.now());
    }
    function depth() {
      if (RM.matches) return;
      var vr = view.getBoundingClientRect(), w = vr.width || 1;
      slides.forEach(function (s) {
        var d = (s.getBoundingClientRect().left - vr.left) / w; /* 0 on stage, ±1 one slide away */
        if (d < -1.2 || d > 1.2) return;
        var ph = s.querySelector('.xt-photo'), qb = s.querySelector('.xt-q');
        var m = d * (1 - Math.min(1, Math.abs(d))); /* 0 at rest, largest mid-move */
        if (ph) ph.style.transform = 'translateX(' + (m * 36).toFixed(2) + '%)';
        if (qb) { qb.style.transform = 'translateX(' + (-m * 14).toFixed(2) + '%)'; qb.style.opacity = Math.max(0, 1 - Math.abs(d) * 1.4).toFixed(3); }
      });
    }
    view.addEventListener('scroll', function () { if (!view.classList.contains('is-gliding')) requestAnimationFrame(depth); }, { passive: true });

    function sync() {
      var w = view.clientWidth || 1, i = Math.round(Math.abs(view.scrollLeft) / w);
      cur = Math.max(0, Math.min(slides.length - 1, i));
      count.textContent = (cur + 1) + ' / ' + slides.length;
      prev.disabled = cur === 0; next.disabled = cur === slides.length - 1;
      [].forEach.call(dots.children, function (d, k) { d.setAttribute('aria-current', k === cur ? 'true' : 'false'); });
      slides.forEach(function (s, k) { s.setAttribute('aria-hidden', k === cur ? 'false' : 'true'); s.inert = k !== cur; });
    }
    /* in Arabic the row runs right to left: "next" still means the next testimonial */
    prev.addEventListener('click', function () { go(cur - 1); });
    next.addEventListener('click', function () { go(cur + 1); });
    view.addEventListener('keydown', function (e) {
      var rtl = root.dir === 'rtl';
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + (rtl ? -1 : 1)); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur + (rtl ? 1 : -1)); }
    });
    var tmr; view.addEventListener('scroll', function () { clearTimeout(tmr); tmr = setTimeout(sync, 60); }, { passive: true });
    addEventListener('resize', function () { sync(); depth(); });
    sync(); depth();
  });
})();
