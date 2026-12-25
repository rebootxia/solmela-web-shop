/* Standalone Admin Operations Console (admin.html) — independent EN/中文 control & real-time sync with store.html */
(function () {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const X_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>`;

  const ui = { tab: 'overview', orderFilter: 'all', modal: null };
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
    const isLive = state.settings.storefrontMode === 'live';
    return `
      <div class="admin-topbar">
        <div class="admin-topbar-inner">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="pill ${isLive ? 'pill-green' : 'pill-gold'}">
              ${esc(a.modeLabel)}${isZh() ? '：' : ': '}${esc(isLive ? a.modeLive : a.modeSoon)}
            </span>
            <span style="font-size:12px;color:var(--text-dim);">
              ${esc(L('Shipping:', '配送范围：'))} ${esc(window.Store.regionSummaryText(state.settings, lang()))}
            </span>
          </div>
          <div class="admin-topbar-right">
            <div class="lang-toggle" role="group" aria-label="Admin Language">
              <button class="${lang() === 'en' ? 'active' : ''}" data-action="set-lang" data-lang="en">EN</button>
              <button class="${lang() === 'zh' ? 'active' : ''}" data-action="set-lang" data-lang="zh">中文</button>
            </div>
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
      </aside>
    `;
  }

  function renderOverview(state) {
    const a = A();
    const isLive = state.settings.storefrontMode === 'live';
    const gross = state.orders.filter((o) => !['cancelled', 'refunded'].includes(o.status)).reduce((s, o) => s + o.total, 0);
    const toShip = state.orders.filter((o) => ['paid', 'ready_to_ship', 'label_error'].includes(o.status)).length;
    const activeSkus = state.products.filter((p) => p.status === 'active').length;
    const oosCount = state.products.filter((p) => window.Store.availableOf(p) === 0).length;
    const byState = {};
    state.waitlist.forEach((w) => { byState[w.state] = (byState[w.state] || 0) + 1; });
    const sorted = Object.entries(byState).sort((x, y) => y[1] - x[1]);
    const maxW = sorted[0]?.[1] || 1;

    return `
      <div class="admin-head">
        <div><h1>${esc(a.ovTitle)}</h1></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
          <div class="seg">
            <button class="${!isLive ? 'active' : ''}" data-action="set-mode" data-mode="coming_soon">${esc(a.modeSoon)}</button>
            <button class="${isLive ? 'active' : ''}" data-action="set-mode" data-mode="live">${esc(a.modeLive)}</button>
          </div>
          <button class="btn btn-primary btn-sm" data-action="open-prod-form">${esc(a.newProd)}</button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card" data-tilt="4"><div class="kpi-label">${esc(a.kpiSales)}</div><div class="kpi-val">${window.Store.fmtMoney(gross)}</div><div class="kpi-sub">${esc(L('Region: ', '配送：'))}${esc(window.Store.regionSummaryText(state.settings, lang()))}</div></div>
        <div class="kpi-card" data-tilt="4"><div class="kpi-label">${esc(a.kpiFulfill)}</div><div class="kpi-val" style="color:${toShip ? 'var(--gold)' : '#fff'};">${toShip}</div><div class="kpi-sub">${state.orders.length} ${esc(L('total orders', '笔订单'))}</div></div>
        <div class="kpi-card" data-tilt="4"><div class="kpi-label">${esc(a.kpiSkus)}</div><div class="kpi-val" style="color:var(--cyan);">${activeSkus} / ${state.products.length}</div><div class="kpi-sub">${oosCount} ${esc(L('out of stock', '款缺货'))}</div></div>
        <div class="kpi-card" data-tilt="4"><div class="kpi-label">${esc(a.kpiWaitlist)}</div><div class="kpi-val" style="color:var(--violet);">${state.waitlist.length}</div><div class="kpi-sub">${sorted.length} ${esc(L('states', '个州'))}</div></div>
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
        <div class="card card-pad">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h3 style="margin:0;font-size:15px;font-weight:500;">${esc(a.demandByState)}</h3>
            <button class="btn btn-ghost btn-xs" data-action="tab" data-tab="waitlist">${esc(a.viewAll)}</button>
          </div>
          ${sorted.slice(0, 6).map(([st, cnt]) => `
            <div class="bar-row"><span class="mono">${esc(st)} ${window.Store.isStateAllowed(state.settings, st) ? '✓' : ''}</span><div class="bar-track"><div class="bar-fill" style="width:${(cnt / maxW) * 100}%"></div></div><span style="text-align:right;color:var(--text-muted);">${cnt}</span></div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderProducts(state) {
    const a = A();
    return `
      <div class="admin-head"><div><h1>${esc(a.prodTitle)}</h1></div><button class="btn btn-primary btn-sm" data-action="open-prod-form">${esc(a.newProd)}</button></div>
      <div class="card table-wrap"><table class="tbl"><thead><tr>
        <th>${esc(a.colProd)}</th><th>${esc(a.colCat)}</th><th>${esc(a.colPrice)}</th><th>${esc(a.colWeight)}</th><th>${esc(a.colStock)}</th><th>${esc(a.colStatus)}</th><th>${esc(a.colAct)}</th>
      </tr></thead><tbody>
        ${state.products.map((p) => {
          const av = window.Store.availableOf(p);
          const sm = window.Store.skuShippingMeta(p, state.settings, lang());
          const ruleTag = sm.rule === 'free'
            ? `<span class="pill pill-green" style="font-size:10px;padding:1px 6px;">${esc(L('SKU Free', '单品免邮'))}</span>`
            : sm.rule === 'custom_rate'
            ? `<span class="pill pill-violet" style="font-size:10px;padding:1px 6px;">${esc(L(`Flat ${window.Store.fmtMoney(p.customShippingUsd || 0)}`, `独立 ${window.Store.fmtMoney(p.customShippingUsd || 0)}`))}</span>`
            : '';
          const regTag = p.regionOverride === 'selected' && (p.allowedStates || []).length
            ? `<span class="pill pill-gold" style="font-size:10px;padding:1px 6px;">${esc(p.allowedStates.join('·'))}</span>`
            : '';
          return `<tr>
            <td><div class="tbl-prod"><img src="${esc(p.image)}" alt="" onerror="this.src=window.SVG_FALLBACK('${esc(p.title)}')" /><div><div style="font-weight:500;">${esc(isZh() ? (p.titleZh || p.title) : p.title)}</div><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;"><span class="mono" style="font-size:11px;color:var(--text-dim);">${esc(p.sku)}</span>${ruleTag}${regTag}</div></div></div></td>
            <td>${esc(catText(p.category))}</td><td>${window.Store.fmtMoney(p.priceUsd)}</td><td style="color:var(--text-muted);">${esc(p.weightOz)} oz</td>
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
      <div class="admin-head"><div><h1>${esc(a.ordTitle)}</h1></div></div>
      <div class="seg" style="margin-bottom:16px;flex-wrap:wrap;">${filters.map(([k, lab]) => `<button class="${f === k ? 'active' : ''}" data-action="order-filter" data-filter="${k}">${esc(lab)}</button>`).join('')}</div>
      <div class="card table-wrap"><table class="tbl"><thead><tr>
        <th>${esc(L('Order', '订单号'))}</th>
        <th>${esc(L('Recipient', '收件人 / 地区'))}</th>
        <th>${esc(L('Qty', '件数'))}</th>
        <th>${esc(L('Ship / Tax', '运费 / 税'))}</th>
        <th>${esc(L('Total', '实付总额'))}</th>
        <th>${esc(L('Status', '状态'))}</th>
        <th></th>
      </tr></thead><tbody>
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
    const isAll = s.shippingRegionMode === 'all';
    const caActive = window.Store.isStateAllowed(s, 'CA');
    const handlingWarn = caActive && /handling/i.test(s.shippingLineLabel || '');
    const allCodes = (window.SOLMELA_STATES || []).map(([c]) => c);
    const eta = s.deliveryEstimate || { en: '2–5 business days', zh: '2–5 个工作日' };
    const pNote = s.shippingPolicyNote || { en: '', zh: '' };
    const rShort = s.returnPolicyShort || { en: '', zh: '' };
    return `
      <div class="admin-head"><div><h1>${esc(a.shipTitle)}</h1></div></div>
      <div class="grid-2" style="align-items:start;">
        <div class="card card-pad">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:6px;">
            <h3 style="margin:0;font-size:16px;font-weight:500;">${esc(a.zoneTitle)}</h3>
            <span class="pill ${isAll ? 'pill-green' : 'pill-cyan'}">${esc(window.Store.regionSummaryText(s, lang()))}</span>
          </div>
          <p style="margin:0 0 12px;font-size:12.5px;color:var(--text-muted);">${esc(a.zoneDesc)}</p>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
            <div class="seg">
              <button type="button" class="${!isAll ? 'active' : ''}" data-action="set-region-mode" data-mode="selected">${esc(L('Selected States', '指定地区'))}</button>
              <button type="button" class="${isAll ? 'active' : ''}" data-action="set-region-mode" data-mode="all">${esc(L('All U.S. (Unrestricted)', '不限地区（全美）'))}</button>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-ghost btn-xs" data-action="region-preset" data-preset="ca_only">${esc(L('1 State: CA', '单州: CA'))}</button>
              <button type="button" class="btn btn-ghost btn-xs" data-action="region-preset" data-preset="three_states">${esc(L('3 States: CA·NY·WA', '3 州: CA·NY·WA'))}</button>
              <button type="button" class="btn btn-ghost btn-xs" data-action="region-preset" data-preset="all_us">${esc(L('All 50+DC', '全美开放'))}</button>
            </div>
          </div>
          ${isAll
            ? `<div class="callout callout-cyan">${esc(L('Unrestricted mode enabled: all 50 U.S. states and DC can checkout. Items with SKU-level region overrides remain restricted individually.', '已开启不限地区模式：全美 50 州及 DC 均可正常下单。单独设置过地区限制的商品仍会按单品规则校验。'))}</div>`
            : `<div class="state-grid state-grid-scroll">${allCodes.map((c) => { const on = (s.allowedStates || []).includes(c); return `<button type="button" class="state-chip ${on ? 'active' : ''}" data-action="toggle-zone" data-state="${c}">${c} ${on ? '✓' : '+'}</button>`; }).join('')}</div>`}
          <hr style="border:none;border-top:1px solid var(--border);margin:22px 0;" />
          <h3 style="margin:0 0 12px;font-size:16px;font-weight:500;">${esc(a.ratesTitle)}</h3>
          <form data-form="ship-save">
            <div class="form-row">
              <div class="field"><label>${esc(a.flatRate)}</label><input class="input" type="number" step="0.01" min="0" name="flatShippingUsd" value="${esc(s.flatShippingUsd)}" /></div>
              <div class="field"><label>${esc(a.freeOver)}</label><input class="input" type="number" step="1" min="0" name="freeShippingOverUsd" value="${esc(s.freeShippingOverUsd)}" /></div>
            </div>
            <div class="form-row">
              <div class="field"><label>${esc(L('Est. Delivery (EN)', '预计送达时效（英文）'))}</label><input class="input" type="text" name="etaEn" value="${esc(eta.en || '')}" placeholder="2–5 business days" /></div>
              <div class="field"><label>${esc(L('Est. Delivery (中文)', '预计送达时效（中文）'))}</label><input class="input" type="text" name="etaZh" value="${esc(eta.zh || '')}" placeholder="2–5 个工作日" /></div>
            </div>
            <div class="form-row">
              <div class="field"><label>${esc(L('Carriers Text', '承运商说明'))}</label><input class="input" type="text" name="shippingCarriers" value="${esc(s.shippingCarriers || '')}" placeholder="USPS Ground Advantage / UPS Ground" /></div>
              <div class="field"><label>${esc(L('Label Origin', '面单寄件地'))}</label><input class="input" type="text" name="originLabel" value="${esc(s.originLabel || '')}" /></div>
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
            <div class="form-row">
              <div class="field"><label>${esc(L('Extra Shipping Note (EN)', '补充配送说明（英文）'))}</label><textarea class="textarea" name="shipNoteEn" style="min-height:66px;" placeholder="${esc(L('Optional note appended to Shipping Policy', '可选，追加在配送说明弹窗末尾'))}">${esc(pNote.en || '')}</textarea></div>
              <div class="field"><label>${esc(L('Extra Shipping Note (中文)', '补充配送说明（中文）'))}</label><textarea class="textarea" name="shipNoteZh" style="min-height:66px;" placeholder="${esc(L('Optional note appended to Shipping Policy', '可选，追加在配送说明弹窗末尾'))}">${esc(pNote.zh || '')}</textarea></div>
            </div>
            <div class="form-row">
              <div class="field"><label>${esc(L('Return Policy (EN)', '标准退换说明（英文）'))}</label><textarea class="textarea" name="retEn" style="min-height:66px;">${esc(rShort.en || '')}</textarea></div>
              <div class="field"><label>${esc(L('Return Policy (中文)', '标准退换说明（中文）'))}</label><textarea class="textarea" name="retZh" style="min-height:66px;">${esc(rShort.zh || '')}</textarea></div>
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
            <strong style="color:#fff;">${esc(L('Multi-State Tax Reference', '多州估算税率参考'))}</strong><br/>
            <div style="margin-top:6px;"><strong>CA</strong>: <code>941xx</code> 8.625% · <code>900xx</code> 9.50% · <code>921xx</code> 7.75% · <code>943xx</code> 9.125% · ${esc(L('Base', '基准'))} 7.25%</div>
            <div style="margin-top:4px;"><strong>${esc(L('Sample States', '常见州示例'))}</strong>: NY 8.00% · WA 6.50% · TX 6.25% · IL 6.25% · FL 6.00%</div>
            <div style="margin-top:4px;"><strong>${esc(L('No Sales Tax', '免销售税州'))}</strong>: OR / DE / MT / NH / AK (0%)</div>
          </div>
          <div class="callout callout-cyan" style="margin-top:12px;font-size:12px;">
            <strong style="color:#fff;">${esc(L('Per-SKU Overrides', '单品级覆写说明'))}</strong><br/>
            ${esc(L('Open Products → Edit to configure item-level free shipping, dedicated fragile fees (excluded from global threshold), dispatch lead time, custom shipping notes, or per-SKU state restrictions.', '前往「商品与上架 → 编辑」可为单个 SKU 设置：单品免邮、独立运费（不参与满额包邮）、发货时效、配送特别提示及单品地区限制。'))}
          </div>
        </div>
      </div>
    `;
  }

  function renderWaitlist(state) {
    const a = A();
    const srcText = (src) => {
      if (!isZh()) {
        return src === 'coming_soon' ? 'Waiting to Open' : src === 'out_of_state' ? 'Out of State' : src === 'restock' ? 'Restock Alert' : src;
      }
      return src === 'coming_soon' ? '等待营业预约' : src === 'out_of_state' ? '外州扩州登记' : src === 'restock' ? '到货提醒' : src;
    };
    return `
      <div class="admin-head"><div><h1>${esc(a.wlTitle)}</h1></div><button class="btn btn-cyan btn-sm" data-action="export-csv">${esc(a.exportCsv)}</button></div>
      <div class="card table-wrap"><table class="tbl"><thead><tr>
        <th>${esc(L('Email', '邮箱'))}</th>
        <th>${esc(L('State', '州'))}</th>
        <th>${esc(L('Source', '来源'))}</th>
        <th>${esc(L('Note', '备注'))}</th>
        <th>${esc(L('Created', '时间'))}</th>
      </tr></thead><tbody>
        ${state.waitlist.map((w) => `<tr><td>${esc(w.email)}</td><td><span class="pill ${window.Store.isStateAllowed(state.settings, w.state) ? 'pill-green' : 'pill-gold'}">${esc(w.state)}</span></td><td><span class="pill">${esc(srcText(w.source))}</span></td><td style="color:var(--text-muted);">${esc(w.note || '—')}</td><td style="color:var(--text-dim);font-size:12px;">${window.Store.fmtDate(w.createdAt, lang())}</td></tr>`).join('')}
      </tbody></table></div>
    `;
  }

  function emailSampleVars(tplId, state) {
    const paid = state.orders[0];
    const shipped = state.orders.find((o) => o.shipment) || state.orders[0];
    const addr = (o) => o ? `${o.shippingAddress.name}, ${o.shippingAddress.line1}, ${o.shippingAddress.city}, ${o.shippingAddress.state} ${o.shippingAddress.zip}` : 'Maya Lin, 742 Market St, San Francisco, CA 94107';
    if (tplId === 'order_shipped') {
      const etaObj = state.settings.deliveryEstimate || { en: '2–5 business days', zh: '2–5 个工作日' };
      return {
        to: shipped?.email || 'chloe.park@example.com',
        vars: {
          customer_name: shipped?.shippingAddress?.name || 'Chloe Park',
          order_no: shipped?.id || 'SLM-1039',
          carrier: shipped?.shipment ? `${shipped.shipment.carrier} ${shipped.shipment.service}` : 'USPS Ground Advantage',
          tracking_no: shipped?.shipment?.trackingNo || '94001118995628471234',
          shipping_address: addr(shipped),
          delivery_eta: isZh() ? (etaObj.zh || etaObj.en) : (etaObj.en || etaObj.zh)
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
    if (tplId === 'state_expansion') {
      const wl = state.waitlist.find((w) => !window.Store.isStateAllowed(state.settings, w.state)) || { email: 'alex.r@example.com', state: 'NY' };
      const freeOver = Number(state.settings.freeShippingOverUsd || 0);
      return {
        to: wl.email,
        vars: {
          state: wl.state,
          free_over: freeOver > 0 ? window.Store.fmtMoney(freeOver) : (isZh() ? '指定门槛' : 'qualifying orders'),
          shop_url: 'https://shop.solmela.com'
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
    const isLive = state.settings.storefrontMode === 'live';
    const curLang = isZh() ? 'zh' : 'en';
    const tpls = state.emailTemplates || [];
    return `
      <div class="admin-head"><div><h1>${esc(a.setTitle)}</h1></div><button class="btn btn-danger btn-sm" data-action="reset-all">${esc(a.resetBtn)}</button></div>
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
      modalRoot.innerHTML = `<div class="overlay overlay-drawer${noAnim}" data-action="close-bg"><div class="drawer drawer-lg${noAnim}">
        <div class="drawer-head"><div style="display:flex;align-items:center;gap:10px;"><h3 class="mono">${esc(o.id)}</h3><span class="pill ${STATUS_CLASS[o.status] || ''}">${esc(a.statuses[o.status] || o.status)}</span></div><button class="icon-btn" data-action="close-modal">${X_SVG}</button></div>
        <div class="drawer-body">
          <div class="card" style="padding:14px 16px;margin-bottom:14px;background:rgba(14,15,19,0.5);">
            <div style="font-size:14px;font-weight:500;">${esc(o.shippingAddress.name)} · ${esc(o.email)}</div>
            <div style="font-size:13px;color:var(--text-muted);">${esc(o.shippingAddress.line1)}, ${esc(o.shippingAddress.city)}, ${esc(o.shippingAddress.state)} ${esc(o.shippingAddress.zip)}</div>
          </div>
          <div class="card" style="padding:14px 16px;margin-bottom:14px;background:rgba(14,15,19,0.5);">
            ${o.items.map((it) => `<div style="display:flex;justify-content:space-between;font-size:13px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,0.05);"><span>${esc(isZh() ? (it.titleZh || it.title) : it.title)} (${esc(isZh() ? (it.variantZh || it.variant) : it.variant)}) × ${it.qty}</span><span>${window.Store.fmtMoney(it.unitPrice * it.qty)}</span></div>`).join('')}
            <div class="summary-line" style="margin-top:8px;"><span>${esc(L('Subtotal', '商品小计'))}</span><span>${window.Store.fmtMoney(o.subtotal)}</span></div>
            <div class="summary-line"><span>${esc(o.shippingLabel)}</span><span>${window.Store.fmtMoney(o.shippingFee)}</span></div>
            <div class="summary-line"><span>${esc(L('Tax', '销售税'))} (${esc(o.taxLabel)})</span><span>${window.Store.fmtMoney(o.taxAmount)}</span></div>
            <div class="summary-line summary-total"><span>${esc(L('Total', '实付总额'))}</span><span>${window.Store.fmtMoney(o.total)}</span></div>
            ${refd > 0 ? `<div class="summary-line" style="color:var(--coral);"><span>${esc(L('Refunded', '已退款'))}</span><span>−${window.Store.fmtMoney(refd)}</span></div>` : ''}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;">
            ${o.status === 'paid' ? `<button class="btn btn-primary btn-xs" data-action="tx" data-id="${o.id}" data-tx="ready">${esc(L('Mark Ready', '标记待打单'))}</button><button class="btn btn-danger btn-xs" data-action="tx" data-id="${o.id}" data-tx="cancel_refund">${esc(L('Cancel & Refund', '取消并全额退款'))}</button>` : ''}
            ${['ready_to_ship', 'label_error'].includes(o.status) ? `<button class="btn btn-primary btn-xs" data-action="tx" data-id="${o.id}" data-tx="buy_label" data-carrier="USPS">${esc(L('Buy USPS ($5.38)', '购买 USPS 面单 ($5.38)'))}</button><button class="btn btn-cyan btn-xs" data-action="tx" data-id="${o.id}" data-tx="buy_label" data-carrier="UPS">${esc(L('Buy UPS ($6.45)', '购买 UPS 面单 ($6.45)'))}</button>${o.status === 'ready_to_ship' ? `<button class="btn btn-ghost btn-xs" data-action="tx" data-id="${o.id}" data-tx="label_error">${esc(L('Label Error', '标记地址异常'))}</button>` : ''}` : ''}
            ${o.status === 'shipped' ? `<button class="btn btn-primary btn-xs" data-action="tx" data-id="${o.id}" data-tx="deliver">${esc(L('Mark Delivered', '标记已签收'))}</button><button class="btn btn-danger btn-xs" data-action="tx" data-id="${o.id}" data-tx="delivery_issue">${esc(L('Delivery Issue', '标记配送异常'))}</button>` : ''}
            ${o.shipment ? `<button class="btn btn-cyan btn-xs" data-action="open-label" data-id="${o.id}">${esc(L('Print 4×6 Label', '查看/打印 4×6 面单'))}</button>` : ''}
            ${['delivered', 'return_requested', 'delivery_issue'].includes(o.status) && rem > 0 ? `<button class="btn btn-danger btn-xs" data-action="tx" data-id="${o.id}" data-tx="refund" data-amt="${rem}" data-restock="1">${esc(L(`Full Refund (${window.Store.fmtMoney(rem)})`, `全额退款 (${window.Store.fmtMoney(rem)})`))}</button><button class="btn btn-ghost btn-xs" data-action="tx" data-id="${o.id}" data-tx="refund" data-amt="${(rem / 2).toFixed(2)}" data-restock="0">${esc(L('50% Refund', '部分退款 (50%)'))}</button>` : ''}
            ${['paid', 'shipped', 'delivered'].includes(o.status) ? `<button class="btn btn-ghost btn-xs" data-action="tx" data-id="${o.id}" data-tx="dispute">${esc(L('Chargeback', '记录拒付'))}</button>` : ''}
          </div>
          ${o.shipment ? `<div class="callout callout-cyan"><strong>${esc(o.shipment.carrier)} ${esc(o.shipment.service)}</strong> · <span class="mono">${esc(o.shipment.trackingNo)}</span></div>` : ''}
          <div style="font-size:12px;color:var(--text-dim);margin-bottom:4px;">${esc(L('Order Timeline', '操作日志'))}</div>
          <div class="timeline">${o.logs.map((l) => `<div class="tl-item"><div class="tl-dot"></div><div class="tl-content"><strong>${esc(l.msg)}</strong><span>${window.Store.fmtDate(l.at, lang())}</span></div></div>`).join('')}</div>
        </div>
      </div></div>`;
    } else if (m.type === 'label') {
      const o = state.orders.find((x) => x.id === m.id);
      if (!o || !o.shipment) { modalRoot.innerHTML = ''; lastAdminModalKey = null; return; }
      lastAdminModalKey = key;
      modalRoot.innerHTML = `<div class="overlay${noAnim}" data-action="close-bg"><div class="modal modal-sm${noAnim}"><div class="modal-head"><h2>${esc(L('4×6 Shipping Label', '4×6 物流面单'))}</h2><button class="icon-btn" data-action="close-modal">${X_SVG}</button></div><div class="modal-body">
        <div class="ship-label"><div class="ship-label-top"><div class="ship-label-g">${esc(o.shipment.carrier === 'UPS' ? 'G' : 'GA')}</div><div style="text-align:right;font-size:11px;"><strong>${esc(o.shipment.carrier)} ${esc(o.shipment.service)}</strong><br/>${esc(o.id)} · ${window.Store.fmtMoney(o.shipment.labelCost)}</div></div>
        <div style="font-size:11px;margin-top:12px;color:#444;"><strong>FROM:</strong><br/>${esc(state.settings.originLabel || 'SOLMELA FULFILLMENT · LOS ANGELES, CA 90012')}</div>
        <div style="font-size:15px;margin-top:18px;padding-left:16px;font-weight:700;line-height:1.35;">${esc(o.shippingAddress.name.toUpperCase())}<br/>${esc(o.shippingAddress.line1.toUpperCase())}<br/>${esc(o.shippingAddress.city.toUpperCase())}, ${esc(o.shippingAddress.state)} ${esc(o.shippingAddress.zip)}</div>
        <div class="ship-label-barcode"><div class="barcode-bars"></div><div class="mono" style="font-size:12px;font-weight:700;">${esc(o.shipment.trackingNo)}</div></div></div>
        <div style="display:flex;gap:10px;justify-content:center;margin-top:18px;"><button class="btn btn-primary btn-sm" data-action="print">${esc(L('Print', '打印面单'))}</button><button class="btn btn-ghost btn-sm" data-action="close-modal">${esc(L('Close', '关闭'))}</button></div>
      </div></div></div>`;
    } else if (m.type === 'prod') {
      const ex = m.id ? state.products.find((p) => p.id === m.id) : null;
      const p = ex || { id: '', sku: 'SLM-' + Math.floor(100 + Math.random() * 899), title: '', titleZh: '', category: 'Lifestyle', priceUsd: 38, weightOz: 10, dimensions: '6 × 4 × 1 in', onHand: 20, status: 'active', prop65: false, image: './assets/deck.jpg', description: '', descriptionZh: '', leadTime: { en: 'Ships in 2–3 business days', zh: '下单后 2–3 个工作日内发货' }, shippingRule: 'inherit', customShippingUsd: 0, shippingNote: { en: '', zh: '' }, regionOverride: 'inherit', allowedStates: [] };
      const lt = (p.leadTime && typeof p.leadTime === 'object') ? p.leadTime : { en: String(p.leadTime || ''), zh: '' };
      const sn = (p.shippingNote && typeof p.shippingNote === 'object') ? p.shippingNote : { en: String(p.shippingNote || ''), zh: '' };
      lastAdminModalKey = key;
      modalRoot.innerHTML = `<div class="overlay${noAnim}" data-action="close-bg"><div class="modal modal-xl${noAnim}" style="max-width:740px;"><div class="modal-head"><h2>${ex ? esc(a.edit) : esc(a.newProd)}</h2><button class="icon-btn" data-action="close-modal">${X_SVG}</button></div>
        <form class="modal-body" data-form="prod-save"><input type="hidden" name="id" value="${esc(p.id)}" />
          <div class="form-row"><div class="field"><label>${esc(L('Title (EN) *', '英文名称 *'))}</label><input class="input" name="title" value="${esc(p.title)}" required /></div><div class="field"><label>${esc(L('Title (中文)', '中文名称'))}</label><input class="input" name="titleZh" value="${esc(p.titleZh || '')}" /></div></div>
          <div class="form-row"><div class="field"><label>SKU *</label><input class="input mono" name="sku" value="${esc(p.sku)}" required /></div><div class="field"><label>${esc(L('Category', '分类'))}</label><select class="select" name="category">${['Decks', 'Mascots', 'Lifestyle', 'Sets'].map((c) => `<option value="${c}" ${p.category === c ? 'selected' : ''}>${esc(catText(c))}</option>`).join('')}</select></div></div>
          <div class="form-row-3"><div class="field"><label>${esc(L('Price (USD)', '售价 (USD)'))}</label><input class="input" type="number" step="0.01" min="1" name="priceUsd" value="${esc(p.priceUsd)}" required /></div><div class="field"><label>${esc(L('Weight (oz)', '重量 (oz)'))}</label><input class="input" type="number" min="1" name="weightOz" value="${esc(p.weightOz)}" required /></div><div class="field"><label>${esc(L('Stock', '库存'))}</label><input class="input" type="number" min="0" name="onHand" value="${esc(p.onHand)}" required /></div></div>
          <div class="form-row-3"><div class="field"><label>${esc(L('Dimensions', '尺寸规格'))}</label><input class="input" name="dimensions" value="${esc(p.dimensions || '6 × 4 × 1 in')}" /></div><div class="field"><label>${esc(L('Status', '状态'))}</label><select class="select" name="status"><option value="active" ${p.status === 'active' ? 'selected' : ''}>${esc(a.active)}</option><option value="draft" ${p.status === 'draft' ? 'selected' : ''}>${esc(a.draft)}</option></select></div><div class="field"><label>${esc(L('Artwork', '主图预设'))}</label><select class="select" name="image">${window.ART_PRESETS.map((ap) => `<option value="${ap.src}" ${p.image === ap.src ? 'selected' : ''}>${esc(ap.label)}</option>`).join('')}</select></div></div>
          <div class="form-row"><div class="field"><label>${esc(L('Description (EN)', '英文描述'))}</label><textarea class="textarea" name="description">${esc(p.description || '')}</textarea></div><div class="field"><label>${esc(L('Description (中文)', '中文描述'))}</label><textarea class="textarea" name="descriptionZh">${esc(p.descriptionZh || '')}</textarea></div></div>
          <div class="sku-ship-panel">
            <div style="font-size:13px;font-weight:500;color:#fff;margin-bottom:10px;">${esc(L('Shipping & Region Rules (Per SKU)', '单品配送与运费规则（可覆写全局）'))}</div>
            <div class="form-row">
              <div class="field"><label>${esc(L('Shipping Fee Rule', '运费规则'))}</label>
                <select class="select" name="shippingRule">
                  <option value="inherit" ${(p.shippingRule || 'inherit') === 'inherit' ? 'selected' : ''}>${esc(L('Follow Global Rule', '跟随全局运费与满邮'))}</option>
                  <option value="free" ${p.shippingRule === 'free' ? 'selected' : ''}>${esc(L('Free Shipping (This SKU)', '该商品单品免运费'))}</option>
                  <option value="custom_rate" ${p.shippingRule === 'custom_rate' ? 'selected' : ''}>${esc(L('Custom Flat Rate (Excluded from Free Threshold)', '独立运费（不参与全店满邮）'))}</option>
                </select>
              </div>
              <div class="field"><label>${esc(L('Custom Fee (USD / item)', '独立运费（USD / 件，仅独立运费生效）'))}</label><input class="input" type="number" step="0.01" min="0" name="customShippingUsd" value="${esc(p.customShippingUsd || 0)}" /></div>
            </div>
            <div class="form-row">
              <div class="field"><label>${esc(L('Dispatch Lead Time (EN)', '发货时效（英文）'))}</label><input class="input" name="leadTimeEn" value="${esc(lt.en || '')}" placeholder="Ships in 2–3 business days" /></div>
              <div class="field"><label>${esc(L('Dispatch Lead Time (中文)', '发货时效（中文）'))}</label><input class="input" name="leadTimeZh" value="${esc(lt.zh || '')}" placeholder="下单后 2–3 个工作日内发货" /></div>
            </div>
            <div class="form-row">
              <div class="field"><label>${esc(L('Region Override', '单品地区限制'))}</label>
                <select class="select" name="regionOverride">
                  <option value="inherit" ${(p.regionOverride || 'inherit') === 'inherit' ? 'selected' : ''}>${esc(L('Follow Global Region', '跟随全局配送地区'))}</option>
                  <option value="selected" ${p.regionOverride === 'selected' ? 'selected' : ''}>${esc(L('Restrict to Specific States', '仅限指定州（与全局取交集）'))}</option>
                </select>
              </div>
              <div class="field"><label>${esc(L('Allowed States (comma-separated)', '指定州代码（英文逗号分隔，如 CA, NY, WA）'))}</label><input class="input mono" name="allowedStatesCsv" value="${esc((p.allowedStates || []).join(', '))}" placeholder="CA, NY, WA" /></div>
            </div>
            <div class="form-row">
              <div class="field" style="margin-bottom:0;"><label>${esc(L('SKU Shipping Note (EN)', '单品配送说明（英文，展示于详情页）'))}</label><input class="input" name="shipNoteEn" value="${esc(sn.en || '')}" placeholder="${esc(L('Optional note e.g. fragile or seasonal shipping', '可选，如易碎品防震/夏季温控'))}" /></div>
              <div class="field" style="margin-bottom:0;"><label>${esc(L('SKU Shipping Note (中文)', '单品配送说明（中文，展示于详情页）'))}</label><input class="input" name="shipNoteZh" value="${esc(sn.zh || '')}" placeholder="${esc(L('Optional note e.g. fragile or seasonal shipping', '可选，如易碎品防震/夏季温控'))}" /></div>
            </div>
          </div>
          <label style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--text-muted);margin:14px 0 16px;"><input type="checkbox" name="prop65" ${p.prop65 ? 'checked' : ''} /> ${esc(L('Include safety & material notice on detail page', '在商品详情页折叠栏展示安全与材质说明（如香氛 / 颜料提示）'))}</label>
          <div style="display:flex;gap:10px;justify-content:flex-end;"><button type="button" class="btn btn-ghost btn-sm" data-action="close-modal">${esc(L('Cancel', '取消'))}</button><button type="submit" class="btn btn-primary btn-sm">${esc(L('Save', '保存'))}</button></div>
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
        : tpl.id === 'state_expansion'
        ? `<span style="color:var(--cyan);">${esc(eLang === 'zh' ? `立即逛商城 → ${sample.vars.shop_url}` : `Shop now → ${sample.vars.shop_url}`)}</span>`
        : `${esc(eLang === 'zh' ? `订单 #${sample.vars.order_no} · 合计 ${sample.vars.total}` : `Order #${sample.vars.order_no} · Total ${sample.vars.total}`)}`;
      lastAdminModalKey = key;
      modalRoot.innerHTML = `<div class="overlay${noAnim}" data-action="close-bg"><div class="modal modal-xl${noAnim}">
        <div class="modal-head">
          <div style="display:flex;align-items:center;gap:10px;"><h2>${esc(curName)}</h2><span class="pill ${d.enabled ? 'pill-cyan' : ''}">${esc(d.enabled ? L('Active', '已启用') : L('Paused', '已停用'))}</span></div>
          <button class="icon-btn" data-action="close-modal">${X_SVG}</button>
        </div>
        <form class="modal-body" data-form="email-save">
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
                  <div class="email-preview-foot">${esc(tpl.id === 'state_expansion'
                    ? (eLang === 'zh' ? '本邮件为预约地区开放通知，如不想继续接收可随时点击退订。' : 'You received this one-time launch alert because you joined our waitlist. Unsubscribe anytime.')
                    : (eLang === 'zh' ? '此为 Solmela 商城订单通知邮件，如有疑问请联系 support@solmela.com。' : 'Order update from Solmela Shop. Reply or email support@solmela.com with any questions.'))}</div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div></div>`;
    }
  }

  function render() {
    const state = window.Store.get();
    document.documentElement.lang = isZh() ? 'zh-Hans' : 'en';
    let body = '';
    if (ui.tab === 'products') body = renderProducts(state);
    else if (ui.tab === 'orders') body = renderOrders(state);
    else if (ui.tab === 'shipping') body = renderShipping(state);
    else if (ui.tab === 'waitlist') body = renderWaitlist(state);
    else if (ui.tab === 'settings') body = renderSettings(state);
    else body = renderOverview(state);
    root.innerHTML = `<div class="admin-shell">${renderSidebar(state)}<main class="admin-main">${renderTopbar(state)}<div class="admin-container">${body}</div></main></div>`;
    renderModal(state);
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const act = btn.dataset.action;
    if (act === 'close-bg' && e.target !== btn) return;
    if (act === 'close-modal' || act === 'close-bg') { ui.modal = null; ui.emailDraft = null; renderModal(window.Store.get()); return; }
    if (act === 'tab') { ui.tab = btn.dataset.tab; render(); }
    else if (act === 'set-lang') { window.Store.setAdminLang(btn.dataset.lang); toast(btn.dataset.lang === 'zh' ? '后台已切换为中文' : 'Admin switched to English'); }
    else if (act === 'set-mode') { window.Store.updateSettings({ storefrontMode: btn.dataset.mode }); toast(btn.dataset.mode === 'live' ? A().modeLive : A().modeSoon); }
    else if (act === 'open-prod-form') { ui.modal = { type: 'prod', id: btn.dataset.id || null }; renderModal(window.Store.get()); }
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
    else if (act === 'adj-stock') { window.Store.adjustStock(btn.dataset.id, Number(btn.dataset.delta)); }
    else if (act === 'order-filter') { ui.orderFilter = btn.dataset.filter; render(); }
    else if (act === 'open-order') { ui.modal = { type: 'order', id: btn.dataset.id }; renderModal(window.Store.get()); }
    else if (act === 'tx') { window.Store.transitionOrder(btn.dataset.id, btn.dataset.tx, { carrier: btn.dataset.carrier, amount: btn.dataset.amt ? Number(btn.dataset.amt) : undefined, restock: btn.dataset.restock === '1' }); toast(L('Order updated', '订单已更新')); }
    else if (act === 'open-label') { ui.modal = { type: 'label', id: btn.dataset.id }; renderModal(window.Store.get()); }
    else if (act === 'print') { window.print(); }
    else if (act === 'set-region-mode') { window.Store.setRegionMode(btn.dataset.mode); toast(btn.dataset.mode === 'all' ? L('Switched to All U.S. shipping', '已切换为全美不限地区') : L('Switched to selected states', '已切换为指定地区模式')); }
    else if (act === 'region-preset') {
      window.Store.applyRegionPreset(btn.dataset.preset);
      const labels = {
        ca_only: L('Applied preset: CA only', '已应用预设：仅限 CA'),
        three_states: L('Applied preset: CA, NY, WA', '已应用预设：CA、NY、WA'),
        all_us: L('Applied preset: All U.S. (unrestricted)', '已应用预设：全美不限地区')
      };
      toast(labels[btn.dataset.preset] || L('Preset applied', '已应用预设'));
    }
    else if (act === 'toggle-zone') { if (!window.Store.toggleAllowedState(btn.dataset.state)) toast(L('Keep at least 1 state in selected mode', '指定地区模式下请至少保留 1 个州'), true); }
    else if (act === 'toggle-set') { const k = btn.dataset.key; window.Store.updateSettings({ [k]: !window.Store.get().settings[k] }); }
    else if (act === 'export-csv') {
      const rows = [['email', 'state', 'source', 'note', 'created_at']];
      window.Store.get().waitlist.forEach((w) => rows.push([w.email, w.state, w.source, w.note || '', w.createdAt]));
      const blob = new Blob([rows.map((r) => r.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' });
      const aEl = document.createElement('a'); aEl.href = URL.createObjectURL(blob); aEl.download = 'solmela-waitlist.csv'; aEl.click();
      toast(L('CSV exported', 'CSV 已导出'));
    }
    else if (act === 'reset-all') { window.Store.resetAll(); ui.modal = null; toast(L('Reset complete', '已重置初始数据')); }
  });

  document.addEventListener('input', (e) => {
    const f = e.target.dataset.emField;
    if (!f || !ui.emailDraft || !ui.modal || ui.modal.type !== 'email') return;
    const eLang = ui.emailDraft.lang === 'zh' ? 'zh' : 'en';
    ui.emailDraft[f][eLang] = e.target.value;
    const sample = emailSampleVars(ui.modal.id, window.Store.get());
    if (f === 'subject') {
      const el = document.getElementById('em-prev-subject');
      if (el) el.textContent = interpolateTpl(e.target.value, sample.vars);
    } else if (f === 'body') {
      const el = document.getElementById('em-prev-body');
      if (el) el.textContent = interpolateTpl(e.target.value, sample.vars);
    }
  });

  document.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    const fd = new FormData(form);
    if (form.dataset.form === 'email-save' && ui.modal?.type === 'email' && ui.emailDraft) {
      window.Store.updateEmailTemplate(ui.modal.id, {
        enabled: ui.emailDraft.enabled,
        subject: { en: String(ui.emailDraft.subject.en || '').trim(), zh: String(ui.emailDraft.subject.zh || '').trim() },
        body: { en: String(ui.emailDraft.body.en || ''), zh: String(ui.emailDraft.body.zh || '') }
      });
      ui.modal = null; ui.emailDraft = null; render();
      toast(L('Email template saved', '邮件模板已保存'));
    } else if (form.dataset.form === 'ship-save') {
      window.Store.updateSettings({
        flatShippingUsd: Math.max(0, Number(fd.get('flatShippingUsd') || 0)),
        freeShippingOverUsd: Math.max(0, Number(fd.get('freeShippingOverUsd') || 0)),
        shippingLineLabel: String(fd.get('shippingLineLabel') || 'Shipping').trim() || 'Shipping',
        carrierPreset: String(fd.get('carrierPreset') || 'shippo'),
        deliveryEstimate: {
          en: String(fd.get('etaEn') || '2–5 business days').trim() || '2–5 business days',
          zh: String(fd.get('etaZh') || '2–5 个工作日').trim() || '2–5 个工作日'
        },
        shippingCarriers: String(fd.get('shippingCarriers') || 'USPS / UPS').trim() || 'USPS / UPS',
        originLabel: String(fd.get('originLabel') || 'SOLMELA FULFILLMENT · LOS ANGELES, CA 90012').trim(),
        shippingPolicyNote: {
          en: String(fd.get('shipNoteEn') || '').trim(),
          zh: String(fd.get('shipNoteZh') || '').trim()
        },
        returnPolicyShort: {
          en: String(fd.get('retEn') || '').trim() || 'Unopened physical goods may be returned within 30 days of delivery.',
          zh: String(fd.get('retZh') || '').trim() || '未拆封实物商品可在签收后 30 天内申请全额退款。'
        }
      });
      toast(L('Shipping rules & policies saved', '配送规则与政策文案已保存'));
    } else if (form.dataset.form === 'prod-save') {
      const id = String(fd.get('id') || '').trim();
      const title = String(fd.get('title') || '').trim();
      const validCodes = new Set((window.SOLMELA_STATES || []).map(([c]) => c));
      const parsedStates = String(fd.get('allowedStatesCsv') || '')
        .split(/[\s,，、]+/)
        .map((s) => s.trim().toUpperCase())
        .filter((s) => validCodes.has(s));
      const regionOverride = String(fd.get('regionOverride') || 'inherit') === 'selected' && parsedStates.length ? 'selected' : 'inherit';
      const snEn = String(fd.get('shipNoteEn') || '').trim();
      const snZh = String(fd.get('shipNoteZh') || '').trim();
      const ltEn = String(fd.get('leadTimeEn') || 'Ships in 2–3 business days').trim();
      const ltZh = String(fd.get('leadTimeZh') || '下单后 2–3 个工作日内发货').trim();
      window.Store.upsertProduct({
        id: id || undefined,
        sku: String(fd.get('sku') || '').trim(),
        title,
        titleZh: String(fd.get('titleZh') || '').trim() || title,
        handle: title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || ('sku-' + Date.now()),
        category: String(fd.get('category') || 'Lifestyle'),
        priceUsd: Math.max(1, Number(fd.get('priceUsd') || 20)),
        weightOz: Math.max(1, Number(fd.get('weightOz') || 8)),
        dimensions: String(fd.get('dimensions') || '6 × 4 × 1 in').trim() || '6 × 4 × 1 in',
        onHand: Math.max(0, Number(fd.get('onHand') || 0)),
        status: String(fd.get('status') || 'active'),
        image: String(fd.get('image') || './assets/deck.jpg'),
        description: String(fd.get('description') || '').trim(),
        descriptionZh: String(fd.get('descriptionZh') || '').trim(),
        prop65: fd.get('prop65') === 'on',
        leadTime: { en: ltEn, zh: ltZh },
        shippingRule: String(fd.get('shippingRule') || 'inherit'),
        customShippingUsd: Math.max(0, Number(fd.get('customShippingUsd') || 0)),
        shippingNote: (snEn || snZh) ? { en: snEn || snZh, zh: snZh || snEn } : null,
        regionOverride,
        allowedStates: regionOverride === 'selected' ? Array.from(new Set(parsedStates)) : []
      });
      ui.modal = null; render(); toast(L('Product saved', '商品已保存'));
    }
  });

  modalRoot.addEventListener('wheel', guardModalWheel, { passive: false });
  modalRoot.addEventListener('touchmove', (e) => {
    if (!e.target.closest('textarea, .modal, .drawer-body')) e.preventDefault();
  }, { passive: false });

  window.Store.subscribe(render);
  render();
})();
