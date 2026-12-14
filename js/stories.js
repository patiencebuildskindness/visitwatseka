/* ============================================================
   News & Development: "Share Your Story" form
   Submissions go to the Stories tab of the "Visit Watseka
   Events" Google Sheet (same Apps Script as events and
   businesses). Nothing here is shown on the site automatically.
   ============================================================ */

var STORY_API_URL = 'https://script.google.com/macros/s/AKfycbwTDH8nIEx15IzDbsR5pxHwq-GxlsMjPDPxzwHFiRA_g22DohQBv6VrPW5w9f9xdqCQ/exec';

(function () {
  var MAX_SIDE = 1600; // photos are shrunk to this before upload

  // Hide "first stories on the way" once a real post card is on the page.
  function toggleEmpty() {
    var grid = document.getElementById('news-grid');
    var empty = document.getElementById('news-empty');
    if (grid && empty) empty.hidden = !!grid.querySelector('.news-card');
  }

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
    var form = document.getElementById('story-form');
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
      var img = document.createElement('img');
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
      if (!STORY_API_URL) { fail('Story submissions are not open yet. Please email contact@visitwatseka.com.'); return; }

      var fd = new FormData(form);
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      var file = fileInput.files[0];
      (file ? readPhoto(file) : Promise.resolve(null)).then(function (image) {
        var payload = {
          kind: 'story',
          storyType: fd.get('storyType'),
          about: fd.get('about'),
          story: fd.get('story'),
          interview: fd.get('interview'),
          contactName: fd.get('contactName'),
          contactEmail: fd.get('contactEmail'),
          contactPhone: fd.get('contactPhone'),
          town: fd.get('town'),
          website: fd.get('website'), // honeypot
          image: image
        };
        // Plain text skips the CORS preflight, which Apps Script does not answer.
        return fetch(STORY_API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        }).then(function (r) { return r.json(); });
      }).then(function (res) {
        if (!res || !res.ok) { fail((res && res.error) || 'Something went wrong. Please try again.'); return; }
        form.hidden = true;
        var thanks = document.getElementById('story-thanks');
        thanks.hidden = false;
        thanks.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }).catch(function (err) {
        fail(err && err.message && err.message.indexOf('image') !== -1
          ? err.message
          : 'We could not send your story. Please check your connection and try again.');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    toggleEmpty();
    initForm();
  });
})();
