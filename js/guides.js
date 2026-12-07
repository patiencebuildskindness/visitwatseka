/* ============================================================
   Things to Do: Guide Generator
   Curated guides (Family Fun Day, Girls' Night Out, ...) plus a
   "Surprise Me" guide built at random from the places below.

   To add a place: add it to PLACES. `kinds` decides which random
   slots it can fill (eat, drink, treat, shop, do, pamper).
   `kids: false` keeps it out of random guides when "Bringing
   kids" is checked. `season: [6, 10]` = only June to October.
   To add a guide: add it to GUIDES. A stop's `place` can be a
   list; the first one that's open/in season and not already
   used in that guide is picked.
   ============================================================ */

(function () {
  var TOWN = ', Watseka, IL 60970';

  var PLACES = {
    market: {
      name: 'Downtown Watseka Farmers Market', addr: '121 W. Walnut St.', link: '/farmers-market/',
      kinds: ['do', 'eat'], kids: true, season: [6, 10],
      ideas: [
        'Saturdays 7 AM to noon, June through October. Come early for the best produce and stay for the live music.',
        'Give everyone a few dollars and see who brings back the best find.',
        'Grab breakfast from a vendor and eat it on the go while you browse.'
      ]
    },
    museum: {
      name: 'Old Courthouse Museum', addr: '103 W. Cherry St.', link: '/history.html',
      kinds: ['do'], kids: true,
      ideas: [
        'Home of the Iroquois County Historical Society. Open Mon to Fri, 10 AM to 4 PM, and the first Sunday of the month, 1 to 4 PM.',
        'Find the Native American artifacts collection and pick a favorite piece.',
        'Ask about the Hubbard Trail, the old trading route that ran right through Watseka.'
      ]
    },
    library: {
      name: 'Watseka Public Library', addr: '201 S. Fourth St.', link: '/places-to-go.html?q=Watseka%20Public%20Library',
      kinds: ['do'], kids: true,
      ideas: [
        'Browse the shelves and check their page for story times and programs.',
        'Everyone picks a book for someone else in the group.',
        'Find a book about Iroquois County history and look up something you never knew.'
      ]
    },
    gallery: {
      name: 'Ingram Atelier', addr: '203 1/2 E. Walnut St.', link: '/places-to-go.html?q=Ingram%20Atelier',
      kinds: ['do', 'shop'], kids: true,
      ideas: [
        'A father-and-daughter gallery of original art. Ask about the story behind a piece.',
        'Everyone picks the piece they would hang in their living room.',
        'See original art made right here in downtown Watseka.'
      ]
    },
    silo: {
      name: 'The Silo Pub & Eatery', addr: '117 W. Walnut St.', link: '/places-to-go.html?q=The%20Silo',
      kinds: ['eat', 'drink'], kids: true,
      ideas: [
        'A downtown staple. Ask about the daily specials.',
        'Hearty pub fare and a cold drink on tap.',
        'Order something you have never tried before.'
      ]
    },
    bookish: {
      name: 'Bookish Book Cafe & Wine Bar', addr: '131 E. Walnut St.', link: '/places-to-go.html?q=Bookish',
      kinds: ['drink', 'treat', 'shop'], kids: true,
      ideas: [
        'Grab a glass and a cozy corner. Books and wine, what more do you need?',
        'Pick a book by its cover only. No reading the back!',
        'Swap book recommendations and leave with one new read each.'
      ]
    },
    topper: {
      name: 'The Topper', addr: '1898 N. State Rt. 1', link: '/places-to-go.html?q=The%20Topper',
      kinds: ['eat', 'drink'], kids: true,
      ideas: [
        'Slow-smoked BBQ with a loyal local following.',
        'Ask a regular what to order. They will tell you.',
        'Come hungry. This is BBQ country.'
      ]
    },
    traditions: {
      name: 'Traditions', addr: '104 W. Walnut St.', link: '/places-to-go.html?q=Traditions',
      kinds: ['drink'], kids: false,
      ideas: [
        'Catch the game on the 100-inch screen.',
        'Challenge your crew to a round of darts. Loser buys the next round.',
        'Pick the jukebox songs and take advantage of happy hour.'
      ]
    },
    monicals: {
      name: "Monical's Pizza", addr: '1998 E 2100 N Rd', link: "/places-to-go.html?q=Monical's",
      kinds: ['eat'], kids: true,
      ideas: [
        'Thin crust pizza for the whole table.',
        'Do not skip the house salad with that famous sweet-and-tangy dressing.',
        'Let the youngest person pick the toppings.'
      ]
    },
    steaknshake: {
      name: "Steak 'n Shake", addr: '1520 E. Walnut St.', link: "/places-to-go.html?q=Steak%20'n%20Shake",
      kinds: ['eat', 'treat'], kids: true,
      ideas: [
        'Hand-dipped milkshakes all around.',
        'Burgers, fries and a shake. A classic for a reason.',
        'Everyone orders a different shake flavor and shares a sip.'
      ]
    },
    trios: {
      name: 'Trios Steakhouse', addr: '1140 E. Walnut St.', link: '/places-to-go.html?q=Trios',
      kinds: ['eat', 'drink'], kids: true,
      ideas: [
        'Hand-cut steaks and a specialty cocktail from the bar.',
        'Ask about this week\'s specials.',
        'Split an appetizer and order dessert. You earned it.'
      ]
    },
    simply: {
      name: 'Simply Country Shoppe', addr: '106 E. Walnut St.', link: '/places-to-go.html?q=Simply%20Country',
      kinds: ['shop'], kids: true,
      ideas: [
        'Country gifts and home decor. Find something for your front porch.',
        'Pick out a little gift for someone who isn\'t with you today.',
        'Browse for a seasonal decoration to take home.'
      ]
    },
    harbor: {
      name: 'Harbor House Resale Shoppe', addr: '100 E. Walnut St.', link: '/places-to-go.html?q=Harbor%20House',
      kinds: ['shop'], kids: true,
      ideas: [
        'Great finds at great prices, and every purchase supports Harbor House.',
        'Set a $10 budget and see who scores the best treasure.',
        'Look for one thing you never knew you needed.'
      ]
    },
    marys: {
      name: "Mary's Emporium", addr: '132 W. Walnut St.', link: "/places-to-go.html?q=Mary's%20Emporium",
      kinds: ['shop'], kids: true,
      ideas: [
        'Part salvage grocery, part marketplace. A true treasure hunt under one roof.',
        'The stock changes all the time, so grab what you love before it\'s gone.',
        'Find the most unexpected item in the store and show the group.'
      ]
    },
    myclozet: {
      name: 'MyClozet2yourz', addr: '102 S. Fourth St.', link: '/places-to-go.html?q=MyClozet2yourz',
      kinds: ['shop'], kids: true,
      ideas: [
        'Look good for less. Hunt for a new favorite piece.',
        'Put together a full outfit for someone else in your group.',
        'Find something to wear out tonight.'
      ]
    },
    flowers: {
      name: 'The Flower Social', addr: '213 N. Third St.', link: '/places-to-go.html?q=The%20Flower%20Social',
      kinds: ['shop'], kids: true,
      ideas: [
        'Pick up a fresh bouquet. Flowers make any outing feel special.',
        'Grab a single stem for each person in your group.',
        'Choose flowers in a color that matches your mood today.'
      ]
    },
    xo: {
      name: 'XO Nail Salon', addr: '129 E. Walnut St.', link: '/places-to-go.html?q=XO%20Nail',
      kinds: ['pamper'], kids: true,
      ideas: [
        'Fresh nails before the fun starts. Call ahead to book.',
        'Everyone picks a color for the person next to them.',
        'Treat yourself. Call ahead so they can fit your group in.'
      ]
    },
    roff: {
      name: 'The Roff House Bed & Breakfast', addr: '', link: 'https://www.airbnb.com/rooms/39533310',
      kinds: ['stay'], kids: true, external: true,
      ideas: [
        'Stay the night in the 1868 home where the famous Watseka Wonder case unfolded. Book through Airbnb.'
      ]
    }
  };

  var GUIDES = [
    {
      id: 'family', icon: '🎈', title: 'Family Fun Day',
      tagline: 'A full day the whole crew will love, from books and history to milkshakes.',
      stops: [
        { when: 'Morning', place: ['market', 'library'] },
        { when: 'Late Morning', place: ['library', 'gallery'], tip: { gallery: 'Everyone picks the piece they would hang in their bedroom.' } },
        { when: 'Lunch', place: 'monicals', tip: 'Let the kids pick the toppings. The house salad is a must for the grown-ups.' },
        { when: 'Afternoon', place: 'museum', tip: 'Kids love the Native American artifacts. Open weekdays 10 to 4 and the first Sunday of the month, 1 to 4.' },
        { when: 'Sweet Finish', place: 'steaknshake', tip: 'Hand-dipped milkshakes all around. Everyone tries a different flavor.' }
      ]
    },
    {
      id: 'girls', icon: '💅', title: "Girls' Night Out",
      tagline: 'Nails, a little shopping, a great dinner and a glass of wine to end the night.',
      stops: [
        { when: 'Get Ready', place: 'xo', tip: 'Start with fresh nails. Call ahead so they can fit your whole group in.' },
        { when: 'Browse', place: ['harbor', 'simply'], tip: 'Wander and treasure hunt together, and every purchase supports Harbor House. Everyone finds one thing for under $10.' },
        { when: 'Dinner', place: 'trios', tip: 'Order a round of specialty cocktails and split dessert.' },
        { when: 'Nightcap', place: 'bookish', tip: 'Wind down with a glass of wine and a cozy corner. Everyone leaves with a book recommendation.' }
      ]
    },
    {
      id: 'date', icon: '🌹', title: 'Date Night',
      tagline: 'Flowers, steak and wine. A small-town date night done right.',
      stops: [
        { when: 'Before', place: 'flowers', tip: 'Pick up a bouquet to kick the night off right.' },
        { when: 'Dinner', place: 'trios', tip: 'Hand-cut steaks and a cocktail from the bar. Check their page for this week\'s specials.' },
        { when: 'After Dinner', place: 'bookish', tip: 'Share a bottle of wine and pick out a book for each other.' },
        { when: 'Make It a Weekend', place: 'roff', tip: 'Stay the night in a historic 1868 Victorian home. Book through Airbnb.' }
      ]
    },
    {
      id: 'history', icon: '🏛️', title: 'History Buff',
      tagline: 'Old courthouses, the Hubbard Trail and the most famous ghost story in Illinois.',
      stops: [
        { when: 'Morning', place: 'museum', tip: 'Start at the Old Courthouse Museum. Open Mon to Fri, 10 AM to 4 PM, and the first Sunday of the month, 1 to 4 PM.' },
        { when: 'Lunch', place: 'silo', tip: 'Grab lunch at a downtown staple, a short walk from the museum.' },
        { when: 'Afternoon', place: 'gallery', tip: 'Stroll Walnut Street and stop into this downtown gallery of original art.' },
        { when: 'Stay the Night', place: 'roff', tip: 'Sleep in the house where the Watseka Wonder case unfolded. Read the story on our History page first, if you dare.' }
      ]
    },
    {
      id: 'treasure', icon: '🔍', title: 'Treasure Hunter',
      tagline: 'Resale, salvage and one-of-a-kind finds. Bring a big bag.',
      stops: [
        { when: 'First Stop', place: 'harbor', tip: 'Great prices, and every purchase supports Harbor House.' },
        { when: 'Next Up', place: 'marys', tip: 'Stock changes all the time. If you love it, grab it.' },
        { when: 'Refuel', place: 'silo', tip: 'Rest your feet and compare finds over lunch.' },
        { when: 'Keep Hunting', place: 'myclozet', tip: 'Look good for less. Hunt for a new favorite piece.' },
        { when: 'Last Stop', place: 'simply', tip: 'Finish with country gifts and home decor.' }
      ]
    },
    {
      id: 'gameday', icon: '🏈', title: 'Game Day Crew',
      tagline: 'BBQ, the big screen and a jukebox. Bring your loudest friends.',
      stops: [
        { when: 'Fuel Up', place: 'topper', tip: 'Slow-smoked BBQ. Come hungry.' },
        { when: 'Kickoff', place: 'traditions', tip: 'Grab a seat in front of the 100-inch screen. Darts at halftime.' },
        { when: 'Last Round', place: 'silo', tip: 'Wind down downtown with a cold one on tap.' }
      ]
    }
  ];

  /* Random guide pieces */
  var TEMPLATES = [
    [{ when: 'Start Here', kinds: ['do', 'shop'] }, { when: 'Browse', kinds: ['shop'] }, { when: 'Grab a Bite', kinds: ['eat'] }, { when: 'End on a High Note', kinds: ['drink', 'treat'] }],
    [{ when: 'Start With a Meal', kinds: ['eat'] }, { when: 'Explore', kinds: ['do'] }, { when: 'Wander', kinds: ['shop'] }, { when: 'Treat Yourself', kinds: ['treat', 'drink'] }],
    [{ when: 'Kick It Off', kinds: ['pamper', 'shop'] }, { when: 'Lunch', kinds: ['eat'] }, { when: 'Afternoon', kinds: ['do', 'shop'] }, { when: 'Wind Down', kinds: ['drink', 'treat'] }],
    [{ when: 'First Stop', kinds: ['shop'] }, { when: 'Second Stop', kinds: ['do'] }, { when: 'Third Stop', kinds: ['shop', 'pamper'] }, { when: 'Dinner', kinds: ['eat'] }]
  ];
  var TITLES = [
    'The Walnut Street Wander', 'The Spontaneous Saturday', 'The Wild Card Day', 'The Hometown Shuffle',
    'The Roll of the Dice', 'The Mystery Tour', 'The Something New', 'The Choose-Nothing Adventure',
    'The Lucky Draw', 'The Iroquois County Curveball'
  ];
  var TWISTS = [
    'Today\'s twist: whoever is driving picks the music all day.',
    'Today\'s twist: take a group photo at every stop.',
    'Today\'s twist: say yes to the first thing someone suggests at each stop.',
    'Today\'s twist: everyone has to try something they have never had before.',
    'Today\'s twist: leave your phone in your pocket until the last stop.',
    'Today\'s twist: the youngest person in the group picks dessert.',
    'Today\'s twist: compliment a local at every stop.',
    'Today\'s twist: one person keeps a list of the best moment at each stop.'
  ];

  /* ── helpers ─────────────────────────────────────────── */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function rnd(n) { return Math.floor(Math.random() * n); }

  function inSeason(p) {
    if (!p.season) return true;
    var m = new Date().getMonth() + 1;
    return m >= p.season[0] && m <= p.season[1];
  }

  function poolFor(kinds, used, kidsOnly) {
    return Object.keys(PLACES).filter(function (id) {
      var p = PLACES[id];
      if (used.indexOf(id) !== -1 || !inSeason(p)) return false;
      if (kidsOnly && !p.kids) return false;
      return p.kinds.some(function (k) { return kinds.indexOf(k) !== -1; });
    });
  }

  /* ── build guides ────────────────────────────────────── */
  function curated(g) {
    var used = [];
    var stops = [];
    g.stops.forEach(function (s) {
      var opts = [].concat(s.place);
      for (var i = 0; i < opts.length; i++) {
        var id = opts[i];
        if (used.indexOf(id) === -1 && PLACES[id] && inSeason(PLACES[id])) {
          used.push(id);
          var tip = s.tip;
          if (tip && typeof tip === 'object') tip = tip[id];
          stops.push({ when: s.when, id: id, tip: tip || PLACES[id].ideas[0] });
          return;
        }
      }
    });
    return { kind: 'curated', id: g.id, icon: g.icon, title: g.title, tagline: g.tagline, stops: stops };
  }

  function randomStop(slot, used, kidsOnly) {
    var pool = poolFor(slot.kinds, used, kidsOnly);
    if (!pool.length) return null;
    var id = pick(pool);
    var idea = rnd(PLACES[id].ideas.length);
    return { when: slot.when, id: id, idea: idea, tip: PLACES[id].ideas[idea] };
  }

  function random(kidsOnly) {
    var t = rnd(TEMPLATES.length);
    var used = [];
    var stops = [];
    TEMPLATES[t].forEach(function (slot) {
      var s = randomStop(slot, used, kidsOnly);
      if (s) { used.push(s.id); stops.push(s); }
    });
    return { kind: 'random', tpl: t, titleIdx: rnd(TITLES.length), twistIdx: rnd(TWISTS.length), kidsOnly: kidsOnly, stops: stops };
  }

  /* Share links: #guide=family or #guide=r.<tpl>.<title>.<twist>.<k>.<id>-<idea>~... */
  function encode(g) {
    if (g.kind === 'curated') return g.id;
    return ['r', g.tpl, g.titleIdx, g.twistIdx, g.kidsOnly ? 1 : 0,
      g.stops.map(function (s) { return s.id + '-' + s.idea; }).join('~')].join('.');
  }

  function decode(code) {
    if (!code) return null;
    for (var i = 0; i < GUIDES.length; i++) if (GUIDES[i].id === code) return curated(GUIDES[i]);
    var parts = code.split('.');
    if (parts[0] !== 'r' || parts.length !== 6) return null;
    var tpl = TEMPLATES[+parts[1]];
    if (!tpl) return null;
    var stops = [];
    parts[5].split('~').forEach(function (bit, i) {
      var m = bit.split('-');
      var p = PLACES[m[0]];
      if (!p || !tpl[i]) return;
      var idea = Math.min(+m[1] || 0, p.ideas.length - 1);
      stops.push({ when: tpl[i].when, id: m[0], idea: idea, tip: p.ideas[idea] });
    });
    if (!stops.length) return null;
    return {
      kind: 'random', tpl: +parts[1],
      titleIdx: Math.min(+parts[2] || 0, TITLES.length - 1),
      twistIdx: Math.min(+parts[3] || 0, TWISTS.length - 1),
      kidsOnly: parts[4] === '1', stops: stops
    };
  }

  /* ── render ──────────────────────────────────────────── */
  var root, out, current;

  function mapUrl(stops) {
    var addrs = stops.map(function (s) { return PLACES[s.id].addr; }).filter(Boolean);
    if (!addrs.length) return '';
    return 'https://www.google.com/maps/dir/' + addrs.map(function (a) {
      return encodeURIComponent(a + TOWN);
    }).join('/') + '/';
  }

  function stopEl(s, i) {
    var p = PLACES[s.id];
    var li = el('li', 'gd-stop');
    li.appendChild(el('span', 'gd-num', String(i + 1)));
    var body = el('div', 'gd-stop-body');
    body.appendChild(el('div', 'gd-when', s.when));
    body.appendChild(el('div', 'gd-name', p.name));
    if (p.addr) body.appendChild(el('div', 'gd-addr', p.addr + ', Watseka'));
    body.appendChild(el('p', 'gd-tip', s.tip));
    var actions = el('div', 'gd-stop-actions');
    var a = el('a', 'gd-link', p.external ? 'Book a Stay' : 'View Details');
    a.href = p.link;
    if (p.external) { a.target = '_blank'; a.rel = 'noopener'; }
    actions.appendChild(a);
    if (current.kind === 'random') {
      var swap = el('button', 'gd-swap', 'Swap This Stop');
      swap.type = 'button';
      swap.addEventListener('click', function () { swapStop(i); });
      actions.appendChild(swap);
    }
    body.appendChild(actions);
    li.appendChild(body);
    return li;
  }

  function render(g, scroll) {
    current = g;
    out.innerHTML = '';
    out.hidden = false;

    var head = el('div', 'gd-out-head');
    if (g.kind === 'random') {
      head.appendChild(el('div', 'gd-out-eyebrow', 'Your Random Guide'));
      head.appendChild(el('h3', 'gd-out-title', TITLES[g.titleIdx]));
      head.appendChild(el('p', 'gd-out-tag', TWISTS[g.twistIdx]));
    } else {
      head.appendChild(el('div', 'gd-out-eyebrow', 'Watseka Guide'));
      head.appendChild(el('h3', 'gd-out-title', g.icon + ' ' + g.title));
      head.appendChild(el('p', 'gd-out-tag', g.tagline));
    }
    out.appendChild(head);

    var ol = el('ol', 'gd-stops');
    g.stops.forEach(function (s, i) { ol.appendChild(stopEl(s, i)); });
    out.appendChild(ol);

    var bar = el('div', 'gd-out-actions');
    if (g.kind === 'random') {
      var again = el('button', 'btn btn-primary', '🎲 Roll Again');
      again.type = 'button';
      again.addEventListener('click', function () { render(random(kidsBox.checked), false); });
      bar.appendChild(again);
    }
    var map = mapUrl(g.stops);
    if (map) {
      var m = el('a', 'btn btn-secondary', 'Map the Route');
      m.href = map; m.target = '_blank'; m.rel = 'noopener';
      bar.appendChild(m);
    }
    var share = el('button', 'btn btn-outline', 'Copy Link');
    share.type = 'button';
    share.addEventListener('click', function () { copyLink(share); });
    bar.appendChild(share);
    out.appendChild(bar);
    out.appendChild(el('p', 'gd-note', 'Hours change with the seasons, so check each stop\'s page before you head out.'));

    history.replaceState(null, '', '#guide=' + encode(g));
    root.querySelectorAll('.gd-card').forEach(function (c) {
      var on = (g.kind === 'random' && c.dataset.guide === 'random') || c.dataset.guide === g.id;
      c.classList.toggle('active', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (scroll) out.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function swapStop(i) {
    var g = current;
    var slot = TEMPLATES[g.tpl][i] || { when: g.stops[i].when, kinds: PLACES[g.stops[i].id].kinds };
    var used = g.stops.map(function (s) { return s.id; });
    var s = randomStop(slot, used, g.kidsOnly);
    if (!s) return;
    s.when = g.stops[i].when;
    g.stops[i] = s;
    render(g, false);
    var li = out.querySelectorAll('.gd-stop')[i];
    if (li) li.classList.add('gd-fresh');
  }

  function copyLink(btn) {
    var url = location.href;
    function done() {
      var old = btn.textContent;
      btn.textContent = 'Link Copied!';
      setTimeout(function () { btn.textContent = old; }, 1800);
    }
    if (navigator.share && /Mobi|Android/i.test(navigator.userAgent)) {
      navigator.share({ title: 'A Watseka Guide', url: url }).catch(function () {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(done, function () { prompt('Copy this link:', url); });
    } else {
      prompt('Copy this link:', url);
    }
  }

  /* ── init ────────────────────────────────────────────── */
  var kidsBox;

  document.addEventListener('DOMContentLoaded', function () {
    root = document.getElementById('guides');
    if (!root) return;
    out = document.getElementById('gd-out');
    kidsBox = document.getElementById('gd-kids');
    var grid = document.getElementById('gd-grid');

    GUIDES.forEach(function (g) {
      var b = el('button', 'gd-card');
      b.type = 'button';
      b.dataset.guide = g.id;
      b.setAttribute('aria-pressed', 'false');
      b.appendChild(el('span', 'gd-card-icon', g.icon));
      b.appendChild(el('span', 'gd-card-title', g.title));
      b.appendChild(el('span', 'gd-card-tag', g.tagline));
      b.addEventListener('click', function () { render(curated(g), true); });
      grid.appendChild(b);
    });

    document.getElementById('gd-surprise').addEventListener('click', function () {
      render(random(kidsBox.checked), true);
    });

    var m = location.hash.match(/^#guide=(.+)$/);
    if (m) {
      var g = decode(decodeURIComponent(m[1]));
      if (g) {
        if (g.kind === 'random') kidsBox.checked = g.kidsOnly;
        render(g, false);
        setTimeout(function () { root.scrollIntoView({ block: 'start' }); }, 50);
      }
    }
  });
})();
