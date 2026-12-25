/* Solmela Customer-Facing Web Site (index.html)
   Routes: #home | #horoscope | #app | #shop | #checkout | #track | #comic | #events | #about
   Zero prototype chrome, zero admin links, full EN / 中文 support aligned with Solmela v1.0 tone. */
(function () {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const STAR_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"/></svg>`;
  const BAG_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 1 1 6 0"/></svg>`;
  const X_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>`;
  const CHEV_SVG = `<svg class="sort-chev" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 4.25L6 7.75L9.5 4.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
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
    checkoutForm: { email: '', name: '', line1: '', city: '', state: 'CA', zip: '' }
  };

  const appRoot = document.getElementById('app');
  const modalRoot = document.getElementById('modal-root');
  const toastRoot = document.getElementById('toast-root');

  const lang = () => window.Store.getLang('en');
  const T = () => window.I18N[lang()];
  const pTitle = (p) => lang() === 'zh' ? (p.titleZh || p.title) : p.title;
  const pDesc = (p) => lang() === 'zh' ? (p.descriptionZh || p.description) : p.description;
  const pLead = (p) => (p.leadTime && typeof p.leadTime === 'object') ? (p.leadTime[lang()] || p.leadTime.en) : (p.leadTime || '');
  const vLabel = (v) => lang() === 'zh' ? (v.nameZh || v.name) : v.name;
  const catLabel = (c) => {
    const t = T().shop;
    return c === 'All' ? t.all : c === 'Decks' ? t.decks : c === 'Mascots' ? t.mascots : c === 'Lifestyle' ? t.lifestyle : t.sets;
  };
  const allowedStr = (s) => window.Store.regionSummaryText(s, lang());
  const announceText = (settings) => {
    const t = T().shop;
    const free = Number(settings.freeShippingOverUsd || 0);
    return t.announce(
      window.Store.regionSummaryText(settings, lang()),
      window.Store.fmtMoney(free),
      window.Store.fmtMoney(settings.flatShippingUsd || 0),
      free > 0
    );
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
    const h = (location.hash || '#home').replace(/^#\/?/, '').trim().toLowerCase();
    const valid = ['home', 'horoscope', 'app', 'shop', 'checkout', 'track', 'comic', 'events', 'about'];
    ui.route = valid.includes(h) ? h : 'home';
  }

  function go(route) {
    ui.moreOpen = false;
    ui.modal = null;
    if (route !== 'checkout') ui.lastOrder = null;
    location.hash = '#' + route;
  }

  function renderHeader(state) {
    const t = T().nav;
    const cartCount = state.cart.reduce((s, c) => s + c.qty, 0);
    const solid = ui.route !== 'home' && ui.route !== 'horoscope';
    const isHoro = ui.route === 'home' || ui.route === 'horoscope';
    const isShop = ui.route === 'shop' || ui.route === 'checkout';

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
            <div class="lang-toggle" role="group" aria-label="Language">
              <button class="${lang() === 'en' ? 'active' : ''}" data-action="set-lang" data-lang="en">EN</button>
              <button class="${lang() === 'zh' ? 'active' : ''}" data-action="set-lang" data-lang="zh">中文</button>
            </div>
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

  function renderShopSoon(state) {
    const t = T().shop;
    const badgeRegion = window.Store.regionBadgeText(state.settings, lang());
    return `
      <div class="shop-announce">
        ${esc(announceText(state.settings))}
        <button data-action="open-compliance" data-doc="shipping">${esc(t.policyLink)}</button>
      </div>
      <section class="shop-soon-band">
        <div class="soon-card">
          <span class="pill pill-gold">${STAR_SVG} ${esc(t.soonBadge(badgeRegion))}</span>
          <h1>${esc(t.soonTitle)}</h1>
          <p>${esc(t.soonDesc)}</p>
          <form class="waitlist-form" data-form="waitlist-main">
            <input class="input" type="email" name="email" placeholder="${esc(t.emailPh)}" required />
            <select class="select" name="state" aria-label="${esc(lang() === 'zh' ? '州 / 地区' : 'State')}">
              ${window.SOLMELA_STATES.map(([code, name]) => `<option value="${code}" ${code === 'CA' ? 'selected' : ''}>${code} — ${name}</option>`).join('')}
            </select>
            <button class="btn btn-primary" type="submit">${esc(t.notifyBtn)}</button>
          </form>
          <div style="margin-top:30px;padding-top:22px;border-top:1px solid rgba(255,255,255,0.16);display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;text-align:left;">
            <div>
              <div style="font-size:14px;font-weight:500;color:#fff;">${esc(t.soonAppBanner)}</div>
              <div style="font-size:12.5px;color:rgba(255,255,255,0.72);">${esc(t.soonAppSub)}</div>
            </div>
            <a href="#app" class="btn btn-cyan btn-sm">${esc(t.soonAppBtn)}</a>
          </div>
        </div>
      </section>
    `;
  }

  function getFilteredCatalog(state) {
    const t = T().shop;
    const allowed = allowedStr(state.settings);
    const active = state.products.filter((p) => p.status === 'active');
    let list = active.filter((p) => ui.category === 'All' || p.category === ui.category);
    if (ui.sort === 'low') list = [...list].sort((a, b) => a.priceUsd - b.priceUsd);
    if (ui.sort === 'high') list = [...list].sort((a, b) => b.priceUsd - a.priceUsd);
    return { t, allowed, active, list };
  }

  function renderSortDropdownInner(t) {
    const opts = [
      ['featured', t.sortFeatured],
      ['low', t.sortLow],
      ['high', t.sortHigh]
    ];
    const cur = opts.find(([k]) => k === ui.sort)?.[1] || t.sortFeatured;
    return `
      <button type="button" class="sort-trigger" data-action="toggle-sort" aria-haspopup="listbox" aria-expanded="${ui.sortOpen ? 'true' : 'false'}" aria-label="${esc(lang() === 'zh' ? '排序' : 'Sort')}">
        <span>${esc(cur)}</span>
        ${CHEV_SVG}
      </button>
      ${ui.sortOpen ? `
        <div class="sort-menu" role="listbox" aria-label="${esc(lang() === 'zh' ? '排序选项' : 'Sort options')}">
          ${opts.map(([val, label]) => `
            <button type="button" role="option" aria-selected="${ui.sort === val ? 'true' : 'false'}" class="sort-option ${ui.sort === val ? 'active' : ''}" data-action="pick-sort" data-sort="${val}">
              <span>${esc(label)}</span>
              ${ui.sort === val ? CHECK_SVG : ''}
            </button>
          `).join('')}
        </div>
      ` : ''}
    `;
  }

  function renderCatalogGridHtml(list, state, t) {
    if (list.length === 0) {
      return `<div class="card card-pad" style="text-align:center;color:var(--text-muted);padding:48px;">${esc(t.emptyCat)}</div>`;
    }
    return `
      <div class="product-grid">
        ${list.map((p) => {
          const avail = window.Store.availableOf(p);
          const oos = avail <= 0;
          const sm = window.Store.skuShippingMeta(p, state.settings, lang());
          let tagHtml = '';
          if (oos) tagHtml = `<span class="pill pill-coral">${esc(t.outOfStock)}</span>`;
          else if (avail <= 5) tagHtml = `<span class="pill pill-gold">${esc(t.lowStock(avail))}</span>`;
          else if (sm.rule === 'free') tagHtml = `<span class="pill pill-green">${esc(sm.badge)}</span>`;
          else if (sm.rule === 'custom_rate') tagHtml = `<span class="pill pill-violet">${esc(sm.badge)}</span>`;
          else if (sm.regionBadge) tagHtml = `<span class="pill pill-cyan">${esc(sm.regionBadge)}</span>`;
          return `
            <article class="product-card" data-tilt="5.5" data-action="open-pdp" data-id="${p.id}">
              <div class="product-img-wrap">
                <img src="${esc(p.image)}" alt="${esc(pTitle(p))}" onerror="this.src=window.SVG_FALLBACK('${esc(pTitle(p))}')" />
                ${tagHtml ? `<div class="product-tags">${tagHtml}</div>` : ''}
              </div>
              <div class="product-body">
                <span class="product-cat">${esc(catLabel(p.category))}</span>
                <h3 class="product-title">${esc(pTitle(p))}</h3>
                <span style="font-size:12.5px;color:var(--text-dim);">${esc(pLead(p))}</span>
                <div class="product-foot">
                  <span class="product-price">${window.Store.fmtMoney(p.priceUsd)}</span>
                  <span class="btn btn-sm ${oos ? 'btn-ghost' : 'btn-cyan'}">${oos ? esc(t.notifyShort) : esc(t.addToBag)}</span>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderShopLive(state) {
    const { t, active, list } = getFilteredCatalog(state);
    const cats = ['All', 'Decks', 'Mascots', 'Lifestyle', 'Sets'];
    const rMode = state.settings.shippingRegionMode === 'all' ? 'all' : 'selected';
    const rStates = state.settings.allowedStates || ['CA'];
    const defaultWaitState = (window.SOLMELA_STATES.find(([c]) => rMode === 'all' || !rStates.includes(c)) || ['NY'])[0];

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
            ${active.slice(0, 4).map((p) => `<button type="button" class="mosaic-tile" data-tilt="7" data-action="open-pdp" data-id="${p.id}" aria-label="${esc(pTitle(p))}"><img src="${esc(p.image)}" alt="${esc(pTitle(p))}" onerror="this.src=window.SVG_FALLBACK('${esc(pTitle(p))}')" /></button>`).join('')}
          </div>
        </div>
        <button type="button" class="hero-scroll-cue ${window.scrollY > 48 ? 'is-scrolled' : ''}" id="hero-scroll-cue" data-action="scroll-catalog" aria-label="${esc(t.scrollCue)}">
          <span>${esc(t.scrollCue)}</span>
          <span class="hero-scroll-track" aria-hidden="true"></span>
          <svg class="hero-scroll-chev" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 4.25L6 7.75L9.5 4.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </section>

      <div class="container main-content catalog-section" id="catalog-anchor">
        <p class="catalog-eyebrow">${esc(t.catalogEyebrow)}</p>
        <div class="section-bar">
          <div class="seg" id="cat-seg">
            ${cats.map((c) => `<button class="${ui.category === c ? 'active' : ''}" data-action="set-cat" data-cat="${c}">${esc(catLabel(c))}</button>`).join('')}
          </div>
          <div class="catalog-toolbar-right">
            <span id="cat-count" style="font-size:12.5px;color:var(--text-dim);">${esc(t.itemsCount(list.length))}</span>
            <div class="sort-dropdown ${ui.sortOpen ? 'open' : ''}" id="sort-dropdown">
              ${renderSortDropdownInner(t)}
            </div>
          </div>
        </div>

        <div id="catalog-grid-slot">
          ${renderCatalogGridHtml(list, state, t)}
        </div>

        ${renderAppBanner()}

        <div class="card card-pad" style="margin-top:26px;display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;">
          <div>
            <span class="pill pill-gold" style="margin-bottom:8px;">${esc(t.expandTag(rMode, rStates))}</span>
            <h3 style="margin:0 0 4px;font-size:17px;font-weight:500;">${esc(t.expandTitle(rMode))}</h3>
            <p style="margin:0;font-size:13px;color:var(--text-muted);">${esc(t.expandDesc(rMode))}</p>
          </div>
          <form style="display:flex;gap:8px;flex-wrap:wrap;" data-form="waitlist-footer">
            <input class="input" style="width:210px;" type="email" name="email" placeholder="${esc(t.emailPh)}" required />
            <select class="select" style="width:94px;" name="state">
              ${window.SOLMELA_STATES.map(([code]) => `<option value="${code}" ${code === defaultWaitState ? 'selected' : ''}>${code}</option>`).join('')}
            </select>
            <button class="btn btn-primary btn-sm" type="submit">${esc(t.expandBtn)}</button>
          </form>
        </div>
      </div>
    `;
  }

  function renderCheckout(state) {
    const t = T().checkout;
    const region = window.Store.effectiveCartRegion(state.cart, state.settings);
    const regionText = window.Store.regionSummaryText(region, lang());
    const f = ui.checkoutForm;
    const isAllowed = window.Store.isStateAllowed(region, f.state);
    const fallbackAllowed = firstAllowedState(region);
    const totals = window.Store.calcCartTotals(state.cart, f.zip, f.state);
    const shipLabel = state.settings.shippingLineLabel || 'Shipping';
    const eta = (state.settings.deliveryEstimate && (state.settings.deliveryEstimate[lang()] || state.settings.deliveryEstimate.en)) || (lang() === 'zh' ? '2–5 个工作日' : '2–5 business days');
    const carriers = state.settings.shippingCarriers || 'USPS / UPS';
    const retTxt = state.settings.returnPolicyFinalSale ? T().pdp.finalSale : (state.settings.returnPolicyShort[lang()] || state.settings.returnPolicyShort.en);

    if (ui.lastOrder) {
      const o = ui.lastOrder;
      return `
        <div class="page-spacer"></div>
        <div class="container main-content" style="max-width:660px;margin-top:44px;">
          <div class="card card-pad" style="text-align:center;padding:44px 32px;">
            <span class="pill pill-green" style="margin-bottom:12px;">${STAR_SVG} ${esc(t.confirmedPill)}</span>
            <h1 style="margin:0 0 8px;font-size:30px;font-weight:500;">${esc(t.thankYou(o.shippingAddress.name))}</h1>
            <p style="color:var(--text-muted);margin:0 0 22px;">${esc(t.confirmedSub(o.id))}</p>
            <div class="card" style="padding:16px 20px;text-align:left;background:rgba(16,17,21,0.6);margin-bottom:22px;">
              <div class="summary-line"><span>${esc(t.shipTo)}</span><span style="color:#fff;">${esc(o.shippingAddress.city)}, ${esc(o.shippingAddress.state)} ${esc(o.shippingAddress.zip)}</span></div>
              <div class="summary-line"><span>${esc(T().cart.subtotal)}</span><span>${window.Store.fmtMoney(o.subtotal)}</span></div>
              <div class="summary-line"><span>${esc(o.shippingLabel)}</span><span>${o.shippingFee === 0 ? T().cart.free : window.Store.fmtMoney(o.shippingFee)}</span></div>
              <div class="summary-line"><span>${esc(t.salesTax)}</span><span>${window.Store.fmtMoney(o.taxAmount)}</span></div>
              <div class="summary-line summary-total"><span>${esc(t.total)}</span><span>${window.Store.fmtMoney(o.total)}</span></div>
            </div>
            <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
              <button class="btn btn-primary" data-action="track-specific" data-id="${o.id}" data-email="${esc(o.email)}">${esc(t.trackBtn)}</button>
              <a href="#shop" class="btn btn-ghost">${esc(t.continueBtn)}</a>
            </div>
          </div>
        </div>
      `;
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
          <form class="card card-pad" data-form="checkout">
            <h2 style="margin:0 0 6px;font-size:21px;font-weight:500;">${esc(t.title)}</h2>
            <p style="margin:0 0 18px;font-size:13px;color:var(--text-muted);">${esc(t.sub(regionText, region.mode === 'selected'))}</p>

            <div class="field"><label>${esc(t.email)}</label><input class="input" type="email" name="email" data-co-field="email" value="${esc(f.email)}" placeholder="${esc(T().shop.emailPh)}" required /></div>
            <div class="field"><label>${esc(t.name)}</label><input class="input" type="text" name="name" data-co-field="name" value="${esc(f.name)}" placeholder="${esc(lang() === 'zh' ? '收件人姓名' : 'Full name')}" required /></div>
            <div class="field"><label>${esc(t.line1)}</label><input class="input" type="text" name="line1" data-co-field="line1" value="${esc(f.line1)}" placeholder="${esc(lang() === 'zh' ? '街道门牌与公寓号' : 'Street address, apt or suite')}" required /></div>
            <div class="form-row-3">
              <div class="field"><label>${esc(t.city)}</label><input class="input" type="text" name="city" data-co-field="city" value="${esc(f.city)}" placeholder="${esc(lang() === 'zh' ? '如 San Francisco' : 'San Francisco')}" required /></div>
              <div class="field"><label>${esc(t.state)}</label>
                <select class="select" name="state" data-co-field="state">
                  ${window.SOLMELA_STATES.map(([code, name]) => `<option value="${code}" ${f.state === code ? 'selected' : ''}>${code} — ${name}</option>`).join('')}
                </select>
              </div>
              <div class="field"><label>${esc(t.zip)}</label><input class="input" type="text" name="zip" data-co-field="zip" value="${esc(f.zip)}" placeholder="94107" maxlength="10" required /></div>
            </div>

            ${!isAllowed ? `
              <div class="callout callout-coral">
                <strong>${esc(t.blockedTitle(f.state))}</strong><br/>${esc(t.blockedBody(regionText, region.restrictedBySku))}
                <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
                  <button type="button" class="btn btn-primary btn-xs" data-action="notify-state" data-state="${esc(f.state)}">${esc(t.notifyState(f.state))}</button>
                  ${region.states.length ? `<button type="button" class="btn btn-ghost btn-xs" data-action="switch-co-allowed" data-state="${esc(fallbackAllowed)}">${esc(t.switchAllowed(fallbackAllowed))}</button>` : ''}
                </div>
              </div>
            ` : `<div class="callout callout-cyan">${esc(t.eligible(f.state, eta, carriers))}</div>`}

            <h3 style="margin:22px 0 10px;font-size:16px;font-weight:500;">${esc(t.payTitle)}</h3>
            <div class="pay-box">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:6px;">
                <span style="font-size:13px;">${esc(t.payMethods)}</span>
                <span style="font-size:11.5px;color:var(--text-dim);">${esc(t.paySecure)}</span>
              </div>
              <div class="form-row">
                <input class="input mono" inputmode="numeric" maxlength="19" placeholder="${esc(lang() === 'zh' ? '卡号（如 4532 •••• ••••）' : 'Card number')}" aria-label="${esc(lang() === 'zh' ? '银行卡号' : 'Card number')}" autocomplete="cc-number" />
                <input class="input mono" inputmode="numeric" maxlength="7" placeholder="MM / YY" aria-label="${esc(lang() === 'zh' ? '有效期' : 'Expiration')}" autocomplete="cc-exp" />
              </div>
              <p class="field-hint" style="margin:8px 0 0;">${esc(t.payNote)} ${esc(retTxt)}</p>
            </div>
            <button class="btn btn-primary btn-block" style="margin-top:18px;padding:13px;" type="submit" ${!isAllowed ? 'disabled' : ''}>
              ${!isAllowed ? esc(t.payDisabled(f.state)) : esc(t.payBtn(window.Store.fmtMoney(totals.total)))}
            </button>
          </form>

          <aside class="card card-pad">
            <h3 style="margin:0 0 14px;font-size:16px;font-weight:500;">${esc(t.summaryTitle)}</h3>
            ${state.cart.map((c) => `
              <div style="display:flex;gap:10px;align-items:center;margin-bottom:12px;">
                <img src="${esc(c.image)}" alt="" style="width:48px;height:48px;border-radius:6px;object-fit:cover;border:1px solid var(--border);" />
                <div style="flex:1;min-width:0;">
                  <div style="font-size:13px;">${esc(lang() === 'zh' ? (c.titleZh || c.title) : c.title)}</div>
                  <div style="font-size:11.5px;color:var(--text-dim);">${esc(lang() === 'zh' ? (c.variantZh || c.variant) : c.variant)} × ${c.qty}</div>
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
    const s = String(msg || '');
    if (lang() !== 'zh') {
      return s
        .replace(/^Order placed — CA address verified$/i, 'Order confirmed')
        .replace(/^Order placed — Qualified for Free Shipping.*$/i, 'Order confirmed · Free shipping applied')
        .replace(/^Order placed & paid$/i, 'Order confirmed')
        .replace(/^Marked Ready to Ship$/i, 'Preparing shipment')
        .replace(/^UPS Ground label created$/i, 'Shipped via UPS Ground');
    }
    if (/order confirmed.*free shipping/i.test(s) || /qualified for free shipping/i.test(s)) return '订单已确认 · 已享免运费';
    if (/order confirmed|order placed/i.test(s)) return '订单已确认';
    if (/payment confirmed/i.test(s)) return '支付成功，已发送确认邮件';
    if (/preparing shipment|marked ready to ship/i.test(s)) return '正在配货打包';
    if (/usps/i.test(s) && /shipped|label/i.test(s)) return '已交付 USPS 发出';
    if (/ups/i.test(s) && /shipped|label/i.test(s)) return '已交付 UPS 发出';
    if (/^delivered$/i.test(s)) return '已签收';
    if (/delivery issue/i.test(s)) return '物流配送异常，正在跟进';
    if (/return requested/i.test(s)) return '已提交退货申请';
    if (/cancelled/i.test(s)) return '订单已取消并原路退款';
    if (/refund issued/i.test(s)) return '已发起退款';
    if (/chargeback|dispute/i.test(s)) return '支付核查中';
    if (/address|label error/i.test(s)) return '收货地址待核对';
    return s;
  }

  function renderTrack(state) {
    const t = T().track;
    const matched = ui.trackOrderId ? state.orders.find((o) => o.id === ui.trackOrderId) : null;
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
        ${matched ? `
          <div class="card card-pad" style="margin-top:22px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
              <div>
                <span class="mono" style="font-size:13px;color:var(--text-dim);">${esc(matched.id)}</span>
                <h2 style="margin:4px 0 0;font-size:20px;font-weight:500;">${esc(t.statuses[matched.status] || matched.status)}</h2>
              </div>
              <span class="pill pill-cyan">${esc(t.statuses[matched.status] || matched.status)}</span>
            </div>
            ${matched.shipment ? `<div class="callout callout-cyan" style="margin-top:14px;"><strong>${esc(matched.shipment.carrier)} ${esc(matched.shipment.service)}</strong> · <span class="mono">${esc(matched.shipment.trackingNo)}</span></div>` : ''}
            <div class="timeline">
              ${matched.logs.map((l) => `<div class="tl-item"><div class="tl-dot"></div><div class="tl-content"><strong>${esc(formatTrackLog(l.msg))}</strong><span>${window.Store.fmtDate(l.at, lang())}</span></div></div>`).join('')}
            </div>
            <div style="border-top:1px solid var(--border);padding-top:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
              <span style="font-size:13px;color:var(--text-muted);">${esc(t.total)}: <strong style="color:#fff;">${window.Store.fmtMoney(matched.total)}</strong></span>
              <div style="display:flex;gap:8px;">
                ${matched.status === 'paid' ? `<button class="btn btn-danger btn-xs" data-action="customer-cancel" data-id="${matched.id}">${esc(t.cancelBtn)}</button>` : ''}
                ${matched.status === 'delivered' ? `<button class="btn btn-ghost btn-xs" data-action="customer-return" data-id="${matched.id}">${esc(t.returnBtn)}</button>` : ''}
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
    slot.innerHTML = renderCatalogGridHtml(list, state, t, allowed);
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

  function renderModal(state) {
    const m = ui.modal;
    const key = !m ? null : m.type === 'pdp' ? `pdp:${m.id}` : m.type === 'compliance' ? `comp:${m.doc}` : m.type;
    if (!key) { modalRoot.innerHTML = ''; lastModalKey = null; setBodyScrollLock(false); return; }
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
        ? (remain > 0 ? ct.freeRemain(window.Store.fmtMoney(remain)) : '✦ ' + ct.freeUnlocked)
        : '';
      const cartShipNote = totals.customShippingTotal > 0 ? ct.customShipNote(window.Store.fmtMoney(totals.customShippingTotal)) : '';
      const cartShipText = totals.shippingFee === 0 ? ct.free : window.Store.fmtMoney(totals.shippingFee);
      const cartSig = state.cart.map((c) => `${c.productId}:${c.variant}:${lang()}`).join('|') + `|${totals.hasInheritItems ? 1 : 0}|${totals.hasFreeOnly ? 1 : 0}|${totals.freeThreshold}`;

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
            });
          } else if (body) {
            const st = body.scrollTop;
            body.innerHTML = `${(showBar || totals.hasFreeOnly) && state.cart.length ? `
                <div class="callout" style="margin-top:0;">
                  <span id="cart-progress-text">${esc(progressText)}</span>
                  ${showBar ? `<div class="progress-track"><div class="progress-fill" id="cart-progress-fill" style="width:${pct}%"></div></div>` : ''}
                </div>` : ''}
              ${state.cart.length === 0 ? `<div style="text-align:center;margin-top:48px;"><p style="color:var(--text-muted);margin:0 0 16px;">${esc(ct.empty)}</p><button type="button" class="btn btn-ghost btn-sm" data-action="go-track">${esc(ct.trackBtn)}</button></div>` : state.cart.map((c, idx) => `
                <div class="cart-item">
                  <img src="${esc(c.image)}" alt="" />
                  <div>
                    <div style="font-size:14px;font-weight:500;">${esc(lang() === 'zh' ? (c.titleZh || c.title) : c.title)}</div>
                    <div style="font-size:12px;color:var(--text-dim);margin-bottom:6px;">${esc(lang() === 'zh' ? (c.variantZh || c.variant) : c.variant)} · ${window.Store.fmtMoney(c.unitPrice)}</div>
                    <div style="display:flex;align-items:center;gap:10px;">
                      <div class="qty-ctrl"><button data-action="cart-qty" data-idx="${idx}" data-delta="-1">−</button><span class="cart-qty-val">${c.qty}</span><button data-action="cart-qty" data-idx="${idx}" data-delta="1">+</button></div>
                      <button style="font-size:11.5px;color:var(--text-dim);text-decoration:underline;" data-action="cart-rm" data-idx="${idx}">${esc(ct.remove)}</button>
                    </div>
                  </div>
                  <div class="cart-line-total" style="font-size:13.5px;font-weight:500;">${window.Store.fmtMoney(c.unitPrice * c.qty)}</div>
                </div>`).join('')}`;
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
              ${state.cart.length === 0 ? `<div style="text-align:center;margin-top:48px;"><p style="color:var(--text-muted);margin:0 0 16px;">${esc(ct.empty)}</p><button type="button" class="btn btn-ghost btn-sm" data-action="go-track">${esc(ct.trackBtn)}</button></div>` : state.cart.map((c, idx) => `
                <div class="cart-item">
                  <img src="${esc(c.image)}" alt="" />
                  <div>
                    <div style="font-size:14px;font-weight:500;">${esc(lang() === 'zh' ? (c.titleZh || c.title) : c.title)}</div>
                    <div style="font-size:12px;color:var(--text-dim);margin-bottom:6px;">${esc(lang() === 'zh' ? (c.variantZh || c.variant) : c.variant)} · ${window.Store.fmtMoney(c.unitPrice)}</div>
                    <div style="display:flex;align-items:center;gap:10px;">
                      <div class="qty-ctrl"><button data-action="cart-qty" data-idx="${idx}" data-delta="-1">−</button><span class="cart-qty-val">${c.qty}</span><button data-action="cart-qty" data-idx="${idx}" data-delta="1">+</button></div>
                      <button style="font-size:11.5px;color:var(--text-dim);text-decoration:underline;" data-action="cart-rm" data-idx="${idx}">${esc(ct.remove)}</button>
                    </div>
                  </div>
                  <div class="cart-line-total" style="font-size:13.5px;font-weight:500;">${window.Store.fmtMoney(c.unitPrice * c.qty)}</div>
                </div>`).join('')}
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
      if (!p) { modalRoot.innerHTML = ''; lastModalKey = null; return; }
      const pt = T().pdp;
      const vName = ui.pdpVariant || (p.variants && p.variants[0]?.name) || 'Standard';
      const vObj = (p.variants || []).find((v) => v.name === vName) || { name: vName, nameZh: vName, delta: 0 };
      const price = Number(p.priceUsd) + Number(vObj.delta || 0);
      const avail = window.Store.availableOf(p);
      const oos = avail <= 0;
      const sm = window.Store.skuShippingMeta(p, state.settings, lang());

      /* In-place variant update: keeps modal, backdrop & product image untouched */
      if (isSame && modalRoot.dataset.pdpLang === lang()) {
        const modal = modalRoot.querySelector('.modal');
        if (modal) {
          const priceEl = modal.querySelector('.pdp-price');
          if (priceEl) priceEl.textContent = window.Store.fmtMoney(price);
          modal.querySelectorAll('.variant-btn').forEach((vb) => {
            vb.classList.toggle('active', vb.dataset.variant === vName);
          });
          const addBtn = modal.querySelector('[data-action="pdp-add"]');
          if (addBtn) {
            addBtn.dataset.variant = vName;
            addBtn.textContent = `${T().shop.addToBag} — ${window.Store.fmtMoney(price)}`;
          }
          return;
        }
      }

      lastModalKey = key;
      modalRoot.dataset.pdpLang = lang();
      modalRoot.innerHTML = `
        <div class="overlay${isSame ? ' no-anim' : ''}" data-action="close-modal-bg">
          <div class="modal${isSame ? ' no-anim' : ''}" role="dialog">
            <div class="modal-head"><span class="pill pill-cyan">${esc(catLabel(p.category))}</span><button class="icon-btn" data-action="close-modal">${X_SVG}</button></div>
            <div class="modal-body">
              <div class="pdp-grid">
                <div class="pdp-img"><img src="${esc(p.image)}" alt="${esc(pTitle(p))}" onerror="this.src=window.SVG_FALLBACK('${esc(pTitle(p))}')" /></div>
                <div>
                  <h2 style="margin:0 0 6px;font-size:26px;font-weight:500;">${esc(pTitle(p))}</h2>
                  <div class="pdp-price" style="font-size:20px;color:var(--cyan);font-weight:500;margin-bottom:14px;">${window.Store.fmtMoney(price)}</div>
                  <p style="font-size:14px;color:var(--text-muted);margin:0 0 18px;">${esc(pDesc(p))}</p>
                  ${(p.variants || []).length > 1 ? `
                    <div style="font-size:12px;color:var(--text-dim);">${esc(pt.variant)}</div>
                    <div class="variant-row">
                      ${p.variants.map((v) => `<button class="variant-btn ${v.name === vName ? 'active' : ''}" data-action="set-pdp-variant" data-variant="${esc(v.name)}">${esc(vLabel(v))}${v.delta ? ` (+$${v.delta})` : ''}</button>`).join('')}
                    </div>` : ''}
                  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
                    <span class="pill ${oos ? 'pill-coral' : 'pill-green'}">${oos ? esc(T().shop.outOfStock) : esc(pt.inStock(avail))}</span>
                    <span class="pill">${esc(p.weightOz)} oz · ${esc(p.dimensions)}</span>
                    ${sm.rule === 'free' ? `<span class="pill pill-green">${esc(sm.badge)}</span>` : sm.rule === 'custom_rate' ? `<span class="pill pill-violet">${esc(sm.badge)}</span>` : ''}
                  </div>
                  ${oos ? `
                    <form class="card" style="padding:14px;background:rgba(16,17,21,0.55);margin-bottom:14px;" data-form="restock-notify" data-prod="${esc(p.title)}">
                      <div style="font-size:13px;font-weight:500;margin-bottom:8px;">${esc(T().shop.oosTitle)}</div>
                      <div style="display:flex;gap:8px;"><input class="input" type="email" name="email" placeholder="${esc(T().shop.emailPh)}" required /><button class="btn btn-primary btn-sm" type="submit">${esc(T().shop.notifyBtn)}</button></div>
                    </form>` : `
                    <button class="btn btn-primary btn-block" style="padding:13px;margin-bottom:12px;" data-action="pdp-add" data-id="${p.id}" data-variant="${esc(vName)}">${esc(T().shop.addToBag)} — ${window.Store.fmtMoney(price)}</button>`}
                  <div class="pdp-shipping-box">
                    <div class="pdp-shipping-head">
                      <span>${esc(pt.shippingTitle)}</span>
                      <button type="button" class="pdp-policy-link" data-action="open-compliance" data-doc="shipping">${esc(pt.seePolicy)}</button>
                    </div>
                    <div class="pdp-shipping-rate">${esc(sm.line)}</div>
                    <div class="pdp-shipping-grid">
                      ${sm.leadTime ? `<div><span>${esc(pt.leadTimeLabel)}</span><strong>${esc(sm.leadTime)}</strong></div>` : ''}
                      <div><span>${esc(pt.etaLabel)}</span><strong>${esc(sm.eta)}</strong></div>
                      <div><span>${esc(pt.regionLabel)}</span><strong>${esc(sm.regionText)}</strong></div>
                    </div>
                    ${sm.note ? `<div class="pdp-shipping-note"><strong>${esc(pt.noteLabel)}${lang() === 'zh' ? '：' : ': '}</strong>${esc(sm.note)}</div>` : ''}
                  </div>
                  <div class="pdp-meta-notes">
                    <div class="pdp-returns-line"><strong>${esc(pt.returnsTitle)}</strong> ${esc(state.settings.returnPolicyFinalSale ? pt.finalSale : (state.settings.returnPolicyShort[lang()] || state.settings.returnPolicyShort.en))}</div>
                    ${p.prop65 && state.settings.prop65Enabled ? `
                      <details class="pdp-notice">
                        <summary>${esc(pt.prop65Title)} ${CHEV_SVG}</summary>
                        <p>${esc(pt.prop65Body)}</p>
                      </details>` : ''}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>`;
    } else if (m.type === 'compliance') {
      const c = T().compliance;
      const st = state.settings;
      const regionText = allowedStr(st);
      const freeOver = Number(st.freeShippingOverUsd || 0);
      const eta = (st.deliveryEstimate && (st.deliveryEstimate[lang()] || st.deliveryEstimate.en)) || (lang() === 'zh' ? '2–5 个工作日' : '2–5 business days');
      const carriers = st.shippingCarriers || 'USPS / UPS';
      const extraNote = (st.shippingPolicyNote && (st.shippingPolicyNote[lang()] || st.shippingPolicyNote.en)) || '';
      const map = {
        shipping: [c.shippingTitle, c.shippingBody(regionText, window.Store.fmtMoney(freeOver), window.Store.fmtMoney(st.flatShippingUsd), freeOver > 0, eta, carriers, extraNote)],
        returns: [c.returnsTitle, st.returnPolicyFinalSale ? c.returnsFinal : c.returnsStd(st.returnPolicyShort[lang()] || st.returnPolicyShort.en)],
        privacy: [c.privacyTitle, c.privacyBody],
        contact: [c.contactTitle, c.contactBody]
      };
      const [title, body] = map[m.doc] || map.shipping;
      lastModalKey = key;
      modalRoot.innerHTML = `<div class="overlay${isSame ? ' no-anim' : ''}" data-action="close-modal-bg"><div class="modal modal-sm${isSame ? ' no-anim' : ''}"><div class="modal-head"><h2>${esc(title)}</h2><button class="icon-btn" data-action="close-modal">${X_SVG}</button></div><div class="modal-body"><p style="color:var(--text-muted);font-size:14px;line-height:1.68;margin:0;white-space:pre-line;">${esc(body)}</p></div></div></div>`;
    }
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
    const cat = document.getElementById('catalog-anchor');
    if (cat) {
      const rect = cat.getBoundingClientRect();
      const shouldReveal = rect.top < window.innerHeight * 0.94 || window.scrollY > 120;
      cat.classList.toggle('catalog-pre', !shouldReveal);
    }
  }

  function calcPageSig(state) {
    const s = state.settings;
    return `${lang()}|${ui.route}|${s.storefrontMode}|${s.shippingRegionMode}|${(s.allowedStates || []).join(',')}|${s.shippingLineLabel}|${s.flatShippingUsd}|${s.freeShippingOverUsd}|${JSON.stringify(s.deliveryEstimate)}|${s.shippingCarriers}|${JSON.stringify(s.shippingPolicyNote)}|${JSON.stringify(s.returnPolicyShort)}|${s.returnPolicyFinalSale}|${s.prop65Enabled}|${JSON.stringify(state.products.map((p) => [p.id, p.status, p.priceUsd, p.onHand, p.reserved, p.title, p.titleZh, p.shippingRule, p.customShippingUsd, p.regionOverride, p.allowedStates, p.shippingNote, p.leadTime]))}|${state.orders.length}`;
  }

  function render() {
    const state = window.Store.get();
    lastPageSig = calcPageSig(state);
    document.documentElement.lang = lang() === 'zh' ? 'zh-Hans' : 'en';
    let body = '';
    if (ui.route === 'app') body = renderAppPage();
    else if (ui.route === 'shop') body = state.settings.storefrontMode === 'live' ? renderShopLive(state) : renderShopSoon(state);
    else if (ui.route === 'checkout') body = renderCheckout(state);
    else if (ui.route === 'track') body = renderTrack(state);
    else if (['comic', 'events', 'about'].includes(ui.route)) body = renderSimplePage(ui.route);
    else body = renderHome();
    appRoot.innerHTML = renderHeader(state) + `<main style="flex:1;">${body}</main>` + renderFooter();
    if (window.Celestial) {
      const heroEl = document.getElementById('shop-nebula-hero');
      if (heroEl) window.Celestial.mount(heroEl);
      else window.Celestial.unmount();
    }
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

  window.addEventListener('hashchange', () => { parseHash(); ui.moreOpen = false; ui.sortOpen = false; ui.modal = null; render(); window.scrollTo(0, 0); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && (ui.sortOpen || ui.moreOpen)) {
      const hadSort = ui.sortOpen;
      const hadMore = ui.moreOpen;
      ui.sortOpen = false; ui.moreOpen = false;
      if (hadSort && !hadMore) updateSortDropdown();
      else render();
    }
  });

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) {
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
    if (act === 'close-modal' || act === 'close-modal-bg') { ui.modal = null; ui.pdpVariant = null; renderModal(window.Store.get()); return; }

    if (act === 'set-lang') { window.Store.setLang(btn.dataset.lang); }
    else if (act === 'toggle-more') { ui.moreOpen = !ui.moreOpen; ui.sortOpen = false; render(); }
    else if (act === 'toggle-sort') { ui.sortOpen = !ui.sortOpen; ui.moreOpen = false; updateSortDropdown(); }
    else if (act === 'pick-sort') { ui.sort = btn.dataset.sort; ui.sortOpen = false; updateCatalogSlot(window.Store.get()); }
    else if (act === 'scroll-catalog') { document.getElementById('catalog-anchor')?.scrollIntoView({ behavior: 'smooth' }); }
    else if (act === 'set-cat') { ui.category = btn.dataset.cat; ui.sortOpen = false; updateCatalogSlot(window.Store.get()); }
    else if (act === 'open-cart') { ui.modal = { type: 'cart' }; renderModal(window.Store.get()); }
    else if (act === 'open-pdp') {
      const p = window.Store.get().products.find((x) => x.id === btn.dataset.id);
      ui.pdpVariant = p?.variants?.[0]?.name || 'Standard';
      ui.modal = { type: 'pdp', id: btn.dataset.id };
      renderModal(window.Store.get());
    }
    else if (act === 'set-pdp-variant') { ui.pdpVariant = btn.dataset.variant; renderModal(window.Store.get()); }
    else if (act === 'pdp-add') {
      suppressNextStoreRender = true;
      const res = window.Store.addToCart(btn.dataset.id, btn.dataset.variant, 1);
      suppressNextStoreRender = false;
      if (!res.ok) {
        const tm = T().toasts;
        toast(res.key === 'errLimit' ? tm.errLimit(res.avail) : tm[res.key], true);
        return;
      }
      const st = window.Store.get();
      ui.modal = { type: 'cart' };
      updateBagBadge(st);
      renderModal(st);
      toast(T().toasts.added);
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
    else if (act === 'notify-state') {
      const r = window.Store.addWaitlist({ email: ui.checkoutForm.email, state: btn.dataset.state, source: 'out_of_state', note: 'Checkout waitlist' });
      toast(r.ok ? T().toasts.stateSaved(btn.dataset.state) : T().toasts.invalidEmail, !r.ok);
    }
    else if (act === 'open-compliance') { ui.moreOpen = false; ui.modal = { type: 'compliance', doc: btn.dataset.doc }; renderModal(window.Store.get()); }
    else if (act === 'track-specific') { ui.trackQuery = { id: btn.dataset.id, email: btn.dataset.email }; ui.trackOrderId = btn.dataset.id; ui.trackNotFound = false; go('track'); }
    else if (act === 'customer-cancel') { window.Store.transitionOrder(btn.dataset.id, 'cancel_refund'); toast(T().toasts.cancelled); }
    else if (act === 'customer-return') { window.Store.transitionOrder(btn.dataset.id, 'request_return'); toast(T().toasts.returnReq); }
    else if (act === 'toast') { toast(btn.dataset.msg); }
  });

  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.dataset.coField) {
      ui.checkoutForm[el.dataset.coField] = el.value;
      if (el.dataset.coField === 'state' || el.dataset.coField === 'zip') render();
    }
  });
  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el.dataset.coField && el.dataset.coField !== 'state' && el.dataset.coField !== 'zip') ui.checkoutForm[el.dataset.coField] = el.value;
  });

  document.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    const type = form.dataset.form;
    const fd = new FormData(form);
    if (type === 'waitlist-main' || type === 'waitlist-footer') {
      const r = window.Store.addWaitlist({ email: fd.get('email'), state: fd.get('state'), source: type === 'waitlist-main' ? 'coming_soon' : 'out_of_state', note: type === 'waitlist-main' ? 'Opening alert' : 'Expansion alert' });
      if (r.ok) { form.reset(); toast(T().toasts.waitlistOk); } else toast(T().toasts.invalidEmail, true);
    } else if (type === 'restock-notify') {
      const stFallback = ui.checkoutForm.state || firstAllowedState(window.Store.effectiveCartRegion([], window.Store.get().settings));
      const r = window.Store.addWaitlist({ email: fd.get('email'), state: stFallback, source: 'restock', note: form.dataset.prod });
      if (r.ok) { form.reset(); toast(T().toasts.restockOk); } else toast(T().toasts.invalidEmail, true);
    } else if (type === 'checkout') {
      const address = { name: String(fd.get('name') || '').trim(), line1: String(fd.get('line1') || '').trim(), city: String(fd.get('city') || '').trim(), state: String(fd.get('state') || 'CA'), zip: String(fd.get('zip') || '').trim() };
      const email = String(fd.get('email') || '').trim();
      ui.checkoutForm = Object.assign({ email }, address);
      const res = window.Store.placeOrder({ email, address });
      if (!res.ok) { toast(res.code === 'OUT_OF_REGION' ? T().checkout.blockedTitle(address.state) : 'Unable to complete order.', true); return; }
      ui.lastOrder = res.order; render(); window.scrollTo(0, 0); toast(T().toasts.orderPlaced(res.order.id));
    } else if (type === 'track-lookup') {
      const id = String(fd.get('id') || '').trim().toUpperCase();
      const email = String(fd.get('email') || '').trim().toLowerCase();
      ui.trackQuery = { id, email };
      const found = window.Store.get().orders.find((o) => o.id.toUpperCase() === id && o.email.toLowerCase() === email);
      ui.trackOrderId = found ? found.id : null;
      ui.trackNotFound = !found;
      render();
    }
  });

  parseHash();
  window.Store.subscribe(onStoreChange);
  render();
})();
