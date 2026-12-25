/* Shared reactive store with cross-tab real-time sync between index.html and admin.html */
(function () {
  const STORAGE_KEY = 'solmela_commerce_v4';
  const LANG_KEY = 'solmela_lang_v2';
  const ADMIN_LANG_KEY = 'solmela_admin_lang_v2';
  const listeners = new Set();

  function hydrate(data) {
    const seed = window.SOLMELA_SEED();
    if (!data.settings) data.settings = seed.settings;
    data.settings = Object.assign({
      shippingRegionMode: 'selected',
      allowedStates: ['CA'],
      deliveryEstimate: seed.settings.deliveryEstimate,
      shippingCarriers: seed.settings.shippingCarriers,
      originLabel: seed.settings.originLabel,
      shippingPolicyNote: { en: '', zh: '' }
    }, data.settings);
    if (!data.settings.deliveryEstimate || typeof data.settings.deliveryEstimate !== 'object') {
      data.settings.deliveryEstimate = seed.settings.deliveryEstimate;
    }
    if (!data.settings.shippingPolicyNote || typeof data.settings.shippingPolicyNote !== 'object') {
      data.settings.shippingPolicyNote = { en: '', zh: '' };
    }
    if (!data.settings.returnPolicyShort || typeof data.settings.returnPolicyShort !== 'object') {
      data.settings.returnPolicyShort = seed.settings.returnPolicyShort;
    }
    if (!data.emailTemplates || !Array.isArray(data.emailTemplates) || !data.emailTemplates.length) {
      data.emailTemplates = seed.emailTemplates;
    }
    (data.orders || []).forEach((o) => {
      (o.items || []).forEach((it) => {
        if (it.sku === 'SLM-CND-003') it.sku = 'SLM-LIF-002';
        if (it.sku === 'SLM-JRN-002') it.sku = 'SLM-LIF-001';
      });
    });
    (data.products || []).forEach((p) => {
      if (!p.shippingRule) p.shippingRule = 'inherit';
      if (p.customShippingUsd === undefined) p.customShippingUsd = 0;
      if (!p.regionOverride) p.regionOverride = 'inherit';
      if (!Array.isArray(p.allowedStates)) p.allowedStates = [];
      if (p.id === 'prod_cloth' && p.descriptionZh && p.descriptionZh.includes('占卜/抽卡铺布')) {
        p.descriptionZh = p.descriptionZh.replace('占卜/抽卡铺布', '星盘抽卡铺布');
      }
      if (p.id === 'prod_plush') {
        (p.variants || []).forEach((v) => { if (v.nameZh === '桌面迷你款') v.nameZh = '桌面迷你 13cm 款'; });
      }
      if (p.id === 'prod_candle') {
        (p.variants || []).forEach((v) => {
          if (v.nameZh === '8 oz 烟熏玻璃') v.nameZh = '8 oz（约 227g）烟熏玻璃';
          if (v.nameZh === '12 oz 珍藏大杯') v.nameZh = '12 oz（约 340g）珍藏大杯';
        });
      }
      if (p.id === 'prod_tote') {
        (p.variants || []).forEach((v) => { if (v.nameZh === '炭灰 14oz 重磅') v.nameZh = '炭灰 14 oz（重磅）'; });
      }
    });
    return data;
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return hydrate(JSON.parse(raw));
    } catch (e) {}
    const seed = window.SOLMELA_SEED();
    save(seed);
    return seed;
  }

  function save(data) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {}
  }

  let state = load();

  function emit() {
    save(state);
    listeners.forEach((fn) => fn(state));
  }

  /* Instant sync when admin.html updates state in another tab */
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY && e.newValue) {
      try {
        state = JSON.parse(e.newValue);
        listeners.forEach((fn) => fn(state));
      } catch (err) {}
    } else if (e.key === LANG_KEY || e.key === ADMIN_LANG_KEY) {
      listeners.forEach((fn) => fn(state));
    }
  });

  function getLang(fallback) {
    try {
      const v = localStorage.getItem(LANG_KEY);
      if (v === 'en' || v === 'zh') return v;
    } catch (e) {}
    return fallback || 'en';
  }

  function setLang(lang) {
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';
    listeners.forEach((fn) => fn(state));
  }

  function getAdminLang() {
    try {
      const v = localStorage.getItem(ADMIN_LANG_KEY);
      if (v === 'en' || v === 'zh') return v;
    } catch (e) {}
    return 'zh';
  }

  function setAdminLang(lang) {
    try { localStorage.setItem(ADMIN_LANG_KEY, lang); } catch (e) {}
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';
    listeners.forEach((fn) => fn(state));
  }

  function fmtMoney(n) { return '$' + Number(n || 0).toFixed(2); }

  function fmtDate(iso, lang) {
    try {
      return new Date(iso).toLocaleString(lang === 'zh' ? 'zh-CN' : 'en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch { return iso; }
  }

  function availableOf(prod) {
    return Math.max(0, Number(prod.onHand || 0) - Number(prod.reserved || 0));
  }

  function stateNameOf(code, lang) {
    const found = (window.SOLMELA_STATES || []).find(([c]) => c === code);
    if (lang === 'zh') return code === 'CA' ? '加州（CA）' : (found ? `${code}（${found[1]}）` : code);
    return found ? `${found[1]} (${code})` : code;
  }

  function normalizeRegion(regionOrSettings) {
    if (!regionOrSettings) return { mode: 'selected', states: ['CA'] };
    if (regionOrSettings.mode === 'all' || regionOrSettings.shippingRegionMode === 'all') {
      return { mode: 'all', states: [] };
    }
    const list = Array.isArray(regionOrSettings.states)
      ? regionOrSettings.states
      : Array.isArray(regionOrSettings.allowedStates)
      ? regionOrSettings.allowedStates
      : ['CA'];
    return { mode: 'selected', states: list };
  }

  function effectiveAllowedMode(settings, product) {
    const gAll = settings && settings.shippingRegionMode === 'all';
    const gStates = (settings && Array.isArray(settings.allowedStates) && settings.allowedStates.length) ? settings.allowedStates : ['CA'];
    if (!product || !product.regionOverride || product.regionOverride === 'inherit' || product.regionOverride === 'all') {
      return gAll ? { mode: 'all', states: [] } : { mode: 'selected', states: gStates.slice() };
    }
    const pStates = Array.isArray(product.allowedStates) ? product.allowedStates.filter(Boolean) : [];
    if (!pStates.length) return gAll ? { mode: 'all', states: [] } : { mode: 'selected', states: gStates.slice() };
    if (gAll) return { mode: 'selected', states: pStates.slice() };
    const inter = gStates.filter((c) => pStates.includes(c));
    return { mode: 'selected', states: inter };
  }

  function effectiveCartRegion(cart, settings) {
    const base = normalizeRegion(settings);
    let mode = base.mode;
    let states = base.states.slice();
    let restrictedBySku = false;
    (cart || []).forEach((it) => {
      const p = state.products.find((x) => x.id === it.productId);
      if (!p) return;
      const pr = effectiveAllowedMode(settings, p);
      if (pr.mode === 'selected') {
        if (mode === 'all') {
          mode = 'selected';
          states = pr.states.slice();
          restrictedBySku = true;
        } else {
          const next = states.filter((c) => pr.states.includes(c));
          if (next.length < states.length) restrictedBySku = true;
          states = next;
        }
      }
    });
    return { mode, states, restrictedBySku };
  }

  function isStateAllowed(regionOrSettings, code) {
    const r = normalizeRegion(regionOrSettings);
    if (r.mode === 'all') return true;
    return r.states.includes(String(code || '').toUpperCase());
  }

  function regionBadgeText(regionOrSettings, lang) {
    const r = normalizeRegion(regionOrSettings);
    if (r.mode === 'all') return '';
    const n = r.states.length;
    if (n === 0) return lang === 'zh' ? '暂不可配送' : 'Unavailable';
    if (n === 1) return lang === 'zh' ? `仅限 ${r.states[0]}` : `${r.states[0]} Only`;
    if (n <= 3) return lang === 'zh' ? `限 ${r.states.join('·')}` : r.states.join(' · ');
    return lang === 'zh' ? `开放 ${n} 州` : `${n} States`;
  }

  function regionSummaryText(regionOrSettings, lang) {
    const r = normalizeRegion(regionOrSettings);
    if (r.mode === 'all') return lang === 'zh' ? '全美各州（不限地区）' : 'all U.S. states';
    const n = r.states.length;
    if (n === 0) return lang === 'zh' ? '当前暂无可配送地区' : 'no eligible states';
    if (n === 1) return stateNameOf(r.states[0], lang);
    if (n <= 3) return lang === 'zh' ? r.states.join('、') : r.states.join(', ');
    return lang === 'zh' ? `${n} 个州（${r.states.slice(0, 3).join('、')} 等）` : `${n} states (${r.states.slice(0, 3).join(', ')}…)`;
  }

  function skuShippingMeta(prod, settings, lang) {
    const zh = lang === 'zh';
    const rule = prod.shippingRule || 'inherit';
    const flat = Number(settings.flatShippingUsd || 0);
    const freeOver = Number(settings.freeShippingOverUsd || 0);
    const region = effectiveAllowedMode(settings, prod);
    const eta = (settings.deliveryEstimate && (settings.deliveryEstimate[lang] || settings.deliveryEstimate.en)) || (zh ? '2–5 个工作日' : '2–5 business days');
    const leadTime = (prod.leadTime && typeof prod.leadTime === 'object') ? (prod.leadTime[lang] || prod.leadTime.en) : (prod.leadTime || '');
    const note = (prod.shippingNote && typeof prod.shippingNote === 'object') ? (prod.shippingNote[lang] || prod.shippingNote.en || '') : (prod.shippingNote || '');
    let badge = '';
    let line = '';
    if (rule === 'free') {
      badge = zh ? '免运费' : 'Free Shipping';
      line = zh ? '该商品享单品免运费' : 'Complimentary shipping on this item';
    } else if (rule === 'custom_rate') {
      const fee = fmtMoney(prod.customShippingUsd || 0);
      badge = zh ? `运费 ${fee}` : `Ships ${fee}`;
      line = zh ? `独立运费 ${fee} / 件（不参与全店满额包邮）` : `Dedicated rate ${fee} / item (excluded from order free-shipping threshold)`;
    } else {
      line = freeOver > 0
        ? (zh ? `标准运费 ${fmtMoney(flat)} · 满 ${fmtMoney(freeOver)} 免运费` : `Standard ${fmtMoney(flat)} · Free over ${fmtMoney(freeOver)}`)
        : (zh ? `标准运费 ${fmtMoney(flat)}` : `Standard shipping ${fmtMoney(flat)}`);
    }
    return {
      rule, badge, line, note, eta, leadTime,
      region,
      regionIsRestricted: region.mode === 'selected',
      regionBadge: regionBadgeText(region, lang),
      regionText: regionSummaryText(region, lang)
    };
  }

  function calcCartTotals(cart, zip, stateCode) {
    let subtotal = 0;
    let inheritSubtotal = 0;
    let customShippingTotal = 0;
    let hasFreeItem = false;
    (cart || []).forEach((it) => {
      const lineTotal = it.unitPrice * it.qty;
      subtotal += lineTotal;
      const p = state.products.find((x) => x.id === it.productId);
      const rule = p ? (p.shippingRule || 'inherit') : 'inherit';
      if (rule === 'free') {
        hasFreeItem = true;
      } else if (rule === 'custom_rate') {
        customShippingTotal += Number(p.customShippingUsd || 0) * it.qty;
      } else {
        inheritSubtotal += lineTotal;
      }
    });
    const freeThreshold = Number(state.settings.freeShippingOverUsd || 0);
    const inheritFee = inheritSubtotal <= 0
      ? 0
      : (freeThreshold > 0 && inheritSubtotal >= freeThreshold ? 0 : Number(state.settings.flatShippingUsd || 0));
    const shippingFee = +(inheritFee + customShippingTotal).toFixed(2);
    const resolvedState = stateCode
      || (state.settings.shippingRegionMode === 'all' ? 'CA' : ((state.settings.allowedStates && state.settings.allowedStates[0]) || 'CA'));
    const taxMeta = window.estimateTaxRate
      ? window.estimateTaxRate(resolvedState, zip)
      : window.estimateCaTaxRate(zip);
    const taxableBase = state.settings.shippingTaxable ? (subtotal + shippingFee) : subtotal;
    const taxAmount = +(taxableBase * taxMeta.rate).toFixed(2);
    const total = +(subtotal + shippingFee + taxAmount).toFixed(2);
    return {
      subtotal: +subtotal.toFixed(2),
      inheritSubtotal: +inheritSubtotal.toFixed(2),
      customShippingTotal: +customShippingTotal.toFixed(2),
      hasInheritItems: inheritSubtotal > 0,
      hasFreeOnly: cart.length > 0 && inheritSubtotal === 0 && customShippingTotal === 0 && hasFreeItem,
      shippingFee,
      taxRate: taxMeta.rate,
      taxLabel: taxMeta.label,
      taxAmount,
      total,
      freeThreshold
    };
  }

  window.Store = {
    get: () => state,
    subscribe: (fn) => { listeners.add(fn); return () => listeners.delete(fn); },
    getLang, setLang, getAdminLang, setAdminLang,
    fmtMoney, fmtDate, availableOf, calcCartTotals,
    effectiveAllowedMode, effectiveCartRegion, isStateAllowed,
    regionBadgeText, regionSummaryText, skuShippingMeta, stateNameOf,

    resetAll() { state = window.SOLMELA_SEED(); emit(); },

    updateSettings(patch) { state.settings = Object.assign({}, state.settings, patch); emit(); },

    setRegionMode(mode) {
      state.settings.shippingRegionMode = mode === 'all' ? 'all' : 'selected';
      if (state.settings.shippingRegionMode === 'selected' && (!state.settings.allowedStates || !state.settings.allowedStates.length)) {
        state.settings.allowedStates = ['CA'];
      }
      emit();
    },

    applyRegionPreset(preset) {
      if (preset === 'all_us') {
        state.settings.shippingRegionMode = 'all';
      } else if (preset === 'three_states') {
        state.settings.shippingRegionMode = 'selected';
        state.settings.allowedStates = ['CA', 'NY', 'WA'];
      } else {
        state.settings.shippingRegionMode = 'selected';
        state.settings.allowedStates = ['CA'];
      }
      emit();
    },

    toggleAllowedState(code) {
      if (state.settings.shippingRegionMode === 'all') {
        state.settings.shippingRegionMode = 'selected';
      }
      const cur = new Set(state.settings.allowedStates || ['CA']);
      if (cur.has(code)) {
        if (cur.size === 1) return false;
        cur.delete(code);
      } else {
        cur.add(code);
      }
      state.settings.allowedStates = Array.from(cur);
      emit();
      return true;
    },

    upsertProduct(prod) {
      const idx = state.products.findIndex((p) => p.id === prod.id);
      if (idx >= 0) {
        state.products[idx] = Object.assign({}, state.products[idx], prod);
      } else {
        state.products.unshift(Object.assign({
          id: 'prod_' + Date.now(),
          reserved: 0,
          variants: [{ name: 'Standard', nameZh: '标准版', delta: 0 }]
        }, prod));
      }
      emit();
    },

    toggleProductStatus(id) {
      const p = state.products.find((x) => x.id === id);
      if (!p) return;
      p.status = p.status === 'active' ? 'draft' : 'active';
      emit();
    },

    adjustStock(id, delta) {
      const p = state.products.find((x) => x.id === id);
      if (!p) return;
      p.onHand = Math.max(Number(p.reserved || 0), Number(p.onHand || 0) + delta);
      emit();
    },

    addToCart(productId, variantName, qty) {
      const p = state.products.find((x) => x.id === productId);
      if (!p || p.status !== 'active') return { ok: false, key: 'errUnavailable' };
      const avail = availableOf(p);
      if (avail <= 0) return { ok: false, key: 'errOos' };
      const vObj = (p.variants || []).find((v) => v.name === variantName) || { name: variantName || 'Standard', nameZh: '标准版', delta: 0 };
      const unitPrice = +(Number(p.priceUsd) + Number(vObj.delta || 0)).toFixed(2);
      const existing = state.cart.find((c) => c.productId === productId && c.variant === vObj.name);
      const used = state.cart.filter((c) => c.productId === productId).reduce((s, c) => s + c.qty, 0);
      if (used + qty > avail) return { ok: false, key: 'errLimit', avail };
      if (existing) existing.qty += qty;
      else state.cart.push({ productId, sku: p.sku, title: p.title, titleZh: p.titleZh || p.title, variant: vObj.name, variantZh: vObj.nameZh || vObj.name, unitPrice, qty, image: p.image });
      emit();
      return { ok: true };
    },

    updateCartQty(index, nextQty) {
      const item = state.cart[index];
      if (!item) return;
      if (nextQty <= 0) { state.cart.splice(index, 1); emit(); return; }
      const p = state.products.find((x) => x.id === item.productId);
      const avail = p ? availableOf(p) : 0;
      const other = state.cart.reduce((s, c, i) => (i !== index && c.productId === item.productId ? s + c.qty : s), 0);
      item.qty = Math.min(nextQty, Math.max(0, avail - other));
      if (item.qty <= 0) state.cart.splice(index, 1);
      emit();
    },

    removeCartItem(index) { state.cart.splice(index, 1); emit(); },

    placeOrder({ email, address }) {
      const region = effectiveCartRegion(state.cart, state.settings);
      if (!isStateAllowed(region, address.state)) return { ok: false, code: 'OUT_OF_REGION' };
      if (!state.cart.length) return { ok: false, code: 'EMPTY' };
      const need = {};
      for (const it of state.cart) need[it.productId] = (need[it.productId] || 0) + it.qty;
      for (const [pid, qty] of Object.entries(need)) {
        const p = state.products.find((x) => x.id === pid);
        if (!p || availableOf(p) < qty) return { ok: false, code: 'STOCK', title: p ? p.title : pid };
      }
      const totals = calcCartTotals(state.cart, address.zip, address.state);
      for (const [pid, qty] of Object.entries(need)) {
        const p = state.products.find((x) => x.id === pid);
        p.onHand -= qty;
      }
      const orderId = 'SLM-' + state.nextOrderNum++;
      const now = new Date().toISOString();
      const order = {
        id: orderId,
        createdAt: now,
        email: email.trim().toLowerCase(),
        isGuest: true,
        shippingAddress: Object.assign({ country: 'US' }, address),
        items: state.cart.map((c) => Object.assign({}, c)),
        subtotal: totals.subtotal,
        shippingFee: totals.shippingFee,
        shippingLabel: state.settings.shippingLineLabel || 'Shipping',
        taxRate: totals.taxRate,
        taxLabel: totals.taxLabel,
        taxAmount: totals.taxAmount,
        total: totals.total,
        paymentRef: 'pi_' + Date.now().toString(36),
        status: 'paid',
        shipment: null,
        refunds: [],
        logs: [
          { at: now, msg: `Order placed — ${address.state} address verified` },
          { at: now, msg: 'Payment confirmed · Confirmation email sent' }
        ],
        emails: [{ type: 'Order Confirmed', at: now, to: email.trim().toLowerCase() }]
      };
      state.orders.unshift(order);
      state.cart = [];
      emit();
      return { ok: true, order };
    },

    transitionOrder(orderId, action, payload) {
      const o = state.orders.find((x) => x.id === orderId);
      if (!o) return { ok: false };
      const now = new Date().toISOString();
      const restock = () => {
        for (const it of o.items) {
          const p = state.products.find((x) => x.id === it.productId);
          if (p) p.onHand += it.qty;
        }
      };

      if (action === 'ready') {
        o.status = 'ready_to_ship';
        o.logs.push({ at: now, msg: 'Marked Ready to Ship' });
      } else if (action === 'label_error') {
        o.status = 'label_error';
        o.logs.push({ at: now, msg: 'Carrier address check failed — review required' });
      } else if (action === 'buy_label') {
        const carrier = (payload && payload.carrier) || 'USPS';
        const service = carrier === 'UPS' ? 'Ground' : 'Ground Advantage';
        const labelCost = carrier === 'UPS' ? 6.45 : 5.38;
        const rnd = Math.floor(1000000000 + Math.random() * 8999999999);
        const trackingNo = carrier === 'UPS' ? `1Z999AA101${rnd.toString().slice(0, 8)}` : `940011189956${rnd}`;
        o.shipment = { carrier, service, labelCost, trackingNo, shippedAt: now };
        o.status = 'shipped';
        o.logs.push({ at: now, msg: `${carrier} ${service} label purchased ($${labelCost.toFixed(2)}) · ${trackingNo}` });
        o.emails.push({ type: 'Shipped + Tracking', at: now, to: o.email });
      } else if (action === 'deliver') {
        o.status = 'delivered';
        if (o.shipment) o.shipment.deliveredAt = now;
        o.logs.push({ at: now, msg: 'Delivered' });
      } else if (action === 'delivery_issue') {
        o.status = 'delivery_issue';
        o.logs.push({ at: now, msg: 'Carrier reported delivery issue' });
      } else if (action === 'request_return') {
        o.status = 'return_requested';
        o.logs.push({ at: now, msg: 'Return requested by customer' });
      } else if (action === 'cancel_refund') {
        o.refunds.push({ at: now, amount: o.total, reason: 'Cancelled before shipment', restock: true, ref: 're_' + Date.now().toString(36) });
        o.status = 'cancelled';
        restock();
        o.logs.push({ at: now, msg: `Cancelled & full refund issued (${fmtMoney(o.total)}) · Stock restored` });
        o.emails.push({ type: 'Refund Issued', at: now, to: o.email });
      } else if (action === 'refund') {
        const remain = +(o.total - o.refunds.reduce((s, r) => s + r.amount, 0)).toFixed(2);
        const amt = Math.min(remain, Math.max(0.01, Number((payload && payload.amount) || remain)));
        const doRestock = Boolean(payload && payload.restock);
        o.refunds.push({ at: now, amount: +amt.toFixed(2), reason: 'Refund processed', restock: doRestock, ref: 're_' + Date.now().toString(36) });
        if (doRestock) restock();
        o.status = amt >= remain - 0.009 ? 'refunded' : o.status;
        o.logs.push({ at: now, msg: `Refund issued (${fmtMoney(amt)})${doRestock ? ' · Stock restored' : ''}` });
        o.emails.push({ type: 'Refund Issued', at: now, to: o.email });
      } else if (action === 'dispute') {
        o.status = 'disputed';
        o.logs.push({ at: now, msg: 'Chargeback dispute opened' });
      }
      emit();
      return { ok: true, order: o };
    },

    addWaitlist({ email, state: stCode, source, note }) {
      const clean = String(email || '').trim().toLowerCase();
      if (!clean || !clean.includes('@')) return { ok: false };
      state.waitlist.unshift({
        id: 'wl_' + Date.now(),
        email: clean,
        state: stCode || 'CA',
        source: source || 'coming_soon',
        note: note || '',
        createdAt: new Date().toISOString()
      });
      emit();
      return { ok: true };
    },

    updateEmailTemplate(id, patch) {
      const tpl = (state.emailTemplates || []).find((t) => t.id === id);
      if (!tpl) return { ok: false };
      if (typeof patch.enabled === 'boolean') tpl.enabled = patch.enabled;
      if (patch.subject) tpl.subject = Object.assign({}, tpl.subject, patch.subject);
      if (patch.body) tpl.body = Object.assign({}, tpl.body, patch.body);
      tpl.updatedAt = new Date().toISOString();
      emit();
      return { ok: true, template: tpl };
    },

    resetEmailTemplate(id) {
      const def = (window.SOLMELA_SEED().emailTemplates || []).find((t) => t.id === id);
      const idx = (state.emailTemplates || []).findIndex((t) => t.id === id);
      if (!def || idx === -1) return { ok: false };
      state.emailTemplates[idx] = def;
      emit();
      return { ok: true, template: def };
    }
  };
})();
