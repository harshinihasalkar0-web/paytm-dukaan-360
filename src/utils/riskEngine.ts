import {
  BASE_MITIGATIONS,
  ILLUSTRATIVE_PLANS,
  RISK_CATEGORY_LABELS,
} from '../data/demoData'
import {
  AssessmentAnswers,
  ExposureItem,
  MerchantProfile,
  MitigationChecklistItem,
  RecommendedPlan,
  RiskAssessmentResult,
  RiskCategory,
  ScanRecord,
} from '../types/dukaan'

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount))
}

export function formatCompactInr(amount: number): string {
  if (amount >= 100000) {
    const lakhs = amount / 100000
    return `₹${lakhs % 1 === 0 ? lakhs.toFixed(0) : lakhs.toFixed(1)}L`
  }
  if (amount >= 1000) {
    return `₹${(amount / 1000).toFixed(0)}K`
  }
  return formatInr(amount)
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(val)))
}

/**
 * Deterministic risk & protection calculator.
 * Every point comes transparently from merchant inputs, scan observations, and completed mitigations.
 */
export function calculateRiskAssessment(
  merchant: MerchantProfile,
  answers: AssessmentAnswers,
  activeScan: ScanRecord | undefined,
  completedMitigationIds: string[],
  simulatedEnrolledLimitInr = 0,
  simulatedCoveredPerils: RiskCategory[] = []
): RiskAssessmentResult {
  const categoryScores: Record<RiskCategory, number> = {
    fire: 18,
    electrical: 15,
    theft: 15,
    inventory_damage: 16,
    flooding: 12,
  }

  // 1. Electrical & Fire inputs
  if (answers.wiringCondition === 'exposed_overloaded') {
    categoryScores.electrical += 45
    categoryScores.fire += 26
  } else if (answers.wiringCondition === 'mixed_aged') {
    categoryScores.electrical += 26
    categoryScores.fire += 14
  } else {
    categoryScores.electrical += 4
  }

  if (answers.fireExtinguisher === 'none') {
    categoryScores.fire += 28
    categoryScores.inventory_damage += 10
  } else if (answers.fireExtinguisher === 'expired_or_untrained') {
    categoryScores.fire += 15
  }

  if (answers.flammableGoodsRatio === 'high') {
    categoryScores.fire += 22
    categoryScores.inventory_damage += 10
  } else if (answers.flammableGoodsRatio === 'moderate') {
    categoryScores.fire += 10
  }

  if (answers.powerBackup === 'generator_with_fuel') {
    categoryScores.fire += 14
    categoryScores.electrical += 12
  } else if (answers.powerBackup === 'standard_inverter') {
    categoryScores.electrical += 8
  }

  // 2. Monsoon & Flooding inputs
  if (answers.floorLevel === 'street_level_low') {
    categoryScores.flooding += 28
    categoryScores.theft += 12
  } else if (answers.floorLevel === 'elevated_ground') {
    categoryScores.flooding += 14
    categoryScores.theft += 6
  }

  if (answers.monsoonDrainage === 'frequent_flooding') {
    categoryScores.flooding += 34
    categoryScores.inventory_damage += 18
  } else if (answers.monsoonDrainage === 'occasional_waterlogging') {
    categoryScores.flooding += 20
    categoryScores.inventory_damage += 10
  }

  if (answers.storageElevation === 'direct_on_floor') {
    categoryScores.flooding += 18
    categoryScores.inventory_damage += 24
  } else if (answers.storageElevation === 'mixed_shelves') {
    categoryScores.flooding += 8
    categoryScores.inventory_damage += 12
  }

  // 3. Theft & Security inputs
  if (answers.securitySetup === 'single_lock_no_cctv') {
    categoryScores.theft += 42
  } else if (answers.securitySetup === 'basic_shutter_lock') {
    categoryScores.theft += 24
  } else {
    categoryScores.theft += 6
  }

  // Business-type structural modifiers (transparent & deterministic)
  if (merchant.businessType === 'Electronics & Mobile') {
    categoryScores.theft += 16
    categoryScores.electrical += 10
  } else if (merchant.businessType === 'Kirana & Grocery') {
    categoryScores.inventory_damage += 10
    categoryScores.flooding += 6
  } else if (merchant.businessType === 'Pharmacy & Medical') {
    categoryScores.inventory_damage += 12
    categoryScores.electrical += 6
  }

  // 4. Incorporate Dukaan Scan findings (capped contribution so one scan informs rather than explodes)
  if (activeScan) {
    for (const risk of activeScan.risks) {
      categoryScores[risk.category] += Math.round(risk.scoreImpact * 0.65)
    }
  }

  // 5. Subtract completed mitigation checklist actions
  const mitigations: MitigationChecklistItem[] = BASE_MITIGATIONS.map((item) => {
    const completed = completedMitigationIds.includes(item.id)
    if (completed) {
      categoryScores[item.category] -= item.impactPoints * 1.4
    }
    return { ...item, completed }
  })

  // Clamp all category scores 5..96
  ;(Object.keys(categoryScores) as RiskCategory[]).forEach((cat) => {
    categoryScores[cat] = clamp(categoryScores[cat], 5, 96)
  })

  // Weighted overall risk score
  const overallRiskScore = clamp(
    categoryScores.fire * 0.24 +
      categoryScores.electrical * 0.2 +
      categoryScores.flooding * 0.22 +
      categoryScores.theft * 0.18 +
      categoryScores.inventory_damage * 0.16,
    8,
    95
  )

  const riskBand: RiskAssessmentResult['riskBand'] =
    overallRiskScore >= 70
      ? 'Critical'
      : overallRiskScore >= 50
        ? 'Elevated'
        : overallRiskScore >= 30
          ? 'Moderate'
          : 'Low'

  // Financial exposure breakdown using explicit illustrative assumptions
  const totalAssetBase = merchant.inventoryValueInr + merchant.equipmentValueInr
  const fiveDayRevenue = merchant.dailyUpiVolumeInr * 5

  const exposureBreakdown: ExposureItem[] = [
    {
      category: 'fire',
      label: RISK_CATEGORY_LABELS.fire,
      estimatedLossInr: Math.round(
        merchant.inventoryValueInr * (0.35 + (categoryScores.fire / 100) * 0.4) +
          merchant.equipmentValueInr * 0.5 +
          fiveDayRevenue
      ),
      assumptionNote:
        'Illustrative assumption: 35–75% stock loss + 50% fixture damage + 5 days shop closure based on daily UPI turnover.',
    },
    {
      category: 'flooding',
      label: RISK_CATEGORY_LABELS.flooding,
      estimatedLossInr: Math.round(
        merchant.inventoryValueInr * (0.2 + (categoryScores.flooding / 100) * 0.45) +
          merchant.equipmentValueInr * 0.25 +
          merchant.dailyUpiVolumeInr * 3
      ),
      assumptionNote:
        'Illustrative assumption: floor-tier stock spoilage scaled by flood score + lower electrical equipment + 3 days downtime.',
    },
    {
      category: 'theft',
      label: RISK_CATEGORY_LABELS.theft,
      estimatedLossInr: Math.round(
        merchant.inventoryValueInr * (0.15 + (categoryScores.theft / 100) * 0.35) +
          25000
      ),
      assumptionNote:
        'Illustrative assumption: targeted high-margin counter stock loss + ₹25,000 shutter/display repair.',
    },
    {
      category: 'electrical',
      label: RISK_CATEGORY_LABELS.electrical,
      estimatedLossInr: Math.round(
        merchant.equipmentValueInr * (0.35 + (categoryScores.electrical / 100) * 0.45) +
          merchant.dailyUpiVolumeInr * 1.5
      ),
      assumptionNote:
        'Illustrative assumption: refrigeration, POS & inverter replacement + 1.5 days disrupted billing.',
    },
    {
      category: 'inventory_damage',
      label: RISK_CATEGORY_LABELS.inventory_damage,
      estimatedLossInr: Math.round(
        merchant.inventoryValueInr * (0.1 + (categoryScores.inventory_damage / 100) * 0.22)
      ),
      assumptionNote:
        'Illustrative assumption: 10–32% inventory spoilage, dampness, or rack collapse loss.',
    },
  ]

  // Worst-case realistic single-event combined exposure (not naive sum of all 5 simultaneously)
  const sortedExposures = [...exposureBreakdown].sort(
    (a, b) => b.estimatedLossInr - a.estimatedLossInr
  )
  const totalEstimatedExposureInr = Math.min(
    Math.round(totalAssetBase + merchant.dailyUpiVolumeInr * 7),
    sortedExposures[0].estimatedLossInr + Math.round(sortedExposures[1].estimatedLossInr * 0.35)
  )

  const existingBaseLimit = merchant.existingCoverages.reduce(
    (sum, cov) => sum + cov.limitInr,
    0
  )
  const existingCoverageTotalInr = existingBaseLimit + simulatedEnrolledLimitInr
  const coverageGapInr = Math.max(0, totalEstimatedExposureInr - existingCoverageTotalInr)

  // Compute Shop Protection Score (0..100) combining risk posture + coverage adequacy + peril breadth
  const existingPerils = new Set<RiskCategory>(simulatedCoveredPerils)
  merchant.existingCoverages.forEach((c) => c.coveredPerils.forEach((p) => existingPerils.add(p)))
  const perilBreadthScore = (existingPerils.size / 5) * 35
  const limitRatio =
    totalEstimatedExposureInr > 0
      ? Math.min(1, existingCoverageTotalInr / totalEstimatedExposureInr)
      : 1
  const financialAdequacyScore = limitRatio * 35
  const physicalSafetyScore = ((100 - overallRiskScore) / 100) * 30

  const protectionScore = clamp(
    perilBreadthScore + financialAdequacyScore + physicalSafetyScore,
    8,
    98
  )

  return {
    overallRiskScore,
    protectionScore,
    riskBand,
    categoryScores,
    exposureBreakdown,
    totalEstimatedExposureInr,
    existingCoverageTotalInr,
    coverageGapInr,
    mitigations,
  }
}

export function generatePlanRecommendations(
  merchant: MerchantProfile,
  assessment: RiskAssessmentResult
): RecommendedPlan[] {
  const existingPerils = new Set<RiskCategory>()
  merchant.existingCoverages.forEach((c) => c.coveredPerils.forEach((p) => existingPerils.add(p)))

  // Top 3 risk categories for this merchant
  const rankedRisks = (Object.entries(assessment.categoryScores) as [RiskCategory, number][])
    .sort((a, b) => b[1] - a[1])
    .map(([cat]) => cat)

  const recommendedList: RecommendedPlan[] = ILLUSTRATIVE_PLANS.map((plan) => {
    let score = 50
    const reasons: string[] = []

    // Business fit
    if (plan.targetBusinessTypes.includes(merchant.businessType)) {
      score += 12
      reasons.push(`Configured for ${merchant.businessType} shop operations.`)
    }

    // Covers top uncovered risk perils
    const uncoveredHighRisks = rankedRisks
      .slice(0, 3)
      .filter((peril) => plan.coveredPerils.includes(peril) && !existingPerils.has(peril))

    if (uncoveredHighRisks.length > 0) {
      score += uncoveredHighRisks.length * 11
      const labels = uncoveredHighRisks.map((p) => RISK_CATEGORY_LABELS[p]).join(', ')
      reasons.push(`Closes uncovered high-risk exposure in ${labels}.`)
    }

    // Coverage adequacy against merchant assets + exposure
    const desiredCover = Math.max(
      merchant.inventoryValueInr + merchant.equipmentValueInr,
      assessment.totalEstimatedExposureInr
    )
    if (plan.coverageLimitInr >= desiredCover * 0.9) {
      score += 14
      reasons.push(
        `₹${(plan.coverageLimitInr / 100000).toFixed(0)}L limit covers your ${formatCompactInr(
          merchant.inventoryValueInr
        )} stock and ${formatCompactInr(merchant.equipmentValueInr)} fixtures.`
      )
    } else if (plan.coverageLimitInr < merchant.inventoryValueInr * 0.75) {
      score -= 8
      reasons.push(
        `Note: ${formatCompactInr(plan.coverageLimitInr)} limit is below your full ${formatCompactInr(
          merchant.inventoryValueInr
        )} inventory value.`
      )
    }

    // Flooding relevance
    if (assessment.categoryScores.flooding >= 55 && plan.coveredPerils.includes('flooding')) {
      score += 10
      reasons.push('Includes Mumbai monsoon waterlogging protection based on your floor & drainage risk.')
    }

    // Theft relevance
    if (assessment.categoryScores.theft >= 50 && plan.coveredPerils.includes('theft')) {
      score += 8
      reasons.push('Adds forced-entry burglary cover matching your storefront security profile.')
    }

    const matchScore = clamp(score, 45, 98)
    const priority: RecommendedPlan['priority'] =
      matchScore >= 82 ? 'Essential' : matchScore >= 68 ? 'Recommended' : 'Optional'

    return {
      plan,
      matchScore,
      priority,
      reasons: reasons.slice(0, 3),
    }
  })

  return recommendedList.sort((a, b) => b.matchScore - a.matchScore)
}
