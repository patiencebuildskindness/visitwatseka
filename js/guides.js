/* ============================================================
   Things to Do: Guide Generator
   Curated guides (Family Fun Day, Girls' Night Out, ...) plus a
   "Surprise Me" guide built at random from the places below.

   To add a place: add it to PLACES. `kinds` decides which random
   slots it can fill (eat, drink, treat, shop, do, pamper, outdoors).
   `kids: false` keeps it out of random guides when "Bringing
   kids" is checked. `season: [6, 10]` = only June to October.
   `dates: [[11, 26], [1, 2]]` = only Nov 26 to Jan 2. Places that
   share a `group` (same park) never land in one random guide.
   `map` overrides the address used for Map the Route.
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
    lakeview: {
      name: 'Lakeview Park', addr: '200 Brianna Dr.', link: '/places-to-go.html#park-lakeview',
      kinds: ['outdoors', 'do'], kids: true, group: 'lakeview',
      ideas: [
        'Walk the path around the pond and read this month\'s Story Walk book, picked by the Watseka Public Library.',
        'Race to the top of the faux rock climbing wall on the playground.',
        'Bring a pole and try for bass, bluegill or catfish. Ages 16 to 64 need an Illinois fishing license.',
        'Pick teams and play a round of sand volleyball.'
      ]
    },
    splash: {
      name: 'Lakeview Park Splash Pad', addr: '200 Brianna Dr.', link: '/places-to-go.html#park-lakeview',
      kinds: ['outdoors', 'do', 'treat'], kids: true, group: 'lakeview', season: [6, 8],
      ideas: [
        'Free, 8 AM to 10 PM. Bring towels and get soaked.',
        'Cool off at the free splash pad, then dry off on the walking path around the pond.'
      ]
    },
    legion: {
      name: 'Legion Park', addr: '968 S. 4th St.', link: '/places-to-go.html#park-legion',
      kinds: ['outdoors', 'do'], kids: true, group: 'legion',
      ideas: [
        'Play a round on the 9-hole disc golf course. Lowest score picks the next stop.',
        'Three playground areas. Try to hit all three.',
        'Take a walk on the paths and grab a bench for a breather.'
      ]
    },
    pool: {
      name: 'Watseka Swimming Pool', addr: '999 S. Legion St.', link: 'https://www.facebook.com/profile.php?id=61573923771000', external: true, linkLabel: 'Pool Updates',
      kinds: ['outdoors', 'do'], kids: true, group: 'legion', season: [6, 8],
      ideas: [
        'Cool off for $5 a person. Check their Facebook page for hours.',
        'Spend the afternoon at the pool. $5 daily entry.'
      ]
    },
    lights: {
      name: 'Drive-Thru Christmas Light Display', addr: '968 S. 4th St.', link: '/places-to-go.html#park-legion',
      kinds: ['do', 'outdoors'], kids: true, group: 'legion', dates: [[11, 26], [1, 2]],
      ideas: [
        'Hosted by the Chamber at Legion Park, 5 to 10 PM. Free, with donations welcome at the end of the trail.',
        'Turn up the Christmas music and cruise the lights at Legion Park. Free, 5 to 10 PM.',
        'Pajamas on, hot cocoa in hand. Drive the lights at Legion Park, 5 to 10 PM.'
      ]
    },
    kay: {
      name: 'Kay Park', addr: 'W. Walnut St. (next to Casey\'s)', map: 'Kay Park, Watseka, IL', link: '/places-to-go.html#park-kay',
      kinds: ['outdoors', 'do'], kids: true,
      ideas: [
        'A big playground with slides and swings, plus lots of grass to run.',
        'Spread out a blanket on the big lawn and let the kids play.',
        'Swing contest: who can go the highest?'
      ]
    },
    donovan: {
      name: 'Donovan Park', addr: 'S. 4th St.', map: 'Donovan Park, Watseka, IL', link: '/places-to-go.html#park-donovan',
      kinds: ['outdoors', 'do'], kids: true,
      ideas: [
        'Two playgrounds, swings, slides and a merry-go-round. Who can stay on the longest?',
        'The basketball hoops adjust, so even the littlest players can score.',
        'Pack a picnic and spread out on the grass in this quiet neighborhood park.'
      ]
    },
    peters: {
      name: 'Peters Park', addr: 'N. 6th St. & Sheridan St.', link: '/places-to-go.html#park-peters',
      kinds: ['outdoors', 'do'], kids: true,
      ideas: [
        'Bring rackets and play a few games on the tennis court.',
        'Pack a picnic and grab a shady table.',
        'Playground, ball field and plenty of shade on about 6 acres.'
      ]
    },
    hubbard: {
      name: 'Hubbard Park', addr: 'Chicago St. & Main St.', link: '/places-to-go.html#park-hubbard',
      kinds: ['outdoors', 'do'], kids: true,
      ideas: [
        'Shoot some hoops on the basketball court. Play HORSE, loser buys the shakes.',
        'Try out the brand-new playground.'
      ]
    },
    arcade: {
      name: 'Play It Again Arcade', addr: '123 N. 8th St.', link: '/places-to-go.html?q=Play%20It%20Again',
      kinds: ['do', 'treat'], kids: true,
      ideas: [
        'Grab a handful of tokens and see who can top the high score.',
        'Everyone picks one game to challenge the group. Winner picks the next stop.',
        'Pool your tickets and see what prize you can win together.'
      ]
    },
    rapidlanes: {
      name: 'Rapid Lanes', addr: '405 NW Greely St.', town: 'Iroquois', map: '405 NW Greely St, Iroquois, IL 60945', link: '/places-to-go.html?q=Rapid%20Lanes',
      kinds: ['do'], kids: true,
      ideas: [
        'Bowl a few frames in nearby Iroquois. Lowest score buys the snacks.',
        'Bumpers up for the little ones, bragging rights for everyone else.',
        'Make up team names and keep score for the whole group.'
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
        { when: 'Morning', place: ['market', 'lakeview'], tip: { lakeview: 'Walk the Story Walk around the pond and read this month\'s kids\' book, then climb the rock wall on the playground.' } },
        { when: 'Late Morning', place: ['library', 'gallery'], tip: { gallery: 'Everyone picks the piece they would hang in their bedroom.' } },
        { when: 'Lunch', place: 'monicals', tip: 'Let the kids pick the toppings. The house salad is a must for the grown-ups.' },
        { when: 'Afternoon', place: ['splash', 'pool', 'arcade', 'kay', 'donovan'], tip: { arcade: 'Tokens, high scores and prize tickets at Play It Again Arcade.', splash: 'Cool off at the free splash pad at Lakeview Park. Bring towels!', pool: 'Spend the afternoon at the Watseka Swimming Pool. $5 a person.', kay: 'Burn off lunch on the big playground at Kay Park.', donovan: 'Burn off lunch on the merry-go-round and two playgrounds at Donovan Park.' } },
        { when: 'Sweet Finish', place: 'steaknshake', tip: 'Hand-dipped milkshakes all around. Everyone tries a different flavor.' },
        { when: 'After Dark', place: 'lights', tip: 'Pajamas on, Christmas music up. Drive through the lights at Legion Park, 5 to 10 PM. Free!' }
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
        { when: 'Golden Hour', place: 'lakeview', tip: 'Take a slow walk around the pond at Lakeview Park before dinner.' },
        { when: 'Dinner', place: 'trios', tip: 'Hand-cut steaks and a cocktail from the bar. Check their page for this week\'s specials.' },
        { when: 'Holiday Bonus', place: 'lights', tip: 'Cruise the Drive-Thru Christmas Light Display at Legion Park, 5 to 10 PM. Free, with donations welcome.' },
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
      id: 'parks', icon: '\uD83C\uDF33', title: 'Park Hopper',
      tagline: 'Playgrounds, a Story Walk, a merry-go-round, disc golf and a pond. All free, all outside.',
      stops: [
        { when: 'Morning', place: 'lakeview', tip: 'Walk the Story Walk around the pond, then hit the rock climbing wall.' },
        { when: 'Cool Off', place: ['splash', 'pool'], tip: { splash: 'Free splash pad, right there at Lakeview. Bring towels.', pool: 'Head to the Watseka Swimming Pool. $5 a person.' } },
        { when: 'Next Stop', place: 'kay', tip: 'A big playground with slides and swings, plus a huge lawn to run.' },
        { when: 'Play Break', place: 'donovan', tip: 'Spin on the merry-go-round and try out both playgrounds.' },
        { when: 'Lunch', place: 'steaknshake', tip: 'Burgers and shakes to refuel.' },
        { when: 'Afternoon', place: 'legion', tip: 'Three playgrounds and a 9-hole disc golf course. Lowest score wins bragging rights.' },
        { when: 'Last Stop', place: 'peters', tip: 'Bring rackets for the tennis court or a ball for the field.' }
      ]
    },
    {
      id: 'gameday', icon: '🏈', title: 'Game Day Crew',
      tagline: 'BBQ, the big screen and a jukebox. Bring your loudest friends.',
      stops: [
        { when: 'Warm Up', place: 'hubbard', tip: 'Shoot some hoops at Hubbard Park before the game. Loser buys the first round.' },
        { when: 'Fuel Up', place: 'topper', tip: 'Slow-smoked BBQ. Come hungry.' },
        { when: 'Kickoff', place: 'traditions', tip: 'Grab a seat in front of the 100-inch screen. Darts at halftime.' },
        { when: 'Last Round', place: 'silo', tip: 'Wind down downtown with a cold one on tap.' },
        { when: 'Bonus Round', place: 'rapidlanes', tip: 'Not ready to call it a night? Bowl a few frames at Rapid Lanes in nearby Iroquois.' }
      ]
    }
  ];

  /* Random guide pieces */
  var TEMPLATES = [
    [{ when: 'Start Here', kinds: ['do', 'shop', 'outdoors'] }, { when: 'Browse', kinds: ['shop'] }, { when: 'Grab a Bite', kinds: ['eat'] }, { when: 'End on a High Note', kinds: ['drink', 'treat'] }],
    [{ when: 'Start With a Meal', kinds: ['eat'] }, { when: 'Get Outside', kinds: ['outdoors'] }, { when: 'Wander', kinds: ['shop'] }, { when: 'Treat Yourself', kinds: ['treat', 'drink'] }],
    [{ when: 'Kick It Off', kinds: ['pamper', 'shop'] }, { when: 'Lunch', kinds: ['eat'] }, { when: 'Afternoon', kinds: ['do', 'shop'] }, { when: 'Wind Down', kinds: ['drink', 'treat'] }],
    [{ when: 'First Stop', kinds: ['shop'] }, { when: 'Second Stop', kinds: ['do', 'outdoors'] }, { when: 'Third Stop', kinds: ['shop', 'pamper'] }, { when: 'Dinner', kinds: ['eat'] }]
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
    var d = new Date(), m = d.getMonth() + 1, md = m * 100 + d.getDate();
    if (p.dates) {
      var a = p.dates[0][0] * 100 + p.dates[0][1], b = p.dates[1][0] * 100 + p.dates[1][1];
      return a <= b ? (md >= a && md <= b) : (md >= a || md <= b);
    }
    if (!p.season) return true;
    return m >= p.season[0] && m <= p.season[1];
  }

  function poolFor(kinds, used, kidsOnly, skip) {
    return Object.keys(PLACES).filter(function (id) {
      var p = PLACES[id];
      if (used.indexOf(id) !== -1 || !inSeason(p)) return false;
      if (p.group && used.some(function (u) { return u !== skip && PLACES[u].group === p.group; })) return false;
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

  function randomStop(slot, used, kidsOnly, skip) {
    var pool = poolFor(slot.kinds, used, kidsOnly, skip);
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
    var addrs = [];
    stops.forEach(function (s) {
      var p = PLACES[s.id], a = p.map || (p.addr ? p.addr + TOWN : '');
      if (a && addrs[addrs.length - 1] !== a) addrs.push(a);
    });
    if (!addrs.length) return '';
    return 'https://www.google.com/maps/dir/' + addrs.map(function (a) {
      return encodeURIComponent(a);
    }).join('/') + '/';
  }

  function stopEl(s, i) {
    var p = PLACES[s.id];
    var li = el('li', 'gd-stop');
    li.appendChild(el('span', 'gd-num', String(i + 1)));
    var body = el('div', 'gd-stop-body');
    body.appendChild(el('div', 'gd-when', s.when));
    body.appendChild(el('div', 'gd-name', p.name));
    if (p.addr) body.appendChild(el('div', 'gd-addr', p.addr + ', ' + (p.town || 'Watseka')));
    body.appendChild(el('p', 'gd-tip', s.tip));
    var actions = el('div', 'gd-stop-actions');
    var a = el('a', 'gd-link', p.linkLabel || (p.external ? 'Book a Stay' : 'View Details'));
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
    var s = randomStop(slot, used, g.kidsOnly, g.stops[i].id);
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
