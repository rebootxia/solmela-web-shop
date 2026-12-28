/* Solmela Customer-Facing Web Site (index.html)
   Routes: #home | #horoscope | #app | #shop | #checkout | #track | #comic | #events | #about
   Zero prototype chrome, zero admin links, full EN / 中文 support aligned with Solmela v1.0 tone. */
(function () {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const STAR_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"/></svg>`;
  const BAG_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 1 1 6 0"/></svg>`;
  const X_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>`;
  const SHARE_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>`;
  const CHEV_SVG = `<svg class="sort-chev" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 4.25L6 7.75L9.5 4.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const GLOBE_SVG = `<svg class="lang-globe" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19"/><path d="M12 2.5a14.5 14.5 0 0 1 0 19a14.5 14.5 0 0 1 0-19z"/></svg>`;
  const LANG_CHEV_SVG = `<svg class="lang-chev" width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 4.25L6 7.75L9.5 4.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const CHECK_SVG = `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.25 8.5L6.5 11.75L12.75 4.75" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const APPLE_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.36 12.76c0-2.1 1.72-3.11 1.8-3.16-0.98-1.43-2.51-1.63-3.05-1.65-1.3-.13-2.54.76-3.2.76-.66 0-1.68-.74-2.76-.72-1.42.02-2.73.83-3.46 2.1-1.48 2.57-.38 6.37 1.06 8.45.7 1.02 1.54 2.16 2.64 2.12 1.06-.04 1.46-.68 2.74-.68 1.28 0 1.64.68 2.76.66 1.14-.02 1.86-1.04 2.56-2.06.8-1.17 1.14-2.31 1.16-2.37-.03-.01-2.25-.86-2.25-3.45zM14.27 6.59c.59-.71.98-1.7.87-2.69-.84.03-1.86.56-2.46 1.27-.54.62-1.01 1.62-.89 2.58.94.07 1.9-.47 2.48-1.16z"/></svg>`;

  /* Ornate celestial scroll illustration inspired by main site monthly reference */
  const SCROLL_SVG = `<svg viewBox="0 0 360 380" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="sGlow" cx="50%" cy="46%" r="50%">
        <stop offset="0%" stop-color="#ffe7a6" stop-opacity="0.58"/>
        <stop offset="60%" stop-color="#8ce0f0" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#000" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="parch" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fff4d2"/><stop offset="65%" stop-color="#e8cf95"/><stop offset="100%" stop-color="#c3a469"/>
      </linearGradient>
      <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#4e3d35"/><stop offset="100%" stop-color="#221a19"/>
      </linearGradient>
    </defs>
    <circle cx="180" cy="185" r="158" fill="url(#sGlow)"/>
    <rect x="82" y="64" width="196" height="252" rx="18" fill="url(#wood)" stroke="#d9b772" stroke-width="2" opacity="0.96"/>
    <path d="M180 28 L190 50 L212 60 L190 70 L180 92 L170 70 L148 60 L170 50 Z" fill="#e5c37a"/>
    <rect x="114" y="100" width="132" height="178" rx="8" fill="url(#parch)"/>
    <circle cx="180" cy="189" r="46" stroke="#8a6c3a" stroke-width="1.2" stroke-dasharray="4 5" opacity="0.65"/>
    <circle cx="180" cy="189" r="28" stroke="#8a6c3a" stroke-width="1" opacity="0.5"/>
    <path d="M180 128 L191 178 L240 189 L191 200 L180 250 L169 200 L120 189 L169 178 Z" fill="#fffdf3" opacity="0.92"/>
    <rect x="96" y="88" width="168" height="22" rx="11" fill="#3a2d27" stroke="#c9a55f" stroke-width="1.5"/>
    <rect x="96" y="268" width="168" height="22" rx="11" fill="#3a2d27" stroke="#c9a55f" stroke-width="1.5"/>
    <rect x="64" y="308" width="232" height="28" rx="6" fill="#2d2320" stroke="#9f814e" stroke-width="1.2"/>
    <circle cx="304" cy="148" r="24" fill="#ffe093" opacity="0.22"/>
    <rect x="292" y="132" width="24" height="36" rx="6" fill="#ffe4a3" stroke="#7d5d2b" stroke-width="2"/>
    <line x1="278" y1="122" x2="304" y2="122" stroke="#c9a55f" stroke-width="2"/>
    <line x1="304" y1="122" x2="304" y2="132" stroke="#c9a55f" stroke-width="2"/>
  </svg>`;

  /* 12-Palace radial dial inspired by 10-year FULL reference */
  const DIAL_SVG = `<svg class="dial-svg" viewBox="0 0 420 420" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="dBg" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#3c434d" stop-opacity="0.72"/>
        <stop offset="55%" stop-color="#222429" stop-opacity="0.88"/>
        <stop offset="100%" stop-color="#17181c"/>
      </radialGradient>
      <linearGradient id="beam" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#8ce0f0" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="#8ce0f0" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <circle cx="210" cy="210" r="184" fill="url(#dBg)" stroke="rgba(255,255,255,0.22)" stroke-width="1.5"/>
    <circle cx="210" cy="210" r="118" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="1.4"/>
    <circle cx="210" cy="210" r="78" fill="none" stroke="rgba(255,255,255,0.16)" stroke-dasharray="4 6"/>
    <circle cx="210" cy="210" r="46" fill="none" stroke="rgba(140,224,240,0.4)" stroke-width="1"/>
    ${Array.from({ length: 12 }).map((_, i) => {
      const a = (i * 30 - 90) * Math.PI / 180;
      const x1 = 210 + Math.cos(a) * 118, y1 = 210 + Math.sin(a) * 118;
      const x2 = 210 + Math.cos(a) * 184, y2 = 210 + Math.sin(a) * 184;
      const lx = 210 + Math.cos(a + Math.PI / 12) * 151, ly = 210 + Math.sin(a + Math.PI / 12) * 151;
      const colors = ['#8ce0f0','#e5c37a','#b68bf5','#7bdcb5','#e58e7f','#9ed2ff'];
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="rgba(255,255,255,0.18)"/>
              <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="10" fill="${colors[i % colors.length]}" opacity="0.72"/>
              <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="16" stroke="rgba(255,255,255,0.18)" stroke-width="0.9"/>`;
    }).join('')}
    <path d="M210 210 L306 318 A184 184 0 0 1 258 342 Z" fill="url(#beam)"/>
    <path d="M210 186 L216 204 L234 210 L216 216 L210 234 L204 216 L186 210 L204 204 Z" fill="#fff"/>
    <path d="M210 16 L215 26 L225 31 L215 36 L210 46 L205 36 L195 31 L205 26 Z" fill="#e8ecef"/>
    <path d="M210 374 L215 384 L225 389 L215 394 L210 404 L205 394 L195 389 L205 384 Z" fill="#e8ecef"/>
    <path d="M16 210 L26 205 L31 195 L36 205 L46 210 L36 215 L31 225 L26 215 Z" fill="#e8ecef"/>
    <path d="M374 210 L384 205 L389 195 L394 205 L404 210 L394 215 L389 225 L384 215 Z" fill="#e8ecef"/>
  </svg>`;

  /* Crisp geometric QR motif SVG for iOS App Store card */
  const QR_SVG = `<svg width="144" height="144" viewBox="0 0 29 29" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
    <rect width="29" height="29" fill="#ffffff"/>
    <g fill="#121317">
      <path d="M1 1h7v7H1zM2 2v5h5V2zM3 3h3v3H3z"/>
      <path d="M21 1h7v7h-7zM22 2v5h5V2zM23 3h3v3h-3z"/>
      <path d="M1 21h7v7H1zM2 22v5h5v-5zM3 23h3v3H3z"/>
      <path d="M10 2h2v2h-2zM14 2h3v1h-3zM18 3h1v3h-1zM10 6h2v2h-2zM13 5h2v4h-2zM16 7h2v2h-2zM10 10h3v2h-3zM15 10h4v1h-4zM20 10h2v2h-2zM24 10h3v2h-3zM2 10h2v3H2zM5 11h3v2H5zM9 14h2v3H9zM12 13h5v4h-5zM18 14h2v2h-2zM22 13h2v3h-2zM25 14h3v2h-3zM3 15h4v2H3zM1 18h2v1H1zM5 18h3v1H5zM10 19h3v2h-3zM15 19h2v2h-2zM19 18h3v3h-3zM24 19h4v2h-4zM10 23h2v4h-2zM13 22h2v2h-2zM16 23h3v2h-3zM20 22h2v5h-2zM24 23h2v2h-2zM27 24h1v4h-1zM13 26h4v2h-4zM23 26h3v2h-3z"/>
    </g>
  </svg>`;

  let lastModalKey = null;
  let lastPageSig = '';
  let suppressNextStoreRender = false;

  const ui = {
    route: 'home',
    category: 'All',
    sort: 'featured',
    sortOpen: false,
    moreOpen: false,
    modal: null,
    pdpVariant: null,
    lastOrder: null,
    trackQuery: { id: '', email: '' },
    trackOrderId: null,
    trackNotFound: false,
    checkoutForm: { email: '', name: '', line1: '', city: '', state: 'CA', zip: '', cardNumber: '', cardExpiry: '', cardCvc: '' },
    checkoutErrors: {},
    search: '',
    langOpen: false,
    inStockOnly: false,
    catalogPage: 1,
    pdpQty: 1,
    subModal: null,
    focusSelector: null,
    suppressNextStoreRender: false
  };

  const appRoot = document.getElementById('app');
  const modalRoot = document.getElementById('modal-root');
  const subModalRoot = document.getElementById('sub-modal-root');
  const toastRoot = document.getElementById('toast-root');
  let lastSubModalKey = null;

  const lang = () => window.Store.getLang('en');
  const uiLang = () => window.Store.baseLang(lang());
  const T = () => window.I18N[uiLang()];
  const pTitle = (p) => window.Store.productTitle(p, lang());
  const UX = () => T().ux;
  const pDesc = (p) => window.Store.productDesc(p, lang());
  const pLead = (p, settings) => window.Store.fmtDispatchText(p, settings || window.Store.get().settings, lang());
  const vLabel = (v) => uiLang() === 'zh' ? (v.nameZh || v.name) : v.name;
  const catLabel = (c) => {
    const t = T().shop;
    return c === 'All' ? t.all : c === 'Decks' ? t.decks : c === 'Mascots' ? t.mascots : c === 'Lifestyle' ? t.lifestyle : t.sets;
  };
  const allowedStr = (s) => window.Store.regionSummaryText(s, lang());
  const announceText = (settings) => window.Store.formatStoreAnnouncement(settings, lang());
  const stateStr = (code) => {
    const f = (window.SOLMELA_STATES || []).find(([c]) => c === code);
    if (lang() === 'zh') return code === 'CA' ? '加州（CA）' : (f ? `${code}（${f[1]}）` : code);
    return f ? `${f[1]} (${code})` : code;
  };

  const firstAllowedState = (region) => {
    if (region.mode === 'all') return 'CA';
    return region.states[0] || 'CA';
  };

  function toast(msg, isErr) {
    const el = document.createElement('div');
    el.className = 'toast' + (isErr ? ' toast-err' : '');
    el.textContent = msg;
    toastRoot.appendChild(el);
    setTimeout(() => el.remove(), 2800);
  }

  function parseHash() {
    const raw = (location.hash || '#home').replace(/^#\/?/, '').trim();
    const h = raw.split('?')[0].toLowerCase();
    const valid = ['home', 'horoscope', 'app', 'shop', 'catalog', 'checkout', 'track', 'comic', 'events', 'about'];
    ui.route = valid.includes(h) ? h : 'home';
    if (ui.route !== 'checkout') ui.lastOrder = null;
    if (ui.route === 'track') {
      const deepId = queryParams().get('order');
      const deepOrder = deepId && window.Store && window.Store.findOrder ? window.Store.findOrder(deepId) : null;
      if (deepOrder) { ui.trackQuery = { id: deepOrder.id, email: deepOrder.email }; ui.trackOrderId = deepOrder.id; ui.trackNotFound = false; }
      else if (!ui.trackOrderId) {
        const remembered = window.Store && window.Store.restoreOrder ? window.Store.restoreOrder() : null;
        if (remembered && remembered.email) { ui.trackQuery = { id: remembered.id, email: remembered.email }; ui.trackOrderId = remembered.id; ui.trackNotFound = false; }
      }
    }
  }

  function go(route) {
    ui.moreOpen = false;
    ui.modal = null;
    if (route !== 'checkout') ui.lastOrder = null;
    ui.checkoutErrors = {};
    location.hash = '#' + route;
  }

  function renderHeader(state) {
    const t = T().nav;
    const cartCount = state.cart.reduce((s, c) => s + c.qty, 0);
    const solid = ui.route !== 'home' && ui.route !== 'horoscope';
    const isHoro = ui.route === 'home' || ui.route === 'horoscope';
    const isShop = ui.route === 'shop' || ui.route === 'catalog' || ui.route === 'checkout';

    return `
      <header class="site-header ${solid ? 'solid' : ''}" id="site-header">
        <div class="header-inner">
          <a href="#home" class="brand-s" aria-label="Solmela">
            <span class="brand-s-word">Solmela</span>
          </a>
          <nav class="nav-links" aria-label="Main">
            <a href="javascript:void(0)" data-action="noop">${esc(t.app)}</a>
            <a href="javascript:void(0)" class="${isHoro ? 'active' : ''}" data-action="noop">${esc(t.horoscope)}</a>
            <a href="javascript:void(0)" data-action="noop">${esc(t.comic)}</a>
            <a href="javascript:void(0)" data-action="noop">${esc(t.events)}</a>
            <a href="javascript:void(0)" data-action="noop">${esc(t.about)}</a>
            <a href="#shop" class="${isShop ? 'active' : ''}">${esc(t.shop)}</a>
            <button data-action="noop">${esc(t.more)} ▾</button>
          </nav>
          <div class="header-actions">
            ${(() => {
              const locales = window.Store.getEnabledLocales(state.settings);
              const cur = locales.find((loc) => loc.code === lang()) || locales[0];
              const ariaLab = lang() === 'zh' ? '语言' : 'Language';
              return `
                <div class="lang-dd ${ui.langOpen ? 'open' : ''}" id="lang-dropdown">
                  <button type="button" class="lang-trigger" id="lang-select" data-action="toggle-lang" data-lang-value="${esc(cur.code)}" aria-haspopup="listbox" aria-expanded="${Boolean(ui.langOpen)}" aria-label="${esc(ariaLab)}">
                    ${GLOBE_SVG}
                    <span class="lang-label">${esc(cur.label)}</span>
                    ${LANG_CHEV_SVG}
                  </button>
                  <div class="lang-menu" role="listbox" aria-label="${esc(ariaLab)}">
                    ${locales.map((loc) => {
                      const active = cur.code === loc.code;
                      return `<button type="button" class="lang-option ${active ? 'active' : ''}" role="option" data-action="pick-lang" data-lang="${esc(loc.code)}" aria-selected="${active}"><span class="lang-code">${esc(loc.short || loc.code.toUpperCase())}</span><span class="lang-opt-label">${esc(loc.label)}</span>${active ? `<span class="lang-check">${CHECK_SVG}</span>` : ''}</button>`;
                    }).join('')}
                  </div>
                </div>
              `;
            })()}
            <button class="bag-btn" data-action="open-cart" aria-label="${esc(t.bag)}">
              ${BAG_SVG}
              ${cartCount ? `<span class="bag-count">${cartCount}</span>` : ''}
            </button>
          </div>
        </div>
      </header>
    `;
  }

  function renderHome() {
    const t = T().home;
    return `
      <section class="home-hero">
        <div class="home-hero-inner">
          <div class="hero-scroll-art">${SCROLL_SVG}</div>
          <div class="glass-hero-card">
            <span class="eyebrow">${esc(t.eyebrow)}</span>
            <h1>${esc(t.title)}</h1>
            <p>${esc(t.desc)}</p>
            <div style="display:flex;gap:12px;flex-wrap:wrap;">
              <button type="button" class="btn btn-dark" data-action="noop">${esc(t.readMore)}</button>
              <a href="#shop" class="btn btn-primary">${esc(t.enterShop)}</a>
            </div>
          </div>
        </div>
      </section>

      <section class="decade-band">
        <div class="container">
          <h2>${esc(t.decadeTitle)}</h2>
          <p>${esc(t.decadeDesc)}</p>
          ${DIAL_SVG}
          <div class="grid-3" style="margin-top:48px;text-align:left;">
            <div class="card card-pad" data-tilt="4">
              <span class="pill pill-cyan" style="margin-bottom:10px;">${esc(t.card1Tag)}</span>
              <h3 style="margin:0 0 8px;font-size:18px;font-weight:500;">${esc(t.card1Title)}</h3>
              <p style="margin:0 0 18px;font-size:13.5px;color:var(--text-muted);">${esc(t.card1Desc)}</p>
              <button type="button" class="btn btn-ghost btn-sm" data-action="noop">${esc(t.card1Btn)} →</button>
            </div>
            <div class="card card-pad" data-tilt="4">
              <span class="pill pill-gold" style="margin-bottom:10px;">${esc(t.card2Tag)}</span>
              <h3 style="margin:0 0 8px;font-size:18px;font-weight:500;">${esc(t.card2Title)}</h3>
              <p style="margin:0 0 18px;font-size:13.5px;color:var(--text-muted);">${esc(t.card2Desc)}</p>
              <a href="#shop" class="btn btn-primary btn-sm">${esc(t.card2Btn)} →</a>
            </div>
            <div class="card card-pad" data-tilt="4">
              <span class="pill pill-violet" style="margin-bottom:10px;">${esc(t.card3Tag)}</span>
              <h3 style="margin:0 0 8px;font-size:18px;font-weight:500;">${esc(t.card3Title)}</h3>
              <p style="margin:0 0 18px;font-size:13.5px;color:var(--text-muted);">${esc(t.card3Desc)}</p>
              <button type="button" class="btn btn-cyan btn-sm" data-action="noop">${esc(t.card3Btn)} →</button>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderAppPage() {
    const t = T().appPage;
    return `
      <section class="app-dl-hero">
        <div class="app-dl-grid">
          <div>
            <span class="pill pill-cyan" style="margin-bottom:14px;">${STAR_SVG} ${esc(t.eyebrow)}</span>
            <h1 style="margin:0 0 16px;font-size:clamp(34px,4.8vw,52px);line-height:1.06;letter-spacing:-0.02em;font-weight:500;">${esc(t.title)}</h1>
            <p style="margin:0 0 28px;font-size:16px;color:var(--text-muted);max-width:520px;">${esc(t.desc)}</p>
            <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center;">
              <button class="appstore-badge" data-action="toast" data-msg="${esc(lang() === 'zh' ? '即将打开 Apple App Store 下载 Solmela' : 'Opening Solmela on the Apple App Store')}">
                ${APPLE_SVG}
                <span><small>${esc(t.dlSmall)}</small><strong>${esc(t.dlBig)}</strong></span>
              </button>
              <a href="#shop" class="btn btn-ghost btn-sm">${esc(t.backShop)}</a>
            </div>
            <p style="font-size:12.5px;color:var(--text-dim);margin-top:16px;">${esc(t.androidNote)}</p>
          </div>
          <div class="qr-card">
            <span class="pill pill-violet">${esc(t.qrTitle)}</span>
            <div class="qr-box">${QR_SVG}</div>
            <p style="margin:0;font-size:12.5px;color:var(--text-muted);">${esc(t.qrHint)}</p>
          </div>
        </div>
      </section>

      <section class="container main-content" style="padding-top:56px;">
        <h2 style="margin:0 0 22px;font-size:24px;font-weight:500;">${esc(t.exclusiveTitle)}</h2>
        <div class="grid-3">
          <div class="card card-pad" data-tilt="4">
            <span class="pill pill-gold" style="margin-bottom:10px;">${esc(t.ex1Tag)}</span>
            <h3 style="margin:0 0 8px;font-size:18px;font-weight:500;">${esc(t.ex1Title)}</h3>
            <p style="margin:0;font-size:13.5px;color:var(--text-muted);">${esc(t.ex1Desc)}</p>
          </div>
          <div class="card card-pad" data-tilt="4">
            <span class="pill pill-cyan" style="margin-bottom:10px;">${esc(t.ex2Tag)}</span>
            <h3 style="margin:0 0 8px;font-size:18px;font-weight:500;">${esc(t.ex2Title)}</h3>
            <p style="margin:0;font-size:13.5px;color:var(--text-muted);">${esc(t.ex2Desc)}</p>
          </div>
          <div class="card card-pad" data-tilt="4">
            <span class="pill pill-violet" style="margin-bottom:10px;">${esc(t.ex3Tag)}</span>
            <h3 style="margin:0 0 8px;font-size:18px;font-weight:500;">${esc(t.ex3Title)}</h3>
            <p style="margin:0;font-size:13.5px;color:var(--text-muted);">${esc(t.ex3Desc)}</p>
          </div>
        </div>
      </section>
    `;
  }

  function renderAppBanner() {
    const t = T().shop;
    return `
      <div class="app-exclusive-band" data-tilt="2.5">
        <div>
          <span class="pill pill-cyan" style="margin-bottom:10px;">${STAR_SVG} ${esc(t.appCardEyebrow)}</span>
          <h3 style="margin:0 0 8px;font-size:21px;font-weight:500;">${esc(t.appCardTitle)}</h3>
          <p style="margin:0;font-size:14px;color:var(--text-muted);max-width:600px;">${esc(t.appCardDesc)}</p>
        </div>
        <a href="#app" class="btn btn-primary">${esc(t.appCardCta)}</a>
      </div>
    `;
  }

  function getFilteredCatalog(state) {
    const t = T().shop;
    const allowed = allowedStr(state.settings);
    const active = state.products.filter((p) => p.status === 'active');
    const needle=ui.search.trim().toLowerCase();
    let list = active.filter((p) => ui.category === 'All' || p.category === ui.category);
    if(needle)list=list.filter((p)=>[p.sku,p.category,p.title,p.titleZh,p.description,p.descriptionZh,p.material,p.materialZh,...Object.values(p.locales||{}).flatMap((l)=>[l&&l.title,l&&l.description,l&&l.shippingNote]),...p.variants.flatMap((v)=>[v.name,v.nameZh,v.sku])].filter(Boolean).join(' ').toLowerCase().includes(needle));
    if(ui.inStockOnly)list=list.filter((p)=>window.Store.availableOf(p)>0);
    if (ui.sort === 'low') list = [...list].sort((a, b) => a.priceUsd - b.priceUsd);
    if (ui.sort === 'high') list = [...list].sort((a, b) => b.priceUsd - a.priceUsd);
    return { t, allowed, active, list };
  }

  function renderSortDropdownInner(t) {
    const opts = [['featured', t.sortFeatured], ['low', t.sortLow], ['high', t.sortHigh]];
    const cur = opts.find(([k]) => k === ui.sort)?.[1] || t.sortFeatured;
    return `<button type="button" class="sort-trigger" data-action="toggle-sort" aria-haspopup="listbox" aria-expanded="${ui.sortOpen}" aria-label="${esc(uiLang()==='zh'?'排序':'Sort')}"><span>${esc(cur)}</span>${CHEV_SVG}</button>${ui.sortOpen ? `<div class="sort-menu" role="listbox">${opts.map(([val,label])=>`<button type="button" role="option" aria-selected="${ui.sort===val}" class="sort-option ${ui.sort===val?'active':''}" data-action="pick-sort" data-sort="${val}"><span>${esc(label)}</span>${ui.sort===val?CHECK_SVG:''}</button>`).join('')}</div>`:''}`;
  }

  function renderCatalogGridHtml(list, state, t) {
    if (!list.length) return `<div class="card card-pad catalog-empty"><h3>${esc(UX().noResults)}</h3><p>${esc(UX().noResultsHint)}</p><button class="btn btn-ghost btn-sm" data-action="clear-search">${esc(UX().clearSearch)}</button></div>`;
    return `<div class="product-grid">${list.map((p) => {
      const avail=window.Store.availableOf(p),oos=avail<=0,sm=window.Store.skuShippingMeta(p,state.settings,lang());
      const tagHtml=sm.badges.map((b)=>`<span class="pill ${b.cls}">${esc(b.text)}</span>`).join('');
      const multi=p.variants.length>1;
      return `<article class="product-card ${oos?'is-soldout':''}" data-tilt="5.5" data-product-id="${p.id}">
        <button type="button" class="product-img-wrap product-open" data-action="open-pdp" data-id="${p.id}" aria-label="${esc(pTitle(p))}"><img src="${esc(p.image)}" alt="${esc(pTitle(p))}" onerror="this.src=window.SVG_FALLBACK('${esc(pTitle(p))}')" />${tagHtml?`<span class="product-tags">${tagHtml}</span>`:''}</button>
        <div class="product-body"><button type="button" class="product-open product-title-button" data-action="open-pdp" data-id="${p.id}"><span class="product-cat">${esc(catLabel(p.category))}</span><span class="product-title">${esc(pTitle(p))}</span></button><span class="product-lead">${esc(sm.leadTime)}</span>
          <div class="product-foot"><span class="product-price">${window.Store.fmtMoney(p.priceUsd)}</span><button type="button" class="btn btn-sm ${oos?'btn-ghost':'btn-cyan'}" data-action="${oos||multi?'open-pdp':'quick-add'}" data-id="${p.id}">${oos?esc(t.outOfStock):multi?esc(UX().selectVariant):esc(t.addToBag)}</button></div>
        </div></article>`;
    }).join('')}</div>`;
  }

  const CATALOG_PAGE_SIZE = 8;

  function renderCatalogMiniPager(list) {
    const pages = Math.max(1, Math.ceil(list.length / CATALOG_PAGE_SIZE));
    if (pages <= 1) return '';
    const cur = Math.min(Math.max(1, ui.catalogPage), pages);
    const ux = UX();
    return `<div class="catalog-mini-pager" role="group" aria-label="${esc(ux.pagination)}">
      <button type="button" class="mini-pager-btn" data-action="catalog-page" data-page="${cur - 1}" ${cur === 1 ? 'disabled' : ''} aria-label="${esc(ux.previousPage)}" title="${esc(ux.previousPage)}">${ORBIT_PREV_SVG}</button>
      <span class="mini-pager-num mono">${cur} / ${pages}</span>
      <button type="button" class="mini-pager-btn" data-action="catalog-page" data-page="${cur + 1}" ${cur === pages ? 'disabled' : ''} aria-label="${esc(ux.nextPage)}" title="${esc(ux.nextPage)}">${ORBIT_NEXT_SVG}</button>
    </div>`;
  }

  function renderCatalogPage(list, state, t) {
    const pages = Math.max(1, Math.ceil(list.length / CATALOG_PAGE_SIZE));
    ui.catalogPage = Math.min(Math.max(1, ui.catalogPage), pages);
    const start = (ui.catalogPage - 1) * CATALOG_PAGE_SIZE;
    const grid = renderCatalogGridHtml(list.slice(start, start + CATALOG_PAGE_SIZE), state, t);
    if (pages === 1) return grid;
    const ux = UX();
    const prevDisabled = ui.catalogPage === 1 ? 'disabled' : '';
    const nextDisabled = ui.catalogPage === pages ? 'disabled' : '';
    return grid + `<nav class="catalog-pagination" aria-label="${esc(ux.pagination)}">
      <button type="button" class="btn btn-ghost btn-sm" data-action="catalog-page" data-page="${ui.catalogPage - 1}" ${prevDisabled}>${esc(ux.previousPage)}</button>
      <span data-page-status tabindex="-1" aria-live="polite">${esc(ux.pageStatus(ui.catalogPage, pages))}</span>
      <button type="button" class="btn btn-ghost btn-sm" data-action="catalog-page" data-page="${ui.catalogPage + 1}" ${nextDisabled}>${esc(ux.nextPage)}</button>
    </nav>`;
  }

  function scrollToCatalogGrid() {
    const grid = document.getElementById('catalog-grid-slot');
    if (!grid) return;
    const controlsHeight = document.querySelector('.catalog-controls')?.offsetHeight || 0;
    const headerHeight = document.getElementById('site-header')?.offsetHeight || 0;
    window.scrollTo({ top: grid.getBoundingClientRect().top + window.scrollY - controlsHeight - headerHeight - 16, behavior: 'instant' });
  }

  const ORBIT_PREV_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`;
  const ORBIT_NEXT_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`;
  const ARMILLARY_SVG = `<svg class="orbit-armillary" viewBox="0 0 1120 440" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <ellipse cx="560" cy="222" rx="510" ry="128" stroke="rgba(229,195,122,0.22)" stroke-width="1.2"/>
    <ellipse cx="560" cy="222" rx="468" ry="102" stroke="rgba(140,224,240,0.24)" stroke-width="1" stroke-dasharray="5 9"/>
    <ellipse cx="560" cy="222" rx="386" ry="168" stroke="rgba(182,139,245,0.16)" stroke-width="1" transform="rotate(-11 560 222)"/>
    <ellipse cx="560" cy="222" rx="368" ry="158" stroke="rgba(229,195,122,0.13)" stroke-width="0.9" stroke-dasharray="2 7" transform="rotate(10 560 222)"/>
    <circle cx="560" cy="222" r="4.5" fill="rgba(229,195,122,0.45)"/>
    <circle cx="560" cy="222" r="14" stroke="rgba(140,224,240,0.22)" stroke-width="0.9"/>
  </svg>`;

  function renderOrbitCard(p, state, t, idx) {
    const avail = window.Store.availableOf(p), oos = avail <= 0, sm = window.Store.skuShippingMeta(p, state.settings, lang());
    const tagHtml = sm.badges.map((b) => `<span class="pill ${b.cls}">${esc(b.text)}</span>`).join('');
    const multi = p.variants.length > 1;
    return `<article class="orbit-card ${oos ? 'is-soldout' : ''}" data-orbit-idx="${idx}" data-product-id="${p.id}">
      <button type="button" class="orbit-img-wrap product-open" data-action="open-pdp" data-id="${p.id}" aria-label="${esc(pTitle(p))}">
        <img src="${esc(p.image)}" alt="${esc(pTitle(p))}" draggable="false" onerror="this.src=window.SVG_FALLBACK('${esc(pTitle(p))}')" />
        ${tagHtml ? `<span class="product-tags">${tagHtml}</span>` : ''}
      </button>
      <div class="orbit-body">
        <button type="button" class="product-open product-title-button" data-action="open-pdp" data-id="${p.id}">
          <span class="product-cat">${esc(catLabel(p.category))}</span>
          <span class="product-title orbit-title">${esc(pTitle(p))}</span>
        </button>
        <div class="orbit-foot">
          <span class="product-price">${window.Store.fmtMoney(p.priceUsd)}</span>
          <button type="button" class="btn btn-xs ${oos ? 'btn-ghost' : 'btn-cyan'}" data-action="${oos || multi ? 'open-pdp' : 'quick-add'}" data-id="${p.id}">${oos ? esc(t.outOfStock) : multi ? esc(UX().selectVariant) : esc(t.addToBag)}</button>
        </div>
      </div>
    </article>`;
  }

  function renderShopLive(state) {
    const t = T().shop;
    const active = state.products.filter((p) => p.status === 'active');
    const featured = window.Store.getCollectionProducts('home_bestsellers', 8, state);
    const mosaic = window.Store.getCollectionProducts('home_hero', 4, state);

    return `
      <div class="shop-announce">
        ${esc(announceText(state.settings))}
        <button data-action="open-compliance" data-doc="shipping">${esc(t.policyLink)}</button>
      </div>
      <section class="shop-nebula-hero" id="shop-nebula-hero">
        ${window.Celestial ? window.Celestial.renderStage() : ''}
        <div class="shop-nebula-inner">
          <div>
            <span class="pill pill-violet shop-hero-pill">${STAR_SVG} ${esc(t.heroEyebrow)}</span>
            <h1 class="shop-hero-title">${esc(t.heroTitle)}</h1>
            <p class="shop-hero-desc">${esc(t.heroDesc)}</p>
            <div class="shop-hero-ctas">
              <button class="btn btn-primary" data-action="scroll-catalog">${esc(t.shopCta)}</button>
              <a href="#app" class="btn btn-ghost">${esc(t.getAppCta)}</a>
            </div>
          </div>
          <div class="shop-hero-mosaic">
            ${mosaic.map((p) => {
              const tileOos = window.Store.availableOf(p) <= 0;
              const oosPill = tileOos ? `<span class="product-tags"><span class="pill pill-coral">${esc(T().shop.outOfStock)}</span></span>` : '';
              return `<button type="button" class="mosaic-tile${tileOos ? ' is-soldout' : ''}" data-tilt="7" data-action="open-pdp" data-id="${p.id}" aria-label="${esc(pTitle(p))}"><img src="${esc(p.image)}" alt="${esc(pTitle(p))}" onerror="this.src=window.SVG_FALLBACK('${esc(pTitle(p))}')" />${oosPill}</button>`;
            }).join('')}
          </div>
        </div>
        <button type="button" class="hero-scroll-cue ${window.scrollY > 48 ? 'is-scrolled' : ''}" id="hero-scroll-cue" data-action="scroll-catalog" aria-label="${esc(t.scrollCue)}">
          <span>${esc(t.scrollCue)}</span>
          <span class="hero-scroll-track" aria-hidden="true"></span>
          <svg class="hero-scroll-chev" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 4.25L6 7.75L9.5 4.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </section>

      <section class="orbit-section" id="catalog-anchor">
        <div class="orbit-head">
          <h2 class="orbit-heading">${esc(t.orbitTitle)}</h2>
        </div>

        <div class="orbit-stage" id="orbit-stage" data-orbit-count="${featured.length}">
          ${ARMILLARY_SVG}
          <button type="button" class="orbit-arrow is-left" id="orbit-prev" aria-label="${esc(t.spinLeft)}" title="${esc(t.spinLeft)}">${ORBIT_PREV_SVG}</button>
          <div class="orbit-track" id="orbit-track">
            ${featured.map((p, idx) => renderOrbitCard(p, state, t, idx)).join('')}
          </div>
          <button type="button" class="orbit-arrow is-right" id="orbit-next" aria-label="${esc(t.spinRight)}" title="${esc(t.spinRight)}">${ORBIT_NEXT_SVG}</button>
        </div>

        <div class="orbit-controls-foot">
          <a href="./store.html#catalog" target="_blank" rel="noopener" class="btn btn-cyan orbit-all-btn" id="view-all-products-btn">${esc(t.viewAllBtn(active.length))}</a>
        </div>
      </section>

      <div class="container" style="padding-bottom:64px;">
        ${renderAppBanner()}
      </div>
    `;
  }

  function renderCatalogRoute(state) {
    const { t, list } = getFilteredCatalog(state);
    const cats = ['All', 'Decks', 'Mascots', 'Lifestyle', 'Sets'];

    return `
      <div id="catalog-celestial-host" class="catalog-celestial-host" data-pointer-target="window" aria-hidden="true">
        ${window.Celestial ? window.Celestial.renderStage() : ''}
      </div>
      <div class="shop-announce">
        ${esc(announceText(state.settings))}
        <button data-action="open-compliance" data-doc="shipping">${esc(t.policyLink)}</button>
      </div>
      <div class="catalog-sticky-veil" id="catalog-sticky-veil" aria-hidden="true"></div>
      <div class="container main-content catalog-page-wrap" id="catalog-anchor">
        <div class="catalog-page-head">
          <a href="#shop" class="btn btn-ghost btn-xs catalog-back-btn">${esc(t.backShop)}</a>
          <div class="catalog-head-titles">
            <p class="catalog-eyebrow">${esc(t.catalogEyebrow)}</p>
            <h1 class="catalog-page-title">${esc(t.allTitle)}</h1>
          </div>
        </div>
        <div class="catalog-controls">
          <div class="catalog-discovery">
            <label class="catalog-search"><span aria-hidden="true">⌕</span><input id="catalog-search" type="search" value="${esc(ui.search)}" placeholder="${esc(UX().search)}" aria-label="${esc(UX().searchLabel)}" autocomplete="off" /></label>
            <label class="stock-filter"><input id="stock-only" type="checkbox" ${ui.inStockOnly ? 'checked' : ''} /><span>${esc(UX().inStockOnly)}</span></label>
          </div>
          <div class="section-bar">
            <div class="seg" id="cat-seg">
              ${cats.map((c) => `<button class="${ui.category === c ? 'active' : ''}" data-action="set-cat" data-cat="${c}">${esc(catLabel(c))}</button>`).join('')}
            </div>
            <div class="catalog-toolbar-right">
              <span id="cat-count" style="font-size:12.5px;color:var(--text-dim);">${esc(t.itemsCount(list.length))}</span>
              <div class="sort-dropdown ${ui.sortOpen ? 'open' : ''}" id="sort-dropdown">
                ${renderSortDropdownInner(t)}
              </div>
              <div id="catalog-mini-pager-slot">${renderCatalogMiniPager(list)}</div>
            </div>
          </div>
        </div>

        <div id="catalog-grid-slot">
          ${renderCatalogPage(list, state, t)}
        </div>

        ${renderAppBanner()}
      </div>
    `;
  }

  let cleanupOrbit = null;
  function unmountOrbit() {
    if (cleanupOrbit) { cleanupOrbit(); cleanupOrbit = null; }
  }
  function mountOrbit() {
    unmountOrbit();
    const stage = document.getElementById('orbit-stage');
    const track = document.getElementById('orbit-track');
    if (!stage || !track) return;
    const cards = Array.from(track.querySelectorAll('.orbit-card'));
    const prevBtn = document.getElementById('orbit-prev');
    const nextBtn = document.getElementById('orbit-next');
    const N = cards.length;
    if (!N) return;

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step = (Math.PI * 2) / N;
    const BASE_VEL = reducedMotion ? 0 : -0.15;
    let angle = 0;
    let vel = BASE_VEL;
    let boostDir = 0; // -1 = left hold, +1 = right hold
    let targetAngle = null;
    let hoveringCard = false;
    let dragging = false;
    let dragStartX = 0;
    let dragStartAngle = 0;
    let dragMoved = false;
    let lastDragX = 0;
    let lastDragT = 0;
    let lastT = performance.now();
    let rafId = 0;

    function layout() {
      const w = stage.clientWidth || window.innerWidth;
      const trackW = track.clientWidth || w;
      const h = track.clientHeight || stage.clientHeight || 420;
      const isNarrow = window.innerWidth <= 720 || trackW < 540;
      const cardW = cards[0]?.offsetWidth || (isNarrow ? 196 : 248);
      // Keep the outermost orbiting cards clear of the side arrow gutters
      const maxEdge = isNarrow ? cardW * 0.43 : cardW * 0.42;
      const maxRx = Math.max(88, trackW / 2 - maxEdge - 8);
      const rx = isNarrow ? Math.min(trackW * 0.40, 155, maxRx) : Math.min(trackW * 0.41, 460, maxRx);
      const ry = isNarrow ? 16 : Math.min(h * 0.08, 34);
      const rotRange = isNarrow ? 16 : 22;

      for (let i = 0; i < N; i++) {
        const a = angle + i * step;
        const sinA = Math.sin(a);
        const cosA = Math.cos(a);
        const depth = (cosA + 1) / 2;
        const x = sinA * rx;
        const y = -cosA * ry;
        const scale = isNarrow ? (0.64 + 0.36 * depth) : (0.60 + 0.40 * depth);
        const rotY = sinA * -rotRange;
        const opacity = 0.12 + 0.88 * Math.pow(depth, 1.65);
        const card = cards[i];
        card.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) perspective(1100px) rotateY(${rotY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(Math.round(depth * 100));
        card.classList.toggle('is-front', depth > 0.93);
      }
    }

    function stepFrame(now) {
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      if (!dragging) {
        if (boostDir !== 0) {
          targetAngle = null;
          const targetVel = boostDir * 1.95;
          vel += (targetVel - vel) * Math.min(1, dt * 4.5);
          angle += vel * dt;
        } else if (targetAngle !== null) {
          const diff = targetAngle - angle;
          angle += diff * Math.min(1, dt * 7.5);
          if (Math.abs(diff) < 0.004) { angle = targetAngle; targetAngle = null; vel = BASE_VEL; }
        } else {
          const cruise = hoveringCard ? 0 : BASE_VEL;
          vel += (cruise - vel) * Math.min(1, dt * 2.8);
          angle += vel * dt;
        }
      }
      layout();
      rafId = requestAnimationFrame(stepFrame);
    }

    let holdTimer = null;
    let didHold = false;
    function startHold(dir) {
      didHold = false;
      holdTimer = setTimeout(() => {
        didHold = true;
        boostDir = dir;
        stage.classList.add('is-boosting');
      }, 170);
    }
    function endHold(dir) {
      clearTimeout(holdTimer);
      holdTimer = null;
      if (didHold) {
        boostDir = 0;
        stage.classList.remove('is-boosting');
      } else if (dir !== 0) {
        const curNearest = Math.round(-angle / step);
        const nextSlot = curNearest + (dir > 0 ? -1 : 1);
        targetAngle = -nextSlot * step;
      }
    }

    const onPrevDown = (e) => { e.preventDefault(); startHold(1); };
    const onNextDown = (e) => { e.preventDefault(); startHold(-1); };
    const onPrevUp = () => endHold(1);
    const onNextUp = () => endHold(-1);
    const onCancel = () => { clearTimeout(holdTimer); holdTimer = null; boostDir = 0; stage.classList.remove('is-boosting'); };

    if (prevBtn) {
      prevBtn.addEventListener('pointerdown', onPrevDown);
      prevBtn.addEventListener('pointerup', onPrevUp);
      prevBtn.addEventListener('pointerleave', onCancel);
      prevBtn.addEventListener('pointercancel', onCancel);
    }
    if (nextBtn) {
      nextBtn.addEventListener('pointerdown', onNextDown);
      nextBtn.addEventListener('pointerup', onNextUp);
      nextBtn.addEventListener('pointerleave', onCancel);
      nextBtn.addEventListener('pointercancel', onCancel);
    }

    const onKeyBtn = (btn, dir) => (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const curNearest = Math.round(-angle / step);
        targetAngle = -(curNearest + (dir > 0 ? -1 : 1)) * step;
      }
    };
    const prevKey = onKeyBtn(prevBtn, 1);
    const nextKey = onKeyBtn(nextBtn, -1);
    if (prevBtn) prevBtn.addEventListener('keydown', prevKey);
    if (nextBtn) nextBtn.addEventListener('keydown', nextKey);

    const onEnterTrack = () => { hoveringCard = true; };
    const onLeaveTrack = () => { hoveringCard = false; };
    track.addEventListener('pointerenter', onEnterTrack);
    track.addEventListener('pointerleave', onLeaveTrack);

    const onDragDown = (e) => {
      if (e.target.closest('button.btn')) return;
      dragging = true;
      dragMoved = false;
      targetAngle = null;
      dragStartX = e.clientX;
      dragStartAngle = angle;
      lastDragX = e.clientX;
      lastDragT = performance.now();
    };
    const onDragMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 6) dragMoved = true;
      if (!dragMoved) return;
      stage.classList.add('is-dragging');
      const w = Math.max(320, stage.clientWidth);
      angle = dragStartAngle + (dx / w) * 3.1;
      const now = performance.now();
      const dt = Math.max(8, now - lastDragT);
      vel = ((e.clientX - lastDragX) / w) * 3.1 / (dt / 1000);
      vel = Math.max(-2.4, Math.min(2.4, vel));
      lastDragX = e.clientX;
      lastDragT = now;
    };
    const onDragUp = () => {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove('is-dragging');
      if (dragMoved) {
        const suppressClick = (ev) => { ev.preventDefault(); ev.stopPropagation(); };
        track.addEventListener('click', suppressClick, { capture: true, once: true });
        setTimeout(() => track.removeEventListener('click', suppressClick, { capture: true }), 80);
      }
    };
    track.addEventListener('pointerdown', onDragDown);
    window.addEventListener('pointermove', onDragMove);
    window.addEventListener('pointerup', onDragUp);

    const onResize = () => layout();
    window.addEventListener('resize', onResize, { passive: true });
    layout();
    rafId = requestAnimationFrame(stepFrame);

    cleanupOrbit = function () {
      cancelAnimationFrame(rafId);
      clearTimeout(holdTimer);
      if (prevBtn) { prevBtn.removeEventListener('pointerdown', onPrevDown); prevBtn.removeEventListener('pointerup', onPrevUp); prevBtn.removeEventListener('pointerleave', onCancel); prevBtn.removeEventListener('pointercancel', onCancel); prevBtn.removeEventListener('keydown', prevKey); }
      if (nextBtn) { nextBtn.removeEventListener('pointerdown', onNextDown); nextBtn.removeEventListener('pointerup', onNextUp); nextBtn.removeEventListener('pointerleave', onCancel); nextBtn.removeEventListener('pointercancel', onCancel); nextBtn.removeEventListener('keydown', nextKey); }
      track.removeEventListener('pointerenter', onEnterTrack);
      track.removeEventListener('pointerleave', onLeaveTrack);
      track.removeEventListener('pointerdown', onDragDown);
      window.removeEventListener('pointermove', onDragMove);
      window.removeEventListener('pointerup', onDragUp);
      window.removeEventListener('resize', onResize);
    };
  }

  function renderCheckout(state) {
    const t = T().checkout;
    const region = window.Store.effectiveCartRegion(state.cart, state.settings);
    const regionText = window.Store.regionSummaryText(region, lang());
    const f = ui.checkoutForm;
    const isAllowed = window.Store.isStateAllowed(region, f.state);
    const fallbackAllowed = firstAllowedState(region);
    const ux=UX();
    const unavailableItems=state.cart.filter((item)=>{const prod=state.products.find((x)=>x.id===item.productId);return prod&&!window.Store.isStateAllowed(window.Store.effectiveAllowedMode(state.settings,prod),f.state);});
    const unavailableNames=unavailableItems.map((item)=>{const prod=state.products.find((x)=>x.id===item.productId);return prod?pTitle(prod):item.sku;}).filter((x,i,a)=>a.indexOf(x)===i).join(lang()==='zh'?'、':', ');
    const fc=(key)=>`input ${ui.checkoutErrors?.[key]?'input-error':''}`;
    const totals = window.Store.calcCartTotals(state.cart, f.zip, f.state);
    const shipLabel = state.settings.shippingLineLabel || 'Shipping';
    const eta = window.Store.fmtDayRange(state.settings.transitDays || [2, 5], lang());
    const carriers = window.Store.fmtCarriers(state.settings);
    const retTxt = state.settings.returnPolicyFinalSale ? T().pdp.finalSale : window.Store.policyText(state.settings, 'returnPolicy', lang());

    const restoredId = queryParams().get('order');
    const restoredOrder = restoredId ? window.Store.findOrder(restoredId) : (ui.lastOrder || null);
    if (restoredOrder) {
      const o = restoredOrder;
      // Only a freshly placed order owns ui.lastOrder and the session;
      // browsing #checkout?order= must not pollute ui.lastOrder or sessionStorage.
      if (!restoredId) { ui.lastOrder = o; window.Store.rememberOrder(o); }
      return `<div class="page-spacer"></div><div class="container main-content checkout-success"><div class="card card-pad">
        <span class="pill pill-green">${STAR_SVG} ${esc(t.confirmedPill)}</span><h1>${esc(t.thankYou(o.shippingAddress.name))}</h1>
        <div class="success-order-no"><strong>${esc(o.id)}</strong><button class="pdp-share" data-action="copy-text" data-value="${esc(o.id)}" aria-label="${esc(ux.copyOrder)}">${esc(ux.copyOrder)}</button></div>
        <p class="success-email">${esc(ux.confirmationSentTo(o.email))}</p><p class="success-recover">${esc(ux.recoverOrder)}</p>
        <div class="success-order-detail"><h3>${esc(ux.orderItems)}</h3>${orderItemsHtml(o,state)}<div class="success-address"><strong>${esc(ux.shippingTo)}</strong><span>${esc(o.shippingAddress.name)} · ${esc(o.shippingAddress.line1)}<br />${esc(o.shippingAddress.city)}, ${esc(o.shippingAddress.state)} ${esc(o.shippingAddress.zip)}</span></div>
          <div class="summary-line"><span>${esc(T().cart.subtotal)}</span><span>${window.Store.fmtMoney(o.subtotal)}</span></div><div class="summary-line"><span>${esc(o.shippingLabel)}</span><span>${o.shippingFee===0?T().cart.free:window.Store.fmtMoney(o.shippingFee)}</span></div><div class="summary-line"><span>${esc(t.salesTax)}</span><span>${window.Store.fmtMoney(o.taxAmount)}</span></div><div class="summary-line summary-total"><span>${esc(t.total)}</span><span>${window.Store.fmtMoney(o.total)}</span></div>
        </div><div class="success-actions"><button class="btn btn-primary" data-action="track-specific" data-id="${o.id}" data-email="${esc(o.email)}">${esc(t.trackBtn)}</button><a href="#shop" class="btn btn-ghost">${esc(t.continueBtn)}</a></div>
      </div></div>`;
    }

    if (!state.cart.length) {
      return `
        <div class="page-spacer"></div>
        <div class="container main-content" style="max-width:540px;margin-top:64px;text-align:center;">
          <div class="card card-pad">
            <h2 style="margin:0 0 10px;font-weight:500;">${esc(T().cart.empty)}</h2>
            <a href="#shop" class="btn btn-primary btn-sm">${esc(t.continueBtn)}</a>
          </div>
        </div>
      `;
    }

    return `
      <div class="page-spacer"></div>
      <div class="container main-content">
        <div style="margin-top:28px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <a href="#shop" class="btn btn-ghost btn-sm">${esc(t.back)}</a>
          <span class="pill pill-cyan">${esc(t.guestPill)}</span>
        </div>
        <div class="checkout-grid">
          <form class="card card-pad" data-form="checkout" novalidate>
            <h2 style="margin:0 0 6px;font-size:21px;font-weight:500;">${esc(t.title)}</h2>
            <p style="margin:0 0 14px;font-size:13px;color:var(--text-muted);">${esc(t.sub(regionText, region.mode === 'selected'))}</p>
            <div style="margin:0 0 16px;"><button type="button" class="btn btn-ghost btn-sm" data-action="fill-demo-checkout">${esc(ux.fillDemo)}</button></div>

            <div class="field"><label>${esc(t.email)}</label><input class="${fc('email')}" type="email" name="email" data-co-field="email" aria-invalid="${Boolean(ui.checkoutErrors?.['email'])}" value="${esc(f.email)}" placeholder="${esc(T().shop.emailPh)}" required /></div>
            <div class="field"><label>${esc(t.name)}</label><input class="${fc('name')}" type="text" name="name" data-co-field="name" aria-invalid="${Boolean(ui.checkoutErrors?.['name'])}" value="${esc(f.name)}" placeholder="${esc(lang() === 'zh' ? '收件人姓名' : 'Full name')}" required /></div>
            <div class="field"><label>${esc(t.line1)}</label><input class="${fc('line1')}" type="text" name="line1" data-co-field="line1" aria-invalid="${Boolean(ui.checkoutErrors?.['line1'])}" value="${esc(f.line1)}" placeholder="${esc(lang() === 'zh' ? '街道门牌与公寓号' : 'Street address, apt or suite')}" required /></div>
            <div class="form-row-3">
              <div class="field"><label>${esc(t.city)}</label><input class="${fc('city')}" type="text" name="city" data-co-field="city" aria-invalid="${Boolean(ui.checkoutErrors?.['city'])}" value="${esc(f.city)}" placeholder="${esc(lang() === 'zh' ? '如 San Francisco' : 'San Francisco')}" required /></div>
              <div class="field"><label>${esc(t.state)}</label>
                <select class="select" name="state" data-co-field="state">
                  ${window.SOLMELA_STATES.map(([code, name]) => `<option value="${code}" ${f.state === code ? 'selected' : ''}>${code} — ${name}</option>`).join('')}
                </select>
              </div>
              <div class="field"><label>${esc(t.zip)}</label><input class="${fc('zip')}" type="text" name="zip" data-co-field="zip" aria-invalid="${Boolean(ui.checkoutErrors?.['zip'])}" value="${esc(f.zip)}" placeholder="94107" maxlength="10" required /></div>
            </div>

            ${!isAllowed?`<div class="callout callout-coral checkout-region-warning"><strong>${esc(ux.unavailableItems)}</strong><p>${esc(unavailableItems.length?ux.unavailableNamed(unavailableNames,stateStr(f.state)):t.blockedBody(regionText,region.restrictedBySku))}</p>
              ${unavailableItems.length?`<button type="button" class="btn btn-primary btn-sm" data-action="remove-restricted">${esc(ux.removeUnavailable)}</button>`:''}
            </div>`:`<div class="callout callout-cyan">${esc(t.eligible(f.state,eta,carriers))}</div>`}

            <h3 style="margin:22px 0 10px;font-size:16px;font-weight:500;">${esc(t.payTitle)}</h3>
            <div class="pay-box"><div class="payment-heading"><span>${esc(t.payMethods)}</span><span>${esc(t.paySecure)}</span></div>
              <p class="demo-payment-label">${esc(ux.demoPayment)}</p>
              <div class="form-row"><div class="field"><label for="card-number">${esc(lang()==='zh'?'银行卡号':'Card number')}</label><input id="card-number" class="${fc('cardNumber')} mono" name="cardNumber" data-co-field="cardNumber" inputmode="numeric" maxlength="23" value="${esc(f.cardNumber||'')}" placeholder="${esc(lang()==='zh'?'卡号':'Card number')}" autocomplete="cc-number" /></div><div class="field"><label for="card-expiry">${esc(lang()==='zh'?'有效期':'Expiration')}</label><input id="card-expiry" class="${fc('cardExpiry')} mono" name="cardExpiry" data-co-field="cardExpiry" inputmode="numeric" maxlength="7" value="${esc(f.cardExpiry||'')}" placeholder="MM / YY" autocomplete="cc-exp" /></div></div>
              <div class="field checkout-cvc"><label for="card-cvc">${esc(ux.cardCvc)}</label><input id="card-cvc" class="${fc('cardCvc')} mono" name="cardCvc" data-co-field="cardCvc" inputmode="numeric" maxlength="4" value="${esc(f.cardCvc||'')}" placeholder="${esc(ux.cardCvcPh)}" autocomplete="cc-csc" /></div>
              <p class="field-hint">${esc(t.payNote)} ${esc(retTxt)}</p></div>
            ${Object.keys(ui.checkoutErrors||{}).length?`<div class="checkout-errors" role="alert">${[...new Set(Object.values(ui.checkoutErrors))].map((e)=>`<div>${esc(e)}</div>`).join('')}</div>`:''}
            <button class="btn btn-primary btn-block" style="margin-top:18px;padding:13px;" type="submit" ${!isAllowed ? 'disabled' : ''}>
              ${!isAllowed ? esc(t.payDisabled(f.state)) : esc(t.payBtn(window.Store.fmtMoney(totals.total)))}
            </button>
          </form>

          <aside class="card card-pad">
            <h3 style="margin:0 0 14px;font-size:16px;font-weight:500;">${esc(t.summaryTitle)}</h3>
            ${state.cart.map((c) => `
              <div style="display:flex;gap:10px;align-items:center;margin-bottom:12px;">
                <img src="${esc(window.Store.get().products.find(product => product.id === c.productId)?.image || c.image)}" alt="" style="width:48px;height:48px;border-radius:6px;object-fit:cover;border:1px solid var(--border);" />
                <div style="flex:1;min-width:0;">
                  <button class="bag-product-link" data-action="open-pdp" data-id="${c.productId}">${esc(lang()==='zh'?(c.titleZh||c.title):c.title)}</button>
                  <div style="font-size:11.5px;color:var(--text-dim);">${esc(lang() === 'zh' ? (c.variantZh || c.variant) : c.variant)} × ${c.qty}</div>${unavailableItems.includes(c)?`<button class="summary-remove" data-action="checkout-remove" data-index="${state.cart.indexOf(c)}">${esc(ux.removeItem)}</button>`:''}
                </div>
                <span style="font-size:13px;">${window.Store.fmtMoney(c.unitPrice * c.qty)}</span>
              </div>
            `).join('')}
            <div style="border-top:1px solid var(--border);padding-top:12px;margin-top:12px;">
              <div class="summary-line"><span>${esc(T().cart.subtotal)}</span><span>${window.Store.fmtMoney(totals.subtotal)}</span></div>
              <div class="summary-line"><span>${esc(shipLabel)}</span><span>${totals.shippingFee === 0 ? T().cart.free : window.Store.fmtMoney(totals.shippingFee)}</span></div>
              <div class="summary-line"><span>${esc(t.salesTax)}</span><span>${isAllowed ? window.Store.fmtMoney(totals.taxAmount) : '—'}</span></div>
              <div class="summary-line summary-total"><span>${esc(t.total)}</span><span>${isAllowed ? window.Store.fmtMoney(totals.total) : window.Store.fmtMoney(totals.subtotal + totals.shippingFee)}</span></div>
            </div>
          </aside>
        </div>
      </div>
    `;
  }

  function formatTrackLog(msg) {
    return window.Store.fmtOrderLog(msg, lang());
  }

  function renderTrack(state) {
    const t = T().track;
    const ux = UX();
    const matched = ui.trackOrderId ? state.orders.find((o) => o.id === ui.trackOrderId) : null;
    const pillTone = (st) => ['cancelled', 'refunded', 'disputed', 'delivery_issue'].includes(st) ? 'pill-coral' : ['return_requested', 'label_error'].includes(st) ? 'pill-gold' : st === 'delivered' ? 'pill-green' : 'pill-cyan';
    const sampleIds = ['SLM-1041', 'SLM-1040', 'SLM-1039', 'SLM-1038', 'SLM-1037', 'SLM-1036', 'SLM-1035', 'SLM-1034', 'SLM-1033', 'SLM-1032'];
    const sampleOrders = sampleIds.map((id) => state.orders.find((o) => o.id === id)).filter(Boolean);
    return `
      <div class="page-spacer"></div>
      <div class="container main-content" style="max-width:740px;">
        <div style="margin:40px 0 22px;">
          <h1 style="margin:0 0 6px;font-size:28px;font-weight:500;">${esc(t.title)}</h1>
          <p style="margin:0;color:var(--text-muted);font-size:14px;">${esc(t.desc)}</p>
        </div>
        <form class="card card-pad" data-form="track-lookup" style="display:grid;grid-template-columns:1fr 1.2fr auto;gap:10px;align-items:end;">
          <div class="field" style="margin:0;"><label>${esc(t.orderNo)}</label><input class="input mono" name="id" value="${esc(ui.trackQuery.id)}" placeholder="SLM-XXXX" required /></div>
          <div class="field" style="margin:0;"><label>${esc(t.email)}</label><input class="input" type="email" name="email" value="${esc(ui.trackQuery.email)}" placeholder="${esc(T().shop.emailPh)}" required /></div>
          <button class="btn btn-primary" type="submit" style="height:42px;">${esc(t.btn)}</button>
        </form>
        <div style="display:flex;justify-content:flex-end;margin-top:8px;">
          <button type="button" class="btn btn-ghost btn-sm" data-action="fill-demo-track">${esc(ux.fillDemoTrack)}</button>
        </div>
        ${sampleOrders.length ? `
          <div class="track-samples">
            <span class="track-samples-label">${esc(lang() === 'zh' ? '快捷查看示例订单：' : 'Quick lookup examples:')}</span>
            <div class="track-sample-list">
              ${sampleOrders.map((o) => `<button type="button" class="track-sample-chip ${ui.trackOrderId === o.id ? 'active' : ''}" data-action="track-specific" data-id="${esc(o.id)}" data-email="${esc(o.email)}"><span class="mono">${esc(o.id)}</span><span>${esc(t.statuses[o.status] || o.status)}</span></button>`).join('')}
            </div>
          </div>
        ` : ''}
        ${matched ? `
          <div class="card card-pad" style="margin-top:22px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
              <div>
                <span class="mono" style="font-size:13px;color:var(--text-dim);">${esc(matched.id)}</span>
                <button class="pdp-share" data-action="copy-text" data-value="${esc(matched.id)}" aria-label="${esc(ux.copyOrder)}">${esc(ux.copyOrder)}</button>
                <h2 style="margin:4px 0 0;font-size:20px;font-weight:500;">${esc(t.statuses[matched.status] || matched.status)}</h2>
              </div>
              <span class="pill ${pillTone(matched.status)}">${esc(t.statuses[matched.status] || matched.status)}</span>
            </div>
            ${matched.shipment ? `<div class="callout callout-cyan" style="margin-top:14px;"><strong>${esc(matched.shipment.carrier)} ${esc(matched.shipment.service)}</strong> · <span class="mono">${esc(matched.shipment.trackingNo)}</span><button class="pdp-share" data-action="copy-text" data-value="${esc(matched.shipment.trackingNo)}" aria-label="${esc(ux.copyTracking)}">${esc(ux.copyTracking)}</button></div>` : ''}
            ${matched.refunds && matched.refunds.length ? `<div class="callout callout-coral" style="margin-top:12px;"><strong>${esc(lang() === 'zh' ? '退款记录' : 'Refund Summary')}</strong> · ${matched.refunds.map((r) => `${window.Store.fmtMoney(r.amount)} (<span class="mono">${esc(r.ref || '')}</span>)`).join(', ')}<div style="font-size:12px;margin-top:4px;opacity:0.88;">${esc(lang() === 'zh' ? '退款将原路退回支付卡，具体到账通常需 5–10 个工作日。' : 'Funds are returned to your original payment method within 5–10 business days.')}</div></div>` : ''}
            <div class="order-summary-block">
              <h3>${esc(ux.deliveredItems)}</h3>
              ${orderItemsHtml(matched, state)}
              <div class="success-address">
                <strong>${esc(ux.shippingTo)}</strong>
                <span>${esc(matched.shippingAddress.name)} · ${esc(matched.shippingAddress.line1)}${matched.shippingAddress.line2 ? ' ' + esc(matched.shippingAddress.line2) : ''}, ${esc(matched.shippingAddress.city)} ${esc(matched.shippingAddress.state)} ${esc(matched.shippingAddress.zip)}</span>
              </div>
            </div>
            <div class="timeline">
              ${matched.logs.map((l) => `<div class="tl-item"><div class="tl-dot"></div><div class="tl-content"><strong>${esc(formatTrackLog(l.msg))}</strong><span>${window.Store.fmtDate(l.at, lang())}</span></div></div>`).join('')}
            </div>
            ${matched.returnRequest ? `<div class="callout callout-gold track-return-note">
              <strong>${esc(ux.returnTitle)}</strong>
              <p>${esc(ux.returnNext)}</p>
              <span>${esc(window.Store.fmtReturnReason(matched.returnRequest.reason, lang()))}${((lang() === 'zh' && matched.returnRequest.detailZh) || matched.returnRequest.detail) ? ' · ' + esc((lang() === 'zh' && matched.returnRequest.detailZh) || matched.returnRequest.detail) : ''}</span>
            </div>` : ''}
            ${state.settings.returnPolicyFinalSale ? `<p class="track-final-sale">${esc(ux.finalSaleApplied)}</p>` : ''}
            <div style="border-top:1px solid var(--border);padding-top:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
              <span style="font-size:13px;color:var(--text-muted);">${esc(t.total)}: <strong style="color:#fff;">${window.Store.fmtMoney(matched.total)}</strong></span>
              <div style="display:flex;gap:8px;">
                ${['paid', 'ready_to_ship'].includes(matched.status) ? `<button class="btn btn-danger btn-xs" data-action="customer-cancel" data-id="${matched.id}">${esc(t.cancelBtn)}</button>` : ''}
                ${matched.status === 'delivered' && !state.settings.returnPolicyFinalSale ? `<button class="btn btn-ghost btn-xs" data-action="customer-return" data-id="${matched.id}">${esc(t.returnBtn)}</button>` : ''}
              </div>
            </div>
          </div>
        ` : (ui.trackNotFound ? `<div class="callout callout-coral" style="margin-top:16px;">${esc(t.notFound)}</div>` : '')}
      </div>
    `;
  }

  function renderSimplePage(kind) {
    const t = T().subPages;
    const map = {
      comic: [t.comicEyebrow, t.comicTitle, t.comicDesc, 'pill-violet'],
      events: [t.eventsEyebrow, t.eventsTitle, t.eventsDesc, 'pill-gold'],
      about: [t.aboutEyebrow, t.aboutTitle, t.aboutDesc, 'pill-cyan']
    };
    const [ey, ti, de, cls] = map[kind] || map.about;
    return `
      <div class="page-spacer"></div>
      <section class="container main-content" style="max-width:780px;padding-top:76px;text-align:center;">
        <span class="pill ${cls}" style="margin-bottom:14px;">${STAR_SVG} ${esc(ey)}</span>
        <h1 style="margin:0 0 14px;font-size:clamp(30px,4.5vw,46px);font-weight:500;">${esc(ti)}</h1>
        <p style="margin:0 auto 30px;font-size:16px;color:var(--text-muted);max-width:560px;">${esc(de)}</p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
          <a href="#app" class="btn btn-primary">${esc(T().home.card1Btn)}</a>
          <a href="#shop" class="btn btn-ghost">${esc(T().home.enterShop)}</a>
        </div>
      </section>
    `;
  }

  function renderFooter() {
    const f = T().footer;
    const isHome = ui.route === 'home' || ui.route === 'horoscope';
    return `
      <footer class="site-footer">
        <div class="footer-inner">
          <div>
            <div style="color:#fff;font-weight:600;letter-spacing:0.06em;margin-bottom:4px;">SOLMELA</div>
            <div>${esc(f.line)}</div>
          </div>
          <div class="footer-links">
            ${isHome ? `
              <button data-action="noop">${esc(f.app)}</button>
              <button data-action="noop">${esc(f.track)}</button>
              <button data-action="noop">${esc(f.shipping)}</button>
              <button data-action="noop">${esc(f.returns)}</button>
              <button data-action="noop">${esc(f.privacy)}</button>
              <button data-action="noop">${esc(f.contact)}</button>
            ` : `
              <a href="#app">${esc(f.app)}</a>
              <a href="#track">${esc(f.track)}</a>
              <button data-action="open-compliance" data-doc="shipping">${esc(f.shipping)}</button>
              <button data-action="open-compliance" data-doc="returns">${esc(f.returns)}</button>
              <button data-action="open-compliance" data-doc="privacy">${esc(f.privacy)}</button>
              <button data-action="open-compliance" data-doc="contact">${esc(f.contact)}</button>
            `}
          </div>
        </div>
      </footer>
    `;
  }

  function updateBagBadge(state) {
    const bagBtn = document.querySelector('.bag-btn');
    if (!bagBtn) return;
    const cartCount = state.cart.reduce((s, c) => s + c.qty, 0);
    let badge = bagBtn.querySelector('.bag-count');
    if (cartCount > 0) {
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'bag-count';
        bagBtn.appendChild(badge);
      }
      badge.textContent = String(cartCount);
    } else if (badge) {
      badge.remove();
    }
  }

  function updateSortDropdown() {
    const dd = document.getElementById('sort-dropdown');
    if (!dd) return;
    dd.classList.toggle('open', ui.sortOpen);
    dd.innerHTML = renderSortDropdownInner(T().shop);
  }

  function syncLangDropdown() {
    const dd = document.getElementById('lang-dropdown');
    if (!dd) return;
    dd.classList.toggle('open', Boolean(ui.langOpen));
    const btn = dd.querySelector('.lang-trigger');
    if (btn) btn.setAttribute('aria-expanded', String(Boolean(ui.langOpen)));
  }

  function updateCatalogSlot(state) {
    const slot = document.getElementById('catalog-grid-slot');
    if (!slot) { render(); return; }
    const { t, allowed, list } = getFilteredCatalog(state);
    const seg = document.getElementById('cat-seg');
    if (seg) {
      seg.querySelectorAll('button[data-cat]').forEach((b) => {
        b.classList.toggle('active', b.dataset.cat === ui.category);
      });
    }
    const cnt = document.getElementById('cat-count');
    if (cnt) cnt.textContent = t.itemsCount(list.length);
    updateSortDropdown();
    slot.innerHTML = renderCatalogPage(list, state, t);
    const miniSlot = document.getElementById('catalog-mini-pager-slot');
    if (miniSlot) miniSlot.innerHTML = renderCatalogMiniPager(list);
    syncScrollVisuals();
  }

  let lockedScrollY = 0;

  function setBodyScrollLock(locked) {
    const html = document.documentElement;
    const body = document.body;
    if (locked) {
      if (!body.classList.contains('modal-open')) {
        lockedScrollY = window.scrollY || html.scrollTop || 0;
        const sbw = window.innerWidth - html.clientWidth;
        if (sbw > 0) {
          body.style.paddingRight = `${sbw}px`;
          const hdr = document.getElementById('site-header');
          if (hdr) hdr.style.paddingRight = `${sbw}px`;
        }
        body.style.position = 'fixed';
        body.style.top = `-${lockedScrollY}px`;
        body.style.left = '0';
        body.style.right = '0';
        html.classList.add('modal-open');
        body.classList.add('modal-open');
      }
    } else if (body.classList.contains('modal-open')) {
      html.classList.remove('modal-open');
      body.classList.remove('modal-open');
      body.style.position = '';
      body.style.top = '';
      body.style.left = '';
      body.style.right = '';
      body.style.paddingRight = '';
      const hdr = document.getElementById('site-header');
      if (hdr) hdr.style.paddingRight = '';
      window.scrollTo({ top: lockedScrollY, behavior: 'instant' });
    }
  }

  function guardModalWheel(e) {
    const scroller = e.target.closest('textarea, .modal, .drawer-body');
    if (!scroller) { e.preventDefault(); return; }
    const canScroll = scroller.scrollHeight > scroller.clientHeight + 1;
    if (!canScroll) { e.preventDefault(); return; }
    const atTop = scroller.scrollTop <= 0 && e.deltaY < 0;
    const atBot = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1 && e.deltaY > 0;
    if (atTop || atBot) e.preventDefault();
  }

  const reasonLabels = { get damaged(){return UX().reasonDamaged;}, get wrong_item(){return UX().reasonWrong;}, get not_as_described(){return UX().reasonNotDescribed;}, get other(){return UX().reasonOther;} };

  function orderItemsHtml(order, state) {
    return `<div class="order-item-list">${order.items.map((item) => {
      const prod = state.products.find((x) => x.id === item.productId);
      const nm = window.Store.fmtOrderItemName(item, state.products, lang());
      const img = prod?.image || item.image || '';
      const meta = [nm.variant, `${item.qty} × ${window.Store.fmtMoney(item.unitPrice)}`].filter(Boolean).join(' · ');
      return `<div class="order-item-row"><img src="${esc(img)}" alt="" /><div><strong>${esc(nm.title)}</strong><span>${esc(meta)}</span></div><b>${window.Store.fmtMoney(item.unitPrice * item.qty)}</b></div>`;
    }).join('')}</div>`;
  }

  function queryParams(){return new URLSearchParams(location.hash.split('?')[1]||'');}

  /* Stacked compliance panel: rendered above an open PDP without unmounting it */
  function complianceDoc(state, doc) {
    const c = T().compliance;
    const st = state.settings;
    const autoShip = window.Store.formatAutoShippingPolicy(st, lang());
    const extraNote = window.Store.policyText(st, 'shippingAddendum', lang());
    const shipFull = extraNote ? `${autoShip}\n\n${extraNote}` : autoShip;
    const retBase = window.Store.policyText(st, 'returnPolicy', lang());
    const map = {
      shipping: [c.shippingTitle, shipFull],
      returns: [c.returnsTitle, st.returnPolicyFinalSale ? c.returnsFinal : c.returnsStd(retBase)],
      privacy: [c.privacyTitle, c.privacyBody],
      contact: [c.contactTitle, c.contactBody]
    };
    return map[doc] || map.shipping;
  }
  function clearSubModal(){ ui.subModal = null; subModalRoot.innerHTML = ''; lastSubModalKey = null; }
  function closeSubModal(){
    if (!ui.subModal) return;
    clearSubModal();
    requestAnimationFrame(()=>modalRoot.querySelector('.modal')?.focus({preventScroll:true}));
  }
  function renderSubModal(state) {
    const s = ui.subModal;
    const key = s ? `comp:${s.doc}:${lang()}` : null;
    if (!key) { if (subModalRoot.firstElementChild) clearSubModal(); return; }
    if (key === lastSubModalKey && subModalRoot.firstElementChild) return;
    const [title, body] = complianceDoc(state, s.doc);
    const product = ui.modal?.type === 'pdp' ? state.products.find((x) => x.id === ui.modal.id) : null;
    subModalRoot.innerHTML = `<div class="overlay" data-action="close-sub-modal-bg"><div class="modal modal-sm" role="dialog" aria-modal="true" aria-label="${esc(title)}" tabindex="-1" data-stop><div class="modal-head"><h2>${esc(title)}</h2><button class="icon-btn" data-action="close-sub-modal" aria-label="${esc(UX().closePanel)}">${X_SVG}</button></div><div class="modal-body">${product?`<button class="pdp-share sub-back-link" data-action="back-to-product">← ${esc(UX().backToProduct)} · ${esc(pTitle(product))}</button>`:''}<p style="color:var(--text-muted);font-size:14px;line-height:1.68;margin:0;white-space:pre-line;">${esc(body)}</p></div></div></div>`;
    lastSubModalKey = key;
    requestAnimationFrame(()=>subModalRoot.querySelector('.modal')?.focus({preventScroll:true}));
  }

  function openProduct(id,variantName,pushHistory=true){
    const p=window.Store.get().products.find((x)=>x.id===id);if(!p)return;
    ui.pdpVariant=variantName||p.variants?.[0]?.name||'Standard';clearSubModal();ui.pdpQty=1;ui.modal={type:'pdp',id};
    if(pushHistory)history.pushState({solmelaModal:'pdp',id},'',`#${ui.route==='catalog'?'catalog':'shop'}?item=${encodeURIComponent(id)}`);
    renderModal(window.Store.get());setBodyScrollLock(true);
    requestAnimationFrame(()=>modalRoot.querySelector('.modal')?.focus({preventScroll:true}));
  }
  function closeOverlay(fromHistory = false) {
    if (ui.subModal) { closeSubModal(); return; }
    ui.modal = null; ui.pdpVariant = null;
    if (!fromHistory && (ui.route === 'shop' || ui.route === 'catalog') && queryParams().has('item')) {
      history.pushState({ solmelaPage: true }, '', `#${ui.route}`);
    }
    renderModal(window.Store.get()); setBodyScrollLock(Boolean(ui.modal));
  }

  function renderModal(state) {
    const m = ui.modal;
    const key = !m ? null : m.type === 'pdp' ? `pdp:${m.id}` : m.type === 'compliance' ? `comp:${m.doc}` : m.type;
    if (!key) { modalRoot.innerHTML = ''; lastModalKey = null; clearSubModal(); setBodyScrollLock(false); return; }
    setBodyScrollLock(true);
    const isSame = key === lastModalKey && !!modalRoot.firstElementChild;

    if (m.type === 'cart') {
      const ct = T().cart;
      const totals = window.Store.calcCartTotals(state.cart, '94107');
      const showBar = state.cart.length > 0 && totals.hasInheritItems && totals.freeThreshold > 0;
      const pct = showBar ? Math.min(100, (totals.inheritSubtotal / totals.freeThreshold) * 100) : 100;
      const remain = Math.max(0, totals.freeThreshold - totals.inheritSubtotal);
      const totalQty = state.cart.reduce((s, c) => s + c.qty, 0);
      const progressText = totals.hasFreeOnly
        ? '✦ ' + ct.allFree
        : showBar
        ? (remain > 0 ? ct.freeRemain(window.Store.fmtMoneyClean(remain)) : '✦ ' + ct.freeUnlocked)
        : '';
      const cartShipNote = totals.customShippingTotal > 0 ? ct.customShipNote(window.Store.fmtMoney(totals.customShippingTotal)) : '';
      const cartShipText = totals.shippingFee === 0 ? ct.free : window.Store.fmtMoney(totals.shippingFee);
      const cartSig = state.cart.map((c) => { const prod = state.products.find((x) => x.id === c.productId); const avail = prod && prod.status === 'active' ? window.Store.availableOf(prod) : 0; return `${c.productId}:${c.variant}:${prod?.status || 'missing'}:${avail}`; }).join('|') + `|${lang()}|${totals.hasInheritItems ? 1 : 0}|${totals.hasFreeOnly ? 1 : 0}|${totals.freeThreshold}`;

      /* In-place update when cart drawer is already open: zero backdrop flash / slide jump */
      if (isSame) {
        const drawer = modalRoot.querySelector('.drawer');
        if (drawer) {
          const headTitle = drawer.querySelector('.drawer-head h3');
          if (headTitle) headTitle.textContent = ct.title(totalQty);
          const body = drawer.querySelector('.drawer-body');
          const prevSig = drawer.dataset.cartSig || '';
          if (body && state.cart.length && prevSig === cartSig) {
            const pText = body.querySelector('#cart-progress-text');
            const pFill = body.querySelector('#cart-progress-fill');
            if (pText) pText.textContent = progressText;
            if (pFill) pFill.style.width = `${pct}%`;
            const rows = body.querySelectorAll('.cart-item');
            state.cart.forEach((c, idx) => {
              const row = rows[idx];
              if (!row) return;
              const qv = row.querySelector('.cart-qty-val');
              const lt = row.querySelector('.cart-line-total');
              if (qv) qv.textContent = String(c.qty);
              if (lt) lt.textContent = window.Store.fmtMoney(c.unitPrice * c.qty);
              const prod = state.products.find((x) => x.id === c.productId);
              const avail = prod && prod.status === 'active' ? window.Store.availableOf(prod) : 0;
              const other = state.cart.reduce((s, it, j) => (j !== idx && it.productId === c.productId ? s + it.qty : s), 0);
              const plusBtn = row.querySelector('[data-action="cart-qty"][data-delta="1"]');
              if (plusBtn) plusBtn.disabled = c.qty >= Math.max(0, avail - other);
            });
          } else if (body) {
            const st = body.scrollTop;
            body.innerHTML = `${(showBar || totals.hasFreeOnly) && state.cart.length ? `
                <div class="callout" style="margin-top:0;">
                  <span id="cart-progress-text">${esc(progressText)}</span>
                  ${showBar ? `<div class="progress-track"><div class="progress-fill" id="cart-progress-fill" style="width:${pct}%"></div></div>` : ''}
                </div>` : ''}
              ${state.cart.length === 0 ? `<div style="text-align:center;margin-top:48px;"><p style="color:var(--text-muted);margin:0 0 16px;">${esc(ct.empty)}</p><button type="button" class="btn btn-ghost btn-sm" data-action="go-track">${esc(ct.trackBtn)}</button></div>` : state.cart.map((c, idx) => {
                const prod = state.products.find((x) => x.id === c.productId);
                const avail = prod && prod.status === 'active' ? window.Store.availableOf(prod) : 0;
                const other = state.cart.reduce((s, it, j) => (j !== idx && it.productId === c.productId ? s + it.qty : s), 0);
                const atMax = c.qty >= Math.max(0, avail - other);
                const unavail = !prod || prod.status !== 'active' || avail < c.qty;
                return `<div class="cart-item">
                  <img src="${esc(prod?.image || c.image)}" alt="" />
                  <div>
                    <button type="button" class="bag-product-link" style="font-size:14px;font-weight:500;" data-action="open-pdp" data-id="${esc(c.productId)}">${esc(lang() === 'zh' ? (c.titleZh || c.title) : c.title)}</button>
                    <div style="font-size:12px;color:var(--text-dim);margin-bottom:6px;">${esc(lang() === 'zh' ? (c.variantZh || c.variant) : c.variant)} · ${window.Store.fmtMoney(c.unitPrice)}</div>
                    ${unavail ? `<div style="font-size:11.5px;color:var(--coral);margin-bottom:6px;">${esc(lang() === 'zh' ? '该商品库存不足或已下架，请调整数量或移除' : 'Unavailable or low stock — please adjust or remove')}</div>` : ''}
                    <div style="display:flex;align-items:center;gap:10px;">
                      <div class="qty-ctrl"><button data-action="cart-qty" data-idx="${idx}" data-delta="-1" aria-label="−">−</button><span class="cart-qty-val">${c.qty}</span><button data-action="cart-qty" data-idx="${idx}" data-delta="1" aria-label="+" ${atMax ? 'disabled' : ''}>+</button></div>
                      <button style="font-size:11.5px;color:var(--text-dim);text-decoration:underline;" data-action="cart-rm" data-idx="${idx}">${esc(ct.remove)}</button>
                    </div>
                  </div>
                  <div class="cart-line-total" style="font-size:13.5px;font-weight:500;">${window.Store.fmtMoney(c.unitPrice * c.qty)}</div>
                </div>`;
              }).join('')}`;
            body.scrollTop = st;
            drawer.dataset.cartSig = cartSig;
          }
          let foot = drawer.querySelector('.drawer-foot');
          if (state.cart.length) {
            if (!foot) {
              foot = document.createElement('div');
              foot.className = 'drawer-foot';
              drawer.appendChild(foot);
            }
            const subEl = foot.querySelector('#cart-subtotal');
            const shipEl = foot.querySelector('#cart-ship-fee');
            const noteEl = foot.querySelector('#cart-ship-note');
            if (subEl && shipEl) {
              subEl.textContent = window.Store.fmtMoney(totals.subtotal);
              shipEl.textContent = cartShipText;
              if (noteEl) noteEl.textContent = cartShipNote;
              else if (cartShipNote) shipEl.closest('.summary-line')?.insertAdjacentHTML('afterend', `<div id="cart-ship-note" style="font-size:11px;color:var(--text-dim);margin:-2px 0 4px;">${esc(cartShipNote)}</div>`);
            } else {
              foot.innerHTML = `
                <div class="summary-line"><span>${esc(ct.subtotal)}</span><span id="cart-subtotal" style="color:#fff;font-weight:500;">${window.Store.fmtMoney(totals.subtotal)}</span></div>
                <div class="summary-line" style="font-size:12px;"><span>${esc(state.settings.shippingLineLabel)}</span><span id="cart-ship-fee">${esc(cartShipText)}</span></div>
                ${cartShipNote ? `<div id="cart-ship-note" style="font-size:11px;color:var(--text-dim);margin:-2px 0 4px;">${esc(cartShipNote)}</div>` : ''}
                <button class="btn btn-primary btn-block" style="margin-top:12px;padding:12px;" data-action="go-checkout">${esc(ct.checkoutBtn)}</button>
                <div class="cart-track-row">${esc(ct.trackHint)}<button type="button" class="cart-track-link" data-action="go-track">${esc(ct.trackBtn)}</button></div>`;
            }
          } else if (foot) {
            foot.remove();
          }
          return;
        }
      }

      lastModalKey = key;
      modalRoot.innerHTML = `
        <div class="overlay overlay-drawer" data-action="close-modal-bg">
          <div class="drawer" role="dialog" data-cart-sig="${esc(cartSig)}">
            <div class="drawer-head"><h3>${esc(ct.title(totalQty))}</h3><button class="icon-btn" data-action="close-modal">${X_SVG}</button></div>
            <div class="drawer-body">
              ${(showBar || totals.hasFreeOnly) && state.cart.length ? `
                <div class="callout" style="margin-top:0;">
                  <span id="cart-progress-text">${esc(progressText)}</span>
                  ${showBar ? `<div class="progress-track"><div class="progress-fill" id="cart-progress-fill" style="width:${pct}%"></div></div>` : ''}
                </div>` : ''}
              ${state.cart.length === 0 ? `<div style="text-align:center;margin-top:48px;"><p style="color:var(--text-muted);margin:0 0 16px;">${esc(ct.empty)}</p><button type="button" class="btn btn-ghost btn-sm" data-action="go-track">${esc(ct.trackBtn)}</button></div>` : state.cart.map((c, idx) => {
                const prod = state.products.find((x) => x.id === c.productId);
                const avail = prod && prod.status === 'active' ? window.Store.availableOf(prod) : 0;
                const other = state.cart.reduce((s, it, j) => (j !== idx && it.productId === c.productId ? s + it.qty : s), 0);
                const atMax = c.qty >= Math.max(0, avail - other);
                const unavail = !prod || prod.status !== 'active' || avail < c.qty;
                return `<div class="cart-item">
                  <img src="${esc(prod?.image || c.image)}" alt="" />
                  <div>
                    <button type="button" class="bag-product-link" style="font-size:14px;font-weight:500;" data-action="open-pdp" data-id="${esc(c.productId)}">${esc(lang() === 'zh' ? (c.titleZh || c.title) : c.title)}</button>
                    <div style="font-size:12px;color:var(--text-dim);margin-bottom:6px;">${esc(lang() === 'zh' ? (c.variantZh || c.variant) : c.variant)} · ${window.Store.fmtMoney(c.unitPrice)}</div>
                    ${unavail ? `<div style="font-size:11.5px;color:var(--coral);margin-bottom:6px;">${esc(lang() === 'zh' ? '该商品库存不足或已下架，请调整数量或移除' : 'Unavailable or low stock — please adjust or remove')}</div>` : ''}
                    <div style="display:flex;align-items:center;gap:10px;">
                      <div class="qty-ctrl"><button data-action="cart-qty" data-idx="${idx}" data-delta="-1" aria-label="−">−</button><span class="cart-qty-val">${c.qty}</span><button data-action="cart-qty" data-idx="${idx}" data-delta="1" aria-label="+" ${atMax ? 'disabled' : ''}>+</button></div>
                      <button style="font-size:11.5px;color:var(--text-dim);text-decoration:underline;" data-action="cart-rm" data-idx="${idx}">${esc(ct.remove)}</button>
                    </div>
                  </div>
                  <div class="cart-line-total" style="font-size:13.5px;font-weight:500;">${window.Store.fmtMoney(c.unitPrice * c.qty)}</div>
                </div>`;
              }).join('')}
            </div>
            ${state.cart.length ? `
              <div class="drawer-foot">
                <div class="summary-line"><span>${esc(ct.subtotal)}</span><span id="cart-subtotal" style="color:#fff;font-weight:500;">${window.Store.fmtMoney(totals.subtotal)}</span></div>
                <div class="summary-line" style="font-size:12px;"><span>${esc(state.settings.shippingLineLabel)}</span><span id="cart-ship-fee">${esc(cartShipText)}</span></div>
                ${cartShipNote ? `<div id="cart-ship-note" style="font-size:11px;color:var(--text-dim);margin:-2px 0 4px;">${esc(cartShipNote)}</div>` : ''}
                <button class="btn btn-primary btn-block" style="margin-top:12px;padding:12px;" data-action="go-checkout">${esc(ct.checkoutBtn)}</button>
                <div class="cart-track-row">${esc(ct.trackHint)}<button type="button" class="cart-track-link" data-action="go-track">${esc(ct.trackBtn)}</button></div>
              </div>` : ''}
          </div>
        </div>`;
    } else if (m.type === 'pdp') {
      const p = state.products.find((x) => x.id === m.id);
      if (!p || p.status !== 'active') { ui.modal = null; modalRoot.innerHTML = ''; lastModalKey = null; clearSubModal(); setBodyScrollLock(false); return; }
      const pt = T().pdp;
      const vName = ui.pdpVariant || (p.variants && p.variants[0]?.name) || 'Standard';
      const vObj = (p.variants || []).find((v) => v.name === vName) || { name: vName, nameZh: vName, delta: 0 };
      const price = Number(p.priceUsd) + Number(vObj.delta || 0);
      const avail = window.Store.availableOf(p);
      const oos = avail <= 0;
      const pdpQty = Math.max(1, Math.min(avail > 0 ? avail : 1, ui.pdpQty || 1));
      const pdpTotal = price * pdpQty;
      const unitNote = pdpQty > 1 ? `${window.Store.fmtMoney(price)} × ${pdpQty}` : '';
      const sm = window.Store.skuShippingMeta(p, state.settings, lang());

      /* In-place variant/qty update: keeps modal, backdrop & product image untouched.
         Any cross-tab change to image / extraImages / prop65 / stock / price / shipping / locales forces a full re-render. */
      const pdpSig = [p.image, JSON.stringify(p.extraImages || []), p.prop65 ? 1 : 0, state.settings.prop65Enabled ? 1 : 0, p.status, p.onHand, p.reserved, p.priceUsd, p.dispatchMode, JSON.stringify(p.dispatchDays || []), p.shippingRule, p.customShippingUsd, p.regionOverride, JSON.stringify(p.allowedStates || []), lang(), JSON.stringify(p.locales)].join('|');
      if (isSame && modalRoot.dataset.pdpLang === lang() && modalRoot.dataset.pdpSig === pdpSig) {
        const modal = modalRoot.querySelector('.modal');
        if (modal) {
          const priceEl = modal.querySelector('.pdp-price');
          if (priceEl) priceEl.textContent = window.Store.fmtMoney(pdpTotal);
          const unitEl = modal.querySelector('.pdp-unit');
          if (unitEl) unitEl.textContent = unitNote;
          const qtyEl = modal.querySelector('#pdp-qty');
          if (qtyEl) qtyEl.textContent = String(pdpQty);
          modal.querySelectorAll('.variant-btn').forEach((vb) => {
            vb.classList.toggle('active', vb.dataset.variant === vName);
          });
          const addBtn = modal.querySelector('[data-action="pdp-add"]');
          if (addBtn) {
            addBtn.dataset.variant = vName;
            addBtn.textContent = `${T().shop.addToBag} — ${window.Store.fmtMoney(pdpTotal)}`;
          }
          modal.querySelectorAll('[data-action="pdp-qty"]').forEach((qb) => {
            const delta = Number(qb.dataset.delta);
            qb.disabled = oos || (delta < 0 ? pdpQty <= 1 : pdpQty >= avail);
          });
          return;
        }
      }

      lastModalKey = key;
      modalRoot.dataset.pdpLang = lang();
      modalRoot.dataset.pdpSig = pdpSig;
      modalRoot.innerHTML = `
        <div class="overlay${isSame ? ' no-anim' : ''}" data-action="close-modal-bg">
          <div class="modal${isSame ? ' no-anim' : ''}" role="dialog" aria-modal="true" aria-label="${esc(pTitle(p))}" tabindex="-1" data-stop>
            <div class="modal-head"><span class="pill pill-cyan">${esc(catLabel(p.category))}</span><button class="icon-btn" data-action="close-modal">${X_SVG}</button></div>
            <div class="modal-body">
              <div class="pdp-grid">
                <div class="pdp-gallery">
                  <div class="pdp-img"><img src="${esc(p.image)}" alt="${esc(pTitle(p))}" onerror="this.src=window.SVG_FALLBACK('${esc(pTitle(p))}')" /></div>
                  ${p.extraImages?.length ? `<div class="photo-strip">
                    ${[p.image, ...p.extraImages].map((src,i) => `<button type="button" data-action="show-photo" aria-pressed="${i === 0}" aria-label="${lang() === 'zh' ? '查看图片' : 'View photo'} ${i+1} / ${p.extraImages.length+1}"><img src="${esc(src)}" alt=""></button>`).join('')}
                  </div>` : ''}
                </div>
                <div>
                  <div class="pdp-title-row">
                    <h2 class="pdp-title">${esc(pTitle(p))}</h2>
                    <button type="button" class="pdp-share-icon" data-action="share-product" data-id="${p.id}" aria-label="${esc(UX().share)}" title="${esc(UX().share)}">${SHARE_SVG}</button>
                  </div>
                  <div class="pdp-price-row"><div class="pdp-price" style="font-size:20px;color:var(--cyan);font-weight:500;">${window.Store.fmtMoney(pdpTotal)}</div><span class="pdp-unit">${esc(unitNote)}</span></div>
                  <p style="font-size:14px;color:var(--text-muted);margin:0 0 18px;">${esc(pDesc(p))}</p>
                  ${(p.variants || []).length > 1 ? `
                    <div style="font-size:12px;color:var(--text-dim);">${esc(pt.variant)}</div>
                    <div class="variant-row">
                      ${p.variants.map((v) => `<button class="variant-btn ${v.name === vName ? 'active' : ''}" data-action="set-pdp-variant" data-variant="${esc(v.name)}">${esc(vLabel(v))}${v.delta ? ` (${v.delta > 0 ? '+' : '−'}${window.Store.fmtMoney(Math.abs(v.delta))})` : ''}</button>`).join('')}
                    </div>` : ''}
                  <div class="pdp-purchase-row"><div class="pdp-quantity"><span>${esc(UX().quantity)}</span><div class="qty-ctrl"><button data-action="pdp-qty" data-delta="-1" ${(ui.pdpQty||1)<=1||oos?'disabled':''} aria-label="−">−</button><span id="pdp-qty">${Math.min(ui.pdpQty||1,Math.max(1,avail))}</span><button data-action="pdp-qty" data-delta="1" ${(ui.pdpQty||1)>=avail||oos?'disabled':''} aria-label="+">+</button></div></div></div>
                  <div class="pdp-status-row">
                    <span class="pdp-dot ${oos ? 'is-oos' : avail <= 5 ? 'is-low' : 'is-ok'}"></span>
                    <span>${oos ? esc(T().shop.outOfStock) : avail <= 5 ? esc(T().shop.lowStock(avail)) : esc(pt.inStock(avail))}</span>
                    <span class="pdp-sep">·</span>
                    <span>${esc(sm.leadTime)}</span>
                    <span class="pdp-sep">·</span>
                    <span style="color:var(--text-dim);">${esc(p.weightOz)} oz · ${esc(window.Store.fmtDimensions(p.dimensions, lang()))}</span>
                  </div>
                  ${oos ? `
                    <button class="btn btn-ghost btn-block" style="padding:13px;margin-bottom:14px;" disabled>${esc(T().shop.outOfStock)}</button>` : `
                    <button class="btn btn-primary btn-block" style="padding:13px;margin-bottom:14px;" data-action="pdp-add" data-id="${p.id}" data-variant="${esc(vName)}">${esc(T().shop.addToBag)} — ${window.Store.fmtMoney(pdpTotal)}</button>`}
                  <div class="pdp-spec-table">
                    <div class="pdp-spec-row">
                      <span class="pdp-spec-label">${esc(pt.rowShipping)}</span>
                      <div class="pdp-spec-val">
                        <span class="${sm.rule === 'free' ? 'pdp-val-free' : ''}">${esc(sm.rateSummary)}</span>
                        ${sm.note ? `<div class="pdp-spec-sub">${esc(sm.note)}</div>` : ''}<button type="button" class="pdp-inline-link" data-action="open-compliance" data-doc="shipping">${esc(pt.detailsLink)}</button>
                      </div>
                    </div>
                    <div class="pdp-spec-row">
                      <span class="pdp-spec-label">${esc(pt.rowDelivery)}</span>
                      <div class="pdp-spec-val">
                        <span>${esc(sm.deliverySummary)}</span>
                        <button type="button" class="pdp-inline-link" data-action="open-compliance" data-doc="shipping">${esc(pt.detailsLink)}</button>
                      </div>
                    </div>
                    <div class="pdp-spec-row">
                      <span class="pdp-spec-label">${esc(pt.rowReturns)}</span>
                      <div class="pdp-spec-val">
                        <span>${esc(state.settings.returnPolicyFinalSale ? pt.finalSale : window.Store.policyText(state.settings, 'returnPolicy', lang()))}</span>
                        <button type="button" class="pdp-inline-link" data-action="open-compliance" data-doc="returns">${esc(pt.detailsLink)}</button>
                      </div>
                    </div>
                  </div>
                  ${p.prop65 && state.settings.prop65Enabled ? `
                    <div class="pdp-meta-notes">
                      <details class="pdp-notice">
                        <summary>${esc(pt.prop65Title)} ${CHEV_SVG}</summary>
                        <p>${esc(window.Store.policyText(state.settings, 'safetyNotice', lang()))}</p>
                      </details>
                    </div>` : ''}
                </div>
              </div>
            </div>
          </div>
        </div>`;
    } else if(m.type==='confirm_cancel'||m.type==='return_request'){
      const ux=UX(),isCancel=m.type==='confirm_cancel';lastModalKey=key;
      modalRoot.innerHTML=`<div class="overlay" data-action="close-modal-bg"><div class="modal modal-sm" role="dialog" aria-modal="true" tabindex="-1" data-stop><div class="modal-head"><h2>${esc(isCancel?ux.cancelTitle:ux.returnTitle)}</h2><button class="icon-btn" data-action="close-modal">${X_SVG}</button></div><div class="modal-body">${isCancel?`<p class="confirm-copy">${esc(ux.cancelBody)}</p><div class="confirm-actions"><button class="btn btn-ghost" data-action="close-modal">${esc(ux.keepOrder)}</button><button class="btn btn-primary" data-action="confirm-cancel" data-id="${m.orderId}">${esc(ux.confirmCancel)}</button></div>`:`<div class="form-field"><label for="return-reason">${esc(ux.returnReason)}</label><select id="return-reason" class="input"><option value="damaged">${esc(ux.reasonDamaged)}</option><option value="wrong_item">${esc(ux.reasonWrong)}</option><option value="not_as_described">${esc(ux.reasonNotDescribed)}</option><option value="other">${esc(ux.reasonOther)}</option></select></div><div class="form-field"><label for="return-detail">${esc(ux.returnDetail)}</label><textarea id="return-detail" class="input" maxlength="500" placeholder="${esc(ux.returnDetailPh)}"></textarea></div><p class="return-next">${esc(ux.returnNext)}</p><button class="btn btn-primary btn-block" data-action="submit-return" data-id="${m.orderId}">${esc(ux.submitReturn)}</button>`}</div></div></div>`;
    } else if (m.type === 'compliance') {
      const [title, body] = complianceDoc(state, m.doc);
      lastModalKey = key;
      modalRoot.innerHTML = `<div class="overlay${isSame ? ' no-anim' : ''}" data-action="close-modal-bg"><div class="modal modal-sm${isSame ? ' no-anim' : ''}" role="dialog" aria-modal="true" tabindex="-1" data-stop><div class="modal-head"><h2>${esc(title)}</h2><button class="icon-btn" data-action="close-modal">${X_SVG}</button></div><div class="modal-body"><p style="color:var(--text-muted);font-size:14px;line-height:1.68;margin:0;white-space:pre-line;">${esc(body)}</p></div></div></div>`;
    }
    renderSubModal(state);
  }

  function syncHeaderOffsets() {
    const hdr = document.getElementById('site-header');
    const ann = document.querySelector('.shop-announce');
    const hdrH = hdr ? Math.ceil(hdr.getBoundingClientRect().height) : 68;
    const annH = ann ? Math.ceil(ann.getBoundingClientRect().height) : 0;
    document.documentElement.style.setProperty('--hdr-h', `${hdrH}px`);
    document.documentElement.style.setProperty('--hero-offset', `${hdrH + annH}px`);
  }

  function syncScrollVisuals() {
    if (document.body.classList.contains('modal-open')) return;
    const hdr = document.getElementById('site-header');
    if (hdr && (ui.route === 'home' || ui.route === 'horoscope')) {
      hdr.classList.toggle('scrolled', window.scrollY > 36);
    }
    const cue = document.getElementById('hero-scroll-cue');
    if (cue) {
      cue.classList.toggle('is-scrolled', window.scrollY > 48);
    }
    const veil = document.getElementById('catalog-sticky-veil');
    const controls = document.querySelector('.catalog-controls');
    if (veil && controls && hdr) {
      const stuck = controls.getBoundingClientRect().top <= hdr.getBoundingClientRect().bottom + 12;
      veil.classList.toggle('is-stuck', stuck);
    }
    const cat = document.getElementById('catalog-anchor');
    if (cat) {
      const rect = cat.getBoundingClientRect();
      const shouldReveal = rect.top < window.innerHeight * 0.94 || window.scrollY > 120;
      cat.classList.toggle('catalog-pre', !shouldReveal);
    }
  }

  function calcPageSig(state) {
    const s = state.settings;
    const colsSig = (state.collections || []).map((c) => `${c.key}:${c.autoBackfill ? 1 : 0}:${(c.productIds || []).join(',')}`).join(';');
    const ordersSig = state.orders.map((o) => [o.id, o.status, (o.logs || []).length, o.shipment?.trackingNo || '', (o.refunds || []).length, o.returnRequest?.reason || ''].join(':')).join(';');
    return `${lang()}|${ui.route}|${colsSig}|${(s.enabledLocales || []).join(',')}|${s.shippingRegionMode}|${(s.allowedStates || []).join(',')}|${s.shippingLineLabel}|${s.flatShippingUsd}|${s.freeShippingEnabled}|${s.freeShippingOverUsd}|${(s.dispatchDays || []).join('-')}|${(s.transitDays || []).join('-')}|${(s.carriers || []).join(',')}|${JSON.stringify(s.policyLocales)}|${s.returnPolicyFinalSale}|${s.prop65Enabled}|${JSON.stringify(state.products.map((p) => [p.id, p.status, p.priceUsd, p.onHand, p.reserved, p.image, p.extraImages || [], p.prop65, p.locales, p.dispatchMode, p.dispatchDays, p.shippingRule, p.customShippingUsd, p.regionOverride, p.allowedStates]))}|${ordersSig}`;
  }

  function render() {
    const state = window.Store.get();
    lastPageSig = calcPageSig(state);
    document.documentElement.lang = lang() === 'zh' ? 'zh-Hans' : 'en';
    let body = '';
    if (ui.route === 'app') body = renderAppPage();
    else if (ui.route === 'shop') body = renderShopLive(state);
    else if (ui.route === 'catalog') body = renderCatalogRoute(state);
    else if (ui.route === 'checkout') body = renderCheckout(state);
    else if (ui.route === 'track') body = renderTrack(state);
    else if (['comic', 'events', 'about'].includes(ui.route)) body = renderSimplePage(ui.route);
    else body = renderHome();
    unmountOrbit();
    appRoot.innerHTML = renderHeader(state) + `<main style="flex:1;">${body}</main>` + renderFooter();
    if (window.Celestial) {
      const heroEl = document.getElementById('shop-nebula-hero') || document.getElementById('catalog-celestial-host');
      if (heroEl) window.Celestial.mount(heroEl);
      else window.Celestial.unmount();
    }
    if (ui.route === 'shop') mountOrbit();
    if((ui.route==='shop'||ui.route==='catalog')&&queryParams().has('item')){const id=queryParams().get('item'),prod=state.products.find((x)=>x.id===id),active=prod&&prod.status==='active';if(active&&ui.modal?.id!==id){ui.modal={type:'pdp',id,variantName:prod.variants[0]?.name};ui.pdpQty=1;}else if(prod&&!active&&ui.modal?.type==='pdp'&&ui.modal.id===id)ui.modal=null;}
    renderModal(state);
    syncHeaderOffsets();
    syncScrollVisuals();
  }

  function onStoreChange(state) {
    if (suppressNextStoreRender) {
      suppressNextStoreRender = false;
      return;
    }
    const sig = calcPageSig(state);
    if (sig === lastPageSig && ui.route !== 'checkout' && appRoot.firstElementChild) {
      updateBagBadge(state);
      renderModal(state);
      return;
    }
    render();
  }

  window.addEventListener('scroll', syncScrollVisuals, { passive: true });
  window.addEventListener('resize', () => { syncHeaderOffsets(); syncScrollVisuals(); }, { passive: true });
  modalRoot.addEventListener('wheel', guardModalWheel, { passive: false });
  modalRoot.addEventListener('touchmove', (e) => {
    if (!e.target.closest('textarea, .modal, .drawer-body')) e.preventDefault();
  }, { passive: false });
  subModalRoot.addEventListener('wheel', guardModalWheel, { passive: false });
  subModalRoot.addEventListener('touchmove', (e) => {
    if (!e.target.closest('textarea, .modal, .drawer-body')) e.preventDefault();
  }, { passive: false });

  function handleLocationChange(){
    const previousRoute=ui.route;parseHash();ui.moreOpen=false;ui.sortOpen=false;clearSubModal();
    const item=queryParams().get('item');
    if ((ui.route === 'shop' || ui.route === 'catalog') && item) {
      const prod = window.Store.get().products.find((x) => x.id === item);
      ui.modal = prod && prod.status === 'active' ? { type: 'pdp', id: item } : null;
      ui.pdpVariant = prod?.variants?.[0]?.name || 'Standard';
      ui.pdpQty = 1;
    } else ui.modal = null;
    render();if(previousRoute!==ui.route)window.scrollTo(0,0);
  }
  window.addEventListener('hashchange',handleLocationChange);
  window.addEventListener('popstate',handleLocationChange);
  document.addEventListener('keydown',(e)=>{
    if(e.key==='Escape'&&(ui.subModal||ui.modal)){e.preventDefault();if(ui.subModal)closeSubModal();else closeOverlay();return;}
    if(e.key==='Tab'&&(ui.subModal||ui.modal)){
      const root=ui.subModal?subModalRoot:modalRoot;
      const focusable=[...root.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select,textarea,[tabindex="0"]')].filter((x)=>x.offsetParent!==null);
      if(focusable.length){const first=focusable[0],last=focusable[focusable.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}
    }
    if(e.key==='Enter'&&e.target.matches('[role="button"][data-action="open-pdp"]')){e.preventDefault();e.target.click();return;}
    if(e.key==='Escape'&&(ui.sortOpen||ui.moreOpen||ui.langOpen)){const wasLang=ui.langOpen;ui.sortOpen=false;ui.moreOpen=false;ui.langOpen=false;updateSortDropdown();syncLangDropdown();const m=document.getElementById('nav-more-menu');if(m)m.innerHTML=renderMoreMenu();if(wasLang)document.getElementById('lang-select')?.focus();}
  });
  document.addEventListener('click',(e)=>{
    if(e.target.closest('[data-stop]'))e.stopPropagation();
  });

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) {
      if (ui.langOpen && !e.target.closest('#lang-dropdown')) {
        ui.langOpen = false;
        syncLangDropdown();
      }
      if (ui.sortOpen && !e.target.closest('.sort-dropdown')) {
        ui.sortOpen = false;
        updateSortDropdown();
      }
      if (ui.moreOpen && !e.target.closest('.nav-links')) {
        ui.moreOpen = false;
        render();
      }
      return;
    }
    const act = btn.dataset.action;
    if (act === 'noop') { e.preventDefault(); return; }
    if (act === 'close-modal-bg' && e.target !== btn) return;
    if (act === 'close-sub-modal-bg' && e.target !== btn) return;
    if(act==='close-sub-modal'||act==='close-sub-modal-bg'||act==='back-to-product'){closeSubModal();return;}
    if(act==='close-modal'||act==='close-modal-bg'){closeOverlay();return;}

    if (act === 'toggle-lang') { ui.langOpen = !ui.langOpen; ui.sortOpen = false; ui.moreOpen = false; syncLangDropdown(); updateSortDropdown(); }
    else if (act === 'pick-lang') { const next = btn.dataset.lang; ui.langOpen = false; syncLangDropdown(); if (next && next !== lang()) window.Store.setLang(next); }
    else if (act === 'toggle-more') { ui.moreOpen = !ui.moreOpen; ui.sortOpen = false; ui.langOpen = false; render(); }
    else if (act === 'toggle-sort') { ui.sortOpen = !ui.sortOpen; ui.moreOpen = false; ui.langOpen = false; syncLangDropdown(); updateSortDropdown(); }
    else if (act === 'catalog-page') {
      ui.catalogPage = Number(btn.dataset.page);
      updateCatalogSlot(window.Store.get());
      document.querySelector('[data-page-status]')?.focus({ preventScroll: true });
      scrollToCatalogGrid();
    }
    else if (act === 'pick-sort') { ui.sort = btn.dataset.sort; ui.catalogPage = 1; ui.sortOpen = false; updateCatalogSlot(window.Store.get()); }
    else if (act === 'scroll-catalog') { document.getElementById('catalog-anchor')?.scrollIntoView({ behavior: 'smooth' }); }
    else if (act === 'set-cat') { ui.category = btn.dataset.cat; ui.catalogPage = 1; ui.sortOpen = false; updateCatalogSlot(window.Store.get()); }
    else if (act === 'open-cart') { ui.modal = { type: 'cart' }; renderModal(window.Store.get()); }
    else if (act === 'show-photo') {
      const gallery = btn.closest('.pdp-gallery');
      const main = gallery.querySelector('.pdp-img img');
      main.src = btn.querySelector('img').src;
      gallery.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === btn)));
    }
    else if(act==='open-pdp'){openProduct(btn.dataset.id,btn.dataset.variant||null);}
    else if(act==='quick-add'){
      const prod=window.Store.get().products.find((x)=>x.id===btn.dataset.id);if(!prod)return;
      const res=window.Store.addToCart(prod.id,prod.variants?.[0]?.name||'Standard',1);
      toast(res.ok?`${pTitle(prod)} · ${UX().quickAdded}`:T().toasts.errLimit(window.Store.availableOf(prod)),!res.ok);
    }
    else if(act==='clear-search'){ui.search='';ui.inStockOnly=false;ui.catalogPage=1;render();}
    else if(act==='share-product'){
      const prod=window.Store.get().products.find((x)=>x.id===btn.dataset.id),url=new URL(`#${ui.route==='catalog'?'catalog':'shop'}?item=${encodeURIComponent(btn.dataset.id)}`,location.href).href;
      if(navigator.share)navigator.share({title:pTitle(prod),url}).catch(()=>{});else copyText(url,UX().copied);
    }
    else if(act==='copy-text'){copyText(btn.dataset.value,UX().copied);}
    else if(act==='pdp-qty'){
      const prod=window.Store.get().products.find((x)=>x.id===ui.modal?.id),max=prod?window.Store.availableOf(prod):1;
      ui.pdpQty=Math.max(1,Math.min(max,(ui.pdpQty||1)+Number(btn.dataset.delta)));renderModal(window.Store.get());
      requestAnimationFrame(()=>document.querySelector(`[data-action="pdp-qty"][data-delta="${btn.dataset.delta}"]`)?.focus());
    }
    else if(act==='set-pdp-variant'){ui.pdpVariant=btn.dataset.variant;ui.pdpQty=1;renderModal(window.Store.get());}
    else if (act === 'pdp-add') {
      suppressNextStoreRender = true;
      const res=window.Store.addToCart(btn.dataset.id,btn.dataset.variant,ui.pdpQty||1);
      suppressNextStoreRender = false;
      if (!res.ok) {
        const tm = T().toasts;
        toast(res.key === 'errLimit' ? tm.errLimit(res.avail) : tm[res.key], true);
        return;
      }
      const st=window.Store.get();updateBagBadge(st);renderModal(st);toast(UX().addedKeepBrowsing);
    }
    else if (act === 'cart-qty') {
      const idx = Number(btn.dataset.idx);
      const it = window.Store.get().cart[idx];
      if (it) window.Store.updateCartQty(idx, it.qty + Number(btn.dataset.delta));
    }
    else if (act === 'cart-rm') { window.Store.removeCartItem(Number(btn.dataset.idx)); }
    else if (act === 'go-checkout') { ui.modal = null; ui.lastOrder = null; if (location.hash === '#checkout') render(); else go('checkout'); }
    else if (act === 'go-track') { ui.modal = null; if (location.hash === '#track') renderModal(window.Store.get()); else go('track'); }
    else if (act === 'switch-co-allowed') {
      const target = btn.dataset.state || 'CA';
      const sample = (window.SOLMELA_SAMPLE_ADDR && window.SOLMELA_SAMPLE_ADDR[target]) || { city: '', zip: '' };
      ui.checkoutForm.state = target;
      ui.checkoutForm.city = sample.city;
      ui.checkoutForm.zip = sample.zip;
      render();
    }
    else if(act==='remove-restricted'){window.Store.removeRestrictedCartItems(ui.checkoutForm.state);render();toast(UX().removedUnavailable);}
    else if(act==='checkout-remove'){window.Store.removeCartItem(Number(btn.dataset.index));render();}
    else if(act==='open-compliance'){
      ui.moreOpen=false;
      if(ui.modal){ ui.subModal={type:'compliance',doc:btn.dataset.doc}; renderSubModal(window.Store.get()); }
      else { ui.modal={type:'compliance',doc:btn.dataset.doc}; renderModal(window.Store.get()); }
    }
    else if (act === 'track-specific') {
      ui.trackQuery = { id: btn.dataset.id, email: btn.dataset.email };
      ui.trackOrderId = btn.dataset.id;
      ui.trackNotFound = false;
      const targetHash = `#track?order=${encodeURIComponent(btn.dataset.id)}`;
      if (ui.route === 'track') {
        history.replaceState({ solmelaTrack: btn.dataset.id }, '', targetHash);
        render();
      } else {
        location.hash = targetHash;
      }
    }
    else if (act === 'fill-demo-checkout') {
      const s = window.Store.get();
      const region = window.Store.effectiveCartRegion(s.cart, s.settings);
      const target = window.Store.isStateAllowed(region, ui.checkoutForm.state) ? ui.checkoutForm.state : (firstAllowedState(region) || 'CA');
      const addr = (window.SOLMELA_SAMPLE_ADDR && window.SOLMELA_SAMPLE_ADDR[target]) || { city: 'San Francisco', zip: '94107' };
      Object.assign(ui.checkoutForm, { email: 'ava.chen@example.com', name: 'Ava Chen', line1: '660 Market St, Apt 4', city: addr.city, state: target, zip: addr.zip, cardNumber: '4242 4242 4242 4242', cardExpiry: '12 / 29', cardCvc: '123' });
      ui.checkoutErrors = {};
      render();
      toast(UX().fillDemoDone);
    }
    else if (act === 'fill-demo-track') {
      const s = window.Store.get();
      const sample = s.orders.find((o) => o.id === 'SLM-1041') || s.orders[0];
      if (sample) { ui.trackQuery = { id: sample.id, email: sample.email }; render(); toast(UX().fillDemoTrackDone); }
    }
    else if(act==='customer-cancel'){ui.modal={type:'confirm_cancel',orderId:btn.dataset.id};renderModal(window.Store.get());}
    else if(act==='confirm-cancel'){const r=window.Store.requestOrderCancel(btn.dataset.id,ui.trackQuery.email);ui.modal=null;render();toast(r.ok?UX().cancelDone:UX().requestFailed,!r.ok);}
    else if(act==='customer-return'){ui.modal={type:'return_request',orderId:btn.dataset.id};renderModal(window.Store.get());}
    else if(act==='submit-return'){const r=window.Store.requestOrderReturn(btn.dataset.id,ui.trackQuery.email,document.getElementById('return-reason')?.value,document.getElementById('return-detail')?.value);ui.modal=null;render();toast(r.ok?UX().returnDone:UX().requestFailed,!r.ok);}
    else if (act === 'toast') { toast(btn.dataset.msg); }
  });

  async function copyText(text,message){try{await navigator.clipboard.writeText(text);toast(message);}catch(e){const input=document.createElement('textarea');input.value=text;document.body.appendChild(input);input.select();document.execCommand('copy');input.remove();toast(message);}}

  document.addEventListener('change',(e)=>{
    const el=e.target;
    if(el.id==='stock-only'){ui.inStockOnly=el.checked;ui.catalogPage=1;updateCatalogSlot(window.Store.get());return;}
    if (el.dataset.coField) {
      ui.checkoutForm[el.dataset.coField] = el.value;
      delete ui.checkoutErrors[el.dataset.coField];
      if(el.dataset.coField==='state'||el.dataset.coField==='zip')render();
    }
  });
  document.addEventListener('input',(e)=>{
    const el=e.target;
    if(el.id==='catalog-search'){ui.search=el.value;ui.catalogPage=1;updateCatalogSlot(window.Store.get());return;}
    if(el.dataset.coField==='cardNumber'){const digits=el.value.replace(/\D/g,'').slice(0,19);el.value=digits.replace(/(.{4})/g,'$1 ').trim();}
    if(el.dataset.coField==='cardExpiry'){const digits=el.value.replace(/\D/g,'').slice(0,4);el.value=digits.length>2?digits.slice(0,2)+' / '+digits.slice(2):digits;}
    if(el.dataset.coField==='cardCvc')el.value=el.value.replace(/\D/g,'').slice(0,4);
    if(el.dataset.coField&&el.dataset.coField!=='state'&&el.dataset.coField!=='zip'){ui.checkoutForm[el.dataset.coField]=el.value;delete ui.checkoutErrors[el.dataset.coField];}
  });

  document.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    const type = form.dataset.form;
    const fd = new FormData(form);
    if (type === 'checkout') {
      const address = { name: String(fd.get('name') || '').trim(), line1: String(fd.get('line1') || '').trim(), city: String(fd.get('city') || '').trim(), state: String(fd.get('state') || 'CA'), zip: String(fd.get('zip') || '').trim() };
      const email = String(fd.get('email') || '').trim();
      ui.checkoutForm = Object.assign(ui.checkoutForm,{email},address);
      const res=window.Store.placeOrder({email,address,cardNumber:fd.get('cardNumber'),cardExpiry:fd.get('cardExpiry'),cardCvc:fd.get('cardCvc')});
      if (!res.ok) {
        const ux = UX();
        const map = { STORAGE: 'errStorage', EMAIL: 'errEmail', name: 'errName', address: 'errAddress', zipFormat: 'errZipFormat', zipState: 'errZipState', cardNumber: 'errCard', cardExpiry: 'errExpiry', cardExpired: 'errExpired', cardCvc: 'errCvc' };
        ui.checkoutErrors = {};
        const field = res.field || 'form';
        let message = ux[map[res.code]];
        if (!message && res.code === 'STOCK') {
          message = lang() === 'zh'
            ? `「${res.title || '商品'}」当前库存不足或已下架，请返回购物袋调整后重试。`
            : `${res.title || 'An item'} is out of stock or unavailable. Please update your bag and try again.`;
        } else if (!message && res.code === 'EMPTY') {
          message = T().cart.empty;
        } else if (!message) {
          message = T().checkout.blockedTitle(address.state);
        }
        ui.checkoutErrors[field] = message;
        render();
        requestAnimationFrame(() => { const target = document.querySelector(`[data-co-field="${field}"]`) || document.querySelector('.checkout-errors'); target?.scrollIntoView({ behavior: 'smooth', block: 'center' }); target?.focus?.({ preventScroll: true }); });
        toast(message, true);
        return;
      }
      ui.lastOrder = res.order; ui.checkoutErrors = {}; window.Store.rememberOrder(res.order); history.replaceState({ solmelaOrder: res.order.id }, '', `#checkout?order=${encodeURIComponent(res.order.id)}`); render(); window.scrollTo(0, 0); toast(T().toasts.orderPlaced(res.order.id));
    } else if (type === 'track-lookup') {
      const id = String(fd.get('id') || '').trim().toUpperCase();
      const email = String(fd.get('email') || '').trim().toLowerCase();
      ui.trackQuery = { id, email };
      const found = window.Store.get().orders.find((o) => o.id.toUpperCase() === id.replace(/^#/, '') && o.email.toLowerCase() === email);
      ui.trackOrderId = found ? found.id : null; ui.trackNotFound = !found;
      if (found) history.replaceState({ solmelaTrack: found.id }, '', `#track?order=${encodeURIComponent(found.id)}`);
      render();
    }
  });

  parseHash();
  window.Store.subscribe(onStoreChange);
  render();
})();
