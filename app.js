/* Coffee Lars — "Follow the signs" · zero-build interactions */
(() => {
  'use strict';

  const doc = document.documentElement;
  doc.classList.add('js');

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const deskHouse = matchMedia('(min-width: 901px)');

  let lang = 'en';
  try { lang = localStorage.getItem('lars-lang') === 'ka' ? 'ka' : 'en'; } catch (e) { /* private mode */ }

  /* ---------------------------------------------------------
     Copy: Georgian dictionary (English is read from the DOM)
     --------------------------------------------------------- */
  const KA = {
    'skip': 'გადასვლა შინაარსზე',
    'nav.beans': 'დღის მარცვალი', 'nav.house': 'სახლი', 'nav.menu': 'მენიუ', 'nav.photos': 'ფოტოები', 'nav.visit': 'მისამართი',
    'cta.call': 'დარეკვა', 'cta.menu': 'ბარის მენიუ', 'cta.directions': 'მარშრუტი', 'cta.callFull': 'დარეკეთ 599 56 14 67',
    'hero.eyebrow': 'ყავის სახლი · კინო · მუსიკალური სტუდია — ძმები ზუბალაშვილების ქ. 36',
    'hero.l1': 'მიჰყევი', 'hero.l2': 'ნიშნებს —', 'hero.l3': 'კარგ <em>ყავამდე.</em>',
    'hero.lead': 'სპეშელთი ყავა პირველ სართულზე, კინო და მუსიკალური სტუდია მეორეზე, და აივანი ძველი თბილისის ქუჩაზე. სირნიკები 17:00-მდე. ღიაა ყოველდღე 21:30-მდე.',
    'hero.hintFine': 'კურსორით შეატრიალე ბოძი — ყველა ნიშანი სადღაც მიგიყვანს.',
    'hero.hintTouch': 'გადაატრიალე ბოძი. შეეხე ნიშანს.',
    'hero.reviews': '268 შეფასება Google-ზე', 'hero.hours': 'ყოველდღე 9:30–21:30',
    'beans.eyebrow': 'ცარცით, ბარის თავზე', 'beans.title': 'დღის <em>მარცვალი.</em>',
    'beans.body': 'ესპრესოს აპარატის თავზე დაფა გეტყვით, რა ყავაა დღეს. ფილტრი — ნელი V60-ისთვის, დრიპი — გრძელი ფინჯნისთვის, ესპრესო — ყველაფრისთვის, რაშიც რძეა.',
    'beans.small': 'დაფა ბარში გადაღებული ფოტოდანაა. წარმოშობა იცვლება — ჰკითხეთ ბარისტას.',
    'house.eyebrow': 'ერთი მისამართი, ოთხი ოთახი', 'house.title': 'შეატრიალე <em>სახლი.</em>',
    'ch1.t': 'ფირუზისფერი ბარი',
    'ch1.p': 'პირველი სართული. ხის დახლი, ნამცხვრების ვიტრინა, ედისონის ნათურები და ჭერზე ჩამოკიდებული ნაძვის ტოტი. კედელზე — კონცერტების აფიშები.',
    'ch2.t': 'Alter Cinema და სტუდია',
    'ch2.p': 'კიბეებს ზემოთ: სავარძლები, ტოტის ჭაღი და კარი წარწერით <b>Alter Cinema</b>. ჩვენებები, სესიები და ვორქშოპები — დეტალები კართან, დაფაზე.',
    'ch3.t': 'გალერეის ოთახი',
    'ch3.p': 'მაღალი ფანჯრები, პარკეტი, სანთლის ჭაღი და პორტრეტები ყველა კედელზე. პატარა მაგიდები კითხვისთვის, ხატვისთვის ან მშვიდი სამუშაო საათისთვის.',
    'ch4.t': 'აივანი',
    'ch4.p': 'ის, რაზეც სტუმრები წერენ. ძველი თბილისური სახლის ხის აივანი, წნული სკამები და მოხატული მუზა, რომელიც ქუჩას გადაჰყურებს.',
    'menu.eyebrow': 'ბარის მენიუ · საუზმე 10:00–17:00', 'menu.title': 'პირდაპირ <em>დახლიდან.</em>',
    'tab.coffee': 'ყავა', 'tab.tea': 'ჩაი და ცივი', 'tab.breakfast': 'საუზმე', 'tab.sweet': 'ვიტრინა',
    'menu.note': 'ფასები (₾) სადემონსტრაციოა. აქ ბარის რეალური მენიუ ჩაჯდება.',
    'mood.title': 'რომელ ნიშანს მიჰყვები დღეს?',
    'mood.0': 'ნელი დილა', 'mood.1': 'მშვიდი სამუშაო საათი', 'mood.2': 'ჩვენებამდე', 'mood.3': 'აივანი ორისთვის', 'mood.total': 'სულ',
    'talk.eyebrow': 'რას ახსენებენ ყველაზე ხშირად 268 შეფასებაში', 'talk.title': 'ერთი ბილეთი. <em>მოხიეთ აქ.</em>',
    'talk.mentions': 'შეფასებაში', 'talk.shak': 'მზადდება, სანამ სამზარეულო ღიაა, 10:00–17:00. სცადეთ V60-თან ერთად.',
    'talk.source': 'Google-ის შეფასება',
    'look.eyebrow': 'შეეხეთ ფოტოს გასადიდებლად', 'look.title': 'ყველა კედელზე <em>სურათია.</em>',
    'look.credit': 'ფოტოები Coffee Lars-ის საჯარო Google Maps გვერდიდან.',
    'visit.eyebrow': 'რამდენიმე ნაბიჯი რუსთაველის გამზირიდან და ოპერიდან', 'visit.title': 'ეძებეთ <em>ნიშნები.</em>',
    'visit.address': 'მისამართი', 'visit.addr': 'ძმები ზუბალაშვილების ქ. 36, თბილისი 0162',
    'visit.phone': 'ტელეფონი', 'visit.hours': 'საათები', 'visit.hoursVal': 'ყოველდღე, 9:30–21:30',
    'visit.kitchenL': 'სამზარეულო', 'visit.kitchenVal': 'საუზმე და სამზარეულო, 10:00–17:00',
    'copy': 'კოპირება',
    'foot.line': 'ყავის სახლი · კინო · მუსიკალური სტუდია · აივანი', 'foot.hours': 'ყოველდღე 9:30–21:30',
    'foot.demo': 'სადემონსტრაციო ვებგვერდი. მენიუს ფასები საილუსტრაციოა.',
    'thumb.go': 'მარშრუტი'
  };

  const T = {
    open: { en: 'Open now · until 21:30', ka: 'ღიაა · 21:30-მდე' },
    before: { en: 'Closed · opens at 9:30', ka: 'დაკეტილია · იხსნება 9:30-ზე' },
    after: { en: 'Closed · opens 9:30 tomorrow', ka: 'დაკეტილია · ხვალ 9:30-ზე' },
    kOpen: { en: 'Kitchen open until 17:00', ka: 'სამზარეულო ღიაა 17:00-მდე' },
    kBefore: { en: 'Kitchen opens at 10:00', ka: 'სამზარეულო იხსნება 10:00-ზე' },
    kAfter: { en: 'Kitchen closed · breakfast 10:00–17:00', ka: 'სამზარეულო დაკეტილია · საუზმე 10:00–17:00' },
    copied: { en: 'Copied: ', ka: 'დაკოპირდა: ' }
  };

  const BEANS = [
    { values: ['COSTA RICA', 'EL SALVADOR', 'COLOMBIA'],
      note: { en: 'Filter · Costa Rica, El Salvador, Colombia. Brewed as V60 or batch.', ka: 'ფილტრი · კოსტა-რიკა, სალვადორი, კოლუმბია. V60 ან ბეჩ ბრუ.' } },
    { values: ['KENYA'],
      note: { en: 'Drip · Kenya. A long cup, black or with a splash of milk.', ka: 'დრიპი · კენია. გრძელი ფინჯანი, შავი ან ცოტა რძით.' } },
    { values: ['ETHIOPIA'],
      note: { en: 'Espresso · Ethiopia. In every cappuccino, flat white and raf.', ka: 'ესპრესო · ეთიოპია. ყველა კაპუჩინოში, ფლეთ-უაითსა და რაფში.' } }
  ];

  const MOODS = [
    { img: 'assets/syrniki.jpg', alt: 'Syrniki with berry jam and sour cream',
      where: { en: 'Ground floor, by the bar', ka: 'პირველი სართული, ბართან' },
      items: [[{ en: 'V60 filter · Costa Rica', ka: 'V60 ფილტრი · კოსტა-რიკა' }, 11], [{ en: 'Syrniki', ka: 'სირნიკები' }, 18]],
      note: { en: 'Sugar-dusted, with berry jam and sour cream. Breakfast runs until 17:00.', ka: 'შაქრის პუდრით, კენკრის ჯემით და არაჟნით. საუზმე 17:00-მდე.' } },
    { img: 'assets/breakfast-toast.jpg', alt: 'Hummus toast with roasted beet next to a latte',
      where: { en: 'Gallery room, by the tall windows', ka: 'გალერეის ოთახი, მაღალ ფანჯრებთან' },
      items: [[{ en: 'Flat white', ka: 'ფლეთ-უაითი' }, 9], [{ en: 'Hummus toast', ka: 'ჰუმუსის ტოსტი' }, 17]],
      note: { en: 'A table in good light, one long flat white, the to-do list.', ka: 'მაგიდა კარგ შუქზე, ერთი ფლეთ-უაითი და საქმეების სია.' } },
    { img: 'assets/berry-tea-beeswax.jpg', alt: 'Berry tea in a glass pot beside beeswax candles',
      where: { en: 'Upstairs, by the Alter Cinema door', ka: 'მეორე სართული, Alter Cinema-ს კართან' },
      items: [[{ en: 'Pot of berry tea', ka: 'კენკრის ჩაი, ჩაიდანი' }, 12], [{ en: 'Cake of the day', ka: 'დღის ნამცხვარი' }, 12]],
      note: { en: 'Blueberries in a glass pot, a slice from the case, then through the blue door.', ka: 'მოცვი შუშის ჩაიდანში, ნაჭერი ვიტრინიდან — და მერე ლურჯი კარი.' } },
    { img: 'assets/balcony.jpg', alt: 'The balcony with wicker chairs',
      where: { en: 'On the balcony', ka: 'აივანზე' },
      items: [[{ en: 'Cappuccino × 2', ka: 'კაპუჩინო × 2' }, 16], [{ en: 'Syrniki to share', ka: 'სირნიკები ორისთვის' }, 18]],
      note: { en: 'Two cappuccinos, one plate, two forks. Ask for the wicker chairs.', ka: 'ორი კაპუჩინო, ერთი თეფში, ორი ჩანგალი. წნული სკამები მოითხოვეთ.' } }
  ];

  /* ---------------------------------------------------------
     i18n
     --------------------------------------------------------- */
  const i18nEls = $$('[data-i18n]');
  i18nEls.forEach(el => { el.dataset.en = el.innerHTML; });

  function applyLang(next) {
    lang = next;
    doc.lang = next === 'ka' ? 'ka' : 'en';
    i18nEls.forEach(el => {
      const k = el.dataset.i18n;
      el.innerHTML = next === 'ka' && KA[k] ? KA[k] : el.dataset.en;
    });
    $$('.lang__btn').forEach(b => {
      const on = b.dataset.lang === next;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    try { localStorage.setItem('lars-lang', next); } catch (e) { /* ignore */ }
    updateStatus();
    renderMood(currentMood, false);
    renderBeanNote();
  }
  $$('.lang__btn').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));

  /* ---------------------------------------------------------
     Loader
     --------------------------------------------------------- */
  const finishLoad = () => doc.classList.add('is-loaded');
  if (reduce) finishLoad();
  else {
    const t0 = performance.now();
    const go = () => setTimeout(finishLoad, Math.max(0, 750 - (performance.now() - t0)));
    if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
    setTimeout(finishLoad, 1600); // never block longer
  }

  /* ---------------------------------------------------------
     Live open status (Asia/Tbilisi) — daily 9:30–21:30, kitchen 10–17
     --------------------------------------------------------- */
  function tbilisiMinutes() {
    try {
      const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tbilisi', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
      const h = +parts.find(p => p.type === 'hour').value;
      const m = +parts.find(p => p.type === 'minute').value;
      return h * 60 + m;
    } catch (e) {
      const d = new Date();
      return ((d.getUTCHours() + 4) % 24) * 60 + d.getUTCMinutes();
    }
  }
  function updateStatus() {
    const m = tbilisiMinutes();
    const open = m >= 570 && m < 1290;
    const key = open ? 'open' : (m < 570 ? 'before' : 'after');
    $$('[data-status]').forEach(el => {
      el.classList.toggle('is-open', open);
      $('.status__text', el).textContent = T[key][lang];
    });
    const kKey = m >= 600 && m < 1020 ? 'kOpen' : (m < 600 ? 'kBefore' : 'kAfter');
    $$('[data-kitchen]').forEach(el => { el.textContent = T[kKey][lang]; });
  }
  updateStatus();
  setInterval(updateStatus, 60000);

  /* ---------------------------------------------------------
     Scroll state: progress rail, header, thumb bar, velocity
     --------------------------------------------------------- */
  const head = $('.head');
  const prog = $('.progress span');
  const thumb = $('.thumb');
  const hero = $('.hero');
  let scrollY = window.scrollY, lastY = scrollY, velocity = 0;

  function onScroll() {
    scrollY = window.scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    prog.style.setProperty('--p', max > 0 ? (scrollY / max).toFixed(4) : 0);
    head.classList.toggle('is-scrolled', scrollY > 40);
    if (thumb) thumb.classList.toggle('is-on', scrollY > hero.offsetHeight * 0.45);
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------
     Hero: parallax + warm Edison-bulb motes
     --------------------------------------------------------- */
  const heroImg = $('.hero__img');
  let heroVisible = true;
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; }).observe(hero);

  const canvas = $('.hero__motes');
  const ctx = canvas && canvas.getContext('2d');
  let motes = [], cw = 0, chh = 0, dpr = 1;
  const pointer = { x: -9999, y: -9999, nx: 0, ny: 0, active: false };

  function sizeCanvas() {
    if (!ctx) return;
    dpr = Math.min(2, devicePixelRatio || 1);
    cw = canvas.clientWidth; chh = canvas.clientHeight;
    canvas.width = cw * dpr; canvas.height = chh * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = cw < 700 ? 22 : 38;
    motes = Array.from({ length: n }, () => ({
      x: Math.random() * cw, y: Math.random() * chh,
      r: 0.8 + Math.random() * 2.6, vx: (Math.random() - .5) * .12, vy: -(.08 + Math.random() * .25),
      a: .15 + Math.random() * .5, tw: Math.random() * Math.PI * 2
    }));
  }
  function drawMotes(t) {
    if (!ctx || !heroVisible) return;
    ctx.clearRect(0, 0, cw, chh);
    const rect = canvas.getBoundingClientRect();
    const px = pointer.x - rect.left, py = pointer.y - rect.top;
    for (const m of motes) {
      const dx = m.x - px, dy = m.y - py, d2 = dx * dx + dy * dy;
      if (d2 < 16000) { const f = (1 - d2 / 16000) * .9; m.x += (dx / Math.sqrt(d2 + 1)) * f; m.y += (dy / Math.sqrt(d2 + 1)) * f; }
      m.x += m.vx; m.y += m.vy;
      if (m.y < -10) { m.y = chh + 10; m.x = Math.random() * cw; }
      if (m.x < -10) m.x = cw + 10; else if (m.x > cw + 10) m.x = -10;
      const alpha = m.a * (.6 + .4 * Math.sin(t * .002 + m.tw));
      const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 5);
      g.addColorStop(0, `rgba(255, 214, 140, ${alpha})`);
      g.addColorStop(1, 'rgba(255, 190, 90, 0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r * 5, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (!reduce) { sizeCanvas(); addEventListener('resize', sizeCanvas); }

  addEventListener('pointermove', e => {
    pointer.x = e.clientX; pointer.y = e.clientY;
    pointer.nx = e.clientX / innerWidth - .5; pointer.ny = e.clientY / innerHeight - .5;
    pointer.active = true;
  }, { passive: true });

  /* ---------------------------------------------------------
     3D signpost
     --------------------------------------------------------- */
  const post = $('[data-post]');
  const planks = $$('.plank');
  const sp = { ry: -12, target: -12, drag: 0, dragV: 0, dragging: false, lastX: 0 };
  const swings = planks.map(() => ({ x: 0, v: 0, target: 0 }));

  planks.forEach((p, i) => {
    p.addEventListener('pointerenter', () => { swings[i].target = 16; });
    p.addEventListener('pointerleave', () => { swings[i].target = 0; });
    p.addEventListener('focus', () => { swings[i].target = 16; });
    p.addEventListener('blur', () => { swings[i].target = 0; });
    p.addEventListener('click', e => {
      if (sp.moved) { e.preventDefault(); return; }
      swings[i].v += 9;
      const ch = p.dataset.chapter;
      if (ch != null) { e.preventDefault(); goChapter(+ch); }
    });
  });

  const spEl = $('.signpost');
  spEl.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse') return;
    sp.dragging = true; sp.moved = false; sp.lastX = e.clientX; sp.startX = e.clientX;
  });
  addEventListener('pointermove', e => {
    if (!sp.dragging) return;
    const dx = e.clientX - sp.lastX; sp.lastX = e.clientX;
    if (Math.abs(e.clientX - sp.startX) > 8) sp.moved = true;
    sp.drag += dx * .45; sp.dragV = dx * .45;
  }, { passive: true });
  const endDrag = () => { if (sp.dragging) { sp.dragging = false; setTimeout(() => { sp.moved = false; }, 60); } };
  addEventListener('pointerup', endDrag); addEventListener('pointercancel', endDrag);

  function updateSignpost(t) {
    if (!post || !heroVisible) return;
    if (!sp.dragging) { sp.drag += sp.dragV; sp.dragV *= .93; }
    const sway = Math.sin(t * .0005) * 7;
    const fromPointer = finePointer && pointer.active ? pointer.nx * 56 : 0;
    const fromScroll = Math.min(scrollY, innerHeight) * .05;
    sp.target = -12 + sway + fromPointer + sp.drag + fromScroll;
    sp.ry = lerp(sp.ry, sp.target, .07);
    post.style.setProperty('--ry', sp.ry.toFixed(2) + 'deg');
    planks.forEach((p, i) => {
      const s = swings[i];
      s.v += (s.target - s.x) * .08; s.v *= .82; s.x += s.v;
      const idle = Math.sin(t * .0011 + i * 1.7) * 2.2;
      p.style.setProperty('--sw', (s.x + idle).toFixed(2) + 'deg');
    });
  }

  /* ---------------------------------------------------------
     Marquee — velocity reactive
     --------------------------------------------------------- */
  const mq = $('[data-marquee]');
  let mqX = 0, mqSkew = 0;
  function updateMarquee() {
    if (!mq || reduce) return;
    const half = mq.scrollWidth / 2;
    mqX -= .6 + Math.min(14, Math.abs(velocity) * .35);
    if (-mqX >= half) mqX += half;
    mqSkew = lerp(mqSkew, clamp(velocity * -.12, -4, 4), .1);
    mq.style.transform = `translate3d(${mqX.toFixed(2)}px,0,0) skewX(${mqSkew.toFixed(2)}deg)`;
  }

  /* ---------------------------------------------------------
     Split-flap "Beans of the day"
     --------------------------------------------------------- */
  const CELLS = 11;
  const CHARS = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const rows = $$('.board__row');
  const flapNote = $('[data-flap-note]');
  let activeRow = 0;
  const rowIdx = rows.map(() => 0);

  function makeCell() {
    const c = document.createElement('span');
    c.className = 'cell';
    c.innerHTML = '<span class="h top"><span> </span></span><span class="h bot"><span> </span></span><span class="h flap top"><span> </span></span><span class="h flap bot"><span> </span></span>';
    c._ch = ' ';
    c._busy = Promise.resolve();
    return c;
  }
  const boxes = rows.map(r => {
    const holder = $('[data-flaps]', r);
    return Array.from({ length: CELLS }, () => holder.appendChild(makeCell()));
  });

  function setCellStatic(cell, ch) {
    const [a, b, c, d] = cell.children;
    [a, b, c, d].forEach(x => { x.getAnimations().forEach(an => an.cancel()); x.firstChild.textContent = ch; });
    cell._ch = ch;
  }
  async function flipOnce(cell, next) {
    const [top, bot, ft, fb] = cell.children;
    const cur = cell._ch;
    top.firstChild.textContent = next; bot.firstChild.textContent = cur;
    ft.firstChild.textContent = cur; fb.firstChild.textContent = next;
    ft.getAnimations().forEach(a => a.cancel()); fb.getAnimations().forEach(a => a.cancel());
    await ft.animate([{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(-90deg)' }], { duration: 75, easing: 'ease-in', fill: 'forwards' }).finished;
    await fb.animate([{ transform: 'rotateX(90deg)' }, { transform: 'rotateX(0deg)' }], { duration: 75, easing: 'ease-out', fill: 'forwards' }).finished;
    bot.firstChild.textContent = next;
    cell._ch = next;
  }
  function flipTo(cell, target, delay) {
    cell._busy = cell._busy.then(async () => {
      await new Promise(r => setTimeout(r, delay));
      if (cell._ch === target) return;
      const hops = 2 + Math.floor(Math.random() * 3);
      for (let i = 0; i < hops; i++) await flipOnce(cell, CHARS[1 + Math.floor(Math.random() * 26)]);
      await flipOnce(cell, target);
    }).catch(() => {});
  }
  function setRow(i, text) {
    const padded = text.padEnd(CELLS, ' ').slice(0, CELLS);
    boxes[i].forEach((cell, k) => reduce ? setCellStatic(cell, padded[k]) : flipTo(cell, padded[k], k * 35));
  }
  function renderBeanNote() {
    if (flapNote) flapNote.textContent = BEANS[activeRow].note[lang];
  }
  function selectRow(i) {
    activeRow = i;
    rows.forEach((r, k) => r.classList.toggle('is-active', k === i));
    renderBeanNote();
  }
  rows.forEach((r, i) => r.addEventListener('click', () => {
    selectRow(i);
    const vals = BEANS[i].values;
    if (vals.length > 1) { rowIdx[i] = (rowIdx[i] + 1) % vals.length; setRow(i, vals[rowIdx[i]]); }
    else { setRow(i, ''); setTimeout(() => setRow(i, vals[0]), 420); }
  }));

  let boardStarted = false, boardVisible = false;
  const board = $('.board');
  new IntersectionObserver(([e]) => {
    boardVisible = e.isIntersecting;
    if (e.isIntersecting && !boardStarted) {
      boardStarted = true;
      BEANS.forEach((b, i) => setTimeout(() => setRow(i, b.values[0]), i * 260));
    }
  }, { threshold: .35 }).observe(board);
  if (!reduce) setInterval(() => {
    if (!boardVisible || document.hidden) return;
    rowIdx[0] = (rowIdx[0] + 1) % BEANS[0].values.length;
    setRow(0, BEANS[0].values[rowIdx[0]]);
  }, 4200);
  renderBeanNote();

  /* ---------------------------------------------------------
     The house — 3D prism scrollytelling
     --------------------------------------------------------- */
  const track = $('[data-house]');
  const prism = $('[data-prism]');
  const faces = $$('.prism__face');
  const chapters = $$('.chapter');
  const rail = $('.house__rail');
  let prRy = 0, prTarget = 0, activeCh = -1;
  const houseActive = () => deskHouse.matches && !reduce;

  function houseProgress() {
    const r = track.getBoundingClientRect();
    const span = track.offsetHeight - innerHeight;
    return span > 0 ? clamp(-r.top / span, 0, 1) : 0;
  }
  function updateHouse() {
    if (!houseActive()) return;
    const r = track.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const p = houseProgress();
    // ease toward each face, with a short hold on every room
    const seg = p * 3, base = Math.floor(seg), f = seg - base;
    const held = base + clamp((f - .2) / .6, 0, 1);
    prTarget = -Math.min(3, held) * 90;
    prRy = lerp(prRy, prTarget, .09);
    prism.style.setProperty('--ry', prRy.toFixed(2) + 'deg');
    faces.forEach((fc, i) => {
      const ang = (i * 90 + prRy) * Math.PI / 180;
      fc.style.setProperty('--shade', ((1 - Math.cos(ang)) * .42).toFixed(3));
    });
    rail.style.setProperty('--hp', p.toFixed(3));
    const ch = clamp(Math.round(p * 3), 0, 3);
    if (ch !== activeCh) { activeCh = ch; chapters.forEach((c, i) => c.classList.toggle('is-active', i === ch)); }
  }
  function goChapter(i) {
    if (houseActive()) {
      const top = track.getBoundingClientRect().top + scrollY;
      const span = track.offsetHeight - innerHeight;
      scrollTo({ top: top + span * (i / 3) + 2, behavior: 'smooth' });
    } else {
      chapters[i].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  }

  /* ---------------------------------------------------------
     Menu tabs + 3D spotlight crossfade
     --------------------------------------------------------- */
  const tabs = $$('.tab');
  const spotA = $('[data-spot="a"]'), spotB = $('[data-spot="b"]');
  const spotCap = $('[data-spot-cap]');
  let spotOn = spotA;

  function rowLabel(li) {
    const n = $('.ledger__name', li);
    const main = n.childNodes[0].textContent.trim();
    const sub = $('i', n);
    return sub ? `${main} · ${sub.textContent}` : main;
  }
  function setSpot(src, cap) {
    spotCap.textContent = cap;
    if (spotOn.getAttribute('src') === src) { spotOn.alt = cap; return; }
    const next = spotOn === spotA ? spotB : spotA;
    next.src = src; next.alt = cap; next.removeAttribute('aria-hidden');
    spotOn.setAttribute('aria-hidden', 'true');
    next.classList.add('is-on'); spotOn.classList.remove('is-on');
    spotOn = next;
  }
  function selectTab(tab, focus) {
    tabs.forEach(t => {
      const on = t === tab;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = $(`[data-panel="${t.dataset.tab}"]`);
      panel.hidden = !on; panel.classList.toggle('is-active', on);
    });
    if (focus) tab.focus();
    const first = $(`[data-panel="${tab.dataset.tab}"] li`);
    if (first) setSpot(first.dataset.img, rowLabel(first));
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t));
    t.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      selectTab(tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length], true);
    });
  });
  $$('.ledger li').forEach(li => {
    const go = () => {
      $$('.ledger li.is-hot').forEach(x => x.classList.remove('is-hot'));
      li.classList.add('is-hot');
      setSpot(li.dataset.img, rowLabel(li));
    };
    li.addEventListener('pointerenter', go);
    li.addEventListener('click', go);
  });

  /* ---------------------------------------------------------
     Mood concierge
     --------------------------------------------------------- */
  const moodBtns = $$('.mood');
  const pairing = $('.pairing');
  const pImg = $('[data-pair-img]'), pWhere = $('[data-pair-where]'), pItems = $('[data-pair-items]'),
        pNote = $('[data-pair-note]'), pTotal = $('[data-pair-total]');
  let currentMood = 0, shownTotal = 0;

  function animateTotal(to) {
    const from = shownTotal; shownTotal = to;
    if (reduce) { pTotal.textContent = to; return; }
    const t0 = performance.now();
    const step = now => {
      const k = clamp((now - t0) / 600, 0, 1), e = 1 - Math.pow(1 - k, 3);
      pTotal.textContent = Math.round(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function renderMood(i, animate = true) {
    currentMood = i;
    const m = MOODS[i];
    const paint = () => {
      pImg.src = m.img; pImg.alt = m.alt;
      pWhere.textContent = m.where[lang];
      pItems.innerHTML = m.items.map(([n, p]) => `<li><span>${n[lang]}</span><span>${p} ₾</span></li>`).join('');
      pNote.textContent = m.note[lang];
    };
    if (animate && !reduce) {
      pairing.classList.add('is-swap');
      setTimeout(() => { paint(); pairing.classList.remove('is-swap'); }, 260);
    } else paint();
    animateTotal(m.items.reduce((s, [, p]) => s + p, 0));
  }
  moodBtns.forEach(b => b.addEventListener('click', () => {
    moodBtns.forEach(x => { const on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-checked', String(on)); });
    renderMood(+b.dataset.mood);
  }));
  $('.moods').addEventListener('keydown', e => {
    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    e.preventDefault();
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1;
    const n = moodBtns[(currentMood + d + moodBtns.length) % moodBtns.length];
    n.focus(); n.click();
  });

  /* ---------------------------------------------------------
     Tickets — tap to flip on touch
     --------------------------------------------------------- */
  $$('.ticket').forEach(t => t.addEventListener('click', () => t.classList.toggle('is-flipped')));

  /* ---------------------------------------------------------
     Lerped 3D tilt + specular glare
     --------------------------------------------------------- */
  const tilts = finePointer && !reduce ? $$('[data-tilt]').map(el => ({ el, rx: 0, ry: 0, tx: 0, ty: 0, on: false, max: +(el.dataset.tiltMax || 9) })) : [];
  tilts.forEach(o => {
    o.el.addEventListener('pointermove', e => {
      const r = o.el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      o.ty = (x - .5) * o.max * 2; o.tx = -(y - .5) * o.max * 2; o.on = true;
      o.el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      o.el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
    });
    o.el.addEventListener('pointerleave', () => { o.tx = 0; o.ty = 0; });
  });
  function updateTilts() {
    for (const o of tilts) {
      if (!o.on) continue;
      o.rx = lerp(o.rx, o.tx, .12); o.ry = lerp(o.ry, o.ty, .12);
      if (Math.abs(o.rx) < .02 && Math.abs(o.ry) < .02 && o.tx === 0 && o.ty === 0) {
        o.on = false; o.el.style.transform = ''; o.el.style.transition = ''; continue;
      }
      o.el.style.transition = 'none';
      o.el.style.transform = `perspective(900px) rotateX(${o.rx.toFixed(2)}deg) rotateY(${o.ry.toFixed(2)}deg)`;
    }
  }

  /* ---------------------------------------------------------
     Lightbox
     --------------------------------------------------------- */
  const shots = $$('.shot');
  const lb = $('.lightbox'), lbImg = $('.lightbox__fig img'), lbCap = $('.lightbox__fig figcaption');
  let lbIdx = 0, lbReturn = null;
  function showShot(i) {
    lbIdx = (i + shots.length) % shots.length;
    const img = $('img', shots[lbIdx]);
    lbImg.src = img.getAttribute('src'); lbImg.alt = img.alt;
    lbCap.textContent = `${$('figcaption', shots[lbIdx]).textContent} · ${lbIdx + 1} / ${shots.length}`;
    lbImg.style.animation = 'none'; void lbImg.offsetWidth; lbImg.style.animation = '';
  }
  function openLb(i) {
    lbReturn = document.activeElement;
    showShot(i); lb.hidden = false;
    requestAnimationFrame(() => lb.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
    $('.lightbox__close').focus();
  }
  function closeLb() {
    lb.classList.remove('is-open');
    setTimeout(() => { lb.hidden = true; }, 300);
    document.body.style.overflow = '';
    if (lbReturn) lbReturn.focus();
  }
  shots.forEach((s, i) => {
    s.addEventListener('click', () => openLb(i));
    s.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(i); } });
  });
  $('.lightbox__close').addEventListener('click', closeLb);
  $('.lightbox__prev').addEventListener('click', () => showShot(lbIdx - 1));
  $('.lightbox__next').addEventListener('click', () => showShot(lbIdx + 1));
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowRight') showShot(lbIdx + 1);
    else if (e.key === 'ArrowLeft') showShot(lbIdx - 1);
    else if (e.key === 'Tab') { // keep focus inside
      const f = $$('button', lb); const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  let tsx = 0;
  lb.addEventListener('touchstart', e => { tsx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tsx; if (Math.abs(dx) > 50) showShot(lbIdx + (dx < 0 ? 1 : -1)); });

  /* ---------------------------------------------------------
     Copy-to-clipboard toast
     --------------------------------------------------------- */
  const toast = $('.toast');
  let toastT;
  function showToast(msg) {
    toast.textContent = msg; toast.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('is-on'), 2200);
  }
  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const text = b.dataset.copy;
    try { await navigator.clipboard.writeText(text); }
    catch (e) {
      const ta = Object.assign(document.createElement('textarea'), { value: text });
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    showToast(T.copied[lang] + text);
  }));

  /* ---------------------------------------------------------
     Scroll reveals
     --------------------------------------------------------- */
  const reveals = $$('.reveal');
  if (reduce || !('IntersectionObserver' in window)) reveals.forEach(r => r.classList.add('is-in'));
  else {
    reveals.forEach(el => {
      const sibs = Array.from(el.parentElement.children).filter(c => c.classList.contains('reveal'));
      el.style.setProperty('--d', (Math.min(sibs.indexOf(el), 6) * 0.08).toFixed(2) + 's');
    });
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: .12 });
    reveals.forEach(r => io.observe(r));
  }

  /* ---------------------------------------------------------
     Spring cursor + magnetic buttons (fine pointers only)
     --------------------------------------------------------- */
  const cursor = $('.cursor'), cLabel = $('.cursor__label');
  const cur = { x: -100, y: -100 };
  if (finePointer && !reduce) {
    addEventListener('pointerover', e => {
      const t = e.target.closest('[data-cursor]');
      cursor.classList.toggle('is-label', !!t);
      if (t) cLabel.textContent = t.dataset.cursor;
    });
    document.addEventListener('pointerleave', () => cursor.classList.remove('is-on'));
    addEventListener('pointermove', () => cursor.classList.add('is-on'), { once: false, passive: true });

    $$('.magnetic').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) / r.width, y = (e.clientY - r.top - r.height / 2) / r.height;
        b.style.transform = `translate(${(x * 14).toFixed(1)}px, ${(y * 12).toFixed(1)}px)`;
      });
      b.addEventListener('pointerleave', () => {
        b.style.transition = 'transform .6s cubic-bezier(.34,1.56,.64,1)';
        b.style.transform = '';
        setTimeout(() => { b.style.transition = ''; }, 600);
      });
    });
  }
  function updateCursor() {
    if (!finePointer || reduce) return;
    cur.x = lerp(cur.x, pointer.x, .2); cur.y = lerp(cur.y, pointer.y, .2);
    cursor.style.transform = `translate3d(${cur.x.toFixed(1)}px, ${cur.y.toFixed(1)}px, 0)`;
  }

  /* ---------------------------------------------------------
     Single RAF loop
     --------------------------------------------------------- */
  function frame(t) {
    velocity = lerp(velocity, scrollY - lastY, .2); lastY = scrollY;
    if (!reduce) {
      if (heroVisible && heroImg) heroImg.style.setProperty('--py', (scrollY * .25).toFixed(1) + 'px');
      drawMotes(t);
      updateSignpost(t);
      updateMarquee();
      updateHouse();
      updateTilts();
      updateCursor();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  deskHouse.addEventListener('change', () => { activeCh = -1; chapters.forEach(c => c.classList.remove('is-active')); chapters[0].classList.add('is-active'); });

  /* initial paint */
  renderMood(0, false);
  if (lang !== 'en') applyLang(lang);
})();
