/* Aurea Labs – shared data and layout.
   All prices, parameter counts and report times are sample values until Aurea Labs confirms them. */
window.H = (() => {
  /* ---------- icons (24px line icons) ---------- */
  const P = {
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    drop: '<path d="M12 2.7l5.7 5.6a8 8 0 1 1-11.4 0z"/>',
    diabetes: '<path d="M12 2.7l5.7 5.6a8 8 0 1 1-11.4 0z"/><path d="M8.5 14.5a3.5 3.5 0 0 0 3.5 3.5"/>',
    thyroid: '<path d="M12 7v12"/><path d="M12 9C10.5 6 6 5 5 8s1 8 7 9"/><path d="M12 9c1.5-3 6-4 7-1s-1 8-7 9"/>',
    vitamin: '<path d="M10.5 20.5l10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7z"/><path d="M8.5 8.5l7 7"/>',
    liver: '<path d="M3.5 9.5C4 6 7.5 4.5 12 4.5c4.5 0 8.5 1.2 8.5 4 0 3.4-4.4 4.3-8 8.6-1.7-3.3-9.6-3.3-9-7.6z"/><path d="M12 8v4"/>',
    kidney: '<path d="M9 3C5 3 3 7 3 11s2 10 6 10 4-4 4-7-3-3-3-5 2-2 2-3-1-3-3-3z"/><path d="M13 12h4l3 4"/>',
    fever: '<path d="M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"/>',
    women: '<circle cx="12" cy="9" r="5"/><path d="M12 14v7M9 18h6"/>',
    men: '<circle cx="10" cy="14" r="6"/><path d="M14.5 9.5L21 3M15 3h6v6"/>',
    parents: '<circle cx="9" cy="7" r="4"/><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    kids: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14a4.5 4.5 0 0 0 7 0"/><path d="M9 9.5h.01M15 9.5h.01"/>',
    body: '<circle cx="12" cy="5" r="2.5"/><path d="M12 8v7M6 10l6 1 6-1M9 22l3-7 3 7"/>',
    bone: '<path d="M17 10c.7-.7 1.7-.6 2.4-.1a2 2 0 0 0 1.5-3.5 2 2 0 0 0-3.5-1.4A2 2 0 0 0 14 7l-7 7a2 2 0 0 0-2.4.4 2 2 0 0 0 1.4 3.5 2 2 0 0 0 3.5 1.5c-.5-.7-.6-1.7.1-2.4z"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/>',
    home: '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L22 7H6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    report: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
    tag: '<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.5"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    user: '<circle cx="12" cy="7" r="4"/><path d="M5 21v-1a7 7 0 0 1 14 0v1"/>',
    tube: '<path d="M9 2h6M10 2v13a2 2 0 0 0 4 0V2"/><path d="M10 9h4"/>',
    track: '<circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/><path d="M6 15V8h7l3 4h2v6M9 18h6"/>',
    mobile: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M9.5 12l2 2 3.5-4"/>',
    steth: '<path d="M5 3v6a5 5 0 0 0 10 0V3"/><path d="M10 14v2a5 5 0 0 0 10 0v-3"/><circle cx="20" cy="11" r="2"/>',
    snow: '<path d="M12 2v20M4.9 4.9l14.2 14.2M2 12h20M4.9 19.1L19.1 4.9"/>',
    barcode: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8v8M10 8v8M13 8v8M17 8v8"/>',
    activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    left: '<path d="M15 18l-6-6 6-6"/>',
    right: '<path d="M9 18l6-6-6-6"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'
  };
  const ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;

  /* ---------- test groups (what a package is built from) ---------- */
  const G = {
    cbc: { n: 'Complete Blood Count (CBC)', p: 299, cat: 'blood', fast: 'No fasting', d: 'Checks red cells, white cells and platelets. Helps pick up anaemia, infection and other blood problems.',
      ps: ['Haemoglobin', 'RBC count', 'PCV (haematocrit)', 'MCV', 'MCH', 'MCHC', 'RDW-CV', 'RDW-SD', 'Total WBC count', 'Neutrophils', 'Lymphocytes', 'Monocytes', 'Eosinophils', 'Basophils', 'Absolute neutrophil count', 'Absolute lymphocyte count', 'Absolute monocyte count', 'Absolute eosinophil count', 'Absolute basophil count', 'Platelet count', 'MPV', 'PDW', 'PCT', 'P-LCR', 'P-LCC', 'Mentzer index'] },
    esr: { n: 'ESR', p: 149, cat: 'blood', fast: 'No fasting', d: 'A simple marker of inflammation in the body.', ps: ['Erythrocyte sedimentation rate'] },
    glu: { n: 'Fasting Blood Sugar', p: 99, cat: 'diabetes', fast: '10–12 hours', d: 'Measures blood sugar after an overnight fast.', ps: ['Glucose, fasting'] },
    hba1c: { n: 'HbA1c', p: 399, cat: 'diabetes', fast: 'No fasting', d: 'Shows your average blood sugar over the last three months.', ps: ['HbA1c', 'Estimated average glucose'] },
    lipid: { n: 'Lipid Profile', p: 499, cat: 'heart', fast: '10–12 hours', d: 'Measures cholesterol and triglycerides to understand heart risk.',
      ps: ['Total cholesterol', 'Triglycerides', 'HDL cholesterol', 'LDL cholesterol', 'VLDL cholesterol', 'Non-HDL cholesterol', 'Cholesterol / HDL ratio', 'LDL / HDL ratio', 'HDL / LDL ratio'] },
    lft: { n: 'Liver Function Test (LFT)', p: 549, cat: 'organs', fast: 'No fasting', d: 'Checks how well your liver is working.',
      ps: ['Bilirubin, total', 'Bilirubin, direct', 'Bilirubin, indirect', 'SGOT (AST)', 'SGPT (ALT)', 'AST / ALT ratio', 'Alkaline phosphatase', 'GGT', 'Total protein', 'Albumin', 'Globulin', 'A / G ratio'] },
    kft: { n: 'Kidney Function Test (KFT)', p: 549, cat: 'organs', fast: 'No fasting', d: 'Checks how well your kidneys filter waste.',
      ps: ['Urea', 'BUN', 'Creatinine', 'BUN / creatinine ratio', 'Uric acid', 'Calcium', 'Phosphorus', 'Sodium', 'Potassium', 'Chloride', 'eGFR'] },
    thy: { n: 'Thyroid Profile (T3, T4, TSH)', p: 449, cat: 'thyroid', fast: 'No fasting', d: 'Checks thyroid hormone levels.', ps: ['T3, total', 'T4, total', 'TSH'] },
    tpo: { n: 'Anti-TPO Antibodies', p: 999, cat: 'thyroid', fast: 'No fasting', d: 'Looks for antibodies linked to autoimmune thyroid conditions.', ps: ['Anti-thyroid peroxidase antibodies'] },
    iron: { n: 'Iron Studies', p: 599, cat: 'blood', fast: 'No fasting', d: 'Checks iron levels and how iron is stored and carried.', ps: ['Serum iron', 'TIBC', 'UIBC', 'Transferrin saturation'] },
    urine: { n: 'Urine Routine and Microscopy', p: 149, cat: 'organs', fast: 'Early morning sample', d: 'A basic urine check for infection, sugar and protein.',
      ps: ['Colour', 'Appearance', 'Specific gravity', 'pH', 'Protein', 'Glucose', 'Ketones', 'Bilirubin', 'Urobilinogen', 'Nitrite', 'Blood', 'Leucocyte esterase', 'Pus cells', 'Red blood cells', 'Epithelial cells', 'Casts', 'Crystals', 'Bacteria', 'Yeast'] },
    vitd: { n: 'Vitamin D (25-OH)', p: 899, cat: 'vitamins', fast: 'No fasting', d: 'Low vitamin D is common and can affect bones and energy.', ps: ['25-hydroxy vitamin D'] },
    b12: { n: 'Vitamin B12', p: 799, cat: 'vitamins', fast: 'No fasting', d: 'Low B12 can cause tiredness and tingling in hands and feet.', ps: ['Vitamin B12'] },
    elec: { n: 'Electrolytes', p: 299, cat: 'organs', fast: 'No fasting', d: 'Checks salt balance in the blood.', ps: ['Sodium', 'Potassium', 'Chloride'] },
    crp: { n: 'hs-CRP', p: 599, cat: 'heart', fast: 'No fasting', d: 'A sensitive marker of inflammation linked to heart risk.', ps: ['High-sensitivity C-reactive protein'] },
    ca: { n: 'Calcium', p: 199, cat: 'vitamins', fast: 'No fasting', d: 'Checks calcium for bone and muscle health.', ps: ['Calcium, total'] },
    mal: { n: 'Malaria Antigen', p: 399, cat: 'fever', fast: 'No fasting', d: 'Rapid test for malaria parasites.', ps: ['P. falciparum antigen', 'P. vivax antigen'] },
    widal: { n: 'Widal Test', p: 249, cat: 'fever', fast: 'No fasting', d: 'Screening test for typhoid fever.', ps: ['S. Typhi O', 'S. Typhi H', 'S. Paratyphi AH', 'S. Paratyphi BH'] },
    dengue: { n: 'Dengue NS1 Antigen', p: 599, cat: 'fever', fast: 'No fasting', d: 'Detects dengue early, in the first days of fever.', ps: ['Dengue NS1 antigen'] },
    psa: { n: 'PSA, Total', p: 699, cat: 'organs', fast: 'No fasting', d: 'Prostate screening test for men over 50.', ps: ['Prostate specific antigen, total'] }
  };
  const count = ids => ids.reduce((a, k) => a + G[k].ps.length, 0);

  /* ---------- packages ---------- */
  const CATS = [
    ['full-body', 'Full body', 'body'], ['heart', 'Heart', 'heart'], ['diabetes', 'Diabetes', 'diabetes'],
    ['thyroid', 'Thyroid', 'thyroid'], ['vitamins', 'Vitamins', 'vitamin'], ['women', "Women's health", 'women'],
    ['seniors', 'Seniors', 'parents'], ['fever', 'Fever', 'fever'], ['organs', 'Liver and kidney', 'liver'], ['blood', 'Blood', 'drop']
  ];
  const PK = [
    { id: 'smart-full-body', n: 'Smart Full Body Checkup', cat: ['full-body', 'diabetes', 'thyroid', 'blood'], p: 999, m: 2749, t: 'Most booked', g: ['cbc', 'glu', 'hba1c', 'lipid', 'lft', 'kft', 'thy', 'iron', 'urine'], hrs: 24, sex: 'Men and women', age: 'Above 5 years', samp: 'Blood, urine' },
    { id: 'basic-health', n: 'Basic Health Checkup', cat: ['full-body', 'blood', 'organs'], p: 699, m: 1499, t: 'Value pick', g: ['cbc', 'glu', 'lipid', 'lft', 'kft'], hrs: 24, sex: 'Men and women', age: 'Above 5 years', samp: 'Blood' },
    { id: 'advanced-full-body', n: 'Advanced Full Body Checkup with Vitamins', cat: ['full-body', 'vitamins', 'heart'], p: 1799, m: 4499, t: 'Most complete', g: ['cbc', 'esr', 'glu', 'hba1c', 'lipid', 'lft', 'kft', 'thy', 'iron', 'vitd', 'b12', 'crp', 'urine'], hrs: 36, sex: 'Men and women', age: 'Above 18 years', samp: 'Blood, urine' },
    { id: 'heart-care', n: 'Heart Care Package', cat: ['heart'], p: 1299, m: 3199, t: 'Heart', g: ['lipid', 'crp', 'elec', 'glu', 'hba1c', 'cbc'], hrs: 24, sex: 'Men and women', age: 'Above 25 years', samp: 'Blood' },
    { id: 'diabetes-care', n: 'Diabetes Care Package', cat: ['diabetes'], p: 899, m: 2099, t: 'Diabetes', g: ['glu', 'hba1c', 'lipid', 'kft', 'urine'], hrs: 24, sex: 'Men and women', age: 'Above 18 years', samp: 'Blood, urine' },
    { id: 'thyroid-care', n: 'Thyroid Care Package', cat: ['thyroid', 'women'], p: 1199, m: 2599, t: 'Thyroid', g: ['thy', 'tpo', 'cbc'], hrs: 24, sex: 'Men and women', age: 'Above 5 years', samp: 'Blood' },
    { id: 'vitamin-screening', n: 'Vitamin Screening', cat: ['vitamins', 'women'], p: 1199, m: 2999, t: 'Vitamins', g: ['vitd', 'b12', 'ca', 'iron'], hrs: 36, sex: 'Men and women', age: 'Above 5 years', samp: 'Blood' },
    { id: 'womens-wellness', n: "Women's Wellness Checkup", cat: ['women', 'full-body', 'thyroid', 'vitamins'], p: 1499, m: 3999, t: 'For women', g: ['cbc', 'iron', 'thy', 'vitd', 'b12', 'ca', 'hba1c', 'lipid'], hrs: 36, sex: 'Women', age: 'Above 18 years', samp: 'Blood' },
    { id: 'senior-care', n: 'Senior Citizen Health Checkup', cat: ['seniors', 'full-body', 'diabetes'], p: 1999, m: 4999, t: 'For parents', g: ['cbc', 'glu', 'hba1c', 'lipid', 'lft', 'kft', 'thy', 'vitd', 'b12', 'ca', 'urine'], hrs: 36, sex: 'Men and women', age: 'Above 60 years', samp: 'Blood, urine' },
    { id: 'fever-panel', n: 'Fever Panel', cat: ['fever'], p: 1099, m: 2599, t: 'Fever', g: ['cbc', 'esr', 'mal', 'widal', 'dengue', 'urine'], hrs: 12, sex: 'Men and women', age: 'All ages', samp: 'Blood, urine' },
    { id: 'liver-kidney', n: 'Liver and Kidney Checkup', cat: ['organs'], p: 899, m: 1999, t: 'Organs', g: ['lft', 'kft', 'elec', 'urine'], hrs: 24, sex: 'Men and women', age: 'Above 5 years', samp: 'Blood, urine' },
    { id: 'mens-health', n: "Men's Health Checkup", cat: ['full-body', 'seniors', 'heart'], p: 1699, m: 3999, t: 'For men', g: ['cbc', 'glu', 'hba1c', 'lipid', 'lft', 'kft', 'thy', 'vitd', 'psa'], hrs: 36, sex: 'Men', age: 'Above 40 years', samp: 'Blood' }
  ];
  PK.forEach(x => x.c = count(x.g));

  /* ---------- helpers ---------- */
  const inr = v => '₹' + v.toLocaleString('en-IN');
  const off = x => Math.round((1 - x.p / x.m) * 100);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (s, r = document) => r.querySelector(s);

  /* ---------- cart (kept in this browser only) ---------- */
  const KEY = 'aurea-cart';
  let mem = [];
  const getCart = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (_) { return mem; } };
  const setCart = c => { mem = c; try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (_) {} badge(); document.dispatchEvent(new Event('cart')); };
  const inCart = k => getCart().includes(k);
  const toggle = k => { const c = getCart(); const i = c.indexOf(k); i < 0 ? c.push(k) : c.splice(i, 1); setCart(c); return i < 0; };
  const add = k => { const c = getCart(); if (!c.includes(k)) c.push(k), setCart(c); };
  const item = k => { const [t, id] = k.split(':'); if (t === 'p') { const x = PK.find(p => p.id === id); return x && { k, n: x.n, p: x.p, m: x.m, sub: x.c + ' tests' }; } const g = G[id]; return g && { k, n: g.n, p: g.p, m: Math.round(g.p * 1.6 / 10) * 10, sub: g.ps.length + ' parameter' + (g.ps.length > 1 ? 's' : '') }; };
  const badge = () => document.querySelectorAll('[data-count]').forEach(e => e.textContent = getCart().length || '');

  let tt;
  const toast = (msg, link) => { let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); }
    t.innerHTML = esc(msg) + (link ? ' <a href="cart.html">View cart</a>' : ''); t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 5000); };

  /* ---------- shared pieces ---------- */
  const LOGO = '<img src="assets/aurea-mark.png" width="46" height="40" alt="">';
  const NAV = [['index.html', 'Home'], ['packages.html', 'Health packages'], ['tests.html', 'Lab tests'], ['home-collection.html', 'Home collection'], ['about.html', 'About us'], ['contact.html', 'Contact']];
  const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  const header = () => `
  <header class="top">
    <div class="wrap r1">
      <a class="logo" href="index.html" aria-label="Aurea Labs home">${LOGO}<span><b>AUREA <em>Labs</em></b><small>The gold standard in diagnostics</small></span></a>
      <label class="city" for="city-sel">${ic('pin')}<span class="sr" hidden>City</span><select id="city-sel" aria-label="Your city"><option>Delhi NCR</option><option>Noida</option><option>Gurugram</option><option>Ghaziabad</option><option>Faridabad</option></select></label>
      <form class="srch" role="search" id="top-search">${ic('search')}<input type="search" id="top-q" placeholder="Search tests and packages" aria-label="Search tests and packages"></form>
      <div class="tright">
        <a class="cartb" href="cart.html" aria-label="Cart">${ic('cart')}<span>Cart</span><i data-count></i></a>
        <button class="menu" type="button" aria-label="Menu" aria-expanded="false" aria-controls="r2">${ic('menu')}</button>
      </div>
    </div>
    <div class="r2" id="r2">
      <div class="wrap">
        <nav aria-label="Main">${NAV.map(([h, l]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
        <div class="msrch"><form class="srch" role="search" id="m-search">${ic('search')}<input type="search" id="m-q" placeholder="Search tests and packages" aria-label="Search tests and packages"></form>
          <label class="city" for="m-city">${ic('pin')}<select id="m-city" aria-label="Your city"><option>Delhi NCR</option><option>Noida</option><option>Gurugram</option><option>Ghaziabad</option><option>Faridabad</option></select></label></div>
        <a class="tel" href="contact.html">${ic('phone')}Call: number to be added</a>
      </div>
    </div>
  </header>`;

  const footer = () => `
  <footer>
    <div class="wrap">
      <div class="fgrid">
        <div>
          <a class="logo" href="index.html">${LOGO}<span><b>AUREA <em>Labs</em></b><small>The gold standard in diagnostics</small></span></a>
          <p style="margin-top:16px;max-width:320px">Blood tests and health checkups with home sample collection and reports you can understand.</p>
        </div>
        <div><h4>Packages</h4><ul>${['full-body', 'heart', 'diabetes', 'thyroid', 'vitamins', 'women'].map(c => `<li><a href="packages.html#${c}">${CATS.find(x => x[0] === c)[1]}</a></li>`).join('')}</ul></div>
        <div><h4>Aurea Labs</h4><ul><li><a href="tests.html">All lab tests</a></li><li><a href="home-collection.html">Home collection</a></li><li><a href="about.html">About us</a></li><li><a href="contact.html">Contact</a></li><li><a href="cart.html">Your cart</a></li></ul></div>
        <div><h4>Contact</h4><ul><li><p>Phone: to be added</p></li><li><p>Email: to be added</p></li><li><p>Lab address: to be added</p></li><li><p>Open: hours to be added</p></li></ul></div>
      </div>
      <div class="fbot"><p>© 2026 Aurea Labs</p><p>Prices on this site are sample values until confirmed.</p></div>
    </div>
  </footer>
  <div class="mbar"><a class="btn ghost" href="contact.html">Call back</a><a class="btn" href="packages.html">Book a test</a></div>`;

  /* ---------- reusable cards ---------- */
  const pcard = x => `
  <article class="pcard${x.t === 'Most booked' ? ' pop' : ''}">
    <span class="badge">${esc(x.t)}</span>
    <h3><a href="package.html#${x.id}">${esc(x.n)}</a></h3>
    <div class="meta"><span>${ic('flask')}${x.c} tests</span><span>${ic('clock')}Reports in ${x.hrs} hours</span></div>
    <div class="incl">${x.g.slice(0, 5).map(k => `<span>${esc(G[k].n.replace(/ \(.*\)/, ''))}</span>`).join('')}${x.g.length > 5 ? `<span>+${x.g.length - 5} more</span>` : ''}</div>
    <div class="pr"><strong>${inr(x.p)}</strong><s>${inr(x.m)}</s><em>${off(x)}% off</em></div>
    <div class="acts"><a class="btn ghost sm" href="package.html#${x.id}">View details</a>${addBtn('p:' + x.id)}</div>
  </article>`;
  const addBtn = k => { const on = inCart(k); return `<button class="btn sm${on ? ' in' : ''}" data-add="${k}" aria-pressed="${on}">${on ? 'Added' : 'Add to cart'}</button>`; };
  const trow = (k, open) => { const g = G[k]; const on = inCart('t:' + k); return `
  <div class="trow">
    <div><h3>${esc(g.n)}</h3><p>${g.ps.length} parameter${g.ps.length > 1 ? 's' : ''} · ${esc(g.fast)}</p></div>
    <div class="side"><b>${inr(g.p)}</b><button class="btn sm${on ? ' in' : ''}" data-add="t:${k}" aria-pressed="${on}">${on ? 'Added' : 'Add'}</button></div>
    <details${open ? ' open' : ''}><summary>What it checks</summary><p style="font-size:14px;margin-top:4px">${esc(g.d)}</p>${g.ps.length > 1 ? `<ul>${g.ps.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}</details>
  </div>`; };
  const faqs = list => list.map(([q, a], i) => `<details class="q"${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');

  const FAQ = [
    ['Do I need to fast before a full body checkup?', "Yes, for most packages. Please don't eat for 10 to 12 hours before collection. You can drink plain water. Early morning slots make this easy."],
    ['How does home sample collection work?', 'After you book, a trained phlebotomist visits at your chosen slot with a sealed kit, collects the sample in a few minutes and labels each tube with a barcode in front of you.'],
    ['When will I get my report?', 'Each package shows its expected report time. Reports are sent on WhatsApp and email as soon as our pathologist has checked them.'],
    ['Is home collection free?', 'Home collection is free with every health package. A small fee may apply for single tests below a minimum order value.'],
    ['Can I reschedule or cancel my booking?', "Yes. Call or message us before your slot and we'll move or cancel it at no charge."],
    ['How do I pay?', 'You can pay online when you book, or pay the phlebotomist by UPI or card after collection.'],
    ['Will a doctor explain my report?', 'Yes. Every report comes with a free consultation call with our doctor to go through your results.']
  ];

  /* ---------- boot ---------- */
  const boot = () => {
    const h = $('#hdr'), f = $('#ftr');
    if (h) h.outerHTML = header();
    if (f) f.outerHTML = footer();
    badge();
    const m = $('.menu'), r2 = $('#r2');
    const setMenu = o => { r2.classList.toggle('open', o); m.setAttribute('aria-expanded', o); m.setAttribute('aria-label', o ? 'Close menu' : 'Menu'); m.innerHTML = ic(o ? 'close' : 'menu'); };
    m && m.addEventListener('click', () => setMenu(!r2.classList.contains('open')));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && r2.classList.contains('open')) { setMenu(false); m.focus(); } });
    [['#top-search', '#top-q'], ['#m-search', '#m-q']].forEach(([f, q]) => { const fs = $(f); fs && fs.addEventListener('submit', e => { e.preventDefault(); try { sessionStorage.setItem('aurea-q', $(q).value.trim()); } catch (_) {} if (here === 'tests.html') { location.reload(); } else location.href = 'tests.html'; }); });
    const cities = ['#city-sel', '#m-city'].map(s => $(s)).filter(Boolean);
    let cv = ''; try { cv = localStorage.getItem('aurea-city') || ''; } catch (_) {}
    cities.forEach(cs => { if (cv) cs.value = cv; cs.addEventListener('change', () => { cities.forEach(o => o.value = cs.value); try { localStorage.setItem('aurea-city', cs.value); } catch (_) {} }); });
    document.addEventListener('input', e => { const t = e.target; if (t.matches('input[type=tel],input[inputmode=numeric]:not([type=number])')) { const v = t.value.replace(/\D/g, ''); if (v !== t.value) t.value = v; } if (t.getAttribute('aria-invalid') === 'true') t.removeAttribute('aria-invalid'); });
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-add]'); if (!b) return;
      const added = toggle(b.dataset.add);
      document.querySelectorAll(`[data-add="${b.dataset.add}"]`).forEach(x => { x.classList.toggle('in', added); x.setAttribute('aria-pressed', added); x.textContent = x.dataset.long ? (added ? 'Added to cart' : 'Add to cart') : x.closest('.trow') ? (added ? 'Added' : 'Add') : (added ? 'Added' : 'Add to cart'); });
      toast(added ? 'Added to your cart.' : 'Removed from your cart.', added);
    });
    document.querySelectorAll('[data-rail]').forEach(w => {
      const r = $('.rail', w);
      w.querySelectorAll('[data-dir]').forEach(btn => btn.addEventListener('click', () => r.scrollBy({ left: r.clientWidth * 0.9 * +btn.dataset.dir, behavior: 'smooth' })));
      r.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); r.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * r.clientWidth * 0.9, behavior: 'smooth' }); } });
    });
  };

  const mbar = html => { const b = $('.mbar'); if (b) b.innerHTML = html; };
  return { mbar, ic, G, PK, CATS, FAQ, inr, off, esc, $, pcard, trow, addBtn, faqs, getCart, setCart, add, item, toast, boot };
})();
