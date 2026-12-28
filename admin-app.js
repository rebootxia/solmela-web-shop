/* Standalone Admin Operations Console (admin.html) — independent EN/中文 control & real-time sync with store.html */
(function () {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const X_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>`;
  const GLOBE_SVG = `<svg class="lang-globe" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19"/><path d="M12 2.5a14.5 14.5 0 0 1 0 19a14.5 14.5 0 0 1 0-19z"/></svg>`;
  const LANG_CHEV_SVG = `<svg class="lang-chev" width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 4.25L6 7.75L9.5 4.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const CHECK_SVG = `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.25 8.5L6.5 11.75L12.75 4.75" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const INFO_SVG = `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="6.25"/><path d="M8 7.3v3.5"/><circle cx="8" cy="4.9" r="0.65" fill="currentColor" stroke="none"/></svg>`;
  const infoTip = (text, alignRight) => `<span class="info-tip${alignRight ? ' is-right' : ''}"><button type="button" class="info-tip-btn" aria-label="${esc(text)}">${INFO_SVG}</button><span class="info-tip-pop" role="tooltip">${esc(text)}</span></span>`;

  const ui = { tab: 'overview', orderFilter: 'all', orderSearch: '', modal: null, policyLocale: null, policyDraft: null, prodDraft: null, emailDraft: null, langOpen: false };
  const root = document.getElementById('admin-app');
  const modalRoot = document.getElementById('modal-root');
  const toastRoot = document.getElementById('toast-root');

  const lang = () => window.Store.getAdminLang();
  const isZh = () => lang() === 'zh';
  const A = () => window.I18N[lang()].admin;
  const L = (en, zh) => (isZh() ? zh : en);

  const STATUS_CLASS = {
    paid: 'pill-cyan', ready_to_ship: 'pill-gold', label_error: 'pill-coral',
    shipped: 'pill-violet', delivered: 'pill-green', delivery_issue: 'pill-coral',
    return_requested: 'pill-gold', cancelled: 'pill-coral', refunded: 'pill-coral', disputed: 'pill-coral'
  };

  function toast(msg, isErr) {
    const el = document.createElement('div');
    el.className = 'toast' + (isErr ? ' toast-err' : '');
    el.textContent = msg;
    toastRoot.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  function catText(cat) {
    if (!isZh()) return cat;
    return cat === 'Decks' ? '卡组' : cat === 'Mascots' ? '萌宠周边' : cat === 'Lifestyle' ? '生活方式' : '礼盒套装';
  }

  function renderTopbar(state) {
    const a = A();
    return `
      <div class="admin-topbar">
        <div class="admin-topbar-inner" style="justify-content:flex-end;">
          <div class="admin-topbar-right">
            ${(() => {
              const adminOpts = [
                { code: 'en', short: 'EN', label: 'English' },
                { code: 'zh', short: '中文', label: '简体中文' }
              ];
              const cur = adminOpts.find((o) => o.code === lang()) || adminOpts[0];
              const ariaLab = L('Admin Language', '后台语言');
              return `
                <div class="lang-dd ${ui.langOpen ? 'open' : ''}" id="admin-lang-dropdown">
                  <button type="button" class="lang-trigger" id="admin-lang-select" data-action="toggle-admin-lang" data-lang-value="${esc(cur.code)}" aria-haspopup="listbox" aria-expanded="${Boolean(ui.langOpen)}" aria-label="${esc(ariaLab)}">
                    ${GLOBE_SVG}
                    <span class="lang-label">${esc(cur.label)}</span>
                    ${LANG_CHEV_SVG}
                  </button>
                  <div class="lang-menu" role="listbox" aria-label="${esc(ariaLab)}">
                    ${adminOpts.map((opt) => {
                      const active = opt.code === cur.code;
                      return `<button type="button" class="lang-option ${active ? 'active' : ''}" role="option" data-action="pick-admin-lang" data-lang="${esc(opt.code)}" aria-selected="${active}"><span class="lang-code">${esc(opt.short)}</span><span class="lang-opt-label">${esc(opt.label)}</span>${active ? `<span class="lang-check">${CHECK_SVG}</span>` : ''}</button>`;
                    }).join('')}
                  </div>
                </div>
              `;
            })()}
            <a href="./store.html#shop" target="_blank" rel="noopener" class="btn btn-ghost btn-xs">${esc(a.openSite)}</a>
          </div>
        </div>
      </div>
    `;
  }

  function renderSidebar(state) {
    const a = A();
    const pending = state.orders.filter((o) => ['paid', 'ready_to_ship', 'label_error', 'return_requested'].includes(o.status)).length;
    const items = [
      ['overview', a.nav.overview, ''],
      ['products', a.nav.products, state.products.length],
      ['orders', a.nav.orders, pending || ''],
      ['shipping', a.nav.shipping, ''],
      ['settings', a.nav.settings, '']
    ];
    return `
      <aside class="admin-side">
        <div class="admin-side-brand">
          <div style="font-size:15px;font-weight:700;letter-spacing:0.04em;color:#fff;">${esc(a.brand)}</div>
        </div>
        ${items.map(([k, lab, cnt]) => `
          <button class="admin-nav-btn ${ui.tab === k ? 'active' : ''}" data-action="tab" data-tab="${k}">
            <span>${esc(lab)}</span>
            ${cnt !== '' ? `<span class="pill ${ui.tab === k ? 'pill-cyan' : ''}" style="padding:1px 7px;font-size:10.5px;">${cnt}</span>` : ''}
          </button>
        `).join('')}
      </aside>
    `;
  }

  function renderOverview(state) {
    const a = A();
    const gross = state.orders.filter((o) => !['cancelled', 'refunded'].includes(o.status)).reduce((s, o) => s + o.total, 0);
    const toShip = state.orders.filter((o) => ['paid', 'ready_to_ship', 'label_error'].includes(o.status)).length;
    const activeSkus = state.products.filter((p) => p.status === 'active').length;
    const oosCount = state.products.filter((p) => p.status === 'active' && window.Store.availableOf(p) === 0).length;

    return `
      <div class="admin-head">
        <div><h1>${esc(a.ovTitle)}</h1></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
          <button class="btn btn-primary btn-sm" data-action="open-prod-form">${esc(a.newProd)}</button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card" data-tilt="4"><div class="kpi-label"><span>${esc(a.kpiSales)}</span>${infoTip(L('Total paid across active orders (incl. shipping & tax), excluding cancelled and refunded orders.', '所有有效订单的实付总额（含运费与税费），已排除「已取消」和「已退款」订单。'))}</div><div class="kpi-val">${window.Store.fmtMoney(gross)}</div><div class="kpi-sub">${esc(L('Excludes cancelled & refunded orders', '已排除取消与退款订单'))}</div></div>
        <div class="kpi-card" data-tilt="4"><div class="kpi-label"><span>${esc(a.kpiFulfill)}</span>${infoTip(L('Orders awaiting shipment: includes Paid, Ready to Ship, and Label Error.', '当前需处理发货的订单数，包含「待配货」「待打单」与「地址异常」三种状态。'))}</div><div class="kpi-val" style="color:${toShip ? 'var(--gold)' : '#fff'};">${toShip}</div><div class="kpi-sub">${esc(L('Total orders: ', '累计订单：'))}${state.orders.length}</div></div>
        <div class="kpi-card" data-tilt="4"><div class="kpi-label"><span>${esc(a.kpiSkus)}</span>${infoTip(L('Shown as Active listings / Total products (incl. drafts). Out-of-stock count covers active listings with 0 available inventory.', '格式为「已上架商品数 / 全部商品数（含草稿）」。缺货计数仅统计已上架且可用库存为 0 的商品。'), true)}</div><div class="kpi-val" style="color:var(--cyan);">${activeSkus} / ${state.products.length}</div><div class="kpi-sub">${esc(L('Out of stock (active): ', '在架商品缺货：'))}${oosCount}</div></div>
      </div>

      <div class="admin-ov-grid">
        <div class="card card-pad">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h3 style="margin:0;font-size:15px;font-weight:500;">${esc(a.recentOrders)}</h3>
            <button class="btn btn-ghost btn-xs" data-action="tab" data-tab="orders">${esc(a.viewAll)}</button>
          </div>
          ${state.orders.slice(0, 5).map((o) => `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:11px 0;border-bottom:1px solid rgba(255,255,255,0.06);cursor:pointer;" data-action="open-order" data-id="${o.id}">
              <div><span class="mono" style="font-weight:500;">${esc(o.id)}</span><span style="font-size:12px;color:var(--text-dim);margin-left:8px;">${esc(o.shippingAddress.city)}, ${esc(o.shippingAddress.state)}</span></div>
              <div style="display:flex;align-items:center;gap:10px;"><span class="pill ${STATUS_CLASS[o.status] || ''}" style="font-size:10.5px;">${esc(a.statuses[o.status] || o.status)}</span><span style="font-size:13px;min-width:60px;text-align:right;">${window.Store.fmtMoney(o.total)}</span></div>
            </div>`).join('')}
        </div>
      </div>
    `;
  }

  function initProdDraft(p, settings) {
    const enabled = window.Store.getEnabledLocales(settings);
    const locales = {};
    enabled.forEach((loc) => {
      const src = (p && p.locales && p.locales[loc.code]) || {};
      locales[loc.code] = {
        title: src.title !== undefined ? src.title : (loc.code === 'en' ? (p?.title || '') : loc.code === 'zh' ? (p?.titleZh || '') : ''),
        description: src.description !== undefined ? src.description : (loc.code === 'en' ? (p?.description || '') : loc.code === 'zh' ? (p?.descriptionZh || '') : ''),
        shippingNote: src.shippingNote || ''
      };
    });
    const dDays = (p && Array.isArray(p.dispatchDays) && p.dispatchDays.length >= 2) ? p.dispatchDays : (settings.dispatchDays || [2, 3]);
    return {
      id: p?.id || '',
      sku: p?.sku || ('SLM-' + Math.floor(100 + Math.random() * 899)),
      category: p?.category || 'Lifestyle',
      priceUsd: p?.priceUsd ?? 38,
      weightOz: p?.weightOz ?? 10,
      dimensions: p?.dimensions || '6 × 4 × 1 in',
      onHand: p?.onHand ?? 20,
      status: p?.status || 'active',
      images: p ? [p.image, ...(p.extraImages || [])] : [],
      prop65: Boolean(p?.prop65),
      editLocale: isZh() ? 'zh' : 'en',
      locales,
      shippingRule: p?.shippingRule || 'inherit',
      customShippingUsd: p?.customShippingUsd ?? 8.95,
      dispatchMode: p?.dispatchMode || 'inherit',
      dispatchMin: dDays[0],
      dispatchMax: dDays[1],
      regionOverride: p?.regionOverride || 'inherit',
      allowedStates: Array.isArray(p?.allowedStates) && p.allowedStates.length ? p.allowedStates.slice() : ['CA']
    };
  }

  function ensurePolicyDraft(settings) {
    const enabled = window.Store.getEnabledLocales(settings);
    if (!ui.policyDraft) ui.policyDraft = {};
    enabled.forEach((loc) => {
      if (!ui.policyDraft[loc.code]) {
        const src = (settings.policyLocales && settings.policyLocales[loc.code]) || {};
        ui.policyDraft[loc.code] = {
          shippingAddendum: src.shippingAddendum || '',
          returnPolicy: src.returnPolicy || '',
          safetyNotice: src.safetyNotice || ''
        };
      }
    });
    if (!ui.policyLocale || !enabled.some((l) => l.code === ui.policyLocale)) {
      ui.policyLocale = isZh() ? 'zh' : 'en';
    }
    return ui.policyDraft;
  }

  const PLACEMENT_PREVIEW_LIMITS = {
    home_hero: 4,
    home_bestsellers: 8
  };

  function colLabel(col, field) {
    const obj = col && col[field];
    if (!obj || typeof obj !== 'object') return '';
    return obj[lang()] || obj.en || obj.zh || '';
  }

  function renderProducts(state) {
    const a = A();
    const systemCols = window.Store.getCollections(state).filter((c) => c.isSystem);
    const prodMap = new Map(state.products.map((p) => [p.id, p]));
    const colMeta = systemCols.map((col) => {
      const limit = PLACEMENT_PREVIEW_LIMITS[col.key] || 0;
      const res = window.Store.resolveCollection(col.key, limit, state);
      const ids = Array.isArray(col.productIds) ? col.productIds : [];
      const items = ids.map((id) => prodMap.get(id)).filter(Boolean);
      const liveSet = new Set(res.liveIds);
      const backupSet = new Set(res.backupIds);
      return { col, limit, res, ids, items, liveSet, backupSet };
    });
    const colShortNames = {
      home_hero: L('Hero', '主推'),
      home_bestsellers: L('Featured', '热销')
    };
    const colIcons = {
      home_hero: '◆',
      home_bestsellers: '★'
    };
    const colBtnClass = {
      home_hero: 'btn-cyan',
      home_bestsellers: 'btn-gold'
    };
    const colPillClass = {
      home_hero: 'pill-cyan',
      home_bestsellers: 'pill-gold'
    };
    return `
      <div class="admin-head"><div><h1>${esc(a.prodTitle)}</h1></div><button class="btn btn-primary btn-sm" data-action="open-prod-form">${esc(a.newProd)}</button></div>
      ${colMeta.map(({ col, limit, res, items, liveSet, backupSet }, ci) => {
        const pillText = limit
          ? (res.backupIds.length
              ? L(`Top ${limit} live · +${res.backupIds.length} backup`, `展示前 ${limit} 位 · ${res.backupIds.length} 候补`)
              : L(`${res.items.length} / ${limit} live`, `当前展示 ${res.items.length} / ${limit}`))
          : L(`${items.length} queued`, `共 ${items.length} 款`);
        const tipText = limit
          ? `${colLabel(col, 'description')} ${L(`Current storefront layout consumes the first ${limit} active items; no hard cap is enforced on this queue.`, `当前版面取前 ${limit} 款在架商品展示；队列本身不设数量硬上限。`)}`
          : colLabel(col, 'description');
        const pillCls = colPillClass[col.key] || 'pill-cyan';
        return `
      <div class="card card-pad featured-cfg-card" style="margin-bottom:${ci === colMeta.length - 1 ? '20px' : '16px'};">
        <div class="featured-cfg-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:14.5px;font-weight:500;color:#fff;">${esc(colLabel(col, 'name'))}</span>
            ${infoTip(tipText)}
            <span class="pill ${pillCls}" style="font-size:10.5px;padding:2px 8px;">${esc(pillText)}</span>
          </div>
          <div class="col-cfg-actions">
            <label class="col-backfill-toggle" title="${esc(L('Automatically fill remaining slots with active catalog items when fewer than the layout needs are queued.', '当可用商品不足当前版面所需数量时，自动用其他在架商品补齐。'))}">
              <span class="col-backfill-label">${esc(L('Auto-fill', '不足自动补齐'))}</span>
              <button type="button" class="switch switch-sm ${col.autoBackfill ? 'on' : ''}" role="switch" aria-checked="${col.autoBackfill ? 'true' : 'false'}" data-action="toggle-col-backfill" data-col="${esc(col.key)}"></button>
            </label>
            <a href="./store.html#shop" target="_blank" rel="noopener" class="btn btn-ghost btn-xs">${esc(L('Preview ↗', '预览首页 ↗'))}</a>
          </div>
        </div>
        ${items.length ? `
          <div class="featured-slot-grid">
            ${items.map((p, i) => {
              const isDraft = p.status !== 'active';
              const isBackup = !isDraft && backupSet.has(p.id);
              const isLive = !isDraft && liveSet.has(p.id);
              const livePos = isLive ? res.liveIds.indexOf(p.id) + 1 : -1;
              const isOos = window.Store.availableOf(p) === 0;
              const idxLabel = isLive ? String(livePos).padStart(2, '0') : (isBackup ? L('BK', '备') : '--');
              const cls = isDraft ? 'is-draft' : (isBackup ? 'is-backup' : '');
              const subHtml = isDraft
                ? `<div class="featured-slot-warn">${esc(L('Draft · skipped', '草稿 · 跳过顺延'))}</div>`
                : isBackup
                  ? `<div class="featured-slot-sub is-backup-txt">${esc(L('Backup · auto-promotes', '候补 · 自动顺延'))}</div>`
                  : `<div class="featured-slot-sub">${window.Store.fmtMoney(p.priceUsd)}${isOos ? ` · <span style="color:var(--coral);">${esc(L('Out of stock', '缺货保留'))}</span>` : ''}</div>`;
              return `
              <div class="featured-slot ${cls}">
                <span class="featured-slot-idx mono" style="${col.key === 'home_hero' && isLive ? 'color:var(--cyan);' : ''}">${esc(idxLabel)}</span>
                <img src="${esc(p.image)}" alt="" onerror="this.src=window.SVG_FALLBACK('${esc(p.title)}')" />
                <div class="featured-slot-meta">
                  <div class="featured-slot-title">${esc(window.Store.productTitle(p, lang()))}</div>
                  ${subHtml}
                </div>
                <div class="featured-slot-acts">
                  <button type="button" class="slot-btn" data-action="move-col-item" data-col="${esc(col.key)}" data-id="${p.id}" data-delta="-1" ${i === 0 ? 'disabled' : ''} title="${esc(L('Move earlier', '前移'))}">←</button>
                  <button type="button" class="slot-btn" data-action="move-col-item" data-col="${esc(col.key)}" data-id="${p.id}" data-delta="1" ${i === items.length - 1 ? 'disabled' : ''} title="${esc(L('Move later', '后移'))}">→</button>
                  <button type="button" class="slot-btn is-rm" data-action="toggle-col-item" data-col="${esc(col.key)}" data-id="${p.id}" title="${esc(L('Remove from placement', '移出队列'))}">×</button>
                </div>
              </div>`;
            }).join('')}
          </div>
        ` : `<div style="font-size:12.5px;color:var(--text-dim);padding:10px 0;">${esc(col.autoBackfill ? L('No items queued yet — active products auto-fill this placement.', '暂未配置商品，开启自动补齐后前台将展示在架商品。') : L('No items queued yet.', '暂未配置商品。'))}</div>`}
      </div>`;
      }).join('')}
      <div class="card table-wrap"><table class="tbl"><thead><tr>
        <th>${esc(a.colProd)}</th><th>${esc(a.colCat)}</th><th>${esc(a.colPrice)}</th><th>${esc(L('Placements', '推荐位'))}</th><th>${esc(L('Shipping / Region', '物流与地区规则'))}</th><th>${esc(a.colStock)}</th><th>${esc(a.colStatus)}</th><th>${esc(a.colAct)}</th>
      </tr></thead><tbody>
        ${state.products.map((p) => {
          const av = window.Store.availableOf(p);
          const pills = [];
          if (p.shippingRule === 'free') pills.push(`<span class="pill pill-green" style="font-size:10.5px;padding:2px 7px;">${esc(L('Free Shipping', '单品免邮'))}</span>`);
          else if (p.shippingRule === 'custom_rate') pills.push(`<span class="pill pill-violet" style="font-size:10.5px;padding:2px 7px;">${esc(L(`Rate ${window.Store.fmtMoney(p.customShippingUsd || 0)}`, `独立 ${window.Store.fmtMoney(p.customShippingUsd || 0)}`))}</span>`);
          if (p.dispatchMode === 'custom' && Array.isArray(p.dispatchDays)) pills.push(`<span class="pill" style="font-size:10.5px;padding:2px 7px;">${esc(`${p.dispatchDays[0]}–${p.dispatchDays[1]}d`)}</span>`);
          if (p.regionOverride === 'selected' && (p.allowedStates || []).length) pills.push(`<span class="pill pill-cyan" style="font-size:10.5px;padding:2px 7px;">${esc(window.Store.regionBadgeText({ mode: 'selected', states: p.allowedStates }, lang()))}</span>`);
          const ruleCell = pills.length
            ? `<div style="display:flex;gap:5px;flex-wrap:wrap;">${pills.join('')}</div>`
            : `<span style="font-size:12px;color:var(--text-dim);">${esc(L('Global default', '跟随全局'))}</span>`;
          const colBtns = colMeta.map(({ col, ids, liveSet, backupSet, res }) => {
            const qIdx = ids.indexOf(p.id);
            const inCol = qIdx >= 0;
            const icon = colIcons[col.key] || '•';
            const shortName = colShortNames[col.key] || colLabel(col, 'name');
            const activeCls = colBtnClass[col.key] || 'btn-cyan';
            let txt = `${icon} ${esc(shortName)}`;
            if (inCol) {
              if (p.status !== 'active') txt = `${icon} ${esc(L(`${shortName} (Draft)`, `${shortName}·草稿`))}`;
              else if (backupSet.has(p.id)) txt = `${icon} ${esc(L(`${shortName} (Backup)`, `${shortName}·候补`))}`;
              else if (liveSet.has(p.id)) txt = `${icon} ${esc(`${shortName} #${res.liveIds.indexOf(p.id) + 1}`)}`;
            }
            return `<button type="button" class="btn btn-xs ${inCol ? activeCls : 'btn-ghost'}" data-action="toggle-col-item" data-col="${esc(col.key)}" data-id="${p.id}">${txt}</button>`;
          }).join('');
          return `<tr>
            <td><div class="tbl-prod"><img src="${esc(p.image)}" alt="" onerror="this.src=window.SVG_FALLBACK('${esc(p.title)}')" /><div><div style="font-weight:500;">${esc(window.Store.productTitle(p, lang()))}</div><div style="font-size:11px;color:var(--text-dim);"><span class="mono">${esc(p.sku)}</span> · ${esc(p.weightOz)} oz</div></div></div></td>
            <td>${esc(catText(p.category))}</td><td>${window.Store.fmtMoney(p.priceUsd)}</td>
            <td><div style="display:flex;flex-direction:column;gap:5px;align-items:flex-start;">${colBtns}</div></td>
            <td>${ruleCell}</td>
            <td><div style="display:flex;align-items:center;gap:6px;"><span class="pill ${av === 0 ? 'pill-coral' : av <= 5 ? 'pill-gold' : 'pill-green'}">${av}</span><button class="btn btn-ghost btn-xs" data-action="adj-stock" data-id="${p.id}" data-delta="-1">−1</button><button class="btn btn-ghost btn-xs" data-action="adj-stock" data-id="${p.id}" data-delta="5">+5</button></div></td>
            <td><span class="pill ${p.status === 'active' ? 'pill-cyan' : ''}">${esc(p.status === 'active' ? a.active : a.draft)}</span></td>
            <td><div style="display:flex;gap:6px;"><button class="btn btn-ghost btn-xs" data-action="toggle-prod" data-id="${p.id}">${esc(p.status === 'active' ? a.unpublish : a.publish)}</button><button class="btn btn-ghost btn-xs" data-action="open-prod-form" data-id="${p.id}">${esc(a.edit)}</button></div></td>
          </tr>`;
        }).join('')}
      </tbody></table></div>
    `;
  }

  function renderOrders(state) {
    const a = A();
    const f = ui.orderFilter;
    const issueStatuses = ['label_error', 'delivery_issue', 'return_requested', 'cancelled', 'refunded', 'disputed'];
    const issueCnt = state.orders.filter((o) => issueStatuses.includes(o.status)).length;
    const filters = [['all', `${a.filterAll} (${state.orders.length})`], ['paid', a.filterPaid], ['ready_to_ship', a.filterReady], ['shipped', a.filterShipped], ['delivered', a.filterDelivered], ['issues', `${a.filterEx} (${issueCnt})`]];
    const q = String(ui.orderSearch || '').trim().toLowerCase();
    const list = state.orders.filter((o) => {
      const okFilter = f === 'all' ? true : f === 'issues' ? issueStatuses.includes(o.status) : o.status === f;
      if (!okFilter) return false;
      if (!q) return true;
      return String(o.id || '').toLowerCase().includes(q)
        || String(o.shippingAddress?.name || '').toLowerCase().includes(q)
        || String(o.email || '').toLowerCase().includes(q);
    });
    return `
      <div class="admin-head"><div><h1>${esc(a.ordTitle)}</h1></div></div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
        <div class="seg" style="flex-wrap:wrap;">${filters.map(([k, lab]) => `<button class="${f === k ? 'active' : ''}" data-action="order-filter" data-filter="${k}">${esc(lab)}</button>`).join('')}</div>
        <input class="input" id="admin-order-search" type="search" value="${esc(ui.orderSearch)}" placeholder="${esc(L('Search order #, name or email', '搜索单号 / 收件人 / 邮箱'))}" style="width:min(280px,100%);height:36px;" />
      </div>
      <div class="card table-wrap"><table class="tbl"><thead><tr>
        <th>${esc(L('Order', '订单号'))}</th>
        <th>${esc(L('Recipient', '收件人 / 地区'))}</th>
        <th>${esc(L('Qty', '件数'))}</th>
        <th>${esc(L('Ship / Tax', '运费 / 税'))}</th>
        <th>${esc(L('Total', '实付总额'))}</th>
        <th>${esc(L('Status', '状态'))}</th>
        <th></th>
      </tr></thead><tbody id="admin-orders-tbody">
        ${list.length === 0 ? `<tr><td colspan="7" style="text-align:center;color:var(--text-dim);padding:32px;">${esc(L('No matching orders', '未找到匹配订单'))}</td></tr>` : list.map((o) => `
          <tr style="cursor:pointer;" data-action="open-order" data-id="${o.id}">
            <td><div class="mono" style="font-weight:500;">${esc(o.id)}</div><div style="font-size:11px;color:var(--text-dim);">${window.Store.fmtDate(o.createdAt, lang())}</div></td>
            <td><div>${esc(o.shippingAddress.name)}</div><div style="font-size:11.5px;color:var(--text-dim);">${esc(o.shippingAddress.city)}, ${esc(o.shippingAddress.state)} ${esc(o.shippingAddress.zip)}</div></td>
            <td>${o.items.reduce((s, it) => s + it.qty, 0)}</td>
            <td style="font-size:12px;color:var(--text-muted);">${window.Store.fmtMoney(o.shippingFee)} / ${window.Store.fmtMoney(o.taxAmount)}</td>
            <td style="font-weight:500;">${window.Store.fmtMoney(o.total)}</td>
            <td><span class="pill ${STATUS_CLASS[o.status] || ''}">${esc(a.statuses[o.status] || o.status)}</span></td>
            <td><button class="btn btn-ghost btn-xs">→</button></td>
          </tr>`).join('')}
      </tbody></table></div>
    `;
  }

  function renderShipping(state) {
    const a = A();
    const s = state.settings;
    const isAll = s.shippingRegionMode === 'all';
    const caActive = window.Store.isStateAllowed(s, 'CA');
    const handlingWarn = caActive && /handling/i.test(s.shippingLineLabel || '');
    const allCodes = (window.SOLMELA_STATES || []).map(([c]) => c);
    const dDays = Array.isArray(s.dispatchDays) ? s.dispatchDays : [2, 3];
    const tDays = Array.isArray(s.transitDays) ? s.transitDays : [2, 5];
    const activeCarriers = Array.isArray(s.carriers) && s.carriers.length ? s.carriers : ['USPS', 'UPS'];
    const enabledLocales = window.Store.getEnabledLocales(s);
    const extraChoices = (window.SOLMELA_EXTRA_LOCALES || []).filter((x) => !enabledLocales.some((e) => e.code === x.code));
    const pDraft = ensurePolicyDraft(s);
    const pLoc = ui.policyLocale;
    const curPol = pDraft[pLoc] || { shippingAddendum: '', returnPolicy: '', safetyNotice: '' };
    const autoBaseText = window.Store.formatAutoShippingPolicy(s, pLoc);
    const liveBannerPreview = window.Store.formatStoreAnnouncement(s, lang());

    return `
      <div class="admin-head"><div><h1>${esc(a.shipTitle)}</h1></div></div>

      <!-- Card 1: Clean Full-Width Shipping Coverage -->
      <div class="card card-pad" style="margin-bottom:18px;">
        <div class="ship-sec-head">
          <div>
            <h3 style="margin:0;font-size:15.5px;font-weight:500;">${esc(L('1. Shipping Coverage', '1. 配送区域范围'))}</h3>
            <p style="margin:3px 0 0;font-size:12.5px;color:var(--text-muted);">${esc(L('Switch between selected states (1, 2–3, or N states) and unrestricted U.S.-wide delivery.', '支持从单州逐步扩展到多州，或一键切换为全美不限地区。'))}</p>
          </div>
          <span class="pill ${isAll ? 'pill-green' : 'pill-cyan'}">${esc(window.Store.regionSummaryText(s, lang()))}</span>
        </div>

        <div class="ship-mode-bar">
          <div class="seg">
            <button type="button" class="${!isAll ? 'active' : ''}" data-action="set-region-mode" data-mode="selected">${esc(L('Selected States', '指定州 / 地区'))}</button>
            <button type="button" class="${isAll ? 'active' : ''}" data-action="set-region-mode" data-mode="all">${esc(L('All U.S. (Unrestricted)', '全美开放（不限地区）'))}</button>
          </div>
        </div>

        ${!isAll ? `
          <div class="state-grid state-grid-scroll" style="margin-top:12px;">
            ${allCodes.map((c) => {
              const on = (s.allowedStates || []).includes(c);
              return `<button type="button" class="state-chip ${on ? 'active' : ''}" data-action="toggle-zone" data-state="${c}">${c}${on ? ' ✓' : ''}</button>`;
            }).join('')}
          </div>
        ` : ''}

        <div class="ship-preview-strip">
          <span>${esc(L('Storefront Banner Preview:', '前台顶部公告实时预览：'))}</span>
          <strong>${esc(liveBannerPreview)}</strong>
        </div>
      </div>

      <!-- Lower Balanced 2-Column Grid: Structured Parameters vs Scalable Multi-Language Copy -->
      <div class="grid-2" style="align-items:start;">
        <!-- Card 2: Language-Independent Structured Rates & Fulfillment -->
        <form class="card card-pad" data-form="ship-rates-save" novalidate>
          <div style="margin-bottom:14px;">
            <h3 style="margin:0;font-size:15.5px;font-weight:500;">${esc(L('2. Rates & Fulfillment (Structured)', '2. 运费与履约参数（语言无关配置）'))}</h3>
            <p style="margin:3px 0 0;font-size:12px;color:var(--text-dim);">${esc(L('Numeric thresholds, days, and carriers format automatically into every storefront language.', '金额、天数与承运商按结构化数据存储，自动渲染为各语种前台文案，无需重复翻译数字。'))}</p>
          </div>

          <div class="ship-group-box">
            <div class="form-row" style="align-items:end;">
              <div class="field" style="margin-bottom:0;">
                <label>${esc(L('Standard Flat Rate (USD)', '全局标准运费 (USD)'))}</label>
                <input class="input" type="number" step="0.01" min="0" name="flatShippingUsd" value="${esc(s.flatShippingUsd)}" />
              </div>
              <div class="field" style="margin-bottom:0;">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
                  <label style="margin:0;">${esc(L('Order Free-Shipping Threshold', '全店满额免邮门槛 (USD)'))}</label>
                  <button type="button" class="switch ${s.freeShippingEnabled ? 'on' : ''}" data-action="toggle-set" data-key="freeShippingEnabled" aria-label="Toggle free shipping"></button>
                </div>
                ${s.freeShippingEnabled
                  ? `<input class="input" type="number" step="1" min="1" name="freeShippingOverUsd" value="${esc(s.freeShippingOverUsd || 75)}" />`
                  : `<div class="input" style="color:var(--text-dim);background:rgba(255,255,255,0.02);">${esc(L('Disabled (flat rate applies)', '已关闭满额免邮'))}</div>`}
              </div>
            </div>
          </div>

          <div class="ship-group-box">
            <div class="form-row">
              <div class="field" style="margin-bottom:0;">
                <label>${esc(L('Default Dispatch (Business Days)', '默认备货发出（工作日）'))}</label>
                <div class="range-inputs">
                  <input class="input" type="number" min="1" max="30" name="dispatchMin" value="${esc(dDays[0])}" />
                  <span>–</span>
                  <input class="input" type="number" min="1" max="30" name="dispatchMax" value="${esc(dDays[1])}" />
                </div>
              </div>
              <div class="field" style="margin-bottom:0;">
                <label>${esc(L('Est. Transit After Dispatch (Days)', '发出后预计送达（工作日）'))}</label>
                <div class="range-inputs">
                  <input class="input" type="number" min="1" max="45" name="transitMin" value="${esc(tDays[0])}" />
                  <span>–</span>
                  <input class="input" type="number" min="1" max="45" name="transitMax" value="${esc(tDays[1])}" />
                </div>
              </div>
            </div>
            <div class="field" style="margin:12px 0 0;">
              <label>${esc(L('Active Carriers', '承运商（多选）'))}</label>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${(window.SOLMELA_CARRIERS || ['USPS', 'UPS', 'FedEx', 'DHL']).map((cr) => {
                  const on = activeCarriers.includes(cr);
                  return `<button type="button" class="state-chip ${on ? 'active' : ''}" data-action="toggle-carrier" data-carrier="${esc(cr)}">${esc(cr)}${on ? ' ✓' : ''}</button>`;
                }).join('')}
              </div>
            </div>
          </div>

          <div class="form-row">
            <div class="field">
              <label>${esc(a.labelTool)}</label>
              <select class="select" name="carrierPreset">
                <option value="pirateship" ${s.carrierPreset === 'pirateship' ? 'selected' : ''}>${esc(L('Pirate Ship ($0/mo · USPS / UPS)', 'Pirate Ship ($0/月 · USPS / UPS)'))}</option>
                <option value="shippo" ${s.carrierPreset === 'shippo' ? 'selected' : ''}>${esc(L('Shippo Starter ($0/mo · Multi-carrier)', 'Shippo Starter ($0/月 · 多承运商)'))}</option>
                <option value="easypost" ${s.carrierPreset === 'easypost' ? 'selected' : ''}>EasyPost (API)</option>
              </select>
            </div>
            <div class="field">
              <label>${esc(L('4×6 Label Origin', '面单寄件地标识'))}</label>
              <input class="input" type="text" name="originLabel" value="${esc(s.originLabel || '')}" />
            </div>
          </div>

          <details class="admin-adv-details">
            <summary>${esc(L('Tax & Billing Line Settings', '运费计税与账单行高级设置'))}</summary>
            <div style="padding-top:12px;">
              <div class="field">
                <label>${esc(a.lineLabel)}</label>
                <input class="input" type="text" name="shippingLineLabel" value="${esc(s.shippingLineLabel)}" />
                <span class="field-hint">${esc(a.lineHint)}</span>
              </div>
              ${handlingWarn ? `<div class="callout callout-coral" style="margin-bottom:10px;">${esc(a.handlingWarn(s.shippingLineLabel))}</div>` : ''}
              <div class="toggle-row">
                <div><div style="font-size:13px;font-weight:500;">${esc(a.taxShip)}</div><div style="font-size:11.5px;color:var(--text-dim);margin-top:2px;">${esc(a.taxShipSub)}</div></div>
                <button type="button" class="switch ${s.shippingTaxable ? 'on' : ''}" data-action="toggle-set" data-key="shippingTaxable"></button>
              </div>
              <div style="font-size:11.5px;color:var(--text-dim);line-height:1.55;margin-top:6px;">
                <strong>${esc(L('Tax Estimator Reference:', '内置多州估算税率：'))}</strong> CA 7.25%–10.25% · NY 8.00% · WA 6.50% · TX 6.25% · OR/DE/MT/NH/AK 0%
              </div>
            </div>
          </details>

          <div class="form-save-row">
            <button class="btn btn-primary btn-sm" type="submit">${esc(L('Save Rates & Fulfillment', '保存运费与履约参数'))}</button>
          </div>
        </form>

        <!-- Card 3: Extensible Multi-Locale Policy Copy -->
        <form class="card card-pad" data-form="ship-policy-save" novalidate>
          <div style="margin-bottom:12px;">
            <h3 style="margin:0;font-size:15.5px;font-weight:500;">${esc(L('3. Multi-Language Policy Copy', '3. 多语言政策文案（可扩展语种）'))}</h3>
            <p style="margin:3px 0 0;font-size:12px;color:var(--text-dim);">${esc(L('Add future languages anytime. Empty fields automatically fall back to English (Default).', '可随时扩展新语种；未填写的语种字段在前台自动回退至默认英文（English）。'))}</p>
          </div>

          <div class="locale-bar">
            <div class="locale-tabs">
              ${enabledLocales.map((loc) => {
                const d = pDraft[loc.code] || {};
                const filled = Boolean((d.returnPolicy && d.returnPolicy.trim()) || (d.shippingAddendum && d.shippingAddendum.trim()));
                const removable = loc.code !== 'en' && loc.code !== 'zh';
                return `
                  <span class="locale-tab ${pLoc === loc.code ? 'active' : ''}">
                    <button type="button" class="locale-tab-btn" data-action="set-policy-locale" data-locale="${esc(loc.code)}">
                      <span class="loc-dot ${filled || loc.code === 'en' ? 'ok' : ''}"></span>
                      ${esc(loc.label)}${loc.code === 'en' ? ` (${esc(L('Default', '默认'))})` : ''}
                    </button>
                    ${removable ? `<button type="button" class="locale-rm-btn" data-action="remove-locale" data-locale="${esc(loc.code)}" title="Remove">×</button>` : ''}
                  </span>`;
              }).join('')}
            </div>
            ${extraChoices.length ? `
              <select class="select select-xs" data-action-change="add-locale" aria-label="Add language">
                <option value="">+ ${esc(L('Add Locale', '新增语种'))}</option>
                ${extraChoices.map((x) => `<option value="${esc(x.code)}">${esc(x.label)} (${esc(x.code)})</option>`).join('')}
              </select>
            ` : ''}
          </div>

          <div class="auto-policy-preview">
            <div class="auto-policy-tag">${esc(L('Auto-generated base shipping summary', '系统自动生成的基础配送说明'))} · <span class="mono">${esc(pLoc)}</span></div>
            <p>${esc(autoBaseText)}</p>
          </div>

          <div class="field">
            <label>${esc(L('Custom Shipping Addendum', '补充配送说明'))} (${esc(pLoc)})</label>
            <textarea class="textarea" style="min-height:84px;" data-pol-field="shippingAddendum" placeholder="${esc(L('Optional extra paragraph appended to Shipping Information modal (leave blank to use auto summary only)', '可选：追加在配送说明弹窗第二段；留空则仅展示上方自动生成的标准说明'))}">${esc(curPol.shippingAddendum || '')}</textarea>
          </div>

          <div class="toggle-row">
            <div><div style="font-size:13px;font-weight:500;">${esc(a.finalSale)}</div><div style="font-size:11.5px;color:var(--text-dim);margin-top:2px;">${esc(a.finalSaleSub)}</div></div>
            <button type="button" class="switch ${s.returnPolicyFinalSale ? 'on' : ''}" data-action="toggle-set" data-key="returnPolicyFinalSale"></button>
          </div>
          ${!s.returnPolicyFinalSale ? `
            <div class="field" style="margin-top:6px;">
              <label>${esc(L('Standard Return Policy', '标准退换货文案'))} (${esc(pLoc)})</label>
              <textarea class="textarea" style="min-height:86px;" data-pol-field="returnPolicy" placeholder="${esc(L('Falls back to English if left empty', '留空时自动回退至默认英文'))}">${esc(curPol.returnPolicy || '')}</textarea>
            </div>
          ` : ''}

          <div class="toggle-row">
            <div><div style="font-size:13px;font-weight:500;">${esc(a.prop65)}</div><div style="font-size:11.5px;color:var(--text-dim);margin-top:2px;">${esc(a.prop65Sub)}</div></div>
            <button type="button" class="switch ${s.prop65Enabled ? 'on' : ''}" data-action="toggle-set" data-key="prop65Enabled"></button>
          </div>
          ${s.prop65Enabled ? `
            <div class="field" style="margin-top:6px;margin-bottom:0;">
              <label>${esc(L('Safety & Material Notice Text', '安全与材质折叠说明文案'))} (${esc(pLoc)})</label>
              <textarea class="textarea" style="min-height:112px;" data-pol-field="safetyNotice" placeholder="${esc(L('Falls back to English if left empty', '留空时自动回退至默认英文'))}">${esc(curPol.safetyNotice || '')}</textarea>
            </div>
          ` : ''}

          <div class="form-save-row">
            <button class="btn btn-primary btn-sm" type="submit">${esc(L('Save Multi-Language Copy', '保存多语言政策文案'))}</button>
          </div>
        </form>
      </div>
    `;
  }

  function emailSampleVars(tplId, state) {
    const paid = state.orders[0];
    const shipped = state.orders.find((o) => o.shipment) || state.orders[0];
    const addr = (o) => o ? `${o.shippingAddress.name}, ${o.shippingAddress.line1}, ${o.shippingAddress.city}, ${o.shippingAddress.state} ${o.shippingAddress.zip}` : 'Maya Lin, 742 Market St, San Francisco, CA 94107';
    if (tplId === 'order_shipped') {
      return {
        to: shipped?.email || 'chloe.park@example.com',
        vars: {
          customer_name: shipped?.shippingAddress?.name || 'Chloe Park',
          order_no: shipped?.id || 'SLM-1039',
          carrier: shipped?.shipment ? `${shipped.shipment.carrier} ${shipped.shipment.service}` : 'USPS Ground Advantage',
          tracking_no: shipped?.shipment?.trackingNo || '94001118995628471234',
          shipping_address: addr(shipped),
          delivery_eta: window.Store.fmtDayRange(state.settings.transitDays || [2, 5], lang())
        }
      };
    }
    if (tplId === 'order_refunded') {
      return {
        to: paid?.email || 'maya.lin@example.com',
        vars: {
          customer_name: paid?.shippingAddress?.name || 'Maya Lin',
          order_no: paid?.id || 'SLM-1041',
          refund_amount: paid ? window.Store.fmtMoney(paid.total) : '$48.00',
          refund_ref: 're_solmela_041'
        }
      };
    }
    return {
      to: paid?.email || 'maya.lin@example.com',
      vars: {
        customer_name: paid?.shippingAddress?.name || 'Maya Lin',
        order_no: paid?.id || 'SLM-1041',
        total: paid ? window.Store.fmtMoney(paid.total) : '$52.14',
        shipping_fee: paid ? (paid.shippingFee === 0 ? 'FREE' : window.Store.fmtMoney(paid.shippingFee)) : '$5.95',
        shipping_address: addr(paid)
      }
    };
  }

  function interpolateTpl(text, vars) {
    return String(text || '').replace(/\{\{\s*(\w+)\s*\}\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
  }

  function renderSettings(state) {
    const a = A();
    const curLang = isZh() ? 'zh' : 'en';
    const tpls = state.emailTemplates || [];
    return `
      <div class="admin-head"><div><h1>${esc(a.setTitle)}</h1></div><button class="btn btn-danger btn-sm" data-action="reset-all">${esc(a.resetBtn)}</button></div>
      <div class="grid-2">
        ${tpls.map((t, i) => `
          <div class="card card-pad email-tpl-card">
            <div class="email-tpl-top">
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="pill ${t.enabled ? 'pill-cyan' : ''}">0${i + 1} · ${esc(t.enabled ? L('Active', '已启用') : L('Paused', '已停用'))}</span>
                ${t.updatedAt ? `<span style="font-size:11px;color:var(--gold);">${esc(L('Customized', '已自定义'))}</span>` : ''}
              </div>
              <button type="button" class="switch ${t.enabled ? 'on' : ''}" data-action="toggle-email-tpl" data-id="${esc(t.id)}" aria-label="${esc(t.name[curLang] || t.name.en)}"></button>
            </div>
            <div>
              <div style="font-size:15px;font-weight:500;margin-bottom:4px;">${esc(t.name[curLang] || t.name.en)}</div>
              <div style="font-size:12px;color:var(--text-dim);">${esc(t.trigger[curLang] || t.trigger.en)}</div>
            </div>
            <div class="email-tpl-subject mono">${esc(t.subject[curLang] || t.subject.en)}</div>
            <div class="email-tpl-foot">
              <span style="font-size:11.5px;color:var(--text-dim);">${(t.vars || []).length} ${esc(L('variables', '个可用变量'))}</span>
              <button type="button" class="btn btn-cyan btn-sm" data-action="open-email-tpl" data-id="${esc(t.id)}">${esc(L('Edit & Preview', '编辑与预览'))}</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  let lastAdminModalKey = null;

  let lockedScrollY = 0;

  function setBodyScrollLock(locked) {
    const html = document.documentElement;
    const body = document.body;
    if (locked) {
      if (!body.classList.contains('modal-open')) {
        lockedScrollY = window.scrollY || html.scrollTop || 0;
        const sbw = window.innerWidth - html.clientWidth;
        if (sbw > 0) body.style.paddingRight = `${sbw}px`;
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

  function photoEditor(d) {
    return `<div class="photo-head"><strong>${L('Product photos', '商品图片')} · ${d.images.length}/8</strong>
      <label class="btn btn-ghost btn-sm">${d.uploading ? L('Processing…', '处理中…') : L('Upload photos', '上传图片')}
        <input type="file" id="product-files" multiple accept="image/jpeg,image/png,image/webp" ${d.uploading ? 'disabled' : ''}>
      </label></div>
      <small>${L('JPG, PNG, WebP · 10 MB each · Saved in this browser only', 'JPG、PNG、WebP · 每张最多 10 MB · 仅保存在当前浏览器')}</small>
      <div class="photo-list">${d.images.map((src,i) => `<div>
        <img src="${esc(src)}" alt="">
        <button type="button" data-action="remove-photo" data-index="${i}" aria-label="${L('Remove photo','移除图片')} ${i+1}">×</button>
        <button type="button" data-action="cover-photo" data-index="${i}" ${i ? '' : 'disabled'}>${i ? L('Set cover','设为首图') : L('Cover','首图')}</button>
      </div>`).join('')}</div>
      <div role="alert" style="color:var(--cyan)">${esc(d.photoError || '')}</div>`;
  }

  function refreshPhotos(d, error = '') {
    if (ui.prodDraft !== d) return;
    d.photoError = error;
    document.querySelector('.photo-editor').innerHTML = photoEditor(d);
  }

  async function compressPhoto(file) {
    if (!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size > 10 * 1024 * 1024) {
      throw new Error('Invalid photo');
    }
    const bitmap = await createImageBitmap(file);
    try {
      const canvas = document.createElement('canvas');
      const scale = Math.min(1, 1200 / Math.max(bitmap.width, bitmap.height));
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const src = canvas.toDataURL('image/webp', 0.84);
      if (src === 'data:,') throw new Error('Image conversion failed');
      return src;
    } finally {
      bitmap.close();
    }
  }

  async function addPhotos(d, files) {
    if (!files.length || d.uploading) return;
    if (files.length + d.images.length > 8) return refreshPhotos(d, L('Up to 8 photos per product', '每款商品最多 8 张图片'));
    d.uploading = true;
    refreshPhotos(d);
    try {
      const photos = [];
      for (const file of files) photos.push(await compressPhoto(file));
      d.images = [...new Set([...d.images, ...photos])];
    } catch {
      d.photoError = L('Upload failed. Choose valid JPG, PNG or WebP files up to 10 MB each.', '上传失败，请选择每张 10 MB 以内的有效 JPG、PNG 或 WebP 图片。');
    } finally {
      d.uploading = false;
      refreshPhotos(d, d.photoError);
    }
  }

  function renderModal(state) {
    const m = ui.modal;
    const key = !m ? null : m.type === 'order' ? `order:${m.id}` : m.type === 'label' ? `label:${m.id}` : m.type === 'email' ? `email:${m.id}` : `prod:${m.id || 'new'}`;
    if (!key) { modalRoot.innerHTML = ''; lastAdminModalKey = null; setBodyScrollLock(false); return; }
    setBodyScrollLock(true);
    const isSame = key === lastAdminModalKey && !!modalRoot.firstElementChild;
    const noAnim = isSame ? ' no-anim' : '';
    const a = A();
    if (m.type === 'order') {
      const o = state.orders.find((x) => x.id === m.id);
      if (!o) { modalRoot.innerHTML = ''; lastAdminModalKey = null; return; }
      const refd = o.refunds.reduce((s, r) => s + r.amount, 0);
      const rem = Math.max(0, +(o.total - refd).toFixed(2));
      lastAdminModalKey = key;
      modalRoot.innerHTML = `<div class="overlay overlay-drawer${noAnim}" data-action="close-bg"><div class="drawer drawer-lg${noAnim}" role="dialog" aria-modal="true" tabindex="-1">
        <div class="drawer-head"><div style="display:flex;align-items:center;gap:10px;"><h3 class="mono">${esc(o.id)}</h3><span class="pill ${STATUS_CLASS[o.status] || ''}">${esc(a.statuses[o.status] || o.status)}</span></div><button class="icon-btn" data-action="close-modal">${X_SVG}</button></div>
        <div class="drawer-body">
          <div class="card" style="padding:14px 16px;margin-bottom:14px;background:rgba(14,15,19,0.5);">
            <div style="font-size:14px;font-weight:500;">${esc(o.shippingAddress.name)} · ${esc(o.email)}</div>
            <div style="font-size:13px;color:var(--text-muted);">${esc(o.shippingAddress.line1)}, ${esc(o.shippingAddress.city)}, ${esc(o.shippingAddress.state)} ${esc(o.shippingAddress.zip)}</div>
          </div>
          <div class="card" style="padding:14px 16px;margin-bottom:14px;background:rgba(14,15,19,0.5);">
            ${o.items.map((it) => { const nm = window.Store.fmtOrderItemName(it, state.products, lang()); return `<div style="display:flex;justify-content:space-between;font-size:13px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,0.05);"><span>${esc(nm.title)}${nm.variant ? ` (${esc(nm.variant)})` : ''} × ${it.qty}</span><span>${window.Store.fmtMoney(it.unitPrice * it.qty)}</span></div>`; }).join('')}
            <div class="summary-line" style="margin-top:8px;"><span>${esc(L('Subtotal', '商品小计'))}</span><span>${window.Store.fmtMoney(o.subtotal)}</span></div>
            <div class="summary-line"><span>${esc(o.shippingLabel)}</span><span>${window.Store.fmtMoney(o.shippingFee)}</span></div>
            <div class="summary-line"><span>${esc(L('Tax', '销售税'))} (${esc(window.Store.fmtTaxLabel(o.taxLabel, lang()))})</span><span>${window.Store.fmtMoney(o.taxAmount)}</span></div>
            <div class="summary-line summary-total"><span>${esc(L('Total', '实付总额'))}</span><span>${window.Store.fmtMoney(o.total)}</span></div>
            ${refd > 0 ? `<div class="summary-line" style="color:var(--coral);"><span>${esc(L('Refunded', '已退款'))}</span><span>−${window.Store.fmtMoney(refd)}</span></div>` : ''}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;">
            ${o.status === 'paid' ? `<button class="btn btn-primary btn-xs" data-action="tx" data-id="${o.id}" data-tx="ready">${esc(L('Mark Ready', '标记待打单'))}</button><button class="btn btn-danger btn-xs" data-action="tx" data-id="${o.id}" data-tx="cancel_refund">${esc(L('Cancel & Refund', '取消并全额退款'))}</button>` : ''}
            ${['ready_to_ship', 'label_error'].includes(o.status) ? `<button class="btn btn-primary btn-xs" data-action="tx" data-id="${o.id}" data-tx="buy_label" data-carrier="USPS">${esc(L('Buy USPS ($5.38)', '购买 USPS 面单 ($5.38)'))}</button><button class="btn btn-cyan btn-xs" data-action="tx" data-id="${o.id}" data-tx="buy_label" data-carrier="UPS">${esc(L('Buy UPS ($6.45)', '购买 UPS 面单 ($6.45)'))}</button>${o.status === 'ready_to_ship' ? `<button class="btn btn-ghost btn-xs" data-action="tx" data-id="${o.id}" data-tx="label_error">${esc(L('Label Error', '标记地址异常'))}</button>` : `<button class="btn btn-danger btn-xs" data-action="tx" data-id="${o.id}" data-tx="cancel_refund">${esc(L('Cancel & Refund', '取消并全额退款'))}</button>`}` : ''}
            ${o.status === 'shipped' ? `<button class="btn btn-primary btn-xs" data-action="tx" data-id="${o.id}" data-tx="deliver">${esc(L('Mark Delivered', '标记已签收'))}</button><button class="btn btn-danger btn-xs" data-action="tx" data-id="${o.id}" data-tx="delivery_issue">${esc(L('Delivery Issue', '标记配送异常'))}</button>` : ''}
            ${o.status === 'delivery_issue' ? `<button class="btn btn-primary btn-xs" data-action="tx" data-id="${o.id}" data-tx="redeliver">${esc(L('Mark Redelivered', '确认重新签收'))}</button>` : ''}
            ${o.shipment ? `<button class="btn btn-cyan btn-xs" data-action="open-label" data-id="${o.id}">${esc(L('Print 4×6 Label', '查看/打印 4×6 面单'))}</button>` : ''}
            ${['delivered', 'return_requested', 'delivery_issue'].includes(o.status) && rem > 0 ? `<button class="btn btn-danger btn-xs" data-action="tx" data-id="${o.id}" data-tx="refund" data-amt="${rem}" data-restock="1">${esc(L(`Full Refund (${window.Store.fmtMoney(rem)})`, `全额退款 (${window.Store.fmtMoney(rem)})`))}</button><button class="btn btn-ghost btn-xs" data-action="tx" data-id="${o.id}" data-tx="refund" data-amt="${(rem / 2).toFixed(2)}" data-restock="0">${esc(L('50% Refund', '部分退款 (50%)'))}</button>` : ''}
            ${o.status === 'return_requested' ? `<button class="btn btn-ghost btn-xs" data-action="tx" data-id="${o.id}" data-tx="reject_return">${esc(L('Decline Return', '驳回退货申请'))}</button>` : ''}
            ${o.status === 'disputed' ? `<button class="btn btn-primary btn-xs" data-action="tx" data-id="${o.id}" data-tx="dispute_won">${esc(L('Win Dispute (Close)', '申诉胜诉结案'))}</button><button class="btn btn-danger btn-xs" data-action="tx" data-id="${o.id}" data-tx="dispute_lost">${esc(L('Accept & Refund', '接受拒付并结案'))}</button>` : ''}
            ${['paid', 'shipped', 'delivered'].includes(o.status) ? `<button class="btn btn-ghost btn-xs" data-action="tx" data-id="${o.id}" data-tx="dispute">${esc(L('Chargeback', '记录拒付'))}</button>` : ''}
          </div>
          ${o.shipment ? `<div class="callout callout-cyan"><strong>${esc(o.shipment.carrier)} ${esc(o.shipment.service)}</strong> · <span class="mono">${esc(o.shipment.trackingNo)}</span></div>` : ''}
          ${o.returnRequest ? `<div class="callout callout-gold"><div style="font-weight:500;margin-bottom:4px;">${esc(L('Return Request', '售后退货申请'))} · ${esc(window.Store.fmtReturnReason(o.returnRequest.reason, lang()))}${o.returnRequest.rejectedAt ? ` · ${esc(L('Declined', '已驳回'))}` : ''}</div><div style="font-size:12.5px;">${esc((isZh() && o.returnRequest.detailZh) || o.returnRequest.detail || '—')}</div></div>` : ''}
          ${o.refunds && o.refunds.length ? `<div class="callout callout-coral"><div style="font-weight:500;margin-bottom:4px;">${esc(L('Refund Records', '退款记录'))}</div>${o.refunds.map((r) => `<div style="font-size:12px;">−${window.Store.fmtMoney(r.amount)} · <span class="mono">${esc(r.ref || '')}</span> · ${esc(window.Store.fmtRefundReason(r.reason, lang()))}${r.restock ? esc(L(' (Restocked)', '（已回库）')) : ''}</div>`).join('')}</div>` : ''}
          <div style="font-size:12px;color:var(--text-dim);margin-bottom:4px;">${esc(L('Order Timeline', '操作日志'))}</div>
          <div class="timeline">${o.logs.map((l) => `<div class="tl-item"><div class="tl-dot"></div><div class="tl-content"><strong>${esc(window.Store.fmtOrderLog(l.msg, lang()))}</strong><span>${window.Store.fmtDate(l.at, lang())}</span></div></div>`).join('')}</div>
        </div>
      </div></div>`;
    } else if (m.type === 'label') {
      const o = state.orders.find((x) => x.id === m.id);
      if (!o || !o.shipment) { modalRoot.innerHTML = ''; lastAdminModalKey = null; return; }
      lastAdminModalKey = key;
      modalRoot.innerHTML = `<div class="overlay${noAnim}" data-action="close-bg"><div class="modal modal-sm${noAnim}" role="dialog" aria-modal="true" tabindex="-1"><div class="modal-head"><h2>${esc(L('4×6 Shipping Label', '4×6 物流面单'))}</h2><button class="icon-btn" data-action="close-modal">${X_SVG}</button></div><div class="modal-body">
        <div class="ship-label"><div class="ship-label-top"><div class="ship-label-g">${esc(o.shipment.carrier === 'UPS' ? 'G' : 'GA')}</div><div style="text-align:right;font-size:11px;"><strong>${esc(o.shipment.carrier)} ${esc(o.shipment.service)}</strong><br/>${esc(o.id)} · ${window.Store.fmtMoney(o.shipment.labelCost)}</div></div>
        <div style="font-size:11px;margin-top:12px;color:#444;"><strong>FROM:</strong><br/>${esc(state.settings.originLabel || 'SOLMELA FULFILLMENT · LOS ANGELES, CA 90012')}</div>
        <div style="font-size:15px;margin-top:18px;padding-left:16px;font-weight:700;line-height:1.35;">${esc(o.shippingAddress.name.toUpperCase())}<br/>${esc(o.shippingAddress.line1.toUpperCase())}<br/>${esc(o.shippingAddress.city.toUpperCase())}, ${esc(o.shippingAddress.state)} ${esc(o.shippingAddress.zip)}</div>
        <div class="ship-label-barcode"><div class="barcode-bars"></div><div class="mono" style="font-size:12px;font-weight:700;">${esc(o.shipment.trackingNo)}</div></div></div>
        <div style="display:flex;gap:10px;justify-content:center;margin-top:18px;"><button class="btn btn-primary btn-sm" data-action="print">${esc(L('Print', '打印面单'))}</button><button class="btn btn-ghost btn-sm" data-action="close-modal">${esc(L('Close', '关闭'))}</button></div>
      </div></div></div>`;
    } else if (m.type === 'prod') {
      const ex = m.id ? state.products.find((p) => p.id === m.id) : null;
      if (!ui.prodDraft || ui.prodDraft.id !== (ex?.id || '')) {
        ui.prodDraft = initProdDraft(ex, state.settings);
      }
      const d = ui.prodDraft;
      const enabledLocales = window.Store.getEnabledLocales(state.settings);
      enabledLocales.forEach((loc) => {
        if (!d.locales[loc.code]) d.locales[loc.code] = { title: '', description: '', shippingNote: '' };
      });
      if (!enabledLocales.some((l) => l.code === d.editLocale)) d.editLocale = 'en';
      const curL = d.locales[d.editLocale] || { title: '', description: '', shippingNote: '' };
      const allCodes = (window.SOLMELA_STATES || []).map(([c]) => c);
      const gDisp = state.settings.dispatchDays || [2, 3];
      lastAdminModalKey = key;
      modalRoot.innerHTML = `<div class="overlay${noAnim}" data-action="close-bg"><div class="modal modal-xl${noAnim}" style="max-width:680px;" role="dialog" aria-modal="true" tabindex="-1"><div class="modal-head"><h2>${ex ? esc(a.edit) : esc(a.newProd)}</h2><button class="icon-btn" data-action="close-modal">${X_SVG}</button></div>
        <form class="modal-body" data-form="prod-save" novalidate>
          <!-- Zone 1: Language-Independent Core Attributes -->
          <div class="form-row-3">
            <div class="field"><label>SKU *</label><input class="input mono" data-pd-field="sku" value="${esc(d.sku)}" required /></div>
            <div class="field"><label>${esc(L('Category', '分类'))}</label><select class="select" data-pd-field="category">${['Decks', 'Mascots', 'Lifestyle', 'Sets'].map((c) => `<option value="${c}" ${d.category === c ? 'selected' : ''}>${esc(catText(c))}</option>`).join('')}</select></div>
            <div class="field"><label>${esc(L('Status', '上架状态'))}</label><select class="select" data-pd-field="status"><option value="active" ${d.status === 'active' ? 'selected' : ''}>${esc(a.active)}</option><option value="draft" ${d.status === 'draft' ? 'selected' : ''}>${esc(a.draft)}</option></select></div>
          </div>
          <div class="form-row">
            <div class="field"><label>${esc(L('Price (USD)', '售价 (USD)'))}</label><input class="input" type="number" step="0.01" min="0.01" data-pd-field="priceUsd" value="${esc(d.priceUsd)}" required /></div>
            <div class="field"><label>${esc(L('Stock', '库存'))}</label><input class="input" type="number" min="0" data-pd-field="onHand" value="${esc(d.onHand)}" required /></div>
          </div>
          <section class="photo-editor">${photoEditor(d)}</section>
          <div class="form-row">
            <div class="field"><label>${esc(L('Weight (oz)', '重量 (oz)'))}</label><input class="input" type="number" min="1" data-pd-field="weightOz" value="${esc(d.weightOz)}" required /></div>
            <div class="field"><label>${esc(L('Dimensions', '尺寸规格'))}</label><input class="input" data-pd-field="dimensions" value="${esc(d.dimensions)}" /></div>
          </div>

          <!-- Zone 2: Extensible Multi-Locale Product Copy -->
          <div class="sku-ship-panel" style="margin-top:2px;">
            <div class="locale-bar" style="margin-bottom:10px;">
              <span style="font-size:12.5px;font-weight:500;color:#fff;">${esc(L('Localized Copy', '多语言商品信息'))}</span>
              <div class="locale-tabs">
                ${enabledLocales.map((loc) => {
                  const ld = d.locales[loc.code] || {};
                  const filled = Boolean(ld.title && ld.title.trim());
                  return `<span class="locale-tab ${d.editLocale === loc.code ? 'active' : ''}">
                    <button type="button" class="locale-tab-btn" data-action="set-prod-locale" data-locale="${esc(loc.code)}">
                      <span class="loc-dot ${filled ? 'ok' : ''}"></span>${esc(loc.label)}${loc.code === 'en' ? ' *' : ''}
                    </button>
                  </span>`;
                }).join('')}
              </div>
            </div>
            <div class="field"><label>${esc(L('Product Title', '商品名称'))} (${esc(d.editLocale)})${d.editLocale === 'en' ? ' *' : ''}</label><input class="input" data-pd-loc="title" value="${esc(curL.title)}" placeholder="${esc(d.editLocale === 'en' ? 'Required default title' : L('Optional — falls back to English if blank', '可选，留空时回退默认英文'))}" ${d.editLocale === 'en' ? 'required' : ''} /></div>
            <div class="field"><label>${esc(L('Description', '商品描述'))} (${esc(d.editLocale)})</label><textarea class="textarea" style="min-height:92px;" data-pd-loc="description">${esc(curL.description)}</textarea></div>
            <div class="field" style="margin-bottom:0;"><label>${esc(L('Special Delivery Note (Optional)', '单品配送补充提示（可选，展示在详情页运费行下）'))} (${esc(d.editLocale)})</label><input class="input" data-pd-loc="shippingNote" value="${esc(curL.shippingNote)}" placeholder="${esc(L('e.g. Fragile double-boxed / Ships Mon–Wed in summer', '如：易碎双层防震包装 / 夏季周一至周三寄出'))}" /></div>
          </div>

          <!-- Zone 3: Progressive-Disclosure Shipping & Region Overrides -->
          <div class="sku-ship-panel" style="margin-top:12px;">
            <div style="font-size:12.5px;font-weight:500;color:#fff;margin-bottom:10px;">${esc(L('Logistics & Region Rules', '物流与配送地区规则（默认跟随全局，按需覆写）'))}</div>
            <div class="form-row-3">
              <div class="field" style="margin-bottom:0;">
                <label>${esc(L('Shipping Fee', '运费规则'))}</label>
                <select class="select" data-pd-override="shippingRule">
                  <option value="inherit" ${d.shippingRule === 'inherit' ? 'selected' : ''}>${esc(L('Follow Global', '跟随全局'))}</option>
                  <option value="free" ${d.shippingRule === 'free' ? 'selected' : ''}>${esc(L('Free Shipping', '单品免运费'))}</option>
                  <option value="custom_rate" ${d.shippingRule === 'custom_rate' ? 'selected' : ''}>${esc(L('Special Flat Rate', '独立固定运费'))}</option>
                </select>
              </div>
              <div class="field" style="margin-bottom:0;">
                <label>${esc(L('Dispatch Time', '备货时效'))}</label>
                <select class="select" data-pd-override="dispatchMode">
                  <option value="inherit" ${d.dispatchMode === 'inherit' ? 'selected' : ''}>${esc(L(`Global (${gDisp[0]}–${gDisp[1]}d)`, `跟随全局 (${gDisp[0]}–${gDisp[1]}天)`))}</option>
                  <option value="custom" ${d.dispatchMode === 'custom' ? 'selected' : ''}>${esc(L('Custom Days', '自定义备货天数'))}</option>
                </select>
              </div>
              <div class="field" style="margin-bottom:0;">
                <label>${esc(L('Eligible Regions', '可配送地区'))}</label>
                <select class="select" data-pd-override="regionOverride">
                  <option value="inherit" ${d.regionOverride === 'inherit' ? 'selected' : ''}>${esc(L('Follow Global', '跟随全局地区'))}</option>
                  <option value="selected" ${d.regionOverride === 'selected' ? 'selected' : ''}>${esc(L('Specific States Only', '单品限定指定州'))}</option>
                </select>
              </div>
            </div>

            ${d.shippingRule === 'custom_rate' ? `
              <div class="override-subbox">
                <label>${esc(L('Dedicated Fee per Item (USD, excluded from free-shipping threshold)', '单件独立运费 (USD，不计入全店满额免邮)'))}</label>
                <input class="input" style="max-width:180px;" type="number" step="0.01" min="0" data-pd-field="customShippingUsd" value="${esc(d.customShippingUsd)}" />
              </div>
            ` : ''}

            ${d.dispatchMode === 'custom' ? `
              <div class="override-subbox">
                <label>${esc(L('Custom Dispatch Window (Business Days)', '自定义备货工作日区间（自动适配多语言）'))}</label>
                <div class="range-inputs" style="max-width:220px;">
                  <input class="input" type="number" min="1" max="30" data-pd-field="dispatchMin" value="${esc(d.dispatchMin)}" />
                  <span>–</span>
                  <input class="input" type="number" min="1" max="30" data-pd-field="dispatchMax" value="${esc(d.dispatchMax)}" />
                </div>
              </div>
            ` : ''}

            ${d.regionOverride === 'selected' ? `
              <div class="override-subbox">
                <label>${esc(L('Select Allowed States for This SKU (intersects with global region)', '点击选择该商品允许配送的州（与全局范围取交集）'))}</label>
                <div class="state-grid state-grid-scroll" style="max-height:118px;">
                  ${allCodes.map((c) => {
                    const on = d.allowedStates.includes(c);
                    return `<button type="button" class="state-chip ${on ? 'active' : ''}" data-action="toggle-prod-state" data-state="${c}">${c}${on ? ' ✓' : ''}</button>`;
                  }).join('')}
                </div>
              </div>
            ` : ''}
          </div>

          <label style="display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--text-muted);margin:14px 0 16px;cursor:pointer;">
            <input type="checkbox" data-pd-check="prop65" ${d.prop65 ? 'checked' : ''} />
            ${esc(L('Show collapsible safety & material notice on product detail page', '在商品详情页底部显示折叠的「安全与材质说明」'))}
          </label>
          <div style="display:flex;gap:10px;justify-content:flex-end;"><button type="button" class="btn btn-ghost btn-sm" data-action="close-modal">${esc(L('Cancel', '取消'))}</button><button type="submit" class="btn btn-primary btn-sm">${esc(L('Save Product', '保存商品'))}</button></div>
        </form></div></div>`;
    } else if (m.type === 'email') {
      const tpl = (state.emailTemplates || []).find((t) => t.id === m.id);
      if (!tpl) { modalRoot.innerHTML = ''; lastAdminModalKey = null; return; }
      const d = ui.emailDraft || {
        lang: isZh() ? 'zh' : 'en',
        enabled: tpl.enabled,
        subject: { en: tpl.subject.en, zh: tpl.subject.zh },
        body: { en: tpl.body.en, zh: tpl.body.zh }
      };
      ui.emailDraft = d;
      const eLang = d.lang === 'zh' ? 'zh' : 'en';
      const sample = emailSampleVars(tpl.id, state);
      const curName = tpl.name[isZh() ? 'zh' : 'en'] || tpl.name.en;
      const prevSub = interpolateTpl(d.subject[eLang], sample.vars);
      const prevBody = interpolateTpl(d.body[eLang], sample.vars);
      const boxHtml = tpl.id === 'order_shipped'
        ? `<strong>${esc(sample.vars.carrier)}</strong> · <span class="mono">${esc(sample.vars.tracking_no)}</span>`
        : tpl.id === 'order_refunded'
        ? `${esc(eLang === 'zh' ? '退款金额：' : 'Refund: ')}<strong>${esc(sample.vars.refund_amount)}</strong> · <span class="mono">${esc(sample.vars.refund_ref)}</span>`
        : `${esc(eLang === 'zh' ? `订单 #${sample.vars.order_no} · 合计 ${sample.vars.total}` : `Order #${sample.vars.order_no} · Total ${sample.vars.total}`)}`;
      lastAdminModalKey = key;
      modalRoot.innerHTML = `<div class="overlay${noAnim}" data-action="close-bg"><div class="modal modal-xl${noAnim}" role="dialog" aria-modal="true" tabindex="-1">
        <div class="modal-head">
          <div style="display:flex;align-items:center;gap:10px;"><h2>${esc(curName)}</h2><span class="pill ${d.enabled ? 'pill-cyan' : ''}">${esc(d.enabled ? L('Active', '已启用') : L('Paused', '已停用'))}</span></div>
          <button class="icon-btn" data-action="close-modal">${X_SVG}</button>
        </div>
        <form class="modal-body" data-form="email-save" novalidate>
          <div class="email-editor-grid">
            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;flex-wrap:wrap;">
                <div class="seg">
                  <button type="button" class="${eLang === 'en' ? 'active' : ''}" data-action="email-lang" data-lang="en">EN</button>
                  <button type="button" class="${eLang === 'zh' ? 'active' : ''}" data-action="email-lang" data-lang="zh">中文</button>
                </div>
                <label style="display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--text-muted);cursor:pointer;">
                  <button type="button" class="switch ${d.enabled ? 'on' : ''}" data-action="email-draft-toggle"></button>
                  ${esc(L('Send automatically', '自动发送'))}
                </label>
              </div>
              <div class="field">
                <label>${esc(L('Subject', '邮件主题'))} (${eLang.toUpperCase()})</label>
                <input class="input" id="em-subject" data-em-field="subject" value="${esc(d.subject[eLang])}" required />
              </div>
              <div class="field">
                <label>${esc(L('Message Body', '邮件正文'))} (${eLang.toUpperCase()})</label>
                <textarea class="textarea" id="em-body" data-em-field="body" style="min-height:190px;line-height:1.58;" required>${esc(d.body[eLang])}</textarea>
                <div class="field-hint">${esc(L('Click a variable to insert it at the cursor:', '点击下方变量可直接插入到光标位置：'))}</div>
                <div class="var-chips">${(tpl.vars || []).map((v) => `<button type="button" class="var-chip mono" data-action="insert-em-var" data-var="{{${esc(v)}}}">{{${esc(v)}}}</button>`).join('')}</div>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:16px;">
                <button type="button" class="btn btn-ghost btn-sm" data-action="reset-email-tpl" data-id="${esc(tpl.id)}">${esc(L('Reset Default', '恢复默认'))}</button>
                <div style="display:flex;gap:8px;">
                  <button type="button" class="btn btn-ghost btn-sm" data-action="test-email-tpl" data-to="${esc(sample.to)}">${esc(L('Send Test', '发送测试'))}</button>
                  <button type="submit" class="btn btn-primary btn-sm">${esc(L('Save Template', '保存模板'))}</button>
                </div>
              </div>
            </div>
            <div>
              <div style="font-size:12px;color:var(--text-dim);margin-bottom:8px;display:flex;align-items:center;justify-content:space-between;">
                <span>${esc(L('Live Preview (Sample Order Data)', '实时预览（自动代入真实订单数据）'))}</span>
                <span class="mono">${eLang.toUpperCase()}</span>
              </div>
              <div class="email-preview-shell">
                <div class="email-preview-head">
                  <div><span>From:</span> <strong>Solmela Shop &lt;orders@solmela.com&gt;</strong></div>
                  <div><span>To:</span> <strong>${esc(sample.to)}</strong></div>
                  <div><span>Subject:</span> <strong id="em-prev-subject">${esc(prevSub)}</strong></div>
                </div>
                <div class="email-preview-body">
                  <div class="email-preview-brand">Solmela</div>
                  <p class="email-preview-copy" id="em-prev-body">${esc(prevBody)}</p>
                  <div class="email-preview-box">${boxHtml}</div>
                  <div class="email-preview-foot">${esc(eLang === 'zh' ? '此为 Solmela 商城订单通知邮件，如有疑问请联系 support@solmela.com。' : 'Order update from Solmela Shop. Reply or email support@solmela.com with any questions.')}</div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div></div>`;
    }
    if (!isSame) requestAnimationFrame(() => modalRoot.querySelector('[role="dialog"]')?.focus({ preventScroll: true }));
  }

  function render() {
    const state = window.Store.get();
    document.documentElement.lang = isZh() ? 'zh-Hans' : 'en';
    let body = '';
    if (ui.tab === 'products') body = renderProducts(state);
    else if (ui.tab === 'orders') body = renderOrders(state);
    else if (ui.tab === 'shipping') body = renderShipping(state);
    else if (ui.tab === 'settings') body = renderSettings(state);
    else body = renderOverview(state);
    root.innerHTML = `<div class="admin-shell">${renderSidebar(state)}<main class="admin-main">${renderTopbar(state)}<div class="admin-container">${body}</div></main></div>`;
    renderModal(state);
  }

  function syncAdminLangDropdown() {
    const dd = document.getElementById('admin-lang-dropdown');
    if (!dd) return;
    dd.classList.toggle('open', Boolean(ui.langOpen));
    const btn = dd.querySelector('.lang-trigger');
    if (btn) btn.setAttribute('aria-expanded', String(Boolean(ui.langOpen)));
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && ui.modal) {
      const dialog = modalRoot.querySelector('[role="dialog"]');
      if (!dialog) return;
      const focusable = [...dialog.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select,textarea,[tabindex="0"]')].filter((x) => x.offsetParent !== null);
      if (focusable.length) {
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (!dialog.contains(document.activeElement)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
        else if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      return;
    }
    if (e.key !== 'Escape') return;
    if (ui.modal) {
      e.preventDefault();
      if (ui.modal.type === 'prod') ui.prodDraft = null;
      if (ui.modal.type === 'email') ui.emailDraft = null;
      ui.modal = null;
      renderModal(window.Store.get());
      return;
    }
    if (ui.langOpen) {
      ui.langOpen = false;
      syncAdminLangDropdown();
      document.getElementById('admin-lang-select')?.focus();
    }
  });

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) {
      if (ui.langOpen && !e.target.closest('#admin-lang-dropdown')) {
        ui.langOpen = false;
        syncAdminLangDropdown();
      }
      return;
    }
    const act = btn.dataset.action;
    if (act === 'toggle-admin-lang') { ui.langOpen = !ui.langOpen; syncAdminLangDropdown(); return; }
    if (act === 'pick-admin-lang') {
      const next = btn.dataset.lang;
      ui.langOpen = false;
      syncAdminLangDropdown();
      if (next && next !== lang()) {
        window.Store.setAdminLang(next);
        toast(next === 'zh' ? '后台已切换为中文' : 'Admin switched to English');
      }
      return;
    }
    if (act === 'remove-photo' || act === 'cover-photo') {
      const d = ui.prodDraft;
      const [photo] = d.images.splice(Number(btn.dataset.index), 1);
      if (act === 'cover-photo') d.images.unshift(photo);
      refreshPhotos(d);
      return;
    }
    if (act === 'close-bg' && e.target !== btn) return;
    if (act === 'close-modal' || act === 'close-bg') { ui.modal = null; ui.emailDraft = null; ui.prodDraft = null; renderModal(window.Store.get()); return; }
    if (act === 'tab') { ui.tab = btn.dataset.tab; render(); }
    else if (act === 'open-prod-form') {
      const st = window.Store.get();
      const ex = btn.dataset.id ? st.products.find((p) => p.id === btn.dataset.id) : null;
      ui.prodDraft = initProdDraft(ex, st.settings);
      ui.modal = { type: 'prod', id: btn.dataset.id || null };
      renderModal(st);
    }
    else if (act === 'set-prod-locale') {
      if (ui.prodDraft) { ui.prodDraft.editLocale = btn.dataset.locale; renderModal(window.Store.get()); }
    }
    else if (act === 'toggle-prod-state') {
      if (ui.prodDraft) {
        const c = btn.dataset.state;
        const set = new Set(ui.prodDraft.allowedStates || ['CA']);
        if (set.has(c)) {
          if (set.size === 1) { toast(L('Keep at least 1 state', '请至少保留 1 个限定州'), true); return; }
          set.delete(c);
        } else set.add(c);
        ui.prodDraft.allowedStates = Array.from(set);
        renderModal(window.Store.get());
      }
    }
    else if (act === 'set-policy-locale') {
      ui.policyLocale = btn.dataset.locale;
      render();
    }
    else if (act === 'remove-locale') {
      const code = btn.dataset.locale;
      if (window.Store.removeLocale(code)) {
        if (ui.policyDraft) delete ui.policyDraft[code];
        ui.policyLocale = isZh() ? 'zh' : 'en';
        render();
        toast(L(`Removed locale ${code}`, `已移除语种 ${code}`));
      }
    }
    else if (act === 'toggle-carrier') {
      const cr = btn.dataset.carrier;
      const cur = new Set(window.Store.get().settings.carriers || ['USPS', 'UPS']);
      if (cur.has(cr)) {
        if (cur.size === 1) { toast(L('Keep at least 1 carrier', '请至少保留 1 家承运商'), true); return; }
        cur.delete(cr);
      } else cur.add(cr);
      window.Store.updateSettings({ carriers: Array.from(cur) });
    }
    else if (act === 'toggle-email-tpl') {
      const t = (window.Store.get().emailTemplates || []).find((x) => x.id === btn.dataset.id);
      if (t) {
        window.Store.updateEmailTemplate(t.id, { enabled: !t.enabled });
        toast(!t.enabled ? L('Template enabled', '模板已启用') : L('Template paused', '模板已停用'));
      }
    }
    else if (act === 'open-email-tpl') {
      const t = (window.Store.get().emailTemplates || []).find((x) => x.id === btn.dataset.id);
      if (!t) return;
      ui.emailDraft = { lang: isZh() ? 'zh' : 'en', enabled: t.enabled, subject: { en: t.subject.en, zh: t.subject.zh }, body: { en: t.body.en, zh: t.body.zh } };
      ui.modal = { type: 'email', id: t.id };
      renderModal(window.Store.get());
    }
    else if (act === 'email-lang') {
      if (ui.emailDraft) { ui.emailDraft.lang = btn.dataset.lang; renderModal(window.Store.get()); }
    }
    else if (act === 'email-draft-toggle') {
      if (ui.emailDraft) { ui.emailDraft.enabled = !ui.emailDraft.enabled; renderModal(window.Store.get()); }
    }
    else if (act === 'insert-em-var') {
      const ta = document.getElementById('em-body');
      const token = btn.dataset.var || '';
      if (ta && ui.emailDraft) {
        const start = ta.selectionStart ?? ta.value.length;
        const end = ta.selectionEnd ?? ta.value.length;
        const next = ta.value.slice(0, start) + token + ta.value.slice(end);
        ta.value = next;
        ta.focus();
        ta.selectionStart = ta.selectionEnd = start + token.length;
        ui.emailDraft.body[ui.emailDraft.lang] = next;
        const sample = emailSampleVars(ui.modal.id, window.Store.get());
        const prevB = document.getElementById('em-prev-body');
        if (prevB) prevB.textContent = interpolateTpl(next, sample.vars);
      }
    }
    else if (act === 'reset-email-tpl') {
      const res = window.Store.resetEmailTemplate(btn.dataset.id);
      if (res.ok && res.template) {
        const t = res.template;
        ui.emailDraft = { lang: ui.emailDraft?.lang || (isZh() ? 'zh' : 'en'), enabled: t.enabled, subject: { en: t.subject.en, zh: t.subject.zh }, body: { en: t.body.en, zh: t.body.zh } };
        renderModal(window.Store.get());
        toast(L('Template restored to default', '已恢复默认模板'));
      }
    }
    else if (act === 'test-email-tpl') {
      toast(L(`Test preview sent to ${btn.dataset.to}`, `已发送测试邮件预览至 ${btn.dataset.to}`));
    }
    else if (act === 'toggle-prod') { window.Store.toggleProductStatus(btn.dataset.id); toast(L('Status updated', '商品状态已更新')); }
    else if (act === 'toggle-col-item') {
      const colKey = btn.dataset.col;
      const col = window.Store.getCollection(colKey);
      const res = window.Store.toggleCollectionItem(colKey, btn.dataset.id);
      if (res.ok) {
        const name = col ? colLabel(col, 'name') : colKey;
        const limit = PLACEMENT_PREVIEW_LIMITS[colKey] || 0;
        if (res.included) {
          const isBackup = limit > 0 && res.count > limit;
          toast(isBackup
            ? L(`Added to "${name}" as backup (top ${limit} displayed live)`, `已加入「${name}」作为候补（当前展示前 ${limit} 位）`)
            : L(`Added to "${name}"`, `已加入「${name}」`));
        } else {
          toast(L(`Removed from "${name}"`, `已移出「${name}」`));
        }
      }
    }
    else if (act === 'move-col-item') { window.Store.moveCollectionItem(btn.dataset.col, btn.dataset.id, Number(btn.dataset.delta)); }
    else if (act === 'toggle-col-backfill') {
      const col = window.Store.getCollection(btn.dataset.col);
      if (col) {
        const next = !col.autoBackfill;
        window.Store.setCollectionAutoBackfill(col.key, next);
        toast(next ? L('Auto-fill enabled', '已开启不足自动补齐') : L('Auto-fill disabled', '已关闭不足自动补齐'));
      }
    }
    else if (act === 'adj-stock') { window.Store.adjustStock(btn.dataset.id, Number(btn.dataset.delta)); }
    else if (act === 'order-filter') { ui.orderFilter = btn.dataset.filter; render(); }
    else if (act === 'open-order') { ui.modal = { type: 'order', id: btn.dataset.id }; renderModal(window.Store.get()); }
    else if (act === 'tx') {
      const r = window.Store.transitionOrder(btn.dataset.id, btn.dataset.tx, { carrier: btn.dataset.carrier, amount: btn.dataset.amt ? Number(btn.dataset.amt) : undefined, restock: btn.dataset.restock === '1' });
      if (r && r.ok) toast(L('Order updated', '订单已更新'));
      else toast(L('Action unavailable for current order status', '当前订单状态不支持此操作'), true);
    }
    else if (act === 'open-label') { ui.modal = { type: 'label', id: btn.dataset.id }; renderModal(window.Store.get()); }
    else if (act === 'print') { window.print(); }
    else if (act === 'set-region-mode') { window.Store.setRegionMode(btn.dataset.mode); toast(btn.dataset.mode === 'all' ? L('Switched to All U.S. shipping', '已切换为全美不限地区') : L('Switched to selected states', '已切换为指定地区模式')); }
    else if (act === 'toggle-zone') { if (!window.Store.toggleAllowedState(btn.dataset.state)) toast(L('Keep at least 1 state in selected mode', '指定地区模式下请至少保留 1 个州'), true); }
    else if (act === 'toggle-set') { const k = btn.dataset.key; window.Store.updateSettings({ [k]: !window.Store.get().settings[k] }); }
    else if (act === 'reset-all') { ui.policyDraft = null; ui.prodDraft = null; window.Store.resetAll(); ui.modal = null; toast(L('Reset complete', '已重置初始数据')); }
  });

  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.id === 'product-files') return addPhotos(ui.prodDraft, Array.from(el.files));
    if (el.dataset.actionChange === 'add-locale' && el.value) {
      const code = el.value;
      if (window.Store.addLocale(code)) {
        ui.policyLocale = code;
        render();
        toast(L(`Added locale: ${code}`, `已新增配置语种：${code}`));
      }
      return;
    }
    if (el.dataset.pdOverride && ui.prodDraft) {
      ui.prodDraft[el.dataset.pdOverride] = el.value;
      renderModal(window.Store.get());
      return;
    }
    if (el.dataset.pdCheck && ui.prodDraft) {
      ui.prodDraft[el.dataset.pdCheck] = el.checked;
      return;
    }
    if (el.dataset.pdField && ui.prodDraft) {
      ui.prodDraft[el.dataset.pdField] = el.value;
    }
  });

  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el.id === 'admin-order-search') {
      ui.orderSearch = el.value;
      const tbody = document.getElementById('admin-orders-tbody');
      if (!tbody) return;
      const st = window.Store.get();
      const a = A();
      const f = ui.orderFilter;
      const issueStatuses = ['label_error', 'delivery_issue', 'return_requested', 'cancelled', 'refunded', 'disputed'];
      const q = String(ui.orderSearch || '').trim().toLowerCase();
      const list = st.orders.filter((o) => {
        const okFilter = f === 'all' ? true : f === 'issues' ? issueStatuses.includes(o.status) : o.status === f;
        if (!okFilter) return false;
        if (!q) return true;
        return String(o.id || '').toLowerCase().includes(q)
          || String(o.shippingAddress?.name || '').toLowerCase().includes(q)
          || String(o.email || '').toLowerCase().includes(q);
      });
      tbody.innerHTML = list.length === 0
        ? `<tr><td colspan="7" style="text-align:center;color:var(--text-dim);padding:32px;">${esc(L('No matching orders', '未找到匹配订单'))}</td></tr>`
        : list.map((o) => `
          <tr style="cursor:pointer;" data-action="open-order" data-id="${o.id}">
            <td><div class="mono" style="font-weight:500;">${esc(o.id)}</div><div style="font-size:11px;color:var(--text-dim);">${window.Store.fmtDate(o.createdAt, lang())}</div></td>
            <td><div>${esc(o.shippingAddress.name)}</div><div style="font-size:11.5px;color:var(--text-dim);">${esc(o.shippingAddress.city)}, ${esc(o.shippingAddress.state)} ${esc(o.shippingAddress.zip)}</div></td>
            <td>${o.items.reduce((s, it) => s + it.qty, 0)}</td>
            <td style="font-size:12px;color:var(--text-muted);">${window.Store.fmtMoney(o.shippingFee)} / ${window.Store.fmtMoney(o.taxAmount)}</td>
            <td style="font-weight:500;">${window.Store.fmtMoney(o.total)}</td>
            <td><span class="pill ${STATUS_CLASS[o.status] || ''}">${esc(a.statuses[o.status] || o.status)}</span></td>
            <td><button class="btn btn-ghost btn-xs">→</button></td>
          </tr>`).join('');
      return;
    }
    if (el.dataset.polField) {
      const st = window.Store.get();
      const draft = ensurePolicyDraft(st.settings);
      if (!draft[ui.policyLocale]) draft[ui.policyLocale] = { shippingAddendum: '', returnPolicy: '', safetyNotice: '' };
      draft[ui.policyLocale][el.dataset.polField] = el.value;
      return;
    }
    if (el.dataset.pdField && ui.prodDraft) {
      ui.prodDraft[el.dataset.pdField] = el.value;
      return;
    }
    if (el.dataset.pdLoc && ui.prodDraft) {
      const loc = ui.prodDraft.editLocale;
      if (!ui.prodDraft.locales[loc]) ui.prodDraft.locales[loc] = { title: '', description: '', shippingNote: '' };
      ui.prodDraft.locales[loc][el.dataset.pdLoc] = el.value;
      return;
    }
    const f = el.dataset.emField;
    if (!f || !ui.emailDraft || !ui.modal || ui.modal.type !== 'email') return;
    const eLang = ui.emailDraft.lang === 'zh' ? 'zh' : 'en';
    ui.emailDraft[f][eLang] = el.value;
    const sample = emailSampleVars(ui.modal.id, window.Store.get());
    if (f === 'subject') {
      const prevEl = document.getElementById('em-prev-subject');
      if (prevEl) prevEl.textContent = interpolateTpl(el.value, sample.vars);
    } else if (f === 'body') {
      const prevEl = document.getElementById('em-prev-body');
      if (prevEl) prevEl.textContent = interpolateTpl(el.value, sample.vars);
    }
  });

  document.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    const fd = new FormData(form);
    if (form.dataset.form === 'email-save' && ui.modal?.type === 'email' && ui.emailDraft) {
      const subjEn = String(ui.emailDraft.subject.en || '').trim();
      const subjZh = String(ui.emailDraft.subject.zh || '').trim();
      const bodyEn = String(ui.emailDraft.body.en || '').trim();
      const bodyZh = String(ui.emailDraft.body.zh || '').trim();
      if (!subjEn || !subjZh || !bodyEn || !bodyZh) {
        toast(L('Subject and body are required for every language (including hidden tabs)', '各语种（含当前未显示的标签页）的主题与正文均不能为空'), true);
        return;
      }
      window.Store.updateEmailTemplate(ui.modal.id, {
        enabled: ui.emailDraft.enabled,
        subject: { en: String(ui.emailDraft.subject.en || '').trim(), zh: String(ui.emailDraft.subject.zh || '').trim() },
        body: { en: String(ui.emailDraft.body.en || ''), zh: String(ui.emailDraft.body.zh || '') }
      });
      ui.modal = null; ui.emailDraft = null; render();
      toast(L('Email template saved', '邮件模板已保存'));
    } else if (form.dataset.form === 'ship-rates-save') {
      const cur = window.Store.get().settings;
      const dMin = Math.max(1, Number(fd.get('dispatchMin') || 2));
      const dMax = Math.max(dMin, Number(fd.get('dispatchMax') || dMin));
      const tMin = Math.max(1, Number(fd.get('transitMin') || 2));
      const tMax = Math.max(tMin, Number(fd.get('transitMax') || tMin));
      window.Store.updateSettings({
        flatShippingUsd: Math.max(0, Number(fd.get('flatShippingUsd') || 0)),
        freeShippingOverUsd: cur.freeShippingEnabled ? Math.max(1, Number(fd.get('freeShippingOverUsd') || 75)) : cur.freeShippingOverUsd,
        dispatchDays: [dMin, dMax],
        transitDays: [tMin, tMax],
        shippingLineLabel: String(fd.get('shippingLineLabel') || 'Shipping').trim() || 'Shipping',
        carrierPreset: String(fd.get('carrierPreset') || 'shippo'),
        originLabel: String(fd.get('originLabel') || 'SOLMELA FULFILLMENT · LOS ANGELES, CA 90012').trim()
      });
      toast(L('Rates & fulfillment saved', '运费与履约参数已保存'));
    } else if (form.dataset.form === 'ship-policy-save') {
      const st = window.Store.get();
      const draft = ensurePolicyDraft(st.settings);
      const nextLocales = Object.assign({}, st.settings.policyLocales || {});
      Object.keys(draft).forEach((code) => {
        nextLocales[code] = {
          shippingAddendum: String(draft[code].shippingAddendum || '').trim(),
          returnPolicy: String(draft[code].returnPolicy || '').trim(),
          safetyNotice: String(draft[code].safetyNotice || '').trim()
        };
      });
      if (!nextLocales.en?.returnPolicy) {
        nextLocales.en = Object.assign({}, nextLocales.en, { returnPolicy: 'Unopened physical goods may be returned within 30 days of delivery for a full refund.' });
      }
      window.Store.updateSettings({ policyLocales: nextLocales });
      ui.policyDraft = null;
      render();
      toast(L('Multi-language policy copy saved', '多语言政策文案已保存'));
    } else if (form.dataset.form === 'prod-save' && ui.prodDraft) {
      const d = ui.prodDraft;
      const enTitle = String(d.locales.en?.title || '').trim();
      if (!enTitle) {
        d.editLocale = 'en';
        renderModal(window.Store.get());
        toast(L('Default English title is required', '请填写默认英文（English）商品名称'), true);
        return;
      }
      const cleanLocales = {};
      Object.keys(d.locales).forEach((code) => {
        cleanLocales[code] = {
          title: String(d.locales[code].title || '').trim(),
          description: String(d.locales[code].description || '').trim(),
          shippingNote: String(d.locales[code].shippingNote || '').trim()
        };
      });
      const dMin = Math.max(1, Number(d.dispatchMin || 2));
      const dMax = Math.max(dMin, Number(d.dispatchMax || dMin));
      const skuVal = String(d.sku || '').trim();
      const priceVal = Number(d.priceUsd);
      const existingProd = d.id ? window.Store.get().products.find((x) => x.id === d.id) : null;
      const minOnHand = existingProd ? Number(existingProd.reserved || 0) : 0;
      const rawOnHand = Number(d.onHand);
      if (d.uploading) return toast(L('Wait for upload to finish', '请等待图片处理完成'), true);
      if (!skuVal) return toast(L('SKU is required', '请填写商品 SKU 编号'), true);
      if (!Number.isFinite(priceVal) || priceVal <= 0) return toast(L('Enter a valid price greater than 0', '请填写大于 0 的有效售价'), true);
      if (!Number.isFinite(rawOnHand) || rawOnHand < minOnHand) {
        return toast(L(`Stock cannot be less than reserved (${minOnHand})`, `库存数量不能小于已预占数（${minOnHand}）`), true);
      }
      if (!d.images.length) return toast(L('Upload at least one product photo', '请上传至少一张商品图片'), true);
      const saved = window.Store.upsertProduct({
        id: d.id || undefined,
        sku: skuVal,
        title: enTitle,
        titleZh: cleanLocales.zh?.title || enTitle,
        handle: enTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-') || ('sku-' + Date.now()),
        category: d.category || 'Lifestyle',
        priceUsd: +priceVal.toFixed(2),
        weightOz: Math.max(1, Number(d.weightOz || 8)),
        dimensions: String(d.dimensions || '6 × 4 × 1 in').trim() || '6 × 4 × 1 in',
        onHand: Math.round(rawOnHand),
        status: d.status || 'active',
        image: d.images[0],
        extraImages: d.images.slice(1),
        description: cleanLocales.en?.description || '',
        descriptionZh: cleanLocales.zh?.description || cleanLocales.en?.description || '',
        prop65: Boolean(d.prop65),
        locales: cleanLocales,
        shippingRule: d.shippingRule || 'inherit',
        customShippingUsd: Math.max(0, Number(d.customShippingUsd || 0)),
        dispatchMode: d.dispatchMode || 'inherit',
        dispatchDays: [dMin, dMax],
        regionOverride: d.regionOverride === 'selected' && d.allowedStates.length ? 'selected' : 'inherit',
        allowedStates: d.regionOverride === 'selected' ? d.allowedStates.slice() : []
      });
      if (!saved) return toast(L('Storage full. Remove photos or use smaller files.', '浏览器存储空间不足，请减少图片或上传更小的图片。'), true);
      ui.modal = null;
      ui.prodDraft = null;
      render();
      toast(L('Product saved', '商品已保存'));
    }
  });

  modalRoot.addEventListener('wheel', guardModalWheel, { passive: false });
  modalRoot.addEventListener('touchmove', (e) => {
    if (!e.target.closest('textarea, .modal, .drawer-body')) e.preventDefault();
  }, { passive: false });

  const ambientHost = document.getElementById('admin-celestial-host');
  if (ambientHost && window.Celestial) {
    ambientHost.innerHTML = window.Celestial.renderStage();
    window.Celestial.mount(ambientHost);
  }

  window.Store.subscribe(render);
  render();
})();
