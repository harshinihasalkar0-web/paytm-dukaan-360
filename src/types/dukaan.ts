export type NavTab =
  | 'dashboard'
  | 'scan'
  | 'assessment'
  | 'recommendations'
  | 'enrollment'
  | 'protection'

export type RiskCategory =
  | 'fire'
  | 'electrical'
  | 'theft'
  | 'inventory_damage'
  | 'flooding'

export type RiskSeverity = 'high' | 'medium' | 'low'

export type BusinessType =
  | 'Kirana & Grocery'
  | 'Electronics & Mobile'
  | 'Pharmacy & Medical'
  | 'Apparel & Footwear'
  | 'Food & Beverage'

export interface ExistingCoverage {
  id: string
  policyName: string
  providerIllustrative: string
  coveredPerils: RiskCategory[]
  limitInr: number
  renewalDate: string
  status: 'Active' | 'Expiring Soon'
}

export interface DailyPaymentPoint {
  day: string
  upiInr: number
  transactions: number
}

export interface MerchantProfile {
  id: string
  paytmMid: string
  shopName: string
  ownerName: string
  phoneMasked: string
  city: string
  locality: string
  businessType: BusinessType
  yearsInOperation: number
  shopAreaSqFt: number
  employeeCount: number
  dailyUpiVolumeInr: number
  monthlyTurnoverInr: number
  inventoryValueInr: number
  equipmentValueInr: number
  existingCoverages: ExistingCoverage[]
  dailyPayments: DailyPaymentPoint[]
}

export interface HotspotPin {
  xPercent: number
  yPercent: number
  label: string
  severity: RiskSeverity
}

export interface IdentifiedRisk {
  id: string
  category: RiskCategory
  title: string
  severity: RiskSeverity
  scoreImpact: number
  explanation: string
  mitigationAction: string
  hotspot?: HotspotPin
}

export interface ScanPreset {
  id: string
  label: string
  zoneName: string
  shopContext: string
  imageUrl: string
  fallbackTitle: string
  detectedSummary: string
  risks: IdentifiedRisk[]
}

export interface ScanRecord {
  id: string
  label: string
  zoneName: string
  imageUrl: string
  isCustomUpload: boolean
  fileName?: string
  imageDimensions?: string
  analyzedAt: string
  selectedHazardIds: string[]
  risks: IdentifiedRisk[]
}

export interface AssessmentAnswers {
  wiringCondition: 'modern_mcb' | 'mixed_aged' | 'exposed_overloaded'
  fireExtinguisher: 'serviced' | 'expired_or_untrained' | 'none'
  floorLevel: 'upper_floor' | 'elevated_ground' | 'street_level_low'
  monsoonDrainage: 'good_drainage' | 'occasional_waterlogging' | 'frequent_flooding'
  storageElevation: 'pallets_above_6in' | 'mixed_shelves' | 'direct_on_floor'
  securitySetup: 'cctv_and_double_lock' | 'basic_shutter_lock' | 'single_lock_no_cctv'
  flammableGoodsRatio: 'low' | 'moderate' | 'high'
  powerBackup: 'none_or_surge_protected' | 'standard_inverter' | 'generator_with_fuel'
}

export interface ExposureItem {
  category: RiskCategory
  label: string
  estimatedLossInr: number
  assumptionNote: string
}

export interface MitigationChecklistItem {
  id: string
  title: string
  category: RiskCategory
  impactPoints: number
  estimatedCostBand: string
  completed: boolean
}

export interface RiskAssessmentResult {
  overallRiskScore: number // 0 (safest) to 100 (highest risk)
  protectionScore: number // 0 (unprotected) to 100 (well protected)
  riskBand: 'Low' | 'Moderate' | 'Elevated' | 'Critical'
  categoryScores: Record<RiskCategory, number>
  exposureBreakdown: ExposureItem[]
  totalEstimatedExposureInr: number
  existingCoverageTotalInr: number
  coverageGapInr: number
  mitigations: MitigationChecklistItem[]
}

export interface InsurancePlan {
  id: string
  name: string
  providerIllustrative: string
  tagline: string
  monthlyPremiumInr: number
  annualPremiumInr: number
  coverageLimitInr: number
  deductibleInr: number
  waitingPeriodDays: number
  coveredPerils: RiskCategory[]
  highlights: string[]
  exclusions: string[]
  whyItMatters: string
  targetBusinessTypes: BusinessType[]
}

export interface RecommendedPlan {
  plan: InsurancePlan
  matchScore: number
  priority: 'Essential' | 'Recommended' | 'Optional'
  reasons: string[]
}

export interface SimulatedEnrollment {
  enrollmentId: string
  planId: string
  planName: string
  providerIllustrative: string
  coverageLimitInr: number
  annualPremiumInr: number
  monthlyEquivalentInr: number
  coveredPerils: RiskCategory[]
  applicantName: string
  shopName: string
  paytmMid: string
  enrolledAt: string
  renewalDate: string
  status: 'Simulated Active'
}

export interface SimulatedClaim {
  claimId: string
  incidentCategory: RiskCategory
  incidentDate: string
  estimatedLossInr: number
  description: string
  submittedAt: string
  status: 'Submitted (Simulated)' | 'Document Verification (Simulated)'
  nextSteps: string[]
}

export interface AppPersistedState {
  merchant: MerchantProfile
  assessment: AssessmentAnswers
  scanRecords: ScanRecord[]
  activeScanId: string
  completedMitigationIds: string[]
  enrollments: SimulatedEnrollment[]
  claims: SimulatedClaim[]
  selectedPlanForEnrollment: string | null
  comparedPlanIds: string[]
}
