/* Complete, idiomatic EN / 简体中文 dictionary aligned with Solmela v1.0 app tone */
window.I18N = {
  en: {
    nav: {
      app: 'APP', horoscope: 'HOROSCOPE', comic: 'COMIC',
      events: 'EVENTS', about: 'ABOUT', shop: 'SHOP', more: 'MORE',
      bag: 'Bag', track: 'Track Order'
    },
    home: {
      eyebrow: 'DECEMBER · MONTHLY OUTLOOK',
      title: 'DECEMBER',
      desc: 'This month leans on your Career Palace, so your work, your reputation, and what you are building come forward. Prosperity flows through The Sun in your Spouse Palace, where steady effort tends to pay back. Move gently around your Wealth Palace.',
      readMore: 'GET THE APP',
      enterShop: 'VISIT SHOP',
      decadeTitle: '2027–2037',
      decadeDesc: 'Twelve palaces, mapped as living worlds. Read your chart on the Solmela iOS App, and explore tactile objects crafted from the same universe.',
      card1Tag: 'iOS App',
      card1Title: 'Your Chart, Everyday',
      card1Desc: 'Daily guidance, Four Transformations, 133 collectible star cards, Ora AI readings, and your own personal courtyard.',
      card1Btn: 'Download for iOS',
      card2Tag: 'Web Shop',
      card2Title: 'Physical Goods',
      card2Desc: 'Small-batch decks, linen journals, candles, and brass keepsakes—available exclusively on the web store.',
      card2Btn: 'Enter Shop',
      card3Tag: 'App Exclusive',
      card3Title: 'Stardust & Premium',
      card3Desc: 'Stardust packs and Solmela Premium ($14.99/mo) are offered solely inside the iOS App for tomorrow readings, Ora, and synastry.',
      card3Btn: 'Learn More'
    },
    appPage: {
      eyebrow: 'SOLMELA FOR iOS',
      title: 'Carry your sky in your pocket.',
      desc: 'Read today’s timing, unlock 133 illustrated star and palace cards, talk with Ora about love, work, and energy, and visit friends inside your animated courtyard.',
      dlSmall: 'Download on the',
      dlBig: 'App Store',
      androidNote: 'Available on iOS · Android coming soon.',
      qrTitle: 'Scan to open in App Store',
      qrHint: 'Stardust & Premium Membership are managed directly inside the iOS App.',
      exclusiveTitle: 'Exclusive to the iOS App',
      ex1Tag: 'Stardust',
      ex1Title: 'In-App Currency',
      ex1Desc: 'Earn Stardust daily by reading Today, drawing cards, and checking in with Ora—or top up inside the App to unlock tomorrow’s outlook.',
      ex2Tag: '$14.99 / mo',
      ex2Title: 'Solmela Premium',
      ex2Desc: 'Unlimited Ora conversations, every future forecast included, and full access to all compatibility modes—billed securely via Apple.',
      ex3Tag: '133 Cards',
      ex3Title: 'Collection & Courtyard',
      ex3Desc: 'Spin your 3D card globe through the golden armillary sphere, visit friends’ planets, and join weekly Star Arena rankings.',
      backShop: 'Browse Physical Shop →'
    },
    shop: {
      announce: (regionText, freeOver, flat, hasFree) => hasFree
        ? `Free shipping over ${freeOver} · Shipping to ${regionText}`
        : `Standard shipping ${flat} · Shipping to ${regionText}`,
      policyLink: 'Shipping policy',
      soonBadge: (regionBadge) => regionBadge ? `Opening Soon · ${regionBadge}` : 'Opening Soon · U.S. Shipping',
      soonTitle: 'Our shop is preparing to open.',
      soonDesc: 'We are crafting small-batch star decks, journals, and tactile objects inspired by the Solmela universe. Leave your email to receive early access—and tell us your state for upcoming launches.',
      emailPh: 'name@email.com',
      notifyBtn: 'Notify Me',
      expandBtn: 'Notify Me',
      soonAppBanner: 'Looking for Stardust or Solmela Premium ($14.99/mo)?',
      soonAppSub: 'Digital items and memberships are available exclusively inside the Solmela iOS App.',
      soonAppBtn: 'Download iOS App',
      heroEyebrow: 'SOLMELA SHOP · PHYSICAL GOODS',
      heroTitle: 'Objects for quiet daily rituals.',
      heroDesc: 'Tactile decks, linen journals, candles, and brass keepsakes rooted in the twelve palaces. USD checkout with Card & Apple Pay.',
      shopCta: 'Shop Collection',
      getAppCta: 'Get iOS App',
      scrollCue: 'Scroll to explore',
      catalogEyebrow: 'Curated Collection',
      all: 'All', decks: 'Decks', mascots: 'Mascots', lifestyle: 'Lifestyle', sets: 'Sets',
      itemsCount: (n) => `${n} items`,
      sortFeatured: 'Featured', sortLow: 'Price: Low to High', sortHigh: 'Price: High to Low',
      outOfStock: 'Out of Stock', lowStock: (n) => `Only ${n} left`,
      addToBag: 'Add to Bag', notifyShort: 'Notify Me',
      emptyCat: 'New items are being prepared for this collection.',
      oosTitle: 'Out of stock — Get a restock email',
      restockBtn: 'Notify Me When In Stock',
      expandTag: (mode, states) => mode === 'all'
        ? 'International & Updates'
        : states.length === 1 ? `Outside ${states[0]}?`
        : states.length <= 3 ? `Outside ${states.join(', ')}?`
        : 'Outside our current states?',
      expandTitle: (mode) => mode === 'all' ? 'Get new drop & international alerts.' : 'Tell us where to ship next.',
      expandDesc: (mode) => mode === 'all'
        ? 'Leave your email for limited physical releases and future international shipping updates.'
        : 'Join the expansion list and we’ll let you know as soon as shipping opens in your state.',
      appCardEyebrow: 'APP EXCLUSIVE',
      appCardTitle: 'Stardust & Solmela Premium ($14.99/mo)',
      appCardDesc: 'This web shop offers physical merchandise only. To top up Stardust, unlock tomorrow’s reading, ask Ora unlimited questions, or subscribe to Premium, open the Solmela iOS App.',
      appCardCta: 'Download for iOS →'
    },
    pdp: {
      variant: 'Edition',
      inStock: (n) => `${n} in stock`,
      rowShipping: 'Shipping',
      rowDelivery: 'Delivery',
      rowReturns: 'Returns',
      detailsLink: 'Details',
      prop65Title: 'Safety & Material Notice',
      finalSale: 'All sales are final. No refunds or exchanges once shipped.'
    },
    cart: {
      title: (n) => `Shopping Bag (${n})`,
      empty: 'Your bag is empty.',
      freeRemain: (amt) => `Add ${amt} more from standard items for free shipping`,
      freeUnlocked: 'Free standard shipping unlocked',
      allFree: 'This order ships free',
      customShipNote: (amt) => `Includes ${amt} dedicated item shipping`,
      remove: 'Remove',
      subtotal: 'Subtotal',
      free: 'FREE',
      checkoutBtn: 'Checkout →',
      trackBtn: 'Track Order →',
      trackHint: 'Already ordered?'
    },
    checkout: {
      back: '← Back to Shop',
      guestPill: 'Guest Checkout',
      title: 'Contact & Shipping',
      sub: (regionText, isRestricted) => isRestricted
        ? `Currently eligible for ${regionText}.`
        : `Ships to ${regionText}.`,
      email: 'Email', name: 'Full Name', line1: 'Street Address', city: 'City', state: 'State', zip: 'ZIP Code',
      blockedTitle: (st) => `Shipping isn’t available for ${st} yet.`,
      blockedBody: (regionText, bySku) => bySku
        ? `One or more items in your bag only ship to ${regionText}. Remove them or leave your email for expansion updates.`
        : `Orders currently ship to ${regionText}. Leave your email to hear when we expand to your state.`,
      notifyState: (st) => `Notify me when ${st} opens`,
      switchAllowed: (st) => `Use ${st} address`,
      eligible: (st, eta, carriers) => `${st} address eligible · Est. ${eta} via ${carriers}.`,
      payTitle: 'Payment',
      payMethods: 'Card · Apple Pay',
      paySecure: 'Encrypted checkout · USD',
      payNote: 'Physical goods only. Stardust & Premium ($14.99/mo) are offered exclusively in the Solmela iOS App.',
      payBtn: (amt) => `Pay ${amt}`,
      payDisabled: (st) => `Unavailable for ${st}`,
      summaryTitle: 'Order Summary',
      salesTax: 'Estimated Sales Tax',
      total: 'Total (USD)',
      confirmedPill: 'Order Confirmed',
      thankYou: (name) => `Thank you, ${name}`,
      confirmedSub: (id) => `We’ve received order ${id} and sent a confirmation email.`,
      shipTo: 'Ship to',
      trackBtn: 'Track Order',
      continueBtn: 'Continue Shopping'
    },
    track: {
      title: 'Track Your Order',
      desc: 'Enter your order number and email to check fulfillment and delivery status.',
      orderNo: 'Order Number',
      email: 'Email',
      btn: 'Look Up',
      notFound: 'No matching order found. Please check your order number and email.',
      cancelBtn: 'Cancel Before Shipment',
      returnBtn: 'Request Return',
      total: 'Total',
      statuses: {
        paid: 'Confirmed', ready_to_ship: 'Preparing Shipment', label_error: 'Address Verification',
        shipped: 'Shipped', delivered: 'Delivered', delivery_issue: 'Delivery Exception',
        return_requested: 'Return Requested', cancelled: 'Cancelled & Refunded',
        refunded: 'Refunded', disputed: 'Under Review'
      }
    },
    subPages: {
      comicEyebrow: 'SOLMELA COMIC',
      comicTitle: 'Star Stories, Illustrated',
      comicDesc: 'Short visual tales exploring how the fourteen main stars move through work, rest, and relationships. New episodes launch alongside the App.',
      eventsEyebrow: 'EVENTS',
      eventsTitle: 'Seasonal Gatherings & Drops',
      eventsDesc: 'No live events scheduled right now. Follow Solmela in the iOS App for upcoming seasonal readings and limited physical releases.',
      aboutEyebrow: 'ABOUT SOLMELA',
      aboutTitle: 'Quiet clarity from an ancient chart.',
      aboutDesc: 'Solmela pairs classical Eastern astrology (Ziwei Doushu) with modern illustration, conversational guidance from Ora, and thoughtful physical objects designed for everyday reflection.'
    },
    footer: {
      line: 'Physical goods only on web. Stardust & Premium ($14.99/mo) are exclusively in the Solmela iOS App.',
      shipping: 'Shipping', returns: 'Returns', privacy: 'Privacy', contact: 'Contact', track: 'Track Order', app: 'iOS App'
    },

    ux: {
      search: 'Search objects', searchLabel: 'Search products', inStockOnly: 'In stock only', clearSearch: 'Clear search', results: (n) => `${n} ${n === 1 ? 'object' : 'objects'}`, noResults: 'No objects match your search.', noResultsHint: 'Try another keyword or clear the filters.',
      selectVariant: 'Select edition', quickAdded: 'Added to your bag', addedKeepBrowsing: 'Added. You can keep browsing or choose another edition.', quantity: 'Quantity', share: 'Share', copied: 'Link copied', copyOrder: 'Copy order number', copyTracking: 'Copy tracking number', orderItems: 'Items in this order', confirmationSent: 'Order confirmation', confirmationSentTo: (email) => `Confirmation details are associated with ${email}.`, recoverOrder: 'Your order is saved in this browser session, so refreshing this page will not lose it.',
      unavailableItems: 'Unavailable for this address', unavailableNamed: (names,state) => `${names} cannot be shipped to ${state}. Remove unavailable items to continue.`, removeUnavailable: 'Remove unavailable items', removeItem: 'Remove', removedUnavailable: 'Unavailable items removed. Totals have been updated.',
      card: 'Card', applePay: 'Apple Pay', applePayUnavailable: 'Apple Pay is available only on supported devices with a connected payment provider.', demoPayment: 'Preview payment form · No real charge is made.', cardCvc: 'CVC', cardCvcPh: '123', payError: 'Please review the highlighted payment details.',
      errZipFormat: 'Enter a valid 5-digit US ZIP code.', errZipState: 'This ZIP code does not match the selected state.', errCard: 'Enter a valid card number.', errExpiry: 'Use a valid expiry date in MM / YY format.', errExpired: 'This card has expired.', errCvc: 'Enter the 3 or 4-digit security code.', errEmail: 'Enter a valid email address.', errName: 'Enter the recipient name.', errAddress: 'Enter a complete street address and city.',
      notifyEmail: 'Email for the opening notice', notifyEmailHint: 'Enter your email here; no need to scroll back to checkout.', notifySuccess: (state) => `You are on the ${state} opening notice list.`,
      shippingTo: 'Shipping to', deliveredItems: 'Order summary', cancelTitle: 'Cancel this order?', cancelBody: 'This releases the reserved items and records a full refund. This action cannot be undone.', confirmCancel: 'Yes, cancel order', keepOrder: 'Keep order', returnTitle: 'Request a return', returnReason: 'Reason', reasonDamaged: 'Arrived damaged', reasonWrong: 'Wrong item received', reasonNotDescribed: 'Not as described', reasonOther: 'Other', returnDetail: 'Details (optional)', returnDetailPh: 'Tell us what happened so support can help.', submitReturn: 'Submit return request', returnNext: 'Support will review your request and email return instructions within 1–2 business days. Please keep the item and packaging; do not mail it back before receiving instructions.', finalSaleApplied: 'This order is not eligible for return under the current final-sale policy.', policyLink: 'View policy', requestFailed: 'This request cannot be completed for the current order status.', cancelDone: 'Order cancelled and inventory released.', returnDone: 'Return request submitted. Next steps are shown below.'
    },
    compliance: {
      shippingTitle: 'Shipping Information',
      shippingBody: (regionText, free, flat, hasFree, eta, carriers, extraNote) => {
        const ratePart = hasFree
          ? `Orders over ${free} (from standard-shipping items) ship free; otherwise a ${flat} standard rate applies.`
          : `A ${flat} standard shipping rate applies to standard items.`;
        const base = `Physical orders currently ship to ${regionText} via ${carriers} (${eta} after dispatch). ${ratePart} Individual items marked as free shipping or with dedicated fragile rates follow their product-page rules.`;
        return extraNote ? `${base}\n\n${extraNote}` : base;
      },
      returnsTitle: 'Returns & Refunds',
      returnsFinal: 'All sales are final. No refunds or exchanges once shipped.',
      returnsStd: (base) => `${base} Items damaged in transit qualify for replacement or a full refund.`,
      privacyTitle: 'Privacy Policy',
      privacyBody: 'We collect only the email and shipping details needed to fulfill your order and deliver tracking updates. We never sell personal information. Where applicable, residents may request access or deletion at any time.',
      contactTitle: 'Contact Us',
      contactBody: 'For physical orders, email support@solmela.com with your order number (we reply within 1–2 business days). For Stardust, chart questions, Ora, or your $14.99/mo Premium subscription, please open the Solmela iOS App.'
    },
    toasts: {
      added: 'Added to Bag',
      waitlistOk: 'You’re on the list.',
      restockOk: 'Restock alert saved.',
      stateSaved: (st) => `We’ll notify you when ${st} opens.`,
      orderPlaced: (id) => `Order ${id} confirmed.`,
      cancelled: 'Order cancelled and refunded.',
      returnReq: 'Return request submitted.',
      invalidEmail: 'Please enter a valid email address.',
      errUnavailable: 'This item is currently unavailable.',
      errOos: 'This item is currently out of stock.',
      errLimit: (n) => `Only ${n} available in stock.`
    },
    admin: {
      brand: 'Solmela Commerce',
      sub: 'Operations Console',
      openSite: 'Open Customer Site ↗',
      nav: { overview: 'Overview', products: 'Products', orders: 'Orders', shipping: 'Shipping & Rules', waitlist: 'Waitlist', settings: 'Store Mode & Emails' },
      modeLabel: 'Shop Status',
      modeSoon: 'Waiting to Open',
      modeLive: 'Open (Live)',
      ovTitle: 'Operations Overview',
      newProd: '+ New Product',
      kpiSales: 'Net Sales (USD)',
      kpiFulfill: 'To Fulfill',
      kpiSkus: 'Active SKUs',
      kpiWaitlist: 'Waitlist Leads',
      recentOrders: 'Recent Orders',
      demandByState: 'Expansion Demand by State',
      viewAll: 'View all',
      prodTitle: 'Products & Listings',
      colProd: 'Product / SKU', colCat: 'Category', colPrice: 'Price', colWeight: 'Weight', colStock: 'Available', colStatus: 'Status', colAct: 'Actions',
      active: 'Active', draft: 'Draft', publish: 'Publish', unpublish: 'Unpublish', edit: 'Edit',
      ordTitle: 'Orders & After-Sales',
      filterAll: 'All', filterPaid: 'Paid', filterReady: 'Ready', filterShipped: 'Shipped', filterDelivered: 'Delivered', filterEx: 'Exceptions',
      shipTitle: 'Shipping Zones, Rates & Policies',
      zoneTitle: 'Allowed Shipping Regions',
      zoneDesc: 'Choose selected states or open shipping across all U.S. states. Storefront badges, cart rules, and checkout adapt automatically.',
      ratesTitle: 'Global Rates, ETA & Policy Text',
      flatRate: 'Global Flat Rate (USD)', freeOver: 'Free Shipping Over (USD, 0 = off)',
      lineLabel: 'Checkout Shipping Line Name',
      lineHint: 'Keep labeled as "Shipping". Combining "Handling" may trigger a CA shipping tax alert when CA is enabled.',
      handlingWarn: (v) => `Tax Alert: Combining "Handling" into "${v}" may make the entire shipping fee taxable in California. Keep it listed separately as "Shipping".`,
      handlingOk: 'Shipping is listed separately (ensure charged rate does not exceed actual carrier cost).',
      labelTool: 'Label Provider Preset', saveBtn: 'Save Template',
      taxControls: 'Checkout Tax & Customer Notices',
      taxShip: 'Tax Shipping Fee', taxShipSub: 'Enable if flat rate exceeds actual postage cost',
      prop65: 'Safety & Material Notice', prop65Sub: 'Show a subtle collapsible note on flagged product detail pages',
      finalSale: 'All Sales Final Policy', finalSaleSub: 'Display no-return notice clearly before checkout',
      wlTitle: 'Waitlist & State Demand',
      exportCsv: 'Export CSV',
      setTitle: 'Store Mode & Email Templates',
      resetBtn: 'Reset Initial Data',
      modeCardTitle: 'Customer Shop Availability',
      modeCardSub: 'When set to Waiting to Open, visitors entering Shop from the main site see the opening waitlist.',
      statuses: {
        paid: 'Paid', ready_to_ship: 'Ready to Ship', label_error: 'Label Error',
        shipped: 'Shipped', delivered: 'Delivered', delivery_issue: 'Issue',
        return_requested: 'Return Req', cancelled: 'Cancelled', refunded: 'Refunded', disputed: 'Disputed'
      }
    }
  },
  zh: {
    nav: {
      app: 'APP 下载', horoscope: '运势', comic: '漫画',
      events: '活动', about: '关于', shop: '商城', more: '更多',
      bag: '购物袋', track: '订单查询'
    },
    home: {
      eyebrow: '十二月 · 月度运势',
      title: '十二月',
      desc: '本月重心落在官禄宫，你的工作、口碑与长期积累正在走向台前。夫妻宫太阳照拂，稳步投入更容易获得回应；财帛宫略有波动，放缓节奏、量力而行会更从容。',
      readMore: '前往 APP 查看',
      enterShop: '进入实物商城',
      decadeTitle: '2027–2037',
      decadeDesc: '十二宫宛如十二座微缩世界。在 Solmela iOS App 中阅读你的完整命盘，并在网页商城探索源自同一宇宙的实体器物。',
      card1Tag: 'iOS 应用',
      card1Title: '随身命盘与每日指引',
      card1Desc: '今日运势、今日四化、133 张可收集星曜卡牌、Ora AI 对话，以及属于你的个人星球庭院。',
      card1Btn: '下载 iOS 版',
      card2Tag: '网页商城',
      card2Title: '实体周边好物',
      card2Desc: '小批量星曜卡组、亚麻手账、香氛蜡烛与黄铜书签——仅在网页端发售。',
      card2Btn: '进入商城',
      card3Tag: 'App 专享',
      card3Title: '星尘与高级会员',
      card3Desc: '星尘充值与 Solmela 高级会员（$14.99/月）仅限 iOS App 内购买，用于解锁明日解读、无限次 Ora 对话与合盘。',
      card3Btn: '了解详情'
    },
    appPage: {
      eyebrow: 'SOLMELA iOS 应用',
      title: '把你的星空装进口袋。',
      desc: '每天查看当下节奏，收集 133 张星曜与宫位插画卡，向 Ora 询问感情、工作与状态，还能走进好友的动态星球庭院。',
      dlSmall: '前往下载',
      dlBig: 'App Store',
      androidNote: '现已支持 iOS · Android 版本敬请期待。',
      qrTitle: '扫码前往 App Store',
      qrHint: '星尘充值与高级会员订阅仅在 iOS App 内完成。',
      exclusiveTitle: '仅在 iOS App 内提供',
      ex1Tag: '星尘',
      ex1Title: '应用内能量货币',
      ex1Desc: '每天阅读「今天」、抽卡或对话 Ora 均可免费获得星尘；如需提前解锁明日解读，也可在 App 内补充星尘。',
      ex2Tag: '$14.99 / 月',
      ex2Title: 'Solmela 高级会员',
      ex2Desc: '享受无限次向 Ora 提问、每次未来预测免费解锁、以及全部合盘模式权益，通过 Apple 安全订阅。',
      ex3Tag: '133 张图鉴',
      ex3Title: '星曜卡库与星球',
      ex3Desc: '通过金色浑天仪旋转 3D 收藏地球，拜访好友星球，参与每周星穹竞技场排名。',
      backShop: '浏览网页实物商城 →'
    },
    shop: {
      announce: (regionText, freeOver, flat, hasFree) => hasFree
        ? `满 ${freeOver} 免运费 · 当前配送范围：${regionText}`
        : `标准运费 ${flat} · 当前配送范围：${regionText}`,
      policyLink: '配送说明',
      soonBadge: (regionBadge) => regionBadge ? `即将开业 · ${regionBadge}` : '即将开业 · 全美配送',
      soonTitle: '实物商城即将开启。',
      soonDesc: '我们正在打磨源自 Solmela 宇宙的小批量星曜卡组、手账与日常器物。留下邮箱获取抢先开售通知，也欢迎告知你所在的州，帮助我们规划后续开放地区。',
      emailPh: 'name@email.com',
      notifyBtn: '开业提醒我',
      expandBtn: '通知我',
      soonAppBanner: '想购买星尘或 Solmela 高级会员（$14.99/月）？',
      soonAppSub: '数字星尘与会员订阅仅在 Solmela iOS App 内提供。',
      soonAppBtn: '前往下载 iOS App',
      heroEyebrow: 'SOLMELA 商城 · 实物周边',
      heroTitle: '陪伴日常片刻的星象器物。',
      heroDesc: '灵感源自十二宫与星曜图鉴的实体卡组、亚麻手账、香氛蜡烛与黄铜书签，支持美元支付（银行卡 / Apple Pay）。',
      shopCta: '浏览全部商品',
      getAppCta: '下载 iOS App',
      scrollCue: '下滑浏览商品',
      catalogEyebrow: '精选实物系列',
      all: '全部', decks: '卡组', mascots: '萌宠周边', lifestyle: '生活方式', sets: '礼盒套装',
      itemsCount: (n) => `共 ${n} 件`,
      sortFeatured: '默认推荐', sortLow: '价格从低到高', sortHigh: '价格从高到低',
      outOfStock: '暂时缺货', lowStock: (n) => `仅剩 ${n} 件`,
      addToBag: '加入购物袋', notifyShort: '到货提醒',
      emptyCat: '该分类商品正在筹备上架中。',
      oosTitle: '暂时缺货 — 登记到货提醒',
      restockBtn: '有库存通知我',
      expandTag: (mode, states) => mode === 'all'
        ? '国际配送与新品'
        : states.length === 1 ? `不在 ${states[0]}？`
        : states.length <= 3 ? `不在 ${states.join('、')}？`
        : '不在当前已开放地区？',
      expandTitle: (mode) => mode === 'all' ? '获取新品发售与国际配送通知。' : '告诉我们下一个想开放的州。',
      expandDesc: (mode) => mode === 'all'
        ? '留下邮箱，第一时间获取限定周边上新与后续国际配送动态。'
        : '登记所在州与邮箱，当地配送开放后我们将第一时间通知你。',
      appCardEyebrow: 'APP 专享',
      appCardTitle: '星尘充值与 Solmela 高级会员（$14.99/月）',
      appCardDesc: '本网页商城仅售实物周边。如需购买星尘、解锁明日解读、无限次向 Ora 提问或订阅高级会员，请打开 Solmela iOS App。',
      appCardCta: '前往下载 iOS App →'
    },
    pdp: {
      variant: '版本规格',
      inStock: (n) => `现货 ${n} 件`,
      rowShipping: '运费',
      rowDelivery: '配送',
      rowReturns: '退换',
      detailsLink: '详情',
      prop65Title: '安全与材质说明',
      finalSale: '订单发出后概不退换。'
    },
    cart: {
      title: (n) => `购物袋（${n}）`,
      empty: '你的购物袋还是空的。',
      freeRemain: (amt) => `标准运费商品再买 ${amt} 即可免运费`,
      freeUnlocked: '已解锁标准商品免运费',
      allFree: '本单享免运费',
      customShipNote: (amt) => `含独立运费商品 ${amt}`,
      remove: '移除',
      subtotal: '商品小计',
      free: '免运费',
      checkoutBtn: '去结账 →',
      trackBtn: '订单查询 →',
      trackHint: '已下单？'
    },
    checkout: {
      back: '← 返回商城',
      guestPill: '游客结账 · 无需登录',
      title: '联系与收货信息',
      sub: (regionText, isRestricted) => isRestricted
        ? `当前可配送范围：${regionText}。`
        : `配送范围：${regionText}。`,
      email: '电子邮箱', name: '收件人姓名', line1: '街道地址', city: '城市', state: '州 / 地区', zip: '邮编',
      blockedTitle: (st) => `暂不支持配送至 ${st}。`,
      blockedBody: (regionText, bySku) => bySku
        ? `购物袋中存在仅限 ${regionText} 配送的商品。请移除相关商品，或登记邮箱等待地区开放。`
        : `目前仅开放 ${regionText} 地址下单。留下邮箱，当地开放后我们会第一时间通知你。`,
      notifyState: (st) => `${st} 开放时通知我`,
      switchAllowed: (st) => `改填 ${st} 地址`,
      eligible: (st, eta, carriers) => `${st} 地址可配送 · 预计通过 ${carriers} 在 ${eta} 内送达。`,
      payTitle: '支付方式',
      payMethods: '银行卡 · Apple Pay',
      paySecure: '加密结算 · 美元 USD',
      payNote: '仅售实物商品；星尘充值与高级会员（$14.99/月）仅在 Solmela iOS App 内提供。',
      payBtn: (amt) => `支付 ${amt}`,
      payDisabled: (st) => `${st} 暂不支持下单`,
      summaryTitle: '订单摘要',
      salesTax: '预估销售税',
      total: '应付总额（USD）',
      confirmedPill: '订单已确认',
      thankYou: (name) => `感谢你的支持，${name}`,
      confirmedSub: (id) => `我们已收到订单 ${id}，并已发送确认邮件。`,
      shipTo: '收货地',
      trackBtn: '查看物流状态',
      continueBtn: '继续逛逛'
    },
    track: {
      title: '订单查询',
      desc: '输入订单号与下单邮箱，实时查看配货与物流进度。',
      orderNo: '订单号',
      email: '下单邮箱',
      btn: '查询订单',
      notFound: '未找到匹配订单，请核对订单号与邮箱后重试。',
      cancelBtn: '发货前取消订单',
      returnBtn: '申请退货',
      total: '实付金额',
      statuses: {
        paid: '已确认', ready_to_ship: '配货打包中', label_error: '地址待核对',
        shipped: '已发货', delivered: '已签收', delivery_issue: '配送异常',
        return_requested: '退货申请中', cancelled: '已取消并退款',
        refunded: '已退款', disputed: '核查中'
      }
    },
    subPages: {
      comicEyebrow: 'SOLMELA 漫画',
      comicTitle: '星曜故事集',
      comicDesc: '以插画短篇描绘十四主星在工作、休息与关系中的相处方式。更多章节将随 App 同步更新。',
      eventsEyebrow: '活动',
      eventsTitle: '节令企划与限定发售',
      eventsDesc: '当前暂无进行中的线下或线上活动。欢迎前往 iOS App 关注后续节令解读与限量周边发布。',
      aboutEyebrow: '关于 SOLMELA',
      aboutTitle: '古老命盘里的当代清朗。',
      aboutDesc: 'Solmela 将紫微斗数的结构感与现代插画、Ora 对话引导以及实体日常器物结合，陪你温和而清晰地认识自己。'
    },
    footer: {
      line: '网页端仅售实物周边；星尘充值与高级会员（$14.99/月）仅在 Solmela iOS App 内提供。',
      shipping: '配送说明', returns: '退换政策', privacy: '隐私政策', contact: '联系我们', track: '订单查询', app: 'iOS App'
    },

    ux: {
      search: '搜索器物、材质或编号', searchLabel: '搜索商品', inStockOnly: '仅看有货', clearSearch: '清除搜索', results: (n) => `共 ${n} 件器物`, noResults: '没有找到匹配的器物', noResultsHint: '试试其他关键词，或清除搜索与筛选条件。',
      selectVariant: '选择规格', quickAdded: '已加入购物袋', addedKeepBrowsing: '已加入购物袋，可继续浏览或选择其他规格。', quantity: '数量', share: '分享', copied: '商品链接已复制', copyOrder: '复制订单号', copyTracking: '复制物流单号', orderItems: '本单商品', confirmationSent: '订单确认信息', confirmationSentTo: (email) => `订单确认信息关联至 ${email}。`, recoverOrder: '订单已保存在当前浏览器会话中，刷新本页也不会丢失。',
      unavailableItems: '部分商品无法寄到该地址', unavailableNamed: (names,state) => `${names} 暂不可配送至 ${state}。移除后可继续结算其余商品。`, removeUnavailable: '移除不可配送商品', removeItem: '移除', removedUnavailable: '已移除不可配送商品，订单金额已更新。',
      card: '银行卡', applePay: 'Apple Pay', applePayUnavailable: 'Apple Pay 仅在支持的设备且接入支付服务后可用。', demoPayment: '演示支付表单 · 不会发生真实扣款。', cardCvc: '安全码', cardCvcPh: '123', payError: '请检查标出的支付信息。',
      errZipFormat: '请输入有效的 5 位美国邮编。', errZipState: '邮编与所选州不匹配，请核对。', errCard: '请输入有效的银行卡号。', errExpiry: '请按 MM / YY 输入有效有效期。', errExpired: '该银行卡已过期。', errCvc: '请输入 3 或 4 位安全码。', errEmail: '请输入有效的邮箱地址。', errName: '请输入收件人姓名。', errAddress: '请填写完整街道地址与城市。',
      notifyEmail: '接收开放通知的邮箱', notifyEmailHint: '可在这里直接填写邮箱，无需返回上方结账表单。', notifySuccess: (state) => `已登记 ${state} 开放通知。`,
      shippingTo: '收货地址', deliveredItems: '订单商品', cancelTitle: '确认取消这笔订单？', cancelBody: '取消后将释放预留库存，并记录全额退款；此操作无法撤销。', confirmCancel: '确认取消订单', keepOrder: '保留订单', returnTitle: '申请退货', returnReason: '退货原因', reasonDamaged: '收到时已破损', reasonWrong: '收到错误商品', reasonNotDescribed: '与商品描述不符', reasonOther: '其他原因', returnDetail: '补充说明（选填）', returnDetailPh: '请描述具体情况，便于客服处理。', submitReturn: '提交退货申请', returnNext: '客服将在 1–2 个工作日内审核并通过邮件发送寄回指引。请保留商品与包装，收到指引前请勿自行寄回。', finalSaleApplied: '根据当前最终销售政策，此订单不支持退货。', policyLink: '查看政策', requestFailed: '当前订单状态无法完成此操作。', cancelDone: '订单已取消，库存已释放。', returnDone: '退货申请已提交，后续指引见下方说明。'
    },
    compliance: {
      shippingTitle: '配送说明',
      shippingBody: (regionText, free, flat, hasFree, eta, carriers, extraNote) => {
        const ratePart = hasFree
          ? `参与标准运费的商品满 ${free} 免运费，否则收取 ${flat} 标准运费。`
          : `参与标准运费的商品统一收取 ${flat} 标准运费。`;
        const base = `当前实物订单配送范围：${regionText}，由 ${carriers} 承运（发出后预计 ${eta} 内送达）。${ratePart}标明单品免邮或独立运费的商品按各自详情页规则计算。`;
        return extraNote ? `${base}\n\n${extraNote}` : base;
      },
      returnsTitle: '退换货政策',
      returnsFinal: '订单发出后概不退换，如需协助请联系客服并提供订单号。',
      returnsStd: (base) => `${base} 如在运输途中发生破损，可联系客服补发或全额退款。`,
      privacyTitle: '隐私政策',
      privacyBody: '我们仅收集完成订单与寄送物流通知所需的邮箱及收货信息，绝不出售个人信息。适用地区居民可随时申请查询或删除个人数据。',
      contactTitle: '联系我们',
      contactBody: '实物订单咨询请发送邮件至 support@solmela.com 并附上订单号（我们会在 1–2 个工作日内回复）。有关星尘余额、命盘解读、Ora 或 $14.99/月高级会员，请打开 Solmela iOS App。'
    },
    toasts: {
      added: '已加入购物袋',
      waitlistOk: '登记成功，开放后会第一时间通知你。',
      restockOk: '已登记到货提醒。',
      stateSaved: (st) => `已记录 ${st} 开放通知。`,
      orderPlaced: (id) => `订单 ${id} 已确认。`,
      cancelled: '订单已取消并原路退款。',
      returnReq: '退货申请已提交。',
      invalidEmail: '请输入有效的电子邮箱。',
      errUnavailable: '该商品暂不可购买。',
      errOos: '该商品暂时缺货。',
      errLimit: (n) => `当前库存仅剩 ${n} 件。`
    },
    admin: {
      brand: 'Solmela 商城后台',
      sub: '内部运营控制台',
      openSite: '打开前台网站 ↗',
      nav: { overview: '总览看板', products: '商品与上架', orders: '订单与售后', shipping: '物流与配送规则', waitlist: '预约与扩州', settings: '营业开关与邮件' },
      modeLabel: '前台商城状态',
      modeSoon: '等待营业',
      modeLive: '正常营业',
      ovTitle: '运营总览',
      newProd: '+ 新建商品',
      kpiSales: '净成交额（美元）',
      kpiFulfill: '待履约订单',
      kpiSkus: '在架 SKU',
      kpiWaitlist: '预约与扩州线索',
      recentOrders: '最新订单',
      demandByState: '各州扩州需求热度',
      viewAll: '查看全部',
      prodTitle: '商品管理与上下架',
      colProd: '商品 / SKU', colCat: '分类', colPrice: '售价', colWeight: '重量', colStock: '可用库存', colStatus: '状态', colAct: '操作',
      active: '已上架', draft: '草稿', publish: '上架', unpublish: '下架', edit: '编辑',
      ordTitle: '订单履约与售后退款',
      filterAll: '全部', filterPaid: '待配货', filterReady: '待打单', filterShipped: '已发货', filterDelivered: '已签收', filterEx: '异常/售后',
      shipTitle: '配送范围、运费规则与说明',
      zoneTitle: '可配送地区设置',
      zoneDesc: '支持限定单州、多州或切换为全美不限地区。前台角标、购物袋、结账与说明文案会同步更新。',
      ratesTitle: '全局运费、时效与政策文案',
      flatRate: '全局标准运费（USD）', freeOver: '全局包邮门槛（USD，0 为关闭）',
      lineLabel: '结账 / 发票运费行名称',
      lineHint: '建议单独填 "Shipping"；开启加州配送时若改为 "Shipping & Handling" 会触发整笔运费计税提醒。',
      handlingWarn: (v) => `计税提醒：将运费与 Handling 合并命名为“${v}”可能导致整笔运费在加州计税，建议保持单独列示为 "Shipping"。`,
      handlingOk: '运费已单独列示（请同时确保收取运费不高于实际承运商邮费成本）。',
      labelTool: '面单服务商模板', saveBtn: '保存模板',
      taxControls: '结账计税与售后提示',
      taxShip: '运费计入应税额', taxShipSub: '当固定运费高于实际邮费成本时开启',
      prop65: '商品安全与材质说明', prop65Sub: '在已勾选的商品详情页内以折叠栏低调展示',
      finalSale: '售出概不退换政策', finalSaleSub: '开启后在详情页与结账前明确提示不退换',
      wlTitle: '预约 / 扩州需求 / 到货提醒',
      exportCsv: '导出 CSV',
      setTitle: '营业开关与邮件模板',
      resetBtn: '重置初始数据',
      modeCardTitle: '前台商城营业开关',
      modeCardSub: '设为「等待营业」时，用户从主站点击 SHOP 将看到开业预告与预约登记页；设为「正常营业」即开放全部在架商品购买。',
      statuses: {
        paid: '待配货', ready_to_ship: '待打单', label_error: '地址异常',
        shipped: '已发货', delivered: '已签收', delivery_issue: '物流异常',
        return_requested: '申请退货', cancelled: '已取消', refunded: '已退款', disputed: '拒付冻结'
      }
    }
  }
};
