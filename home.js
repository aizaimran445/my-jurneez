/* Shared home blocks: numbers, client stories, closing CTA. Filled into [data-block] placeholders. */
(function () {
  var I = window.MJ.icon;
  var artAdvisory =
    '<svg viewBox="0 0 400 200" aria-hidden="true">' +
    '<g stroke="rgba(255,255,255,.07)">' + [40, 80, 120, 160].map(function (y) { return '<path d="M0 ' + y + 'H400"/>'; }).join('') + [60, 120, 180, 240, 300, 360].map(function (x) { return '<path d="M' + x + ' 0V200"/>'; }).join('') + '</g>' +
    [[70, 60], [110, 130], [150, 50], [200, 150], [250, 70], [300, 120], [90, 165], [330, 45]].map(function (p, k) { return '<circle class="pp" style="--k:' + k + '" cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="#79beb0" opacity=".7"/>'; }).join('') +
    '<path class="ln" d="M20 170C90 160 120 140 170 120S260 70 380 40" fill="none" stroke="#dcaf5d" stroke-width="3" stroke-linecap="round"/>' +
    '<g class="pp" style="--k:6"><circle cx="190" cy="100" r="14" fill="#dcaf5d"/><path d="M190 92v6l4 3" stroke="#0b3630" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>' +
    '<g class="pp" style="--k:8"><rect x="226" y="120" width="132" height="30" rx="8" fill="#fff"/><text x="240" y="140" font-family="Almarai" font-weight="700" font-size="12" fill="#10594f">Top guests: families</text></g>' +
    '<g class="pp" style="--k:9"><rect x="36" y="22" width="120" height="30" rx="8" fill="#fff"/><text x="50" y="42" font-family="Almarai" font-weight="700" font-size="12" fill="#10594f">Fix first: photos</text></g></svg>';
  var artManage =
    '<svg viewBox="0 0 400 200" aria-hidden="true"><rect x="40" y="28" width="196" height="148" rx="12" fill="#fff" stroke="#e5e8ea"/>' +
    '<rect x="40" y="28" width="196" height="30" rx="12" fill="#edf8f5"/><text x="56" y="48" font-family="Almarai" font-weight="700" font-size="12" fill="#10594f">This month</text>' +
    (function () { var s = ''; for (var r = 0; r < 4; r++) for (var c = 0; c < 7; c++) { var k = r * 7 + c, on = [1, 2, 3, 5, 6, 8, 9, 10, 12, 13, 15, 16, 17, 19, 20, 22, 23, 24, 26, 27].indexOf(k) > -1; s += '<rect class="' + (on ? 'pp' : '') + '" style="--k:' + (k * 0.25).toFixed(2) + '" x="' + (52 + c * 26) + '" y="' + (68 + r * 26) + '" width="20" height="20" rx="5" fill="' + (on ? '#167c6f' : '#f5f6f6') + '"/>'; } return s; })() +
    '<g class="pp" style="--k:6"><rect x="252" y="46" width="124" height="44" rx="12" fill="#fff" stroke="#e5e8ea"/><circle cx="272" cy="68" r="9" fill="#eddff4"/><text x="288" y="65" font-family="Almarai" font-weight="700" font-size="11" fill="#14191b">Guest message</text><text x="288" y="80" font-family="Almarai" font-size="10" fill="#167c6f">Answered in 2 min</text></g>' +
    '<g class="pp" style="--k:8"><rect x="252" y="104" width="124" height="44" rx="12" fill="#fff" stroke="#e5e8ea"/><circle cx="272" cy="126" r="9" fill="#f7e9c8"/><text x="288" y="123" font-family="Almarai" font-weight="700" font-size="11" fill="#14191b">Payout sent</text><text x="288" y="138" font-family="Almarai" font-size="10" fill="#825b18">5th of the month</text></g></svg>';
  var artPlatform =
    '<svg viewBox="0 0 400 200" aria-hidden="true"><rect x="50" y="20" width="300" height="190" rx="12" fill="#fff" stroke="#e5e8ea"/><rect x="50" y="20" width="300" height="26" rx="12" fill="#f5f6f6"/>' +
    '<circle cx="66" cy="33" r="3.5" fill="#a8b1b6"/><circle cx="78" cy="33" r="3.5" fill="#a8b1b6"/><rect x="100" y="27" width="150" height="12" rx="6" fill="#fff"/><text x="110" y="37" font-family="Almarai" font-size="8.5" fill="#32393c">myjurneez.com/stays</text>' +
    [0, 1, 2].map(function (i) { return '<g class="pp" style="--k:' + (i + 1) + '"><rect x="' + (66 + i * 92) + '" y="58" width="80" height="58" rx="8" fill="' + ['#d3ede6', '#eddff4', '#f7e9c8'][i] + '"/><rect x="' + (66 + i * 92) + '" y="122" width="62" height="8" rx="4" fill="#32393c" opacity=".8"/><rect x="' + (66 + i * 92) + '" y="136" width="40" height="7" rx="3.5" fill="#a8b1b6"/></g>'; }).join('') +
    '<g class="pp" style="--k:5"><rect x="248" y="150" width="86" height="32" rx="10" fill="#167c6f"/><text x="262" y="170" font-family="Almarai" font-weight="700" font-size="11" fill="#fff">Book direct</text></g></svg>';

  var blocks = {
    services: function () {
      return '<section class="sec" id="services" aria-labelledby="svc-t"><div class="wrap">' +
        '<div class="sec-head"><span class="eyebrow">Our services</span><h2 class="h1" id="svc-t">Three services. One team.</h2></div>' +
        '<div class="svc3">' +
          '<a class="card svc feat anim" href="/services/expert-advisory"><div class="svc-art">' + artAdvisory + '</div><div class="svc-body"><span class="badge">Our edge</span><h3 class="h2">Expert advisory</h3><p>We research your market, find your guests and build your business plan. Then we help you carry it out.</p><div class="pts"><span>Market research</span><span>Guest profile</span><span>Business plan</span></div><span class="more">Learn more ' + I('arrow') + '</span></div></a>' +
          '<a class="card svc anim" href="/services/rental-management"><div class="svc-art">' + artManage + '</div><div class="svc-body"><h3 class="h2">Rental management</h3><p>Listings, prices, guests, check-in and payouts. Before, during and after every stay.</p><div class="pts"><span>24/7 guest care</span><span>Pricing</span><span>Owner Portal</span></div><span class="more">Learn more ' + I('arrow') + '</span></div></a>' +
          '<a class="card svc anim" href="/book"><div class="svc-art">' + artPlatform + '</div><div class="svc-body"><h3 class="h2">Booking platform</h3><p>Our own site, MyJurneez.com, where guests book your apartment directly.</p><div class="pts"><span>Direct bookings</span><span>Company stays</span></div><span class="more">Learn more ' + I('arrow') + '</span></div></a>' +
        '</div></div></section>';
    },
    numbers: function () {
      return '<section class="sec" aria-labelledby="num-t"><div class="wrap">' +
        '<div class="row-between sec-head" style="max-width:none"><div style="display:flex;flex-direction:column;gap:12px;max-width:640px"><span class="eyebrow">Our numbers</span><h2 class="h1" id="num-t">Results owners can see.</h2></div><span class="sample">Sample figures until launch</span></div>' +
        '<div class="nums">' +
          '<div class="stat occ rv"><div class="k">Average occupancy</div><div class="occ-bars"><div><span>Our apartments</span><b data-count="68" data-suf="%">0%</b><i style="--w:68%"></i></div><div class="avg"><span>Riyadh average</span><b data-count="42" data-suf="%">0%</b><i style="--w:42%"></i></div></div><p class="caption">Riyadh average: AirDNA, 10,019 listings, Nov 2025 to Oct 2026.</p></div>' +
          '<div class="stat rv" style="--d:.08s"><span class="ic-tile">' + I('building') + '</span><div class="v" data-count="12">0</div><div class="k">Live listings in Riyadh</div></div>' +
          '<div class="stat rv" style="--d:.16s"><span class="ic-tile gold">' + I('wallet') + '</span><div class="v" data-count="1.2" data-dec="1" data-pre="SAR " data-suf="M">SAR 0M</div><div class="k">Earned for our owners</div></div>' +
          '<div class="stat rv" style="--d:.24s"><span class="ic-tile orchid">' + I('globe') + '</span><div class="v" data-count="5">0</div><div class="k">Booking channels, one calendar</div></div>' +
        '</div></div></section>';
    },
    voices: function () {
      var q = [
        ['They showed me who books in my area and what to fix first. Occupancy followed.', 'Building owner', 'Al Malqa'],
        ['I bring the building. They bring the guests, the team and the reports.', 'Apartment owner', 'Hittin'],
        ['We had no idea how to start. Now it runs without us.', 'Hotel operator', 'Diplomatic Quarter']
      ];
      return '<section class="sec bg-g50" aria-labelledby="voi-t"><div class="wrap">' +
        '<div class="sec-head"><span class="eyebrow">Our clients</span><h2 class="h1" id="voi-t">Owners who trust us.</h2></div>' +
        '<ul class="clients rv" aria-label="Clients"><li><b>Brzeen</b><span>Boutique hotel, Diplomatic Quarter</span></li><li><b>Al Qirawan</b><span>Furnished building</span></li><li><b>Private owners</b><span>Apartments across Riyadh</span></li></ul>' +
        '<div class="quotes">' + q.map(function (x, i) {
          return '<figure class="card quote rv" style="--d:' + (i * 0.08) + 's"><div class="stars" aria-hidden="true">' + I('star') + I('star') + I('star') + I('star') + I('star') + '</div><blockquote>' + x[0] + '</blockquote><figcaption><span class="av" aria-hidden="true">' + x[1][0] + '</span><span><b>' + x[1] + '</b><span class="caption">' + x[2] + '</span></span></figcaption></figure>';
        }).join('') + '</div><p class="sample" style="margin-top:20px">Sample quotes until real ones are approved</p></div></section>';
    },
    cta: function () {
      return '<section class="sec bg-dark cta on-dark" aria-labelledby="cta-t"><div class="wrap"><div class="cta-in">' +
        '<div><h2 class="display" id="cta-t">Bring us your building.</h2><p class="lead muted" style="margin-top:12px">We will tell you what it can earn, and how.</p></div>' +
        '<div class="btn-row"><button class="btn btn-light" type="button" data-sales>Talk to our sales team ' + I('arrow', 'arrow') + '</button><a class="btn btn-tertiary" href="/services/expert-advisory">How expert advisory works</a></div>' +
        '</div></div></section>';
    }
  };
  document.querySelectorAll('[data-block]').forEach(function (el) { el.outerHTML = blocks[el.dataset.block](); });

  /* hero video: smaller file on small screens; paused under reduced motion */
  var v = document.querySelector('video[data-src]');
  if (v) {
    v.muted = true;
    v.src = innerWidth < 900 ? v.dataset.srcSm : v.dataset.src;
    if (!window.MJ.reduced) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  }
})();
