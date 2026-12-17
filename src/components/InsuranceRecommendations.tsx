import React from 'react'
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Info,
  Scale,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react'
import { RISK_CATEGORY_LABELS } from '../data/demoData'
import {
  MerchantProfile,
  NavTab,
  RecommendedPlan,
  RiskCategory,
} from '../types/dukaan'
import { formatCompactInr, formatInr } from '../utils/riskEngine'
import { CategoryBadge } from './RiskBadges'

interface InsuranceRecommendationsProps {
  merchant: MerchantProfile
  recommendations: RecommendedPlan[]
  comparedPlanIds: string[]
  onToggleCompare: (planId: string) => void
  onSelectForEnrollment: (planId: string) => void
  onNavigate: (tab: NavTab) => void
}

const ALL_PERILS: RiskCategory[] = [
  'fire',
  'electrical',
  'flooding',
  'theft',
  'inventory_damage',
]

export const InsuranceRecommendations: React.FC<InsuranceRecommendationsProps> = ({
  merchant,
  recommendations,
  comparedPlanIds,
  onToggleCompare,
  onSelectForEnrollment,
  onNavigate,
}) => {
  const comparedPlans = recommendations.filter((r) =>
    comparedPlanIds.includes(r.plan.id)
  )

  const handleChoosePlan = (planId: string) => {
    onSelectForEnrollment(planId)
    onNavigate('enrollment')
  }

  return (
    <div className="space-y-5 animate-fade-slide">
      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card p-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-paytm-navy">
                Personalized Protection Recommendations
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-paytm-cyanLight text-paytm-navy border border-paytm-cyanSoft">
                Illustrative Plans
              </span>
            </div>
            <p className="text-sm text-slate-600 mt-1">
              Ranked deterministically for <strong>{merchant.shopName}</strong> ({merchant.businessType}, {formatCompactInr(merchant.inventoryValueInr)} stock).
            </p>
          </div>
          <button
            onClick={() => onNavigate('assessment')}
            className="text-xs font-semibold text-paytm-blue hover:underline self-start md:self-auto"
          >
            ← Adjust Risk Profile
          </button>
        </div>

        <div className="mt-3 rounded-lg bg-slate-50 border border-slate-200 p-3 flex items-start gap-2 text-xs text-slate-600">
          <Info className="w-4 h-4 text-paytm-navy shrink-0 mt-0.5" />
          <span>
            Premiums, deductibles, and policy terms below are <strong>illustrative hackathon placeholders</strong> showing how Paytm Dukaan 360 would surface licensed insurer partner products—not binding insurance quotes.
          </span>
        </div>
      </div>

      {/* Plan Cards Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {recommendations.map(({ plan, matchScore, priority, reasons }) => {
          const isCompared = comparedPlanIds.includes(plan.id)
          const isTopMatch = recommendations[0]?.plan.id === plan.id

          return (
            <div
              key={plan.id}
              className={`bg-white rounded-xl border shadow-card p-5 flex flex-col justify-between transition-all ${
                isTopMatch
                  ? 'border-paytm-cyan ring-1 ring-paytm-cyan/40'
                  : 'border-slate-200'
              }`}
            >
              <div>
                {/* Title + Match Badge */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                          priority === 'Essential'
                            ? 'bg-paytm-navy text-white'
                            : priority === 'Recommended'
                              ? 'bg-paytm-cyanLight text-paytm-navy'
                              : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {priority}
                      </span>
                      {isTopMatch && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          <Sparkles className="w-3 h-3" />
                          Best Gap Fit
                        </span>
                      )}
                    </div>
                    <h2 className="text-base font-bold text-paytm-navy mt-2">
                      {plan.name}
                    </h2>
                    <p className="text-xs text-slate-500">{plan.providerIllustrative}</p>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="inline-flex flex-col items-end">
                      <span className="text-xs font-semibold text-slate-500">Match Score</span>
                      <span className="text-xl font-bold text-paytm-navy tabular-nums">
                        {matchScore}%
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 mt-2">{plan.tagline}</p>

                {/* Key Financials */}
                <div className="grid grid-cols-3 gap-2.5 my-4 p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <div>
                    <span className="text-[11px] text-slate-500 block">Coverage Limit</span>
                    <span className="text-sm font-bold text-paytm-navy tabular-nums">
                      {formatCompactInr(plan.coverageLimitInr)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-500 block">Illustrative Premium</span>
                    <span className="text-sm font-bold text-slate-900 tabular-nums">
                      {formatInr(plan.monthlyPremiumInr)}/mo
                    </span>
                    <span className="block text-[10px] text-slate-400">
                      ({formatInr(plan.annualPremiumInr)}/yr)
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-500 block">Deductible</span>
                    <span className="text-sm font-semibold text-slate-800 tabular-nums">
                      {formatInr(plan.deductibleInr)}
                    </span>
                  </div>
                </div>

                {/* Covered Perils */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {plan.coveredPerils.map((p) => (
                    <CategoryBadge key={p} category={p} />
                  ))}
                </div>

                {/* Why recommended for THIS shop */}
                <div className="rounded-lg bg-paytm-cyanLight/40 border border-paytm-cyanSoft/70 p-3 mb-3">
                  <p className="text-xs font-bold text-paytm-navy mb-1.5">
                    Why this matters for your shop:
                  </p>
                  <p className="text-xs text-slate-700 leading-relaxed mb-2">
                    {plan.whyItMatters}
                  </p>
                  {reasons.length > 0 && (
                    <ul className="space-y-1">
                      {reasons.map((reason, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-[11px] text-paytm-navy">
                          <CheckCircle2 className="w-3.5 h-3.5 text-paytm-blue shrink-0 mt-0.5" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Exclusions */}
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Key Illustrative Exclusions
                  </p>
                  <ul className="space-y-1">
                    {plan.exclusions.map((exc, idx) => (
                      <li key={idx} className="flex items-start gap-1.5 text-xs text-slate-600">
                        <XCircle className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
                <button
                  onClick={() => onToggleCompare(plan.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold transition-colors ${
                    isCompared
                      ? 'border-paytm-navy bg-paytm-navy/5 text-paytm-navy'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Scale className="w-3.5 h-3.5" />
                  {isCompared ? 'Added to Compare' : 'Compare Plan'}
                </button>

                <button
                  onClick={() => handleChoosePlan(plan.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-paytm-navy hover:bg-paytm-navyDark text-white text-xs font-semibold transition-colors"
                >
                  Select &amp; Simulate Enrollment
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Side-by-Side Comparison Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-paytm-cyan" />
            <h2 className="text-sm font-bold text-paytm-navy">
              Side-by-Side Plan Comparison ({comparedPlans.length}/3 selected)
            </h2>
          </div>
          <span className="text-xs text-slate-500">
            Click &ldquo;Compare Plan&rdquo; on up to 3 cards above
          </span>
        </div>

        {comparedPlans.length === 0 ? (
          <p className="text-xs text-slate-500 py-4 text-center">
            Select at least one plan above to compare coverage perils, premiums, and deductibles.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2.5 pr-4 font-semibold">Feature</th>
                  {comparedPlans.map(({ plan }) => (
                    <th key={plan.id} className="py-2.5 px-3 font-bold text-paytm-navy min-w-[170px]">
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2.5 pr-4 font-medium text-slate-700">Coverage Limit</td>
                  {comparedPlans.map(({ plan }) => (
                    <td key={plan.id} className="py-2.5 px-3 font-bold text-slate-900 tabular-nums">
                      {formatInr(plan.coverageLimitInr)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-medium text-slate-700">Illustrative Monthly</td>
                  {comparedPlans.map(({ plan }) => (
                    <td key={plan.id} className="py-2.5 px-3 font-semibold text-paytm-navy tabular-nums">
                      {formatInr(plan.monthlyPremiumInr)} / mo
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-medium text-slate-700">Deductible / Waiting</td>
                  {comparedPlans.map(({ plan }) => (
                    <td key={plan.id} className="py-2.5 px-3 text-slate-600 tabular-nums">
                      {formatInr(plan.deductibleInr)} • {plan.waitingPeriodDays} days
                    </td>
                  ))}
                </tr>
                {ALL_PERILS.map((peril) => (
                  <tr key={peril}>
                    <td className="py-2.5 pr-4 font-medium text-slate-700">
                      {RISK_CATEGORY_LABELS[peril]}
                    </td>
                    {comparedPlans.map(({ plan }) => {
                      const covered = plan.coveredPerils.includes(peril)
                      return (
                        <td key={plan.id} className="py-2.5 px-3">
                          {covered ? (
                            <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                              <Check className="w-3.5 h-3.5" /> Covered
                            </span>
                          ) : (
                            <span className="text-slate-400">Not included</span>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
                <tr>
                  <td className="py-3 pr-4" />
                  {comparedPlans.map(({ plan }) => (
                    <td key={plan.id} className="py-3 px-3">
                      <button
                        onClick={() => handleChoosePlan(plan.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-paytm-navy hover:bg-paytm-navyDark text-white font-semibold"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Enroll
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
