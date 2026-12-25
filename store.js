/* Shared reactive store with cross-tab real-time sync between index.html and admin.html */
(function () {
  const STORAGE_KEY = 'solmela_commerce_v3';
  const LANG_KEY = 'solmela_lang_v2';
  const ADMIN_LANG_KEY = 'solmela_admin_lang_v2';
  const listeners = new Set();

  function hydrate(data) {
    if (!data.emailTemplates || !Array.isArray(data.emailTemplates) || !data.emailTemplates.length) {
      data.emailTemplates = window.SOLMELA_SEED().emailTemplates;
    }
    (data.orders || []).forEach((o) => {
      (o.items || []).forEach((it) => {
        if (it.sku === 'SLM-CND-003') it.sku = 'SLM-LIF-002';
        if (it.sku === 'SLM-JRN-002') it.sku = 'SLM-LIF-001';
      });
    });
    (data.products || []).forEach((p) => {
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

  function calcCartTotals(cart, zip) {
    const subtotal = cart.reduce((s, it) => s + it.unitPrice * it.qty, 0);
    const freeThreshold = Number(state.settings.freeShippingOverUsd || 0);
    const shippingFee = subtotal === 0 ? 0 : (freeThreshold > 0 && subtotal >= freeThreshold ? 0 : Number(state.settings.flatShippingUsd || 0));
    const taxMeta = window.estimateCaTaxRate(zip);
    const taxableBase = state.settings.shippingTaxable ? (subtotal + shippingFee) : subtotal;
    const taxAmount = +(taxableBase * taxMeta.rate).toFixed(2);
    const total = +(subtotal + shippingFee + taxAmount).toFixed(2);
    return { subtotal: +subtotal.toFixed(2), shippingFee: +shippingFee.toFixed(2), taxRate: taxMeta.rate, taxLabel: taxMeta.label, taxAmount, total, freeThreshold };
  }

  window.Store = {
    get: () => state,
    subscribe: (fn) => { listeners.add(fn); return () => listeners.delete(fn); },
    getLang, setLang, getAdminLang, setAdminLang,
    fmtMoney, fmtDate, availableOf, calcCartTotals,

    resetAll() { state = window.SOLMELA_SEED(); emit(); },

    updateSettings(patch) { state.settings = Object.assign({}, state.settings, patch); emit(); },

    toggleAllowedState(code) {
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
      const allowed = state.settings.allowedStates || ['CA'];
      if (!allowed.includes(address.state)) return { ok: false, code: 'OUT_OF_REGION' };
      if (!state.cart.length) return { ok: false, code: 'EMPTY' };
      const need = {};
      for (const it of state.cart) need[it.productId] = (need[it.productId] || 0) + it.qty;
      for (const [pid, qty] of Object.entries(need)) {
        const p = state.products.find((x) => x.id === pid);
        if (!p || availableOf(p) < qty) return { ok: false, code: 'STOCK', title: p ? p.title : pid };
      }
      const totals = calcCartTotals(state.cart, address.zip);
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
