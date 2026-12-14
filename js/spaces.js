/* ============================================================
   Live & Work: Available Spaces + "List a Space" form
   Submissions go to the Spaces tab of the "Visit Watseka
   Events" Google Sheet (same Apps Script as events). Approved
   spaces are shown in Available Spaces.
   ============================================================ */

var SPACE_API_URL = 'https://script.google.com/macros/s/AKfycbwTDH8nIEx15IzDbsR5pxHwq-GxlsMjPDPxzwHFiRA_g22DohQBv6VrPW5w9f9xdqCQ/exec';

(function () {
  var MAX_SIDE = 1600; // photos are shrunk to this before upload
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function telHref(phone) {
    var digits = String(phone).replace(/\D/g, '');
    if (digits.length === 10) digits = '1' + digits;
    return digits.length === 11 ? 'tel:+' + digits : '';
  }

  function link(href, text, external) {
    var a = el('a', null, text);
    a.href = href;
    if (external) { a.target = '_blank'; a.rel = 'noopener'; }
    return a;
  }

  /* ── Approved spaces ──────────────────────────────────── */
  function card(s) {
    var c = el('article', 'lw-space');
    if (s.image) {
      var pic = el('div', 'lw-space-img');
      var img = el('img');
      img.src = s.image;
      img.alt = s.address;
      img.loading = 'lazy';
      pic.appendChild(img);
      c.appendChild(pic);
    }
    var body = el('div', 'lw-space-body');
    var tags = el('div', 'lw-space-tags');
    if (s.deal) tags.appendChild(el('span', 'news-tag development', s.deal));
    if (s.type) tags.appendChild(el('span', 'news-tag council', s.type));
    body.appendChild(tags);
    body.appendChild(el('h3', null, s.address + (s.town ? ', ' + s.town : '')));

    var facts = [s.sqft ? s.sqft.replace(/\s*(sq\.?\s*ft\.?|square feet)\s*$/i, '') + ' sq ft' : '', s.price].filter(Boolean);
    if (facts.length) body.appendChild(el('p', 'lw-space-facts', facts.join('  ·  ')));
    if (s.description) body.appendChild(el('p', 'lw-space-desc', s.description));

    var who = el('p', 'lw-space-contact');
    who.appendChild(el('strong', null, s.contactName));
    var tel = telHref(s.contactPhone);
    if (tel) { who.appendChild(document.createElement('br')); who.appendChild(link(tel, s.contactPhone)); }
    if (s.contactEmail) {
      who.appendChild(document.createElement('br'));
      who.appendChild(link('mailto:' + s.contactEmail + '?subject=' + encodeURIComponent('Space at ' + s.address), s.contactEmail));
    }
    body.appendChild(who);
    if (s.link) body.appendChild(link(s.link, 'Listing Details ›', true)).className = 'lw-space-more';

    if (s.listed) {
      var p = s.listed.split('-');
      body.appendChild(el('p', 'lw-space-listed', 'Listed ' + MONTHS[+p[1] - 1] + ' ' + p[0]));
    }
    c.appendChild(body);
    return c;
  }

  function loadSpaces() {
    var grid = document.getElementById('space-grid');
    if (!grid || !SPACE_API_URL) return;
    fetch(SPACE_API_URL + '?type=spaces')
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || !res.ok || !res.spaces || !res.spaces.length) return;
        res.spaces.forEach(function (s) { grid.appendChild(card(s)); });
        document.getElementById('space-empty').hidden = true;
      })
      .catch(function () { /* keep the "no spaces" message */ });
  }

  /* ── List a Space form ────────────────────────────────── */
  function readPhoto(file) {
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
        resolve({ name: file.name, type: 'image/jpeg', data: c.toDataURL('image/jpeg', 0.85).split(',')[1] });
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('That file could not be read as an image. Please try a JPG or PNG.'));
      };
      img.src = url;
    });
  }

  function initForm() {
    var form = document.getElementById('space-form');
    if (!form) return;
    var fileInput = form.querySelector('input[name="photo"]');
    var preview = form.querySelector('.story-preview');
    var errorBox = form.querySelector('.story-error');
    var submitBtn = form.querySelector('button[type="submit"]');
    var btnText = submitBtn.textContent;

    fileInput.addEventListener('change', function () {
      preview.innerHTML = '';
      var f = fileInput.files[0];
      if (!f) { preview.hidden = true; return; }
      var img = el('img');
      img.alt = 'Photo preview';
      img.src = URL.createObjectURL(f);
      preview.appendChild(img);
      preview.hidden = false;
    });

    function fail(msg) {
      errorBox.textContent = msg;
      errorBox.hidden = false;
      submitBtn.disabled = false;
      submitBtn.textContent = btnText;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      errorBox.hidden = true;
      var fd = new FormData(form);
      if (!String(fd.get('publicPhone')).trim() && !String(fd.get('publicEmail')).trim()) {
        fail('Please give a phone or email that interested people can use to reach you.');
        return;
      }
      if (!SPACE_API_URL) { fail('Listings are not open yet. Please email contact@visitwatseka.com.'); return; }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      var file = fileInput.files[0];
      (file ? readPhoto(file) : Promise.resolve(null)).then(function (image) {
        var payload = {
          kind: 'space',
          address: fd.get('address'),
          town: fd.get('town'),
          spaceType: fd.get('spaceType'),
          deal: fd.get('deal'),
          sqft: fd.get('sqft'),
          price: fd.get('price'),
          description: fd.get('description'),
          link: fd.get('link'),
          publicName: fd.get('publicName'),
          publicPhone: fd.get('publicPhone'),
          publicEmail: fd.get('publicEmail'),
          contactName: fd.get('contactName'),
          contactEmail: fd.get('contactEmail'),
          contactPhone: fd.get('contactPhone'),
          role: fd.get('role'),
          note: fd.get('note'),
          website: fd.get('website'), // honeypot
          image: image
        };
        // Plain text skips the CORS preflight, which Apps Script does not answer.
        return fetch(SPACE_API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        }).then(function (r) { return r.json(); });
      }).then(function (res) {
        if (!res || !res.ok) { fail((res && res.error) || 'Something went wrong. Please try again.'); return; }
        form.hidden = true;
        var thanks = document.getElementById('space-thanks');
        thanks.hidden = false;
        thanks.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }).catch(function (err) {
        fail(err && err.message && err.message.indexOf('image') !== -1
          ? err.message
          : 'We could not send your listing. Please check your connection and try again.');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    loadSpaces();
    initForm();
  });
})();
