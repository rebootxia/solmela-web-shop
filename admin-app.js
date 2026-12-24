/* Standalone Admin Operations Console (admin.html) — real-time cross-tab sync with index.html */
(function () {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const X_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>`;

  const ui = { tab: 'overview', orderFilter: 'all', modal: null };
  const root = document.getElementById('admin-app');
  const modalRoot = document.getElementById('modal-root');
  const toastRoot = document.getElementById('toast-root');

  const lang = () => window.Store.getLang('zh');
  const A = () => window.I18N[lang()].admin;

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

  function renderSidebar(state) {
    const a = A();
    const pending = state.orders.filter((o) => ['paid', 'ready_to_ship', 'label_error', 'return_requested'].includes(o.status)).length;
    const items = [
      ['overview', a.nav.overview, ''],
      ['products', a.nav.products, state.products.length],
      ['orders', a.nav.orders, pending || ''],
      ['shipping', a.nav.shipping, ''],
      ['waitlist', a.nav.waitlist, state.waitlist.length],
      ['settings', a.nav.settings, '']
    ];
    return `
      <aside class="admin-side">
        <div class="admin-side-brand">
          <div style="font-size:15px;font-weight:700;letter-spacing:0.04em;color:#fff;">${esc(a.brand)}</div>
          <div style="font-size:11.5px;color:var(--text-dim);margin-top:2px;">${esc(a.sub)}</div>
        </div>
        ${items.map(([k, lab, cnt]) => `
          <button class="admin-nav-btn ${ui.tab === k ? 'active' : ''}" data-action="tab" data-tab="${k}">
            <span>${esc(lab)}</span>
            ${cnt !== '' ? `<span class="pill ${ui.tab === k ? 'pill-cyan' : ''}" style="padding:1px 7px;font-size:10.5px;">${cnt}</span>` : ''}
          </button>
        `).join('')}
        <div class="admin-side-foot">
          <div class="lang-toggle" style="width:fit-content;">
            <button class="${lang() === 'en' ? 'active' : ''}" data-action="set-lang" data-lang="en">EN</button>
            <button class="${lang() === 'zh' ? 'active' : ''}" data-action="set-lang" data-lang="zh">中文</button>
          </div>
          <a href="./store.html#shop" target="_blank" rel="noopener" class="btn btn-ghost btn-xs" style="justify-content:flex-start;">${esc(a.openSite)}</a>
        </div>
      </aside>
    `;
  }

  function renderOverview(state) {
    const a = A();
    const isLive = state.settings.storefrontMode === 'live';
    const gross = state.orders.filter((o) => !['cancelled', 'refunded'].includes(o.status)).reduce((s, o) => s + o.total, 0);
    const toShip = state.orders.filter((o) => ['paid', 'ready_to_ship', 'label_error'].includes(o.status)).length;
    const activeSkus = state.products.filter((p) => p.status === 'active').length;
    const byState = {};
    state.waitlist.forEach((w) => { byState[w.state] = (byState[w.state] || 0) + 1; });
    const sorted = Object.entries(byState).sort((x, y) => y[1] - x[1]);
    const maxW = sorted[0]?.[1] || 1;

    return `
      <div class="admin-head">
        <div><h1>${esc(a.ovTitle)}</h1><p>${esc(a.ovDesc)}</p></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
          <div class="seg">
            <button class="${!isLive ? 'active' : ''}" data-action="set-mode" data-mode="coming_soon">${esc(a.modeSoon)}</button>
            <button class="${isLive ? 'active' : ''}" data-action="set-mode" data-mode="live">${esc(a.modeLive)}</button>
          </div>
          <button class="btn btn-primary btn-sm" data-action="open-prod-form">${esc(a.newProd)}</button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">${esc(a.kpiSales)}</div><div class="kpi-val">${window.Store.fmtMoney(gross)}</div><div class="kpi-sub">${esc((state.settings.allowedStates || ['CA']).join(', '))}</div></div>
        <div class="kpi-card"><div class="kpi-label">${esc(a.kpiFulfill)}</div><div class="kpi-val" style="color:${toShip ? 'var(--gold)' : '#fff'};">${toShip}</div><div class="kpi-sub">${state.orders.length} orders</div></div>
        <div class="kpi-card"><div class="kpi-label">${esc(a.kpiSkus)}</div><div class="kpi-val" style="color:var(--cyan);">${activeSkus} / ${state.products.length}</div><div class="kpi-sub">${state.products.filter((p) => window.Store.availableOf(p) === 0).length} OOS</div></div>
        <div class="kpi-card"><div class="kpi-label">${esc(a.kpiWaitlist)}</div><div class="kpi-val" style="color:var(--violet);">${state.waitlist.length}</div><div class="kpi-sub">${sorted.length} states</div></div>
      </div>

      <div class="grid-2">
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
        <div class="card card-pad">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h3 style="margin:0;font-size:15px;font-weight:500;">${esc(a.demandByState)}</h3>
            <button class="btn btn-ghost btn-xs" data-action="tab" data-tab="waitlist">${esc(a.viewAll)}</button>
          </div>
          ${sorted.slice(0, 6).map(([st, cnt]) => `
            <div class="bar-row"><span class="mono">${esc(st)} ${state.settings.allowedStates.includes(st) ? '✓' : ''}</span><div class="bar-track"><div class="bar-fill" style="width:${(cnt / maxW) * 100}%"></div></div><span style="text-align:right;color:var(--text-muted);">${cnt}</span></div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderProducts(state) {
    const a = A();
    return `
      <div class="admin-head"><div><h1>${esc(a.prodTitle)}</h1><p>${esc(a.prodDesc)}</p></div><button class="btn btn-primary btn-sm" data-action="open-prod-form">${esc(a.newProd)}</button></div>
      <div class="card table-wrap"><table class="tbl"><thead><tr>
        <th>${esc(a.colProd)}</th><th>${esc(a.colCat)}</th><th>${esc(a.colPrice)}</th><th>${esc(a.colWeight)}</th><th>${esc(a.colStock)}</th><th>${esc(a.colStatus)}</th><th>${esc(a.colAct)}</th>
      </tr></thead><tbody>
        ${state.products.map((p) => {
          const av = window.Store.availableOf(p);
          return `<tr>
            <td><div class="tbl-prod"><img src="${esc(p.image)}" alt="" onerror="this.src=window.SVG_FALLBACK('${esc(p.title)}')" /><div><div style="font-weight:500;">${esc(lang() === 'zh' ? (p.titleZh || p.title) : p.title)}</div><div class="mono" style="font-size:11px;color:var(--text-dim);">${esc(p.sku)}${p.prop65 ? ' · Prop 65' : ''}</div></div></div></td>
            <td>${esc(lang() === 'zh' ? (p.category === 'Decks' ? '卡组' : p.category === 'Lifestyle' ? '生活方式' : '礼盒套装') : p.category)}</td><td>${window.Store.fmtMoney(p.priceUsd)}</td><td style="color:var(--text-muted);">${esc(p.weightOz)} oz</td>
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
    const filters = [['all', a.filterAll], ['paid', a.filterPaid], ['ready_to_ship', a.filterReady], ['shipped', a.filterShipped], ['delivered', a.filterDelivered], ['issues', a.filterEx]];
    const list = state.orders.filter((o) => f === 'all' ? true : f === 'issues' ? ['label_error', 'delivery_issue', 'return_requested', 'cancelled', 'refunded', 'disputed'].includes(o.status) : o.status === f);
    return `
      <div class="admin-head"><div><h1>${esc(a.ordTitle)}</h1><p>${esc(a.ordDesc)}</p></div></div>
      <div class="seg" style="margin-bottom:16px;flex-wrap:wrap;">${filters.map(([k, lab]) => `<button class="${f === k ? 'active' : ''}" data-action="order-filter" data-filter="${k}">${esc(lab)}</button>`).join('')}</div>
      <div class="card table-wrap"><table class="tbl"><thead><tr><th>Order</th><th>Recipient</th><th>Qty</th><th>Ship / Tax</th><th>Total</th><th>Status</th><th></th></tr></thead><tbody>
        ${list.length === 0 ? `<tr><td colspan="7" style="text-align:center;color:var(--text-dim);padding:32px;">—</td></tr>` : list.map((o) => `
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
    const handlingWarn = /handling/i.test(s.shippingLineLabel || '');
    const states = ['CA', 'NY', 'WA', 'OR', 'TX', 'AZ', 'NV', 'CO', 'FL', 'IL'];
    return `
      <div class="admin-head"><div><h1>${esc(a.shipTitle)}</h1><p>${esc(a.shipDesc)}</p></div></div>
      <div class="grid-2" style="align-items:start;">
        <div class="card card-pad">
          <h3 style="margin:0 0 6px;font-size:16px;font-weight:500;">${esc(a.zoneTitle)}</h3>
          <p style="margin:0 0 10px;font-size:12.5px;color:var(--text-muted);">${esc(a.zoneDesc)}</p>
          <div class="state-grid">${states.map((c) => { const on = (s.allowedStates || []).includes(c); return `<button class="state-chip ${on ? 'active' : ''}" data-action="toggle-zone" data-state="${c}">${c} ${on ? '✓' : '+'}</button>`; }).join('')}</div>
          <hr style="border:none;border-top:1px solid var(--border);margin:22px 0;" />
          <h3 style="margin:0 0 12px;font-size:16px;font-weight:500;">${esc(a.ratesTitle)}</h3>
          <form data-form="ship-save">
            <div class="form-row">
              <div class="field"><label>${esc(a.flatRate)}</label><input class="input" type="number" step="0.01" min="0" name="flatShippingUsd" value="${esc(s.flatShippingUsd)}" /></div>
              <div class="field"><label>${esc(a.freeOver)}</label><input class="input" type="number" step="1" min="0" name="freeShippingOverUsd" value="${esc(s.freeShippingOverUsd)}" /></div>
            </div>
            <div class="field"><label>${esc(a.lineLabel)}</label><input class="input" type="text" name="shippingLineLabel" value="${esc(s.shippingLineLabel)}" /><span class="field-hint">${esc(a.lineHint)}</span></div>
            ${handlingWarn ? `<div class="callout callout-coral">${esc(a.handlingWarn(s.shippingLineLabel))}</div>` : `<div class="callout callout-cyan">✓ ${esc(a.handlingOk)}</div>`}
            <div class="field"><label>${esc(a.labelTool)}</label>
              <select class="select" name="carrierPreset">
                <option value="pirateship" ${s.carrierPreset === 'pirateship' ? 'selected' : ''}>Pirate Ship ($0/mo · USPS / UPS)</option>
                <option value="shippo" ${s.carrierPreset === 'shippo' ? 'selected' : ''}>Shippo Starter ($0/mo · Multi-carrier + API)</option>
                <option value="easypost" ${s.carrierPreset === 'easypost' ? 'selected' : ''}>EasyPost (API-first)</option>
              </select>
            </div>
            <button class="btn btn-primary btn-sm" type="submit">${esc(a.saveBtn)}</button>
          </form>
        </div>
        <div class="card card-pad">
          <h3 style="margin:0 0 12px;font-size:16px;font-weight:500;">${esc(a.taxControls)}</h3>
          <div class="toggle-row"><div><div style="font-size:13.5px;font-weight:500;">${esc(a.taxShip)}</div><div style="font-size:11.5px;color:var(--text-dim);">${esc(a.taxShipSub)}</div></div><button class="switch ${s.shippingTaxable ? 'on' : ''}" data-action="toggle-set" data-key="shippingTaxable"></button></div>
          <div class="toggle-row"><div><div style="font-size:13.5px;font-weight:500;">${esc(a.prop65)}</div><div style="font-size:11.5px;color:var(--text-dim);">${esc(a.prop65Sub)}</div></div><button class="switch ${s.prop65Enabled ? 'on' : ''}" data-action="toggle-set" data-key="prop65Enabled"></button></div>
          <div class="toggle-row"><div><div style="font-size:13.5px;font-weight:500;">${esc(a.finalSale)}</div><div style="font-size:11.5px;color:var(--text-dim);">${esc(a.finalSaleSub)}</div></div><button class="switch ${s.returnPolicyFinalSale ? 'on' : ''}" data-action="toggle-set" data-key="returnPolicyFinalSale"></button></div>
          <div class="callout" style="margin-top:16px;font-size:12px;">
            <strong style="color:#fff;">CDTFA ZIP Reference</strong><br/>
            <code>941xx</code> SF 8.625% · <code>900xx</code> LA 9.50% · <code>921xx</code> SD 7.75% · <code>943xx</code> Santa Clara 9.125% · Other CA 7.25%
          </div>
        </div>
      </div>
    `;
  }

  function renderWaitlist(state) {
    const a = A();
    return `
      <div class="admin-head"><div><h1>${esc(a.wlTitle)}</h1><p>${esc(a.wlDesc)}</p></div><button class="btn btn-cyan btn-sm" data-action="export-csv">${esc(a.exportCsv)}</button></div>
      <div class="card table-wrap"><table class="tbl"><thead><tr><th>Email</th><th>State</th><th>Source</th><th>Note</th><th>Created</th></tr></thead><tbody>
        ${state.waitlist.map((w) => `<tr><td>${esc(w.email)}</td><td><span class="pill ${state.settings.allowedStates.includes(w.state) ? 'pill-green' : 'pill-gold'}">${esc(w.state)}</span></td><td><span class="pill">${esc(w.source)}</span></td><td style="color:var(--text-muted);">${esc(w.note || '—')}</td><td style="color:var(--text-dim);font-size:12px;">${window.Store.fmtDate(w.createdAt, lang())}</td></tr>`).join('')}
      </tbody></table></div>
    `;
  }

  function renderSettings(state) {
    const a = A();
    const isLive = state.settings.storefrontMode === 'live';
    return `
      <div class="admin-head"><div><h1>${esc(a.setTitle)}</h1><p>${esc(a.setDesc)}</p></div><button class="btn btn-danger btn-sm" data-action="reset-all">${esc(a.resetBtn)}</button></div>
      <div class="card card-pad" style="margin-bottom:20px;">
        <div class="toggle-row" style="margin:0;">
          <div><div style="font-size:15px;font-weight:500;">${esc(a.modeCardTitle)}</div><div style="font-size:12.5px;color:var(--text-muted);">${esc(a.modeCardSub)}</div></div>
          <div class="seg">
            <button class="${!isLive ? 'active' : ''}" data-action="set-mode" data-mode="coming_soon">${esc(a.modeSoon)}</button>
            <button class="${isLive ? 'active' : ''}" data-action="set-mode" data-mode="live">${esc(a.modeLive)}</button>
          </div>
        </div>
      </div>
      <div class="grid-2">
        ${[
          ['1. Order Confirmed', 'Subject: Your Solmela order #{{order_no}} is confirmed', 'Itemized subtotal, separately stated Shipping line, CA tax, and guest tracking link.'],
          ['2. Shipped + Tracking', 'Subject: Your Solmela order is on the way', 'Carrier, tracking number, and California delivery window.'],
          ['3. Cancelled / Refunded', 'Subject: Refund issued for #{{order_no}}', 'Original-method refund summary and restock note.'],
          ['4. State Expansion Alert', 'Subject: We now ship to {{state}}', 'Triggered when a new state opens (CAN-SPAM unsubscribe included).']
        ].map(([ti, sub, d]) => `<div class="card card-pad"><span class="pill pill-cyan" style="margin-bottom:8px;">${esc(ti)}</span><div style="font-size:13.5px;font-weight:500;margin-bottom:6px;">${esc(sub)}</div><p style="margin:0;font-size:12.5px;color:var(--text-muted);">${esc(d)}</p></div>`).join('')}
      </div>
    `;
  }

  function renderModal(state) {
    if (!ui.modal) { modalRoot.innerHTML = ''; return; }
    const m = ui.modal;
    const a = A();
    if (m.type === 'order') {
      const o = state.orders.find((x) => x.id === m.id);
      if (!o) { modalRoot.innerHTML = ''; return; }
      const refd = o.refunds.reduce((s, r) => s + r.amount, 0);
      const rem = Math.max(0, +(o.total - refd).toFixed(2));
      modalRoot.innerHTML = `<div class="overlay overlay-drawer" data-action="close-bg"><div class="drawer drawer-lg">
        <div class="drawer-head"><div style="display:flex;align-items:center;gap:10px;"><h3 class="mono">${esc(o.id)}</h3><span class="pill ${STATUS_CLASS[o.status] || ''}">${esc(a.statuses[o.status] || o.status)}</span></div><button class="icon-btn" data-action="close-modal">${X_SVG}</button></div>
        <div class="drawer-body">
          <div class="card" style="padding:14px 16px;margin-bottom:14px;background:rgba(14,15,19,0.5);">
            <div style="font-size:14px;font-weight:500;">${esc(o.shippingAddress.name)} · ${esc(o.email)}</div>
            <div style="font-size:13px;color:var(--text-muted);">${esc(o.shippingAddress.line1)}, ${esc(o.shippingAddress.city)}, ${esc(o.shippingAddress.state)} ${esc(o.shippingAddress.zip)}</div>
          </div>
          <div class="card" style="padding:14px 16px;margin-bottom:14px;background:rgba(14,15,19,0.5);">
            ${o.items.map((it) => `<div style="display:flex;justify-content:space-between;font-size:13px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,0.05);"><span>${esc(it.title)} (${esc(it.variant)}) × ${it.qty}</span><span>${window.Store.fmtMoney(it.unitPrice * it.qty)}</span></div>`).join('')}
            <div class="summary-line" style="margin-top:8px;"><span>Subtotal</span><span>${window.Store.fmtMoney(o.subtotal)}</span></div>
            <div class="summary-line"><span>${esc(o.shippingLabel)}</span><span>${window.Store.fmtMoney(o.shippingFee)}</span></div>
            <div class="summary-line"><span>Tax (${esc(o.taxLabel)})</span><span>${window.Store.fmtMoney(o.taxAmount)}</span></div>
            <div class="summary-line summary-total"><span>Total</span><span>${window.Store.fmtMoney(o.total)}</span></div>
            ${refd > 0 ? `<div class="summary-line" style="color:var(--coral);"><span>Refunded</span><span>−${window.Store.fmtMoney(refd)}</span></div>` : ''}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;">
            ${o.status === 'paid' ? `<button class="btn btn-primary btn-xs" data-action="tx" data-id="${o.id}" data-tx="ready">Mark Ready</button><button class="btn btn-danger btn-xs" data-action="tx" data-id="${o.id}" data-tx="cancel_refund">Cancel &amp; Refund</button>` : ''}
            ${['ready_to_ship', 'label_error'].includes(o.status) ? `<button class="btn btn-primary btn-xs" data-action="tx" data-id="${o.id}" data-tx="buy_label" data-carrier="USPS">Buy USPS ($5.38)</button><button class="btn btn-cyan btn-xs" data-action="tx" data-id="${o.id}" data-tx="buy_label" data-carrier="UPS">Buy UPS ($6.45)</button>${o.status === 'ready_to_ship' ? `<button class="btn btn-ghost btn-xs" data-action="tx" data-id="${o.id}" data-tx="label_error">Label Error</button>` : ''}` : ''}
            ${o.status === 'shipped' ? `<button class="btn btn-primary btn-xs" data-action="tx" data-id="${o.id}" data-tx="deliver">Mark Delivered</button><button class="btn btn-danger btn-xs" data-action="tx" data-id="${o.id}" data-tx="delivery_issue">Delivery Issue</button>` : ''}
            ${o.shipment ? `<button class="btn btn-cyan btn-xs" data-action="open-label" data-id="${o.id}">Print 4×6 Label</button>` : ''}
            ${['delivered', 'return_requested', 'delivery_issue'].includes(o.status) && rem > 0 ? `<button class="btn btn-danger btn-xs" data-action="tx" data-id="${o.id}" data-tx="refund" data-amt="${rem}" data-restock="1">Full Refund (${window.Store.fmtMoney(rem)})</button><button class="btn btn-ghost btn-xs" data-action="tx" data-id="${o.id}" data-tx="refund" data-amt="${(rem / 2).toFixed(2)}" data-restock="0">50% Refund</button>` : ''}
            ${['paid', 'shipped', 'delivered'].includes(o.status) ? `<button class="btn btn-ghost btn-xs" data-action="tx" data-id="${o.id}" data-tx="dispute">Chargeback</button>` : ''}
          </div>
          ${o.shipment ? `<div class="callout callout-cyan"><strong>${esc(o.shipment.carrier)} ${esc(o.shipment.service)}</strong> · <span class="mono">${esc(o.shipment.trackingNo)}</span></div>` : ''}
          <div class="timeline">${o.logs.map((l) => `<div class="tl-item"><div class="tl-dot"></div><div class="tl-content"><strong>${esc(l.msg)}</strong><span>${window.Store.fmtDate(l.at, lang())}</span></div></div>`).join('')}</div>
        </div>
      </div></div>`;
    } else if (m.type === 'label') {
      const o = state.orders.find((x) => x.id === m.id);
      if (!o || !o.shipment) { modalRoot.innerHTML = ''; return; }
      modalRoot.innerHTML = `<div class="overlay" data-action="close-bg"><div class="modal modal-sm"><div class="modal-head"><h2>4×6 Shipping Label</h2><button class="icon-btn" data-action="close-modal">${X_SVG}</button></div><div class="modal-body">
        <div class="ship-label"><div class="ship-label-top"><div class="ship-label-g">${esc(o.shipment.carrier === 'UPS' ? 'G' : 'GA')}</div><div style="text-align:right;font-size:11px;"><strong>${esc(o.shipment.carrier)} ${esc(o.shipment.service)}</strong><br/>${esc(o.id)} · ${window.Store.fmtMoney(o.shipment.labelCost)}</div></div>
        <div style="font-size:11px;margin-top:12px;color:#444;"><strong>FROM:</strong><br/>SOLMELA FULFILLMENT<br/>LOS ANGELES, CA 90012</div>
        <div style="font-size:15px;margin-top:18px;padding-left:16px;font-weight:700;line-height:1.35;">${esc(o.shippingAddress.name.toUpperCase())}<br/>${esc(o.shippingAddress.line1.toUpperCase())}<br/>${esc(o.shippingAddress.city.toUpperCase())}, ${esc(o.shippingAddress.state)} ${esc(o.shippingAddress.zip)}</div>
        <div class="ship-label-barcode"><div class="barcode-bars"></div><div class="mono" style="font-size:12px;font-weight:700;">${esc(o.shipment.trackingNo)}</div></div></div>
        <div style="display:flex;gap:10px;justify-content:center;margin-top:18px;"><button class="btn btn-primary btn-sm" data-action="print">Print</button><button class="btn btn-ghost btn-sm" data-action="close-modal">Close</button></div>
      </div></div></div>`;
    } else if (m.type === 'prod') {
      const ex = m.id ? state.products.find((p) => p.id === m.id) : null;
      const p = ex || { id: '', sku: 'SLM-' + Math.floor(100 + Math.random() * 899), title: '', titleZh: '', category: 'Lifestyle', priceUsd: 38, weightOz: 10, dimensions: '6 × 4 × 1 in', onHand: 20, status: 'active', prop65: false, image: './assets/deck.jpg', description: '', descriptionZh: '' };
      modalRoot.innerHTML = `<div class="overlay" data-action="close-bg"><div class="modal modal-sm"><div class="modal-head"><h2>${ex ? esc(a.edit) : esc(a.newProd)}</h2><button class="icon-btn" data-action="close-modal">${X_SVG}</button></div>
        <form class="modal-body" data-form="prod-save"><input type="hidden" name="id" value="${esc(p.id)}" />
          <div class="form-row"><div class="field"><label>Title (EN) *</label><input class="input" name="title" value="${esc(p.title)}" required /></div><div class="field"><label>商品名称 (中文)</label><input class="input" name="titleZh" value="${esc(p.titleZh || '')}" /></div></div>
          <div class="form-row"><div class="field"><label>SKU *</label><input class="input mono" name="sku" value="${esc(p.sku)}" required /></div><div class="field"><label>Category</label><select class="select" name="category">${['Decks', 'Lifestyle', 'Sets'].map((c) => `<option value="${c}" ${p.category === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div></div>
          <div class="form-row-3"><div class="field"><label>Price (USD)</label><input class="input" type="number" step="0.01" min="1" name="priceUsd" value="${esc(p.priceUsd)}" required /></div><div class="field"><label>Weight (oz)</label><input class="input" type="number" min="1" name="weightOz" value="${esc(p.weightOz)}" required /></div><div class="field"><label>Stock</label><input class="input" type="number" min="0" name="onHand" value="${esc(p.onHand)}" required /></div></div>
          <div class="form-row"><div class="field"><label>Status</label><select class="select" name="status"><option value="active" ${p.status === 'active' ? 'selected' : ''}>Active</option><option value="draft" ${p.status === 'draft' ? 'selected' : ''}>Draft</option></select></div><div class="field"><label>Artwork</label><select class="select" name="image">${window.ART_PRESETS.map((ap) => `<option value="${ap.src}" ${p.image === ap.src ? 'selected' : ''}>${esc(ap.label)}</option>`).join('')}</select></div></div>
          <div class="field"><label>Description (EN)</label><textarea class="textarea" name="description">${esc(p.description || '')}</textarea></div>
          <div class="field"><label>商品描述 (中文)</label><textarea class="textarea" name="descriptionZh">${esc(p.descriptionZh || '')}</textarea></div>
          <label style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--text-muted);margin-bottom:16px;"><input type="checkbox" name="prop65" ${p.prop65 ? 'checked' : ''} /> California Prop 65 warning</label>
          <div style="display:flex;gap:10px;justify-content:flex-end;"><button type="button" class="btn btn-ghost btn-sm" data-action="close-modal">Cancel</button><button type="submit" class="btn btn-primary btn-sm">Save</button></div>
        </form></div></div>`;
    }
  }

  function render() {
    const state = window.Store.get();
    document.documentElement.lang = lang() === 'zh' ? 'zh-Hans' : 'en';
    let body = '';
    if (ui.tab === 'products') body = renderProducts(state);
    else if (ui.tab === 'orders') body = renderOrders(state);
    else if (ui.tab === 'shipping') body = renderShipping(state);
    else if (ui.tab === 'waitlist') body = renderWaitlist(state);
    else if (ui.tab === 'settings') body = renderSettings(state);
    else body = renderOverview(state);
    root.innerHTML = `<div class="admin-shell">${renderSidebar(state)}<main class="admin-main">${body}</main></div>`;
    renderModal(state);
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const act = btn.dataset.action;
    if (act === 'close-bg' && e.target !== btn) return;
    if (act === 'close-modal' || act === 'close-bg') { ui.modal = null; renderModal(window.Store.get()); return; }
    if (act === 'tab') { ui.tab = btn.dataset.tab; render(); }
    else if (act === 'set-lang') { window.Store.setLang(btn.dataset.lang); }
    else if (act === 'set-mode') { window.Store.updateSettings({ storefrontMode: btn.dataset.mode }); toast(btn.dataset.mode === 'live' ? A().modeLive : A().modeSoon); }
    else if (act === 'open-prod-form') { ui.modal = { type: 'prod', id: btn.dataset.id || null }; renderModal(window.Store.get()); }
    else if (act === 'toggle-prod') { window.Store.toggleProductStatus(btn.dataset.id); toast('Updated'); }
    else if (act === 'adj-stock') { window.Store.adjustStock(btn.dataset.id, Number(btn.dataset.delta)); }
    else if (act === 'order-filter') { ui.orderFilter = btn.dataset.filter; render(); }
    else if (act === 'open-order') { ui.modal = { type: 'order', id: btn.dataset.id }; renderModal(window.Store.get()); }
    else if (act === 'tx') { window.Store.transitionOrder(btn.dataset.id, btn.dataset.tx, { carrier: btn.dataset.carrier, amount: btn.dataset.amt ? Number(btn.dataset.amt) : undefined, restock: btn.dataset.restock === '1' }); toast('Order updated'); }
    else if (act === 'open-label') { ui.modal = { type: 'label', id: btn.dataset.id }; renderModal(window.Store.get()); }
    else if (act === 'print') { window.print(); }
    else if (act === 'toggle-zone') { if (!window.Store.toggleAllowedState(btn.dataset.state)) toast('Keep at least 1 state', true); }
    else if (act === 'toggle-set') { const k = btn.dataset.key; window.Store.updateSettings({ [k]: !window.Store.get().settings[k] }); }
    else if (act === 'export-csv') {
      const rows = [['email', 'state', 'source', 'note', 'created_at']];
      window.Store.get().waitlist.forEach((w) => rows.push([w.email, w.state, w.source, w.note || '', w.createdAt]));
      const blob = new Blob([rows.map((r) => r.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' });
      const aEl = document.createElement('a'); aEl.href = URL.createObjectURL(blob); aEl.download = 'solmela-waitlist.csv'; aEl.click();
      toast('CSV exported');
    }
    else if (act === 'reset-all') { window.Store.resetAll(); ui.modal = null; toast('Reset done'); }
  });

  document.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    const fd = new FormData(form);
    if (form.dataset.form === 'ship-save') {
      window.Store.updateSettings({ flatShippingUsd: Math.max(0, Number(fd.get('flatShippingUsd') || 0)), freeShippingOverUsd: Math.max(0, Number(fd.get('freeShippingOverUsd') || 0)), shippingLineLabel: String(fd.get('shippingLineLabel') || 'Shipping').trim() || 'Shipping', carrierPreset: String(fd.get('carrierPreset') || 'shippo') });
      toast('Saved');
    } else if (form.dataset.form === 'prod-save') {
      const id = String(fd.get('id') || '').trim();
      const title = String(fd.get('title') || '').trim();
      window.Store.upsertProduct({
        id: id || undefined, sku: String(fd.get('sku') || '').trim(), title, titleZh: String(fd.get('titleZh') || '').trim() || title,
        handle: title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || ('sku-' + Date.now()),
        category: String(fd.get('category') || 'Lifestyle'), priceUsd: Math.max(1, Number(fd.get('priceUsd') || 20)),
        weightOz: Math.max(1, Number(fd.get('weightOz') || 8)), dimensions: '6 × 4 × 1 in', onHand: Math.max(0, Number(fd.get('onHand') || 0)),
        status: String(fd.get('status') || 'active'), image: String(fd.get('image') || './assets/deck.jpg'),
        description: String(fd.get('description') || '').trim(), descriptionZh: String(fd.get('descriptionZh') || '').trim(),
        prop65: fd.get('prop65') === 'on', leadTime: { en: 'Ships in 2–3 business days', zh: '下单后 2–3 个工作日内发货' }
      });
      ui.modal = null; render(); toast('Saved');
    }
  });

  window.Store.subscribe(render);
  render();
})();
