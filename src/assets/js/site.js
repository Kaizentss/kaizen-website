/* Kaizen Automotive — progressive enhancement only.
   Every page is fully readable and navigable without this file. */
(function () {
  'use strict';

  /* ---------- Navigation ---------- */
  var toggle = document.querySelector('[data-nav-toggle]');
  var nav = document.getElementById('site-nav');
  var triggers = Array.prototype.slice.call(document.querySelectorAll('.nav__trigger'));

  function closeMenus(except) {
    triggers.forEach(function (t) { if (t !== except) t.setAttribute('aria-expanded', 'false'); });
  }
  triggers.forEach(function (t) {
    t.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = t.getAttribute('aria-expanded') === 'true';
      closeMenus(t);
      t.setAttribute('aria-expanded', open ? 'false' : 'true');
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('.nav__item--menu')) closeMenus();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var openT = triggers.filter(function (t) { return t.getAttribute('aria-expanded') === 'true'; })[0];
    closeMenus();
    if (openT) openT.focus();
    else if (nav && nav.classList.contains('is-open')) setNav(false);
  });
  function setNav(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('nav-open', open);
  }
  if (toggle && nav) toggle.addEventListener('click', function () { setNav(!nav.classList.contains('is-open')); });

  /* ---------- Pricing page: /remote-pricing.html#toyota opens that make ---------- */
  function openPrice() {
    var a = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (a && a.className === 'price__anchor') a.parentNode.querySelector('details').open = true;
  }
  openPrice();
  window.addEventListener('hashchange', openPrice);

  /* ---------- Reveal on scroll ---------- */
  var reveal = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && reveal.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveal.forEach(function (el) { io.observe(el); });
  } else {
    reveal.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Table of contents highlight ---------- */
  var tocLinks = document.querySelectorAll('.toc a[href^="#"]');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var map = {};
    tocLinks.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var tio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        tocLinks.forEach(function (a) { a.classList.remove('is-active'); });
        var a = map[en.target.id];
        if (a) a.classList.add('is-active');
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) tio.observe(el); });
  }

  /* ---------- Lead source (first and latest visit source, kept in this browser only) ----------
     Source = utm_source, else "google-ads" (gclid) / "microsoft-ads" (msclkid), else the referring
     site's host, else "direct". Sent with every tracked click so GA4 can report Request Service,
     call and text clicks by AI assistant, search engine, ad or referral. Nothing leaves the page
     except as GA4 event parameters; the ReggiePay link is not changed. */
  var leadSource = (function () {
    var first = null, last = null;
    try {
      var q = new URLSearchParams(location.search);
      var ref = '';
      try { ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : ''; } catch (err) { ref = ''; }
      if (ref === location.hostname.replace(/^www\./, '')) ref = '';
      var src = q.get('utm_source') || (q.get('gclid') ? 'google-ads' : '') || (q.get('msclkid') ? 'microsoft-ads' : '') || ref;
      var now = { src: (src || 'direct').toLowerCase().slice(0, 100), lp: location.pathname.slice(0, 100) };
      first = JSON.parse(localStorage.getItem('kz_first') || 'null');
      if (!first) { first = now; localStorage.setItem('kz_first', JSON.stringify(first)); }
      last = JSON.parse(sessionStorage.getItem('kz_last') || 'null');
      if (!last || src) { last = now; sessionStorage.setItem('kz_last', JSON.stringify(last)); }
    } catch (err) { /* storage blocked: send nothing extra */ }
    return { first: first, last: last };
  })();

  /* ---------- Conversion events (Google Ads / GA4) ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-track]');
    if (!el || typeof window.gtag !== 'function') return;
    var track = el.getAttribute('data-track');
    var href = el.href || '';
    var p = { event_label: track, link_url: href };
    if (leadSource.first) { p.first_source = leadSource.first.src; p.first_landing_page = leadSource.first.lp; }
    if (leadSource.last) { p.lead_source = leadSource.last.src; p.landing_page = leadSource.last.lp; }
    // Off production the GA4 config's debug_mode is not carried onto events, so mark each one
    // (shows in DebugView; the GA4 property also drops preview/localhost hostnames).
    if (window.kzProd === false) p.debug_mode = true;
    window.gtag('event', track === 'phone' ? 'click_to_call' : 'cta_click', p);
    if (track === 'sms') window.gtag('event', 'click_to_text', p);
    if (href.indexOf('reggiepay.app/') !== -1) window.gtag('event', 'request_service_click', p);
    // Google Ads conversions: live site only, no form or customer details. The label is the action in Google Ads.
    if (window.kzProd === true) {
      var ads = href.indexOf('reggiepay.app/') !== -1 ? 'NR_XCK_Ij9QdENHx5ZpD' // Request Service click
        : track === 'phone' || track === 'sms' ? 'CNg_CLLIj9QdENHx5ZpD' // Call or text click
        : '';
      if (ads) window.gtag('event', 'conversion', { send_to: 'AW-18041370833/' + ads });
    }
  });

  /* ---------- Photo lightbox (Our Work): opens at the clicked photo, left/right within its section ---------- */
  var lists = document.querySelectorAll('[data-lightbox]');
  if (lists.length) {
    var box = document.createElement('dialog');
    box.className = 'lightbox';
    box.setAttribute('aria-label', 'Photo viewer');
    box.innerHTML = '<div class="lightbox__top"><span class="lightbox__title" data-lb-title></span><span class="lightbox__count" data-lb-count></span><button type="button" class="lightbox__close" data-lb-close aria-label="Close">&times;</button></div>' +
      '<div class="lightbox__stage"><button type="button" class="lightbox__nav lightbox__nav--prev" data-lb-prev aria-label="Previous photo">&#8249;</button>' +
      '<img class="lightbox__img" data-lb-img alt=""><button type="button" class="lightbox__nav lightbox__nav--next" data-lb-next aria-label="Next photo">&#8250;</button></div>' +
      '<p class="lightbox__cap" data-lb-cap></p>';
    document.body.appendChild(box);
    var lbImg = box.querySelector('[data-lb-img]'), lbCap = box.querySelector('[data-lb-cap]');
    var lbCount = box.querySelector('[data-lb-count]'), lbTitle = box.querySelector('[data-lb-title]');
    var items = [], idx = 0;
    var render = function () {
      var b = items[idx];
      lbImg.src = b.getAttribute('data-full');
      lbImg.alt = b.getAttribute('data-alt') || '';
      lbCap.textContent = '';
      lbCount.textContent = (idx + 1) + ' / ' + items.length;
      [items[idx + 1], items[idx - 1]].forEach(function (n) { if (n) { var im = new Image(); im.src = n.getAttribute('data-full'); } });
    };
    var go = function (d) { idx = (idx + d + items.length) % items.length; render(); };
    lists.forEach(function (list) {
      var btns = Array.prototype.slice.call(list.querySelectorAll('.gallery__open'));
      btns.forEach(function (b, i) {
        b.addEventListener('click', function () {
          items = btns; idx = i; lbTitle.textContent = list.getAttribute('data-lightbox') || '';
          render();
          if (box.showModal) box.showModal(); else box.setAttribute('open', '');
          document.documentElement.classList.add('lb-open');
        });
      });
    });
    var close = function () { if (box.close) box.close(); else box.removeAttribute('open'); };
    box.addEventListener('close', function () { document.documentElement.classList.remove('lb-open'); });
    box.querySelector('[data-lb-close]').addEventListener('click', close);
    box.querySelector('[data-lb-prev]').addEventListener('click', function () { go(-1); });
    box.querySelector('[data-lb-next]').addEventListener('click', function () { go(1); });
    box.addEventListener('click', function (e) { if (e.target === box || e.target.classList.contains('lightbox__stage')) close(); });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });
    var x0 = null;
    box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    });
  }

  /* ---------- Services picker ---------- */
  var picker = document.querySelector('[data-picker]');
  if (picker) {
    var pStatus = picker.querySelector('[data-picker-status]');
    var pUpdate = function () {
      var n = 0;
      picker.querySelectorAll('.picker__group').forEach(function (g) {
        var c = g.querySelectorAll('input:checked').length; n += c;
        var badge = g.querySelector('[data-count]');
        badge.hidden = !c; badge.textContent = c ? c + ' selected' : '';
      });
      pStatus.textContent = n ? n + (n === 1 ? ' service selected' : ' services selected') : 'Nothing selected yet';
      picker.classList.toggle('has-selection', n > 0);
    };
    picker.addEventListener('change', pUpdate);
    pUpdate();
  }

  /* ---------- Service request form ---------- */
  var form = document.getElementById('request-form');
  if (!form) return;

  var params = new URLSearchParams(location.search);
  var pre = params.get('service');
  var select = form.querySelector('#f-service');
  if (pre && select && select.querySelector('option[value="' + pre.replace(/[^a-z-]/g, '') + '"]')) select.value = pre;
  params.getAll('services').forEach(function (v) {
    var box = form.querySelector('input[name="services"][value="' + v.replace(/[^a-z0-9-]/g, '') + '"]');
    if (box) box.checked = true;
  });
  form.addEventListener('change', function (e) {
    var t = e.target;
    if (t.name === 'services' && t.checked && select && !select.value) {
      var type = t.getAttribute('data-type');
      if (type && select.querySelector('option[value="' + type + '"]')) select.value = type;
    }
  });
  var firstPicked = form.querySelector('input[name="services"]:checked');
  if (firstPicked && select && !select.value) {
    var ft = firstPicked.getAttribute('data-type');
    if (ft && select.querySelector('option[value="' + ft + '"]')) select.value = ft;
  }

  var status = form.querySelector('[data-status]');
  var endpoint = form.getAttribute('data-endpoint');
  var mailto = form.getAttribute('data-mailto');
  var submit = form.querySelector('[type="submit"]');

  function show(kind, html) {
    status.hidden = false;
    status.className = 'form__status is-' + kind;
    status.innerHTML = html;
    status.focus();
  }

  function clearErrors() {
    form.querySelectorAll('.field.is-invalid').forEach(function (f) { f.classList.remove('is-invalid'); });
    form.querySelectorAll('.field__error').forEach(function (n) { n.remove(); });
  }

  function validate() {
    clearErrors();
    var first = null;
    form.querySelectorAll('input, select, textarea').forEach(function (el) {
      if (el.closest('.hp') || el.checkValidity()) return;
      var field = el.closest('.field');
      if (!field) return;
      field.classList.add('is-invalid');
      el.setAttribute('aria-invalid', 'true');
      var msg = document.createElement('p');
      msg.className = 'field__error';
      msg.id = el.id + '-err';
      msg.textContent = el.validity.valueMissing ? 'This field is required.' :
        el.name === 'vin' ? 'A VIN is 17 letters and numbers (no I, O or Q).' :
        el.name === 'vehicle_year' ? 'Enter a four-digit year.' :
        el.type === 'email' ? 'Enter a valid email address.' : 'Please check this field.';
      field.appendChild(msg);
      el.setAttribute('aria-describedby', ((el.getAttribute('aria-describedby') || '') + ' ' + msg.id).trim());
      if (!first) first = el;
    });
    form.querySelectorAll('[aria-invalid]').forEach(function (el) { if (el.checkValidity()) el.removeAttribute('aria-invalid'); });
    if (first) first.focus();
    return !first;
  }

  function summary(fd) {
    var labels = {
      service: 'Requested service', services: 'Services', preference: 'Service preference',
      vehicle_year: 'Year', vehicle_make: 'Make', vehicle_model: 'Model', vin: 'VIN',
      target_module: 'Target module', module_part_number: 'Module part number', module_condition: 'Module condition',
      equipment: 'Equipment available', equipment_detail: 'Interface', description: 'Description',
      name: 'Name / business', phone: 'Phone', email: 'Email',
    };
    var out = {};
    fd.forEach(function (v, k) {
      if (k === 'website' || k === 'attachments' || !v) return;
      var sel = form.querySelector('select[name="' + k + '"]');
      if (sel && sel.selectedOptions && sel.selectedOptions[0]) v = sel.selectedOptions[0].textContent;
      if (k === 'services') { var lb = form.querySelector('input[name="services"][value="' + v + '"]'); if (lb && lb.nextElementSibling) v = lb.nextElementSibling.textContent; }
      out[k] = out[k] ? out[k] + ', ' + v : v;
    });
    return Object.keys(labels).filter(function (k) { return out[k]; }).map(function (k) { return labels[k] + ': ' + out[k]; }).join('\n');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) return;
    var fd = new FormData(form);
    if (fd.get('website')) return; // honeypot

    if (!endpoint) {
      // No backend configured: compose an email. We say exactly that; nothing is "sent".
      var subj = 'Service request: ' + (fd.get('vehicle_year') || '') + ' ' + (fd.get('vehicle_make') || '') + ' ' + (fd.get('vehicle_model') || '');
      var body = summary(fd) + '\n\n(Attach photos of module labels or scan reports to this email if you have them.)';
      window.location.href = 'mailto:' + mailto + '?subject=' + encodeURIComponent(subj.trim()) + '&body=' + encodeURIComponent(body);
      show('info', '<p><strong>Your email app should now be open with the request filled in.</strong> Review it and press send. Your request is not sent until you do.</p><p>If no email window opened, email the details to <a href="mailto:' + mailto + '">' + mailto + '</a> or call us.</p>');
      return;
    }

    var files = form.querySelector('#f-files');
    var total = 0;
    if (files && files.files) Array.prototype.forEach.call(files.files, function (f) { total += f.size; });
    var max = 10 * 1024 * 1024;
    if (total > max) { show('error', '<p>Attachments are larger than 10 MB. Remove some files or email them separately.</p>'); return; }

    submit.disabled = true;
    fetch(endpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        form.reset();
        show('ok', '<p><strong>Request received.</strong> We will review it and reply by phone or email.</p>');
        if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead', { form: 'service_request' });
      })
      .catch(function () {
        show('error', '<p><strong>Your request could not be sent.</strong> Nothing was submitted. Please try again, or email <a href="mailto:' + mailto + '">' + mailto + '</a> or call us directly.</p>');
      })
      .then(function () { submit.disabled = false; });
  });
})();

// Copy buttons (Remote Expert designated code).
(function () {
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-copy');
      var done = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(v).then(done, function () {}); 
    });
  });
})();

// Remote hero connection diagram: cycle setups until the visitor picks one.
(function () {
  var root = document.querySelector('[data-conn]');
  var stage = document.querySelector('[data-conn-stage]');
  if (!root || !stage) return;
  var tabs = Array.prototype.slice.call(root.querySelectorAll('[data-conn-tab]'));
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var i = 0, timer = null, loaded = false;
  // Hidden setups' photos wait for window load so the first scene and the heading paint first.
  function loadAll() {
    if (loaded) return; loaded = true;
    Array.prototype.forEach.call(stage.querySelectorAll('image[data-href]'), function (img) { img.setAttribute('href', img.getAttribute('data-href')); img.removeAttribute('data-href'); });
  }
  if (document.readyState === 'complete') loadAll(); else window.addEventListener('load', loadAll);
  function show(k) {
    loadAll();
    i = k; stage.setAttribute('data-active', tabs[k].getAttribute('data-conn-tab'));
    tabs.forEach(function (t, j) { t.setAttribute('aria-selected', j === k ? 'true' : 'false'); });
  }
  tabs.forEach(function (t, k) { t.addEventListener('click', function () { clearInterval(timer); show(k); }); });
  if (!reduce) timer = setInterval(function () { show((i + 1) % tabs.length); }, 9000);
})();
