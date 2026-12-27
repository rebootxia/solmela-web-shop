/* Catalog seed data, extensible locale registry, US 50 states + DC, and regional tax estimator */
window.SOLMELA_LOCALES = [
  { code: 'en', label: 'English', short: 'EN', isDefault: true },
  { code: 'zh', label: '简体中文', short: '中文', isDefault: false }
];

window.SOLMELA_EXTRA_LOCALES = [
  { code: 'zh-Hant', label: '繁體中文', short: '繁中' },
  { code: 'es', label: 'Español', short: 'ES' },
  { code: 'ja', label: '日本語', short: 'JA' },
  { code: 'ko', label: '한국어', short: 'KO' },
  { code: 'fr', label: 'Français', short: 'FR' }
];

window.SOLMELA_STATE_ZIP_PREFIXES={AL:[[350,369]],AK:[[995,999]],AZ:[[850,865]],AR:[[716,729]],CA:[[900,961]],CO:[[800,816]],CT:[[60,69]],DE:[[197,199]],DC:[[200,205]],FL:[[320,349]],GA:[[300,319]],HI:[[967,968]],ID:[[832,838]],IL:[[600,629]],IN:[[460,479]],IA:[[500,528]],KS:[[660,679]],KY:[[400,427]],LA:[[700,714]],ME:[[39,49]],MD:[[206,219]],MA:[[10,27]],MI:[[480,499]],MN:[[550,567]],MS:[[386,397]],MO:[[630,658]],MT:[[590,599]],NE:[[680,693]],NV:[[889,898]],NH:[[30,38]],NJ:[[70,89]],NM:[[870,884]],NY:[[100,149]],NC:[[270,289]],ND:[[580,588]],OH:[[430,458]],OK:[[730,749]],OR:[[970,979]],PA:[[150,196]],RI:[[28,29]],SC:[[290,299]],SD:[[570,577]],TN:[[370,385]],TX:[[750,799]],UT:[[840,847]],VT:[[50,59]],VA:[[201,246]],WA:[[980,994]],WV:[[247,268]],WI:[[530,549]],WY:[[820,831]]};

window.SOLMELA_CARRIERS = ['USPS', 'UPS', 'FedEx', 'DHL'];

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

window.STATE_TAX_RATES = {
  NY: 0.08, WA: 0.065, TX: 0.0625, AZ: 0.056, NV: 0.0685, CO: 0.029,
  FL: 0.06, IL: 0.0625, MA: 0.0625, NJ: 0.06625, PA: 0.06, GA: 0.04,
  NC: 0.0475, VA: 0.053, MD: 0.06, DC: 0.06, UT: 0.061, OH: 0.0575,
  MI: 0.06, MN: 0.06875, TN: 0.07
};
window.NO_SALES_TAX_STATES = ['OR', 'DE', 'MT', 'NH', 'AK'];

window.estimateTaxRate = function (stateCode, zip) {
  const st = String(stateCode || 'CA').toUpperCase();
  if (st === 'CA') return window.estimateCaTaxRate(zip);
  if (window.NO_SALES_TAX_STATES.includes(st)) return { rate: 0, label: `0% (${st} No Sales Tax)` };
  const rate = window.STATE_TAX_RATES[st];
  if (rate !== undefined) return { rate, label: `${(rate * 100).toFixed(2)}% (${st} Est.)` };
  return { rate: 0.06, label: `6.00% (${st} Est.)` };
};

window.SOLMELA_SAMPLE_ADDR = {
  CA: { city: 'San Francisco', zip: '94107' },
  NY: { city: 'New York', zip: '10001' },
  WA: { city: 'Seattle', zip: '98101' },
  OR: { city: 'Portland', zip: '97204' },
  TX: { city: 'Austin', zip: '78701' },
  AZ: { city: 'Phoenix', zip: '85004' },
  NV: { city: 'Las Vegas', zip: '89101' },
  CO: { city: 'Denver', zip: '80202' },
  FL: { city: 'Miami', zip: '33131' },
  IL: { city: 'Chicago', zip: '60601' }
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

window.SOLMELA_SEED = function () {
  const now = new Date();
  const isoAgo = (hrs) => new Date(now.getTime() - hrs * 3600 * 1000).toISOString();

  return {
    collections: [
      {
        key: 'home_hero',
        isSystem: true,
        name: { en: 'Primary Showcase', zh: '主推橱窗' },
        description: {
          en: 'Ordered product queue for the storefront hero area. Extra items stay queued as automatic backups when an earlier item is unpublished or removed.',
          zh: '商城首页主推区的有序商品队列。排在前面的商品若下架或移出，候补商品会自动顺延顶上。'
        },
        autoBackfill: true,
        productIds: ['prod_deck', 'prod_plush', 'prod_ora_lamp', 'prod_journal']
      },
      {
        key: 'home_bestsellers',
        isSystem: true,
        name: { en: 'Bestsellers', zh: '热销推荐' },
        description: {
          en: 'Ordered product queue for the storefront bestsellers showcase. Out-of-stock active items stay visible with a sold-out badge; unpublished drafts are automatically skipped.',
          zh: '商城首页热销区的有序商品队列。已上架但缺货的商品保留展示并标示缺货；未上架草稿自动跳过并由候补顺延。'
        },
        autoBackfill: false,
        productIds: ['prod_deck', 'prod_plush', 'prod_ora_lamp', 'prod_journal', 'prod_cloth', 'prod_fox', 'prod_pins', 'prod_candle']
      }
    ],
    settings: {
      enabledLocales: ['en', 'zh'],
      shippingRegionMode: 'selected', // 'selected' | 'all'
      allowedStates: ['CA'],
      carrierPreset: 'shippo',
      carriers: ['USPS', 'UPS'],
      flatShippingUsd: 5.95,
      freeShippingEnabled: true,
      freeShippingOverUsd: 75.00,
      dispatchDays: [2, 3],
      transitDays: [2, 5],
      shippingLineLabel: 'Shipping',
      originLabel: 'SOLMELA FULFILLMENT · LOS ANGELES, CA 90012',
      shippingTaxable: false,
      prop65Enabled: true,
      returnPolicyFinalSale: false,
      policyLocales: {
        en: {
          shippingAddendum: '',
          returnPolicy: 'Unopened physical goods may be returned within 30 days of delivery for a full refund.',
          safetyNotice: 'Safety & material notice (including CA Proposition 65 where applicable): Certain fragrance oils or pigments may expose you to chemicals known to the State of California to cause cancer or reproductive harm.'
        },
        zh: {
          shippingAddendum: '',
          returnPolicy: '未拆封的实物商品可在签收后 30 天内申请全额退款。',
          safetyNotice: '安全与材质提示（含适用的加州 65 号提案说明）：部分香氛精油或印刷颜料可能含有加州清单所列化学成分，请知悉后再下单。'
        }
      }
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
        dispatchMode: 'inherit',
        dispatchDays: [2, 3],
        shippingRule: 'inherit',
        customShippingUsd: 0,
        regionOverride: 'inherit',
        allowedStates: [],
        image: './assets/deck.jpg',
        variants: [
          { name: 'Obsidian Matte', nameZh: '曜石哑光版', delta: 0 },
          { name: 'Gilded Gold Edge', nameZh: '鎏金切边版', delta: 8 }
        ],
        description: 'Fifteen core star archetypes plus a companion guide booklet, housed in a matte obsidian keepsake box with gold-foil edges.',
        descriptionZh: '收录 14 主星与空宫守望者共 15 张核心星曜卡，附精装导读册，曜石哑光礼盒封装。',
        locales: {
          en: {
            title: 'Solmela Star Deck',
            description: 'Fifteen core star archetypes plus a companion guide booklet, housed in a matte obsidian keepsake box with gold-foil edges.',
            shippingNote: ''
          },
          zh: {
            title: 'Solmela 星曜实体卡组',
            description: '收录 14 主星与空宫守望者共 15 张核心星曜卡，附精装导读册，曜石哑光礼盒封装。',
            shippingNote: ''
          }
        }
      },
      {
        id: 'prod_plush',
        sku: 'SLM-MSC-001',
        title: 'Courtyard Spirit Plush',
        titleZh: '庭院白绒萌宠公仔',
        handle: 'courtyard-spirit-plush',
        category: 'Mascots',
        priceUsd: 42.00,
        weightOz: 11,
        dimensions: '9 × 6 × 5 in',
        onHand: 34,
        reserved: 0,
        status: 'active',
        prop65: false,
        dispatchMode: 'inherit',
        dispatchDays: [2, 3],
        shippingRule: 'inherit',
        customShippingUsd: 0,
        regionOverride: 'inherit',
        allowedStates: [],
        image: './assets/plush.svg',
        variants: [
          { name: 'Classic 9 in', nameZh: '经典 23cm 款', delta: 0 },
          { name: 'Desk Mini 5 in', nameZh: '桌面迷你 13cm 款', delta: -14 }
        ],
        description: 'The soft guardian from your Solmela personal courtyard. Ultra-plush ivory fleece with embroidered smiling eyes and an icy cyan forehead gem.',
        descriptionZh: '来自 Solmela 个人星球庭院的白色守护萌宠。亲肤长绒毛面料、刺绣笑眼与额间冰蓝星晶。',
        locales: {
          en: {
            title: 'Courtyard Spirit Plush',
            description: 'The soft guardian from your Solmela personal courtyard. Ultra-plush ivory fleece with embroidered smiling eyes and an icy cyan forehead gem.',
            shippingNote: ''
          },
          zh: {
            title: '庭院白绒萌宠公仔',
            description: '来自 Solmela 个人星球庭院的白色守护萌宠。亲肤长绒毛面料、刺绣笑眼与额间冰蓝星晶。',
            shippingNote: ''
          }
        }
      },
      {
        id: 'prod_ora_lamp',
        sku: 'SLM-MSC-002',
        title: 'Ora Crystal Desk Lamp',
        titleZh: 'Ora 紫裂晶石氛围灯',
        handle: 'ora-crystal-lamp',
        category: 'Mascots',
        priceUsd: 64.00,
        weightOz: 20,
        dimensions: '6.2 × 4.5 × 4.5 in',
        onHand: 18,
        reserved: 0,
        status: 'active',
        prop65: false,
        dispatchMode: 'custom',
        dispatchDays: [3, 4],
        shippingRule: 'custom_rate',
        customShippingUsd: 8.95,
        regionOverride: 'inherit',
        allowedStates: [],
        image: './assets/ora_lamp.svg',
        variants: [
          { name: 'Nebula Violet Glow', nameZh: '星云紫光版', delta: 0 },
          { name: 'Ice Cyan Edition', nameZh: '冰蓝星光版', delta: 0 }
        ],
        description: 'Inspired by Ora, your in-app AI guide. Matte teal-slate resin sculpture with warm dimmable fissure illumination and USB-C matte plinth.',
        descriptionZh: '灵感源于 App 内 AI 伴侣 Ora。哑光青岩树脂晶石造型，内嵌可调光裂纹灯带与 USB-C 底座。',
        locales: {
          en: {
            title: 'Ora Crystal Desk Lamp',
            description: 'Inspired by Ora, your in-app AI guide. Matte teal-slate resin sculpture with warm dimmable fissure illumination and USB-C matte plinth.',
            shippingNote: 'Double-boxed fragile packaging; ships at a dedicated flat rate.'
          },
          zh: {
            title: 'Ora 紫裂晶石氛围灯',
            description: '灵感源于 App 内 AI 伴侣 Ora。哑光青岩树脂晶石造型，内嵌可调光裂纹灯带与 USB-C 底座。',
            shippingNote: '易碎树脂器物采用双层防震包装，按件收取独立运费。'
          }
        }
      },
      {
        id: 'prod_journal',
        sku: 'SLM-LIF-001',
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
        dispatchMode: 'inherit',
        dispatchDays: [2, 3],
        shippingRule: 'inherit',
        customShippingUsd: 0,
        regionOverride: 'inherit',
        allowedStates: [],
        image: './assets/journal.jpg',
        variants: [
          { name: 'Midnight Charcoal', nameZh: '午夜炭灰', delta: 0 },
          { name: 'Deep Slate', nameZh: '深海岩灰', delta: 0 }
        ],
        description: 'Lay-flat linen hardcover journal with dated reflection prompts, lunar cycle markers, and 120gsm archival cream paper.',
        descriptionZh: '可平摊亚麻精装手账，内页结合日期随笔、月相节点与 120g 奶油书写纸。',
        locales: {
          en: {
            title: 'Celestial Linen Journal',
            description: 'Lay-flat linen hardcover journal with dated reflection prompts, lunar cycle markers, and 120gsm archival cream paper.',
            shippingNote: ''
          },
          zh: {
            title: '星象亚麻每日手账',
            description: '可平摊亚麻精装手账，内页结合日期随笔、月相节点与 120g 奶油书写纸。',
            shippingNote: ''
          }
        }
      },
      {
        id: 'prod_cloth',
        sku: 'SLM-DCK-002',
        title: 'Twelve Palaces Reading Cloth',
        titleZh: '十二宫星盘丝绸铺布',
        handle: 'twelve-palaces-cloth',
        category: 'Decks',
        priceUsd: 38.00,
        weightOz: 6,
        dimensions: '22 × 22 in (flat)',
        onHand: 3, // Low-stock badge showcase (Only 3 left / 仅剩 3 件)
        reserved: 0,
        status: 'active',
        prop65: false,
        dispatchMode: 'inherit',
        dispatchDays: [2, 3],
        shippingRule: 'inherit',
        customShippingUsd: 0,
        regionOverride: 'inherit',
        allowedStates: [],
        image: './assets/cloth.svg',
        variants: [
          { name: 'Obsidian & Gold', nameZh: '曜石鎏金', delta: 0 },
          { name: 'Midnight & Cyan', nameZh: '夜幕冰蓝', delta: 0 }
        ],
        description: 'Satin-weave matte reading mat screen-printed with the Solmela 12-palace radial dial and four-point cardinal stars for card spreads.',
        descriptionZh: '哑光缎面星盘抽卡铺布，印有 Solmela 十二宫星盘与四角星芒，适合桌面铺陈与日常抽卡。',
        locales: {
          en: {
            title: 'Twelve Palaces Reading Cloth',
            description: 'Satin-weave matte reading mat screen-printed with the Solmela 12-palace radial dial and four-point cardinal stars for card spreads.',
            shippingNote: ''
          },
          zh: {
            title: '十二宫星盘丝绸铺布',
            description: '哑光缎面星盘抽卡铺布，印有 Solmela 十二宫星盘与四角星芒，适合桌面铺陈与日常抽卡。',
            shippingNote: ''
          }
        }
      },
      {
        id: 'prod_fox',
        sku: 'SLM-MSC-003',
        title: 'Golden Fox Spirit Charm',
        titleZh: '星灵金狐钥匙挂件',
        handle: 'golden-fox-charm',
        category: 'Mascots',
        priceUsd: 26.00,
        weightOz: 4,
        dimensions: '3.2 × 1.8 in',
        onHand: 40,
        reserved: 0,
        status: 'active',
        prop65: false,
        dispatchMode: 'inherit',
        dispatchDays: [2, 3],
        shippingRule: 'inherit',
        customShippingUsd: 0,
        regionOverride: 'inherit',
        allowedStates: [],
        image: './assets/fox_charm.svg',
        variants: [
          { name: 'Brushed Gold', nameZh: '拉丝暖金', delta: 0 },
          { name: 'Antique Brass', nameZh: '复古黄铜', delta: 0 }
        ],
        description: 'Inspired by the glowing golden fox spirit companion in your courtyard. Solid zinc-alloy charm with enamel cyan star tag and key ring.',
        descriptionZh: '源自个人星球庭院中依偎相伴的金色狐灵。实心合金精铸配冰蓝星芒吊坠，可作钥匙扣或包挂。',
        locales: {
          en: {
            title: 'Golden Fox Spirit Charm',
            description: 'Inspired by the glowing golden fox spirit companion in your courtyard. Solid zinc-alloy charm with enamel cyan star tag and key ring.',
            shippingNote: ''
          },
          zh: {
            title: '星灵金狐钥匙挂件',
            description: '源自个人星球庭院中依偎相伴的金色狐灵。实心合金精铸配冰蓝星芒吊坠，可作钥匙扣或包挂。',
            shippingNote: ''
          }
        }
      },
      {
        id: 'prod_pins',
        sku: 'SLM-MSC-004',
        title: 'Mascot Enamel Pin Set',
        titleZh: '吉祥物珐琅徽章四件套',
        handle: 'mascot-enamel-pins',
        category: 'Mascots',
        priceUsd: 22.00,
        weightOz: 3,
        dimensions: '4 × 5 in backing card',
        onHand: 36,
        reserved: 0,
        status: 'active',
        prop65: false,
        dispatchMode: 'inherit',
        dispatchDays: [2, 3],
        shippingRule: 'inherit',
        customShippingUsd: 0,
        regionOverride: 'inherit',
        allowedStates: [],
        image: './assets/pins.svg',
        variants: [{ name: 'Collector 4-Pack', nameZh: '典藏 4 枚装', delta: 0 }],
        description: 'Hard-enamel gold-plated pins featuring the Courtyard Spirit, Ora crystal shard, golden armillary ring, and Solmela four-point star.',
        descriptionZh: '镀金烤漆硬珐琅徽章，一次集齐白绒萌宠、Ora 紫裂晶石、金色浑天仪与 Solmela 四角星芒。',
        locales: {
          en: {
            title: 'Mascot Enamel Pin Set',
            description: 'Hard-enamel gold-plated pins featuring the Courtyard Spirit, Ora crystal shard, golden armillary ring, and Solmela four-point star.',
            shippingNote: ''
          },
          zh: {
            title: '吉祥物珐琅徽章四件套',
            description: '镀金烤漆硬珐琅徽章，一次集齐白绒萌宠、Ora 紫裂晶石、金色浑天仪与 Solmela 四角星芒。',
            shippingNote: ''
          }
        }
      },
      {
        id: 'prod_candle',
        sku: 'SLM-LIF-002',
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
        dispatchMode: 'custom',
        dispatchDays: [3, 4],
        shippingRule: 'inherit',
        customShippingUsd: 0,
        regionOverride: 'selected', // Per-SKU region restriction badge showcase (CA Only / 仅限 CA)
        allowedStates: ['CA'],
        image: './assets/candle.svg',
        variants: [
          { name: '8 oz Smoked Glass', nameZh: '8 oz（约 227g）烟熏玻璃', delta: 0 },
          { name: '12 oz Reserve', nameZh: '12 oz（约 340g）珍藏大杯', delta: 16 }
        ],
        description: 'Small-batch soy wax candle scented with cedarwood, vetiver, and bergamot, poured into a translucent smoked glass vessel.',
        descriptionZh: '小批量灌注天然大豆蜡，雪松、岩兰草与佛手柑木质调，烟熏半透玻璃杯身。',
        locales: {
          en: {
            title: 'Cedar & Moon Soy Candle',
            description: 'Small-batch soy wax candle scented with cedarwood, vetiver, and bergamot, poured into a translucent smoked glass vessel.',
            shippingNote: 'Temperature-sensitive soy wax: ships locally within California Mon–Wed.'
          },
          zh: {
            title: '雪松月影大豆蜡烛',
            description: '小批量灌注天然大豆蜡，雪松、岩兰草与佛手柑木质调，烟熏半透玻璃杯身。',
            shippingNote: '天然大豆蜡对温度敏感，当前仅限加州本地寄送（周一至周三发出）。'
          }
        }
      },
      {
        id: 'prod_calendar',
        sku: 'SLM-LIF-003',
        title: '2027 Moon Wall Calendar',
        titleZh: '2027 月相流年挂历',
        handle: '2027-moon-wall-calendar',
        category: 'Lifestyle',
        priceUsd: 44.00,
        weightOz: 15,
        dimensions: '11 × 17 in',
        onHand: 25,
        reserved: 0,
        status: 'active',
        prop65: false,
        dispatchMode: 'inherit',
        dispatchDays: [2, 3],
        shippingRule: 'free', // Per-SKU Free Shipping badge showcase (Free Shipping / 免运费)
        customShippingUsd: 0,
        regionOverride: 'inherit',
        allowedStates: [],
        image: './assets/calendar.svg',
        variants: [
          { name: 'With Brass Hanger', nameZh: '含黄铜挂杆版', delta: 10 },
          { name: 'Print Only', nameZh: '纯海报版', delta: 0 }
        ],
        description: 'Archival matte wall calendar plotting all twelve 2027 lunar phases and seasonal energy markers—a quiet anchor for your workspace.',
        descriptionZh: '美术微喷哑光流年挂历，标示 2027 年十二个月相与关键节律节点，适合悬挂于书房或案头。',
        locales: {
          en: {
            title: '2027 Moon Wall Calendar',
            description: 'Archival matte wall calendar plotting all twelve 2027 lunar phases and seasonal energy markers—a quiet anchor for your workspace.',
            shippingNote: 'Ships flat in a rigid archival mailer at no shipping cost.'
          },
          zh: {
            title: '2027 月相流年挂历',
            description: '美术微喷哑光流年挂历，标示 2027 年十二个月相与关键节律节点，适合悬挂于书房或案头。',
            shippingNote: '采用硬质防折画筒平装寄送，享单品免运费。'
          }
        }
      },
      {
        id: 'prod_prints',
        sku: 'SLM-LIF-004',
        title: 'Word of the Day Print Set',
        titleZh: '「今日一词·节度」版画套组',
        handle: 'word-of-the-day-prints',
        category: 'Lifestyle',
        priceUsd: 32.00,
        weightOz: 8,
        dimensions: '8 × 10 in (Set of 2)',
        onHand: 4, // Dual-badge combo showcase: Low Stock (4 left) + Free Shipping
        reserved: 0,
        status: 'active',
        prop65: false,
        dispatchMode: 'inherit',
        dispatchDays: [2, 3],
        shippingRule: 'free',
        customShippingUsd: 0,
        regionOverride: 'inherit',
        allowedStates: [],
        image: './assets/prints.svg',
        variants: [{ name: 'Obsidian + Cream Pair', nameZh: '黑金与米白双联装', delta: 0 }],
        description: 'Pair of tactile letterpress prints celebrating Solmela’s Word of the Day ("Temperance") in obsidian foil and archival cotton paper.',
        descriptionZh: '源自 App「今日一词」的压凹版画双联装（主题「节度」：暗底烫金与米白棉纸各一张）。',
        locales: {
          en: {
            title: 'Word of the Day Print Set',
            description: 'Pair of tactile letterpress prints celebrating Solmela’s Word of the Day ("Temperance") in obsidian foil and archival cotton paper.',
            shippingNote: ''
          },
          zh: {
            title: '「今日一词·节度」版画套组',
            description: '源自 App「今日一词」的压凹版画双联装（主题「节度」：暗底烫金与米白棉纸各一张）。',
            shippingNote: ''
          }
        }
      },
      {
        id: 'prod_tote',
        sku: 'SLM-LIF-005',
        title: 'Star-Chart Canvas Tote',
        titleZh: '星图重磅帆布托特包',
        handle: 'star-chart-tote',
        category: 'Lifestyle',
        priceUsd: 28.00,
        weightOz: 9,
        dimensions: '15 × 16 × 3 in',
        onHand: 32,
        reserved: 0,
        status: 'active',
        prop65: false,
        dispatchMode: 'inherit',
        dispatchDays: [2, 3],
        shippingRule: 'inherit',
        customShippingUsd: 0,
        regionOverride: 'inherit',
        allowedStates: [],
        image: './assets/tote.svg',
        variants: [{ name: 'Charcoal 14 oz', nameZh: '炭灰 14 oz（重磅）', delta: 0 }],
        description: 'Heavyweight 14oz charcoal cotton canvas tote printed with Solmela’s minimalist cyan radial star chart. Sized for journals, laptops, and decks.',
        descriptionZh: '14 安士炭灰重磅纯棉帆布包，印有冰蓝几何星盘图案，轻松收纳手账、电脑与卡组。',
        locales: {
          en: {
            title: 'Star-Chart Canvas Tote',
            description: 'Heavyweight 14oz charcoal cotton canvas tote printed with Solmela’s minimalist cyan radial star chart. Sized for journals, laptops, and decks.',
            shippingNote: ''
          },
          zh: {
            title: '星图重磅帆布托特包',
            description: '14 安士炭灰重磅纯棉帆布包，印有冰蓝几何星盘图案，轻松收纳手账、电脑与卡组。',
            shippingNote: ''
          }
        }
      },
      {
        id: 'prod_bookmark',
        sku: 'SLM-LIF-006',
        title: 'Brass Armillary Bookmark',
        titleZh: '黄铜浑天仪书签',
        handle: 'brass-armillary-bookmark',
        category: 'Lifestyle',
        priceUsd: 24.00,
        weightOz: 3,
        dimensions: '4.5 × 1.8 × 0.2 in',
        onHand: 0, // Out-of-stock badge showcase (Out of Stock / 暂时缺货)
        reserved: 0,
        status: 'active',
        prop65: false,
        dispatchMode: 'inherit',
        dispatchDays: [2, 3],
        shippingRule: 'inherit',
        customShippingUsd: 0,
        regionOverride: 'inherit',
        allowedStates: [],
        image: './assets/bookmark.svg',
        variants: [{ name: 'Brushed Brass', nameZh: '拉丝黄铜', delta: 0 }],
        description: 'Precision-etched brushed brass bookmark inspired by the armillary sphere resting in your Solmela courtyard.',
        descriptionZh: '精密蚀刻拉丝黄铜书签，灵感来自 Solmela 个人星球庭院中的金色浑天仪。',
        locales: {
          en: {
            title: 'Brass Armillary Bookmark',
            description: 'Precision-etched brushed brass bookmark inspired by the armillary sphere resting in your Solmela courtyard.',
            shippingNote: ''
          },
          zh: {
            title: '黄铜浑天仪书签',
            description: '精密蚀刻拉丝黄铜书签，灵感来自 Solmela 个人星球庭院中的金色浑天仪。',
            shippingNote: ''
          }
        }
      },
      {
        id: 'prod_set',
        sku: 'SLM-SET-001',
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
        dispatchMode: 'custom',
        dispatchDays: [3, 5],
        shippingRule: 'free',
        customShippingUsd: 0,
        regionOverride: 'selected',
        allowedStates: ['CA', 'NY', 'WA'],
        image: './assets/deck.jpg',
        variants: [{ name: 'Collector Box', nameZh: '典藏礼盒', delta: 0 }],
        description: 'Curated gift box pairing the Star Deck, Linen Journal, and Cedar & Moon Candle for year-round reflection.',
        descriptionZh: '内含星曜实体卡组、亚麻每日手账与雪松月影蜡烛，适合作为年度心意礼盒。',
        locales: {
          en: {
            title: 'Complete Ritual Gift Set',
            description: 'Curated gift box pairing the Star Deck, Linen Journal, and Cedar & Moon Candle for year-round reflection.',
            shippingNote: 'Complimentary insured shipping to eligible launch states.'
          },
          zh: {
            title: '星象仪式礼盒套装',
            description: '内含星曜实体卡组、亚麻每日手账与雪松月影蜡烛，适合作为年度心意礼盒。',
            shippingNote: '享专属免运费与保价寄送。'
          }
        }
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
          { at: isoAgo(3), msg: 'Order confirmed' },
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
          { productId: 'prod_candle', sku: 'SLM-LIF-002', title: 'Cedar & Moon Soy Candle', variant: '8 oz Smoked Glass', qty: 1, unitPrice: 52.00, image: './assets/candle.svg' },
          { productId: 'prod_journal', sku: 'SLM-LIF-001', title: 'Celestial Linen Journal', variant: 'Midnight Charcoal', qty: 1, unitPrice: 36.00, image: './assets/journal.jpg' }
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
          { at: isoAgo(18), msg: 'Order confirmed · Free shipping applied' },
          { at: isoAgo(10), msg: 'Preparing shipment' }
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
          { at: isoAgo(52), msg: 'Order confirmed' },
          { at: isoAgo(28), msg: 'Shipped via USPS Ground Advantage' }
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
        items: [{ productId: 'prod_journal', sku: 'SLM-LIF-001', title: 'Celestial Linen Journal', variant: 'Deep Slate', qty: 1, unitPrice: 36.00, image: './assets/journal.jpg' }],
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
          { at: isoAgo(136), msg: 'Order confirmed' },
          { at: isoAgo(110), msg: 'Shipped via UPS Ground' },
          { at: isoAgo(48), msg: 'Delivered' }
        ],
        emails: [
          { type: 'Order Confirmed', at: isoAgo(136), to: 'noah.chen@example.com' },
          { type: 'Shipped + Tracking', at: isoAgo(110), to: 'noah.chen@example.com' }
        ]
      },
      {
        id: 'SLM-1037',
        createdAt: isoAgo(26),
        email: 'elena.brooks@example.com',
        isGuest: true,
        shippingAddress: { name: 'Elena Brooks', line1: '910 Capitol Mall', city: 'Sacramento', state: 'CA', zip: '95814', country: 'US' },
        items: [{ productId: 'prod_fox', sku: 'SLM-MSC-003', title: 'Star Fox Brass Keychain', variant: 'Brushed Gold', qty: 1, unitPrice: 26.00, image: './assets/fox_charm.svg' }],
        subtotal: 26.00,
        shippingFee: 5.95,
        shippingLabel: 'Shipping',
        taxRate: 0.0875,
        taxLabel: '8.75% (Sacramento)',
        taxAmount: 2.28,
        total: 34.23,
        paymentRef: 'pi_1037_ca',
        status: 'label_error',
        shipment: null,
        refunds: [],
        logs: [
          { at: isoAgo(26), msg: 'Order confirmed' },
          { at: isoAgo(22), msg: 'Preparing shipment' },
          { at: isoAgo(19), msg: 'Label error: carrier flagged missing unit/apt number' }
        ],
        emails: [{ type: 'Order Confirmed', at: isoAgo(26), to: 'elena.brooks@example.com' }]
      },
      {
        id: 'SLM-1036',
        createdAt: isoAgo(92),
        email: 'liam.patel@example.com',
        isGuest: true,
        shippingAddress: { name: 'Liam Patel', line1: '670 Spectrum Center Dr', city: 'Irvine', state: 'CA', zip: '92618', country: 'US' },
        items: [{ productId: 'prod_plush', sku: 'SLM-MSC-001', title: 'Courtyard Spirit Plush', variant: 'Classic 9 in', qty: 1, unitPrice: 42.00, image: './assets/plush.svg' }],
        subtotal: 42.00,
        shippingFee: 5.95,
        shippingLabel: 'Shipping',
        taxRate: 0.0775,
        taxLabel: '7.75% (Orange)',
        taxAmount: 3.26,
        total: 51.21,
        paymentRef: 'pi_1036_ca',
        status: 'delivery_issue',
        shipment: {
          carrier: 'USPS',
          service: 'Ground Advantage',
          labelCost: 5.38,
          trackingNo: '9400111899562849103618',
          shippedAt: isoAgo(74)
        },
        refunds: [],
        logs: [
          { at: isoAgo(92), msg: 'Order confirmed' },
          { at: isoAgo(74), msg: 'Shipped via USPS Ground Advantage' },
          { at: isoAgo(20), msg: 'Carrier reported delivery issue · Held at local post office' }
        ],
        emails: [
          { type: 'Order Confirmed', at: isoAgo(92), to: 'liam.patel@example.com' },
          { type: 'Shipped + Tracking', at: isoAgo(74), to: 'liam.patel@example.com' }
        ]
      },
      {
        id: 'SLM-1035',
        createdAt: isoAgo(168),
        email: 'hannah.kim@example.com',
        isGuest: true,
        shippingAddress: { name: 'Hannah Kim', line1: '1425 Ocean Ave, Apt 6C', city: 'Santa Monica', state: 'CA', zip: '90401', country: 'US' },
        items: [{ productId: 'prod_candle', sku: 'SLM-LIF-002', title: 'Cedar & Moon Soy Candle', variant: '8 oz Smoked Glass', qty: 1, unitPrice: 52.00, image: './assets/candle.svg' }],
        subtotal: 52.00,
        shippingFee: 5.95,
        shippingLabel: 'Shipping',
        taxRate: 0.095,
        taxLabel: '9.50% (Los Angeles)',
        taxAmount: 4.94,
        total: 62.89,
        paymentRef: 'pi_1035_ca',
        status: 'return_requested',
        shipment: {
          carrier: 'UPS',
          service: 'Ground',
          labelCost: 6.45,
          trackingNo: '1Z999AA10123451035',
          shippedAt: isoAgo(140),
          deliveredAt: isoAgo(64)
        },
        returnRequest: {
          reason: 'damaged',
          detail: 'Outer carton was dented and the smoked glass jar arrived with a hairline crack.',
          detailZh: '外箱有压痕，烟熏玻璃烛杯出现细微裂纹。',
          requestedAt: isoAgo(16),
          instructionsSent: true
        },
        refunds: [],
        logs: [
          { at: isoAgo(168), msg: 'Order confirmed' },
          { at: isoAgo(140), msg: 'Shipped via UPS Ground' },
          { at: isoAgo(64), msg: 'Delivered' },
          { at: isoAgo(16), msg: 'Return requested by customer · damaged' }
        ],
        emails: [
          { type: 'Order Confirmed', at: isoAgo(168), to: 'hannah.kim@example.com' },
          { type: 'Shipped + Tracking', at: isoAgo(140), to: 'hannah.kim@example.com' }
        ]
      },
      {
        id: 'SLM-1034',
        createdAt: isoAgo(195),
        email: 'ethan.rivera@example.com',
        isGuest: true,
        shippingAddress: { name: 'Ethan Rivera', line1: '1900 Broadway', city: 'Oakland', state: 'CA', zip: '94612', country: 'US' },
        items: [{ productId: 'prod_pins', sku: 'SLM-MSC-004', title: 'Mascot Enamel Pin Quartet', variant: 'Collector 4-Pack', qty: 1, unitPrice: 22.00, image: './assets/pins.svg' }],
        subtotal: 22.00,
        shippingFee: 5.95,
        shippingLabel: 'Shipping',
        taxRate: 0.1025,
        taxLabel: '10.25% (Alameda)',
        taxAmount: 2.26,
        total: 30.21,
        paymentRef: 'pi_1034_ca',
        status: 'cancelled',
        shipment: null,
        refunds: [
          { at: isoAgo(191), amount: 30.21, reason: 'Cancelled before shipment', restock: true, ref: 're_1034_cancel' }
        ],
        logs: [
          { at: isoAgo(195), msg: 'Order confirmed' },
          { at: isoAgo(191), msg: 'Cancelled & full refund issued ($30.21) · Stock restored' }
        ],
        emails: [
          { type: 'Order Confirmed', at: isoAgo(195), to: 'ethan.rivera@example.com' },
          { type: 'Refund Issued', at: isoAgo(191), to: 'ethan.rivera@example.com' }
        ]
      },
      {
        id: 'SLM-1033',
        createdAt: isoAgo(290),
        email: 'sofia.nguyen@example.com',
        isGuest: true,
        shippingAddress: { name: 'Sofia Nguyen', line1: '55 S Market St', city: 'San Jose', state: 'CA', zip: '95113', country: 'US' },
        items: [{ productId: 'prod_cloth', sku: 'SLM-DCK-002', title: 'Zodiac Astrolabe Silk Cloth', variant: 'Obsidian & Gold', qty: 1, unitPrice: 38.00, image: './assets/cloth.svg' }],
        subtotal: 38.00,
        shippingFee: 5.95,
        shippingLabel: 'Shipping',
        taxRate: 0.09125,
        taxLabel: '9.125% (Santa Clara)',
        taxAmount: 3.47,
        total: 47.42,
        paymentRef: 'pi_1033_ca',
        status: 'refunded',
        shipment: {
          carrier: 'USPS',
          service: 'Ground Advantage',
          labelCost: 4.96,
          trackingNo: '9400111899562849103309',
          shippedAt: isoAgo(264),
          deliveredAt: isoAgo(204)
        },
        returnRequest: {
          reason: 'not_as_described',
          detail: 'Wanted a slightly larger altar cloth size; returned unopened in original pouch.',
          detailZh: '希望铺布尺寸再大一号，原包装未拆封已寄回。',
          requestedAt: isoAgo(148),
          instructionsSent: true
        },
        refunds: [
          { at: isoAgo(80), amount: 47.42, reason: 'Return received & approved', restock: true, ref: 're_1033_ret' }
        ],
        logs: [
          { at: isoAgo(290), msg: 'Order confirmed' },
          { at: isoAgo(264), msg: 'Shipped via USPS Ground Advantage' },
          { at: isoAgo(204), msg: 'Delivered' },
          { at: isoAgo(148), msg: 'Return requested by customer · not_as_described' },
          { at: isoAgo(80), msg: 'Refund issued ($47.42) · Stock restored' }
        ],
        emails: [
          { type: 'Order Confirmed', at: isoAgo(290), to: 'sofia.nguyen@example.com' },
          { type: 'Shipped + Tracking', at: isoAgo(264), to: 'sofia.nguyen@example.com' },
          { type: 'Refund Issued', at: isoAgo(80), to: 'sofia.nguyen@example.com' }
        ]
      },
      {
        id: 'SLM-1032',
        createdAt: isoAgo(240),
        email: 'marcus.hall@example.com',
        isGuest: true,
        shippingAddress: { name: 'Marcus Hall', line1: '2150 Shattuck Ave', city: 'Berkeley', state: 'CA', zip: '94704', country: 'US' },
        items: [{ productId: 'prod_ora_lamp', sku: 'SLM-MSC-002', title: 'Ora Crystal Desk Lamp', variant: 'Nebula Violet Glow', qty: 1, unitPrice: 64.00, image: './assets/ora_lamp.svg' }],
        subtotal: 64.00,
        shippingFee: 8.95,
        shippingLabel: 'Shipping',
        taxRate: 0.1025,
        taxLabel: '10.25% (Alameda)',
        taxAmount: 6.56,
        total: 79.51,
        paymentRef: 'pi_1032_ca',
        status: 'disputed',
        shipment: {
          carrier: 'UPS',
          service: 'Ground',
          labelCost: 6.82,
          trackingNo: '1Z999AA10123451032',
          shippedAt: isoAgo(214),
          deliveredAt: isoAgo(154)
        },
        refunds: [],
        logs: [
          { at: isoAgo(240), msg: 'Order confirmed' },
          { at: isoAgo(214), msg: 'Shipped via UPS Ground' },
          { at: isoAgo(154), msg: 'Delivered' },
          { at: isoAgo(38), msg: 'Chargeback dispute opened · Funds on hold pending review' }
        ],
        emails: [
          { type: 'Order Confirmed', at: isoAgo(240), to: 'marcus.hall@example.com' },
          { type: 'Shipped + Tracking', at: isoAgo(214), to: 'marcus.hall@example.com' }
        ]
      }
    ],
    emailTemplates: [
      {
        id: 'order_confirmed',
        enabled: true,
        order: 1,
        name: { en: 'Order Confirmed', zh: '订单确认邮件' },
        trigger: { en: 'Sent automatically after payment succeeds', zh: '订单支付成功后自动触发' },
        vars: ['customer_name', 'order_no', 'total', 'shipping_fee', 'shipping_address'],
        subject: {
          en: 'Your Solmela order #{{order_no}} is confirmed',
          zh: '你的 Solmela 订单 #{{order_no}} 已确认'
        },
        body: {
          en: 'Hi {{customer_name}},\n\nThank you for your order. We have received #{{order_no}} ({{total}}, Shipping: {{shipping_fee}}) and are preparing it for dispatch to:\n{{shipping_address}}\n\nYou can look up your order status anytime using your order number and email on our Track Order page.\n\nWarmly,\nSolmela',
          zh: '{{customer_name}} 你好，\n\n感谢支持 Solmela。我们已收到你的订单 #{{order_no}}（实付 {{total}}，运费 {{shipping_fee}}），正在安排配货并准备寄往：\n{{shipping_address}}\n\n你随时可以在官网「订单查询」页输入订单号与下单邮箱查看进度。\n\nSolmela 团队'
        },
        updatedAt: null
      },
      {
        id: 'order_shipped',
        enabled: true,
        order: 2,
        name: { en: 'Shipped + Tracking', zh: '发货与物流通知' },
        trigger: { en: 'Sent when a shipping label is created', zh: '购买并生成物流面单后自动触发' },
        vars: ['customer_name', 'order_no', 'carrier', 'tracking_no', 'shipping_address', 'delivery_eta'],
        subject: {
          en: 'Your Solmela order #{{order_no}} is on the way',
          zh: '你的 Solmela 订单 #{{order_no}} 已发出'
        },
        body: {
          en: 'Hi {{customer_name}},\n\nGood news — order #{{order_no}} has shipped via {{carrier}}.\nTracking number: {{tracking_no}}\nDestination: {{shipping_address}}\n\nMost deliveries arrive within {{delivery_eta}} after dispatch.\n\nWarmly,\nSolmela',
          zh: '{{customer_name}} 你好，\n\n好消息，订单 #{{order_no}} 已通过 {{carrier}} 发出。\n物流单号：{{tracking_no}}\n收货地址：{{shipping_address}}\n\n预计发出后 {{delivery_eta}} 内送达，请留意签收。\n\nSolmela 团队'
        },
        updatedAt: null
      },
      {
        id: 'order_refunded',
        enabled: true,
        order: 3,
        name: { en: 'Cancelled / Refunded', zh: '取消与退款通知' },
        trigger: { en: 'Sent when an order is cancelled or refunded', zh: '订单取消或发起退款后自动触发' },
        vars: ['customer_name', 'order_no', 'refund_amount', 'refund_ref'],
        subject: {
          en: 'Refund issued for order #{{order_no}}',
          zh: '订单 #{{order_no}} 退款已发起'
        },
        body: {
          en: 'Hi {{customer_name}},\n\nWe have issued a refund of {{refund_amount}} for order #{{order_no}} (reference: {{refund_ref}}).\n\nDepending on your bank or card issuer, funds typically appear back on your original payment method within 5–10 business days.\n\nWarmly,\nSolmela',
          zh: '{{customer_name}} 你好，\n\n我们已为你的订单 #{{order_no}} 发起 {{refund_amount}} 原路退款（参考号：{{refund_ref}}）。\n\n具体到账时间取决于发卡行或支付机构处理速度，通常需 5–10 个工作日。\n\nSolmela 团队'
        },
        updatedAt: null
      }
    ],
    cart: [],
    nextOrderNum: 1042
  };
};
