/* ============================================
   QANDALUS PAGES — inner pages ported 1:1 from the approved prototype:
   category pages, gift packages, gift builder, product page content
   (accordions, lifestyle story, category quote, "perfect with"),
   shipping calculator + returns policy modals, toast.
   Data comes from qandalus-data.js (generated from the prototype).
   Routing (on the home page): /?qh=shop | brand:<b> | cat:<gid> | gift:<n> | builder | story | contact
   ============================================ */
(function () {
  var D = window.QH_DATA; if (!D) return;
  var CFG = window.QH_CFG || {};
  // per-store product-id map (demo store vs qandalus.com) — pick by the store id the theme is running on
  (function () {
    var sidStore = String(CFG.storeId || (window.salla && salla.config && salla.config.get && (salla.config.get('store') || {}).id) || '');
    var m = D.SALLA_BY_STORE && D.SALLA_BY_STORE[sidStore];
    if (m) { D.SALLA = m; for (var k in D.P) { D.P[k].sid = m[k] || null; } }
  })();
  var ar = (document.documentElement.lang || '').indexOf('ar') === 0 || document.documentElement.dir === 'rtl';
  var lang = ar ? 'ar' : 'en';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function T(o) { return o == null ? '' : (typeof o === 'object' ? (o[lang] != null ? o[lang] : (o.en || '')) : o); }
  function L(p, k) { return p ? (p[k + '_' + lang] || p[k + '_en'] || '') : ''; }
  function asset(p) { return (CFG.base || '') + p; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  var RS = '<i class="sicon-sar" aria-label="' + (ar ? 'ريال' : 'SAR') + '"></i>';
  function rs(str) { return String(str == null ? '' : str).replace(/\u20C1/g, RS); }
  function SAR(n) { n = Math.round(n * 100) / 100; return (ar ? n.toLocaleString('ar-EG') : n.toLocaleString('en')) + ' ' + RS; }
  function sid(key) { return (D.P[key] && D.P[key].sid) || D.SALLA[key]; }
  function keyOf(id) { id = String(id); for (var k in D.SALLA) if (String(D.SALLA[k]) === id && k !== 'saff5') return k; return null; }
  function slugOf(key) { var n = (D.P[key] && D.P[key].en) || key; return String(n).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'product'; }
  /* Salla product URLs need a slug segment: /<slug>/p<id> (a bare /p<id> answers 410 on qandalus.com) */
  function purl(key) { return (CFG.store || '') + '/' + slugOf(key) + '/p' + sid(key); }
  function shopUrl(q) { return (CFG.home || '/') + (q ? '?qh=' + encodeURIComponent(q) : ''); }
  function catUrl(gid) { return shopUrl('cat:' + gid); }
  function giftUrl(i) { return shopUrl('gift:' + (i + 1)); }
  function homeUrl(anchor) { return (CFG.home || '/') + (anchor || ''); }
  function catOf(key) { for (var g in D.GRIDS) if (D.GRIDS[g].indexOf(key) > -1) return g; if (key === 'saff5' || key === 'saff20') return 'grid-thaj-gold'; return null; }
  function extraIds(gid) { var ex = (D.EXTRA || {})[String(CFG.storeId || '')] || {}; return gid && ex[gid] ? ex[gid] : []; }
  function idsOf(keys, gid) { return '[' + keys.map(sid).filter(Boolean).concat(extraIds(gid)).join(',') + ']'; }
  function liveCount(keys, gid) { return keys.filter(sid).length + extraIds(gid).length; }
  function catId(gid) { var c = CFG.cats || {}; return gid && c[gid] ? String(c[gid]) : ''; }
  function list(keys, extra, gid) {
    if (catId(gid)) return '<salla-products-list class="qh-list" source="categories" source-value="[' + catId(gid) + ']" ' + (extra || '') + '></salla-products-list>';
    if (!liveCount(keys, gid)) return '<p class="nothing">' + (ar ? 'هذه المنتجات في الطريق — قريبًا في المتجر.' : 'These products are on their way — in the shop soon.') + '</p>';
    return '<salla-products-list class="qh-list" source="selected" source-value="' + idsOf(keys, gid) + '" ' + (extra || '') + '></salla-products-list>';
  }
  function backBtn() { return '<a class="backbtn" href="javascript:history.length>1?history.back():location.assign(\'' + homeUrl() + '\')">' + (ar ? '→ رجوع' : '← Back') + '</a>'; }
  function crumb(parts) { return '<div class="crumb"><a class="backbtn" href="' + homeUrl() + '" data-qh="back">' + (ar ? '→ رجوع' : '← Back') + '</a>' + parts.map(function (p, i) { return (i ? ' / ' : '') + (p[1] ? '<a href="' + p[1] + '">' + p[0] + '</a>' : '<span>' + p[0] + '</span>'); }).join('') + '</div>'; }
  function catTint(gid) {
    if (gid.indexOf('loxa') > -1 || gid === 'grid-region-granada') return 'linear-gradient(180deg, color-mix(in srgb, var(--sky) 20%, var(--paper)) 0%, var(--paper) 420px)';
    if (gid === 'grid-nyra') return 'linear-gradient(180deg, color-mix(in srgb, var(--sand) 26%, var(--paper)) 0%, var(--paper) 420px)';
    if (gid === 'grid-region-mancha' || gid === 'grid-thaj-gold') return 'linear-gradient(180deg, #FAF3E2 0%, var(--paper) 420px)';
    return 'linear-gradient(180deg, #FBF6EC 0%, var(--paper) 420px)';
  }
  function thumb(key) { var p = D.P[key]; var f = D.FILLH[key] || .9; var z = Math.max(.8, Math.min(1.9, .8 / f)); return '<img src="' + asset(p.img) + '" alt="" style="--tz:' + z.toFixed(2) + '">'; }

  /* ---------- toast ---------- */
  var toastEl, toastTimer;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2400);
  }

  /* ---------- cart (Salla) ---------- */
  function optionDefaults(id) {
    var P = null; try { P = salla.product.getDetails(id, ['options']); } catch (e) { P = null; }
    if (!P || !P.then) return Promise.resolve(null);
    return P.then(function (r) {
      var o = ((r && r.data) || r || {}).options || [], out = {}, any = false;
      o.forEach(function (op) {
        var d = op.details || op.values || []; if (!d.length) return;
        var pick = null, i;
        for (i = 0; i < d.length && !pick; i++) if (d[i].is_default || d[i].is_selected) pick = d[i];
        for (i = 0; i < d.length && !pick; i++) if (!d[i].is_out) pick = d[i];
        pick = pick || d[0]; out[op.id] = pick.id; any = true;
      });
      return any ? out : null;
    }, function () { return null; });
  }
  function addMany(items, note) { // items: [{key, qty}]
    if (!window.salla || !salla.cart) { toast(ar ? 'السلة غير جاهزة' : 'Basket not ready'); return; }
    var i = 0, fails = 0;
    function done() {
      if (fails && fails === items.length) { toast(ar ? 'تعذّرت الإضافة — المنتجات غير متوفرة حاليًا' : 'Could not add — the products are currently unavailable'); return; }
      if (fails) toast(ar ? 'أُضيف ' + (items.length - fails) + ' من ' + items.length + ' — الباقي غير متوفر حاليًا' : (items.length - fails) + ' of ' + items.length + ' added — the rest are currently unavailable');
      else toast(T(D.I18N.t_added));
      try { salla.event.dispatch('cart::open'); } catch (e) {}
    }
    function next() {
      if (i >= items.length) { done(); return; }
      var it = items[i++], id = sid(it.key);
      if (!id) { fails++; next(); return; }
      optionDefaults(id).then(function (opts) {
        var payload = { id: id, quantity: it.qty || 1 };
        if (opts) payload.options = opts;
        if (note && i === 1) payload.notes = note;
        var p; try { p = salla.cart.addItem(payload); } catch (e) { p = null; }
        if (p && p.then) p.then(next, function () { fails++; next(); }); else next();
      });
    }
    next();
  }

  /* ---------- modals: shipping calculator & returns policy (prototype-exact) ---------- */
  var ov, modal, inner;
  function ensureModal() {
    if (modal) return;
    var host = document.createElement('div'); host.className = 'qh' + (ar ? ' qh--ar' : '');
    host.innerHTML = '<div class="pmodal-ov" id="qh-pmov"></div><aside class="pmodal" id="qh-pmodal" role="dialog" aria-modal="true"><button class="pclose" aria-label="Close">×</button><div class="inner" id="qh-pmodal-inner"></div></aside>';
    document.body.appendChild(host);
    ov = $('#qh-pmov'); modal = $('#qh-pmodal'); inner = $('#qh-pmodal-inner');
    ov.addEventListener('click', closeModal); $('.pclose', modal).addEventListener('click', closeModal);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
  }
  function openModal(html) { ensureModal(); inner.innerHTML = rs(html); ov.classList.add('open'); modal.classList.add('open'); }
  function closeModal() { if (!modal) return; ov.classList.remove('open'); modal.classList.remove('open'); }
  function closeBtn() { return '<div class="mrow"><button class="btn outline" data-qh="close">' + (ar ? 'إغلاق' : 'Close') + '</button></div>'; }
  function openReturnsInfo() {
    var rows = ar
      ? ['الاسترجاع يتم خلال يومين من استلام الطلبية.', 'عدم فتح أكثر من عبوة، ويجب أن تكون باقي العبوات بحالتها الأصلية.', 'تكلفة شحن المرتجع على العميل.', 'بعد استلام المرتجع وفحصه يتم تحويل المبلغ لحساب العميل في مدة أقصاها 10 أيام.']
      : ['Returns are accepted within two days of receiving the order.', 'No more than one package may be opened; all remaining items must be in their original condition.', 'Return shipping costs are borne by the customer.', "Once the return is received and inspected, the amount is refunded to the customer's account within a maximum of 10 days."];
    openModal('<div class="pinfo" style="grid-column:1/-1"><div class="mmeta"><span>' + (ar ? 'السياسات' : 'Policies') + '</span></div>' +
      '<h3>' + (ar ? 'سياسة الاستبدال والاسترجاع' : 'Exchange & return policy') + '</h3>' +
      '<ol style="margin:10px 0 4px; padding-inline-start:20px; display:grid; gap:10px; font-size:14.5px; line-height:1.7; color:var(--ink2)">' + rows.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ol>' + closeBtn() + '</div>');
  }
  function shipCost(zi, kg) { var z = D.SHIPZONES[zi]; return z.base + Math.max(0, kg - z.inc) * z.per; }
  function calcShip() {
    var sel = $('#qh-shipzone'), kgEl = $('#qh-shipkg'); if (!sel || !kgEl) return;
    var c = D.COUNTRIES[+sel.value], z = D.SHIPZONES[c.zone];
    var w = Math.max(1, Math.round(+kgEl.value || 1)); kgEl.value = w;
    var extra = Math.max(0, w - z.inc), cost = shipCost(c.zone, w);
    $('#qh-shipout').innerHTML = SAR(cost);
    $('#qh-shipnote').textContent = ar
      ? (z.base + ' ⃁ لأول ' + z.inc + ' كجم' + (extra > 0 ? ' + ' + extra + ' كجم إضافي × ' + z.per + ' ⃁' : '') + (z.cod ? ' · الدفع عند الاستلام متاح' : ''))
      : (z.base + ' ⃁ first ' + z.inc + ' kg' + (extra > 0 ? ' + ' + extra + ' extra kg × ' + z.per + ' ⃁' : '') + (z.cod ? ' · cash on delivery available' : ''));
    // prices are charged in Saudi riyals; show the approximate local amount for Gulf destinations
    var approx = (c.rate && c.rate !== 1) ? ' · ' + (ar ? 'تقريبًا ' : 'approx. ') + (cost * c.rate).toFixed(2) + ' ' + (ar ? c.symAr : c.symEn) : '';
    $('#qh-shipnote').innerHTML = rs($('#qh-shipnote').textContent) + approx;
  }
  function openShipInfo() {
    var opts = D.COUNTRIES.map(function (c, i) { return '<option value="' + i + '">' + c[lang] + '</option>'; }).join('');
    var fld = 'padding:10px 12px; border:1px solid var(--line); border-radius:10px; background:var(--card); color:var(--ink); color-scheme:light; font:inherit';
    openModal(rs('<div class="pinfo" style="grid-column:1/-1"><div class="mmeta"><span>' + (ar ? 'الشحن' : 'Shipping') + '</span></div>' +
      '<h3>' + (ar ? 'حاسبة الشحن' : 'Shipping calculator') + '</h3>' +
      '<div style="display:flex; gap:12px; flex-wrap:wrap; align-items:flex-end; margin:14px 0 6px">' +
      '<label style="display:grid; gap:6px; font-size:13px">' + (ar ? 'الوجهة' : 'Destination') + '<select id="qh-shipzone" style="' + fld + '">' + opts + '</select></label>' +
      '<label style="display:grid; gap:6px; font-size:13px">' + (ar ? 'الوزن (كجم)' : 'Weight (kg)') + '<input id="qh-shipkg" type="number" min="1" step="1" value="3" style="width:90px; ' + fld + '; font-variant-numeric:tabular-nums"></label>' +
      '<div style="display:grid; gap:6px"><span style="font-size:13px">' + (ar ? 'تكلفة الشحن' : 'Shipping cost') + '</span><strong id="qh-shipout" style="font-size:26px; line-height:1; font-variant-numeric:tabular-nums"></strong></div></div>' +
      '<p class="mstory" id="qh-shipnote" style="margin-top:4px"></p>' +
      '<p class="mstory" style="font-size:12.5px; opacity:.8; border-top:1px solid var(--line); padding-top:12px; margin-top:14px">' +
      (ar ? '<b>السعودية</b> — عبر سمسا: 30 ⃁ لأول 15 كجم، ثم 2.3 ⃁ لكل كجم إضافي · الدفع عند الاستلام متاح<br><b>الإمارات · الكويت · البحرين</b> — 51 ⃁ لأول 3 كجم، ثم 10.5 ⃁ لكل كجم إضافي<br><b>قطر · عُمان</b> — 79 ⃁ لأول 3 كجم، ثم 22 ⃁ لكل كجم إضافي'
        : '<b>Saudi Arabia</b> — SMSA: 30 ⃁ first 15 kg, then 2.30 ⃁ per extra kg · cash on delivery available<br><b>UAE · Kuwait · Bahrain</b> — 51 ⃁ first 3 kg, then 10.50 ⃁ per extra kg<br><b>Qatar · Oman</b> — 79 ⃁ first 3 kg, then 22 ⃁ per extra kg') + '</p>' + closeBtn() + '</div>'));
    $('#qh-shipzone').addEventListener('change', calcShip); $('#qh-shipkg').addEventListener('input', calcShip); calcShip();
  }
  window.openShipInfo = openShipInfo; window.openReturnsInfo = openReturnsInfo;

  /* ---------- delegated clicks ---------- */
  /* ---------- live stock: a gift set with a sold-out product sends the visitor to "create your own gift";
     sold-out rows are locked in the builder. Stock comes from the store on every visit, so sets reopen by themselves. ---------- */
  var STOCK = null, stockWait = [];
  function isOut(key) { return !!STOCK && STOCK[key === 'saff5' ? 'saffron' : key] === false; }
  function giftOut(g) { return g ? g.items.filter(isOut) : []; }
  function pname(k) { var p = D.P[k] || {}; return ar ? p.ar : p.en; }
  function setStock(map) { STOCK = map; var w = stockWait; stockWait = []; w.forEach(function (f) { try { f(); } catch (e) {} }); applyStock(); }
  function whenStock(fn) { // run fn once stock is known, or after 4 s without it
    if (STOCK) { fn(); return; }
    var ran = false, go = function () { if (ran) return; ran = true; fn(); };
    stockWait.push(go); setTimeout(go, 4000);
  }
  function loadStock() {
    var CK = 'qh_stock_' + (CFG.storeId || '') + '_v1';
    try { var c = JSON.parse(sessionStorage.getItem(CK) || 'null'); if (c && c.map && Date.now() - c.ts < 10 * 60e3) setStock(c.map); } catch (e) {}
    if (!window.salla || !salla.product || !salla.product.fetch) return;
    var keys = Object.keys(D.P).filter(function (k) { return k !== 'saff5' && sid(k); });
    var ids = keys.map(sid);
    var p; try { p = salla.product.fetch({ source: 'selected', source_value: ids }); } catch (e) { p = null; }
    if (!p || !p.then) return;
    p.then(function (r) {
      var list = (r && r.data) || [], seen = {}, whole = !(r && r.cursor && r.cursor.next);
      list.forEach(function (x) { seen[String(x.id)] = !(x.is_available === false || x.is_out_of_stock === true || x.status === 'out'); });
      if (!list.length) return;
      var map = {};
      keys.forEach(function (k) {
        var id = String(sid(k));
        if (id in seen) map[k] = seen[id]; else if (whole) map[k] = false; // not returned at all = hidden or removed
      });
      try { sessionStorage.setItem(CK, JSON.stringify({ ts: Date.now(), map: map })); } catch (e) {}
      setStock(map);
    }, function () {});
  }
  function applyStock() {
    if (!STOCK) return;
    // home page gift cards
    $$('.gcard[data-gift]').forEach(function (c) {
      var g = D.GIFTS[+c.getAttribute('data-gift') - 1]; if (!g) return;
      var out = giftOut(g).length > 0, was = c.classList.contains('is-out');
      if (out === was) return;
      var meta = $('.gmeta span', c);
      if (out) {
        c.classList.add('is-out');
        if (!c.getAttribute('data-href0')) c.setAttribute('data-href0', c.getAttribute('href'));
        c.setAttribute('href', shopUrl('builder'));
        if (meta) { c.setAttribute('data-meta0', meta.innerHTML); meta.textContent = ar ? 'كوّن هديتك بنفسك ←' : 'Create your own gift →'; }
        var b = document.createElement('div'); b.className = 'gout'; b.textContent = ar ? 'غير متوفرة حاليًا' : 'Unavailable for now';
        c.insertBefore(b, c.firstChild);
      } else {
        c.classList.remove('is-out');
        if (c.getAttribute('data-href0')) c.setAttribute('href', c.getAttribute('data-href0'));
        if (meta && c.getAttribute('data-meta0')) meta.innerHTML = c.getAttribute('data-meta0');
        var o = $('.gout', c); if (o) o.parentNode.removeChild(o);
      }
    });
    // an open gift page or the builder: redraw with the stock applied
    if (curQ.indexOf('gift:') === 0) {
      var gg = D.GIFTS[+curQ.slice(5) - 1];
      if (gg && (giftOut(gg).length > 0) !== !!$('#qh-view .giftout')) route(true);
    } else if (curQ === 'builder' && bRoot) {
      var ch = false; for (var k in builderSel) if (isOut(k)) { delete builderSel[k]; ch = true; }
      var nOut = Object.keys(D.P).filter(function (x) { return x !== 'saff5' && isOut(x); }).length;
      if (ch || nOut !== $$('.ditem.is-out', bRoot).length) renderBuilder(bRoot, true);
      if (ch) toast(ar ? 'أُزيلت المنتجات التي نفدت من هديتك' : 'Sold-out products were removed from your gift');
    }
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-qh]') : null; if (!el) return;
    var a = el.getAttribute('data-qh');
    if (a === 'ship') { e.preventDefault(); openShipInfo(); }
    else if (a === 'returns') { e.preventDefault(); openReturnsInfo(); }
    else if (a === 'close') { e.preventDefault(); closeModal(); }
    else if (a === 'soon') { e.preventDefault(); toast(ar ? 'روابط التواصل تصل مع الإطلاق' : 'Social links arrive with the launch'); }
    else if (a === 'back') { e.preventDefault(); goBack(el.getAttribute('href')); }
    else if (a.indexOf('addgift:') === 0) {
      e.preventDefault(); var g = D.GIFTS[+a.split(':')[1]]; if (!g) return;
      whenStock(function () {
        if (giftOut(g).length) { toast(ar ? 'بعض منتجات هذه المجموعة نفدت — كوّن هديتك بنفسك' : 'Some products in this set are sold out — create your own gift'); route(true); return; }
        addMany(g.items.map(function (k) { return { key: k, qty: 1 }; }));
      });
    }
    else if (a === 'addpairs') { e.preventDefault(); whenStock(function () { addMany(D.PAIRS.filter(function (k) { return !isOut(k); }).map(function (k) { return { key: k, qty: 1 }; })); }); }
  });

  /* ---------- category page ---------- */
  function renderCategory(gid, root) {
    var cm = D.CATMETA[gid], keys = D.GRIDS[gid]; if (!cm || !keys) return false;
    var h = ar ? cm.h_ar : cm.h_en, p = ar ? cm.p_ar : cm.p_en;
    root.innerHTML = crumb([[T(D.I18N.crumb_home), homeUrl()], [h]]) +
      '<div class="secthead" style="margin-top:10px"><h2 style="font-size:var(--t-h2)">' + h + '</h2><div class="count">' + (catId(gid) ? '' : liveCount(keys, gid) + ' ' + (ar ? 'منتجات' : 'products')) + '</div></div>' +
      '<p style="max-width:62ch;color:var(--ink2)">' + p + '</p>' +
      '<div class="pgrid-host" style="margin-top:var(--sp-block)">' + list(keys, '', gid) + '</div>';
    var sec = root.closest('.qh-view') || root; sec.style.background = catTint(gid);
    document.title = h + ' — Qandalus';
    return true;
  }

  /* ---------- gift package page ---------- */
  function giftTotal(g) { return g.items.reduce(function (s, k) { return s + D.P[k].price; }, 0); }
  function renderGift(i, root) {
    var g = D.GIFTS[i]; if (!g) return false;
    var name = ar ? g.ar : g.en, tag = ar ? g.tag_ar : g.tag_en, out = giftOut(g);
    root.innerHTML = crumb([[T(D.I18N.crumb_home), homeUrl()], [T(D.I18N.nav_gifts), homeUrl('#gifts')], [name]]) +
      '<div class="secthead" style="margin-top:10px"><div><div class="eyebrow">' + T(D.I18N.gift_eyebrow) + '</div><h2 style="font-size:var(--t-h2)">' + name + '</h2></div><div class="count">' + g.items.length + ' ' + (ar ? 'منتجات' : 'products') + (ar ? ' — ' : ' · ') + SAR(giftTotal(g)) + '</div></div>' +
      '<p style="max-width:64ch;color:var(--ink2)">' + tag + ' ' + (ar ? 'كل قطعة تُختار من الكتالوج الفعلي — ما تراه هو ما يصل.' : 'Every piece is drawn from the live catalogue — what you see is exactly what arrives.') + '</p>' +
      (out.length ? '<div class="giftout" role="status"><b>' + (ar ? 'هذه المجموعة غير متوفرة حاليًا' : 'This set is unavailable for now') + '</b><span>' + (ar ? 'نفدت كمية: ' : 'Sold out: ') + out.map(pname).join(ar ? '، ' : ', ') + (ar ? '. يمكنك تكوين هديتك من المنتجات المتوفرة.' : '. You can create your own gift from what is in stock.') + '</span><a class="btn clay" href="' + shopUrl('builder') + '">' + (ar ? 'كوّن هديتك بنفسك' : 'Create your own gift') + '</a></div>' : '') +
      '<div class="pgrid-host" style="margin-top:var(--sp-block)">' + list(g.items) + '</div>' +
      '<div style="display:flex; gap:12px; margin-top:var(--sp-block); flex-wrap:wrap; align-items:center">' +
      (out.length ? '<a class="btn clay" href="' + shopUrl('builder') + '">' + (ar ? 'كوّن هديتك بنفسك' : 'Create your own gift') + '</a>'
        : '<button class="btn clay" data-qh="addgift:' + i + '">' + (ar ? 'أضف المجموعة كاملة — ' : 'Add the whole gift · ') + SAR(giftTotal(g)) + '</button>' +
          '<a class="btn outline" href="' + shopUrl('builder') + '">' + (ar ? 'أو كوّن هديتك بنفسك' : 'Or build your own gift') + '</a>') + '</div>' +
      '<p class="small" style="margin-top:12px">' + (ar ? 'خيارات التغليف والبطاقات تُؤكد عند الطلب.' : 'Wrapping and card options are confirmed at checkout.') + '</p>';
    document.title = name + ' — Qandalus';
    return true;
  }

  /* ---------- gift builder ---------- */
  var builderSel = {};
  function bTotal() { var s = 0; for (var k in builderSel) s += D.P[k].price * builderSel[k]; return s; }
  function bAdd(k, d) { if (isOut(k)) return; builderSel[k] = Math.max(0, (builderSel[k] || 0) + d); if (!builderSel[k]) delete builderSel[k]; renderBuilder(bRoot, true); }
  var bRoot;
  function renderBuilder(root, keepScroll) {
    bRoot = root;
    var note = $('#qh-gnote') ? $('#qh-gnote').value : '';
    var groups = [[ar ? 'لوكسا' : 'Loxa', ['l250', 'loxa500', 'fh500', 'envero', 'tin25', 'gal5', 'loxa25']],
      [ar ? 'ثاج' : 'Thaj', ['saffron', 'saff20', 'rose', 'lav', 'figjam', 'viojam', 'apricot', 'redfruit', 'bluejam', 'rosejam', 'tomato', 'arti', 'figs', 'cordoba', 'antequera', 'malaga', 'loja', 'andalus', 'toledo', 'cadiz']],
      [ar ? 'نيرا' : 'Nyra', ['nyra']]];
    var rows = groups.map(function (gr) {
      return '<h3 class="subhead" style="margin-top:26px">' + gr[0] + '</h3>' + gr[1].filter(function (k) { return D.P[k]; }).map(function (k) {
        var p = D.P[k], q = builderSel[k] || 0;
        if (isOut(k)) return '<div class="ditem is-out"><div class="di">' + thumb(k) + '</div><div class="dn">' + (ar ? p.ar : p.en) + '<div style="color:var(--ink2);font-size:12px">' + SAR(p.price) + '</div></div><span class="dout">' + (ar ? 'نفدت الكمية' : 'Sold out') + '</span></div>';
        return '<div class="ditem"><div class="di">' + thumb(k) + '</div><div class="dn">' + (ar ? p.ar : p.en) + '<div style="color:var(--ink2);font-size:12px">' + SAR(p.price) + '</div></div>' +
          '<div class="bqty"><button type="button" aria-label="remove one" data-b="' + k + '|-1">−</button><span>' + q + '</span><button type="button" aria-label="add one" data-b="' + k + '|1">+</button></div></div>';
      }).join('');
    }).join('');
    var n = 0; for (var k in builderSel) n += builderSel[k];
    var sel = Object.keys(builderSel);
    root.innerHTML = crumb([[T(D.I18N.crumb_home), homeUrl()], [T(D.I18N.nav_gifts), homeUrl('#gifts')], [ar ? 'كوّن هديتك' : 'Build your gift']]) +
      '<div class="secthead" style="margin-top:10px"><div><div class="eyebrow">' + T(D.I18N.gift_eyebrow) + '</div><h2 style="font-size:var(--t-h2)">' + (ar ? 'كوّن هديتك بنفسك' : 'Create your own gift') + '</h2></div></div>' +
      '<p style="max-width:62ch;color:var(--ink2)">' + (ar ? 'اختر ما تحب من الكتالوج، وشاهد المجموع يكبر. التغليف والبطاقات تُؤكد عند الطلب.' : 'Pick anything you love from the catalogue and watch the total as you go. Wrapping and cards are confirmed at checkout.') + '</p>' +
      '<div style="max-width:640px">' + rows + '</div>' +
      '<div style="max-width:640px; margin-top:var(--sp-gap)"><label style="display:block;font-weight:600;margin-bottom:8px">' + (ar ? 'رسالة الهدية — تُطبع على البطاقة' : 'Gift message — printed on the card') + '</label><textarea id="qh-gnote" rows="3" style="width:100%;border:1px solid var(--line);border-radius:12px;padding:12px;font:inherit;background:var(--card);color:var(--ink)">' + esc(note) + '</textarea></div>' +
      (n ? '<div class="pairs" style="max-width:640px; margin-top:var(--sp-block)"><h2 style="font-size:20px; margin-bottom:12px">' + (ar ? 'هديتك المخصصة' : 'Your custom gift') + '</h2>' + sel.map(function (k) { var p = D.P[k]; return '<div class="ditem"><div class="di">' + thumb(k) + '</div><div class="dn">' + (ar ? p.ar : p.en) + ' × ' + builderSel[k] + '</div><div class="dp">' + SAR(p.price * builderSel[k]) + '</div></div>'; }).join('') + '</div>' : '') +
      '<div class="qh-bbar" style="position:sticky; bottom:0; background:var(--paper); border-top:1px solid var(--line); padding:14px 0; margin-top:20px; display:flex; gap:14px; align-items:center; flex-wrap:wrap; z-index:5">' +
      '<span style="font-weight:600; font-size:17px">' + (ar ? 'هديتك: ' : 'Your gift: ') + n + ' ' + (ar ? 'قطعة · ' : 'items · ') + SAR(bTotal()) + '</span>' +
      '<button class="btn clay" id="qh-bcommit" ' + (n ? '' : 'disabled style="opacity:.5" ') + '>' + (ar ? 'أضف هديتي إلى السلة' : 'Add my gift to the basket') + '</button></div>';
    $$('[data-b]', root).forEach(function (b) { b.addEventListener('click', function () { var a = b.getAttribute('data-b').split('|'); bAdd(a[0], +a[1]); }); });
    var c = $('#qh-bcommit'); if (c) c.addEventListener('click', function () {
      var items = Object.keys(builderSel).map(function (k) { return { key: k, qty: builderSel[k] }; });
      var nt = ($('#qh-gnote') || {}).value || '';
      addMany(items, nt.trim() ? ((ar ? 'رسالة الهدية: ' : 'Gift message: ') + nt.trim()) : '');
      builderSel = {}; renderBuilder(root, true);
    });
    if (!keepScroll) document.title = (ar ? 'كوّن هديتك' : 'Build your gift') + ' — Qandalus';
    return true;
  }

  /* ---------- product page content ---------- */
  function poster(vidKey) { var f = String(D.VIDS[vidKey] || '').split('/').pop().replace(/\.mp4$/, ''); return f ? ' poster="' + asset('images/qandalus/posters/' + f + '.jpg') + '"' : ''; }
  function lifeHTML(key) {
    var Lf = D.LIFE[key]; if (!Lf) return '';
    return '<section class="lstory">' + Lf.map(function (b) {
      if (b.t === 'full') return '<figure class="lfull rv"><img loading="lazy" src="' + asset(D.MEDIA[b.img]) + '" alt=""><figcaption class="lcap">' + T(b.cap) + '</figcaption></figure>';
      if (b.t === 'film') return '<figure class="lfilm rv"><video muted loop playsinline autoplay preload="metadata"' + poster(b.vid) + ' src="' + asset(D.VIDS[b.vid]) + '"></video>' + (b.cap ? '<figcaption class="lcap">' + T(b.cap) + '</figcaption>' : '') + '</figure>';
      if (b.t === 'vfilm') return '<div class="lsplit rv"><video class="vvid limgv" muted loop playsinline autoplay preload="metadata"' + poster(b.vid) + ' src="' + asset(D.VIDS[b.vid]) + '"></video><div class="ltxt"><div class="lkick">' + T(b.kick) + '</div><p class="lline">' + T(b.line) + '</p></div></div>';
      return '<div class="lsplit rv' + (b.flip ? ' flip' : '') + '"><img class="limg" loading="lazy" src="' + asset(D.MEDIA[b.img]) + '" alt=""><div class="ltxt"><div class="lkick">' + T(b.kick) + '</div><p class="lline">' + T(b.line) + '</p></div></div>';
    }).join('') + '</section>';
  }
  function descSections(el) {
    if (!el) return [];
    var secs = [], cur = null, intro = [];
    var strip = function (h) { return String(h || '').replace(/<[^>]+>|&nbsp;|\s/g, ''); };
    Array.prototype.slice.call(el.children).forEach(function (n) {
      if (/^H[1-4]$/.test(n.tagName)) { var t = n.textContent.trim(); if (!t) return; cur = [t, '']; secs.push(cur); }
      else if (cur) cur[1] += n.outerHTML; else intro.push(n.outerHTML);
    });
    if (!secs.length) return [];
    if (strip(intro.join(''))) secs.unshift([ar ? 'الوصف' : 'Description', intro.join('')]);
    return secs.filter(function (x) { return strip(x[1]); });
  }
  function accordionHTML(key, p, gid, mer, descHTML) {
    var isLoxaOil = gid === 'grid-loxa-ev' || gid === 'grid-loxa-early';
    var origin = L(p, 'origin'), story = L(p, 'story'), size = L(p, 'size');
    var rows = [];
    var merchant = !!(mer && mer.length >= 2);
    if (merchant) mer.forEach(function (m) { rows.push([m[0], m[1]]); });
    else if (!key && descHTML) rows.push([ar ? 'الوصف' : 'Description', descHTML]);
    if (!merchant && key) {
    var dtsrc = D.DT[key] || p.dt || null;
    var dtl = dtsrc ? dtsrc[lang] : null;
    if (dtl) dtl.forEach(function (sec) {
      if (sec[0] === 'Delivery' || sec[0] === 'الشحن') return;
      var title = sec[0] === 'Pack & delivery' ? 'Pack' : (sec[0] === 'التعبئة والشحن' ? 'التعبئة' : sec[0]);
      var body, val = sec[1];
      if (Array.isArray(val) && sec[2] !== 'nut') val = val.filter(function (x) { return String(x).indexOf('SMSA') < 0 && String(x).indexOf('سمسا') < 0; });
      if (sec[2] === 'nut') body = '<div class="nutg">' + val.map(function (n) { return '<div class="nutc"><b>' + n[1] + '</b>' + n[0] + '</div>'; }).join('') + '</div>' + (sec[3] ? '<div class="nutnote">' + sec[3] + '</div>' : '');
      else if (Array.isArray(val)) body = '<ul>' + val.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
      else body = '<p>' + val + '</p>';
      body = body.replace(/data-mimg="([A-Z_0-9]+)"/g, function (m, k) { return 'src="' + asset(D.MEDIA[k] || '') + '"'; });
      rows.push([title, body]);
    });
    if (story) rows.unshift([ar ? 'الوصف' : 'Description', '<p>' + story + '</p>']);
    if (key === 'loxa500') rows.push([T(D.I18N.d3h), '<p>' + T(D.I18N.d3p) + '</p>']);
    }
    if (key) rows.push([ar ? 'التفاصيل' : 'Details',
      '<div class="specs"><table>' +
      '<tr><td>' + (ar ? 'العلامة' : 'Brand') + '</td><td>' + (gid && gid.indexOf('loxa') > -1 ? 'Loxa 1958' : gid === 'grid-nyra' ? 'Nyra' : 'Thaj') + '</td></tr>' +
      '<tr><td>' + T(D.I18N.s_origin) + '</td><td>' + origin + '</td></tr>' +
      (p.acid_en ? '<tr><td>' + (ar ? 'الحموضة' : 'Acidity') + '</td><td>' + L(p, 'acid') + '</td></tr>' : '') +
      (size ? '<tr><td>' + T(D.I18N.s_vol) + '</td><td>' + size + '</td></tr>' : '') +
      (isLoxaOil ? '<tr><td>' + T(D.I18N.s_cert) + '</td><td>' + (ar ? 'شهادة المنشأ المحمي بونينتي دي غرناطة · سابور غرناطة' : 'D.O.P. Poniente de Granada · Sabor Granada') + '</td></tr>' : '') +
      '</table></div>']);
    rows.push([ar ? 'الشحن' : 'Shipment', '<p>' + T(D.I18N.delivery).replace(/onclick="openShipInfo\(\)"/g, 'data-qh="ship"') + '</p>']);
    rows.push([ar ? 'الدفع' : 'Payment', '<div class="paypills" style="margin-top:0"><span class="paypill">mada</span><span class="paypill">Apple Pay</span><span class="paypill">Visa</span><span class="paypill">Mastercard</span><span class="paypill">STC Pay</span><span class="paypill">' + T(D.I18N.cod) + '</span></div>']);
    return rs('<div class="dsecs">' + rows.map(function (r, i) { return '<details class="dsec"' + (i === 0 ? ' open' : '') + '><summary>' + r[0] + '</summary><div class="dbody">' + r[1] + '</div></details>'; }).join('') + '</div>');
  }
  function renderPDP(pid) {
    var key = keyOf(pid);
    var descEl = $('#qh-desc'), descHTML = descEl ? descEl.innerHTML : '', mer = descSections(descEl);
    if (!key) {
      var acc0 = $('#qh-acc'); if (acc0 && (mer.length >= 2 || descHTML)) acc0.innerHTML = accordionHTML(null, {}, null, mer, descHTML);
      // store-only products can borrow a prototype product's lifestyle story (films + stills)
      var alias = ((D.LIFE_ALIAS || {})[String(CFG.storeId || '')] || {})[String(pid)];
      if (alias && D.LIFE[alias]) { var lf = $('#qh-life'); if (lf) { lf.innerHTML = lifeHTML(alias); if (window.qhRefresh) window.qhRefresh(); if (window.qhWatchVideos) setTimeout(window.qhWatchVideos, 50); } }
      return;
    }
    var p = D.P[key], gid = catOf(key), cm = D.CATMETA[gid] || { h_en: '', h_ar: '', p_en: '', p_ar: '' };
    var catName = ar ? cm.h_ar : cm.h_en;
    var root = $('#qh-pdp'); if (!root) return;
    root.style.setProperty('--pa', D.PDP_THEME[key] || '#556038');
    var set = function (id, html) { var el = $(id); if (el) el.innerHTML = html; };
    set('#qh-crumb', crumb([[T(D.I18N.crumb_home), homeUrl()], [catName, catUrl(gid)], [ar ? p.ar : p.en]]));
    set('#qh-eyebrow', catName);
    if (!ar) { var h1 = root.querySelector('h1'); if (h1) h1.textContent = p.en; document.title = p.en + ' — Qandalus'; var st = $('#qh-stage-img'); if (st) st.alt = p.en; }
    // stage photo: transparent PNGs get .alpha (no blend); opaque photos multiply onto the stage like the prototype
    var stImg = $('#qh-stage-img'); if (stImg) { stImg.classList.toggle('alpha', !!p.alpha); stImg.style.setProperty('--bfix', p.bfix || 1); }
    var size = L(p, 'size'); set('#qh-size', size ? '<span class="sizechip">' + size + '</span>' : '');
    var sh = L(p, 'desc'); set('#qh-short', sh ? '<p class="pshort">' + sh + '</p>' : '');
    // size options (saffron 5 g / 20 g are separate products in the store)
    var variants = p.variants || (key === 'saffron' || key === 'saff20' ? [['saffron', '5 g', '5 جم'], ['saff20', '20 g', '20 جم']] : null);
    if (variants) variants = variants.filter(function (v) { return sid(v[0] === 'saff5' ? 'saffron' : v[0]); });
    if (variants && variants.length > 1) set('#qh-opts', '<div class="opts">' + variants.map(function (v) { var k = v[0] === 'saff5' ? 'saffron' : v[0]; return '<a class="opt' + (k === key ? ' sel' : '') + '" href="' + purl(k) + '">' + (ar ? v[2] : v[1]) + '</a>'; }).join('') + '</div>');
    set('#qh-acc', accordionHTML(key, p, gid, mer, descHTML));
    set('#qh-life', lifeHTML(key));
    // Loxa 500 gallery thumbs (photo / lifestyle / film) — matches the prototype's pg()
    if (key === 'loxa500') {
      var gal = root.querySelector('.gal'), stage = $('#pstage'), pw = stage && stage.querySelector('.pwrap'), img0 = $('#qh-stage-img');
      if (gal && pw && img0 && !gal.querySelector('.thumbs')) {
        var src0 = img0.getAttribute('src') || '';
        var G = ['<img' + (p.alpha ? ' class="alpha"' : '') + ' id="qh-stage-img" src="' + esc(src0) + '" alt="' + esc(p.en) + '" style="--bfix:' + (p.bfix || 1) + '"><div class="gsh"></div>',
                 '<img class="cover" src="' + asset(D.MEDIA.HERO) + '" alt="">',
                 '<video autoplay muted loop playsinline preload="metadata"' + poster('VIDH') + ' src="' + asset(D.VIDS.VIDH) + '"></video>'];
        var th = document.createElement('div'); th.className = 'thumbs';
        th.innerHTML = '<button type="button" class="active"><img src="' + esc(src0) + '" alt="" aria-hidden="true"></button>' +
          '<button type="button"><img src="' + asset(D.MEDIA.HERO) + '" alt="" aria-hidden="true" style="mix-blend-mode:normal;max-height:56px;border-radius:6px"></button>' +
          '<button type="button"><span class="vid">' + (ar ? 'الفيلم' : 'The film') + '<br>0:21</span></button>';
        gal.appendChild(th);
        $$('button', th).forEach(function (b, i) {
          b.addEventListener('click', function () {
            pw.innerHTML = G[i]; pw.style.transform = ''; stage.classList.toggle('media', i > 0);
            $$('button', th).forEach(function (x) { x.classList.remove('active'); }); b.classList.add('active');
            if (window.qhRefresh) window.qhRefresh();
          });
        });
      }
    }
    set('#qh-quote', '<section class="pstory rv"><p class="pquote">' + (ar ? cm.p_ar : cm.p_en) + '</p><svg class="tdivider" style="margin:22px auto 0; color:var(--pa,var(--olive)); opacity:.35" viewBox="0 0 220 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 8 C22 2 36 12 54 7 S90 3 108 8 144 12 162 6 202 4 216 9"/></svg></section>');
    var rec = D.RECPOOL[gid], recIds = rec ? rec.ids.filter(function (r) { return r !== key; }).slice(0, 4) : [];
    if (recIds.length) set('#qh-pairs', '<div class="pairs rv"><div class="phead"><div><h2>' + (ar ? 'يليق به' : 'Perfect with') + '</h2><div style="font-size:13px;color:var(--ink2)">' + (ar ? rec.lead_ar : rec.lead_en) + '</div></div></div>' + list(recIds) + '</div>');
    root.classList.add('qh-ready');
    if (window.qhRefresh) window.qhRefresh();
    if (window.qhWatchVideos) setTimeout(window.qhWatchVideos, 50);
  }

  /* ---------- shop router (/products?qh=...) ---------- */
  /* ---------- shop (brand chooser), brand pages, contact ---------- */
  function renderShop(root) {
    var TX = CFG.txt || {};
    function tag(k, dflt) { return TX['qh_shop_tag_' + k + '_' + (ar ? 'ar' : 'en')] || dflt; }
    function pimg(k, dflt) { return TX['qh_shop_img_' + k] || asset('images/qandalus/' + dflt); }
    var panels = [['loxa', 'Loxa', tag('loxa', ar ? 'زيت زيتون بكر ممتاز من غرناطة — منذ 1958، وحصري لدينا في الشرق الأوسط.' : 'Extra virgin olive oil from Granada — since 1958, exclusive to us in the Middle East.'), 'linear-gradient(170deg,#A9C6D9 0%,#C6D9E6 100%)', '#1c2a35', pimg('loxa', 'bp_loxa.webp')],
      ['thaj', 'Thaj', tag('thaj', ar ? 'مؤونتنا الإسبانية الخاصة — زعفران ومربيات ومحفوظات من مدن الأندلس.' : 'Our own Spanish pantry — saffron, jams and preserves from the towns of Al-Andalus.'), 'linear-gradient(170deg,#F8EEDA 0%,#F3E2C4 100%)', 'var(--ink)', pimg('thaj', 'bp_thaj.webp')],
      ['nyra', 'Nyra', tag('nyra', ar ? 'زيت الزيتون الإسباني البكر لكل يوم — سخيّ وصادق.' : 'Everyday Spanish virgin olive oil — generous and honest.'), 'linear-gradient(170deg,#C7AE8C 0%,#D9C4A6 100%)', '#3a3122', pimg('nyra', 'bp_nyra.webp')]];
    root.innerHTML = crumb([[T(D.I18N.crumb_home), homeUrl()], [ar ? 'المتجر' : 'Shop']]) +
      '<div class="secthead" style="margin-top:10px"><div><div class="eyebrow">' + (ar ? 'المتجر' : 'Shop') + '</div><h2 style="font-size:clamp(26px,3.6vw,44px)">' + (ar ? 'ثلاثة أركان ومائدة واحدة' : 'Three worlds, one table') + '</h2></div></div>' +
      '<p style="color:var(--ink2); max-width:52ch; margin-top:-10px">' + (ar ? 'اختر العلامة التي تود استكشافها — فكل علامةٍ ركنٌ من إسبانيا بطابعه.' : 'Choose the house you want to explore — each is a corner of Spain with its own character.') + '</p>' +
      '<div class="shopgrid">' + panels.map(function (b, i) {
        return '<a class="bpanel rv rvs" style="--d:' + (i * .1) + 's; background:' + b[3] + '; color:' + b[4] + '" href="' + shopUrl('brand:' + b[0]) + '"><div class="bpname">' + b[1] + '</div><div class="bptag">' + b[2] + '</div><div class="bpimg"><img class="alpha" loading="lazy" src="' + b[5] + '" alt="' + b[1] + '"></div><span class="bpcta">' + (ar ? 'استكشف' : 'Explore') + ' <span class="arr">→</span></span></a>';
      }).join('') + '</div>';
    document.title = (ar ? 'المتجر' : 'Shop') + ' — Qandalus';
    return true;
  }
  var BRANDS = {
    loxa: { name: 'Loxa <span style="font-size:.6em">1958</span>', title: 'Loxa 1958', grids: ['grid-loxa-ev', 'grid-loxa-early'], tint: 'grid-loxa-ev',
      tag: { ar: 'زجاجة الدار. زيت زيتون بكر ممتاز من لوخا، غرناطة — بشهادة المنشأ المحمي بونينتي دي غرناطة، وحصريًا لدينا في الشرق الأوسط.', en: 'The house bottle. Extra virgin olive oil from Loja, Granada — D.O.P. Poniente de Granada, exclusive to us in the Middle East.' } },
    thaj: { name: 'Thaj', title: 'Thaj', grids: ['grid-thaj-gold', 'grid-thaj-jams', 'grid-thaj-pres', 'grid-thaj-pick', 'grid-thaj-tap'], tint: 'grid-thaj-jams',
      tag: { ar: 'مؤونتنا الإسبانية — زعفران لا مانتشا، ومربيات غرناطة التي تصنعها عائلة واحدة منذ 1949، وماء الورد الأندلسي، ومحفوظات تحمل أسماء مدن الأندلس.', en: 'Our own Spanish pantry — La Mancha saffron, Granada jams made by one family since 1949, Andalusian rose water, and preserves named after the towns of Al-Andalus.' } },
    nyra: { name: 'Nyra', title: 'Nyra', grids: ['grid-nyra'], tint: 'grid-nyra',
      tag: { ar: 'صادق وسخيّ — علامتنا للمطبخ اليومي. زجاجة واحدة، مهمة واحدة: زيت إسباني لكل يوم. يُقدَّم حاليًا بكرتون مؤونة من 15 قارورة.', en: 'Generous and honest — our own label for the working kitchen. One bottle, one job: Spanish oil for every day. Currently sold as a 15-bottle pantry carton.' } }
  };
  function renderBrand(b, root) {
    var B = BRANDS[b]; if (!B) return false;
    root.innerHTML = crumb([[T(D.I18N.crumb_home), homeUrl()], [ar ? 'المتجر' : 'Shop', shopUrl('shop')], [B.title]]) +
      '<div class="brandhead"><div class="chapname">' + B.name + '</div><p class="chaptag">' + T(B.tag) + '</p></div>' +
      B.grids.map(function (gid) {
        var cm = D.CATMETA[gid], keys = D.GRIDS[gid] || []; if (!cm) return '';
        var h = (ar ? cm.h_ar : cm.h_en).split(' · ').pop();
        return '<section class="brandsec"><h3 class="subhead"><a href="' + catUrl(gid) + '">' + h + '</a><a class="more" href="' + catUrl(gid) + '">' + (ar ? 'عرض الكل' : 'View all') + '</a></h3><div class="pgrid-host">' + list(keys, '', gid) + '</div></section>';
      }).join('');
    var sec = root.closest('.qh-view') || root; sec.style.background = catTint(B.tint);
    document.title = B.title + ' — Qandalus';
    return true;
  }
  function renderContact(root) {
    var TX = CFG.txt || {};
    var phone = TX.qh_phone || '012 644 7777', wa = (TX.qh_whatsapp || '966556236262').replace(/[^0-9]/g, ''), email = TX.qh_email || 'info@qandalus.com';
    var waShown = wa.indexOf('966') === 0 ? '+966 ' + wa.slice(3).replace(/^(\d{2})(\d{3})(\d{4})$/, '$1 $2 $3') : '+' + wa;
    var cards = [
      [ar ? 'المكتب' : 'Office', '<a href="tel:' + phone.replace(/\s+/g, '') + '" dir="ltr">' + phone + '</a>', ar ? 'مؤسسة قطاف الأندلس للمواد الغذائية' : 'Qataf Al-Andalus Foodstuffs Est.'],
      [ar ? 'واتساب' : 'WhatsApp', '<a href="https://wa.me/' + wa + '" target="_blank" rel="noopener" dir="ltr">' + waShown + '</a>', ar ? 'للطلبات والاستفسارات السريعة' : 'Orders and quick questions'],
      [ar ? 'البريد' : 'Email', '<a href="mailto:' + email + '">' + email + '</a>', ar ? 'الشركات والضيافة والهدايا' : 'Corporate, hospitality and gifting']];
    root.innerHTML = crumb([[T(D.I18N.crumb_home), homeUrl()], [ar ? 'تواصل معنا' : 'Contact']]) +
      '<div class="secthead" style="margin-top:10px"><div><div class="eyebrow">' + (ar ? 'الدار' : 'The house') + '</div><h2 style="font-size:var(--t-h2)">' + (ar ? 'تواصل معنا' : 'Get in touch') + '</h2></div></div>' +
      '<p style="max-width:62ch;color:var(--ink2)">' + (ar ? 'يسعدنا أن نسمع منك — عن طلب، أو هدية، أو شراكة.' : 'We’d love to hear from you — about an order, a gift, or a partnership.') + '</p>' +
      '<div class="contactgrid">' + cards.map(function (c) { return '<div class="ccard"><div class="ck">' + c[0] + '</div>' + c[1] + '<p>' + c[2] + '</p></div>'; }).join('') + '</div>' +
      '<div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:var(--sp-block)"><a class="btn outline" href="#" data-qh="ship">' + (ar ? 'حاسبة الشحن' : 'Shipping calculator') + '</a><a class="btn outline" href="#" data-qh="returns">' + (ar ? 'سياسة الاسترجاع' : 'Returns policy') + '</a></div>';
    document.title = (ar ? 'تواصل معنا' : 'Contact') + ' — Qandalus';
    return true;
  }

  /* ---------- router: ?qh=shop | brand:<b> | cat:<gid> | gift:<n> | builder | story | contact (hosted on the home page) ---------- */
  var curQ = '';
  function route(rerun) {
    var view = $('#qh-view'); if (!view) return;
    var q = (new URLSearchParams(location.search).get('qh') || '').trim(); if (!q) return;
    curQ = q;
    var shop = $('#qh-shop'), story = $('#qh-story');
    view.innerHTML = '';
    var root = document.createElement('div'); root.className = 'wrap qh-root';
    var ok = false;
    if (q.indexOf('cat:') === 0) ok = renderCategory(q.slice(4), root);
    else if (q.indexOf('gift:') === 0) ok = renderGift(+q.slice(5) - 1, root);
    else if (q.indexOf('brand:') === 0) ok = renderBrand(q.slice(6), root);
    else if (q === 'builder') ok = renderBuilder(root);
    else if (q === 'shop') ok = renderShop(root);
    else if (q === 'contact') ok = renderContact(root);
    else if (q === 'story') { if (story) { story.hidden = false; if (shop) shop.hidden = true; document.documentElement.classList.add('qh-routed'); document.title = (ar ? 'قصتنا' : 'Our story') + ' — Qandalus'; if (!rerun) window.scrollTo(0, 0); if (window.qhRefresh) window.qhRefresh(); } return; }
    if (!ok) return;
    if (shop) shop.hidden = true;
    view.appendChild(root); view.hidden = false;
    document.documentElement.classList.add('qh-routed');
    if (!rerun) window.scrollTo(0, 0);
    if (window.qhRefresh) window.qhRefresh();
  }

  /* ---------- live price on option change (single / carton) ---------- */
  var priceBound = false;
  function bindPrice() {
    if (priceBound || !window.salla || !salla.product || !salla.product.event || !salla.product.event.onPriceUpdated) return;
    priceBound = true;
    try {
      salla.product.event.onPriceUpdated(function (res) {
        var d = (res && res.data) || res || {}; var el = $('.pricerow .price'); if (!el) return;
        var v = d.price != null ? d.price : (d.total != null ? d.total : null); if (v == null) return;
        el.innerHTML = salla.money ? salla.money(v) : SAR(v);
        var bp = $('.pricerow .before-price');
        if (bp) { if (d.regular_price && d.regular_price > v) { bp.innerHTML = salla.money ? salla.money(d.regular_price) : SAR(d.regular_price); bp.style.display = ''; } else bp.style.display = 'none'; }
      });
    } catch (e) { priceBound = false; }
  }

  /* ---------- self-healing product ids: when the store re-creates a product, find it by name ---------- */
  var RULES = { nyra: /نيرا/, envero: /انفيرو|اصدار خاص|بريميوم/, fh500: /الحصاد المبكر|قطفة اولي|القطفة الاولي|حصاد مبكر/, loxa25: /25 ?مل/, tin25: /تنك|2[.,]5 لتر/, gal5: /جالون|5 لتر/, l250: /250/, loxa500: /500/,
    saff20: /زعفران.*20|20.*زعفران/, saffron: /زعفران.*5 ?(جم|جرام|غ)|5 ?(جم|جرام|غ).*زعفران/, rose: /ماء الورد/, lav: /لافندر|خزامي/, figjam: /مربي.*تين/, viojam: /بنفسج/, apricot: /مشمش/, redfruit: /الحمراء/, bluejam: /توت/, rosejam: /مربي.*ورد/,
    tomato: /طماطم/, arti: /ارضي شوكي|خرشوف/, figs: /تين.*زيت/, cordoba: /قرطبة/, antequera: /فلفل|انتيكيرا|انتقيرة/, malaga: /خيار|ملقا|مالقة/, loja: /لوخا/, andalus: /الاندلس/, toledo: /طليطلة|توليدو/, cadiz: /قادس/ };
  function normAr(x) { return String(x || '').replace(/[ً-ْ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/\s+/g, ' ').toLowerCase(); }
  function missingKeys() { var m = []; for (var k in D.P) { if (k !== 'saff5' && !sid(k)) m.push(k); } return m; }
  function applyMap(map) {
    var ch = false;
    for (var k in map) {
      if (sid(k) || !map[k]) continue;
      D.SALLA[k] = map[k]; if (D.P[k]) D.P[k].sid = map[k];
      if (k === 'saffron') { D.SALLA.saff5 = map[k]; if (D.P.saff5) D.P.saff5.sid = map[k]; }
      ch = true;
    }
    return ch;
  }
  function resolveLive(cb) {
    var miss = missingKeys();
    if (!miss.length || !window.salla || !salla.product || !salla.product.search) { if (cb) cb(false); return; }
    var CK = 'qh_live_' + (CFG.storeId || '') + '_v1', cached = null;
    try { cached = JSON.parse(sessionStorage.getItem(CK) || 'null'); } catch (e) {}
    if (cached && cached.ts && Date.now() - cached.ts < 6 * 3600e3) { if (cb) cb(applyMap(cached.map || {})); return; }
    var kws = ['لوكسا', 'ثاج', 'نيرا', 'مربى', 'زعفران', 'مخلل'], prods = {};
    function one(k) { var p; try { p = salla.product.search(k); } catch (e) { p = null; } return p && p.then ? p.then(function (r) { ((r && r.data) || []).forEach(function (x) { prods[x.id] = x.name; }); }, function () {}) : Promise.resolve(); }
    Promise.all(kws.map(one)).then(function () {
      var used = {}, map = {};
      for (var k in D.SALLA) if (D.SALLA[k]) used[String(D.SALLA[k])] = 1;
      miss.forEach(function (key) {
        var rule = RULES[key]; if (!rule) return;
        for (var id in prods) { if (used[id]) continue; if (rule.test(normAr(prods[id]))) { map[key] = +id; used[id] = 1; break; } }
      });
      try { sessionStorage.setItem(CK, JSON.stringify({ ts: Date.now(), map: map })); } catch (e) {}
      if (cb) cb(applyMap(map));
    });
  }
  function refreshSliders() {
    $$('salla-products-slider[data-qh-grid]').forEach(function (el) {
      var gid = el.getAttribute('data-qh-grid'), keys = D.GRIDS[gid]; if (!keys || el.getAttribute('source') !== 'selected') return;
      var want = idsOf(keys, gid); if (el.getAttribute('source-value') === want) return;
      var nu = el.cloneNode(false); nu.setAttribute('source-value', want); el.parentNode.replaceChild(nu, el);
    });
  }
  function whenSalla(fn) {
    var ran = false, go = function () { if (ran) return; ran = true; fn(); };
    if (window.salla && salla.onReady) { try { salla.onReady(go); } catch (e) {} }
    document.addEventListener('twilight::init', go);
    setTimeout(function () { if (window.salla && salla.product) go(); }, 2500);
  }

  /* ---------- English product names (store names are Arabic-only; prototype supplies EN) ---------- */
  function localizeCards(root) {
    if (ar) return;
    var cards = (root || document).querySelectorAll('custom-salla-product-card[id], .s-product-card-entry[id]');
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i], key = keyOf(c.id);
      if (!key || !D.P[key]) continue;
      var en = D.P[key].en;
      var t = c.querySelector('.s-product-card-content-title a, .s-product-card-content-title, .s-product-card-title a, h3 a, h3');
      if (t && t.textContent.trim() !== en) t.textContent = en;
      var img = c.querySelector('img'); if (img && img.alt !== en) img.alt = en;
      var a = c.querySelector('.s-product-card-image a'); if (a && a.getAttribute('aria-label') !== en) a.setAttribute('aria-label', en);
    }
  }
  function watchCards() {
    if (!window.MutationObserver) return;
    var pending = false;
    var run = function () { pending = false; localizeCards(); if (window.qhRefresh) window.qhRefresh(); };
    new MutationObserver(function (muts) {
      var hit = false;
      for (var i = 0; i < muts.length && !hit; i++) {
        var add = muts[i].addedNodes;
        for (var j = 0; j < add.length; j++) { var n = add[j]; if (n.nodeType === 1 && (n.matches('custom-salla-product-card, .s-product-card-entry, img, salla-products-list, salla-products-slider') || n.querySelector('custom-salla-product-card, .s-product-card-entry, img'))) { hit = true; break; } }
      }
      if (!hit || pending) return; pending = true; setTimeout(run, 120);
    }).observe(document.body, { childList: true, subtree: true });
    // late-loading images (sliders render lazily): size them when they finish loading
    document.addEventListener('load', function (e) { if (e.target && e.target.tagName === 'IMG' && e.target.closest && e.target.closest('.s-product-card-image, .stage')) { if (!pending) { pending = true; setTimeout(run, 120); } } }, true);
    run();
  }
  /* ---------- back to where you were: the home sections load lazily, so the browser's own scroll restore lands at the
     top (or short). Every page remembers its position (nearest section + offset); Back, the Home crumb and the
     browser's back button re-aim at it while the page fills in, and never fight the visitor once they scroll. ---------- */
  var SK = 'qh_scroll_v1', RK = 'qh_return_v1', restoring = false;
  function pageKey(u) { var l = u || location; return String(l.pathname || '').replace(/\/+$/, '') + (l.search || ''); }
  function getY() { return window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0; }
  function setY(y) { window.scrollTo(0, y); if (Math.abs(getY() - y) > 4 && document.body.scrollHeight > document.body.clientHeight) document.body.scrollTop = y; }
  function readPos() { try { return JSON.parse(sessionStorage.getItem(SK) || '{}') || {}; } catch (e) { return {}; } }
  function savePos() {
    if (restoring) return;
    try {
      var y = Math.round(getY()), m = readPos(), rec = { y: y, t: Date.now() };
      var secs = $$('section[id], [id^="ch-"]'), best = null, bt = -1e9;
      for (var i = 0; i < secs.length; i++) { var el = secs[i]; if (!el.offsetParent) continue; var top = el.getBoundingClientRect().top; if (top <= 1 && top > bt) { bt = top; best = el; } }
      if (best) { rec.id = best.id; rec.off = Math.round(-bt); }
      m[pageKey()] = rec;
      var ks = Object.keys(m); if (ks.length > 40) { ks.sort(function (a, b) { return m[a].t - m[b].t; }); ks.slice(0, ks.length - 40).forEach(function (k) { delete m[k]; }); }
      sessionStorage.setItem(SK, JSON.stringify(m));
    } catch (e) {}
  }
  var saveT; document.addEventListener('scroll', function () { clearTimeout(saveT); saveT = setTimeout(savePos, 160); }, { passive: true, capture: true });
  window.addEventListener('pagehide', savePos);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') savePos(); });
  function navIsBack() {
    try { var n = performance.getEntriesByType && performance.getEntriesByType('navigation')[0]; if (n) return n.type === 'back_forward'; } catch (e) {}
    try { return performance.navigation && performance.navigation.type === 2; } catch (e) { return false; }
  }
  function restorePos() {
    var want = false;
    try { var r = JSON.parse(sessionStorage.getItem(RK) || 'null'); sessionStorage.removeItem(RK); if (r && r.k === pageKey() && Date.now() - r.t < 20000) want = true; } catch (e) {}
    if (!want && !navIsBack()) return false;
    var rec = readPos()[pageKey()]; if (!rec || !(rec.y > 40)) return false;
    restoring = true; userMoved = false;
    var aim = function () {
      var y = rec.y, el = rec.id ? document.getElementById(rec.id) : null;
      if (el && el.offsetParent) y = Math.round(el.getBoundingClientRect().top + getY() + (rec.off || 0));
      if (Math.abs(getY() - y) > 3) setY(y);
    };
    var times = [0, 120, 350, 700, 1200, 1900, 2800, 4000, 5500];
    times.forEach(function (t, i) { setTimeout(function () { if (userMoved) { restoring = false; return; } aim(); if (i === times.length - 1) restoring = false; }, t); });
    return true;
  }
  function goBack(home) {
    savePos();
    var same = false; try { same = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch (e) {}
    if (same && history.length > 1) { history.back(); return; }
    var u = home || homeUrl();
    try { sessionStorage.setItem(RK, JSON.stringify({ k: pageKey(new URL(u, location.href)), t: Date.now() })); } catch (e) {}
    location.assign(u);
  }
  // the Home crumb returns to the place the visitor left on the home page
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('.crumb a:not(.backbtn)') : null; if (!a) return;
    try { var u = new URL(a.href, location.href); if (!u.hash && u.origin === location.origin && pageKey(u) === pageKey(new URL(homeUrl(), location.href))) sessionStorage.setItem(RK, JSON.stringify({ k: pageKey(u), t: Date.now() })); } catch (err) {}
  });

  /* ---------- hash anchors: the home sections load lazily, so re-aim at the target a few times ---------- */
  function hashTarget() { var h = (location.hash || '').slice(1); if (!h) return null; try { return document.getElementById(decodeURIComponent(h)); } catch (e) { return null; } }
  function scrollToEl(el, smooth) {
    // scrollIntoView works whichever element is the scroller (window on desktop, body/html on some mobile layouts);
    // the offset under the sticky header comes from scroll-margin-top in CSS
    try { el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' }); } catch (e) { el.scrollIntoView(true); }
  }
  var userMoved = false;
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (ev) { window.addEventListener(ev, function () { userMoved = true; }, { passive: true }); });
  function settleHash() {
    if (restoring) return;
    var el = hashTarget(); if (!el || el.closest('[hidden]')) return;
    userMoved = false;
    // re-aim while late-loading sliders shift the layout, but never fight the user once they start scrolling
    [0, 250, 700, 1400, 2600, 4500].forEach(function (t) { setTimeout(function () { if (userMoved && t > 0) return; var e2 = hashTarget(); if (e2) scrollToEl(e2, t > 0); }, t); });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href*="#"]') : null; if (!a) return;
    var href = a.getAttribute('href') || ''; var id = href.slice(href.indexOf('#') + 1); if (!id) return;
    var url; try { url = new URL(a.href, location.href); } catch (err) { return; }
    if (url.pathname.replace(/\/$/, '') !== location.pathname.replace(/\/$/, '') || url.search !== location.search) return; // another page: navigate normally
    var el = document.getElementById(id); if (!el) return;
    e.preventDefault(); if (history.pushState) history.pushState(null, '', '#' + id); else location.hash = id;
    var mm = document.getElementById('mmenu'); if (mm) mm.classList.remove('open');
    userMoved = false; scrollToEl(el, true); setTimeout(function () { if (!userMoved) scrollToEl(el, true); }, 700);
  });
  window.addEventListener('hashchange', settleHash);
  window.addEventListener('load', settleHash);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', settleHash);

  function init() {
    var pg = window.QH_PAGE || {};
    if (pg.type === 'pdp') { renderPDP(pg.id); bindPrice(); document.addEventListener('twilight::init', bindPrice); }
    route();
    watchCards();
    if (!restorePos()) settleHash();
    whenSalla(function () {
      if (pg.type === 'pdp') bindPrice();
      loadStock();
      resolveLive(function (changed) {
        if (!changed) return;
        refreshSliders();
        if (curQ) route(true);
        if (pg.type === 'pdp') renderPDP(pg.id);
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
