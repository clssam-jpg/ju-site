/* Jaya Uni'ang — shared behaviour
   carousel · mobile nav · accordion · scroll reveal · contact form */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------- mobile nav */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    // dropdowns expand on tap once the menu is in mobile mode
    [].forEach.call(nav.querySelectorAll('.dd > a'), function (t) {
      t.addEventListener('click', function (e) {
        if (window.innerWidth <= 1040) {
          e.preventDefault();
          t.parentElement.classList.toggle('expand');
        }
      });
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1040 && nav.classList.contains('open')) {
        nav.classList.remove('open');
        burger.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ------------------------------------------------------------ carousel */
  var slides = [].slice.call(document.querySelectorAll('.hero .slide'));
  var dots = [].slice.call(document.querySelectorAll('.dots button'));
  if (slides.length > 1) {
    var i = 0, timer = null;
    var show = function (n) {
      slides.forEach(function (s, k) { s.classList.toggle('on', k === n); });
      dots.forEach(function (d, k) { d.setAttribute('aria-current', k === n ? 'true' : 'false'); });
      i = n;
    };
    var next = function () { show((i + 1) % slides.length); };
    var start = function () { if (!reduce && !timer) timer = setInterval(next, 4800); };
    var stop = function () { clearInterval(timer); timer = null; };
    dots.forEach(function (d, k) {
      d.addEventListener('click', function () { stop(); show(k); start(); });
    });
    var hero = document.querySelector('.hero');
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', start);
    start();
  }

  /* ----------------------------------------------------------- accordion */
  [].forEach.call(document.querySelectorAll('.acc-item button'), function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement;
      var open = item.classList.contains('open');
      [].forEach.call(item.parentElement.children, function (el) {
        el.classList.remove('open');
        var b = el.querySelector('button');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------ forms (Formspree) */
  /* Paste your Formspree form URLs below, e.g. 'https://formspree.io/f/abcdwxyz'.
     Contact form: 'default' is used unless a topic has its own URL, so each topic can
     notify a different inbox (one Formspree form per inbox).
     While a URL is '' the form falls back to opening the visitor's email app. */
  var FORMSPREE = {
    contact: {
      'default': '',
      'Product enquiries': '',
      'Distribution partnership': '',
      'Career opportunities': '',
      'Other': ''
    },
    partner: '',
    customer: ''
  };

  function flag(el, bad) { el.style.borderColor = bad ? '#E02B1D' : ''; }

  function addHoneypot(form) {
    var h = document.createElement('input');
    h.type = 'text'; h.name = '_gotcha'; h.tabIndex = -1; h.autocomplete = 'off';
    h.setAttribute('aria-hidden', 'true');
    h.style.cssText = 'position:absolute;left:-9999px;opacity:0;height:0;width:0';
    form.appendChild(h);
    return h;
  }

  /* Send via Formspree when an endpoint is set; otherwise open the email app. */
  function deliver(o) {
    var btn = o.form.querySelector('button[type="submit"]');
    var show = function (t) {
      if (!o.msg) return;
      o.msg.textContent = t; o.msg.classList.add('show'); o.msg.setAttribute('role', 'status');
    };
    if (!o.endpoint) {
      show(o.fallbackText);
      window.location.href = o.mailto;
      return;
    }
    if (btn) { btn.disabled = true; btn.style.opacity = '.7'; }
    fetch(o.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(o.fields)
    }).then(function (res) {
      if (!res.ok) throw new Error('bad status ' + res.status);
      show(o.okText);
      o.form.reset();
    }).catch(function () {
      show(o.failText);
    }).then(function () {
      if (btn) { btn.disabled = false; btn.style.opacity = ''; }
    });
  }

  /* -------------------------------------------------------- contact form */
  var form = document.getElementById('contactForm');
  if (form) {
    var cHoney = addHoneypot(form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (cHoney.value) return;
      var ok = true;
      [].forEach.call(form.querySelectorAll('[required]'), function (f) {
        if (!f.value.trim()) { ok = false; flag(f, true); } else { flag(f, false); }
      });
      var em = document.getElementById('em');
      if (em && em.value.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em.value.trim())) { ok = false; flag(em, true); }
      if (!ok) return;
      var v = function (id) { return document.getElementById(id).value.trim(); };
      var routes = {
        'Product enquiries': ['ashleylai@uniang.com', 'paulang@uniang.com'],
        'Distribution partnership': ['davidlee@uniang.com', 'paulang@uniang.com'],
        'Career opportunities': ['josephinechin@uniang.com', 'rosetinepun@uniang.com'],
        'Other': ['ashleylai@uniang.com', 'paulang@uniang.com']
      };
      var r = routes[v('tp')] || routes['Other'];
      var subject = v('tp') + ' - ' + v('nm');
      var body = 'Name: ' + v('nm') + '\nCompany: ' + v('co') + '\nEmail: ' + v('em') +
        '\nPhone: ' + v('ph') + '\nTopic: ' + v('tp') + '\n\nMessage:\n' + v('ms');
      deliver({
        form: form,
        msg: document.getElementById('formSent'),
        endpoint: FORMSPREE.contact[v('tp')] || FORMSPREE.contact['default'],
        fields: { _subject: subject, name: v('nm'), company: v('co'), email: v('em'),
                  phone: v('ph'), topic: v('tp'), message: v('ms') },
        mailto: 'mailto:' + r[0] + '?subject=' + encodeURIComponent(subject) +
                (r[1] ? '&cc=' + encodeURIComponent(r[1]) : '') + '&body=' + encodeURIComponent(body),
        okText: 'Thank you. Your message has been sent and our team will be in touch shortly.',
        failText: 'Sorry, we couldn’t send your message. Please try again, or email us at ' + r[0] + '.',
        fallbackText: 'Thank you. Your email app should have opened with your message ready to send to ' +
                      r[0] + '. If it didn’t, please email us directly at that address.'
      });
    });
  }

  /* ------------------------------------------- partner inquiry form */
  var pf = document.getElementById('partnerForm');
  if (pf) {
    var pHoney = addHoneypot(pf);
    pf.addEventListener('submit', function (e) {
      e.preventDefault();
      if (pHoney.value) return;
      var ok = true;
      [].forEach.call(pf.querySelectorAll('[required]'), function (f) {
        if (!f.value.trim()) { ok = false; flag(f, true); } else { flag(f, false); }
      });
      var regs = [].map.call(pf.querySelectorAll('input[name="region"]:checked'), function (c) { return c.value; });
      if (!ok || !regs.length) return;
      var v = function (id) { return document.getElementById(id).value.trim(); };
      var subject = 'Partnership inquiry - ' + v('pb');
      var body = 'Company / Brand: ' + v('pb') + '\nContact person & title: ' + v('pc') +
        '\nEmail / phone: ' + v('pe') + '\nProduct category: ' + v('pp') +
        '\nTarget regions: ' + regs.join(', ') + '\n\nPortfolio & objectives:\n' + v('po');
      deliver({
        form: pf,
        msg: document.getElementById('partnerSent'),
        endpoint: FORMSPREE.partner,
        fields: { _subject: subject, company_brand: v('pb'), contact_person: v('pc'),
                  email_or_phone: v('pe'), product_category: v('pp'),
                  target_regions: regs.join(', '), portfolio: v('po') },
        mailto: 'mailto:davidlee@uniang.com,paulang@uniang.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body),
        okText: 'Thank you. Your proposal has been sent to our partnership team and we will be in touch shortly.',
        failText: 'Sorry, we couldn’t send your proposal. Please try again, or email davidlee@uniang.com or paulang@uniang.com.',
        fallbackText: 'Thank you. Your email app should have opened with your proposal ready to send to our partnership team. If it didn’t, email us at davidlee@uniang.com or paulang@uniang.com.'
      });
    });
  }

  /* ------------------------------------------- customer account & product inquiry form */
  var cf = document.getElementById('customerForm');
  if (cf) {
    var cuHoney = addHoneypot(cf);
    cf.addEventListener('submit', function (e) {
      e.preventDefault();
      if (cuHoney.value) return;
      var ok = true;
      [].forEach.call(cf.querySelectorAll('[required]'), function (f) {
        if (!f.value.trim()) { ok = false; flag(f, true); } else { flag(f, false); }
      });
      var ce = document.getElementById('ce');
      if (ce && ce.value.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(ce.value.trim())) { ok = false; flag(ce, true); }
      if (!ok) return;
      var v = function (id) { return document.getElementById(id).value.trim(); };
      var trk = cf.querySelector('input[name="track"]:checked');
      trk = trk ? trk.value : '';
      var lines = [].map.call(cf.querySelectorAll('input[name="line"]:checked'), function (c) { return c.value; });
      var subject = 'Customer inquiry - ' + v('cb');
      var body = 'Business / outlet: ' + v('cb') + '\nCustomer profile: ' + v('cp') + '\nContact person & role: ' + v('cn') +
        '\nPhone / WhatsApp: ' + v('cph') + '\nEmail: ' + v('ce') + '\nSabah area: ' + v('ca') +
        '\nPreferred account track: ' + trk + '\nProduct lines: ' + lines.join(', ') + '\n\nInquiry details:\n' + v('ck');
      deliver({
        form: cf,
        msg: document.getElementById('customerSent'),
        endpoint: FORMSPREE.customer,
        fields: { _subject: subject, business: v('cb'), customer_profile: v('cp'), contact_person: v('cn'),
                  phone: v('cph'), email: v('ce'), sabah_area: v('ca'), account_track: trk,
                  product_lines: lines.join(', '), details: v('ck') },
        mailto: 'mailto:davidlee@uniang.com,paulang@uniang.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body),
        okText: 'Thank you. Your inquiry has been sent to our commercial team and we will be in touch shortly.',
        failText: 'Sorry, we couldn\u2019t send your inquiry. Please try again, or email davidlee@uniang.com or paulang@uniang.com.',
        fallbackText: 'Thank you. Your email app should have opened with your inquiry ready to send to our commercial team. If it didn\u2019t, email us at davidlee@uniang.com or paulang@uniang.com.'
      });
    });
  }

  /* ------------------------------------- network page: hub explorer */
  var hubnet = document.getElementById('hubnet');
  if (hubnet) {
    var hBtns = [].slice.call(hubnet.querySelectorAll('.hub-btn'));
    var hPanels = [].slice.call(hubnet.querySelectorAll('.hub-detail'));
    var hNodes = [].slice.call(hubnet.querySelectorAll('.loc-node'));
    var hubSelect = function (key, focus) {
      hBtns.forEach(function (b) {
        var on = b.dataset.loc === key;
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        b.tabIndex = on ? 0 : -1;
        if (on && focus) b.focus();
      });
      hPanels.forEach(function (p) { p.classList.toggle('on', p.id === 'hub-' + key); });
      hNodes.forEach(function (n) { n.classList.toggle('active', n.dataset.loc === key); });
    };
    hBtns.forEach(function (b, i) {
      b.addEventListener('click', function () { hubSelect(b.dataset.loc); });
      b.addEventListener('keydown', function (e) {
        var step = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1 : (e.key === 'ArrowUp' || e.key === 'ArrowLeft') ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        hubSelect(hBtns[(i + step + hBtns.length) % hBtns.length].dataset.loc, true);
      });
    });
    hNodes.forEach(function (n) {
      n.addEventListener('click', function () { hubSelect(n.dataset.loc); });
      n.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hubSelect(n.dataset.loc); }
      });
    });
    var fromHash = (location.hash || '').replace('#', '');
    var known = hBtns.map(function (b) { return b.dataset.loc; });
    hubSelect(known.indexOf(fromHash) > -1 ? fromHash : known[0]);
  }

  /* -------------------------------------------------- branch locator */
  var locator = document.getElementById('locator');
  if (locator) {
    var btns = [].slice.call(locator.querySelectorAll('.loc-btn'));
    var panels = [].slice.call(locator.querySelectorAll('.loc-detail'));
    var nodes = [].slice.call(locator.querySelectorAll('.loc-node'));

    var select = function (key) {
      btns.forEach(function (b) {
        b.setAttribute('aria-selected', b.dataset.loc === key ? 'true' : 'false');
      });
      panels.forEach(function (p) { p.classList.toggle('on', p.dataset.loc === key); });
      nodes.forEach(function (n) { n.classList.toggle('active', n.dataset.loc === key); });
    };

    btns.forEach(function (b) {
      b.addEventListener('click', function () { select(b.dataset.loc); });
    });
    nodes.forEach(function (n) {
      n.addEventListener('click', function () { select(n.dataset.loc); });
      n.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(n.dataset.loc); }
      });
    });

    if (btns.length) select(btns[0].dataset.loc);
  }

  /* ------------------------------------------------------- scroll reveal */
  var els = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window) || reduce) {
    [].forEach.call(els, function (e) { e.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (x) {
      if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
    });
  }, { threshold: 0.1 });
  [].forEach.call(els, function (e) { io.observe(e); });
})();

/* ---- Event photo lightbox ---- */
(function () {
  var grids = document.querySelectorAll('[data-lightbox]');
  if (!grids.length) return;
  var lb = document.createElement('div');
  lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo viewer');
  lb.innerHTML = '<button class="lb-x" aria-label="Close">&times;</button><button class="lb-prev" aria-label="Previous photo">&#8249;</button>' +
    '<figure><img alt=""><figcaption></figcaption></figure><button class="lb-next" aria-label="Next photo">&#8250;</button>';
  document.body.appendChild(lb);
  var img = lb.querySelector('img'), cap = lb.querySelector('figcaption'), items = [], idx = 0, last = null;
  function show(i) {
    idx = (i + items.length) % items.length;
    var b = items[idx]; img.src = b.getAttribute('data-full'); img.alt = b.querySelector('img').alt; cap.textContent = b.getAttribute('data-cap');
    var multi = items.length > 1; lb.querySelector('.lb-prev').style.display = multi ? '' : 'none'; lb.querySelector('.lb-next').style.display = multi ? '' : 'none';
  }
  function open(list, i, trigger) { items = list; last = trigger; show(i); lb.classList.add('open'); document.body.style.overflow = 'hidden'; lb.querySelector('.lb-x').focus(); }
  function close() { lb.classList.remove('open'); document.body.style.overflow = ''; if (last) last.focus(); }
  [].forEach.call(grids, function (g) {
    var btns = [].slice.call(g.querySelectorAll('.evbtn'));
    btns.forEach(function (b, i) { b.addEventListener('click', function () { open(btns, i, b); }); });
  });
  lb.querySelector('.lb-x').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', function () { show(idx - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') show(idx - 1); else if (e.key === 'ArrowRight') show(idx + 1);
  });
})();

/* ---- Banner drawings: respect reduced motion for SVG animateMotion ---- */
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) {
    [].forEach.call(document.querySelectorAll('.ph-art,.hero-art'), function (s) { if (s.pauseAnimations) s.pauseAnimations(); });
  }
})();

/* ---- Account setup: copy a checklist to the clipboard ---- */
(function () {
  var btns = document.querySelectorAll('[data-copy]');
  if (!btns.length) return;
  [].forEach.call(btns, function (btn) {
    btn.addEventListener('click', function () {
      var box = document.querySelector(btn.getAttribute('data-copy'));
      if (!box) return;
      var rows = [].map.call(box.children, function (el, i) {
        var b = el.querySelector('b'), s = el.querySelector('small');
        var t = (b ? b.textContent : el.textContent).trim();
        if (!/^\d+\./.test(t)) t = (i + 1) + '. ' + t;
        var rest = s ? ' - ' + s.textContent.trim() : (b && b.nextSibling ? b.nextSibling.textContent : '');
        return t + rest;
      });
      var text = btn.getAttribute('data-title') + '\n' + rows.join('\n');
      var done = function () {
        var old = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(function () { btn.textContent = old; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else {
        var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); done();
      }
    });
  });
})();
