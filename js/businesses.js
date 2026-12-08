/* ============================================================
   Places to Go: "List Your Business" form + approved listings
   Submissions go to the Businesses tab of the "Visit Watseka
   Events" Google Sheet (same Apps Script as events). Approved
   businesses are added to the matching directory category.
   ============================================================ */

var BUSINESS_API_URL = 'https://script.google.com/macros/s/AKfycbwTDH8nIEx15IzDbsR5pxHwq-GxlsMjPDPxzwHFiRA_g22DohQBv6VrPW5w9f9xdqCQ/exec';

(function () {
  var MAX_SIDE = 600; // logos are shrunk to this before upload

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function norm(s) {
    return String(s || '').toLowerCase().replace(/&amp;/g, '&').replace(/[^a-z0-9]+/g, ' ').trim();
  }

  function telHref(phone) {
    var digits = String(phone).replace(/\D/g, '');
    if (digits.length === 10) digits = '1' + digits;
    return digits.length === 11 ? 'tel:+' + digits : '';
  }

  /* ── Category dropdown, built from the directory tiles ── */
  function fillCategories(select) {
    document.querySelectorAll('#cat-grid .cat-tile-name').forEach(function (t) {
      var o = el('option', null, t.textContent);
      o.value = t.textContent;
      select.appendChild(o);
    });
    var farm = el('option', null, 'Farm Stands');
    farm.value = farm.textContent;
    select.insertBefore(farm, select.options[1] || null);
    var stay = el('option', null, 'Lodging & Places to Stay');
    stay.value = stay.textContent;
    select.appendChild(stay);
  }

  /* ── Approved businesses into the directory ───────────── */
  function panelFor(category) {
    var want = norm(category);
    var tiles = document.querySelectorAll('#cat-grid .cat-tile');
    for (var i = 0; i < tiles.length; i++) {
      if (norm(tiles[i].textContent) === want) {
        return document.getElementById(tiles[i].getAttribute('data-target'));
      }
    }
    if (!want) return document.getElementById('catp-26'); // Services & Other

    // A category that isn't on the page yet gets its own tile and panel.
    var id = 'catp-sub-' + want.replace(/ /g, '-');
    var grid = document.getElementById('cat-grid');
    var tile = el('button', 'cat-tile cat-more');
    tile.setAttribute('data-target', id);
    tile.appendChild(el('span', 'cat-tile-name', category));
    grid.appendChild(tile);
    var panel = el('div', 'cat-panel');
    panel.id = id;
    panel.appendChild(el('div', 'cat-panel-head', category));
    panel.appendChild(el('div', 'dir-member-list'));
    document.getElementById('cat-panels').appendChild(panel);
    return panel;
  }

  function link(href, cls, label) {
    var a = el('a', 'biz-link ' + cls, label);
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  }

  function member(b) {
    var row = el('div', 'dir-member dir-member-new');
    var init = el('div', 'dir-avatar-init', b.name.charAt(0));
    if (b.logo) {
      var img = el('img', 'dir-avatar');
      img.src = b.logo;
      img.alt = b.name;
      img.loading = 'lazy';
      img.onerror = function () { img.remove(); init.style.display = 'flex'; };
      init.style.display = 'none';
      row.appendChild(img);
    }
    row.appendChild(init);

    var info = el('div', 'dir-member-info');
    info.appendChild(el('span', 'dir-member-name', b.name));
    var addr = b.address;
    if (b.town && norm(b.town) !== 'watseka' && norm(addr).indexOf(norm(b.town)) === -1) addr += ', ' + b.town;
    info.appendChild(el('span', 'dir-member-addr', addr));
    if (b.phone) {
      var tel = telHref(b.phone);
      if (tel) {
        var p = el('a', 'dir-member-phone', b.phone);
        p.href = tel;
        info.appendChild(p);
      } else {
        info.appendChild(el('span', 'dir-member-addr', b.phone));
      }
    }
    if (b.description) info.appendChild(el('span', 'dir-member-desc', b.description));
    var links = el('div', 'dir-member-links');
    if (b.website) links.appendChild(link(b.website, 'web', 'Web'));
    if (b.facebook) links.appendChild(link(b.facebook, 'fb', 'FB'));
    if (b.instagram) links.appendChild(link(b.instagram, 'ig', 'IG'));
    if (links.children.length) info.appendChild(links);
    row.appendChild(info);
    return row;
  }

  function isFarmStand(b) {
    return /farm ?stand/.test(norm(b.category));
  }

  // Highlighted card for the Farm Stands section near the top of the page.
  function farmCard(b) {
    var card = el('div', 'biz-card');
    var top = el('div', 'biz-card-top');
    top.appendChild(el('div', 'biz-name', b.name));
    card.appendChild(top);
    var tags = el('div', 'biz-tags');
    tags.appendChild(el('span', 'town-tag', b.town || 'Watseka'));
    card.appendChild(tags);
    var addr = b.address + (b.town && norm(b.address).indexOf(norm(b.town)) === -1 ? ', ' + b.town : '');
    card.appendChild(el('div', 'biz-address', addr));
    var tel = b.phone && telHref(b.phone);
    if (tel) {
      var p = el('a', 'biz-phone', b.phone);
      p.href = tel;
      card.appendChild(p);
    }
    if (b.description) card.appendChild(el('div', 'biz-desc', b.description));
    var links = el('div', 'biz-links');
    links.appendChild(link('https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(addr + ', IL'), 'web', 'Directions'));
    if (b.website) links.appendChild(link(b.website, 'web', 'Website'));
    if (b.facebook) links.appendChild(link(b.facebook, 'fb', 'Facebook'));
    if (b.instagram) links.appendChild(link(b.instagram, 'ig', 'Instagram'));
    card.appendChild(links);
    return card;
  }

  // Facebook "share" links (facebook.com/share/...) can't be embedded, so
  // map those businesses to their real page here. Key = business name.
  var FB_PAGES = {
    'willow ridge farm': 'https://www.facebook.com/61560676702929'
  };

  function fbPageFor(b) {
    var mapped = FB_PAGES[norm(b.name)];
    if (mapped) return mapped;
    if (b.facebook && !/facebook\.com\/share\//.test(b.facebook)) return b.facebook;
    return '';
  }

  // Latest posts feed inside the highlighted farm stand tile. Facebook's
  // plugin needs pixel sizes (width 180 to 500), so size it to the space.
  function addFeed(card, page) {
    var feed = el('div', 'farm-feed');
    var label = el('div', 'farm-feed-label');
    label.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#1877F2" d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v2.9h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/></svg>Latest From Facebook';
    feed.appendChild(label);
    var box = el('div', 'farm-feed-frame');
    feed.appendChild(box);
    card.appendChild(feed);

    var lastW = 0, lastH = 0, timer;
    function load() {
      var w = Math.max(180, Math.min(500, Math.floor(box.clientWidth)));
      var h = Math.max(280, Math.floor(box.clientHeight));
      if (Math.abs(w - lastW) < 20 && Math.abs(h - lastH) < 20) return;
      lastW = w; lastH = h;
      box.innerHTML = '<iframe title="Latest Facebook posts" loading="lazy" scrolling="no" allowfullscreen="true" ' +
        'allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" ' +
        'style="width:' + w + 'px;height:' + h + 'px" src="https://www.facebook.com/plugins/page.php?href=' +
        encodeURIComponent(page) + '&tabs=timeline&width=' + w + '&height=' + h +
        '&small_header=true&adapt_container_width=true&hide_cover=true&show_facepile=false"></iframe>';
    }
    requestAnimationFrame(function () { requestAnimationFrame(load); });
    window.addEventListener('resize', function () { clearTimeout(timer); timer = setTimeout(load, 400); });
  }

  function addFarmStands(list) {
    var grid = document.getElementById('farm-grid');
    if (!grid) return;
    var farms = list.filter(isFarmStand);
    if (!farms.length) return;
    // First stand is highlighted next to Parks; the rest open with
    // the "Explore More Farm Stands" button.
    var feature = document.getElementById('farm-feature');
    if (feature) {
      var top = farmCard(farms[0]);
      feature.appendChild(top);
      feature.hidden = false;
      var page = fbPageFor(farms[0]);
      if (page) addFeed(top, page);
      farms = farms.slice(1);
    }
    farms.forEach(function (b) { grid.appendChild(farmCard(b)); });
    document.getElementById('farm-empty').hidden = true;
    var more = document.querySelector('.split-more[data-expand="farm-more"]');
    if (more) more.hidden = !farms.length;
  }

  function addToDirectory(list) {
    addFarmStands(list);
    list.forEach(function (b) {
      var panel = panelFor(b.category);
      if (!panel) return;
      var holder = panel.querySelector('.dir-member-list');
      var existing = holder.querySelectorAll('.dir-member');
      var key = norm(b.name);
      var before = null;
      for (var i = 0; i < existing.length; i++) {
        var n = norm((existing[i].querySelector('.dir-member-name') || {}).textContent);
        if (n === key) return; // already listed
        if (!before && n > key) before = existing[i];
      }
      holder.insertBefore(member(b), before);
    });
    // Re-run any search already typed so new listings are included.
    var box = document.getElementById('dir-search');
    if (box && box.value.trim()) box.dispatchEvent(new Event('input'));
  }

  function loadApproved() {
    if (!BUSINESS_API_URL || !document.getElementById('cat-grid')) return;
    fetch(BUSINESS_API_URL + '?type=businesses')
      .then(function (r) { return r.json(); })
      .then(function (data) { if (data && data.businesses) addToDirectory(data.businesses); })
      .catch(function () { /* directory still works without them */ });
  }

  /* ── Submission form ──────────────────────────────────── */
  function readLogo(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        var scale = Math.min(1, MAX_SIDE / Math.max(img.width, img.height));
        var c = document.createElement('canvas');
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        var ctx = c.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        resolve({ name: file.name, type: 'image/jpeg', data: c.toDataURL('image/jpeg', 0.88).split(',')[1] });
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('That file could not be read as an image. Please try a JPG or PNG.'));
      };
      img.src = url;
    });
  }

  function initForm() {
    var form = document.getElementById('biz-form');
    if (!form) return;
    var catSelect = form.querySelector('select[name="category"]');
    fillCategories(catSelect);
    // "List your farm stand" links pre-pick the category.
    document.querySelectorAll('[data-pick-category]').forEach(function (a) {
      a.addEventListener('click', function () { catSelect.value = a.getAttribute('data-pick-category'); });
    });
    var fileInput = form.querySelector('input[name="logo"]');
    var preview = form.querySelector('.ev-flyer-preview');
    var errorBox = form.querySelector('.ev-form-error');
    var submitBtn = form.querySelector('button[type="submit"]');

    fileInput.addEventListener('change', function () {
      preview.innerHTML = '';
      var f = fileInput.files[0];
      if (!f) { preview.hidden = true; return; }
      var img = el('img');
      img.alt = 'Logo preview';
      img.src = URL.createObjectURL(f);
      preview.appendChild(img);
      preview.hidden = false;
    });

    function fail(msg) {
      errorBox.textContent = msg;
      errorBox.hidden = false;
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Business';
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      errorBox.hidden = true;
      if (!BUSINESS_API_URL) { fail('Business submissions are not open yet. Please check back soon.'); return; }

      var fd = new FormData(form);
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      var file = fileInput.files[0];
      (file ? readLogo(file) : Promise.resolve(null)).then(function (image) {
        var payload = {
          kind: 'business',
          name: fd.get('name'),
          category: fd.get('category'),
          town: fd.get('town'),
          address: fd.get('address'),
          phone: fd.get('phone'),
          site: fd.get('site'),
          facebook: fd.get('facebook'),
          instagram: fd.get('instagram'),
          description: fd.get('description'),
          contactName: fd.get('contactName'),
          contactEmail: fd.get('contactEmail'),
          contactPhone: fd.get('contactPhone'),
          role: fd.get('role'),
          note: fd.get('note'),
          website: fd.get('website'), // honeypot
          image: image
        };
        // Plain text skips the CORS preflight, which Apps Script does not answer.
        return fetch(BUSINESS_API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        }).then(function (r) { return r.json(); });
      }).then(function (res) {
        if (!res || !res.ok) { fail((res && res.error) || 'Something went wrong. Please try again.'); return; }
        form.hidden = true;
        var thanks = document.getElementById('biz-thanks');
        thanks.hidden = false;
        thanks.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }).catch(function (err) {
        fail(err && err.message && err.message.indexOf('image') !== -1
          ? err.message
          : 'We could not send your business. Please check your connection and try again.');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initForm();
    loadApproved();
  });
})();
