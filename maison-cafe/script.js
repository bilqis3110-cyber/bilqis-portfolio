/* ==========================================================
   Maison Café — digital menu
   ========================================================== */
(() => {
  'use strict';

  /* ---------- Menu data ----------
     price: thousand rupiah
     temp:  'hot' | 'iced' | 'both' | undefined (food)
     tags:  best | veg | new                                  */
  const MENU = [
    {
      id: 'coffee', kicker: 'Coffee', title: 'Espresso <em>Bar</em>', tab: 'Coffee',
      intro: 'Our house blend of Aceh Gayo, Flores Bajawa and Toraja — roasted weekly in small batches. Oat or almond milk at no charge.',
      items: [
        { id: 'signature-latte', name: 'Maison Signature Latte', price: 48, temp: 'both', tags: ['best'], img: '1541167760496-1628856ab772',
          desc: 'Our house favourite — brown-butter syrup and a pinch of sea salt, folded into a double shot under silky milk.',
          notes: 'Toffee · Brown butter · Sea salt', extra: 'Contains dairy' },
        { id: 'es-kopi-susu', name: 'Es Kopi Susu Maison', price: 38, temp: 'iced', tags: ['best'], img: '1517701604599-bb29b565090c',
          desc: 'Iced espresso with fresh milk and slow-cooked Javanese palm sugar. Sweet, creamy and comfortingly familiar.',
          notes: 'Palm sugar · Caramel · Cream', extra: 'Contains dairy' },
        { id: 'espresso', name: 'Espresso', price: 28, temp: 'hot', img: '1510707577719-ae7c14805e3a',
          desc: 'A short, syrupy double shot of the house blend with a long, chocolatey finish.',
          notes: 'Dark cocoa · Molasses · Red apple' },
        { id: 'americano', name: 'Americano', price: 32, temp: 'both', img: '1514432324607-a09d9b4aefdd',
          desc: 'Double espresso lengthened with hot water — clean, bright and easy to drink all day.',
          notes: 'Cocoa · Citrus peel' },
        { id: 'piccolo', name: 'Piccolo', price: 35, temp: 'hot', img: '1559496417-e7f25cb247f3',
          desc: 'A ristretto softened with a little warm milk, served in a small glass. Strong, sweet, short.',
          notes: 'Milk chocolate · Hazelnut', extra: 'Contains dairy' },
        { id: 'cappuccino', name: 'Cappuccino', price: 40, temp: 'hot', img: '1572442388796-11668a67e53d',
          desc: 'Equal parts espresso and velvety micro-foam, finished with cacao on request.',
          notes: 'Cocoa · Caramel · Cream', extra: 'Contains dairy' },
        { id: 'latte', name: 'Café Latte', price: 42, temp: 'both', img: '1485808191679-5f86510681a2',
          desc: 'Silky steamed milk over a double shot — gentle, round and endlessly reliable.',
          notes: 'Milk chocolate · Biscuit', extra: 'Contains dairy' },
        { id: 'cold-brew-tonic', name: 'Cold Brew Tonic', price: 45, temp: 'iced', tags: ['new'], img: '1461023058943-07fcbe16d735',
          desc: 'Eighteen-hour cold brew poured over tonic water with an orange twist. Bright and sparkling.',
          notes: 'Orange · Black tea · Cola' },
        { id: 'v60', name: 'V60 Pour Over', price: 45, temp: 'both', img: '1442512595331-e89e73853f31',
          desc: 'Single-origin beans brewed slowly by hand. Ask our barista about this week’s origin.',
          notes: 'Changes weekly — floral to fruity' },
      ],
    },
    {
      id: 'tea', kicker: 'Tea & Others', title: 'Not <em>Coffee</em>', tab: 'Tea & Others',
      intro: 'Whole-leaf teas, stone-ground matcha and fresh-pressed juice — for slower afternoons.',
      items: [
        { id: 'matcha', name: 'Ceremonial Matcha Latte', price: 45, temp: 'both', tags: ['best', 'veg'], img: '1515823064-d6e0c04616a7',
          desc: 'Stone-ground Uji matcha whisked to order with steamed milk and a touch of honey.',
          notes: 'Umami · Sweet grass · Honey', extra: 'Contains dairy' },
        { id: 'chai', name: 'Spiced Chai Latte', price: 42, temp: 'both', tags: ['veg'], img: '1544787219-7f47ccb76574',
          desc: 'House-brewed black tea simmered with cardamom, cinnamon, clove and fresh ginger.',
          notes: 'Cardamom · Cinnamon · Ginger', extra: 'Contains dairy' },
        { id: 'chamomile', name: 'Chamomile & Honey', price: 34, temp: 'hot', tags: ['veg'], img: '1576092768241-dec231879fc3',
          desc: 'Whole chamomile flowers steeped gently, with wildflower honey on the side.',
          notes: 'Apple · Hay · Honey' },
        { id: 'jasmine', name: 'Jasmine Lime Iced Tea', price: 32, temp: 'iced', tags: ['veg'], img: '1556679343-c7306c1976bc',
          desc: 'Cold-steeped jasmine green tea with fresh lime and a light cane syrup.',
          notes: 'Jasmine · Lime · Cane sugar' },
        { id: 'strawberry-soda', name: 'Strawberry Rose Soda', price: 38, temp: 'iced', tags: ['new', 'veg'], img: '1497534446932-c925b458314e',
          desc: 'Macerated strawberries, a whisper of rose water and sparkling soda over ice.',
          notes: 'Strawberry · Rose · Lemon' },
        { id: 'orange', name: 'Fresh Orange Juice', price: 35, temp: 'iced', tags: ['veg'], img: '1600271886742-f049cd451bba',
          desc: 'Pressed to order from sweet Pontianak oranges. Nothing added, nothing taken away.',
          notes: 'Freshly pressed, no sugar' },
      ],
    },
    {
      id: 'bakery', kicker: 'From the Oven', title: '<em>Viennoiserie</em>', tab: 'Bakery',
      intro: 'Laminated by hand over three days and baked on the premises from five every morning. Until sold out.',
      items: [
        { id: 'croissant', name: 'Butter Croissant', price: 32, tags: ['best', 'veg'], img: '1530610476181-d83430b64dcd',
          desc: 'Seventy-two layers of cultured French butter — shatteringly crisp outside, honeycombed within.',
          notes: 'Best with a cappuccino', extra: 'Contains gluten, dairy, egg' },
        { id: 'almond-croissant', name: 'Almond Croissant', price: 42, tags: ['veg'], img: '1555507036-ab1f4038808a',
          desc: 'Twice-baked with almond frangipane and toasted almond flakes, dusted with icing sugar.',
          notes: 'Our most-photographed pastry', extra: 'Contains nuts, gluten, dairy, egg' },
        { id: 'cardamom-knot', name: 'Cardamom Knot', price: 34, tags: ['new', 'veg'], img: '1509365465985-25d11c17e812',
          desc: 'Soft brioche twisted with cardamom sugar and butter — a Scandinavian morning classic.',
          notes: 'Warm spice · Pearl sugar', extra: 'Contains gluten, dairy, egg' },
        { id: 'cookie', name: 'Brown Butter Cookie', price: 28, tags: ['veg'], img: '1558961363-fa8fdf82db35',
          desc: 'Crisp edges, a soft centre, dark chocolate chunks and a pinch of flaky salt.',
          notes: '70% dark chocolate', extra: 'Contains gluten, dairy, egg' },
        { id: 'sourdough', name: 'Country Sourdough Loaf', price: 75, tags: ['veg'], img: '1509440159596-0249088772ff',
          desc: 'Our 36-hour naturally leavened loaf with a blistered, deeply caramelised crust. Whole loaf, to take home.',
          notes: 'Available from 10.00', extra: 'Contains gluten' },
      ],
    },
    {
      id: 'brunch', kicker: 'All-Day Plates', title: 'Brunch <em>&amp; Co.</em>', tab: 'Brunch',
      intro: 'Served daily until 15.00. Eggs from a free-range farm in Bogor; bread baked here this morning.',
      items: [
        { id: 'benedict', name: 'Eggs Benedict', price: 85, tags: ['best'], img: '1608039829572-78524f79c4c7',
          desc: 'Two poached eggs, smoked beef and silky hollandaise with chives on a toasted house muffin.',
          notes: 'Swap beef for spinach — vegetarian', extra: 'Contains gluten, dairy, egg' },
        { id: 'french-toast', name: 'Brioche French Toast', price: 72, tags: ['veg'], img: '1484723091739-30a097e8f929',
          desc: 'Thick-cut brioche soaked in vanilla custard, with mixed berries, banana and warm maple syrup.',
          notes: 'Sweet · Generous', extra: 'Contains gluten, dairy, egg' },
        { id: 'pancakes', name: 'Buttermilk Pancakes', price: 68, tags: ['veg'], img: '1506084868230-bb9d95c24759',
          desc: 'A tall, fluffy stack with whipped butter, blueberry compote and maple.',
          notes: 'Add vanilla ice cream +15', extra: 'Contains gluten, dairy, egg' },
        { id: 'egg-toast', name: 'Fried Egg on Sourdough', price: 64, tags: ['veg'], img: '1525351484163-7529414344d8',
          desc: 'A crispy-edged egg on grilled sourdough with smashed avocado, chilli oil and soft herbs.',
          notes: 'Add smoked beef +18', extra: 'Contains gluten, egg' },
        { id: 'croque', name: 'Croque Monsieur', price: 78, img: '1528735602780-2552fd46c7af',
          desc: 'Smoked beef, gruyère and béchamel, grilled golden on country bread. Add an egg for a Madame.',
          notes: 'Make it Madame +10', extra: 'Contains gluten, dairy' },
        { id: 'grain-bowl', name: 'Garden Grain Bowl', price: 70, tags: ['veg', 'new'], img: '1546069901-ba9599a7e63c',
          desc: 'Quinoa, roasted pumpkin, soft egg, crunchy greens and a bright lemon–tahini dressing.',
          notes: 'Light · Fresh', extra: 'Contains sesame, egg' },
        { id: 'maison-breakfast', name: 'Maison Breakfast', price: 95, img: '1513442542250-854d436a73f2',
          desc: 'Two eggs your way, beef sausage, sautéed mushrooms, roasted tomato and buttered sourdough.',
          notes: 'Our biggest plate', extra: 'Contains gluten, dairy, egg' },
      ],
    },
    {
      id: 'patisserie', kicker: 'Something Sweet', title: '<em>Pâtisserie</em>', tab: 'Pâtisserie',
      intro: 'Cakes and tarts made in small numbers each day. Ask what’s in the cabinet.',
      items: [
        { id: 'lemon-tart', name: 'Lemon Meringue Tart', price: 52, tags: ['veg'], img: '1519915028121-7d3463d20b13',
          desc: 'Sharp lemon curd in a sablé shell under clouds of torched Italian meringue.',
          notes: 'Tangy · Buttery · Light', extra: 'Contains gluten, dairy, egg' },
        { id: 'tiramisu', name: 'Tiramisu', price: 55, tags: ['best'], img: '1571877227200-a0d98ea607e9',
          desc: 'Savoiardi soaked in our espresso, layered with mascarpone cream and bitter cocoa.',
          notes: 'Made with our house blend', extra: 'Contains gluten, dairy, egg, alcohol' },
        { id: 'raspberry-cake', name: 'Raspberry Vanilla Cake', price: 58, tags: ['veg'], img: '1565958011703-44f9829ba187',
          desc: 'Vanilla bean sponge, raspberry jam and light mascarpone cream, topped with fresh berries.',
          notes: 'Per slice · Whole cake on order', extra: 'Contains gluten, dairy, egg' },
        { id: 'gateau', name: 'Dark Chocolate Gâteau', price: 55, tags: ['veg'], img: '1578985545062-69928b1d9587',
          desc: 'Layers of 70% chocolate sponge and ganache under a glossy chocolate glaze.',
          notes: 'Rich · Bittersweet', extra: 'Contains gluten, dairy, egg' },
        { id: 'crepes', name: 'Strawberry Crêpes', price: 60, tags: ['veg', 'new'], img: '1587314168485-3236d6710814',
          desc: 'Thin buttered crêpes folded with fresh strawberries, crème chantilly and icing sugar.',
          notes: 'Made to order — 10 minutes', extra: 'Contains gluten, dairy, egg' },
        { id: 'brownie', name: 'Fudgy Brownie', price: 35, tags: ['veg'], img: '1606313564200-e75d5e30476c',
          desc: 'Dense and gooey with a crackled top. Best enjoyed warm, with a scoop of vanilla.',
          notes: 'Add a scoop +15', extra: 'Contains gluten, dairy, egg' },
      ],
    },
  ];

  const SIGNATURES = [
    { id: 'signature-latte', blurb: 'Brown butter, sea salt and our house espresso — the cup most guests come back for.' },
    { id: 'almond-croissant', blurb: 'Twice-baked, generously filled and finished with toasted almonds. Gone by noon most days.' },
    { id: 'lemon-tart', blurb: 'Bright lemon curd, buttery sablé and torched meringue. Our pastry chef’s pride.' },
  ];

  const TAG_LABEL = { best: 'Best Seller', veg: 'Vegetarian', new: 'New' };

  /* ---------- Helpers ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const imgUrl = (id, w, h) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=80`;
  const rupiah = (k) => 'Rp ' + (k * 1000).toLocaleString('id-ID');
  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plusIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  const checkIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const ITEMS = new Map();
  MENU.forEach((cat) => cat.items.forEach((it) => ITEMS.set(it.id, { ...it, cat })));

  const tagHtml = (tags = []) => tags.map((t) => `<span class="tag tag-${t}">${TAG_LABEL[t]}</span>`).join('');
  const tempLabel = (it) => ({ hot: 'Hot', iced: 'Iced', both: 'Hot · Iced' }[it.temp] || '');

  /* ---------- Signatures ---------- */
  function renderSignatures() {
    $('[data-signatures]').innerHTML = SIGNATURES.map((s, i) => {
      const it = ITEMS.get(s.id);
      return `
        <article class="sig-card reveal" data-item="${it.id}" tabindex="0" role="button" aria-label="${esc(it.name)}, view details">
          <figure class="sig-media reveal-img">
            <img data-parallax-img="0.05" src="${imgUrl(it.img, 800, 1000)}" srcset="${imgUrl(it.img, 500, 625)} 500w, ${imgUrl(it.img, 800, 1000)} 800w"
                 sizes="(max-width: 860px) 90vw, 30vw" alt="${esc(it.name)}" loading="lazy">
            <span class="sig-no">No. 0${i + 1}</span>
          </figure>
          <div class="sig-body">
            <div class="sig-head"><h3>${esc(it.name)}</h3><span class="sig-price">${it.price}</span></div>
            <p>${s.blurb}</p>
            <span class="sig-more">View details <span aria-hidden="true">&rarr;</span></span>
          </div>
        </article>`;
    }).join('');
  }

  /* ---------- Menu ---------- */
  function renderMenu() {
    $('[data-menu-tabs]').innerHTML = MENU.map((c, i) =>
      `<button type="button" class="menu-tab${i === 0 ? ' is-active' : ''}" data-tab="${c.id}">${c.tab}</button>`
    ).join('');

    $('[data-menu-body]').innerHTML = MENU.map((c) => `
      <section class="menu-cat" id="cat-${c.id}" data-cat="${c.id}" aria-labelledby="h-${c.id}">
        <header class="cat-head reveal">
          <p class="cat-kicker">${c.kicker}</p>
          <h3 class="cat-title" id="h-${c.id}">${c.title}</h3>
          <p class="cat-intro">${c.intro}</p>
        </header>
        <div class="menu-list">
          ${c.items.map(itemHtml).join('')}
        </div>
      </section>`).join('');
  }

  function itemHtml(it) {
    const tags = [...(it.tags || [])];
    return `
      <article class="item reveal" data-item="${it.id}" tabindex="0" role="button" aria-label="${esc(it.name)}, ${rupiah(it.price)}. View details">
        <figure class="item-media">
          <img src="${imgUrl(it.img, 240, 240)}" srcset="${imgUrl(it.img, 240, 240)} 1x, ${imgUrl(it.img, 420, 420)} 2x" alt="" loading="lazy" width="104" height="104">
        </figure>
        <div class="item-body">
          <div class="item-head">
            <h4 class="item-name" data-name>${esc(it.name)}</h4>
            <span class="item-leader" aria-hidden="true"></span>
            <span class="item-price">${it.price}</span>
          </div>
          <p class="item-desc">${esc(it.desc)}</p>
          <div class="item-tags">${tagHtml(tags)}${it.temp ? `<span class="tag">${tempLabel(it)}</span>` : ''}</div>
        </div>
        <button type="button" class="item-add" data-quick-add="${it.id}" aria-label="Add ${esc(it.name)} to my list">${plusIcon}</button>
      </article>`;
  }

  /* ---------- Filtering & search ---------- */
  const filterState = { q: '', filter: 'all' };

  function matches(it) {
    const f = filterState.filter;
    if (f === 'iced' && !(it.temp === 'iced' || it.temp === 'both')) return false;
    if (['best', 'veg', 'new'].includes(f) && !(it.tags || []).includes(f)) return false;
    const q = filterState.q;
    if (!q) return true;
    const hay = `${it.name} ${it.desc} ${it.notes || ''} ${it.cat.tab} ${(it.tags || []).map((t) => TAG_LABEL[t]).join(' ')}`.toLowerCase();
    return q.split(/\s+/).every((w) => hay.includes(w));
  }

  function highlight(text, q) {
    const safe = esc(text);
    if (!q) return safe;
    const words = q.split(/\s+/).filter(Boolean).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (!words.length) return safe;
    return safe.replace(new RegExp(`(${words.join('|')})`, 'gi'), '<mark>$1</mark>');
  }

  function applyFilters() {
    let total = 0;
    $$('.menu-cat').forEach((sec) => {
      let shown = 0;
      $$('.item', sec).forEach((el) => {
        const it = ITEMS.get(el.dataset.item);
        const ok = matches(it);
        el.hidden = !ok;
        if (ok) shown++;
        $('[data-name]', el).innerHTML = highlight(it.name, filterState.q);
      });
      sec.hidden = shown === 0;
      const tab = $(`[data-tab="${sec.dataset.cat}"]`);
      if (tab) tab.hidden = shown === 0;
      total += shown;
    });
    $('[data-menu-empty]').hidden = total > 0;
    // reveal anything that was hidden while filtered out
    $$('.menu-cat:not([hidden]) .reveal').forEach((el) => el.classList.add('is-visible'));
    updateActiveTab();
  }

  function bindFilters() {
    const input = $('[data-menu-search]');
    let t;
    input.addEventListener('input', () => {
      clearTimeout(t);
      t = setTimeout(() => {
        filterState.q = input.value.trim().toLowerCase();
        applyFilters();
      }, 120);
    });
    input.addEventListener('search', () => { filterState.q = input.value.trim().toLowerCase(); applyFilters(); });

    $('[data-menu-filters]').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      $$('[data-filter]').forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on);
      });
      filterState.filter = btn.dataset.filter;
      applyFilters();
    });

    $('[data-reset-filters]').addEventListener('click', () => {
      input.value = '';
      filterState.q = '';
      $('[data-filter="all"]').click();
    });
  }

  /* ---------- Sticky tabs & scrollspy ---------- */
  const stickyOffset = () => $('.site-header').offsetHeight + $('[data-menu-bar]').offsetHeight;

  function bindTabs() {
    $('[data-menu-tabs]').addEventListener('click', (e) => {
      const tab = e.target.closest('[data-tab]');
      if (!tab) return;
      const sec = document.getElementById(`cat-${tab.dataset.tab}`);
      goTo(sec.getBoundingClientRect().top + window.scrollY - stickyOffset() + 8);
    });
  }

  let activeCat = null;
  function updateActiveTab() {
    const line = stickyOffset() + 40;
    const secs = $$('.menu-cat:not([hidden])');
    let current = secs[0];
    for (const s of secs) if (s.getBoundingClientRect().top <= line) current = s;
    const id = current ? current.dataset.cat : null;
    if (id === activeCat) return;
    activeCat = id;
    $$('.menu-tab').forEach((t) => t.classList.toggle('is-active', t.dataset.tab === id));
    const active = $('.menu-tab.is-active');
    const bar = $('[data-menu-tabs]');
    if (active && bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({ left: active.offsetLeft - bar.clientWidth / 2 + active.offsetWidth / 2, behavior: 'smooth' });
    }
  }

  /* ---------- My List (persisted) ---------- */
  const STORE = 'maison-list-v1';
  let list = [];
  try { list = JSON.parse(localStorage.getItem(STORE)) || []; } catch { list = []; }
  list = list.filter((l) => ITEMS.has(l.id) && l.qty > 0);

  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(list)); } catch { /* private mode */ } };
  const lineKey = (id, temp) => `${id}|${temp || ''}`;
  const count = () => list.reduce((n, l) => n + l.qty, 0);
  const subtotal = () => list.reduce((n, l) => n + ITEMS.get(l.id).price * l.qty, 0);

  function addToList(id, temp, qty = 1) {
    const key = lineKey(id, temp);
    const line = list.find((l) => lineKey(l.id, l.temp) === key);
    if (line) line.qty += qty; else list.push({ id, temp: temp || '', qty });
    save();
    renderList(true);
  }

  function setQty(key, qty) {
    const line = list.find((l) => lineKey(l.id, l.temp) === key);
    if (!line) return;
    line.qty = qty;
    if (line.qty <= 0) list = list.filter((l) => l !== line);
    save();
    renderList();
  }

  function renderList(bump = false) {
    const n = count();
    const sub = subtotal();

    const badge = $('[data-list-count]');
    badge.textContent = n;
    badge.hidden = n === 0;
    if (bump) { badge.classList.remove('bump'); void badge.offsetWidth; badge.classList.add('bump'); }

    $('[data-list-pill]').hidden = n === 0;
    document.body.classList.toggle('has-list', n > 0);
    $('[data-pill-count]').textContent = `${n} item${n === 1 ? '' : 's'}`;
    $('[data-pill-total]').textContent = rupiah(sub);

    $('[data-list-items]').innerHTML = list.map((l) => {
      const it = ITEMS.get(l.id);
      const key = lineKey(l.id, l.temp);
      return `
        <li class="drawer-item">
          <img src="${imgUrl(it.img, 160, 160)}" alt="" loading="lazy">
          <div>
            <h4>${esc(it.name)}</h4>
            ${l.temp ? `<p class="variant">${l.temp}</p>` : ''}
            <p class="line-price">${rupiah(it.price * l.qty)}</p>
          </div>
          <div class="stepper" aria-label="Quantity of ${esc(it.name)}">
            <button type="button" data-line="${key}" data-step="-1" aria-label="Remove one">&minus;</button>
            <output>${l.qty}</output>
            <button type="button" data-line="${key}" data-step="1" aria-label="Add one">+</button>
          </div>
        </li>`;
    }).join('');

    $('[data-list-empty]').hidden = n > 0;
    $('[data-list-foot]').hidden = n === 0;
    $('[data-list-subtotal]').textContent = rupiah(sub);
    $('[data-list-tax]').textContent = rupiah(Math.round(sub * 0.1));
    $('[data-list-total]').textContent = rupiah(Math.round(sub * 1.1));

    const inList = new Set(list.map((l) => l.id));
    $$('[data-quick-add]').forEach((b) => {
      const on = inList.has(b.dataset.quickAdd);
      b.classList.toggle('is-added', on);
      b.innerHTML = on ? checkIcon : plusIcon;
    });
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $('[data-toast]');
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2200);
  }

  /* ---------- Item dialog ---------- */
  const dlg = $('[data-item-dialog]');
  const dlgState = { id: null, temp: '', qty: 1 };

  function openItem(id) {
    const it = ITEMS.get(id);
    if (!it) return;
    dlgState.id = id;
    dlgState.qty = 1;
    dlgState.temp = it.temp === 'both' ? 'Hot' : it.temp === 'iced' ? 'Iced' : it.temp === 'hot' ? 'Hot' : '';

    const img = $('[data-dlg-img]', dlg);
    img.src = imgUrl(it.img, 900, 1125);
    img.alt = it.name;
    $('[data-dlg-cat]', dlg).textContent = it.cat.kicker;
    $('[data-dlg-name]', dlg).textContent = it.name;
    $('[data-dlg-price]', dlg).textContent = rupiah(it.price);
    $('[data-dlg-tags]', dlg).innerHTML = tagHtml(it.tags) + (it.temp && it.temp !== 'both' ? `<span class="tag">${tempLabel(it)} only</span>` : '');
    $('[data-dlg-desc]', dlg).textContent = it.desc;
    $('[data-dlg-notes]', dlg).innerHTML =
      (it.notes ? `<div><dt>${it.cat.id === 'coffee' || it.cat.id === 'tea' ? 'Tasting notes' : 'Good to know'}</dt><dd>${esc(it.notes)}</dd></div>` : '') +
      (it.extra ? `<div><dt>Allergens</dt><dd>${esc(it.extra)}</dd></div>` : '');

    const tempBox = $('[data-dlg-temp]', dlg);
    tempBox.hidden = it.temp !== 'both';
    $$('[data-temp]', dlg).forEach((b) => b.setAttribute('aria-checked', b.dataset.temp === dlgState.temp));
    syncDlgQty();
    openDialog(dlg);
    $('.dlg-body', dlg).scrollTop = 0;
    $('.dlg-inner', dlg).scrollTop = 0;
  }

  function syncDlgQty() {
    $('[data-dlg-qty]', dlg).textContent = dlgState.qty;
    const it = ITEMS.get(dlgState.id);
    const label = matchMedia('(max-width: 560px)').matches ? 'Add' : 'Add to list';
    $('[data-dlg-add]', dlg).textContent = `${label} · ${rupiah(it.price * dlgState.qty)}`;
  }

  function bindDialog() {
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg || e.target.closest('[data-close]')) return closeDialog(dlg);
      const t = e.target.closest('[data-temp]');
      if (t) {
        dlgState.temp = t.dataset.temp;
        $$('[data-temp]', dlg).forEach((b) => b.setAttribute('aria-checked', b === t));
      }
      const q = e.target.closest('[data-qty]');
      if (q) { dlgState.qty = Math.max(1, Math.min(20, dlgState.qty + Number(q.dataset.qty))); syncDlgQty(); }
      if (e.target.closest('[data-dlg-add]')) {
        const it = ITEMS.get(dlgState.id);
        addToList(it.id, it.temp === 'both' ? dlgState.temp : '', dlgState.qty);
        closeDialog(dlg);
        toast(`${dlgState.qty} × ${it.name} added to your list`);
      }
    });
  }

  /* ---------- Drawer ---------- */
  const drawer = $('[data-list-drawer]');
  function bindDrawer() {
    $$('[data-open-list]').forEach((b) => b.addEventListener('click', () => { closeNav(); openDialog(drawer); }));
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer || e.target.closest('[data-close]')) return closeDialog(drawer);
      const s = e.target.closest('[data-step]');
      if (s) {
        const line = list.find((l) => lineKey(l.id, l.temp) === s.dataset.line);
        if (line) setQty(s.dataset.line, line.qty + Number(s.dataset.step));
      }
      if (e.target.closest('[data-clear-list]')) { list = []; save(); renderList(); }
    });
  }

  /* ---------- Item clicks (cards + quick add) ---------- */
  function bindItems() {
    document.addEventListener('click', (e) => {
      const quick = e.target.closest('[data-quick-add]');
      if (quick) {
        e.stopPropagation();
        const it = ITEMS.get(quick.dataset.quickAdd);
        const temp = it.temp === 'both' ? 'Hot' : '';
        addToList(it.id, temp);
        toast(`${it.name}${temp ? ` (${temp})` : ''} added to your list`);
        return;
      }
      const card = e.target.closest('[data-item]');
      if (card && !card.closest('dialog')) openItem(card.dataset.item);
    });
    document.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-item]')) {
        e.preventDefault();
        openItem(e.target.dataset.item);
      }
    });
  }

  /* ---------- Header & nav ---------- */
  const navToggle = $('.nav-toggle');
  const nav = $('#main-nav');
  function closeNav() {
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
  function bindNav() {
    navToggle.addEventListener('click', () => {
      const open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', open);
    });
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) closeNav(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeNav(); });
  }

  const header = $('.site-header');
  const navLinks = $$('.main-nav a');
  const navTargets = navLinks.map((a) => document.querySelector(a.getAttribute('href')));
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    updateActiveTab();
    const line = window.innerHeight * 0.35;
    let idx = -1;
    let best = -Infinity;
    navTargets.forEach((t, i) => {
      const top = t ? t.getBoundingClientRect().top : Infinity;
      if (top <= line && top > best) { best = top; idx = i; }
    });
    navLinks.forEach((a, i) => a.classList.toggle('is-active', i === idx));
  }

  /* ---------- Responsive search placement ---------- */
  function placeSearch() {
    const search = $('.menu-search');
    const mobile = matchMedia('(max-width: 860px)').matches;
    const target = mobile ? $('[data-search-slot]') : $('.menu-bar-inner');
    if (search.parentElement !== target) target.appendChild(search);
  }

  /* ---------- Open / closed status (Jakarta time) ---------- */
  function openStatus() {
    const el = $('[data-open-status]');
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t)?.value;
    const day = get('weekday');
    const mins = Number(get('hour')) % 24 * 60 + Number(get('minute'));
    const weekend = day === 'Sat' || day === 'Sun';
    const [open, close] = weekend ? [8 * 60, 23 * 60] : [7 * 60, 22 * 60];
    const fmt = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}.${String(m % 60).padStart(2, '0')}`;
    if (mins >= open && mins < close) {
      el.textContent = `Open now · closes at ${fmt(close)}`;
      el.style.setProperty('--status', '#8A9A5B');
    } else {
      const tomorrowWeekend = day === 'Fri' || day === 'Sat';
      const next = mins < open ? open : (tomorrowWeekend ? 8 * 60 : 7 * 60);
      el.textContent = `Closed now · opens ${mins < open ? 'today' : 'tomorrow'} at ${fmt(next)}`;
      el.style.setProperty('--status', '#B0715A');
    }
  }

  /* ---------- Motion: smooth scroll, reveals, parallax ---------- */
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lenis = !reduceMotion && window.Lenis
    ? new window.Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95, autoRaf: false })
    : null;

  function goTo(y) {
    const top = Math.max(0, y);
    if (lenis) lenis.scrollTo(top, { duration: 1.5, easing: (t) => 1 - Math.pow(1 - t, 4) });
    else window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  function openDialog(d) {
    d.showModal();
    if (lenis) lenis.stop();
  }
  function closeDialog(d) {
    d.close();
    if (lenis) lenis.start();
  }
  // Escape closes a dialog natively; resume scrolling then too.
  $$('dialog').forEach((d) => d.addEventListener('close', () => { if (lenis) lenis.start(); }));

  // In-page links glide to their section, landing just below the sticky header.
  function bindAnchors() {
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.classList.contains('skip-link')) return;
      const id = a.getAttribute('href');
      if (id === '#') return;
      const target = id === '#top' ? document.body : document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      closeNav();
      goTo(id === '#top' ? 0 : target.getBoundingClientRect().top + window.scrollY - header.offsetHeight);
      history.replaceState(null, '', id);
    });
  }

  // Wrap each word of a heading in a mask so it can rise into place.
  function splitWords(el) {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement('span');
            w.className = 'w';
            const inner = document.createElement('span');
            inner.textContent = part;
            inner.style.setProperty('--i', i++);
            w.appendChild(inner);
            frag.appendChild(w);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1 && child.tagName !== 'BR') {
          walk(child);
        }
      });
    };
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    walk(el);
    el.classList.add('is-split');
  }

  function bindReveal() {
    if (!reduceMotion) $$('[data-split]').forEach(splitWords);
    $$('.cat-title').forEach((el) => { if (!reduceMotion) splitWords(el); });

    // Headings that are not themselves .reveal still need a trigger.
    $$('[data-split]:not(.reveal)').forEach((el) => {
      if (!el.closest('.reveal')) el.classList.add('reveal');
    });

    const els = $$('.reveal, .reveal-img');
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-visible')); return; }

    // A photo hidden by its own clip-path never counts as intersecting,
    // so photos are triggered by their parent instead.
    const targetsOf = new Map();
    els.forEach((el) => {
      const watched = el.classList.contains('reveal-img') ? el.parentElement : el;
      if (!targetsOf.has(watched)) targetsOf.set(watched, []);
      targetsOf.get(watched).push(el);
    });

    const io = new IntersectionObserver((entries) => {
      // Whatever enters in the same frame is staggered top-to-bottom, left-to-right.
      entries
        .filter((en) => en.isIntersecting)
        .sort((x, y) => (x.boundingClientRect.top - y.boundingClientRect.top) || (x.boundingClientRect.left - y.boundingClientRect.left))
        .forEach((en, n) => {
          targetsOf.get(en.target).forEach((el) => {
            el.style.setProperty('--d', `${Math.min(n, 7) * 90}ms`);
            el.classList.add('is-visible');
          });
          io.unobserve(en.target);
        });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    targetsOf.forEach((_, watched) => io.observe(watched));
  }

  // Scroll-linked layers: parallax, hero drift, the rotating stamp and the progress bar.
  function startMotionLoop() {
    const progressBar = $('[data-progress]');
    const stamp = $('[data-stamp]');
    const hero = $('.hero');
    const heroCopy = $('.hero-copy');
    const layers = $$('[data-parallax], [data-parallax-img]').map((el) => ({
      el,
      amount: Number(el.dataset.parallax ?? el.dataset.parallaxImg),
      // Measure the parent, never the moving element itself, so the offset can't feed back into itself.
      box: el.parentElement,
      inView: true,
    }));

    if ('IntersectionObserver' in window) {
      const seen = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          layers.forEach((l) => { if (l.box === en.target) l.inView = en.isIntersecting; });
        });
      }, { rootMargin: '20% 0px' });
      layers.forEach((l) => seen.observe(l.box));
    }

    let lastY = -1;
    let lastH = 0;
    const update = (time) => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      if (stamp) stamp.style.rotate = `${(time / 1000) * 9 + y * 0.12}deg`;
      if (y === lastY && vh === lastH) return;
      lastY = y;
      lastH = vh;

      const max = document.documentElement.scrollHeight - vh;
      progressBar.style.scale = `${max > 0 ? y / max : 0} 1`;

      const heroH = hero.offsetHeight;
      if (y < heroH && window.innerWidth > 860) {
        const p = y / heroH;
        heroCopy.style.translate = `0 ${p * 90}px`;
        heroCopy.style.opacity = String(1 - p * 0.7);
      }

      layers.forEach((l) => {
        if (!l.inView) return;
        const r = l.box.getBoundingClientRect();
        const t = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)));
        l.el.style.translate = `0 ${(t * l.amount * r.height).toFixed(2)}px`;
      });
    };

    const frame = (time) => {
      if (lenis) lenis.raf(time);
      update(time);
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  /* ---------- Init ---------- */
  renderSignatures();
  renderMenu();
  bindFilters();
  bindTabs();
  bindItems();
  bindDialog();
  bindDrawer();
  bindNav();
  placeSearch();
  matchMedia('(max-width: 860px)').addEventListener('change', placeSearch);
  renderList();
  openStatus();
  setInterval(openStatus, 60000);
  bindAnchors();
  bindReveal();
  if (!reduceMotion) startMotionLoop();
  $('[data-year]').textContent = new Date().getFullYear();

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { onScroll(); ticking = false; });
  }, { passive: true });
  onScroll();
})();
