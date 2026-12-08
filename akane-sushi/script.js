/* ============================================================
   Akane Sushi — menu data, rendering and interactions
   ============================================================ */

/* ---------- Data ----------
   price: Rupiah · img: Unsplash photo id (the part after "photo-")
   tags: 'best' (Favorit), 'spicy' (Pedas), 'new' (Baru), 'cooked' (Matang),
         drinks: 'hot' (Panas), 'iced' (Dingin), 'alcohol' (Beralkohol 21+)
*/
const CATEGORIES = [
  {
    id: 'nigiri', kanji: '握り', name: 'Nigiri', jp: 'にぎり',
    desc: 'Irisan ikan di atas nasi akazu yang dibentuk tangan.',
    img: '1563612116625-3012372fccce',
  },
  {
    id: 'maki', kanji: '巻き', name: 'Maki', jp: 'まき',
    desc: 'Gulungan nori, nasi, dan isian segar, dipotong rapi.',
    img: '1564489563601-c53cfc451e93',
  },
  {
    id: 'sashimi', kanji: '刺身', name: 'Sashimi', jp: 'さしみ',
    desc: 'Ikan mentah pilihan, dipotong tipis tanpa nasi.',
    img: '1534256958597-7fe685cbd745',
  },
  {
    id: 'special', kanji: '特製', name: 'Special Rolls', jp: 'とくせい',
    desc: 'Roll khas Akane: berani, berlapis, dan penuh warna.',
    img: '1582450871972-ab5ca641643d',
  },
  {
    id: 'drinks', kanji: '飲物', name: 'Minuman', jp: 'のみもの',
    desc: 'Teh hijau, sake, dan minuman segar khas Jepang.',
    img: '1641997825980-cbaf406765db',
  },
];

const MENU = [
  // Nigiri
  { id: 'sake-nigiri', cat: 'nigiri', name: 'Sake Nigiri', jp: '鮭握り', price: 38000, unit: '2 pcs',
    desc: 'Salmon Norwegia yang lembut dengan taburan wijen sangrai.',
    img: '1583623025817-d180a2221d0a', tags: ['best'],
    fish: 'Salmon Atlantik', note: 'Paling nikmat dimakan dalam satu suapan, ikan menghadap lidah.' },
  { id: 'aburi-salmon', cat: 'nigiri', name: 'Aburi Salmon', jp: '炙りサーモン', price: 45000, unit: '2 pcs',
    desc: 'Salmon dibakar sekilas dengan obor, saus mentai, dan daun bawang.',
    img: '1584583570840-0a3d88497593', tags: ['best', 'cooked'],
    fish: 'Salmon, mentaiko', note: 'Permukaan hangat dan berasap, bagian dalam tetap lembut.' },
  { id: 'ikura-tamago', cat: 'nigiri', name: 'Ikura & Tamago', jp: 'いくら・玉子', price: 42000, unit: '2 pcs',
    desc: 'Satu gunkan telur salmon dan satu tamago manis buatan dapur kami.',
    img: '1514190051997-0f6f39ca5cde', tags: [],
    fish: 'Telur salmon, telur ayam', note: 'Tamago dipanggang berlapis setiap pagi.' },
  { id: 'chef-flight', cat: 'nigiri', name: 'Chef’s Nigiri Flight', jp: 'おまかせ握り', price: 125000, unit: '5 pcs',
    desc: 'Lima nigiri pilihan chef: maguro, hamachi, salmon, ebi, dan satu kejutan.',
    img: '1617196034796-73dfa7b1fd56', tags: ['new'],
    fish: 'Berganti setiap hari', note: 'Tanyakan pada pelayan ikan apa yang tiba pagi ini.' },
  { id: 'nigiri-moriawase', cat: 'nigiri', name: 'Nigiri Moriawase', jp: '握り盛り合わせ', price: 168000, unit: '8 pcs',
    desc: 'Delapan nigiri klasik untuk dinikmati bersama, lengkap dengan gari dan wasabi segar.',
    img: '1602030638412-bb8dcc0bc8b0', tags: ['best'],
    fish: 'Salmon, tuna, hamachi, ebi, tamago', note: 'Cocok untuk 2 orang sebagai pembuka.' },
  { id: 'maguro-nigiri', cat: 'nigiri', name: 'Maguro Nigiri', jp: '鮪握り', price: 48000, unit: '2 pcs',
    desc: 'Tuna merah akami yang bersih dan lembut, dioles nikiri shoyu.',
    img: '1790498486528-da1ff628e8f2', tags: [],
    fish: 'Tuna sirip kuning', note: 'Sudah dioles shoyu, nikmati tanpa dicelup lagi.' },
  { id: 'chutoro', cat: 'nigiri', name: 'Chutoro Nigiri', jp: '中トロ握り', price: 88000, unit: '2 pcs',
    desc: 'Bagian perut tuna berlemak sedang, lumer dengan sedikit perasan jeruk.',
    img: '1772285268647-11deb0bdbe29', tags: ['best'],
    fish: 'Tuna sirip biru, bagian chutoro', note: 'Keseimbangan sempurna antara daging dan lemak.' },
  { id: 'otoro', cat: 'nigiri', name: 'Otoro Nigiri', jp: '大トロ握り', price: 135000, unit: '2 pcs',
    desc: 'Potongan perut tuna paling berlemak, meleleh di lidah seperti mentega.',
    img: '1779298177750-b9d3f20d4350', tags: ['new'],
    fish: 'Tuna sirip biru, bagian otoro', note: 'Stok terbatas setiap hari, tanyakan ketersediaannya.' },
  { id: 'unagi-nigiri', cat: 'nigiri', name: 'Unagi Nigiri', jp: '鰻握り', price: 62000, unit: '2 pcs',
    desc: 'Belut panggang arang dengan saus tare manis dan taburan sansho.',
    img: '1778327564817-410003989323', tags: ['cooked'],
    fish: 'Belut air tawar', note: 'Dipanggang ulang tepat sebelum disajikan.' },
  { id: 'nigiri-trio', cat: 'nigiri', name: 'Nigiri Trio', jp: '三種握り', price: 72000, unit: '3 pcs',
    desc: 'Salmon, ebi manis, dan hamachi dalam satu piring kecil.',
    img: '1791386809533-5c2e79e34665', tags: [],
    fish: 'Salmon, udang, hamachi', note: 'Pilihan pas untuk mencicipi tiga rasa sekaligus.' },

  // Maki
  { id: 'sake-hosomaki', cat: 'maki', name: 'Sake Hosomaki', jp: '鮭細巻', price: 36000, unit: '6 pcs',
    desc: 'Gulungan tipis salmon dan nori renyah. Sederhana dan bersih.',
    img: '1617196034738-26c5f7c977ce', tags: [],
    fish: 'Salmon', note: 'Pilihan tepat untuk yang baru mencoba sushi.' },
  { id: 'futomaki', cat: 'maki', name: 'Akane Futomaki', jp: '太巻き', price: 58000, unit: '8 pcs',
    desc: 'Gulungan tebal berisi tamago, kanpyo, mentimun, shiitake, dan kepiting.',
    img: '1564489563601-c53cfc451e93', tags: ['cooked'],
    fish: 'Kepiting, telur', note: 'Isian matang, ramah untuk anak-anak.' },
  { id: 'california', cat: 'maki', name: 'California Maki', jp: 'カリフォルニア巻', price: 55000, unit: '8 pcs',
    desc: 'Kani, alpukat, dan mentimun, dibalut tobiko oranye.',
    img: '1540648639573-8c848de23f0a', tags: ['best', 'cooked'],
    fish: 'Kani, tobiko', note: 'Roll favorit tamu untuk dibagi bersama.' },
  { id: 'spicy-tuna', cat: 'maki', name: 'Spicy Tuna Maki', jp: 'スパイシーツナ巻', price: 62000, unit: '8 pcs',
    desc: 'Tuna cincang dengan mayo sriracha, mentimun, dan tenkasu renyah.',
    img: '1579584425555-c3ce17fd4351', tags: ['spicy'],
    fish: 'Tuna sirip kuning', note: 'Tingkat pedas sedang, bisa diminta lebih pedas.' },
  { id: 'salmon-avocado', cat: 'maki', name: 'Salmon Avocado Maki', jp: 'サーモンアボカド巻', price: 58000, unit: '8 pcs',
    desc: 'Salmon segar dan alpukat matang dengan wijen putih sangrai.',
    img: '1676323067689-3d39bc813350', tags: ['best'],
    fish: 'Salmon, alpukat', note: 'Perpaduan lembut yang disukai semua umur.' },
  { id: 'ebi-avocado', cat: 'maki', name: 'Ebi Avocado Maki', jp: '海老アボカド巻', price: 60000, unit: '8 pcs',
    desc: 'Udang rebus, alpukat, dan serpihan tempura renyah di atasnya.',
    img: '1761315413078-1fd73894fe0e', tags: ['cooked'],
    fish: 'Udang, alpukat', note: 'Seluruh isian matang.' },
  { id: 'yasai-maki', cat: 'maki', name: 'Yasai Maki', jp: '野菜巻', price: 42000, unit: '8 pcs',
    desc: 'Gulungan sayuran segar: wortel, mentimun, alpukat, dan lobak acar.',
    img: '1730900737644-e146f78db8e7', tags: ['new'],
    fish: 'Sayuran (vegetarian)', note: 'Tanpa ikan, cocok untuk vegetarian.' },

  // Sashimi
  { id: 'sake-sashimi', cat: 'sashimi', name: 'Sake Sashimi', jp: '鮭刺身', price: 78000, unit: '5 iris',
    desc: 'Potongan tebal salmon berlemak dengan marbling yang indah.',
    img: '1599084993091-1cb5c0721cc6', tags: ['best'],
    fish: 'Salmon Atlantik', note: 'Nikmati dengan sedikit wasabi di atas ikan, bukan di dalam shoyu.' },
  { id: 'kaisen-bowl', cat: 'sashimi', name: 'Sashimi Kaisen Bowl', jp: '海鮮刺身', price: 135000, unit: '10 iris',
    desc: 'Mangkuk sashimi campur dengan daun shiso, lobak serut, dan jeruk yuzu.',
    img: '1534482421-64566f976cfa', tags: ['new'],
    fish: 'Salmon, tuna, hamachi, tako', note: 'Disajikan dingin di atas mangkuk keramik.' },
  { id: 'salmon-lovers', cat: 'sashimi', name: 'Salmon Lovers Platter', jp: 'サーモン尽くし', price: 189000, unit: 'untuk 2',
    desc: 'Sashimi, nigiri, dan roll salmon dalam satu piring besar.',
    img: '1562802378-063ec186a863', tags: ['best'],
    fish: 'Salmon', note: 'Untuk pencinta salmon sejati.' },
  { id: 'moriawase', cat: 'sashimi', name: 'Sashimi Moriawase', jp: '刺身盛り合わせ', price: 245000, unit: '12 iris',
    desc: 'Pilihan ikan terbaik hari ini, disajikan di atas es serut.',
    img: '1534256958597-7fe685cbd745', tags: [],
    fish: 'Tuna, salmon, hotate, hamachi', note: 'Isi berganti mengikuti hasil laut hari itu.' },
  { id: 'maguro-sashimi', cat: 'sashimi', name: 'Maguro Sashimi', jp: '鮪刺身', price: 92000, unit: '5 iris',
    desc: 'Irisan tebal tuna merah dengan wasabi parut segar dan daun shiso.',
    img: '1758384075930-6e3835d22b1d', tags: [],
    fish: 'Tuna sirip kuning', note: 'Dipotong hira-zukuri agar tekstur tetap padat.' },
  { id: 'sake-don', cat: 'sashimi', name: 'Sake Kaisen Don', jp: '鮭海鮮丼', price: 98000, unit: '1 mangkuk',
    desc: 'Sashimi salmon berlimpah di atas nasi cuka hangat, dengan ikura dan wasabi.',
    img: '1775889184887-9bc308c98aee', tags: ['best'],
    fish: 'Salmon, ikura', note: 'Disajikan dengan sup miso.' },
  { id: 'hako-sashimi', cat: 'sashimi', name: 'Hako Sashimi', jp: '箱刺身', price: 210000, unit: '15 iris',
    desc: 'Kotak kayu berisi tuna, salmon, hamachi, dan kerang, tertata seperti perhiasan.',
    img: '1635452065566-9c89471bb86c', tags: ['new'],
    fish: 'Tuna, salmon, hamachi, hotate', note: 'Ideal untuk 2–3 orang.' },

  // Special rolls
  { id: 'dragon', cat: 'special', name: 'Akane Dragon Roll', jp: '茜ドラゴン', price: 98000, unit: '8 pcs',
    desc: 'Ebi tempura dan alpukat, dilapisi salmon, tuna, dan saus unagi.',
    img: '1582450871972-ab5ca641643d', tags: ['best'],
    fish: 'Udang, salmon, tuna', note: 'Roll andalan kami sejak hari pertama.' },
  { id: 'red-fire', cat: 'special', name: 'Red Fire Roll', jp: '赤い炎', price: 92000, unit: '8 pcs',
    desc: 'Tuna merah di atas roll spicy salmon, dengan sambal matah ala Akane.',
    img: '1559410545-0bdcd187e0a6', tags: ['spicy'],
    fish: 'Tuna, salmon', note: 'Sentuhan lokal: sambal matah dengan serai dan jeruk limau.' },
  { id: 'ikura-crown', cat: 'special', name: 'Ikura Crown Roll', jp: 'いくら冠', price: 105000, unit: '8 pcs',
    desc: 'Roll salmon dan kepiting bermahkota ikura yang meletup di mulut.',
    img: '1580822184713-fc5400e7fe10', tags: ['new'],
    fish: 'Salmon, kepiting, ikura', note: 'Disajikan dengan sumpit kayu hinoki.' },
  { id: 'volcano', cat: 'special', name: 'Volcano Roll', jp: '火山ロール', price: 88000, unit: '8 pcs',
    desc: 'Roll salmon dibakar dengan saus pedas creamy dan tobiko.',
    img: '1617196035154-1e7e6e28b0db', tags: ['spicy', 'cooked'],
    fish: 'Salmon, tobiko', note: 'Saus dibakar di depan Anda hingga sedikit karamel.' },
  { id: 'crispy-ebi', cat: 'special', name: 'Crispy Ebi Roll', jp: '海老天ロール', price: 85000, unit: '8 pcs',
    desc: 'Roll digoreng renyah berisi ebi tempura dan krim keju.',
    img: '1607301405390-d831c242f59b', tags: ['cooked'],
    fish: 'Udang', note: 'Seluruh isian matang.' },
  { id: 'sakura-boat', cat: 'special', name: 'Sakura Boat', jp: '桜舟盛り', price: 320000, unit: 'untuk 2–3',
    desc: 'Perahu kayu berisi aneka roll khas dan maki, untuk dinikmati bersama.',
    img: '1553621042-f6e147245754', tags: ['best'],
    fish: 'Campuran', note: 'Pesan 20 menit lebih awal saat jam ramai.' },
  { id: 'mentai-roll', cat: 'special', name: 'Mentai Salmon Roll', jp: '明太サーモン', price: 94000, unit: '8 pcs',
    desc: 'Roll salmon dengan saus mentaiko creamy yang dibakar hingga keemasan.',
    img: '1787589481636-a69533c81edb', tags: ['best', 'cooked'],
    fish: 'Salmon, mentaiko', note: 'Hangat di atas, dingin di dalam.' },
  { id: 'tuna-crunch', cat: 'special', name: 'Tuna Avocado Crunch', jp: 'ツナクランチ', price: 89000, unit: '8 pcs',
    desc: 'Tuna dan alpukat dengan tenkasu renyah dan saus wijen pedas manis.',
    img: '1768326119762-20c2a9f5c1f2', tags: ['spicy'],
    fish: 'Tuna, alpukat', note: 'Tekstur renyah dari tenkasu buatan dapur.' },
  { id: 'aburi-flame', cat: 'special', name: 'Aburi Flame Roll', jp: '炙り炎ロール', price: 96000, unit: '8 pcs',
    desc: 'Roll salmon dan kepiting yang dibakar api langsung di meja Anda.',
    img: '1761314025679-1bc4e2f6f7fe', tags: ['new', 'cooked'],
    fish: 'Salmon, kepiting', note: 'Pertunjukan api singkat di depan Anda.' },
  { id: 'tobiko-roll', cat: 'special', name: 'Tobiko Sunset Roll', jp: '飛子ロール', price: 87000, unit: '8 pcs',
    desc: 'Roll salmon berlapis tobiko oranye dan saus spicy mayo.',
    img: '1653122024993-31e02aedb1ac', tags: ['spicy'],
    fish: 'Salmon, tobiko', note: 'Tobiko meletup renyah di setiap gigitan.' },
  { id: 'party-board', cat: 'special', name: 'Akane Party Board', jp: '宴盛り', price: 450000, unit: 'untuk 4',
    desc: 'Papan kayu panjang berisi 32 potong roll khas pilihan chef.',
    img: '1534604973900-c43ab4c2e0ab', tags: ['best'],
    fish: 'Campuran', note: 'Pesan minimal 30 menit sebelumnya.' },

  // Drinks
  { id: 'matcha-latte', cat: 'drinks', name: 'Matcha Latte', jp: '抹茶ラテ', price: 42000, unit: 'gelas',
    desc: 'Matcha Uji yang dikocok tangan dengan susu segar hangat.',
    img: '1766426910014-63a302fa137e', tags: ['best', 'hot'],
    fish: 'Matcha Uji, susu', note: 'Bisa diganti susu oat tanpa biaya tambahan.' },
  { id: 'iced-matcha', cat: 'drinks', name: 'Iced Matcha Latte', jp: 'アイス抹茶ラテ', price: 45000, unit: 'gelas',
    desc: 'Lapisan matcha pekat di atas susu dingin dan es batu.',
    img: '1717603545758-88cc454db69b', tags: ['iced'],
    fish: 'Matcha Uji, susu', note: 'Aduk sebelum diminum.' },
  { id: 'hojicha-latte', cat: 'drinks', name: 'Hojicha Latte', jp: 'ほうじ茶ラテ', price: 40000, unit: 'gelas',
    desc: 'Teh hijau sangrai yang harum seperti karamel, dengan susu lembut.',
    img: '1654263429989-79a3054a1509', tags: ['hot'],
    fish: 'Hojicha, susu', note: 'Rendah kafein, enak untuk malam hari.' },
  { id: 'sencha', cat: 'drinks', name: 'Sencha', jp: '煎茶', price: 18000, unit: 'cangkir',
    desc: 'Teh hijau Jepang yang segar dan sedikit gurih. Isi ulang gratis.',
    img: '1606377695906-236fdfcef767', tags: ['hot'],
    fish: 'Daun teh sencha', note: 'Isi ulang gratis selama Anda bersantap.' },
  { id: 'hojicha-pot', cat: 'drinks', name: 'Hojicha Pot', jp: 'ほうじ茶', price: 32000, unit: 'poci',
    desc: 'Satu poci teh hojicha sangrai untuk dinikmati bersama.',
    img: '1729259586624-fbff74362a5c', tags: ['hot'],
    fish: 'Hojicha', note: 'Cukup untuk 2–3 cangkir.' },
  { id: 'gyokuro-set', cat: 'drinks', name: 'Gyokuro Tea Set', jp: '玉露セット', price: 85000, unit: 'untuk 2',
    desc: 'Teh hijau premium yang ditanam di bawah naungan, diseduh di meja Anda.',
    img: '1641997825980-cbaf406765db', tags: ['new', 'hot'],
    fish: 'Gyokuro dari Yame', note: 'Pelayan akan menyeduhkan tiga kali dengan suhu berbeda.' },
  { id: 'ramune', cat: 'drinks', name: 'Ramune', jp: 'ラムネ', price: 28000, unit: 'botol',
    desc: 'Soda Jepang klasik dengan kelereng di leher botol.',
    img: '1663870316229-cb3986d34e8c', tags: ['iced'],
    fish: 'Rasa original atau stroberi', note: 'Tekan kelerengnya ke bawah untuk membuka.' },
  { id: 'yuzu-highball', cat: 'drinks', name: 'Yuzu Highball', jp: '柚子ハイボール', price: 95000, unit: 'gelas',
    desc: 'Whisky Jepang, soda dingin, dan kulit yuzu yang harum.',
    img: '1621330716555-5cad596c4562', tags: ['iced', 'alcohol'],
    fish: 'Whisky Jepang, yuzu, soda', note: 'Tersedia versi tanpa alkohol dengan soda yuzu.' },
  { id: 'umeshu', cat: 'drinks', name: 'Umeshu on the Rocks', jp: '梅酒ロック', price: 88000, unit: 'gelas',
    desc: 'Arak plum Jepang yang manis-asam, disajikan dengan es.',
    img: '1750874560189-695783262d4c', tags: ['iced', 'alcohol'],
    fish: 'Umeshu', note: 'Pasangan manis untuk hidangan penutup.' },
  { id: 'junmai-sake', cat: 'drinks', name: 'Junmai Sake', jp: '純米酒', price: 165000, unit: '300 ml',
    desc: 'Sake beras murni yang bersih dan gurih, disajikan dingin atau hangat.',
    img: '1626379907753-406934326e2c', tags: ['alcohol'],
    fish: 'Sake junmai', note: 'Hangat (atsukan) atau dingin (reishu), sesuai selera.' },
  { id: 'sake-flight', cat: 'drinks', name: 'Sake Flight', jp: '利き酒セット', price: 185000, unit: '3 × 60 ml',
    desc: 'Tiga sake pilihan sommelier, dari yang ringan hingga yang kaya rasa.',
    img: '1790523046043-6cd788972c6b', tags: ['new', 'alcohol'],
    fish: 'Ginjo, junmai, nigori', note: 'Cara terbaik mengenal sake untuk pertama kali.' },
];

const TAG_LABEL = { best: 'Favorit', spicy: 'Pedas', new: 'Baru', cooked: 'Matang', hot: 'Panas', iced: 'Dingin', alcohol: 'Beralkohol 21+' };
const TAX = 0.15;
const STORAGE_KEY = 'akane-order';

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const rp = (n) => 'Rp ' + n.toLocaleString('id-ID');
const imgUrl = (id, w, h) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=78`;
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const byId = Object.fromEntries(MENU.map((m) => [m.id, m]));
const catById = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

function highlight(text, q) {
  const safe = esc(text);
  if (!q) return safe;
  const i = norm(text).indexOf(q);
  if (i < 0) return safe;
  return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' + esc(text.slice(i + q.length));
}

/* ---------- State ---------- */
const state = { cat: 'all', q: '' };
let order = {};
try { order = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch { order = {}; }
Object.keys(order).forEach((k) => { if (!byId[k] || !(order[k] > 0)) delete order[k]; });

/* ---------- Category cards ---------- */
function renderCats() {
  $('#cats').innerHTML = CATEGORIES.map((c, i) => {
    const n = MENU.filter((m) => m.cat === c.id).length;
    return `
      <button class="cat" type="button" data-cat="${c.id}" data-reveal style="--d:${i * 0.08}s">
        <img loading="lazy" src="${imgUrl(c.img, 700, 900)}" alt="" />
        <span class="cat__kanji" aria-hidden="true">${c.kanji}</span>
        <span class="cat__count">${n} ${c.id === 'drinks' ? 'minuman' : 'hidangan'}</span>
        <span class="cat__name">${c.name}</span>
        <span class="cat__desc">${c.desc}</span>
        <span class="cat__go">Lihat ${c.name}</span>
      </button>`;
  }).join('');
}

/* ---------- Tabs ---------- */
function renderTabs() {
  const all = `<button class="tab" type="button" data-cat="all" aria-pressed="true">Semua <small>${MENU.length}</small></button>`;
  $('#tabs').innerHTML = all + CATEGORIES.map((c) =>
    `<button class="tab" type="button" data-cat="${c.id}" aria-pressed="false"><b>${c.kanji}</b> ${c.name}</button>`
  ).join('');
}

function setCat(cat, { scroll = true } = {}) {
  state.cat = cat;
  $$('#tabs .tab').forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.cat === cat)));
  const active = $(`#tabs .tab[data-cat="${cat}"]`);
  const bar = $('#tabs');
  if (active && bar.scrollWidth > bar.clientWidth) {
    bar.scrollTo({ left: active.offsetLeft - bar.clientWidth / 2 + active.offsetWidth / 2, behavior: 'smooth' });
  }
  renderMenu();
  if (scroll) scrollToEl($('#menuList'), -(headerH() + $('#menubar').offsetHeight + 24));
}

/* ---------- Menu ---------- */
function rowHTML(m, i) {
  const q = state.q;
  const tags = m.tags.map((t) => `<span class="mini mini--${t}">${t === 'spicy' ? '🌶 ' : ''}${TAG_LABEL[t]}</span>`).join('');
  const n = order[m.id] || 0;
  return `
    <li class="row" data-reveal style="--d:${(i % 2) * 0.06}s">
      <button class="row__open" type="button" data-open="${m.id}" aria-label="Detail ${esc(m.name)}, ${rp(m.price)}">
        <img class="row__img" loading="lazy" src="${imgUrl(m.img, 160, 160)}" alt="" width="72" height="72" />
        <span class="row__main">
          <span class="row__top">
            <span class="row__name">${highlight(m.name, q)}</span>
            <span class="row__dots" aria-hidden="true"></span>
            <span class="row__price"><small>Rp</small>${m.price.toLocaleString('id-ID')}</span>
          </span>
          <span class="row__sub"><span class="row__jp">${m.jp}</span><span>${m.unit}</span>${tags}</span>
          <span class="row__desc">${highlight(m.desc, q)}</span>
        </span>
      </button>
      <button class="row__add${n ? ' is-in' : ''}" type="button" data-add="${m.id}" aria-label="Tambah ${esc(m.name)} ke pesanan">${n || '+'}</button>
    </li>`;
}

function matches(m, q) {
  if (!q) return true;
  const hay = norm([m.name, m.desc, m.fish, m.jp, catById[m.cat].name, ...m.tags.map((t) => TAG_LABEL[t])].join(' '));
  return hay.includes(q);
}

function renderMenu() {
  const q = state.q;
  const cats = state.cat === 'all' ? CATEGORIES : [catById[state.cat]];
  let total = 0;
  const html = cats.map((c) => {
    const items = MENU.filter((m) => m.cat === c.id && matches(m, q));
    total += items.length;
    if (!items.length) return '';
    return `
      <section class="menu__group" id="grp-${c.id}" aria-labelledby="h-${c.id}">
        <header class="group__head" data-reveal>
          <div class="group__rule" aria-hidden="true"><span class="group__seal">${c.kanji}</span></div>
          <h3 class="group__title" id="h-${c.id}">${c.name}</h3>
          <p class="group__desc">${c.desc} · ${items.length} ${c.id === 'drinks' ? 'minuman' : 'hidangan'}</p>
        </header>
        <ul class="dishes">${items.map(rowHTML).join('')}</ul>
      </section>`;
  }).join('');
  $('#menuList').innerHTML = html;
  $('#menuEmpty').hidden = total > 0;
  $$('#menuList img').forEach((img) => {
    if (img.complete) img.classList.add('is-loaded');
    else img.addEventListener('load', () => img.classList.add('is-loaded'), { once: true });
  });
  observeReveals($('#menuList'));
}

/* ---------- Dish dialog ---------- */
const dish = $('#dish');
let dishId = null;
let dishQty = 1;

function openDish(id) {
  const m = byId[id];
  if (!m) return;
  dishId = id;
  dishQty = 1;
  const c = catById[m.cat];
  $('#dishImg').src = imgUrl(m.img, 900, 1000);
  $('#dishImg').alt = m.name;
  $('#dishCat').textContent = `${c.kanji} · ${c.name}`;
  $('#dishName').textContent = m.name;
  $('#dishJp').textContent = m.jp;
  $('#dishDesc').textContent = m.desc;
  $('#dishMeta').innerHTML = `
    <dt>Porsi</dt><dd>${m.unit}</dd>
    <dt>${m.cat === 'drinks' ? 'Bahan' : 'Bahan utama'}</dt><dd>${esc(m.fish)}</dd>
    ${m.tags.length ? `<dt>Catatan</dt><dd>${m.tags.map((t) => TAG_LABEL[t]).join(' · ')}</dd>` : ''}
    <dt>Tips chef</dt><dd>${esc(m.note)}</dd>`;
  $('#dishPrice').textContent = rp(m.price);
  $('#qtyVal').textContent = dishQty;
  openDialog(dish);
}

$('#qtyMinus').addEventListener('click', () => { dishQty = Math.max(1, dishQty - 1); $('#qtyVal').textContent = dishQty; });
$('#qtyPlus').addEventListener('click', () => { dishQty = Math.min(20, dishQty + 1); $('#qtyVal').textContent = dishQty; });
$('#dishAdd').addEventListener('click', () => {
  addToOrder(dishId, dishQty);
  closeDialog(dish);
});

/* ---------- Order tray ---------- */
const tray = $('#tray');

function saveOrder() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(order)); } catch { /* storage unavailable */ }
}

function addToOrder(id, n = 1) {
  order[id] = Math.min(20, (order[id] || 0) + n);
  saveOrder();
  renderOrder();
  syncCardButtons();
  const btn = $('#trayOpen');
  btn.classList.remove('bump');
  void btn.offsetWidth;
  btn.classList.add('bump');
  toast(`<b>${esc(byId[id].name)}</b> ditambahkan ×${n}`);
}

function setQty(id, n) {
  if (n <= 0) delete order[id];
  else order[id] = Math.min(20, n);
  saveOrder();
  renderOrder();
  syncCardButtons();
}

function renderOrder() {
  const ids = Object.keys(order);
  const count = ids.reduce((s, k) => s + order[k], 0);
  const sub = ids.reduce((s, k) => s + byId[k].price * order[k], 0);
  $('#trayCount').textContent = count;
  $('#trayOpen').classList.toggle('has-items', count > 0);
  $('#trayOpen').setAttribute('aria-label', `Buka pesanan saya, ${count} item`);
  $('#trayEmpty').hidden = count > 0;
  $('#trayList').innerHTML = ids.map((k) => {
    const m = byId[k];
    return `
      <li class="tray__item">
        <img src="${imgUrl(m.img, 128, 128)}" alt="" />
        <div><h4>${esc(m.name)}</h4><p>${rp(m.price)} · ${m.unit}</p></div>
        <div class="qty">
          <button type="button" data-qty="${k}" data-d="-1" aria-label="Kurangi ${esc(m.name)}">−</button>
          <output>${order[k]}</output>
          <button type="button" data-qty="${k}" data-d="1" aria-label="Tambah ${esc(m.name)}">+</button>
        </div>
      </li>`;
  }).join('');
  $('#traySub').textContent = rp(sub);
  $('#trayTax').textContent = rp(Math.round(sub * TAX));
  $('#trayTotal').textContent = rp(Math.round(sub * (1 + TAX)));
  $('#trayClear').hidden = count === 0;
}

function syncCardButtons() {
  $$('[data-add]').forEach((b) => {
    const n = order[b.dataset.add] || 0;
    b.classList.toggle('is-in', n > 0);
    b.textContent = n > 0 ? n : '+';
  });
}

$('#trayList').addEventListener('click', (e) => {
  const b = e.target.closest('[data-qty]');
  if (b) setQty(b.dataset.qty, (order[b.dataset.qty] || 0) + Number(b.dataset.d));
});
$('#trayClear').addEventListener('click', () => { order = {}; saveOrder(); renderOrder(); syncCardButtons(); });
$('#trayOpen').addEventListener('click', () => openDialog(tray));

/* ---------- Dialog helpers ---------- */
function openDialog(d) {
  d.showModal();
  lenis?.stop();
  const body = d.querySelector('.dish__body, .tray__list');
  if (body) body.scrollTop = 0;
}
function resumeScroll() { if (!dish.open && !tray.open) lenis?.start(); }
function closeDialog(d) { d.close(); resumeScroll(); }
[dish, tray].forEach((d) => {
  d.addEventListener('close', resumeScroll);
  d.addEventListener('click', (e) => {
    if (e.target === d || e.target.closest('[data-close]')) closeDialog(d);
  });
});

/* ---------- Toast ---------- */
let toastTimer;
function toast(html) {
  const t = $('#toast');
  t.innerHTML = html;
  t.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('is-on'), 2200);
}

/* ---------- Events: menu ---------- */
document.addEventListener('click', (e) => {
  const add = e.target.closest('[data-add]');
  if (add) { addToOrder(add.dataset.add, 1); return; }
  const open = e.target.closest('[data-open]');
  if (open) { openDish(open.dataset.open); return; }
  const cat = e.target.closest('[data-cat]');
  if (cat) setCat(cat.dataset.cat);
});

let searchTimer;
$('#search').addEventListener('input', (e) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    state.q = norm(e.target.value.trim());
    renderMenu();
  }, 120);
});

/* ---------- Header, nav, scroll ---------- */
const header = $('.header');
const burger = $('#burger');
const nav = $('#nav');
const headerH = () => header.offsetHeight;

function setNav(open) {
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
  nav.classList.toggle('is-open', open);
}
burger.addEventListener('click', () => setNav(burger.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setNav(false); });

let lenis = null;
if (!reduceMotion && window.Lenis) {
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
  const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}

function scrollToEl(el, offset = 0) {
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.3 });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: reduceMotion ? 'auto' : 'smooth' });
}

$$('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const target = id === '#top' ? document.body : $(id);
    if (!target) return;
    e.preventDefault();
    setNav(false);
    if (id === '#top') { lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    scrollToEl(target, id === '#menu' ? -headerH() + 1 : -headerH());
  });
});

// Active nav link
const navLinks = $$('.nav a:not(.btn)');
const spy = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === '#' + en.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
['kategori', 'menu', 'omakase', 'cerita', 'kunjungi'].forEach((id) => spy.observe($('#' + id)));

// Scroll-linked: header border, progress bar, parallax
const progress = $('.progress span');
const parallaxImgs = $$('[data-parallax-img]');
const parallaxEls = $$('[data-parallax]');
function onScroll() {
  const y = window.scrollY;
  header.classList.toggle('is-scrolled', y > 8);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  if (max > 0 && y >= max - 4) navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === '#kunjungi'));
  if (reduceMotion) return;
  const vh = window.innerHeight;
  parallaxImgs.forEach((img) => {
    const box = img.parentElement.getBoundingClientRect();
    if (box.bottom < 0 || box.top > vh) return;
    const p = (box.top + box.height / 2 - vh / 2) / vh; // -1..1 around centre
    const f = parseFloat(img.dataset.parallaxImg);
    img.style.transform = `translate3d(0, ${(-box.height * 0.065) + p * box.height * f}px, 0)`;
  });
  parallaxEls.forEach((el) => {
    const box = el.parentElement.getBoundingClientRect();
    if (box.bottom < 0 || box.top > vh) return;
    const p = (box.top + box.height / 2 - vh / 2) / vh;
    el.style.translate = `0 ${p * box.height * parseFloat(el.dataset.parallax)}px`;
  });
}
if (lenis) lenis.on('scroll', onScroll);
else window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', () => { onScroll(); buildFlag(); });

/* ---------- Reveal on scroll ---------- */
let revealer = null;
if (!reduceMotion && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js-motion');
  revealer = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      (proxyOf.get(en.target) || [en.target]).forEach((el) => el.classList.add('is-in'));
      revealer.unobserve(en.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
}
// A fully clipped photo never counts as intersecting, so photos are watched through their parent.
const proxyOf = new Map();
function observeReveals(root = document) {
  if (!revealer) return;
  $$('[data-reveal], .reveal-img, [data-split]', root).forEach((el) => {
    if (el.classList.contains('is-in')) return;
    if (el.classList.contains('reveal-img')) {
      const host = el.parentElement;
      if (!proxyOf.has(host)) proxyOf.set(host, []);
      proxyOf.get(host).push(el);
      revealer.observe(host);
    } else revealer.observe(el);
  });
}

function splitWords() {
  $$('[data-split]').forEach((el) => {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(' '); return; }
            const w = document.createElement('span');
            w.className = 'split-word';
            w.innerHTML = `<span style="--i:${i++}">${esc(part)}</span>`;
            frag.append(w);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1) walk(child);
      });
    };
    el.setAttribute('aria-label', el.textContent.trim());
    walk(el);
  });
}

// Stagger static blocks
function tagStatic() {
  const groups = [
    ['.hero__copy > *', 0.08],
    ['.section__head > *', 0.08],
    ['.omakase__copy > *:not(h2)', 0.07],
    ['.story__copy > *:not(h2)', 0.07],
    ['.visit__card', 0.1],
  ];
  groups.forEach(([sel, step]) => {
    const els = $$(sel).filter((el) => !el.hasAttribute('data-split'));
    els.forEach((el, i) => { el.setAttribute('data-reveal', ''); el.style.setProperty('--d', `${i * step}s`); });
  });
}

/* ---------- Opening hours (Asia/Jakarta) ---------- */
function renderStatus() {
  const HOURS = { 0: [660, 1350], 1: null, 2: [690, 1320], 3: [690, 1320], 4: [690, 1320], 5: [690, 1320], 6: [660, 1350] };
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Jakarta', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
      .formatToParts(new Date()).map((p) => [p.type, p.value])
  );
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday);
  const mins = Number(parts.hour) * 60 + Number(parts.minute);
  const h = HOURS[day];
  const open = !!h && mins >= h[0] && mins < h[1];
  const el = $('#status');
  el.textContent = open ? 'Buka sekarang' : 'Tutup';
  el.className = 'status ' + (open ? 'is-open' : 'is-closed');
  const row = day === 1 ? 0 : day >= 2 && day <= 5 ? 1 : 2;
  $$('.hours li')[row]?.classList.add('is-today');
}

/* ---------- Waving flag ---------- */
// Slices are a whole 6px wide (flag widths in the CSS are multiples of 6), so no seams show between them.
let flagSlices = 0;
function buildFlag() {
  const cloth = $('#flagCloth');
  if (!cloth) return;
  const n = Math.max(1, Math.round(cloth.offsetWidth / 6));
  if (n === flagSlices) return;
  flagSlices = n;
  cloth.style.setProperty('--n', n);
  cloth.innerHTML = Array.from({ length: n }, (_, i) =>
    `<span style="--i:${i};--a:${((i / (n - 1)) * 7).toFixed(2)}"></span>`).join('');
}

/* ---------- Init ---------- */
$('#year').textContent = new Date().getFullYear();
$('#factCount').textContent = MENU.length;
buildFlag();
renderCats();
renderTabs();
renderMenu();
renderOrder();
renderStatus();
if (revealer) { splitWords(); tagStatic(); observeReveals(); }
onScroll();
