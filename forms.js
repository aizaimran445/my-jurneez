/* MyJurneez website: form pages (Talk to our sales team, Guest support). Review 14 Dec 2026.
   - rounded dropdowns everywhere (a custom list on top of each <select>, which stays the source of the value)
   - phone: +966 by default, other country codes in a dropdown
   - every field validated inline; a privacy acknowledgement is required
   - "Are you sure you want to submit?" before sending, then a thank-you screen that returns to the homepage */
(function () {
  'use strict';
  var AR = document.documentElement.lang === 'ar';
  var D = window.MJ_AR || {};
  function t(s) { return AR && D[s] ? D[s] : s; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  var icon = window.MJ && MJ.icon ? MJ.icon : function () { return ''; };

  /* ---------- rounded dropdown ---------- */
  var uid = 0;
  function enhance(sel) {
    if (sel.dataset.enhanced) return; sel.dataset.enhanced = '1';
    var id = 'dd' + (++uid), wrap = document.createElement('div');
    wrap.className = 'sel' + (sel.classList.contains('sel-cc') ? ' sel-cc' : '');
    sel.parentNode.insertBefore(wrap, sel); wrap.appendChild(sel);
    sel.classList.add('sel-native'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'input sel-btn';
    btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', id);
    var lab = sel.id && document.querySelector('label[for="' + sel.id + '"]');
    if (lab) { if (!lab.id) lab.id = sel.id + '-l'; btn.id = sel.id + '-btn'; lab.setAttribute('for', btn.id); sel.setAttribute('aria-labelledby', lab.id); btn.setAttribute('aria-labelledby', lab.id + ' ' + btn.id); }
    if (sel.getAttribute('aria-label')) btn.setAttribute('aria-label', sel.getAttribute('aria-label'));
    if (sel.getAttribute('aria-describedby')) btn.setAttribute('aria-describedby', sel.getAttribute('aria-describedby'));
    var list = document.createElement('ul'); list.className = 'sel-list'; list.id = id; list.setAttribute('role', 'listbox'); list.tabIndex = -1;
    [].forEach.call(sel.options, function (o, i) {
      if (!o.value && sel.classList.contains('sel-cc')) return;
      var li = document.createElement('li'); li.setAttribute('role', 'option'); li.id = id + '-' + i; li.dataset.i = i;
      if (o.dataset.label) { var nm = o.dataset.label.replace(/<b>.*<\/b>/, '').trim(); li.innerHTML = '<span>' + t(nm) + '</span> <b dir="ltr">' + o.value + '</b>'; }
      else li.textContent = o.textContent;
      if (!o.value) li.classList.add('is-ph');
      list.appendChild(li);
    });
    wrap.appendChild(btn); wrap.appendChild(list);
    var items = $$('li', list).filter(function (li) { return !li.classList.contains('is-ph'); }), act = -1;
    function sync() {
      var o = sel.options[sel.selectedIndex];
      btn.innerHTML = '<span class="sel-v' + (o && o.value ? '' : ' is-ph') + '">' + (o ? (sel.classList.contains('sel-cc') ? o.value : o.textContent) : '') + '</span>' + icon('chev');
      $$('li', list).forEach(function (li) { li.setAttribute('aria-selected', +li.dataset.i === sel.selectedIndex); });
    }
    function mark(k) { act = Math.max(0, Math.min(items.length - 1, k)); items.forEach(function (li, j) { li.classList.toggle('act', j === act); }); list.setAttribute('aria-activedescendant', items[act].id); items[act].scrollIntoView({ block: 'nearest' }); }
    function open() { closeAll(wrap); wrap.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); var k = items.findIndex(function (li) { return +li.dataset.i === sel.selectedIndex; }); mark(k < 0 ? 0 : k); list.focus(); }
    function close(focus) { wrap.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); if (focus) btn.focus(); }
    function pick(li) { sel.selectedIndex = +li.dataset.i; sel.dispatchEvent(new Event('change', { bubbles: true })); sync(); close(true); }
    btn.addEventListener('click', function () { wrap.classList.contains('open') ? close(true) : open(); });
    btn.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); } });
    list.addEventListener('click', function (e) { var li = e.target.closest('li[role=option]'); if (li && !li.classList.contains('is-ph')) pick(li); });
    list.addEventListener('mousemove', function (e) { var li = e.target.closest('li'); var k = items.indexOf(li); if (k > -1 && k !== act) mark(k); });
    var typed = '', tt;
    list.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); mark(act + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); mark(act - 1); }
      else if (e.key === 'Home') { e.preventDefault(); mark(0); }
      else if (e.key === 'End') { e.preventDefault(); mark(items.length - 1); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(items[act]); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); }
      else if (e.key === 'Tab') { close(false); }
      else if (e.key.length === 1) { clearTimeout(tt); typed += e.key.toLowerCase(); tt = setTimeout(function () { typed = ''; }, 600); var k = items.findIndex(function (li) { return li.textContent.trim().toLowerCase().indexOf(typed) === 0; }); if (k > -1) mark(k); }
    });
    list.addEventListener('focusout', function (e) { if (!wrap.contains(e.relatedTarget)) close(false); });
    sel.addEventListener('change', sync);
    sync();
    sel._mjButton = btn;
  }
  function closeAll(except) { $$('.sel.open').forEach(function (w) { if (w !== except) { w.classList.remove('open'); w.querySelector('.sel-btn').setAttribute('aria-expanded', 'false'); } }); }
  document.addEventListener('click', function (e) { if (!e.target.closest('.sel')) closeAll(); });
  MJ.enhanceSelects = function (root) { $$('select.input', root).forEach(enhance); };

  /* ---------- form page ---------- */
  var form = $('form[data-mj-form]'); if (!form) { MJ.enhanceSelects(); return; }
  /* ---------- several properties (22 Dec): one row per area, each with its own number of apartments ----------
     The first row is copied as a clean template before the dropdowns are enhanced; up to 10 rows. */
  var locs = $('[data-locs]', form), locTpl = '', locN = 1, LOC_MAX = 10;
  if (locs) {
    var locList = $('.ct-loc-list', locs), addBtn = $('.ct-loc-add', locs);
    locTpl = $('[data-loc]', locs).outerHTML;
    var renumber = function () {
      var rows = $$('[data-loc]', locList), many = rows.length > 1;
      rows.forEach(function (li, i) {
        li.classList.toggle('is-many', many);
        $('[data-n]', li).textContent = i + 1;
        li.setAttribute('aria-label', t('Location') + ' ' + (i + 1));
        var rm = $('.ct-loc-rm', li); rm.hidden = !many; rm.setAttribute('aria-label', t('Remove location') + ' ' + (i + 1));
      });
      addBtn.hidden = rows.length >= LOC_MAX;
    };
    var wireRow = function (li) {
      $('.ct-loc-rm', li).addEventListener('click', function () {
        var rows = $$('[data-loc]', locList), i = rows.indexOf(li);
        li.parentNode.removeChild(li); renumber();
        var left = $$('[data-loc]', locList), next = left[Math.min(i, left.length - 1)];
        if (next) $('input', next).focus();
        if (tried) check();
      });
    };
    addBtn.addEventListener('click', function () {
      locN++;
      var html = locTpl.replace(/(f|e)-(district|units)-1/g, function (m, a, b) { return a + '-' + b + '-' + locN; });
      var box = document.createElement('div'); box.innerHTML = html;
      var li = box.firstElementChild; locList.appendChild(li);
      MJ.enhanceSelects(li); wireRow(li); renumber();
      $('input', li).focus();
    });
    wireRow($('[data-loc]', locList)); renumber();
  }
  MJ.enhanceSelects(form);
  var tried = false;
  var alertIc = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>';
  var MSG = {
    name: 'Enter your full name.',
    email: 'Enter an email like name@email.com.',
    emailEmpty: 'Enter your email address.',
    phoneEmpty: 'Enter your mobile number.',
    phoneSA: 'Enter 9 digits starting with 5, for example 5X XXX XXXX.',
    phone: 'Enter a valid mobile number for the country you chose.',
    district: 'Enter the district of your property.',
    units: 'Choose how many apartments you have.',
    topic: 'Choose what your message is about.',
    msg: 'Tell us what you would like to discuss.',
    privacy: 'Confirm that you have reviewed our privacy notice.'
  };
  function digits(v) { return String(v || '').replace(/\D/g, ''); }
  function check() {
    var e = {};
    $$('[data-f]', form).forEach(function (box) {
      var k = box.dataset.f, inp = k === 'phone' ? box.querySelector('input[type=tel]') : box.querySelector('input:not([type=checkbox]), textarea, select'), v, bad = '';
      if (k === 'privacy') { v = box.querySelector('input').checked; if (!v) bad = MSG.privacy; }
      else if (k === 'phone') {
        var cc = $('#f-cc', form).value, d = digits(inp.value);
        if (cc === '+966') { if (d.indexOf('966') === 0 && d.length === 12) d = d.slice(3); if (d.indexOf('0') === 0 && d.length === 10) d = d.slice(1); }
        if (!d) bad = MSG.phoneEmpty;
        else if (cc === '+966' ? !/^5\d{8}$/.test(d) : (d.length < 6 || d.length > 14)) bad = cc === '+966' ? MSG.phoneSA : MSG.phone;
      }
      else if (box.hasAttribute('data-opt')) { bad = ''; }
      else {
        v = (inp.value || '').trim();
        if (!v) bad = k === 'email' ? MSG.emailEmpty : (MSG[k] || MSG.msg);
        else if (k === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) bad = MSG.email;
        else if (k === 'msg' && v.length < 10) bad = MSG.msg;
      }
      box.classList.toggle('err', !!bad);
      var target = inp && inp._mjButton ? inp._mjButton : (k === 'privacy' ? box.querySelector('input') : inp);
      if (target) target.setAttribute('aria-invalid', !!bad);
      var er = box.querySelector('.ct-err'); if (er) er.innerHTML = bad ? alertIc + '<span>' + t(bad) + '</span>' : '';
      if (bad && !e[k]) e[k] = target;
    });
    return e;
  }
  /* the number hint follows the country code */
  var cc = $('#f-cc', form);
  if (cc) cc.addEventListener('change', function () { $('#f-phone', form).placeholder = cc.value === '+966' ? '5X XXX XXXX' : ''; });
  form.addEventListener('input', function () { if (tried) check(); });
  form.addEventListener('change', function () { if (tried) check(); });

  /* confirm before sending */
  var dlg = $('#confirm'), lastFocus;
  function openConfirm() {
    /* back to the Submit button when the dialog closes (Safari does not focus a clicked button) */
    lastFocus = form.querySelector('[type=submit]') || document.activeElement;
    dlg.hidden = false; requestAnimationFrame(function () { dlg.classList.add('open'); });
    document.body.style.overflow = 'hidden';
    $('[data-yes]', dlg).focus();
  }
  function closeConfirm() { dlg.classList.remove('open'); document.body.style.overflow = ''; setTimeout(function () { dlg.hidden = true; }, 200); if (lastFocus) lastFocus.focus(); }
  $$('[data-no]', dlg).forEach(function (b) { b.addEventListener('click', function () { if (!busy) closeConfirm(); }); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (busy) return; e.preventDefault(); closeConfirm(); }
    if (e.key === 'Tab') { var f = $$('button', $('.cf-box', dlg)); if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } }
  });
  $('[data-yes]', dlg).addEventListener('click', function () { closeConfirm(); sent(); });
  var busy = false; /* the email backend (sending, 19 Dec) is not live yet */

  form.addEventListener('submit', function (ev) {
    ev.preventDefault(); tried = true;
    var e = check(), first = Object.keys(e)[0];
    if (first) { e[first].focus(); return; }
    openConfirm();
  });

  /* thank-you screen, then back to the homepage */
  function sent(practice) {
    var main = $('#main'), secs = 12;
    main.innerHTML =
      '<section class="fp-thanks" data-tone="a"><div class="wrap"><div class="fp-thanks-in" role="status" tabindex="-1">' +
        '<span class="fp-thanks-ic">' + icon('check') + '</span>' +
        '<h1>' + t('Thank you for reaching out to MyJurneez.') + '</h1>' +
        '<p class="lead">' + t('Our team will be in touch soon.') + '</p>' +
        '<a class="btn btn-primary btn-big" href="/">' + t('Back to the homepage') + '</a>' +
        '<p class="fp-count" aria-live="off">' + t('Taking you back to the homepage in') + ' <b data-s>' + secs + '</b> ' + t('seconds.') + '</p>' +
        (practice ? '<p class="fp-practice">Practice mode: this enquiry was checked but not emailed. Emails start once the Microsoft 365 settings are added in Vercel.</p>' : '') +
      '</div></div></section>';
    var box = $('.fp-thanks-in'); box.focus();
    window.scrollTo(0, 0);
    var s = $('[data-s]'), timer = setInterval(function () { secs--; s.textContent = secs; if (secs <= 0) { clearInterval(timer); location.href = '/'; } }, 1000);
  }
})();
