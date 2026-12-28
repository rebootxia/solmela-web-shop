/* Shared reactive store with extensible multi-locale helpers, structured logistics rules & real-time cross-tab sync */
(function () {
  const STORAGE_KEY = 'solmela_commerce_v5';
  const LANG_KEY = 'solmela_lang_v2';
  const ADMIN_LANG_KEY = 'solmela_admin_lang_v2';
  const listeners = new Set();

  function allLocaleDefs() {
    return [...(window.SOLMELA_LOCALES || []), ...(window.SOLMELA_EXTRA_LOCALES || [])];
  }

  function getEnabledLocales(settings) {
    const codes = (settings && Array.isArray(settings.enabledLocales) && settings.enabledLocales.length)
      ? settings.enabledLocales
      : ['en', 'zh'];
    const defs = allLocaleDefs();
    return codes.map((c) => defs.find((d) => d.code === c) || { code: c, label: c.toUpperCase(), short: c.toUpperCase() });
  }

  function baseLang(code) {
    const c = String(code || 'en');
    if (c === 'zh' || c.startsWith('zh')) return 'zh';
    return window.I18N && window.I18N[c] ? c : 'en';
  }

  function resolveLocaleText(localesObj, field, localeCode, legacyFallback) {
    const code = String(localeCode || 'en');
    if (localesObj && localesObj[code] && String(localesObj[code][field] || '').trim()) {
      return String(localesObj[code][field]).trim();
    }
    if (code === 'zh-Hant' && localesObj && localesObj.zh && String(localesObj.zh[field] || '').trim()) {
      return String(localesObj.zh[field]).trim();
    }
    if (localesObj && localesObj.en && String(localesObj.en[field] || '').trim()) {
      return String(localesObj.en[field]).trim();
    }
    return legacyFallback || '';
  }

  function hydrate(data) {
    const seed = window.SOLMELA_SEED();
    if (!data.settings) data.settings = seed.settings;
    const s = Object.assign({}, seed.settings, data.settings);
    if (!Array.isArray(s.enabledLocales) || !s.enabledLocales.length) s.enabledLocales = ['en', 'zh'];
    // Migrate legacy layout-bound arrays into generic semantic collections[]
    const legacyHero = Array.isArray(data.settings.heroMosaicIds) ? data.settings.heroMosaicIds.slice() : null;
    const legacyFeat = Array.isArray(data.settings.featuredIds) ? data.settings.featuredIds.slice() : null;
    const rawCols = Array.isArray(data.collections) ? data.collections : [];
    const colMap = new Map();
    for (const c of rawCols) {
      if (c && c.key) {
        colMap.set(c.key, Object.assign({}, c, {
          productIds: Array.isArray(c.productIds) ? c.productIds.filter(Boolean) : [],
          autoBackfill: Boolean(c.autoBackfill)
        }));
      }
    }
    const mergedCols = [];
    for (const def of (seed.collections || [])) {
      const existing = colMap.get(def.key);
      if (existing) {
        mergedCols.push(Object.assign({}, def, existing, {
          isSystem: true,
          name: def.name,
          description: def.description,
          productIds: Array.from(new Set(existing.productIds)),
          autoBackfill: typeof existing.autoBackfill === 'boolean' ? existing.autoBackfill : def.autoBackfill
        }));
        colMap.delete(def.key);
      } else {
        const migratedIds = def.key === 'home_hero' && legacyHero
          ? legacyHero
          : def.key === 'home_bestsellers' && legacyFeat
            ? legacyFeat
            : def.productIds.slice();
        mergedCols.push(Object.assign({}, def, { productIds: Array.from(new Set(migratedIds)) }));
      }
    }
    for (const extra of colMap.values()) mergedCols.push(extra);
    data.collections = mergedCols;
    delete s.heroMosaicIds;
    delete s.featuredIds;
    if (!Array.isArray(s.carriers) || !s.carriers.length) s.carriers = ['USPS', 'UPS'];
    if (!Array.isArray(s.dispatchDays) || s.dispatchDays.length < 2) s.dispatchDays = [2, 3];
    if (!Array.isArray(s.transitDays) || s.transitDays.length < 2) s.transitDays = [2, 5];
    if (typeof s.freeShippingEnabled !== 'boolean') s.freeShippingEnabled = Number(s.freeShippingOverUsd || 0) > 0;
    if (!s.policyLocales || typeof s.policyLocales !== 'object') {
      s.policyLocales = JSON.parse(JSON.stringify(seed.settings.policyLocales));
      if (s.returnPolicyShort) {
        if (s.returnPolicyShort.en) s.policyLocales.en.returnPolicy = s.returnPolicyShort.en;
        if (s.returnPolicyShort.zh) s.policyLocales.zh.returnPolicy = s.returnPolicyShort.zh;
      }
      if (s.shippingPolicyNote) {
        if (s.shippingPolicyNote.en) s.policyLocales.en.shippingAddendum = s.shippingPolicyNote.en;
        if (s.shippingPolicyNote.zh) s.policyLocales.zh.shippingAddendum = s.shippingPolicyNote.zh;
      }
    }
    data.settings = s;

    if (!data.emailTemplates || !Array.isArray(data.emailTemplates) || !data.emailTemplates.length) {
      data.emailTemplates = seed.emailTemplates;
    }

    (data.products || []).forEach((p) => {
      if (!p.shippingRule) p.shippingRule = 'inherit';
      if (p.customShippingUsd === undefined) p.customShippingUsd = 0;
      if (!p.dispatchMode) p.dispatchMode = 'inherit';
      if (!Array.isArray(p.dispatchDays) || p.dispatchDays.length < 2) p.dispatchDays = [2, 3];
      if (!p.regionOverride) p.regionOverride = 'inherit';
      if (!Array.isArray(p.allowedStates)) p.allowedStates = [];
      if (!p.locales || typeof p.locales !== 'object') {
        const snEn = (p.shippingNote && typeof p.shippingNote === 'object') ? (p.shippingNote.en || '') : '';
        const snZh = (p.shippingNote && typeof p.shippingNote === 'object') ? (p.shippingNote.zh || '') : '';
        p.locales = {
          en: { title: p.title || '', description: p.description || '', shippingNote: snEn },
          zh: { title: p.titleZh || p.title || '', description: p.descriptionZh || p.description || '', shippingNote: snZh }
        };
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

  function save(data, reserveSpace = false) {
    try {
      const json = JSON.stringify(data);
      // Reserve space for future orders and cart updates.
      if (reserveSpace && json.length > 4 * 1024 * 1024) return false;
      localStorage.setItem(STORAGE_KEY, json);
      return true;
    } catch {
      return false;
    }
  }

  let state = load();

  function emit() {
    save(state);
    listeners.forEach((fn) => fn(state));
  }

  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY || e.key === null) {
      try {
        // removeItem(STORAGE_KEY) -> e.newValue === null; clear() -> e.key === null.
        // Both must reset to a freshly seeded default instead of keeping dirty state.
        state = e.newValue ? hydrate(JSON.parse(e.newValue)) : load();
        listeners.forEach((fn) => fn(state));
      } catch (err) {}
    } else if (e.key === LANG_KEY || e.key === ADMIN_LANG_KEY) {
      listeners.forEach((fn) => fn(state));
    }
  });

  function getLang(fallback) {
    try {
      const v = localStorage.getItem(LANG_KEY);
      const enabled = (state.settings && state.settings.enabledLocales) || ['en', 'zh'];
      if (v && enabled.includes(v)) return v;
    } catch (e) {}
    return fallback || 'en';
  }

  function setLang(lang) {
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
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
  function fmtMoneyClean(n) {
    const num = Number(n || 0);
    return Number.isInteger(num) ? ('$' + num) : ('$' + num.toFixed(2));
  }

  function fmtDate(iso, lang) {
    try {
      const loc = baseLang(lang) === 'zh' ? 'zh-CN' : 'en-US';
      return new Date(iso).toLocaleString(loc, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch { return iso; }
  }

  function fmtDayRange(days, localeCode) {
    const a = Math.max(1, Number((days && days[0]) || 2));
    const b = Math.max(a, Number((days && days[1]) || a));
    const range = a === b ? `${a}` : `${a}–${b}`;
    const c = String(localeCode || 'en');
    if (c === 'zh-Hant') return `${range} 個工作日`;
    if (c.startsWith('zh')) return `${range} 个工作日`;
    if (c === 'es') return `${range} días hábiles`;
    if (c === 'ja') return `${range} 営業日`;
    if (c === 'ko') return `영업일 기준 ${range}일`;
    if (c === 'fr') return `${range} jours ouvrés`;
    return `${range} business day${b === 1 ? '' : 's'}`;
  }

  function fmtDispatchText(prod, settings, localeCode) {
    if (availableOf(prod) <= 0) {
      const c = String(localeCode || 'en');
      if (c === 'zh-Hant') return '即將補貨';
      if (c.startsWith('zh')) return '即将补货';
      if (c === 'es') return 'Próxima reposición';
      if (c === 'ja') return '再入荷予定';
      return 'Restocking soon';
    }
    const days = (prod.dispatchMode === 'custom' && Array.isArray(prod.dispatchDays))
      ? prod.dispatchDays
      : (settings.dispatchDays || [2, 3]);
    const dr = fmtDayRange(days, localeCode);
    const c = String(localeCode || 'en');
    if (c === 'zh-Hant') return `下單後 ${dr}內發出`;
    if (c.startsWith('zh')) return `下单后 ${dr}内发出`;
    if (c === 'es') return `Envío en ${dr}`;
    if (c === 'ja') return `${dr}以内に発送`;
    return `Dispatches in ${dr}`;
  }

  function fmtCarriers(settings) {
    const list = (settings && Array.isArray(settings.carriers) && settings.carriers.length) ? settings.carriers : ['USPS', 'UPS'];
    return list.join(' / ');
  }

  function availableOf(prod) {
    return Math.max(0, Number(prod.onHand || 0) - Number(prod.reserved || 0));
  }

  function stateNameOf(code, localeCode) {
    const found = (window.SOLMELA_STATES || []).find(([c]) => c === code);
    const isZh = String(localeCode || 'en').startsWith('zh');
    if (isZh) return code === 'CA' ? '加州（CA）' : (found ? `${code}（${found[1]}）` : code);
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
    if (!product || product.regionOverride !== 'selected' || !Array.isArray(product.allowedStates) || !product.allowedStates.length) {
      return gAll ? { mode: 'all', states: [] } : { mode: 'selected', states: gStates.slice() };
    }
    const pStates = product.allowedStates.filter(Boolean);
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

  function regionBadgeText(regionOrSettings, localeCode) {
    const r = normalizeRegion(regionOrSettings);
    if (r.mode === 'all') return '';
    const isZh = String(localeCode || 'en').startsWith('zh');
    const n = r.states.length;
    if (n === 0) return isZh ? '暂不可配送' : 'Unavailable';
    if (n === 1) return isZh ? `仅限 ${r.states[0]}` : `${r.states[0]} Only`;
    if (n <= 3) return isZh ? `限 ${r.states.join('·')}` : r.states.join(' · ');
    return isZh ? `限 ${n} 州` : `${n} States`;
  }

  function regionSummaryText(regionOrSettings, localeCode) {
    const r = normalizeRegion(regionOrSettings);
    const isZh = String(localeCode || 'en').startsWith('zh');
    if (r.mode === 'all') return isZh ? '全美各州' : 'all U.S. states';
    const n = r.states.length;
    if (n === 0) return isZh ? '暂无可配送地区' : 'no eligible states';
    if (n === 1) return stateNameOf(r.states[0], localeCode);
    if (n <= 3) return isZh ? r.states.join('、') : r.states.join(', ');
    return isZh ? `${n} 个已开放州（${r.states.slice(0, 3).join('、')} 等）` : `${n} U.S. states (${r.states.slice(0, 3).join(', ')}…)`;
  }

  /* Systematic 5-type Card Badge Generator:
     1. Out of Stock (coral, exclusive)
     2. Low Stock 1..5 (gold)
     3. SKU Free Shipping (green)
     4. SKU Custom/Special Shipping Rate (violet)
     5. Per-SKU Region Restriction (cyan — ONLY when SKU itself sets regionOverride='selected', never spammed across normal cards!) */
  function cardBadgesOf(prod, settings, localeCode) {
    const isZh = String(localeCode || 'en').startsWith('zh');
    const avail = availableOf(prod);
    if (avail <= 0) {
      return [{ type: 'oos', cls: 'pill-coral', text: isZh ? '暂时缺货' : 'Out of Stock' }];
    }
    const pills = [];
    if (avail <= 5) {
      pills.push({ type: 'low', cls: 'pill-gold', text: isZh ? `仅剩 ${avail} 件` : `Only ${avail} left` });
    }
    const rule = prod.shippingRule || 'inherit';
    if (rule === 'free') {
      pills.push({ type: 'free', cls: 'pill-green', text: isZh ? '免运费' : 'Free Shipping' });
    } else if (rule === 'custom_rate') {
      pills.push({ type: 'custom', cls: 'pill-violet', text: isZh ? '独立运费' : 'Special Rate' });
    }
    if (pills.length < 2 && prod.regionOverride === 'selected' && Array.isArray(prod.allowedStates) && prod.allowedStates.length) {
      const eff = effectiveAllowedMode(settings, prod);
      const txt = regionBadgeText(eff, localeCode);
      if (txt) pills.push({ type: 'region', cls: 'pill-cyan', text: txt });
    }
    return pills.slice(0, 2);
  }

  function formatAutoShippingPolicy(settings, localeCode) {
    const c = String(localeCode || 'en');
    const isZh = c.startsWith('zh');
    const reg = regionSummaryText(settings, c);
    const carriers = fmtCarriers(settings);
    const transit = fmtDayRange(settings.transitDays || [2, 5], c);
    const dispatch = fmtDayRange(settings.dispatchDays || [2, 3], c);
    const flat = fmtMoney(settings.flatShippingUsd || 0);
    const hasFree = Boolean(settings.freeShippingEnabled) && Number(settings.freeShippingOverUsd || 0) > 0;
    const freeStr = fmtMoneyClean(settings.freeShippingOverUsd || 0);
    if (isZh) {
      const ratePart = hasFree
        ? `标准商品订单满 ${freeStr} 免运费，未满收取 ${flat} 标准运费`
        : `标准商品订单统一收取 ${flat} 标准运费`;
      return `配送范围：${reg}。常规现货于下单后 ${dispatch}内交由 ${carriers} 发出，发出后预计 ${transit}送达。${ratePart}；标注「免运费」或「独立运费」的特殊商品按其商品详情页规则计费。`;
    }
    const ratePart = hasFree
      ? `Standard items ship free on orders over ${freeStr} (otherwise ${flat} flat rate)`
      : `A ${flat} standard shipping rate applies to standard items`;
    return ` Eligible destinations: ${reg}. In-stock items dispatch within ${dispatch} via ${carriers}, with estimated delivery in ${transit} after dispatch. ${ratePart}. Items marked Free Shipping or Special Rate follow the rule shown on their product page.`.trim();
  }

  function formatStoreAnnouncement(settings, localeCode) {
    const isZh = String(localeCode || 'en').startsWith('zh');
    const hasFree = Boolean(settings.freeShippingEnabled) && Number(settings.freeShippingOverUsd || 0) > 0;
    const freeStr = fmtMoneyClean(settings.freeShippingOverUsd || 0);
    const flatStr = fmtMoney(settings.flatShippingUsd || 0);
    const isAll = settings.shippingRegionMode === 'all';
    const reg = regionSummaryText(settings, localeCode);
    if (isZh) {
      const left = hasFree ? `满 ${freeStr} 免运费` : `标准运费 ${flatStr}`;
      const right = isAll ? '支持全美各州配送' : `当前配送至 ${reg}`;
      return `${left} · ${right}`;
    }
    const left = hasFree ? `Free shipping over ${freeStr}` : `Standard shipping ${flatStr}`;
    const right = isAll ? 'Ships across the U.S.' : `Shipping to ${reg}`;
    return `${left} · ${right}`;
  }

  function skuShippingMeta(prod, settings, localeCode) {
    const isZh = String(localeCode || 'en').startsWith('zh');
    const rule = prod.shippingRule || 'inherit';
    const flat = Number(settings.flatShippingUsd || 0);
    const hasFree = Boolean(settings.freeShippingEnabled) && Number(settings.freeShippingOverUsd || 0) > 0;
    const freeOver = Number(settings.freeShippingOverUsd || 0);
    const region = effectiveAllowedMode(settings, prod);
    const transit = fmtDayRange(settings.transitDays || [2, 5], localeCode);
    const carriers = fmtCarriers(settings);
    const leadTime = fmtDispatchText(prod, settings, localeCode);
    const note = resolveLocaleText(prod.locales, 'shippingNote', localeCode, '');
    let rateSummary = '';
    if (rule === 'free') {
      rateSummary = isZh ? '该商品享单品免运费' : 'Free shipping on this item';
    } else if (rule === 'custom_rate') {
      const fee = fmtMoney(prod.customShippingUsd || 0);
      rateSummary = isZh
        ? `独立运费 ${fee} / 件（不计入全店满额免邮）`
        : `${fee} / item dedicated rate (excluded from order free-shipping minimum)`;
    } else {
      rateSummary = hasFree
        ? (isZh ? `标准运费 ${fmtMoney(flat)} · 满 ${fmtMoneyClean(freeOver)} 免运费` : `${fmtMoney(flat)} standard · Free over ${fmtMoneyClean(freeOver)}`)
        : (isZh ? `标准运费 ${fmtMoney(flat)}` : `${fmtMoney(flat)} standard shipping`);
    }
    const deliverySummary = isZh
      ? `${carriers} 发出后约 ${transit}送达 · 可配送至${regionSummaryText(region, localeCode)}`
      : `${carriers} · Est. ${transit} after dispatch · Ships to ${regionSummaryText(region, localeCode)}`;

    return {
      rule,
      rateSummary,
      deliverySummary,
      note,
      eta: transit,
      carriers,
      leadTime,
      region,
      regionIsRestricted: region.mode === 'selected',
      regionBadge: regionBadgeText(region, localeCode),
      regionText: regionSummaryText(region, localeCode),
      badges: cardBadgesOf(prod, settings, localeCode)
    };
  }

  function productTitle(prod, localeCode) {
    return resolveLocaleText(prod.locales, 'title', localeCode, baseLang(localeCode) === 'zh' ? (prod.titleZh || prod.title) : prod.title);
  }

  function productDesc(prod, localeCode) {
    return resolveLocaleText(prod.locales, 'description', localeCode, baseLang(localeCode) === 'zh' ? (prod.descriptionZh || prod.description) : prod.description);
  }

  function policyText(settings, field, localeCode) {
    return resolveLocaleText(settings.policyLocales, field, localeCode, '');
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
    const freeEnabled = Boolean(state.settings.freeShippingEnabled) && Number(state.settings.freeShippingOverUsd || 0) > 0;
    const freeThreshold = freeEnabled ? Number(state.settings.freeShippingOverUsd || 0) : 0;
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
    findOrder(id) {
      const wanted=String(id||'').trim().toUpperCase().replace(/^#/,'');
      return state.orders.find((o)=>String(o.id).toUpperCase()===wanted);
    },
    rememberOrder(order) {
      try { sessionStorage.setItem('solmela_last_order',JSON.stringify({id:order.id,email:order.email})); } catch(e) {}
    },
    restoreOrder() {
      try { const v=JSON.parse(sessionStorage.getItem('solmela_last_order')||'null'); return v?this.findOrder(v.id):null; } catch(e) { return null; }
    },
    validateCustomerAddress(form) {
      if(!String(form.name||'').trim()) return {ok:false,field:'name',code:'name'};
      if(!String(form.line1||'').trim()||!String(form.city||'').trim()) return {ok:false,field:'line1',code:'address'};
      const zip=String(form.zip||'').trim(),stateCode=String(form.state||'').toUpperCase();
      if(!/^\d{5}(-\d{4})?$/.test(zip)) return {ok:false,field:'zip',code:'zipFormat'};
      const ranges=window.SOLMELA_STATE_ZIP_PREFIXES?.[stateCode];
      if(ranges&&!ranges.some(([a,b])=>{const n=Number(zip.slice(0,3));return n>=a&&n<=b;})) return {ok:false,field:'zip',code:'zipState'};
      return {ok:true};
    },
    validatePayment(form) {
      const card=String(form.cardNumber||'').replace(/[\s-]/g,''),expiry=String(form.cardExpiry||'').replace(/\s/g,''),cvc=String(form.cardCvc||'').trim();
      if(!/^\d{13,19}$/.test(card)) return {ok:false,field:'cardNumber',code:'cardNumber'};
      let sum=0;for(let i=0;i<card.length;i++){let n=Number(card[card.length-1-i]);if(i%2){n*=2;if(n>9)n-=9;}sum+=n;}
      if(sum%10!==0||/^0+$/.test(card)) return {ok:false,field:'cardNumber',code:'cardNumber'};
      const m=expiry.match(/^(\d{2})\/?(\d{2})$/);if(!m||Number(m[1])<1||Number(m[1])>12)return {ok:false,field:'cardExpiry',code:'cardExpiry'};
      const now=new Date(),year=2000+Number(m[2]);if(year<now.getFullYear()||(year===now.getFullYear()&&Number(m[1])<now.getMonth()+1))return {ok:false,field:'cardExpiry',code:'cardExpired'};
      if(!/^\d{3,4}$/.test(cvc))return {ok:false,field:'cardCvc',code:'cardCvc'};
      return {ok:true};
    },
    subscribe: (fn) => { listeners.add(fn); return () => listeners.delete(fn); },
    getLang, setLang, getAdminLang, setAdminLang, baseLang,
    allLocaleDefs, getEnabledLocales, resolveLocaleText,
    productTitle, productDesc, policyText,
    fmtMoney, fmtMoneyClean, fmtDate, fmtDayRange, fmtDispatchText, fmtCarriers,
    availableOf, calcCartTotals,
    effectiveAllowedMode, effectiveCartRegion, isStateAllowed,
    regionBadgeText, regionSummaryText, cardBadgesOf,
    formatAutoShippingPolicy, formatStoreAnnouncement, skuShippingMeta, stateNameOf,

    resetAll() {
      try { sessionStorage.removeItem('solmela_last_order'); } catch (e) {}
      state = window.SOLMELA_SEED();
      emit();
    },

    updateSettings(patch) { state.settings = Object.assign({}, state.settings, patch); emit(); },

    addLocale(code) {
      const cur = new Set(state.settings.enabledLocales || ['en', 'zh']);
      if (cur.has(code)) return false;
      cur.add(code);
      state.settings.enabledLocales = Array.from(cur);
      if (!state.settings.policyLocales[code]) {
        state.settings.policyLocales[code] = { shippingAddendum: '', returnPolicy: '', safetyNotice: '' };
      }
      emit();
      return true;
    },

    removeLocale(code) {
      if (code === 'en' || code === 'zh') return false;
      state.settings.enabledLocales = (state.settings.enabledLocales || ['en', 'zh']).filter((c) => c !== code);
      if (getLang() === code) setLang('en');
      emit();
      return true;
    },

    updatePolicyLocale(localeCode, patch) {
      if (!state.settings.policyLocales) state.settings.policyLocales = {};
      state.settings.policyLocales[localeCode] = Object.assign(
        { shippingAddendum: '', returnPolicy: '', safetyNotice: '' },
        state.settings.policyLocales[localeCode] || {},
        patch
      );
      emit();
    },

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
      } else if (preset === 'west_coast') {
        state.settings.shippingRegionMode = 'selected';
        state.settings.allowedStates = ['CA', 'OR', 'WA'];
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
      const products = state.products.slice();
      const idx = state.products.findIndex((p) => p.id === prod.id);
      if (idx >= 0) {
        const merged = Object.assign({}, state.products[idx], prod);
        if (prod.locales) {
          merged.locales = Object.assign({}, state.products[idx].locales || {}, prod.locales);
          if (merged.locales.en?.title) merged.title = merged.locales.en.title;
          if (merged.locales.zh?.title) merged.titleZh = merged.locales.zh.title;
          if (merged.locales.en?.description !== undefined) merged.description = merged.locales.en.description;
          if (merged.locales.zh?.description !== undefined) merged.descriptionZh = merged.locales.zh.description;
        }
        products[idx] = merged;
      } else {
        const enTitle = prod.locales?.en?.title || prod.title || 'New Item';
        const zhTitle = prod.locales?.zh?.title || prod.titleZh || enTitle;
        products.unshift(Object.assign({
          id: 'prod_' + Date.now(),
          reserved: 0,
          variants: [{ name: 'Standard', nameZh: '标准版', delta: 0 }],
          dispatchMode: 'inherit',
          dispatchDays: [2, 3],
          shippingRule: 'inherit',
          customShippingUsd: 0,
          regionOverride: 'inherit',
          allowedStates: []
        }, prod, { title: enTitle, titleZh: zhTitle }));
      }
      const next = { ...state, products };
      if (!save(next, true)) return false;
      state = next;
      listeners.forEach(fn => fn(state));
      return true;
    },

    getCollections(st) {
      const cur = st || state;
      return Array.isArray(cur.collections) ? cur.collections : [];
    },

    getCollection(key, st) {
      return this.getCollections(st).find((c) => c.key === key) || null;
    },

    getCollectionIds(key, st) {
      const col = this.getCollection(key, st);
      return col && Array.isArray(col.productIds) ? col.productIds.slice() : [];
    },

    resolveCollection(key, limit, st) {
      const cur = st || state;
      const col = this.getCollection(key, cur);
      const maxN = Number(limit) > 0 ? Number(limit) : Infinity;
      const activeList = cur.products.filter((p) => p.status === 'active');
      const activeMap = new Map(activeList.map((p) => [p.id, p]));
      const ids = col && Array.isArray(col.productIds) ? col.productIds : [];
      const items = [];
      const liveIds = [];
      const skippedDraftIds = [];
      const backupIds = [];
      const backfilledIds = [];
      const used = new Set();

      for (const id of ids) {
        const p = activeMap.get(id);
        if (!p) {
          skippedDraftIds.push(id);
          continue;
        }
        if (used.has(p.id)) continue;
        used.add(p.id);
        if (items.length < maxN) {
          items.push(p);
          liveIds.push(p.id);
        } else {
          backupIds.push(p.id);
        }
      }

      if (col && col.autoBackfill && isFinite(maxN) && items.length < maxN) {
        for (const p of activeList) {
          if (items.length >= maxN) break;
          if (!used.has(p.id)) {
            items.push(p);
            backfilledIds.push(p.id);
            used.add(p.id);
          }
        }
      }

      return { items, liveIds, skippedDraftIds, backupIds, backfilledIds, autoBackfill: Boolean(col && col.autoBackfill) };
    },

    getCollectionProducts(key, limit, st) {
      return this.resolveCollection(key, limit, st).items;
    },

    toggleCollectionItem(key, productId) {
      const col = this.getCollection(key, state);
      if (!col) return { ok: false, reason: 'notFound' };
      const cur = Array.isArray(col.productIds) ? col.productIds.slice() : [];
      const idx = cur.indexOf(productId);
      if (idx >= 0) {
        cur.splice(idx, 1);
        col.productIds = cur;
        emit();
        return { ok: true, included: false, index: -1, count: cur.length };
      }
      cur.push(productId);
      col.productIds = cur;
      emit();
      return { ok: true, included: true, index: cur.length - 1, count: cur.length };
    },

    moveCollectionItem(key, productId, delta) {
      const col = this.getCollection(key, state);
      if (!col) return { ok: false };
      const cur = Array.isArray(col.productIds) ? col.productIds.slice() : [];
      const idx = cur.indexOf(productId);
      const target = idx + Number(delta || 0);
      if (idx < 0 || target < 0 || target >= cur.length) return { ok: false };
      const tmp = cur[idx];
      cur[idx] = cur[target];
      cur[target] = tmp;
      col.productIds = cur;
      emit();
      return { ok: true };
    },

    setCollectionAutoBackfill(key, enabled) {
      const col = this.getCollection(key, state);
      if (!col) return { ok: false };
      col.autoBackfill = Boolean(enabled);
      emit();
      return { ok: true, autoBackfill: col.autoBackfill };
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
      else state.cart.push({ productId, sku: p.sku, title: productTitle(p, 'en'), titleZh: productTitle(p, 'zh'), variant: vObj.name, variantZh: vObj.nameZh || vObj.name, unitPrice, qty, image: p.image.startsWith('data:') ? './assets/deck.jpg' : p.image });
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

    placeOrder({ email, address, cardNumber, cardExpiry, cardCvc }) {
      if(!/^\S+@\S+\.\S+$/.test(String(email||'').trim())) return {ok:false,code:'EMAIL',field:'email'};
      const addressCheck=this.validateCustomerAddress(address);if(!addressCheck.ok)return addressCheck;
      const paymentCheck=this.validatePayment({cardNumber,cardExpiry,cardCvc});if(!paymentCheck.ok)return paymentCheck;
      const region = effectiveCartRegion(state.cart, state.settings);
      if (!isStateAllowed(region, address.state)) return { ok: false, code: 'OUT_OF_REGION' };
      if (!state.cart.length) return { ok: false, code: 'EMPTY' };
      const need = {};
      for (const it of state.cart) need[it.productId] = (need[it.productId] || 0) + it.qty;
      for (const [pid, qty] of Object.entries(need)) {
        const p = state.products.find((x) => x.id === pid);
        if (!p || p.status !== 'active' || availableOf(p) < qty) {
          return { ok: false, code: 'STOCK', field: 'form', title: p ? productTitle(p, getLang()) : pid };
        }
      }
      const totals = calcCartTotals(state.cart, address.zip, address.state);
      // Stage the whole checkout before changing live state or notifying any UI.
      const products = state.products.map((product) => need[product.id]
        ? { ...product, onHand: product.onHand - need[product.id] }
        : product);
      const orderId = 'SLM-' + state.nextOrderNum;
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
        paymentMethod: 'card',
        paymentStatus: 'paid',
        status: 'paid',
        shipment: null,
        refunds: [],
        logs: [
          { at: now, msg: `Order placed — ${address.state} address verified` },
          { at: now, msg: 'Payment confirmed · Confirmation email sent' }
        ],
        emails: [{ type: 'Order Confirmed', at: now, to: email.trim().toLowerCase() }]
      };
      const next = {
        ...state,
        products,
        orders: [order, ...state.orders],
        cart: [],
        nextOrderNum: state.nextOrderNum + 1
      };
      if (!save(next)) return { ok: false, code: 'STORAGE', field: 'form' };
      state = next;
      this.rememberOrder(order);
      listeners.forEach((fn) => fn(state));
      return { ok: true, order };
    },

    removeRestrictedCartItems(stateCode) {
      const removed=[];
      for(let i=state.cart.length-1;i>=0;i--){const item=state.cart[i],p=state.products.find((x)=>x.id===item.productId);if(p&&!isStateAllowed(effectiveAllowedMode(state.settings,p),stateCode)){removed.push(item);state.cart.splice(i,1);}}
      if(removed.length)emit();return removed;
    },

    requestOrderCancel(orderId,email) {
      const o=this.findOrder(orderId);if(!o||o.email!==String(email||'').trim().toLowerCase())return {ok:false,code:'notFound'};
      if(!['paid','ready_to_ship'].includes(o.status))return {ok:false,code:'notCancellable'};
      return this.transitionOrder(orderId,'cancel_refund',{source:'customer'});
    },

    requestOrderReturn(orderId,email,reason,detail) {
      const o=this.findOrder(orderId);if(!o||o.email!==String(email||'').trim().toLowerCase())return {ok:false,code:'notFound'};
      if(o.status!=='delivered')return {ok:false,code:'notReturnable'};
      if(state.settings.returnPolicyFinalSale)return {ok:false,code:'finalSale'};
      if(!['damaged','wrong_item','not_as_described','other'].includes(reason))return {ok:false,code:'reasonRequired'};
      return this.transitionOrder(orderId,'request_return',{reason,detail:String(detail||'').trim().slice(0,500),source:'customer'});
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
        if (o.status !== 'paid') return { ok: false, code: 'invalidState' };
        o.status = 'ready_to_ship';
        o.logs.push({ at: now, msg: 'Marked Ready to Ship' });
      } else if (action === 'label_error') {
        if (o.status !== 'ready_to_ship') return { ok: false, code: 'invalidState' };
        o.status = 'label_error';
        o.logs.push({ at: now, msg: 'Carrier address check failed — review required' });
      } else if (action === 'buy_label') {
        if (!['ready_to_ship', 'label_error'].includes(o.status)) return { ok: false, code: 'invalidState' };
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
        if (o.status !== 'shipped') return { ok: false, code: 'invalidState' };
        o.status = 'delivered';
        if (o.shipment) o.shipment.deliveredAt = now;
        o.logs.push({ at: now, msg: 'Delivered' });
      } else if (action === 'delivery_issue') {
        if (o.status !== 'shipped') return { ok: false, code: 'invalidState' };
        o.status = 'delivery_issue';
        o.logs.push({ at: now, msg: 'Carrier reported delivery issue' });
      } else if (action === 'request_return') {
        if (o.status !== 'delivered') return { ok: false, code: 'invalidState' };
        o.status = 'return_requested';
        o.returnRequest={reason:(payload&&payload.reason)||'other',detail:(payload&&payload.detail)||'',requestedAt:now,instructionsSent:false};
        o.logs.push({ at: now, msg: `Return requested by customer · ${o.returnRequest.reason}` });
      } else if (action === 'cancel_refund') {
        if (!['paid', 'ready_to_ship', 'label_error'].includes(o.status)) return { ok: false, code: 'invalidState' };
        const remain = Math.max(0, +(o.total - o.refunds.reduce((s, r) => s + r.amount, 0)).toFixed(2));
        if (remain > 0) o.refunds.push({ at: now, amount: remain, reason: 'Cancelled before shipment', restock: true, ref: 're_' + Date.now().toString(36) });
        o.status = 'cancelled';
        restock();
        o.logs.push({ at: now, msg: `Cancelled & full refund issued (${fmtMoney(remain)}) · Stock restored` });
        o.emails.push({ type: 'Refund Issued', at: now, to: o.email });
      } else if (action === 'refund') {
        if (!['delivered', 'return_requested', 'delivery_issue'].includes(o.status)) return { ok: false, code: 'invalidState' };
        const remain = +(o.total - o.refunds.reduce((s, r) => s + r.amount, 0)).toFixed(2);
        if (remain <= 0.009) return { ok: false, code: 'alreadyRefunded' };
        const amt = Math.min(remain, Math.max(0.01, Number((payload && payload.amount) || remain)));
        const doRestock = Boolean(payload && payload.restock);
        o.refunds.push({ at: now, amount: +amt.toFixed(2), reason: 'Refund processed', restock: doRestock, ref: 're_' + Date.now().toString(36) });
        if (doRestock) restock();
        o.status = amt >= remain - 0.009 ? 'refunded' : o.status;
        o.logs.push({ at: now, msg: `Refund issued (${fmtMoney(amt)})${doRestock ? ' · Stock restored' : ''}` });
        o.emails.push({ type: 'Refund Issued', at: now, to: o.email });
      } else if (action === 'dispute') {
        if (!['paid', 'shipped', 'delivered'].includes(o.status)) return { ok: false, code: 'invalidState' };
        o.status = 'disputed';
        o.logs.push({ at: now, msg: 'Chargeback dispute opened · Funds on hold pending review' });
      } else if (action === 'reject_return') {
        if (o.status !== 'return_requested') return { ok: false, code: 'invalidState' };
        o.status = 'delivered';
        if (o.returnRequest) o.returnRequest.rejectedAt = now;
        o.logs.push({ at: now, msg: 'Return request declined · Order closed as delivered' });
      } else if (action === 'dispute_won') {
        if (o.status !== 'disputed') return { ok: false, code: 'invalidState' };
        o.status = 'delivered';
        o.logs.push({ at: now, msg: 'Chargeback dispute won · Funds released' });
      } else if (action === 'dispute_lost') {
        if (o.status !== 'disputed') return { ok: false, code: 'invalidState' };
        const remain = Math.max(0, +(o.total - o.refunds.reduce((s, r) => s + r.amount, 0)).toFixed(2));
        if (remain > 0) o.refunds.push({ at: now, amount: remain, reason: 'Chargeback accepted & refunded', restock: false, ref: 'dp_' + Date.now().toString(36) });
        o.status = 'refunded';
        o.logs.push({ at: now, msg: `Chargeback accepted · Refund issued (${fmtMoney(remain)})` });
        o.emails.push({ type: 'Refund Issued', at: now, to: o.email });
      } else if (action === 'redeliver') {
        if (o.status !== 'delivery_issue') return { ok: false, code: 'invalidState' };
        o.status = 'delivered';
        if (o.shipment) o.shipment.deliveredAt = now;
        o.logs.push({ at: now, msg: 'Redelivery completed · Delivered' });
      } else {
        return { ok: false, code: 'unknownAction' };
      }
      emit();
      return { ok: true, order: o };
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
    },

    fmtDimensions(dim, lang) {
      const s = String(dim || '');
      if (lang !== 'zh') return s;
      return s
        .replace(/\(flat\)/gi, '（平铺）')
        .replace(/\(set of (\d+)\)/gi, '（$1 件装）')
        .replace(/\bbacking card\b/gi, '含背卡')
        .replace(/\s+/g, ' ')
        .trim();
    },

    fmtTaxLabel(label, lang) {
      const s = String(label || '');
      if (lang !== 'zh') return s;
      const map = {
        'Santa Clara': '圣克拉拉县',
        'Orange': '奥兰治县',
        'Alameda': '阿拉米达县',
        'Los Angeles': '洛杉矶县',
        'San Francisco': '旧金山',
        'San Diego': '圣地亚哥',
        'Sacramento': '萨克拉门托',
        'Contra Costa': '康特拉科斯塔县'
      };
      return s.replace(/\(([^)]+)\)/g, (_, county) => `(${map[county.trim()] || county})`);
    },

    fmtReturnReason(reason, lang) {
      const enMap = {
        damaged: 'Arrived damaged',
        wrong_item: 'Wrong item received',
        not_as_described: 'Not as described',
        other: 'Other'
      };
      const zhMap = {
        damaged: '收到时已破损',
        wrong_item: '收到商品有误',
        not_as_described: '与商品描述不符',
        other: '其他原因'
      };
      return (lang === 'zh' ? zhMap[reason] : enMap[reason]) || String(reason || '');
    },

    fmtRefundReason(reason, lang) {
      const s = String(reason || '');
      if (lang !== 'zh') return s;
      if (/cancelled before shipment/i.test(s)) return '发货前取消订单';
      if (/return received/i.test(s)) return '退货已签收并通过审核';
      if (/chargeback accepted/i.test(s)) return '接受拒付并完成退款';
      if (/refund processed/i.test(s)) return '已办理退款';
      if (/customer cancelled/i.test(s)) return '顾客主动取消';
      if (/full refund/i.test(s)) return '全额退款';
      if (/partial refund/i.test(s)) return '部分退款';
      if (/manual refund/i.test(s)) return '后台手动退款';
      return s;
    },

    fmtOrderLog(msg, lang) {
      const s = String(msg || '');
      if (lang !== 'zh') {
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
      if (/usps/i.test(s) && /shipped|label/i.test(s)) {
        const tm = s.match(/·\s*(\S+)/);
        return `已购买 USPS 面单并发出${tm ? ` · ${tm[1]}` : ''}`;
      }
      if (/ups/i.test(s) && /shipped|label/i.test(s)) {
        const tm = s.match(/·\s*(\S+)/);
        return `已购买 UPS 面单并发出${tm ? ` · ${tm[1]}` : ''}`;
      }
      if (/redeliver/i.test(s)) return '重新派送完成，已签收';
      if (/^delivered$/i.test(s)) return '已签收';
      if (/carrier address check failed/i.test(s)) return '承运商校验地址失败，待人工复核';
      if (/held at local post office/i.test(s)) return '派送异常，包裹暂存当地邮局待取/重派';
      if (/delivery issue/i.test(s)) return '物流配送异常，正在跟进';
      if (/return request declined/i.test(s)) return '退货申请未通过，订单维持已签收';
      if (/return requested/i.test(s)) {
        const rm = s.match(/·\s*([a-z_]+)\s*$/i);
        if (rm) return `已提交退货申请 · ${this.fmtReturnReason(rm[1], 'zh')}`;
        return '已提交退货申请';
      }
      if (/cancelled/i.test(s)) {
        const m = s.match(/(\$[0-9,.]+)/);
        const restocked = /stock restored/i.test(s) ? ' · 库存已恢复' : '';
        return `订单已取消并全额退款${m ? `（${m[1]}）` : ''}${restocked}`;
      }
      if (/chargeback dispute won/i.test(s)) return '拒付申诉胜诉，资金已释放';
      if (/chargeback accepted/i.test(s)) {
        const m = s.match(/(\$[0-9,.]+)/);
        return `已接受拒付并完成退款结案${m ? `（${m[1]}）` : ''}`;
      }
      if (/chargeback|dispute/i.test(s)) return '已发起拒付争议，款项暂缓冻结';
      if (/refund issued/i.test(s)) {
        const m = s.match(/(\$[0-9,.]+)/);
        const restocked = /stock restored/i.test(s) ? ' · 库存已恢复' : '';
        return `已发起原路退款${m ? `（${m[1]}）` : ''}${restocked}`;
      }
      if (/missing unit|label error|address/i.test(s)) return '收货地址缺少门牌号，待核对后重新打单';
      return s;
    },

    fmtOrderItemName(item, products, lang) {
      const list = Array.isArray(products) ? products : (state.products || []);
      const prod = list.find((p) => p.id === item.productId);
      const rawVar = item.variant || item.variantName || '';
      const variant = prod?.variants?.find((v) => v.name === rawVar || v.nameZh === rawVar);
      if (lang === 'zh') {
        const title = prod?.locales?.zh?.title || prod?.titleZh || item.titleZh || item.title || item.sku;
        const vName = variant?.nameZh || item.variantZh || rawVar;
        return { title, variant: vName };
      }
      const title = prod?.locales?.en?.title || prod?.title || item.title || item.sku;
      const vName = variant?.name || rawVar;
      return { title, variant: vName };
    }
  };
})();
