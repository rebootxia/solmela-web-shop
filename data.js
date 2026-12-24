/* Catalog seed data, US 50 states, and CA district tax table */
window.SOLMELA_STATES = [
  ['CA','California'],['NY','New York'],['TX','Texas'],['WA','Washington'],['OR','Oregon'],
  ['AZ','Arizona'],['NV','Nevada'],['CO','Colorado'],['FL','Florida'],['IL','Illinois'],
  ['MA','Massachusetts'],['GA','Georgia'],['NC','North Carolina'],['VA','Virginia'],['PA','Pennsylvania'],
  ['OH','Ohio'],['MI','Michigan'],['NJ','New Jersey'],['MD','Maryland'],['MN','Minnesota'],
  ['UT','Utah'],['TN','Tennessee'],['MO','Missouri'],['WI','Wisconsin'],['IN','Indiana'],
  ['SC','South Carolina'],['AL','Alabama'],['LA','Louisiana'],['KY','Kentucky'],['OK','Oklahoma'],
  ['CT','Connecticut'],['IA','Iowa'],['MS','Mississippi'],['AR','Arkansas'],['KS','Kansas'],
  ['NM','New Mexico'],['NE','Nebraska'],['ID','Idaho'],['WV','West Virginia'],['HI','Hawaii'],
  ['NH','New Hampshire'],['ME','Maine'],['MT','Montana'],['RI','Rhode Island'],['DE','Delaware'],
  ['SD','South Dakota'],['ND','North Dakota'],['AK','Alaska'],['VT','Vermont'],['WY','Wyoming'],
  ['DC','District of Columbia']
];

window.estimateCaTaxRate = function (zip) {
  const z = String(zip || '').trim();
  if (z.startsWith('900') || z.startsWith('902') || z.startsWith('917')) return { rate: 0.095, label: '9.50% (Los Angeles)' };
  if (z.startsWith('941')) return { rate: 0.08625, label: '8.625% (San Francisco)' };
  if (z.startsWith('946') || z.startsWith('947')) return { rate: 0.1025, label: '10.25% (Alameda)' };
  if (z.startsWith('921')) return { rate: 0.0775, label: '7.75% (San Diego)' };
  if (z.startsWith('943') || z.startsWith('951')) return { rate: 0.09125, label: '9.125% (Santa Clara)' };
  return { rate: 0.0725, label: '7.25% (CA Base)' };
};

window.SVG_FALLBACK = function (label) {
  const safe = String(label || 'Solmela').replace(/[<>&"]/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
    <defs><radialGradient id="g" cx="50%" cy="42%" r="60%">
      <stop offset="0%" stop-color="#22303c"/><stop offset="100%" stop-color="#14151a"/>
    </radialGradient></defs>
    <rect width="600" height="600" fill="url(#g)"/>
    <path d="M300 180 L322 278 L420 300 L322 322 L300 420 L278 322 L180 300 L278 278 Z" fill="none" stroke="#8ce0f0" stroke-width="2.5"/>
    <text x="300" y="500" fill="#9aa2b1" font-family="sans-serif" font-size="22" text-anchor="middle">${safe}</text>
  </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
};

window.ART_PRESETS = [
  { id: 'deck', label: 'Star Deck', src: './assets/deck.jpg' },
  { id: 'journal', label: 'Linen Journal', src: './assets/journal.jpg' },
  { id: 'candle', label: 'Eclipse Candle', src: './assets/candle.svg' },
  { id: 'bookmark', label: 'Armillary Bookmark', src: './assets/bookmark.svg' }
];

window.SOLMELA_SEED = function () {
  const now = new Date();
  const isoAgo = (hrs) => new Date(now.getTime() - hrs * 3600 * 1000).toISOString();

  return {
    settings: {
      storefrontMode: 'coming_soon', // Default opens Waiting-to-Open state, switched to 'live' from admin.html!
      allowedStates: ['CA'],
      carrierPreset: 'shippo',
      flatShippingUsd: 5.95,
      freeShippingOverUsd: 75.00,
      shippingLineLabel: 'Shipping',
      shippingTaxable: false,
      prop65Enabled: true,
      returnPolicyShort: {
        en: 'Unopened physical goods may be returned within 30 days of delivery for a full refund.',
        zh: '未拆封的实物商品可在签收后 30 天内申请全额退款。'
      },
      returnPolicyFinalSale: false
    },
    products: [
      {
        id: 'prod_deck',
        sku: 'SLM-DCK-001',
        title: 'Solmela Star Deck',
        titleZh: 'Solmela 星曜实体卡组',
        handle: 'solmela-star-deck',
        category: 'Decks',
        priceUsd: 48.00,
        weightOz: 12,
        dimensions: '5 × 3.2 × 1.4 in',
        onHand: 28,
        reserved: 2,
        status: 'active',
        prop65: false,
        leadTime: { en: 'Ships in 2–3 business days', zh: '下单后 2–3 个工作日内发货' },
        image: './assets/deck.jpg',
        variants: [
          { name: 'Obsidian Matte', nameZh: '曜石哑光版', delta: 0 },
          { name: 'Gilded Gold Edge', nameZh: '鎏金切边版', delta: 8 }
        ],
        description: 'Fifteen core star archetypes plus a companion guide booklet, housed in a matte obsidian keepsake box with gold-foil edges.',
        descriptionZh: '收录 14 主星与空宫守望者共 15 张核心星曜卡，附精装导读册，曜石哑光礼盒封装。'
      },
      {
        id: 'prod_journal',
        sku: 'SLM-JRN-002',
        title: 'Celestial Linen Journal',
        titleZh: '星象亚麻每日手账',
        handle: 'celestial-linen-journal',
        category: 'Lifestyle',
        priceUsd: 36.00,
        weightOz: 14,
        dimensions: '8.3 × 5.8 × 0.8 in',
        onHand: 22,
        reserved: 1,
        status: 'active',
        prop65: false,
        leadTime: { en: 'Ships in 2–3 business days', zh: '下单后 2–3 个工作日内发货' },
        image: './assets/journal.jpg',
        variants: [
          { name: 'Midnight Charcoal', nameZh: '午夜炭灰', delta: 0 },
          { name: 'Deep Slate', nameZh: '深海岩灰', delta: 0 }
        ],
        description: 'Lay-flat linen hardcover journal with dated reflection prompts, lunar cycle markers, and 120gsm archival cream paper.',
        descriptionZh: '可平摊亚麻精装手账，内页结合日期随笔、月相节点与 120g 奶油书写纸。'
      },
      {
        id: 'prod_candle',
        sku: 'SLM-CND-003',
        title: 'Cedar & Moon Soy Candle',
        titleZh: '雪松月影大豆蜡烛',
        handle: 'cedar-moon-candle',
        category: 'Lifestyle',
        priceUsd: 52.00,
        weightOz: 16,
        dimensions: '3.6 × 3.6 × 4.2 in',
        onHand: 16,
        reserved: 1,
        status: 'active',
        prop65: true,
        leadTime: { en: 'Ships in 3–4 business days', zh: '下单后 3–4 个工作日内发货' },
        image: './assets/candle.svg',
        variants: [
          { name: '8 oz Smoked Glass', nameZh: '8 oz 烟熏玻璃', delta: 0 },
          { name: '12 oz Reserve', nameZh: '12 oz 珍藏大杯', delta: 16 }
        ],
        description: 'Small-batch soy wax candle scented with cedarwood, vetiver, and bergamot, poured into a translucent smoked glass vessel.',
        descriptionZh: '小批量灌注天然大豆蜡，雪松、岩兰草与佛手柑木质调，烟熏半透玻璃杯身。'
      },
      {
        id: 'prod_bookmark',
        sku: 'SLM-BMK-004',
        title: 'Brass Armillary Bookmark',
        titleZh: '黄铜浑天仪书签',
        handle: 'brass-armillary-bookmark',
        category: 'Lifestyle',
        priceUsd: 24.00,
        weightOz: 3,
        dimensions: '4.5 × 1.8 × 0.2 in',
        onHand: 0,
        reserved: 0,
        status: 'active',
        prop65: false,
        leadTime: { en: 'Restocking soon', zh: '即将补货' },
        image: './assets/bookmark.svg',
        variants: [{ name: 'Brushed Brass', nameZh: '拉丝黄铜', delta: 0 }],
        description: 'Precision-etched brushed brass bookmark inspired by the armillary sphere resting in your Solmela courtyard.',
        descriptionZh: '精密蚀刻拉丝黄铜书签，灵感来自 Solmela 个人星球庭院中的金色浑天仪。'
      },
      {
        id: 'prod_set',
        sku: 'SLM-SET-005',
        title: 'Complete Ritual Gift Set',
        titleZh: '星象仪式礼盒套装',
        handle: 'complete-ritual-set',
        category: 'Sets',
        priceUsd: 118.00,
        weightOz: 38,
        dimensions: '10 × 8 × 4.5 in',
        onHand: 12,
        reserved: 0,
        status: 'draft',
        prop65: true,
        leadTime: { en: 'Ships in 3–5 business days', zh: '下单后 3–5 个工作日内发货' },
        image: './assets/deck.jpg',
        variants: [{ name: 'Collector Box', nameZh: '典藏礼盒', delta: 0 }],
        description: 'Curated gift box pairing the Star Deck, Linen Journal, and Cedar & Moon Candle for year-round reflection.',
        descriptionZh: '内含星曜实体卡组、亚麻每日手账与雪松月影蜡烛，适合作为年度心意礼盒。'
      }
    ],
    orders: [
      {
        id: 'SLM-1041',
        createdAt: isoAgo(3),
        email: 'maya.lin@example.com',
        isGuest: true,
        shippingAddress: { name: 'Maya Lin', line1: '742 Brannan St, Apt 4B', city: 'San Francisco', state: 'CA', zip: '94107', country: 'US' },
        items: [{ productId: 'prod_deck', sku: 'SLM-DCK-001', title: 'Solmela Star Deck', variant: 'Obsidian Matte', qty: 1, unitPrice: 48.00, image: './assets/deck.jpg' }],
        subtotal: 48.00,
        shippingFee: 5.95,
        shippingLabel: 'Shipping',
        taxRate: 0.08625,
        taxLabel: '8.625% (San Francisco)',
        taxAmount: 4.14,
        total: 58.09,
        paymentRef: 'pi_1041_ca',
        status: 'paid',
        shipment: null,
        refunds: [],
        logs: [
          { at: isoAgo(3), msg: 'Order placed — CA address verified' },
          { at: isoAgo(3), msg: 'Payment confirmed · Confirmation email sent' }
        ],
        emails: [{ type: 'Order Confirmed', at: isoAgo(3), to: 'maya.lin@example.com' }]
      },
      {
        id: 'SLM-1040',
        createdAt: isoAgo(18),
        email: 'devon.ortiz@example.com',
        isGuest: true,
        shippingAddress: { name: 'Devon Ortiz', line1: '1150 S Figueroa St', city: 'Los Angeles', state: 'CA', zip: '90015', country: 'US' },
        items: [
          { productId: 'prod_candle', sku: 'SLM-CND-003', title: 'Cedar & Moon Soy Candle', variant: '8 oz Smoked Glass', qty: 1, unitPrice: 52.00, image: './assets/candle.svg' },
          { productId: 'prod_journal', sku: 'SLM-JRN-002', title: 'Celestial Linen Journal', variant: 'Midnight Charcoal', qty: 1, unitPrice: 36.00, image: './assets/journal.jpg' }
        ],
        subtotal: 88.00,
        shippingFee: 0.00,
        shippingLabel: 'Shipping',
        taxRate: 0.095,
        taxLabel: '9.50% (Los Angeles)',
        taxAmount: 8.36,
        total: 96.36,
        paymentRef: 'pi_1040_ca',
        status: 'ready_to_ship',
        shipment: null,
        refunds: [],
        logs: [
          { at: isoAgo(18), msg: 'Order placed — Qualified for Free Shipping ($75+)' },
          { at: isoAgo(10), msg: 'Marked Ready to Ship' }
        ],
        emails: [{ type: 'Order Confirmed', at: isoAgo(18), to: 'devon.ortiz@example.com' }]
      },
      {
        id: 'SLM-1039',
        createdAt: isoAgo(52),
        email: 'chloe.park@example.com',
        isGuest: true,
        shippingAddress: { name: 'Chloe Park', line1: '401 B St, Suite 210', city: 'San Diego', state: 'CA', zip: '92101', country: 'US' },
        items: [{ productId: 'prod_deck', sku: 'SLM-DCK-001', title: 'Solmela Star Deck', variant: 'Gilded Gold Edge', qty: 1, unitPrice: 56.00, image: './assets/deck.jpg' }],
        subtotal: 56.00,
        shippingFee: 5.95,
        shippingLabel: 'Shipping',
        taxRate: 0.0775,
        taxLabel: '7.75% (San Diego)',
        taxAmount: 4.34,
        total: 66.29,
        paymentRef: 'pi_1039_ca',
        status: 'shipped',
        shipment: {
          carrier: 'USPS',
          service: 'Ground Advantage',
          labelCost: 5.42,
          trackingNo: '9400111899562849103942',
          shippedAt: isoAgo(28)
        },
        refunds: [],
        logs: [
          { at: isoAgo(52), msg: 'Order placed & paid' },
          { at: isoAgo(28), msg: 'USPS Ground Advantage shipped · Tracking emailed' }
        ],
        emails: [
          { type: 'Order Confirmed', at: isoAgo(52), to: 'chloe.park@example.com' },
          { type: 'Shipped + Tracking', at: isoAgo(28), to: 'chloe.park@example.com' }
        ]
      },
      {
        id: 'SLM-1038',
        createdAt: isoAgo(136),
        email: 'noah.chen@example.com',
        isGuest: true,
        shippingAddress: { name: 'Noah Chen', line1: '260 University Ave', city: 'Palo Alto', state: 'CA', zip: '94301', country: 'US' },
        items: [{ productId: 'prod_journal', sku: 'SLM-JRN-002', title: 'Celestial Linen Journal', variant: 'Deep Slate', qty: 1, unitPrice: 36.00, image: './assets/journal.jpg' }],
        subtotal: 36.00,
        shippingFee: 5.95,
        shippingLabel: 'Shipping',
        taxRate: 0.09125,
        taxLabel: '9.125% (Santa Clara)',
        taxAmount: 3.29,
        total: 45.24,
        paymentRef: 'pi_1038_ca',
        status: 'delivered',
        shipment: {
          carrier: 'UPS',
          service: 'Ground',
          labelCost: 6.18,
          trackingNo: '1Z999AA10123456784',
          shippedAt: isoAgo(110),
          deliveredAt: isoAgo(48)
        },
        refunds: [],
        logs: [
          { at: isoAgo(136), msg: 'Order placed & paid' },
          { at: isoAgo(110), msg: 'UPS Ground label created' },
          { at: isoAgo(48), msg: 'Delivered' }
        ],
        emails: [
          { type: 'Order Confirmed', at: isoAgo(136), to: 'noah.chen@example.com' },
          { type: 'Shipped + Tracking', at: isoAgo(110), to: 'noah.chen@example.com' }
        ]
      }
    ],
    waitlist: [
      { id: 'wl_1', email: 'sara.kim@example.com', state: 'CA', source: 'restock', note: 'Brass Armillary Bookmark', createdAt: isoAgo(12) },
      { id: 'wl_2', email: 'alex.r@example.com', state: 'NY', source: 'out_of_state', note: 'Checkout waitlist', createdAt: isoAgo(24) },
      { id: 'wl_3', email: 'jordan.w@example.com', state: 'NY', source: 'coming_soon', note: 'Opening alert', createdAt: isoAgo(38) },
      { id: 'wl_4', email: 'hannah.t@example.com', state: 'WA', source: 'out_of_state', note: 'Checkout waitlist', createdAt: isoAgo(46) },
      { id: 'wl_5', email: 'lucas.m@example.com', state: 'TX', source: 'coming_soon', note: 'Opening alert', createdAt: isoAgo(64) },
      { id: 'wl_6', email: 'priya.n@example.com', state: 'CA', source: 'coming_soon', note: 'Opening alert', createdAt: isoAgo(72) }
    ],
    cart: [],
    nextOrderNum: 1042
  };
};
