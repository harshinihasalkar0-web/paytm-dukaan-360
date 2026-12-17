import {
  AssessmentAnswers,
  InsurancePlan,
  MerchantProfile,
  MitigationChecklistItem,
  RiskCategory,
  ScanPreset,
} from '../types/dukaan'

export const RISK_CATEGORY_LABELS: Record<RiskCategory, string> = {
  fire: 'Fire & Smoke',
  electrical: 'Electrical Overload',
  theft: 'Theft & Burglary',
  inventory_damage: 'Inventory Damage',
  flooding: 'Monsoon & Flooding',
}

export const DEMO_MERCHANTS: MerchantProfile[] = [
  {
    id: 'merchant-dadar-kirana',
    paytmMid: 'PTM-MUM-482910',
    shopName: 'Shree Ganesh Kirana & General Store',
    ownerName: 'Rajesh Sawant',
    phoneMasked: '+91 98204 •••18',
    city: 'Mumbai',
    locality: 'Dadar West, Mumbai 400028',
    businessType: 'Kirana & Grocery',
    yearsInOperation: 9,
    shopAreaSqFt: 320,
    employeeCount: 3,
    dailyUpiVolumeInr: 28400,
    monthlyTurnoverInr: 852000,
    inventoryValueInr: 650000,
    equipmentValueInr: 185000,
    existingCoverages: [
      {
        id: 'cov-existing-1',
        policyName: 'Basic Shop Fire Cover (Legacy)',
        providerIllustrative: 'Illustrative General Insurer',
        coveredPerils: ['fire'],
        limitInr: 150000,
        renewalDate: '2027-02-14',
        status: 'Expiring Soon',
      },
    ],
    dailyPayments: [
      { day: 'Mon', upiInr: 24200, transactions: 138 },
      { day: 'Tue', upiInr: 26800, transactions: 151 },
      { day: 'Wed', upiInr: 25100, transactions: 144 },
      { day: 'Thu', upiInr: 27900, transactions: 159 },
      { day: 'Fri', upiInr: 31400, transactions: 176 },
      { day: 'Sat', upiInr: 35600, transactions: 204 },
      { day: 'Sun', upiInr: 27800, transactions: 162 },
    ],
  },
  {
    id: 'merchant-andheri-electronics',
    paytmMid: 'PTM-MUM-771042',
    shopName: 'Surya Mobile & Electronics Hub',
    ownerName: 'Imran Shaikh',
    phoneMasked: '+91 98192 •••45',
    city: 'Mumbai',
    locality: 'Andheri East, Mumbai 400069',
    businessType: 'Electronics & Mobile',
    yearsInOperation: 5,
    shopAreaSqFt: 280,
    employeeCount: 2,
    dailyUpiVolumeInr: 44500,
    monthlyTurnoverInr: 1335000,
    inventoryValueInr: 1150000,
    equipmentValueInr: 240000,
    existingCoverages: [],
    dailyPayments: [
      { day: 'Mon', upiInr: 38200, transactions: 42 },
      { day: 'Tue', upiInr: 41900, transactions: 49 },
      { day: 'Wed', upiInr: 39400, transactions: 45 },
      { day: 'Thu', upiInr: 45600, transactions: 53 },
      { day: 'Fri', upiInr: 48200, transactions: 58 },
      { day: 'Sat', upiInr: 56400, transactions: 69 },
      { day: 'Sun', upiInr: 41800, transactions: 47 },
    ],
  },
  {
    id: 'merchant-bandra-pharmacy',
    paytmMid: 'PTM-MUM-319855',
    shopName: 'Arogya Care Pharmacy & Surgical',
    ownerName: 'Meera Kulkarni',
    phoneMasked: '+91 97690 •••72',
    city: 'Mumbai',
    locality: 'Bandra West, Mumbai 400050',
    businessType: 'Pharmacy & Medical',
    yearsInOperation: 12,
    shopAreaSqFt: 360,
    employeeCount: 4,
    dailyUpiVolumeInr: 36200,
    monthlyTurnoverInr: 1086000,
    inventoryValueInr: 890000,
    equipmentValueInr: 310000,
    existingCoverages: [
      {
        id: 'cov-existing-2',
        policyName: 'Standard Fire & Burglary Cover',
        providerIllustrative: 'Illustrative General Insurer',
        coveredPerils: ['fire', 'theft'],
        limitInr: 400000,
        renewalDate: '2027-05-20',
        status: 'Active',
      },
    ],
    dailyPayments: [
      { day: 'Mon', upiInr: 35800, transactions: 112 },
      { day: 'Tue', upiInr: 37400, transactions: 119 },
      { day: 'Wed', upiInr: 34200, transactions: 108 },
      { day: 'Thu', upiInr: 36900, transactions: 116 },
      { day: 'Fri', upiInr: 38100, transactions: 124 },
      { day: 'Sat', upiInr: 39500, transactions: 131 },
      { day: 'Sun', upiInr: 31500, transactions: 98 },
    ],
  },
]

export const DEFAULT_ASSESSMENT_BY_MERCHANT: Record<string, AssessmentAnswers> = {
  'merchant-dadar-kirana': {
    wiringCondition: 'mixed_aged',
    fireExtinguisher: 'none',
    floorLevel: 'street_level_low',
    monsoonDrainage: 'occasional_waterlogging',
    storageElevation: 'direct_on_floor',
    securitySetup: 'basic_shutter_lock',
    flammableGoodsRatio: 'moderate',
    powerBackup: 'standard_inverter',
  },
  'merchant-andheri-electronics': {
    wiringCondition: 'exposed_overloaded',
    fireExtinguisher: 'expired_or_untrained',
    floorLevel: 'elevated_ground',
    monsoonDrainage: 'occasional_waterlogging',
    storageElevation: 'mixed_shelves',
    securitySetup: 'single_lock_no_cctv',
    flammableGoodsRatio: 'moderate',
    powerBackup: 'standard_inverter',
  },
  'merchant-bandra-pharmacy': {
    wiringCondition: 'modern_mcb',
    fireExtinguisher: 'serviced',
    floorLevel: 'elevated_ground',
    monsoonDrainage: 'good_drainage',
    storageElevation: 'pallets_above_6in',
    securitySetup: 'cctv_and_double_lock',
    flammableGoodsRatio: 'low',
    powerBackup: 'standard_inverter',
  },
}

export const SCAN_PRESETS: ScanPreset[] = [
  {
    id: 'preset-kirana-counter',
    label: 'Kirana Billing & Shelf Zone',
    zoneName: 'Main Counter & Overhead Wiring',
    shopContext: 'Dense FMCG shelving near main switchboard & billing counter',
    imageUrl: '/demo-shops/kirana-counter.jpg',
    fallbackTitle: 'Demo Zone 1 — Kirana Counter & Shelving',
    detectedSummary:
      'Simulated inspection identified high shelf density near an open electrical junction box, oil/packaged goods proximity, and no visible fire extinguisher near the counter.',
    risks: [
      {
        id: 'risk-elec-1',
        category: 'electrical',
        title: 'Multi-tap electrical junction near dry stock',
        severity: 'high',
        scoreImpact: 16,
        explanation:
          'Multiple appliances (refrigerator, POS/Soundbox, tube lights) sharing an exposed switchboard next to paper and plastic packaging increases short-circuit ignition risk.',
        mitigationAction: 'Install an MCB-protected surge strip and keep 1m clearance around switches.',
        hotspot: { xPercent: 72, yPercent: 24, label: 'Exposed switchboard', severity: 'high' },
      },
      {
        id: 'risk-fire-1',
        category: 'fire',
        title: 'Cooking oil & paper cartons stored adjacent to wiring',
        severity: 'high',
        scoreImpact: 14,
        explanation:
          'Edible oil tins and dry cardboard cartons act as fast fire accelerants if a spark occurs, and no ABC extinguisher is mounted within reach.',
        mitigationAction: 'Mount a 4 kg ABC dry-powder fire extinguisher near the entrance counter.',
        hotspot: { xPercent: 34, yPercent: 52, label: 'High fuel-load shelving', severity: 'high' },
      },
      {
        id: 'risk-inv-1',
        category: 'inventory_damage',
        title: 'Top-heavy unbraced shelving stack',
        severity: 'medium',
        scoreImpact: 8,
        explanation:
          'Tall stacks of jars and packets can topple during vibration or hurried restocking, causing breakage losses.',
        mitigationAction: 'Anchor wall racks and move heavy oil tins to lower reinforced shelves.',
        hotspot: { xPercent: 22, yPercent: 28, label: 'Unbraced upper rack', severity: 'medium' },
      },
    ],
  },
  {
    id: 'preset-storage-monsoon',
    label: 'Back Stockroom (Monsoon View)',
    zoneName: 'Rear Inventory & Floor Storage',
    shopContext: 'Cardboard stockroom boxes placed on ground-floor tiles',
    imageUrl: '/demo-shops/storage-monsoon.jpg',
    fallbackTitle: 'Demo Zone 2 — Rear Stockroom & Floor',
    detectedSummary:
      'Simulated inspection highlights cartons resting directly on ground-level tiles against a damp-prone wall, creating major Mumbai monsoon and spoilage exposure.',
    risks: [
      {
        id: 'risk-flood-1',
        category: 'flooding',
        title: 'Floor-level cardboard cartons vulnerable to waterlogging',
        severity: 'high',
        scoreImpact: 18,
        explanation:
          'Even 2–4 inches of monsoon street runoff entering the back room can soak lower cardboard cartons within minutes, ruining dry groceries and packaged goods.',
        mitigationAction: 'Elevate all floor stock on 6-inch waterproof plastic pallets.',
        hotspot: { xPercent: 45, yPercent: 74, label: 'Floor-level cartons', severity: 'high' },
      },
      {
        id: 'risk-inv-2',
        category: 'inventory_damage',
        title: 'Wall moisture & dampness near sealed stock',
        severity: 'medium',
        scoreImpact: 10,
        explanation:
          'Persistent humidity and wall seepage weaken carton bases and spoil perishable food or paper-packaged stock.',
        mitigationAction: 'Apply waterproof wall sealant and leave a 10 cm airflow gap from walls.',
        hotspot: { xPercent: 78, yPercent: 44, label: 'Damp wall contact', severity: 'medium' },
      },
      {
        id: 'risk-fire-2',
        category: 'fire',
        title: 'Narrow single-aisle stockroom egress',
        severity: 'low',
        scoreImpact: 5,
        explanation:
          'Stacked boxes narrow the walkway, slowing emergency access during smoke or water incidents.',
        mitigationAction: 'Keep a clear 90 cm center aisle to the rear exit.',
        hotspot: { xPercent: 52, yPercent: 52, label: 'Narrow walkway', severity: 'low' },
      },
    ],
  },
  {
    id: 'preset-electronics-shopfront',
    label: 'Street-Facing Shopfront',
    zoneName: 'Entrance Shutter & Display Counter',
    shopContext: 'Street-level display cabinet, rolling shutter, dusk visibility',
    imageUrl: '/demo-shops/electronics-shopfront.jpg',
    fallbackTitle: 'Demo Zone 3 — Street-Facing Shopfront',
    detectedSummary:
      'Simulated inspection flags high-value display inventory visible from the footpath, single center-lock shutter exposure, and street-step rainwater entry risk.',
    risks: [
      {
        id: 'risk-theft-1',
        category: 'theft',
        title: 'High-value display counter near single-shutter entrance',
        severity: 'high',
        scoreImpact: 17,
        explanation:
          'Compact electronics and cash counters placed right behind a glass front or single-lock shutter are primary targets for after-hours break-ins.',
        mitigationAction: 'Add dual side-anchor shutter locks and an outdoor motion CCTV camera.',
        hotspot: { xPercent: 46, yPercent: 58, label: 'Exposed glass display', severity: 'high' },
      },
      {
        id: 'risk-flood-2',
        category: 'flooding',
        title: 'Low threshold step adjacent to footpath drain',
        severity: 'medium',
        scoreImpact: 11,
        explanation:
          'Heavy high-tide rain can push water over a low entrance sill before sandbags or flood barriers are deployed.',
        mitigationAction: 'Install a removable 8-inch aluminum monsoon flood barrier at the shutter.',
        hotspot: { xPercent: 35, yPercent: 84, label: 'Low entrance sill', severity: 'medium' },
      },
      {
        id: 'risk-elec-2',
        category: 'electrical',
        title: 'Continuous display lighting & charging strip load',
        severity: 'medium',
        scoreImpact: 9,
        explanation:
          'Overnight signage transformers and multiple device chargers left plugged in raise thermal fault risk.',
        mitigationAction: 'Use an automated timer/main isolator switch for signage & demo chargers at closing.',
        hotspot: { xPercent: 68, yPercent: 25, label: 'Signage power feed', severity: 'medium' },
      },
    ],
  },
]

export const CUSTOM_HAZARD_TAGS: {
  id: string
  label: string
  category: RiskCategory
  severity: 'high' | 'medium'
  scoreImpact: number
  explanation: string
  mitigationAction: string
}[] = [
  {
    id: 'tag-exposed-wires',
    label: 'Exposed or tangled electrical wiring',
    category: 'electrical',
    severity: 'high',
    scoreImpact: 15,
    explanation:
      'Loose wiring or overloaded multi-plug extensions near stock are a leading cause of small-shop fires.',
    mitigationAction: 'Re-route wires in PVC conduits with an ELCB/MCB breaker.',
  },
  {
    id: 'tag-no-extinguisher',
    label: 'No fire extinguisher visible',
    category: 'fire',
    severity: 'high',
    scoreImpact: 14,
    explanation:
      'Without a working ABC extinguisher on site, minor sparks can escalate before fire services arrive.',
    mitigationAction: 'Mount a 4 kg ABC extinguisher near the billing counter.',
  },
  {
    id: 'tag-floor-stock',
    label: 'Stock stacked directly on floor',
    category: 'flooding',
    severity: 'high',
    scoreImpact: 16,
    explanation:
      'Ground-level boxes absorb stormwater or pipe leaks immediately during heavy Mumbai rains.',
    mitigationAction: 'Use 6-inch plastic pallets for all ground-floor cartons.',
  },
  {
    id: 'tag-weak-lock',
    label: 'Single shutter lock / no CCTV',
    category: 'theft',
    severity: 'medium',
    scoreImpact: 12,
    explanation:
      'Single center padlocks and unmonitored entry points raise overnight burglary vulnerability.',
    mitigationAction: 'Add side-shutter locks and cloud-backed CCTV.',
  },
  {
    id: 'tag-fragile-shelves',
    label: 'Dense / fragile inventory shelving',
    category: 'inventory_damage',
    severity: 'medium',
    scoreImpact: 9,
    explanation:
      'Crowded or unbraced racks increase accidental breakage and spoilage risk.',
    mitigationAction: 'Reinforce racks and keep heavy items on lower tiers.',
  },
]

export const BASE_MITIGATIONS: Omit<MitigationChecklistItem, 'completed'>[] = [
  {
    id: 'mit-extinguisher',
    title: 'Install a 4 kg ABC Fire Extinguisher near billing counter',
    category: 'fire',
    impactPoints: 8,
    estimatedCostBand: '₹1,200 – ₹1,800',
  },
  {
    id: 'mit-mcb-audit',
    title: 'Add MCB/ELCB surge protection & organize switchboard wiring',
    category: 'electrical',
    impactPoints: 9,
    estimatedCostBand: '₹1,500 – ₹3,000',
  },
  {
    id: 'mit-pallets',
    title: 'Elevate ground-floor inventory on 6-inch plastic pallets',
    category: 'flooding',
    impactPoints: 10,
    estimatedCostBand: '₹2,000 – ₹4,500',
  },
  {
    id: 'mit-shutter-cctv',
    title: 'Upgrade to dual side-shutter locks + night-vision CCTV',
    category: 'theft',
    impactPoints: 7,
    estimatedCostBand: '₹3,500 – ₹6,000',
  },
  {
    id: 'mit-rack-bracing',
    title: 'Anchor tall stock shelves & move heavy tins to bottom tier',
    category: 'inventory_damage',
    impactPoints: 5,
    estimatedCostBand: '₹500 – ₹1,200',
  },
]

export const ILLUSTRATIVE_PLANS: InsurancePlan[] = [
  {
    id: 'plan-essential-fire-stock',
    name: 'Dukaan Suraksha Essential',
    providerIllustrative: 'Illustrative MSME Partner Plan A',
    tagline: 'Core fire, short-circuit & basic stock protection for neighborhood shops',
    monthlyPremiumInr: 249,
    annualPremiumInr: 2890,
    coverageLimitInr: 500000,
    deductibleInr: 5000,
    waitingPeriodDays: 15,
    coveredPerils: ['fire', 'electrical', 'inventory_damage'],
    highlights: [
      'Covers shop contents, shelves & stock up to ₹5,00,000',
      'Includes electrical short-circuit & appliance surge damage',
      'Fast digital photo-assisted documentation (illustrative)',
    ],
    exclusions: [
      'Monsoon flooding / inundation not covered in base tier',
      'Unexplained inventory shrinkage or shoplifting excluded',
      'Cash kept outside locked safe above ₹25,000 excluded',
    ],
    whyItMatters:
      'Protects against the #1 catastrophic loss for small Indian shops—electrical fires that can wipe out months of stock in under 30 minutes.',
    targetBusinessTypes: ['Kirana & Grocery', 'Apparel & Footwear', 'Food & Beverage'],
  },
  {
    id: 'plan-monsoon-shield',
    name: 'Mumbai Monsoon & Stock Shield',
    providerIllustrative: 'Illustrative MSME Partner Plan B',
    tagline: 'Flood, waterlogging & perishable/packaged stock protection built for coastal cities',
    monthlyPremiumInr: 399,
    annualPremiumInr: 4590,
    coverageLimitInr: 800000,
    deductibleInr: 7500,
    waitingPeriodDays: 30,
    coveredPerils: ['flooding', 'inventory_damage', 'fire', 'electrical'],
    highlights: [
      'Covers monsoon inundation, drainage backflow & storm water damage',
      '₹8,00,000 combined cover for stock + store fixtures/fridges',
      'Includes cold-chain spoilage extension up to ₹75,000 (illustrative)',
    ],
    exclusions: [
      'Pre-existing roof seepage or gradual dampness without storm event',
      '30-day initial waiting period for flood claims after policy start',
      'Burglary or forced entry theft excluded in this module',
    ],
    whyItMatters:
      'Street-level Mumbai shops face sudden waterlogging every monsoon; one night of 4-inch water entry can destroy floor-stacked inventory.',
    targetBusinessTypes: ['Kirana & Grocery', 'Pharmacy & Medical', 'Food & Beverage'],
  },
  {
    id: 'plan-theft-electronics',
    name: 'High-Value Stock & Burglary Guard',
    providerIllustrative: 'Illustrative MSME Partner Plan C',
    tagline: 'Tailored for high-density counters, electronics, mobiles & pharmacy stock',
    monthlyPremiumInr: 479,
    annualPremiumInr: 5490,
    coverageLimitInr: 1000000,
    deductibleInr: 10000,
    waitingPeriodDays: 15,
    coveredPerils: ['theft', 'fire', 'electrical', 'inventory_damage'],
    highlights: [
      'Covers forced-entry burglary, glass-front damage & counter stock',
      '₹10,00,000 sum insured covering high-value compact inventory',
      'Cash-in-counter / safe protection up to ₹50,000 (illustrative)',
    ],
    exclusions: [
      'Theft without signs of forcible entry or when shop left unlocked',
      'Employee infidelity or unbilled credit losses',
      'Flooding / waterlogging requires add-on or 360 Pro plan',
    ],
    whyItMatters:
      'Electronics and pharmacy counters hold high value per square foot—replacing stolen display stock out-of-pocket can wipe out a year of profit.',
    targetBusinessTypes: ['Electronics & Mobile', 'Pharmacy & Medical', 'Apparel & Footwear'],
  },
  {
    id: 'plan-dukaan-360-pro',
    name: 'Paytm Dukaan 360 Comprehensive',
    providerIllustrative: 'Illustrative MSME Partner Bundle',
    tagline: 'All-in-one protection across fire, electrical, monsoon flood, theft & business downtime',
    monthlyPremiumInr: 599,
    annualPremiumInr: 6890,
    coverageLimitInr: 1200000,
    deductibleInr: 5000,
    waitingPeriodDays: 15,
    coveredPerils: ['fire', 'electrical', 'theft', 'inventory_damage', 'flooding'],
    highlights: [
      'All 5 core shop perils covered up to ₹12,00,000 combined limit',
      'Illustrative daily downtime support (₹2,500/day up to 10 days after insured damage)',
      'Covers POS terminals, refrigerators, CCTV & interior fit-outs',
    ],
    exclusions: [
      'Intentional damage, war, or regulatory seizure',
      'Gradual wear-and-tear or unmaintained roof leakage',
      'Claims above declared inventory value without updated stock log',
    ],
    whyItMatters:
      'Eliminates policy guesswork by closing every major shop gap in a single transparent plan—from short-circuits to monsoon floods and burglary.',
    targetBusinessTypes: [
      'Kirana & Grocery',
      'Electronics & Mobile',
      'Pharmacy & Medical',
      'Apparel & Footwear',
      'Food & Beverage',
    ],
  },
]
