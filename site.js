/* MyJurneez website: shared shell (header, menus, sales drawer, footer, intro, motion) */
(function () {
  'use strict';
  var MJ = window.MJ = window.MJ || {};
  var RM = MJ.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var body = document.body, page = body.dataset.page || 'home';
  var AR = MJ.ar = document.documentElement.lang === "ar";

  /* ---------- icons (24px, 1.75 stroke) ---------- */
  var P = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    chevR: '<path d="m9 6 6 6-6 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M20 19a3 3 0 0 1-3 3h-3"/>',
    phone: '<path d="M6.5 3.5h3l1.5 4.5-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4.5 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z"/>',
    chat: '<path d="M4 5h16v11H9l-5 4V5Z"/><path d="M8 9.5h8M8 12.5h5"/>',
    whatsapp: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20Z"/><path d="M9 9.2c0 3 2.8 5.8 5.8 5.8l1-1.4-1.8-1-1 .8a4 4 0 0 1-2.4-2.4l.8-1-1-1.8L9 9.2Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    building: '<path d="M5 21V5l7-2v18M12 7l7 2v12M3 21h18"/><path d="M8 8h1M8 11h1M8 14h1M15 11h1M15 14h1M15 17h1"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
    research: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5M7.5 12l2-2 1.5 1.5 2.5-3"/>',
    data: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="m7 15 4-4 3 3 5-6"/>',
    trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
    wrench: '<path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5Z"/><path d="M14.5 6.5 17 4l3 3-2.5 2.5"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
    handshake: '<path d="m3 11 4-4 5 2 5-2 4 4-7 7-2-2-2 2-7-7Z"/><path d="m12 9-3 3 2 2"/>',
    list: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h10M7 17h6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    wallet: '<path d="M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h11"/><path d="M16 13.5h2"/>',
    shield: '<path d="M12 3 5 6v6c0 4.5 3 7.7 7 9 4-1.3 7-4.5 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l2 2M18 5l2 2"/>',
    home: '<path d="M4 11 12 4l8 7v9H4Z"/><path d="M10 20v-5h4v5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    star: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.9L12 3.5Z"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/>',
    route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
    tools: '<path d="M4 20 14 10M14 10l2-6 4 4-6 2M6 4l4 4-2 2-4-4 2-2Z"/>',
    broom: '<path d="M19 3 11 11M8 10l6 6-3 5H4v-3l4-8Z"/><path d="M7 21v-3M10 21l-1-3"/>',
    laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8L3 12Z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.2v.3"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4V8Z"/><circle cx="12" cy="13" r="3.5"/>',
    bed: '<path d="M3 18V7M3 14h18v4M21 18v-3a3 3 0 0 0-3-3H10v2"/><rect x="5" y="10" width="4" height="3" rx="1.5"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>'
  };
  MJ.icon = function (n, cls) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (cls ? ' class="' + cls + '"' : '') + '>' + (P[n] || '') + '</svg>';
  };

  /* ---------- routes ---------- */
  var home = '/';
  var services = [
    ['advisory', '/services/expert-advisory', 'compass', 'Expert advisory', 'We research your market and build your business plan', 'Our edge'],
    ['management', '/services/rental-management', 'key', 'Rental management', 'Guests, listings, pricing and care, handled for you'],
    ['platform', '/book', 'globe', 'Booking platform', 'MyJurneez.com, where guests book us directly']
  ];
  var support = [
    ['faq', '/support/faq', 'help', 'FAQ', 'Short answers to what owners ask most'],
    ['contact', '/support/contact', 'chat', 'Contact us', 'Call, WhatsApp, email or visit us']
  ];
  function cur(id) { return id === page ? ' aria-current="page"' : ''; }
  function popItems(list) {
    return list.map(function (s) {
      return '<a class="pl" href="' + s[1] + '"' + cur(s[0]) + '>' + s[3] + '</a>';
    }).join('');
  }
  var inServices = services.some(function (s) { return s[0] === page; }), inSupport = support.some(function (s) { return s[0] === page; });
  var brand = '<img class="full on-light" src="/assets/logo-light.png" alt="MyJurneez home" width="837" height="200"><img class="full on-dark" src="/assets/logo-dark.png" alt="" width="837" height="200">';

  var header =
    '<a class="skip" href="#main">Skip to content</a>' +
    '<header class="hdr" id="hdr"><div class="wrap"><div class="bar">' +
      '<a class="brand" href="' + home + '">' + brand + '</a>' +
      '<nav class="nav" aria-label="Main">' +
        '<div class="dd"><button class="navlink' + (inServices ? ' current' : '') + '" aria-expanded="false" aria-controls="pop-svc">Our services' + MJ.icon('chev') + '</button><div class="pop" id="pop-svc">' + popItems(services) + '</div></div>' +
        '<a class="navlink" href="/about"' + cur('about') + '>About us</a>' +
        '<div class="dd"><button class="navlink' + (inSupport ? ' current' : '') + '" aria-expanded="false" aria-controls="pop-sup">Support' + MJ.icon('chev') + '</button><div class="pop" id="pop-sup">' + popItems(support) + '</div></div>' +
      '</nav>' +
      '<div class="hdr-actions"><button class="tgl lang-tgl" type="button" data-lang>' + (AR ? '<span lang="en">English</span>' : '<span lang="ar">العربية</span>') + '</button><button class="tgl theme-tgl" type="button" data-theme-tgl aria-pressed="false" aria-label="Dark mode">' + MJ.icon('moon', 'i-moon') + MJ.icon('sun', 'i-sun') + '</button><a class="btn btn-tertiary stay-link" href="/book">Book a stay</a>' +
      '<button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="sheet">' + MJ.icon('menu') + '</button></div>' +
    '</div></div></header>' +
    '<div class="sheet" id="sheet" aria-hidden="true"><div class="sheet-in" role="dialog" aria-modal="true" aria-label="Menu">' +
      '<div class="sheet-top"><a class="brand" href="' + home + '"><img class="full on-light" src="/assets/logo-light.png" alt="MyJurneez home" width="837" height="200"><img class="full on-dark" src="/assets/logo-dark.png" alt="" width="837" height="200"></a><button class="icon-btn" type="button" data-close aria-label="Close menu">' + MJ.icon('close') + '</button></div>' +
      '<nav class="sh-nav" aria-label="Site">' +
        '<details class="sh-dd"' + (inServices ? ' open' : '') + '><summary class="sh-l' + (inServices ? ' current' : '') + '">Our services' + MJ.icon('chev') + '</summary><div class="sh-sub">' + popItems(services) + '</div></details>' +
        '<a class="sh-l" href="/about"' + cur('about') + '>About us</a>' +
        '<details class="sh-dd"' + (inSupport ? ' open' : '') + '><summary class="sh-l' + (inSupport ? ' current' : '') + '">Support' + MJ.icon('chev') + '</summary><div class="sh-sub">' + popItems(support) + '</div></details>' +
      '</nav>' +
      '<div class="sheet-tgls"><button class="tgl lang-tgl" type="button" data-lang>' + (AR ? '<span lang="en">English</span>' : '<span lang="ar">العربية</span>') + '</button><button class="tgl theme-tgl" type="button" data-theme-tgl aria-pressed="false" aria-label="Dark mode">' + MJ.icon('moon', 'i-moon') + MJ.icon('sun', 'i-sun') + '</button></div>' +
      '<a class="btn sh-stay" href="/book">Book a stay</a>' +
    '</div></div>';

  var foot =
    '<footer class="foot"><div class="wrap"><div class="foot-grid">' +
      '<div class="foot-brand"><img src="/assets/logo-dark.png" alt="MyJurneez" width="837" height="200"><p class="muted" style="margin-top:22px;padding-inline-start:8px;max-width:320px;font-size:13px;line-height:18px;color:rgba(255,255,255,.7)">Riyadh, Saudi Arabia.</p></div>' +
      '<div><h2 class="foot-h">Our services</h2><ul>' + services.map(function (s) { return '<li><a href="' + s[1] + '">' + s[3] + '</a></li>'; }).join('') + '</ul></div>' +
      '<div><h2 class="foot-h">Company</h2><ul><li><a href="/about">About us</a></li><li><a href="/book">Book a stay</a></li></ul></div>' +
      '<div><h2 class="foot-h">Support</h2><ul>' + support.map(function (s) { return '<li><a href="' + s[1] + '">' + s[3] + '</a></li>'; }).join('') + '</ul></div>' +
      '<div class="foot-social"><h2 class="foot-h">Follow us</h2><div class="soc">' +
'<a href="#" data-placeholder aria-label="MyJurneez on Instagram (link to come)"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4Zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM12 3.6c2.7 0 3 0 4.1.1 2.8.1 4.1 1.4 4.2 4.2.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c-.1 2.8-1.4 4.1-4.2 4.2-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-2.8-.1-4.1-1.4-4.2-4.2C3.6 15 3.6 14.7 3.6 12s0-3 .1-4.1C3.8 5.1 5.1 3.8 7.9 3.7 9 3.6 9.3 3.6 12 3.6ZM12 2C9.3 2 8.9 2 7.9 2.1 4.2 2.2 2.2 4.2 2.1 7.9 2 8.9 2 9.3 2 12s0 3.1.1 4.1c.2 3.7 2.2 5.7 5.8 5.8 1 .1 1.4.1 4.1.1s3.1 0 4.1-.1c3.7-.2 5.7-2.2 5.8-5.8.1-1 .1-1.4.1-4.1s0-3.1-.1-4.1c-.2-3.7-2.2-5.7-5.8-5.8C15.1 2 14.7 2 12 2Z"/></svg></a>' +
'<a href="#" data-placeholder aria-label="MyJurneez on X (link to come)"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3l-6.6 7.6L22 21h-6.1l-4.8-6.3L5.6 21h-3l7.1-8.1L2.2 3h6.2l4.3 5.7L17.8 3Zm-1 16.2h1.7L7.3 4.7H5.5l11.3 14.5Z"/></svg></a>' +
'<a href="#" data-placeholder aria-label="MyJurneez on LinkedIn (link to come)"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.9 8.8H3.4V20h3.5V8.8ZM5.2 3.4a2 2 0 1 0 0 4.1 2 2 0 0 0 0-4.1ZM20.6 13.9c0-3-.7-5.4-4.2-5.4-1.7 0-2.8.9-3.3 1.8V8.8H9.8V20h3.5v-5.5c0-1.5.3-2.9 2.1-2.9 1.8 0 1.8 1.7 1.8 3V20h3.5v-6.1Z"/></svg></a>' +
'<a href="#" data-placeholder aria-label="MyJurneez on TikTok (link to come)"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 2h-3.4v13.6a2.9 2.9 0 1 1-2-2.8V9.3a6.3 6.3 0 1 0 5.4 6.3V8.7a7.9 7.9 0 0 0 4.4 1.4V6.7a4.5 4.5 0 0 1-4.4-4.7Z"/></svg></a>' +
'<a href="#" data-placeholder aria-label="MyJurneez on Snapchat (link to come)"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5c2.6 0 4.9 2 4.9 5v2.1c.5.2 1.3-.3 1.7 0 .5.4.2 1-.4 1.3-.6.3-1.6.5-1.5 1.1.4 1.6 1.8 3.2 3.5 3.6.4.1.4.5.1.7-.6.4-1.5.4-2 .7-.3.3-.1 1-.6 1.1-.6.1-1.4-.3-2.4 0-1.1.3-1.9 1.6-3.3 1.6s-2.2-1.3-3.3-1.6c-1-.3-1.8.1-2.4 0-.5-.1-.3-.8-.6-1.1-.5-.3-1.4-.3-2-.7-.3-.2-.3-.6.1-.7 1.7-.4 3.1-2 3.5-3.6.1-.6-.9-.8-1.5-1.1-.6-.3-.9-.9-.4-1.3.4-.3 1.2.2 1.7 0V7.5c0-3 2.3-5 4.9-5Z"/></svg></a>' +
      '</div></div>' +
    '</div><div class="foot-bottom"><span>© 2026 MyJurneez. Riyadh, Saudi Arabia.</span><span>info@myjurneez.com · +966 56 406 6589</span></div></div></footer>';

  /* sticky sales button + drawer */
  var drawer =
    '<button class="fab" type="button" aria-haspopup="dialog" aria-controls="sales">' + MJ.icon('headset') + '<span class="long">Talk to our sales team</span><span class="short">Talk to sales</span></button>' +
    '<div class="drawer" id="sales" aria-hidden="true"><div class="scrim" data-close></div><div class="panel" role="dialog" aria-modal="true" aria-labelledby="sales-t">' +
      '<div class="panel-head"><div><h2 class="h2" id="sales-t">Talk to our sales team</h2><p class="muted" style="margin-top:4px">Tell us about your building. We reply within one working day.</p></div><button class="icon-btn" type="button" data-close aria-label="Close">' + MJ.icon('close') + '</button></div>' +
      '<div class="panel-body" data-form>' +
        '<div class="ways"><a class="way" href="tel:+966564066589">' + MJ.icon('phone') + 'Call</a><a class="way" href="https://wa.me/966564066589" target="_blank" rel="noopener">' + MJ.icon('whatsapp') + 'WhatsApp</a><a class="way" href="mailto:info@myjurneez.com">' + MJ.icon('mail') + 'Email</a></div>' +
        '<p class="or">or ask us to call you</p>' +
        '<form novalidate class="acc" style="gap:16px">' +
          '<div class="field" data-req="name"><label for="sp-name">Full name</label><input class="input" id="sp-name" name="name" autocomplete="name"><span class="msg">' + MJ.icon('info') + 'Enter your full name.</span></div>' +
          '<div class="field" data-req="phone"><label for="sp-phone">Mobile number</label><input class="input" id="sp-phone" name="phone" inputmode="tel" autocomplete="tel-national" placeholder="5X XXX XXXX" aria-describedby="f-phone-h"><span class="hint" id="f-phone-h">Saudi mobile, 9 digits starting with 5</span><span class="msg">' + MJ.icon('info') + 'Enter 9 digits starting with 5.</span></div>' +
          '<div class="field"><label for="sp-units">Apartments <span class="opt">(optional)</span></label><select class="input" id="sp-units" name="units"><option value="">Choose one</option><option>A whole building</option><option>1 apartment</option><option>2 to 5 apartments</option><option>6 to 20 apartments</option><option>More than 20</option></select></div>' +
          '<div class="field"><label for="sp-dist">District <span class="opt">(optional)</span></label><input class="input" id="sp-dist" name="district" autocomplete="address-level2" placeholder="e.g. Al Malqa"></div>' +
          '<button class="btn btn-primary" type="submit">Request a call ' + MJ.icon('arrow', 'arrow') + '</button>' +
          '<p class="caption">We use your details only to contact you about your building.</p>' +
        '</form>' +
      '</div>' +
      '<div class="panel-body" data-done hidden><div class="alert" role="status">' + MJ.icon('check') + '<div><b>Thank you. We will call you within one working day.</b><br><span class="muted">Preview only: this form is not sent anywhere yet.</span></div></div></div>' +
    '</div></div>';

  body.insertAdjacentHTML('afterbegin', header);
  body.insertAdjacentHTML('beforeend', foot + drawer);
  document.querySelectorAll('i[data-icon]').forEach(function (i) { i.outerHTML = MJ.icon(i.dataset.icon); });
  document.querySelectorAll("a[data-home]").forEach(function (a) { a.href = home; });

  /* ---------- language and theme ---------- */
  function norm(s) { return s.replace(/\s+/g, " ").trim(); }
  if (AR && window.MJ_AR) {
    var D = window.MJ_AR, X = window.MJ_AR_HTML || {};
    Object.keys(X).forEach(function (sel) { var el = document.querySelector(sel); if (el) el.innerHTML = X[sel]; });
    var tw = document.createTreeWalker(body, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { var p = n.parentElement; return !p || p.closest("script, style, .hv-intro-word, [lang=en]") ? 2 : 1; } }), tn, todo = [];
    while ((tn = tw.nextNode())) todo.push(tn);
    todo.forEach(function (n) { var k = norm(n.nodeValue); if (k && D[k]) { var m = n.nodeValue.match(/^\s*/)[0], e = n.nodeValue.match(/\s*$/)[0]; n.nodeValue = m + D[k] + e; } });
    document.querySelectorAll("[aria-label], [alt], [placeholder], [title]").forEach(function (el) { ["aria-label", "alt", "placeholder", "title"].forEach(function (a) { var v = el.getAttribute(a); if (v && D[norm(v)]) el.setAttribute(a, D[norm(v)]); }); });
    /* labels inside drawings: centre them in their pill, since Arabic runs the other way */
    document.querySelectorAll("svg:not(.il) text").forEach(function (t) { var r = t.previousElementSibling; while (r && r.tagName !== "rect") r = r.previousElementSibling; if (!r) return; t.setAttribute("x", +r.getAttribute("x") + r.getAttribute("width") / 2); t.setAttribute("text-anchor", "middle"); t.setAttribute("direction", "rtl"); });
    document.title = document.title.split(" · ").map(function (p) { return D[p] || p; }).join(" · ");
  }
  function themeLabel() {
    var dark = document.documentElement.dataset.theme === "dark", l = dark ? "Light mode" : "Dark mode";
    document.querySelectorAll("[data-theme-tgl]").forEach(function (b) { b.setAttribute("aria-pressed", dark); b.setAttribute("aria-label", AR && window.MJ_AR ? MJ_AR[l] : l); });
  }
  themeLabel();
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-theme-tgl]")) {
      var r = document.documentElement, dark = r.dataset.theme !== "dark";
      r.classList.add("theme-swap"); if (dark) r.dataset.theme = "dark"; else delete r.dataset.theme;
      try { localStorage.setItem("mj-theme", dark ? "dark" : "light"); } catch (x) {}
      themeLabel(); setTimeout(function () { r.classList.remove("theme-swap"); }, 500);
    }
    if (e.target.closest("[data-lang]")) {
      try { localStorage.setItem("mj-lang", AR ? "en" : "ar"); } catch (x) {}
      location.href = location.pathname + location.search.replace(/[?&]lang=(ar|en)/, "").replace(/^&/, "?") + location.hash;
    }
  });

  /* ---------- behaviour ---------- */
  var hdr = document.getElementById('hdr');
  var dds = document.querySelectorAll('.dd');
  function closeDD(except) { dds.forEach(function (d) { if (d !== except) { d.classList.remove('open'); d.querySelector('button').setAttribute('aria-expanded', 'false'); } }); }
  dds.forEach(function (d) {
    var b = d.querySelector('button'), t;
    function open() { closeDD(d); d.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    b.addEventListener('click', function () { d.classList.contains('open') ? closeDD() : open(); });
    d.addEventListener('mouseenter', function () { if (matchMedia('(hover:hover)').matches) { clearTimeout(t); t = setTimeout(open, 80); } });
    d.addEventListener('mouseleave', function () { clearTimeout(t); t = setTimeout(function () { if (!d.contains(document.activeElement)) closeDD(); }, 220); });
    d.addEventListener('focusout', function (e) { if (!d.contains(e.relatedTarget)) closeDD(); });
    d.addEventListener('keydown', function (e) {
      var items = [].slice.call(d.querySelectorAll('.pop a')), i = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); if (!d.classList.contains('open')) open(); (items[i + 1] || items[0]).focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); (items[i - 1] || items[items.length - 1]).focus(); }
    });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.dd')) closeDD(); });

  /* dialogs (phone menu, sales drawer) with focus handling */
  var lastFocus;
  function openDlg(el, opener) {
    lastFocus = opener || document.activeElement;
    el.classList.add('open'); el.setAttribute('aria-hidden', 'false'); body.style.overflow = 'hidden';
    if (opener) opener.setAttribute('aria-expanded', 'true');
    [60, 320].forEach(function (t) { setTimeout(function () { var f = el.querySelector('input') || el.querySelector('.icon-btn'); if (f && el.classList.contains('open') && !el.contains(document.activeElement)) f.focus(); }, t); });
  }
  function closeDlg(el) {
    el.classList.remove('open'); el.setAttribute('aria-hidden', 'true'); body.style.overflow = '';
    document.querySelectorAll('[aria-controls="' + el.id + '"]').forEach(function (b) { if (b.hasAttribute('aria-expanded')) b.setAttribute('aria-expanded', 'false'); });
    if (lastFocus) lastFocus.focus();
  }
  function trap(el) {
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeDlg(el); return; }
      if (e.key !== 'Tab') return;
      var f = [].slice.call(el.querySelectorAll('a[href], button:not([disabled]), input, select, textarea')).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
    el.querySelectorAll('[data-close]').forEach(function (c) { c.addEventListener('click', function () { closeDlg(el); }); });
  }
  var sheet = document.getElementById('sheet'), sales = document.getElementById('sales');
  trap(sheet); trap(sales);
  document.querySelector('.menu-btn').addEventListener('click', function () { openDlg(sheet, this); });
  MJ.openSales = function (opener) { if (sheet.classList.contains('open')) closeDlg(sheet); openDlg(sales, opener); };
  document.addEventListener('click', function (e) { var t = e.target.closest('[data-sales], .fab'); if (t) { e.preventDefault(); MJ.openSales(t); } });
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; var o = document.activeElement && document.activeElement.closest('.dd.open'); closeDD(); if (o) o.querySelector('button').focus(); });

  /* form validation (inline, on submit and on blur after first error) */
  var form = sales.querySelector('form');
  function check(f) {
    var ok = true;
    f.querySelectorAll('[data-req]').forEach(function (fd) {
      var v = fd.querySelector('input').value.trim(), bad = fd.dataset.req === 'phone' ? !/^5\d{8}$/.test(v.replace(/\s/g, '')) : v.length < 2;
      fd.classList.toggle('err', bad); fd.querySelector('input').setAttribute('aria-invalid', bad);
      if (bad && ok) { fd.querySelector('input').focus(); ok = false; }
    });
    return ok;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!check(form)) return;
    sales.querySelector('[data-form]').hidden = true; sales.querySelector('[data-done]').hidden = false;
  });
  MJ.check = check;

  /* header shadow + fab tuck on the home hero */
  var hero = document.querySelector('[data-hero]'), fab = document.querySelector('.fab');
  function onScroll() {
    hdr.classList.toggle('scrolled', scrollY > 8);
    var endCta = document.querySelector(".cta-x"), er = endCta && endCta.getBoundingClientRect();
    fab.classList.toggle("tucked", (hero && hero.getBoundingClientRect().bottom > innerHeight * 0.6) || !!(er && er.top < innerHeight * 0.9 && er.bottom > 0));
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* accordions */
  document.querySelectorAll('.acc-item > button').forEach(function (b, k) {
    var item = b.parentElement, panel = item.querySelector('.acc-panel');
    if (!panel.id) panel.id = 'acc-' + k;
    b.setAttribute('aria-controls', panel.id); b.setAttribute('aria-expanded', item.classList.contains('open'));
    b.addEventListener('click', function () { var o = item.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
  });

  /* reveal + counters */
  function count(el) {
    var to = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), pre = el.dataset.pre || '', suf = el.dataset.suf || '';
    if (RM) { el.textContent = pre + to.toFixed(dec) + suf; return; }
    var t0 = performance.now();
    (function s(t) { var p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 3); el.textContent = pre + (to * e).toFixed(dec) + suf; if (p < 1) requestAnimationFrame(s); })(t0);
  }
  MJ.observe = function (root) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        e.target.querySelectorAll('[data-count]').forEach(count);
        if (e.target.dataset.count) count(e.target);
        io.unobserve(e.target);
      });
    }, { threshold: 0.2 });
    (root || document).querySelectorAll('.rv, .anim, [data-count]').forEach(function (el) { io.observe(el); });
  };

  /* ---------- live-site motion ---------- */
  var root = document.documentElement;

  /* Hero scroll progress (--hv-p), header that tucks away reading down, pinned hero hidden once far behind */
  (function () {
    var raf = 0, lastY = scrollY, upD = 0, downD = 0, pin = document.querySelector('.pin');
    function update() {
      raf = 0;
      var y = scrollY, dy = y - lastY; lastY = y;
      var menu = sheet.classList.contains('open') || sales.classList.contains('open') || !!document.querySelector('.dd.open');
      root.classList.toggle('hv-menu', menu);
      var hh0 = pin ? pin.offsetHeight * .8 : 160;
      if (dy < 0) { upD -= dy; downD = 0; } else if (dy > 0) { downD += dy; upD = 0; }
      root.classList.toggle('hv-over', !!document.querySelector('.heroL') && y < (pin ? pin.offsetHeight - 70 : 0));
      if (!pin) return;
      var hh = pin.offsetHeight, p = Math.min(1, Math.max(0, y / hh));
      root.style.setProperty('--hv-p', RM ? '0' : p.toFixed(4));
      root.classList.toggle('hv-past', y > hh * 1.6);
    }
    function queue() { if (!raf) raf = requestAnimationFrame(update); }
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    queue();
  })();

  /* Reveals, as on the live site: each element is held at its first frame by a paused Web Animation and
     played when it scrolls into view; it resets once it drops fully below the screen, so it plays again. */
  function reveals() {
    if (!Element.prototype.animate || RM) return;
    var EASE = 'cubic-bezier(.16,1,.3,1)';
    var K = {
      mask: [{ opacity: 0, transform: 'translateY(56px)', clipPath: 'inset(0 0 100% 0)' }, { opacity: 1, transform: 'none', clipPath: 'inset(-25% -6% -35% -6%)' }],
      up: [{ opacity: 0, transform: 'translateY(32px)' }, { opacity: 1, transform: 'none' }],
      rise: [{ opacity: 0, transform: 'translateY(96px) scale(.965)' }, { opacity: 1, transform: 'none' }],
      curtain: [{ clipPath: 'inset(100% 0 0 0)', transform: 'translateY(60px)' }, { clipPath: 'inset(-30% -30% -30% -30%)', transform: 'none' }],
      pop: [{ opacity: 0, transform: 'translateY(40px) scale(.92)' }, { opacity: 1, transform: 'none' }],
      line: [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
      fade: [{ opacity: 0 }, { opacity: 1 }],
      side: [{ opacity: 0, transform: AR ? "translateX(48px)" : "translateX(-48px)" }, { opacity: 1, transform: "none" }]
    };
    var S = 'main > section:not(.pin) ';
    // [selector, keyframes, duration, delay, stagger, pseudo-element]
    var RULES = [
      [S + ':is(h1, h2)', 'mask', 1300, 0, 0],
      [S + '.sec-head :is(p, .lead, .sample)', 'up', 1100, 180, 0],
      ['.steps-row > li', 'rise', 1400, 120, 180],
      ['.steps-row .step-n', 'up', 900, 520, 120],
      ['.steps-line', 'line', 1800, 300, 0],
      ['.hv-panel', 'curtain', 1500, 100, 150],
      ['.hv-panel-n', 'up', 1100, 650, 150],
      ['.stat-x', 'up', 1200, 160, 150],
      ['.stat-x', 'line', 1600, 120, 150, '::before'],
      ['.item', 'up', 1000, 120, 90],
      ['.item', 'line', 1500, 120, 90, '::before'],
      ['.quote-x', 'rise', 1300, 120, 160],
      ['.quote-x', 'line', 1500, 120, 160, '::before'],
      ['.clients-x > li', 'up', 900, 120, 80],
      ['.cta-x p', 'up', 1100, 260, 0],
      ['.cta-x .btn-row', 'pop', 1100, 420, 0],
      [S + ':is(.zoom, .portal, .browser, .docs, .cal, .form-card)', 'curtain', 1600, 80, 120],
      [S + ':is(.pstep, .bda > *, .who > *, .team > *, .route > li, .related > a)', 'rise', 1300, 100, 140],
      [S + ':is(.ticks li, .chan li, .chan-list > *, .acc-item, .next-x li, .know-x > *)', 'up', 900, 160, 70],
      [S + '.rv:not(.item):not(.stat-x):not(.quote-x)', 'up', 1000, 120, 80],
      ['.phero:not(.home) :is(h1)', 'mask', 1400, 150, 0],
      ['.phero:not(.home) :is(.crumbs, .badge, .eyebrow, h1 ~ p, .btn-row, .chips-row)', 'up', 1200, 380, 80],
      ['.phero:not(.home) .phero-art', 'curtain', 1600, 250, 0],
      [".adv-head .lead", "up", 1100, 180, 0],
      [".feat-copy .lead", "up", 1100, 180, 0],
      [".listed > span", "up", 900, 260, 0],
      [".listed li", "up", 900, 340, 70],
      [".ota-mock", "fade", 1400, 150, 0],
      [".ota-toast", "pop", 1000, 900, 0],
      [".nx-t", "up", 800, 60, 80],
      [".clients-ppl li", "up", 1000, 120, 110],
      [":is(.adv-go, .feat-copy .btn, .cta-x .btn)", "pop", 1100, 420, 0],
      ['.foot-grid > *', 'up', 1000, 0, 90]
    ];
    var seen = new WeakMap();
    var io = new IntersectionObserver(function (entries) {
      var batch = {};
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        (seen.get(en.target) || []).forEach(function (rec) {
          if (rec.anim.playState !== 'paused' || rec.anim.currentTime > 0) return;
          var r = RULES[rec.i]; batch[rec.i] = batch[rec.i] || 0;
          rec.anim.effect.updateTiming({ delay: r[3] + r[4] * batch[rec.i]++ });
          rec.anim.play();
        });
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });
    var away = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting || !en.rootBounds || en.boundingClientRect.top < en.rootBounds.bottom) return;
        (seen.get(en.target) || []).forEach(function (rec) { rec.anim.pause(); rec.anim.currentTime = 0; });
      });
    }, { threshold: 0 });
    RULES.forEach(function (r, i) {
      document.querySelectorAll(r[0]).forEach(function (el) {
        if (el.closest('#sales, #sheet')) return;
        var opts = { duration: r[2], easing: EASE, fill: 'both' };
        if (r[5]) opts.pseudoElement = r[5];
        var a = el.animate(K[r[1]], opts); a.pause();
        var list = seen.get(el); if (!list) { list = []; seen.set(el, list); }
        list.push({ i: i, anim: a });
        if (el.getBoundingClientRect().bottom < 0) a.finish();
        io.observe(el); away.observe(el);
      });
    });
    MJ.revealRules = RULES.length;
  }

  /* Home: the brand intro plays on every open, as on the live site */
  if (page === 'home' && root.classList.contains('hv-intro')) setTimeout(function () { var i = document.getElementById('hv-intro'); if (i) i.remove(); }, 2700);

  MJ.ready = function (fn) { MJ._ready = fn; };
  document.addEventListener('DOMContentLoaded', function () {
    MJ.observe();
    reveals();
    body.classList.add('ready');
    if (MJ._ready) MJ._ready();
  });
})();

/* round 19: one background rhythm on every page, and how the header arrives */
(function () {
  var root = document.documentElement;
  /* arriving from another MyJurneez page: the header stays put (the page transition carries it);
     arriving from outside: it drops in, as on the home page */
  var inSite = false;
  try { inSite = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch (e) {}
  if (!inSite && !root.classList.contains('hv-intro') && !matchMedia('(prefers-reduced-motion: reduce)').matches) root.classList.add('hv-arrive');
  /* light sections alternate warm cream and sand; dark sections are all deep teal */
  var DARK = /(^|\s)(heroL|adv|nums|cta-x|feat-ota|bg-dark|bg-ink|bg-orchid)(\s|$)/;
  var main = document.querySelector('main'); if (!main) return;
  var n = 0;
  [].forEach.call(main.children, function (s) {
    if (s.tagName !== 'SECTION') return;
    if (DARK.test(s.className)) { s.dataset.tone = 'd'; n = 0; return; }
    if (s.hasAttribute('data-tone')) { n = s.dataset.tone === 'a' ? 1 : 0; return; }
    s.dataset.tone = n % 2 ? 'b' : 'a'; n++;
  });
})();
