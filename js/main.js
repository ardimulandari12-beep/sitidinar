var NAME = { web: 'Website', dash: 'Dashboard' };
var W = [
  ['web','travel','TravelVoyage Website','Travel · Landing page','A modern travel website that highlights stunning destinations and exclusive tour packages. A clean grid, bold typography and immersive imagery create an engaging experience that inspires people to explore and book their next adventure with ease.'],
  ['web','woodestate','WoodEstate Website','Real estate · Landing page','A real estate website designed to help people find and invest in their ideal home with ease. A clean grid, bold typography and warm home imagery create an elegant, trustworthy impression, highlighting the company\u2019s achievements, experience and guidance through every step of buying a home.'],
  ['web','elca','Elca Professional Website','Interior & architecture · Company profile','A company website for an interior and installation studio, presenting large-scale projects with rich, full-bleed photography and a confident dark layout.'],
  ['web','capitalcraft','CapitalCraft Website','Fintech · Landing page','A fintech product website that empowers people to manage and grow their investments with confidence. The design focuses on clarity, accessibility and trust, helping users track assets, analyse financial data and make informed decisions.'],
  ['web','pixelpulse','PixelPulse Agency Website','Creative agency · Company profile','A modern website for a creative agency that presents its story, values and achievements through a clean, dynamic layout, built to earn trust and attract clients by showcasing creativity, innovation and growth.'],
  ['web','jobseeker','PixelPulse Jobseeker Website','Job platform · Web app','A job platform website that connects professionals with top global companies. The design focuses on clarity, accessibility and trust, so people can easily find opportunities that match their skills and goals.'],
  ['web','architetic','Architetic Website','Architecture · Company profile','A website for an architecture firm that combines elegant typography, structured layouts and professional imagery to convey creativity and precision, showcasing experience, global clients and completed projects.'],
  ['dash','sales','Management Sales Dashboard','Fashion retail · Analytics','A sales dashboard that brings together key performance metrics, product monitoring and clear data visualisation to support data-driven fashion business management.'],
  ['dash','hr','HR & Operations Dashboard','HR · Employee management','Busy Beez is an employee management dashboard that simplifies monitoring of team performance, attendance and daily activity, with company overview, weekly attendance, time-off requests and clock in/out in a clean, clear interface.']
];
var U = 'https://ui8.net/enver-studio-ffdda4/products/';
var K = [
  ['food-and-drink','Delivereat \u2013 Food and Drink Mobile Apps UI Kit','Mobile App','food-and-drink-mobile-apps-ui-kit','A food delivery and ordering app with 40+ screens, built around a clean, easy-to-follow customer journey.'],
  ['podcast-platform','Podcast Platform Website UI Kit','Website','podcast-platform-website-ui-kit','35+ screens for a podcast platform, from landing page to pricing, testimonials and uploads, for web and mobile.'],
  ['school-dashboard','School Dashboard Web Template','Dashboard','school-dashboard-web-template','15+ responsive screens for attendance, scheduling, analytics and notifications, built with Next.js.'],
  ['elearning-dashboard','E-Learning Dashboard Templates','Dashboard','e-learning-dashboard-templates','20+ screens for students and instructors: course management, progress tracking and session scheduling, built with Next.js.'],
  ['salon','Salon Service Mobile App UI Kit','Mobile App','salon-service-mobile-app-ui-kit','45+ screens for beauty and lifestyle apps, from browsing products to booking salon services.'],
  ['influencer','Influencer Mobile App UI Kit','Mobile App','influencer-mobile-app-ui-kit','50+ screens for creators and brand collaborations: profiles, engagement tracking, brand deals and monetisation.'],
  ['taxi','Online Taxi Mobile App UI Kit','Mobile App','online-taxi-mobile-app-ui-kit','45+ screens for taxi booking, from registration to real-time ride tracking.'],
  ['marketing','Marketing Mobile App UI Kit','Mobile App','marketing-mobile-app-ui-kit','35+ screens for campaigns, commission tracking, referrals, payments and article feeds, in light and dark mode.'],
  ['video-editor','Video Editor App UI Kit','Mobile App','video-editor-app-ui-kit','45+ screens with trimming, filters, transitions, multi-layer editing and real-time previews.'],
  ['diet','Diet Tracker App UI Kit','Mobile App','diet-tracker-app-ui-kit','50+ screens for meal and calorie tracking, fasting timers, water reminders and progress charts.'],
  ['wallet','Digital Wallet App UI Kit','Mobile App','digital-wallet--app-ui-kit','55+ screens from onboarding to transfers, budgeting, real-time tracking and bill payments.'],
  ['solar','Solar Panel App UI Kit','Mobile App','solar-panel-app-ui-kit','50+ screens for browsing products, scheduling installation and tracking maintenance and energy use.'],
  ['car-rent','Car Rent App UI Kit','Mobile App','car-rent-app-ui-kit','45+ screens for choosing, booking and paying for a rental car, with real-time availability.'],
  ['sleep','Sleep & Meditation App UI Kit','Mobile App','sleep--meditation-app-ui-kit','40+ calming screens for sleep tracking, meditation sessions and soothing sounds.'],
  ['podcast-v2','Podcast Mobile App UI Kit V.2','Mobile App','podcast-mobile-app-ui-kit-v2','50+ screens with personalised feeds, search, playlists, podcast creation and comments.'],
  ['internet','Internet Provider App UI Kit V1','Mobile App','internet-provider-app-ui-kit-v1','35+ screens for plan management, data usage tracking and billing.'],
  ['healthcare','Healthcare Mobile App UI Kit','Mobile App','healthcare-mobile-app-ui-kit','45+ screens for appointments, consultations, medication purchases and health tracking.'],
  ['social','Social Media Mobile App UI Kit','Mobile App','social-media-mobile-app-ui-kit','40+ interactive screens for feeds, real-time updates and profile management.'],
  ['insurance','Insurance App UI Kit','Mobile App','insurance-app-ui-kit','35+ screens for claims, policy management, quotes, document upload and support chat.'],
  ['bike','Bike Ride Tracker App UI Kit','Mobile App','bike-ride-tracker-app-ui-kit','30+ screens for ride tracking, analytics, community events and goal setting.'],
  ['charging','Car Charging App UI Kit','Mobile App','car-charging-app-ui-kit','35+ screens for finding chargers, navigating to stations, paying and reviewing charging history.'],
  ['job-finder','Job Finder App UI Kit V2','Mobile App','job-finder-app-ui-kit-v2','30+ screens for job search, applications, employer messages and progress tracking.'],
  ['scooter','Scooter Rent App UI Kit','Mobile App','scooter-rent-app-ui-kit','35+ screens for finding, renting and riding scooters with live map tracking.'],
  ['step','Step Tracker App UI Kit','Mobile App','step-tracker-app-ui-kit','35+ screens for steps, distance, calories, goals and running challenges.'],
  ['food-shopping','Food Shopping App UI Kit','Mobile App','food-shopping-app-ui-kit','45+ screens for grocery shopping: smart search, checkout and live order tracking.'],
  ['task','Task Manager App UI Kit V.2','Mobile App','task-manager-app-ui-kit-v2','40+ screens for tasks and team collaboration, with chat, reminders and biometric login.'],
  ['media','Media Creation Mobile App UI Kit','Mobile App','media-creation-mobile-app-ui-kit','40+ screens for photo editing, albums, uploads and creator portfolios.']
];

/* Websites & dashboards: uniform cards */
var gp = document.getElementById('g-proj');
W.forEach(function (w, i) {
  var b = document.createElement('button');
  b.className = 'pc sc'; b.id = 'p-' + w[1]; b.dataset.i = i;
  b.innerHTML = '<span class="im contain"><img loading="lazy" src="src/img/' + w[1] + '.webp" alt="' + w[2] + ' preview"></span>' +
    '<span class="row"><h4>' + w[2] + '</h4><span class="cat">' + NAME[w[0]] + '</span></span><p>' + w[3].replace(/ \u00b7 /g, ', ') + '</p>';
  gp.appendChild(b);
});

/* UI8 kits */
var g8 = document.getElementById('g-ui8');
K.forEach(function (k) {
  var a = document.createElement('a');
  a.className = 'kit'; a.href = U + k[3];
  a.innerHTML = '<span class="cv"><img loading="lazy" src="src/img/ui8-' + k[0] + '.webp" alt=""></span><span class="meta"><span>' + k[2] + '</span><span>UI8 \u2197</span></span><h4>' + k[1] + '</h4>';
  g8.appendChild(a);
});

/* View all + tabs */
var allW = document.getElementById('all-work'), tog = document.getElementById('toggle-all');
tog.addEventListener('click', function () {
  var open = allW.hidden;
  allW.hidden = !open; tog.setAttribute('aria-expanded', String(open));
  tog.innerHTML = open ? 'Show less <span class="arrow">\u2191</span>' : 'View all projects <span class="cnt">41</span> <span class="arrow">\u2193</span>';
  if (open) allW.scrollIntoView({ behavior: 'smooth', block: 'start' });
  else document.getElementById('work').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
document.querySelectorAll('.tabs .f').forEach(function (t) {
  t.addEventListener('click', function () {
    document.querySelectorAll('.tabs .f').forEach(function (x) { var on = x === t; x.classList.toggle('on', on); x.setAttribute('aria-selected', String(on)); });
    document.querySelectorAll('.panel').forEach(function (p) { p.hidden = p.dataset.p !== t.dataset.t; });
  });
});

/* Showcase sheet + quote */
var scrim = document.getElementById('scrim'), sb = document.getElementById('sb'), last = null, cur = 0;
function openSheet(html) { sb.innerHTML = html; document.getElementById('sheet').scrollTop = 0; scrim.classList.add('open'); scrim.setAttribute('aria-hidden', 'false'); document.getElementById('x').focus(); }
function closeSheet() { scrim.classList.remove('open'); scrim.setAttribute('aria-hidden', 'true'); if (last) last.focus(); }
function project(i) {
  cur = i; var w = W[i], parts = w[3].split(' · ');
  return '<div class="pic"><img src="src/img/' + w[1] + '.webp" alt="' + w[2] + '"></div><div class="body">' +
    '<span class="meta">Visual showcase · ' + NAME[w[0]] + '</span><h2>' + w[2] + '</h2>' +
    '<div class="facts"><div><small>Category</small><span>' + NAME[w[0]] + '</span></div><div><small>Type</small><span>' + parts[0] + '</span></div><div><small>Role</small><span>UI design</span></div></div>' +
    '<p>' + w[4] + '</p>' +
    '<button class="btn dark" data-quote id="sim-quote" style="justify-self:start">Start a similar project <span class="arrow">→</span></button>' +
    '<div class="nav2"><button class="btn line" id="prev">← Previous</button><button class="btn line" id="next">Next →</button></div></div>';
}
function quote() {
  return '<div class="body" style="padding-top:64px"><span class="meta">Free quote</span><h2>Tell Me About Your Project</h2><p class="hint">Your message is prepared below, ready to send by email or Instagram DM.</p>' +
    '<form id="qf"><label for="q-name">Your name<input id="q-name" required></label>' +
    '<label for="q-svc">What do you need?<select id="q-svc"><option>Website design &amp; development</option><option>Mobile app design</option><option>CRM / dashboard design</option><option>Branding</option><option>Social media posts</option><option>Marketing strategy</option></select></label>' +
    '<label for="q-budget">Budget (optional)<input id="q-budget" placeholder="e.g. Rp 5.000.000 or RM 1,500"></label>' +
    '<label for="q-msg">Project details<textarea id="q-msg" placeholder="What are you building, and by when?"></textarea></label>' +
    '<button class="btn dark" type="submit" id="q-go" style="justify-self:start">Prepare my message</button></form>' +
    '<div class="out" id="q-out"></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" type="button" id="q-copy" hidden>Copy message</button><a class="btn dark" id="q-mail" hidden>Open in email app</a></div>' +
    '<span class="hint">Send to <b>sititirtadinar@gmail.com</b> or DM <b>@sititirtadinaar</b>.</span><span class="hint" id="q-note"></span></div>';
}
function bindQuote() {
  document.getElementById('qf').addEventListener('submit', function (e) {
    e.preventDefault();
    var n = document.getElementById('q-name').value.trim(), s = document.getElementById('q-svc').value,
        b = document.getElementById('q-budget').value.trim(), m = document.getElementById('q-msg').value.trim();
    var msg = 'Hi Dinar,\n\nI’m ' + n + ' and I’d like a quote for: ' + s + '.' + (b ? '\nBudget: ' + b : '') + (m ? '\n\nProject details:\n' + m : '') + '\n\nThank you!';
    var out = document.getElementById('q-out'); out.textContent = msg; out.classList.add('show');
    var mail = document.getElementById('q-mail'); mail.hidden = false;
    mail.href = 'mailto:sititirtadinar@gmail.com?subject=' + encodeURIComponent('Quote request: ' + s) + '&body=' + encodeURIComponent(msg);
    var copy = document.getElementById('q-copy'); copy.hidden = false;
    copy.onclick = function () {
      var note = document.getElementById('q-note');
      try { navigator.clipboard.writeText(msg).then(function () { note.textContent = 'Copied. Paste it into an email or Instagram DM.'; }, function () { note.textContent = 'Select the message above and copy it manually.'; }); }
      catch (err) { note.textContent = 'Select the message above and copy it manually.'; }
    };
  });
}

document.addEventListener('click', function (e) {
  var q = e.target.closest('[data-quote]');
  if (q) { if (!scrim.contains(q)) last = q; openSheet(quote()); bindQuote(); return; }
  var c = e.target.closest('.sc');
  if (c) { last = c; openSheet(project(+c.dataset.i)); return; }
  if (e.target.id === 'prev') { openSheet(project((cur - 1 + W.length) % W.length)); return; }
  if (e.target.id === 'next') { openSheet(project((cur + 1) % W.length)); return; }
  if (e.target === scrim) closeSheet();
});
document.getElementById('x').addEventListener('click', closeSheet);
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && scrim.classList.contains('open')) closeSheet(); });
(function () {
  var I = 'src/img/p/';
  function ph(src, w, l, t, tf, z) { return '<div class="dv ph" style="--w:' + w + ';left:' + l + '%;top:' + t + '%;' + (tf ? '--t:' + tf + ';' : '') + (z ? 'z-index:' + z + ';' : '') + '"><img src="' + I + src + '.webp" alt="" loading="lazy"></div>'; }
  function lt(src, w, l, t, tf) { return '<div class="dv lt" style="--w:' + w + ';left:' + l + '%;top:' + t + '%;' + (tf ? '--t:' + tf + ';' : '') + '"><div class="scr"><img src="' + I + src + '.webp" alt="" loading="lazy"></div><div class="base"></div></div>'; }
  function mn(src, w, l, t) { return '<div class="dv mn" style="--w:' + w + ';left:' + l + '%;top:' + t + '%"><div class="scr"><img src="' + I + src + '.webp" alt="" loading="lazy"></div><div class="neck"></div><div class="foot"></div></div>'; }
  function glow(c, s, l, t) { return '<span class="glow" style="background:' + c + ';width:' + s + 'cqw;height:' + s + 'cqw;left:' + l + '%;top:' + t + '%"></span>'; }
  function art(cls, inner, label, extra) { return '<div class="art ' + cls + (extra ? ' ' + extra : '') + '" role="img" aria-label="' + label + '">' + inner + '</div>'; }
  function stage(cls, ratio, inner, label) { return '<div class="stage"><div class="art ' + cls + '" style="aspect-ratio:' + ratio + '" role="img" aria-label="' + label + '">' + inner + '</div></div>'; }
  function crop(src, w, h, y, label) { return '<div class="crop" style="aspect-ratio:' + w + '/' + h + '"><img src="' + I + src + '.webp" alt="' + label + '" loading="lazy" style="margin-top:-' + (y / w * 100).toFixed(2) + '%"></div>'; }
  function browser(src, url, label) { return '<div class="browser"><div class="bar"><i></i><i></i><i></i><span>' + url + '</span></div><div class="view" tabindex="0" aria-label="' + label + ', scrollable"><img src="' + I + src + '.webp" alt="' + label + '" loading="lazy"></div></div><p class="scroll-hint">Scroll inside the window to see the full page</p>'; }
  var TILT = 'perspective(2200px) rotateX(24deg) rotateZ(-12deg)';

  var P = [
    {
      id: 'etimad', name: 'Etimad', sub: 'AI Procurement Platform',
      cat: 'Website + Mobile App', field: 'Procurement · GovTech', platform: 'Responsive website + iOS app', screens: '5 app screens · 1 landing page',
      short: 'An AI-powered procurement platform for Saudi Arabia: a marketing website and a companion app that match businesses with government tenders.',
      cover: function () { return art('bg-etimad', glow('#3fd39a', 30, 55, -10) + lt('e-web-hero', 58, 5, 18) + ph('e-home', 19, 67, 9, 'rotate(4deg)'), 'Etimad website on a laptop and app on a phone'); },
      hero: function () { return art('bg-etimad', glow('#3fd39a', 34, 60, -14) + lt('e-web-hero', 52, 4, 15) + ph('e-tenders', 17, 59, 7, '', 2) + ph('e-ai-result', 17, 78, 15, 'rotate(5deg)'), 'Etimad website and app screens', 'tall'); },
      overview: [
        'Etimad is a procurement platform concept built around one idea: let AI do the searching. The design covers a public marketing website and a mobile app for suppliers and businesses in Saudi Arabia.',
        'The website introduces the platform, its services and pricing, while the app is where suppliers follow tenders, check their eligibility and talk to an AI assistant about procurement questions.'
      ],
      purpose: 'Help businesses discover relevant government tenders, understand requirements faster and manage contracts and payments in one place.',
      list: ['Home', 'Tenders & Procurement', 'AI Assistant intro', 'AI chat', 'AI search results', 'Landing page'],
      feats: [
        { t: 'A home screen that answers “what should I apply for?”', p: 'The app opens on a personal overview built around opportunities.', b: ['Search across tenders, contracts and suppliers', 'Etimad AI Assistant card with “Find Matches”', 'Stats for active tenders, reviews, pending items and performance', 'Projects to apply for, each with a % match and deadline'], v: function () { return stage('bg-etimad', '4/3', glow('#3fd39a', 30, 60, -10) + ph('e-home', 34, 33, 8), 'Etimad app home screen'); } },
        { t: 'Tenders with AI matching built in', p: 'The Tenders screen puts AI recommendations and clear status signals next to every listing.', b: ['“AI found 5 matching tenders for your company” banner', 'Tender overview with open, submitted, reviewing and awarded counts', 'Featured tender with “Summarize with AI” and “Check Eligibility”', 'Status tags like Strong fit, Missing 1 document and Deadline soon'], v: function () { return crop('e-tenders', 375, 520, 240, 'Close-up of the AI matching and tender overview on the Tenders screen'); } },
        { t: 'An AI assistant for procurement questions', p: 'A three-step flow takes the user from introduction to answers.', b: ['Intro screen listing what the assistant can do', 'Suggested prompts such as “Show me tenders for construction in Riyadh”', 'Answers returned as filterable tender cards inside the chat'], v: function () { return stage('', '4/3', '<div style="position:absolute;inset:0;background:linear-gradient(160deg,#eef8f3,#d6efe3)"></div>' + ph('e-ai-intro', 25, 9, 10, 'rotate(-5deg)') + ph('e-ai-chat', 27, 36.5, 5, '', 2) + ph('e-ai-result', 25, 66, 10, 'rotate(5deg)'), 'Etimad AI assistant screens'); } },
        { t: 'A website that shows the AI in action', p: 'Instead of describing the assistant, the landing page demonstrates a full conversation.', b: ['Hero: “Smarter Procurement, Powered by AI”', 'Quick links to opportunities, contracts, payments, suppliers and reports', '“Discuss Your Project with AI” chat with a step-by-step answer and template download', 'Latest opportunities, how it works, pricing plans, app download and FAQs'], v: function () { return crop('e-web-ai', 1100, 1041, 0, 'Discuss your project with AI section of the Etimad website'); } }
      ],
      extra: function () { return '<section class="pp-sec"><h2>The Full Landing Page</h2>' + browser('e-web-full', 'etimad · home', 'Etimad landing page') + '</section>'; },
      hl: [['Saudi-inspired palette', 'A deep green system that echoes the national identity, with mint accents for AI moments.'], ['A friendly AI mascot', 'The 3D robot gives the assistant a face across both the app and the website.'], ['Consistent status language', 'The same chips (Strong fit, Missing document, Deadline soon) appear on web, app and chat results.']],
      gal: [['e-home', 'Home'], ['e-tenders', 'Tenders & Procurement'], ['e-ai-intro', 'AI Assistant intro'], ['e-ai-chat', 'AI chat'], ['e-ai-result', 'AI search results']],
      galWide: [['e-web-hero', 'Website hero'], ['e-web-ai', 'Discuss your project with AI']]
    },
    {
      id: 'aurra', name: 'Aurra', sub: 'Salon & Beauty Booking App',
      cat: 'Mobile App', field: 'Beauty · Booking', platform: 'iOS app', screens: '11 screens',
      short: 'A beauty app for booking salon services, shopping skincare and finding nearby salons, with a face-scan feature for care recommendations.',
      cover: function () { return art('bg-aurra', ph('a-onb1', 21, 13, 17, 'rotate(-7deg)') + ph('a-home', 23, 38.5, 7, '', 2) + ph('a-services', 21, 66, 17, 'rotate(7deg)'), 'Aurra app screens on three phones'); },
      hero: function () { return art('bg-aurra', ph('a-splash', 14.5, 5, 22, 'rotate(-6deg)') + ph('a-onb1', 16, 21.5, 11, '', 1) + ph('a-home', 18, 41, 4, '', 3) + ph('a-services', 16, 62.5, 11, '', 1) + ph('a-reviews', 14.5, 80.5, 22, 'rotate(6deg)'), 'Five Aurra app screens', 'tall'); },
      overview: [
        'Aurra brings salon services, beauty products and salon discovery into one app. The design covers the first-run experience, the home feed, a three-way search and the review system.',
        'A floating Scan button appears across the app, linking everyday browsing to the face-scan feature introduced during onboarding.'
      ],
      purpose: 'Make it easy to book treatments, explore products and find nearby salons, all in one app.',
      list: ['Splash', 'Onboarding ×3', 'Home', 'Search', 'Products results', 'Places results', 'Services results', 'No results', 'Reviews'],
      feats: [
        { t: 'Onboarding that sells three ideas', p: 'Three onboarding screens each show a real piece of the product inside a floating preview.', b: ['Discover Beauty on Your Terms: services, products and salons in one app', 'Seamless Booking, Anytime: a live booking card with Tracking and Cancel', 'Personalized Care, One Scan Away: face scan with care recommendations'], v: function () { return stage('bg-aurra', '4/3', ph('a-onb2', 27, 17, 8, 'rotate(-4deg)') + ph('a-onb3', 27, 54, 8, 'rotate(4deg)'), 'Aurra onboarding screens'); } },
        { t: 'A warm, personal home', p: 'The home screen greets the user by name and gets to treatments quickly.', b: ['Promotional banner (“Get 20% off hair & spa packages today only”)', 'Category shortcuts: Makeup, Skincare, Massage and Hair', 'Recommendation cards with photo counters and the floating Scan action'], v: function () { return stage('', '4/3', '<div style="position:absolute;inset:0;background:#fff1f0"></div>' + ph('a-home', 32, 34, 7), 'Aurra home screen'); } },
        { t: 'One search, three kinds of results', p: 'Search results switch between Products, Places and Services, each with the details that matter.', b: ['Search history, recent salons and trending searches', 'Products with ratings, units sold and discounted prices', 'Salons with verified badges, service and product counts', 'Services with duration, discount and “Free cancellation”', 'A friendly “Oops! No Matches” empty state'], v: function () { return stage('', '4/3', '<div style="position:absolute;inset:0;background:linear-gradient(160deg,#fff5f4,#ffe1de)"></div>' + ph('a-search', 25, 9, 12, 'rotate(-5deg)') + ph('a-products', 27, 36.5, 5, '', 2) + ph('a-places', 25, 66, 12, 'rotate(5deg)'), 'Aurra search screens'); } },
        { t: 'Reviews people can trust', p: 'The review screen combines scores, filters and real conversations.', b: ['Overall 5.0 rating with separate product and service scores', 'Filters for Newest, Popular and Rating', 'Photo reviews and order tags such as “Repeat Order”', 'Seller replies shown directly under a review'], v: function () { return crop('a-reviews', 375, 460, 0, 'Close-up of the Aurra review summary'); } }
      ],
      extra: null,
      hl: [['Coral as the signature', 'A single coral red carries every key action, from banners to tabs and ratings.'], ['A recurring Scan action', 'The floating Scan button links browsing to the face-scan feature on every screen.'], ['Calm, photo-led layouts', 'Generous white space lets treatment photos and product shots do the work.']],
      gal: [['a-splash', 'Splash'], ['a-onb1', 'Onboarding 1'], ['a-onb2', 'Onboarding 2'], ['a-onb3', 'Onboarding 3'], ['a-home', 'Home'], ['a-search', 'Search'], ['a-products', 'Products'], ['a-places', 'Places'], ['a-services', 'Services'], ['a-noresult', 'No results'], ['a-reviews', 'Reviews']]
    },
    {
      id: 'her-ride', name: 'Her Ride', sub: 'Ride, Food & Services App',
      cat: 'Mobile App', field: 'Mobility · On-demand', platform: 'iOS app', screens: '10 screens',
      short: 'A multi-service app for Jeddah: book rides, order food, find treatments and send express deliveries from one home screen.',
      cover: function () { return art('bg-ride', glow('#ff2f86', 34, 30, 40) + ph('h-home', 22, 18, 12, TILT) + ph('h-ride', 22, 46, 4, TILT, 2) + ph('h-profile', 22, 74, -4, TILT), 'Her Ride app screens in perspective'); },
      hero: function () { return art('bg-ride', glow('#ff2f86', 40, 30, 30) + ph('h-discover', 17, 6, 22, TILT) + ph('h-home', 17, 26, 13, TILT, 2) + ph('h-ride', 17, 46, 4, TILT, 3) + ph('h-product', 17, 66, -5, TILT, 2) + ph('h-profile', 17, 86, -14, TILT), 'Five Her Ride app screens in perspective', 'tall'); },
      overview: [
        'Her Ride is designed as a single home for everyday trips and errands in Jeddah. Ride, Go Food, Treatment and Express sit side by side on the home screen, supported by a map, place discovery and a profile with wallet and loyalty points.',
        'The design covers ride booking from pickup to driver rating, food search and ordering, place discovery and account settings.'
      ],
      purpose: 'Bring rides, food, treatments and deliveries into one app, so users don’t have to switch between services.',
      list: ['Home', 'Map', 'Ride details', 'Order complete', 'Discover', 'Food search', 'Merchant info', 'Product details', 'Profile', 'Settings'],
      feats: [
        { t: 'A super-app home', p: 'The home screen is organised around “Where do you want to go?”.', b: ['Service shortcuts: Ride, Go Food, Treatment and Express', 'Promotion card (“You have 35% off 2 orders!”)', 'Map preview with filters for Nearby, Restaurant, Mall, Cafe and Spa', 'Restaurant and spa lists with ratings, distance and open status'], v: function () { return stage('bg-ride', '4/3', ph('h-home', 32, 34, 7), 'Her Ride home screen'); } },
        { t: 'Booking a ride, start to finish', p: 'Three screens cover the full trip.', b: ['Live map with the current location', 'Ride details with Economy, Business and First Class, price ranges in SAR, seats and ETA', 'Payment method selection before confirming', 'Order complete: driver profile, star rating, route summary, Report and Submit'], v: function () { return stage('', '4/3', '<div style="position:absolute;inset:0;background:linear-gradient(160deg,#fff4f8,#ffd9e8)"></div>' + ph('h-map', 25, 9, 12, 'rotate(-5deg)') + ph('h-ride', 27, 36.5, 5, '', 2) + ph('h-rating', 25, 66, 12, 'rotate(5deg)'), 'Her Ride booking screens'); } },
        { t: 'Discover places and order food', p: 'Discovery and food ordering share the same card language as the home screen.', b: ['Discover filters: Nearby, Trending, Budget and Luxury', 'Place cards with tags like Quiet, WiFi and Study-friendly', 'Food search split into Foods and Restaurants, with an Open Map shortcut', 'Merchant page with distance, promo and menu tabs, plus product details with toppings and Add to cart / Buy Now buttons'], v: function () { return stage('', '4/3', '<div style="position:absolute;inset:0;background:#1d1b20"></div>' + glow('#ff2f86', 40, 20, 30) + ph('h-discover', 23, 6, 12, 'rotate(-4deg)') + ph('h-search', 23, 28, 6, '', 2) + ph('h-merchant', 23, 50, 6, '', 2) + ph('h-product', 23, 72, 12, 'rotate(4deg)'), 'Her Ride discovery and food screens'); } },
        { t: 'A profile that rewards loyalty', p: 'The profile brings money, loyalty and favourites together.', b: ['Wallet balance and loyalty points', 'Totals for rides, favourite places and reviews', 'Favourite drivers with ratings and trips together', 'Saved places and a full settings list including language and payment method'], v: function () { return crop('h-profile', 375, 540, 120, 'Close-up of the Her Ride profile'); } }
      ],
      extra: null,
      hl: [['Magenta and charcoal', 'A bold magenta accent paired with a floating charcoal tab bar keeps every screen recognisable.'], ['Map-first thinking', 'Maps appear in home, booking, merchant and trip summary screens, keeping location front and centre.'], ['One card system', 'Restaurant, spa and saved-place cards share the same layout, ribbons and status chips.']],
      gal: [['h-home', 'Home'], ['h-map', 'Map'], ['h-ride', 'Ride details'], ['h-rating', 'Order complete'], ['h-discover', 'Discover'], ['h-search', 'Food search'], ['h-merchant', 'Merchant info'], ['h-product', 'Product details'], ['h-profile', 'Profile'], ['h-settings', 'Settings']]
    },
    {
      id: 'reef', name: 'Reef Perfumes', sub: 'Fragrance Shopping App',
      cat: 'Mobile App', field: 'E-commerce · Fragrance', platform: 'iOS app', screens: '5 screens',
      short: 'A perfume shopping app for the Saudi market, with offers, rich categories, a swipeable best-seller showcase and a clear cart.',
      cover: function () { return art('bg-reef', ph('r-home', 19, 16, 15, 'rotate(-6deg)') + ph('r-cart', 19, 65, 15, 'rotate(6deg)') + ph('r-swipe', 24, 38, 5, '', 2), 'Reef Perfumes app screens'); },
      hero: function () { return art('bg-reef', ph('r-search', 14.5, 7, 21, 'rotate(-7deg)') + ph('r-home', 16.5, 23.5, 10, 'rotate(-3deg)', 1) + ph('r-swipe', 20, 40, 3, '', 3) + ph('r-cart', 16.5, 60, 10, 'rotate(3deg)', 1) + ph('r-profile', 14.5, 78.5, 21, 'rotate(7deg)'), 'Five Reef Perfumes app screens', 'tall'); },
      overview: [
        'Reef Perfumes is a shopping app for a fragrance brand in Saudi Arabia. The design covers the home feed, category browsing, a visual best-seller showcase, the cart and the profile.',
        'Product photography leads every screen, with prices shown in Saudi Riyal and offers such as “1+2 Free” and “Buy 1 Get 2” built into the layout.'
      ],
      purpose: 'Let customers browse perfumes by mood and collection, take advantage of offers and check out quickly.',
      list: ['Home', 'Categories', 'Best Seller swipe', 'Cart', 'Profile'],
      feats: [
        { t: 'A home feed built around offers', p: 'The home screen mixes promotions with curated product rows.', b: ['Location header (Jeddah, Saudi Arabia) with search and notifications', '“1+2 FREE” hero banner and category chips', 'Buy 1 Get 2 and Winter Perfumes rows with discounts, ratings and quick add to cart', 'Shop by category: For Her, For Him, Unisex and Princess Reef', 'A full-width featured product carousel'], v: function () { return stage('bg-reef', '4/3', ph('r-home', 32, 34, 7), 'Reef home screen'); } },
        { t: 'Browse by collection', p: 'One screen lays out 16 collections as photo icons.', b: ['Best Sellers, For Her, For Him and Unisex', 'Brand lines such as Princess Reef, Pure Reef and Roll Reef', 'Niche, Arab, Winter and Mini perfumes', 'Digital gift cards and a Founding Day collection'], v: function () { return crop('r-search', 375, 560, 140, 'Close-up of the Reef category grid'); } },
        { t: 'A best-seller showcase you can swipe', p: 'Best sellers get an immersive, full-bleed screen.', b: ['Large bottle renders over a floral background', 'Swipe left and right between best sellers', 'Product card with notes, size, price and Add To Cart'], v: function () { return stage('', '4/3', '<div style="position:absolute;inset:0;background:linear-gradient(160deg,#f8d7e6,#e2d1f5)"></div>' + ph('r-swipe', 32, 34, 7), 'Reef best seller swipe screen'); } },
        { t: 'Clear cart, rewarding profile', p: 'Checkout and account screens keep the numbers easy to read.', b: ['Select all, quantity steppers and delete for each item', 'Shopping summary with shipping cost, service fee and an insurance toggle', 'Profile with wallet balance and loyalty points', 'Order tracking: Waiting, Currently, Completed and Review'], v: function () { return stage('', '4/3', '<div style="position:absolute;inset:0;background:#fbeff4"></div>' + ph('r-cart', 28, 15, 8, 'rotate(-4deg)') + ph('r-profile', 28, 55, 8, 'rotate(4deg)'), 'Reef cart and profile screens'); } }
      ],
      extra: null,
      hl: [['Photography first', 'Bottle renders and floral backdrops carry the luxury feel; the UI stays quiet around them.'], ['Offer-ready layout', 'Discount ribbons, crossed-out prices and “1+2 Free” tags are part of the card system.'], ['Local details', 'Saudi Riyal pricing, Arabic language option and a Founding Day collection.']],
      gal: [['r-home', 'Home'], ['r-search', 'Categories'], ['r-swipe', 'Best Seller'], ['r-cart', 'Cart'], ['r-profile', 'Profile']]
    },
    {
      id: 'osma', name: 'ŌSMA', sub: 'Perfume E-commerce Website',
      cat: 'Website', field: 'E-commerce · Fragrance', platform: 'Responsive website (desktop + mobile)', screens: 'Home page · desktop & mobile',
      short: 'A luxury perfume store website with a cinematic hero, collections, limited-time offers and a brand story, designed for desktop and mobile.',
      cover: function () { return art('bg-osma', glow('#c58bff', 36, 50, -14) + mn('o-hero', 60, 6, 9) + ph('o-m-hero', 17, 71, 25), 'ŌSMA website on a desktop and phone'); },
      hero: function () { return art('bg-osma', glow('#c58bff', 40, 46, -16) + lt('o-hero', 56, 4, 14) + ph('o-m-hero', 16, 64, 12, 'rotate(-3deg)', 2) + ph('o-m-coll', 16, 81, 22, 'rotate(4deg)'), 'ŌSMA website on a laptop and two phones', 'tall'); },
      overview: [
        'ŌSMA is an online store for a perfume house. The home page moves from a cinematic hero to collections, offers, brand values and FAQs, and is designed for both desktop and mobile.',
        'Deep purple florals, thin display type and clean product cards give the store a calm, premium feel, with prices in SAR.'
      ],
      purpose: 'Present the brand’s fragrances as a premium collection and guide visitors from inspiration to the right product.',
      list: ['Hero', 'Collections', 'Limited-time offer', 'Bloom Collection', 'Brand story', 'Categories', 'Signature scents', 'Winter packages', 'Coming soon', 'FAQs', 'Footer', 'Mobile home'],
      feats: [
        { t: 'A hero that sets the mood', p: 'The page opens on a full-bleed product scene.', b: ['Headline “Exquisite Scent, Perfect Precision” in light display type', 'Shop Collection call to action', 'A product slider card with New and Sale tags and quick add', 'Language switcher, account and cart with item count'], v: function () { return crop('o-hero', 1440, 960, 0, 'ŌSMA desktop hero'); } },
        { t: 'Collections, offers and new arrivals', p: 'Below the hero, the page shows ways to buy one after another.', b: ['Four signature bottles: Sola, Verda, Lila and Rosa', 'Exclusive Limited-Time Offer with a countdown', 'Bloom Collection product cards with tags and SAR prices', 'Signature Scents grid, Winter packages and a Coming Soon carousel'], v: function () { return crop('o-full', 555, 800, 250, 'ŌSMA collections and offer sections'); } },
        { t: 'A brand story told visually', p: '“Conscious Perfumery, Perfectly Crafted” presents the brand values around product photography.', b: ['Pure Ingredients', 'Proven by Experience', 'Quality Over Quantity', 'The Scent You’ll Remember'], v: function () { return crop('o-full', 555, 780, 1060, 'ŌSMA brand story section'); } },
        { t: 'Designed for mobile too', p: 'The mobile layout keeps the hero’s impact and turns grids into easy two-column layouts.', b: ['Hero and call to action rebuilt for a narrow screen', 'Collections as a 2×2 grid', 'Menu collapsed into a hamburger'], v: function () { return stage('bg-osma', '4/3', glow('#c58bff', 40, 30, -10) + ph('o-m-hero', 30, 17, 8, 'rotate(-4deg)') + '<div class="dv" style="left:54%;top:12%;width:34cqw;--t:rotate(4deg)"><div class="crop" style="aspect-ratio:393/578"><img src="' + I + 'o-m-coll.webp" alt="ŌSMA mobile collection section"></div></div>', 'ŌSMA mobile screens'); } }
      ],
      extra: function () { return '<section class="pp-sec"><h2>The Full Home Page</h2>' + browser('o-full', 'osma · home', 'ŌSMA home page') + '</section>'; },
      hl: [['Cinematic imagery', 'Purple florals and glass bottles set a luxury tone from the first scroll.'], ['Light, elegant type', 'Thin display headlines contrast with crisp UI labels and prices.'], ['Responsive from the start', 'The same story is told on desktop and mobile without losing its impact.']],
      gal: [['o-m-hero', 'Mobile hero'], ['o-m-coll', 'Mobile collections']],
      galWide: [['o-hero', 'Desktop hero']]
    }
  ];


  /* Praavi-style cover: grid paper, big title, one hero phone, floating feature tags */
  var PRA = {
    'etimad':   { c: '#0f5a3f', scr: 'e-home',   tags: [['AI matching', '#dff5ea'], ['Tenders', '#e3ebff'], ['AI assistant', '#ece6ff'], ['Web + App', '#dff5ea']] },
    'aurra':    { c: '#ff5a50', scr: 'a-home',   tags: [['Booking', '#ffe4e1'], ['Face scan', '#e3ebff'], ['Search', '#ece6ff'], ['Reviews', '#dff5ea']] },
    'her-ride': { c: '#ff2f86', scr: 'h-home',   tags: [['Rides', '#ffe2ef'], ['Go Food', '#e3ebff'], ['Live map', '#ece6ff'], ['Wallet', '#dff5ea']] },
    'reef':     { c: '#d63c86', scr: 'r-home',   tags: [['1+2 Free', '#ffe2ef'], ['Categories', '#e3ebff'], ['Best sellers', '#ece6ff'], ['Cart', '#dff5ea']] },
    'osma':     { c: '#7a3fc4', scr: 'o-m-hero', tags: [['Collections', '#ece6ff'], ['Offers', '#ffe2ef'], ['Brand story', '#e3ebff'], ['Responsive', '#dff5ea']] }
  };
  var TAGPOS = [['left:2cqw;top:48cqw', -12], ['right:1cqw;top:58cqw', 18], ['right:3cqw;top:86cqw', -10], ['left:3cqw;top:100cqw', 9]];
  function praCover(p) {
    var d = PRA[p.id];
    var tags = d.tags.map(function (t, i) {
      return '<span class="pt" style="' + TAGPOS[i][0] + ';--rt:' + TAGPOS[i][1] + 'deg;background:' + t[1] + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6" fill="none" stroke="' + (i % 2 ? '#2d8a5a' : '#2f9e62') + '" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' + t[0] + '</span>';
    }).join('');
    return '<div class="art pra" style="--pc:' + d.c + '">' +
      '<span class="pra-t">' + p.name + '</span>' +
      '<div class="dv ph pra-ph" style="--w:56;left:22cqw;top:30cqw"><img src="' + I + d.scr + '.webp" alt="" loading="lazy"></div></div>';
  }
  function caseCard(p, idPrefix) {
    var a = document.createElement('a');
    a.className = 'pc pc-case'; a.href = '#' + p.id; if (idPrefix) a.id = idPrefix + p.id;
    a.innerHTML = '<span class="im">' + praCover(p) + '</span><span class="row"><h4>' + p.name + '</h4><span class="cat">' + p.cat + '</span></span><p>' + p.sub + ' \u00b7 Full UX case study</p>';
    return a;
  }
  var gpv = document.getElementById('g-preview');
  P.slice(0, 3).forEach(function (p) { gpv.appendChild(caseCard(p, 'own-')); });
  var g = document.getElementById('g-own');
  P.forEach(function (p) { g.appendChild(caseCard(p)); });

  /* Case-study page */
  var pp = document.getElementById('pp'), body = document.getElementById('pp-body'), title = document.getElementById('pp-title'), lastY = 0, closeFrom = null;
  function gallery(list, wide) {
    return '<div class="gal' + (wide ? ' wide' : '') + '">' + list.map(function (s) { return '<figure><img src="' + I + s[0] + '.webp" alt="' + s[1] + '" loading="lazy"><figcaption>' + s[1] + '</figcaption></figure>'; }).join('') + '</div>';
  }
  function render(p, i) {
    var nx = P[(i + 1) % P.length];
    title.textContent = p.name + ' · ' + p.sub;
    body.innerHTML =
      '<header class="pp-head"><span class="kicker">Case study 0' + (i + 1) + ' · ' + p.cat + ' · Personal project</span><h1>' + p.name + '<em>' + p.sub + '</em></h1><p class="lead">' + p.short + '</p></header>' +
      '<div class="pp-hero">' + p.hero() + '</div>' +
      '<div class="facts2"><div><small>Role</small><span>Product design (UX + UI)</span></div><div><small>Industry</small><span>' + p.field + '</span></div><div><small>Platform</small><span>' + p.platform + '</span></div><div><small>Scope</small><span>' + p.screens + '</span></div></div>' +
      '<section class="pp-sec pp-ov"><div><h2>Overview</h2>' + p.overview.map(function (t) { return '<p>' + t + '</p>'; }).join('') + '</div>' +
      '<div><div class="box"><h3>Product Purpose</h3><p>' + p.purpose + '</p><h3 style="margin-top:22px">Screens in This Project</h3><div class="screens-list">' + p.list.map(function (s) { return '<span class="chip">' + s + '</span>'; }).join('') + '</div><p class="note">Designed in Figma by Siti Tirta Dinar.</p></div></div></section>' +
      '<section class="pp-sec"><h2>Key Features</h2><div class="feats">' + p.feats.map(function (f, k) {
        return '<div class="feat"><div class="feat-txt"><span class="n">0' + (k + 1) + '</span><h3>' + f.t + '</h3><p>' + f.p + '</p><ul>' + f.b.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div><div class="feat-vis">' + f.v() + '</div></div>';
      }).join('') + '</div></section>' +
      (p.extra ? p.extra() : '') +
      '<section class="pp-sec"><h2>Design Highlights</h2><div class="hl">' + p.hl.map(function (h) { return '<div class="box"><h3>' + h[0] + '</h3><p style="color:var(--muted)">' + h[1] + '</p></div>'; }).join('') + '</div></section>' +
      '<section class="pp-sec"><h2>UI Gallery</h2>' + (p.galWide ? gallery(p.galWide, true) : '') + gallery(p.gal) + '</section>' +
      '<div class="pp-next"><div><span class="kicker">Next case study</span><a href="#' + nx.id + '"><div class="nm">' + nx.name + ' →</div></a></div><a class="btn line" href="#work" data-close>Back to all work</a></div>';
    pp.scrollTop = 0;
  }
  function fromHash() {
    var id = location.hash.slice(1), i = -1;
    P.forEach(function (p, k) { if (p.id === id) i = k; });
    if (i > -1) {
      if (!pp.classList.contains('open')) lastY = window.scrollY;
      render(P[i], i); pp.classList.add('open'); pp.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock');
      document.getElementById('pp-back').focus({ preventScroll: true });
    } else if (pp.classList.contains('open')) {
      pp.classList.remove('open'); pp.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock');
      if (id === '') window.scrollTo(0, lastY);
      var c = document.getElementById('own-' + (closeFrom || '')); if (c) c.focus({ preventScroll: true });
    }
  }
  function closePP() {
    closeFrom = location.hash.slice(1);
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; }
    fromHash();
  }
  document.getElementById('pp-back').addEventListener('click', closePP);
  pp.addEventListener('click', function (e) {
    var c = e.target.closest('[data-close]');
    if (c) { e.preventDefault(); closePP(); setTimeout(function () { var w = document.getElementById('own-' + closeFrom); (w || document.getElementById('work')).scrollIntoView({ block: 'center' }); }, 50); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && pp.classList.contains('open') && !scrim.classList.contains('open')) closePP(); });
  window.addEventListener('hashchange', fromHash);
  fromHash();

  /* Reveal: only items below the fold get the lift; everything is visible at rest otherwise */
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.remove('pre'); io.unobserve(en.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rv').forEach(function (el) { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('pre'); io.observe(el); } });
    setTimeout(function () { document.querySelectorAll('.rv.pre').forEach(function (el) { if (el.getBoundingClientRect().top < innerHeight) el.classList.remove('pre'); }); }, 1200);
  }
})();

(()=>{const d=document.querySelector('.dock');if(!d)return;const it=[...d.querySelectorAll('.dk')];let cur=0,t;
const go=i=>{cur=(i+it.length)%it.length;it.forEach((e,j)=>{e.classList.toggle('on',j===cur);e.setAttribute('aria-selected',j===cur)})};
const auto=()=>{clearInterval(t);t=setInterval(()=>go(cur+1),4500)};
it.forEach((e,i)=>{e.addEventListener('click',ev=>{if(ev.target.closest('.nx')){go(cur+1)}else go(i);auto()});e.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go(i);auto()}})});
d.addEventListener('mouseenter',()=>clearInterval(t));d.addEventListener('mouseleave',auto);
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)auto();})();

(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const st=document.querySelector('.mh-stage'),rg=document.querySelector('.ring');
if(st&&rg&&matchMedia('(pointer:fine)').matches){addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;rg.style.setProperty('--ry',(x*10).toFixed(2));rg.style.setProperty('--rx',(-y*6).toFixed(2));},{passive:true});}
document.querySelectorAll('#g-preview, #g-own, #g-proj, #g-ui8, .bento').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--i',i%6)));
const me=document.querySelector('.mh-me');if(me){let tk=0;addEventListener('scroll',()=>{if(tk)return;tk=requestAnimationFrame(()=>{tk=0;const y=Math.min(scrollY,700);me.style.translate='0 '+(y*.12).toFixed(1)+'px';if(rg)rg.style.translate='0 '+(y*-.08).toFixed(1)+'px';});},{passive:true});}
})();

(()=>{const st=document.querySelector('.mh-stage');if(!st)return;const hint=st.querySelector('.drag-hint');
st.querySelectorAll('.gt, .side').forEach(el=>{let sx,sy,ml,mt,moved=false,id=null;
 el.addEventListener('pointerdown',e=>{if(e.button!==0)return;id=e.pointerId;el.setPointerCapture(id);sx=e.clientX;sy=e.clientY;ml=parseFloat(el.style.marginLeft)||0;mt=parseFloat(el.style.marginTop)||0;moved=false;el.classList.remove('settle');el.classList.add('drag');e.preventDefault();});
 el.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)+Math.abs(dy)>4)moved=true;el.style.marginLeft=(ml+dx)+'px';el.style.marginTop=(mt+dy)+'px';});
 const end=e=>{if(e.pointerId!==id)return;id=null;el.classList.add('settle');el.classList.remove('drag');if(moved&&hint)hint.classList.add('gone');};
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
 el.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false;}},true);
 el.addEventListener('dblclick',()=>{el.classList.add('settle');el.style.marginLeft='0px';el.style.marginTop='0px';});
 el.addEventListener('dragstart',e=>e.preventDefault());
});})();

(()=>{
// Add more videos here; with more than 3 the row becomes a slider.
const REELS=[
 {src:'src/vid/tawreed.mp4',poster:'src/vid/tawreed-poster.webp',title:'Tawreed',sub:'UI/UX case study · Procurement app',link:'#etimad'},
];
const box=document.getElementById('reels-list');if(!box)return;const nav=box.nextElementSibling,dots=nav.querySelector('.reel-dots');
const pl='<svg class="i-pl" viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg>',pa='<svg class="i-pa" viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>';
box.dataset.n=REELS.length;box.style.setProperty('--n',Math.min(REELS.length,3));
box.innerHTML=REELS.map(r=>`<article class="rl rv paused"><video src="${r.src}" poster="${r.poster}" muted loop playsinline preload="metadata" aria-label="${r.title} video"></video><button class="pp glass" type="button" aria-label="Play or pause">${pl}${pa}</button><div class="cap glass"><div><b>${r.title}</b><small>${r.sub}</small></div>${r.link?`<a href="${r.link}">View case study</a>`:''}</div><span class="bar"></span></article>`).join('');
const cards=[...box.children];const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
cards.forEach(c=>{const v=c.querySelector('video'),b=c.querySelector('.bar');
 const tog=()=>{if(v.paused){v.play().catch(()=>{});c.dataset.user='';}else{v.pause();c.dataset.user='1';}};
 v.addEventListener('play',()=>c.classList.remove('paused'));v.addEventListener('pause',()=>c.classList.add('paused'));
 v.addEventListener('timeupdate',()=>{if(v.duration)b.style.width=(v.currentTime/v.duration*100)+'%';});
 c.addEventListener('click',e=>{if(e.target.closest('a'))return;tog();});});
if(!reduce){const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target.querySelector('video');if(e.isIntersecting&&e.intersectionRatio>.55){if(!e.target.dataset.user)v.play().catch(()=>{});}else v.pause();}),{threshold:[0,.55,.9]});cards.forEach(c=>io.observe(c));}
if(REELS.length>3){box.classList.add('slide');dots.innerHTML=cards.map(()=>'<i></i>').join('');const ds=[...dots.children];
 const cur=()=>{const m=box.scrollLeft+box.clientWidth/2;let k=0,d=1e9;cards.forEach((c,i)=>{const x=Math.abs(c.offsetLeft+c.offsetWidth/2-m);if(x<d){d=x;k=i}});return k};
 const upd=()=>{const k=cur();ds.forEach((d,i)=>d.classList.toggle('on',i===k));};
 const go=k=>{k=(k+cards.length)%cards.length;const c=cards[k];box.scrollTo({left:c.offsetLeft-(box.clientWidth-c.offsetWidth)/2,behavior:'smooth'});};
 nav.querySelector('.rp').onclick=()=>go(cur()-1);nav.querySelector('.rn').onclick=()=>go(cur()+1);
 ds.forEach((d,i)=>d.onclick=()=>go(i));box.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});upd();}
})();

(()=>{const S=new Set('a an the and or of to in on at by for nor as vs'.split(' '));
const w=(x,f)=>x.split('-').map((p,i)=>{const m=p.match(/^([^A-Za-z]*)([a-z])(.*)$/);if(!m||/[A-Z]/.test(m[3]))return p;const c=p.replace(/[^A-Za-z]/g,'').toLowerCase();if(!(f||i>0)&&S.has(c))return p;return m[1]+m[2].toUpperCase()+m[3]}).join('-');
const fix=h=>{const tn=[];const tw=document.createTreeWalker(h,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode())tn.push(n);let first=true;tn.forEach(t=>{t.nodeValue=t.nodeValue.split(' ').map(x=>{if(!/[A-Za-z]/.test(x))return x;const r=w(x,first);first=false;return r}).join(' ')})};
const all=r=>r.querySelectorAll&&r.querySelectorAll('h1,h2,h3,h4').forEach(fix);
all(document);new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;if(/^H[1-4]$/.test(n.tagName))fix(n);all(n)}))).observe(document.body,{childList:true,subtree:true});})();

(()=>{const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,FINE=matchMedia('(pointer:fine)').matches;
const lerp=(a,b,t)=>a+(b-a)*t;
// word split headings
const split=h=>{if(h.dataset.split)return;h.dataset.split=1;let w=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.nodeValue.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(t));return}const o=document.createElement('span');o.className='wd';const i=document.createElement('span');i.textContent=t;i.style.setProperty('--w',w++);o.appendChild(i);f.appendChild(o)});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR')walk(c)})};walk(h);h.classList.add('words')};
if(!RM){const hs=[...document.querySelectorAll('.mh-h1, main h2, .stage-wrap > .in h2, section h2')].filter(h=>!h.closest('#pp,#scrim'));
 hs.forEach(split);const hero=document.querySelector('.mh-h1');if(hero){hero.style.setProperty('--d','150ms');requestAnimationFrame(()=>setTimeout(()=>hero.classList.add('in'),60))}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});hs.forEach(h=>h!==hero&&io.observe(h));}
// counters
const nums=[...document.querySelectorAll('.strip b')];if(!RM)nums.forEach(b=>{const m=b.textContent.match(/^(\d+)(.*)$/);if(!m)return;const to=+m[1],suf=m[2];b.textContent='0'+suf;
 const io=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;io.disconnect();const t0=performance.now(),D=1600;const f=t=>{const k=Math.min((t-t0)/D,1),e=1-Math.pow(1-k,4);b.textContent=Math.round(to*e)+suf;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)});io.observe(b)});
// nav: glass on scroll, hide on scroll down, active link; progress bar
const nav=document.querySelector('.nav'),bar=document.querySelector('.sprog'),links=[...document.querySelectorAll('.menu a')];let lastY=scrollY,tick=0;
const secs=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
const onS=()=>{tick=0;const y=scrollY;if(nav){nav.classList.toggle('scrolled',y>40);if(!RM)nav.classList.toggle('hide',y>lastY&&y>400);}lastY=y;
 if(bar){const h=document.documentElement.scrollHeight-innerHeight;bar.style.scale=(h>0?y/h:0)+' 1';}
 let cur=null;secs.forEach(sec=>{if(sec.getBoundingClientRect().top<innerHeight*.4)cur=sec});links.forEach(a=>a.classList.toggle('cur',cur&&a.getAttribute('href')==='#'+cur.id));};
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(onS)},{passive:true});onS();
if(RM||!FINE)return;
// magnetic buttons
document.querySelectorAll('.btn, .ic').forEach(b=>{b.classList.add('mag');b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();const x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;b.style.transform=`translate(${x*.25}px,${y*.35}px)`});b.addEventListener('pointerleave',()=>{b.style.transform=''})});
// card tilt with glare (delegated, works for cards rendered later)
let tc=null;document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.pc .im');if(tc&&tc!==c){tc.style.transform='';tc=null}if(!c)return;tc=c;
 if(!c.querySelector('.glare')){const g=document.createElement('span');g.className='glare';c.appendChild(g)}
 const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
 c.style.transform=`perspective(900px) rotateX(${(.5-py)*7}deg) rotateY(${(px-.5)*9}deg) translateY(-4px)`;c.style.setProperty('--gx',px*100+'%');c.style.setProperty('--gy',py*100+'%')},{passive:true});
// hero: smooth spring parallax with per-card depth
const rg=document.querySelector('.ring'),stg=document.querySelector('.mh-stage');if(rg&&stg){rg.style.transition='none';
 const items=[...stg.querySelectorAll('.gt, .side, .badge-rot')].map((el,i)=>({el,d:[.6,1,1.4,.8,1.2,.9,.5,.7,.4][i%9]}));
 let mx=0,my=0,cx=0,cy=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
 const loop=()=>{cx=lerp(cx,mx,.06);cy=lerp(cy,my,.06);rg.style.setProperty('--ry',(cx*12).toFixed(3));rg.style.setProperty('--rx',(-cy*7).toFixed(3));
  items.forEach(o=>{if(o.el.classList.contains('drag'))return;o.el.style.setProperty('--px',(cx*-26*o.d).toFixed(2)+'px');o.el.style.setProperty('--py',(cy*-18*o.d).toFixed(2)+'px')});requestAnimationFrame(loop)};loop();}
})();

(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const FINE=matchMedia('(pointer:fine)').matches;const lerp=(a,b,t)=>a+(b-a)*t;
// ripple: animate displacement scale + drifting noise while a cover is hovered
const d=document.getElementById('rp-d'),t=document.getElementById('rp-t');let hov=false,amp=0,ph=0;
let run=false;const rl=()=>{amp=lerp(amp,hov?14:0,.08);ph+=.012;if(d)d.setAttribute('scale',amp.toFixed(2));if(t)t.setAttribute('baseFrequency',(0.012+Math.sin(ph)*.004).toFixed(4)+' '+(0.03+Math.cos(ph*.8)*.008).toFixed(4));if(hov||amp>.05)requestAnimationFrame(rl);else{run=false;if(d)d.setAttribute('scale','0')}};
document.addEventListener('pointerover',e=>{hov=!!(e.target.closest&&e.target.closest('.pc'));if(hov&&!run){run=true;requestAnimationFrame(rl)}},{passive:true});
if(!FINE)return;
// liquid cursor: lags, stretches with velocity
const c=document.querySelector('.lcur');if(!c)return;let x=innerWidth/2,y=innerHeight/2,cx=x,cy=y,vx=0,vy=0;
addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;c.classList.add('on');const el=e.target.closest&&e.target.closest('a,button,.pc,.dk,.rl');c.classList.toggle('big',!!el&&!e.target.closest('.mh-stage .gt,.mh-stage .side'));c.classList.toggle('drag',!!(e.target.closest&&e.target.closest('.mh-stage .gt,.mh-stage .side')));
 const g=e.target.closest&&e.target.closest('.mh-stage .glass,.mh-stage .gt');if(g){const r=g.getBoundingClientRect();g.style.setProperty('--sx',((e.clientX-r.left)/r.width*100)+'%')}},{passive:true});
document.addEventListener('pointerleave',()=>c.classList.remove('on'));
const loop=()=>{const nx=lerp(cx,x,.18),ny=lerp(cy,y,.18);vx=nx-cx;vy=ny-cy;cx=nx;cy=ny;const v=Math.min(Math.hypot(vx,vy)/30,.45),a=Math.atan2(vy,vx);
 c.style.transform=`translate(${cx}px,${cy}px) rotate(${a}rad) scale(${1+v},${1-v*.6})`;requestAnimationFrame(loop)};loop();})();
