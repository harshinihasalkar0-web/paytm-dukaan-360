import React, { useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  IndianRupee,
  ShieldAlert,
} from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { RISK_CATEGORY_LABELS } from '../data/demoData'
import {
  AssessmentAnswers,
  BusinessType,
  MerchantProfile,
  NavTab,
  RiskAssessmentResult,
  RiskCategory,
} from '../types/dukaan'
import { formatCompactInr, formatInr } from '../utils/riskEngine'
import { CategoryBadge } from './RiskBadges'
import { ScoreRing } from './ScoreRing'

interface RiskAssessmentProps {
  merchant: MerchantProfile
  answers: AssessmentAnswers
  result: RiskAssessmentResult
  onUpdateMerchant: (patch: Partial<MerchantProfile>) => void
  onUpdateAnswers: (patch: Partial<AssessmentAnswers>) => void
  onToggleMitigation: (id: string) => void
  onNavigate: (tab: NavTab) => void
}

const BUSINESS_TYPES: BusinessType[] = [
  'Kirana & Grocery',
  'Electronics & Mobile',
  'Pharmacy & Medical',
  'Apparel & Footwear',
  'Food & Beverage',
]

export const RiskAssessment: React.FC<RiskAssessmentProps> = ({
  merchant,
  answers,
  result,
  onUpdateMerchant,
  onUpdateAnswers,
  onToggleMitigation,
  onNavigate,
}) => {
  const [showFormula, setShowFormula] = useState(false)

  const categoryChartData = (
    Object.entries(result.categoryScores) as [RiskCategory, number][]
  ).map(([cat, score]) => ({
    category: RISK_CATEGORY_LABELS[cat],
    score,
    color: score >= 65 ? '#DC2626' : score >= 45 ? '#D97706' : '#00BAF2',
  }))

  return (
    <div className="space-y-5 animate-fade-slide">
      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-lg font-bold text-paytm-navy">
            Business Risk &amp; Exposure Assessment
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Adjust shop safety parameters and asset values to compute a transparent risk score and illustrative financial exposure.
          </p>
        </div>

        <button
          onClick={() => setShowFormula((v) => !v)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-paytm-navy self-start md:self-auto"
        >
          <Calculator className="w-4 h-4 text-paytm-cyan" />
          How Score Is Calculated
          {showFormula ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {showFormula && (
        <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 text-xs text-sky-950 space-y-1.5">
          <p className="font-bold">Deterministic Scoring Methodology (No Black-Box AI):</p>
          <p>
            • <strong>Category Risk Scores (5–96):</strong> Derived from explicit point weights across wiring condition, fire extinguisher readiness, floor level, monsoon drainage, stock elevation, shutter/CCTV security, active Dukaan Scan findings (65% weight), minus completed mitigation actions.
          </p>
          <p>
            • <strong>Overall Risk Score:</strong> Weighted blend — Fire (24%), Monsoon/Flood (22%), Electrical (20%), Theft (18%), Inventory Damage (16%).
          </p>
          <p>
            • <strong>Shop Protection Score (0–100):</strong> Combines peril coverage breadth (35 pts), insured limit vs. estimated exposure ratio (35 pts), and physical safety score (30 pts).
          </p>
        </div>
      )}

      {/* Top Score + Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Score Summary */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 shadow-card p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold text-paytm-navy mb-4">
              Live Risk &amp; Exposure Summary
            </h2>

            <div className="grid grid-cols-2 gap-4 pb-4 border-b border-slate-100">
              <ScoreRing
                score={result.overallRiskScore}
                label="Overall Risk Score"
                sublabel={`${result.riskBand} risk band`}
                tone="risk"
              />
              <ScoreRing
                score={result.protectionScore}
                label="Protection Score"
                sublabel="Updates live"
                tone="protection"
              />
            </div>

            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Illustrative Max Event Exposure</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  {formatInr(result.totalEstimatedExposureInr)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Current + Enrolled Cover</span>
                <span className="font-semibold text-emerald-700 tabular-nums">
                  {formatInr(result.existingCoverageTotalInr)}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="font-semibold text-amber-800">Uncovered Exposure Gap</span>
                <span className="font-bold text-amber-700 tabular-nums">
                  {formatInr(result.coverageGapInr)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Category Severity Bar Chart */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-card p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-sm font-bold text-paytm-navy">
                Risk Severity by Peril Category
              </h2>
              <p className="text-xs text-slate-500">
                Red (65+): High priority • Amber (45–64): Moderate • Cyan (&lt;45): Controlled
              </p>
            </div>
          </div>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryChartData}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 20, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis
                  type="category"
                  dataKey="category"
                  width={130}
                  tick={{ fontSize: 12, fill: '#334155', fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value: number) => [`${value} / 100`, 'Risk Score']}
                  contentStyle={{ borderRadius: '8px', borderColor: '#E2E8F0', fontSize: '12px' }}
                />
                <Bar dataKey="score" radius={[0, 6, 6, 0]} maxBarSize={24}>
                  {categoryChartData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Interactive Questionnaire + Shop Financials */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-card p-5 space-y-4">
          <h2 className="text-sm font-bold text-paytm-navy">
            Interactive Shop Risk Questionnaire
          </h2>

          {/* Business & Asset Values */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-lg bg-slate-50 border border-slate-200">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Business Category
              </label>
              <select
                value={merchant.businessType}
                onChange={(e) =>
                  onUpdateMerchant({ businessType: e.target.value as BusinessType })
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:border-paytm-cyan focus:outline-none"
              >
                {BUSINESS_TYPES.map((bt) => (
                  <option key={bt} value={bt}>
                    {bt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Inventory Value (₹)
              </label>
              <input
                type="number"
                min={50000}
                step={25000}
                value={merchant.inventoryValueInr}
                onChange={(e) =>
                  onUpdateMerchant({
                    inventoryValueInr: Math.max(50000, Number(e.target.value) || 0),
                  })
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800 tabular-nums focus:border-paytm-cyan focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Fixtures &amp; Appliances (₹)
              </label>
              <input
                type="number"
                min={20000}
                step={10000}
                value={merchant.equipmentValueInr}
                onChange={(e) =>
                  onUpdateMerchant({
                    equipmentValueInr: Math.max(20000, Number(e.target.value) || 0),
                  })
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800 tabular-nums focus:border-paytm-cyan focus:outline-none"
              />
            </div>
          </div>

          {/* 8 Deterministic Risk Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <QuestionSelect
              label="1. Electrical Wiring & Load"
              value={answers.wiringCondition}
              onChange={(v) =>
                onUpdateAnswers({
                  wiringCondition: v as AssessmentAnswers['wiringCondition'],
                })
              }
              options={[
                { value: 'modern_mcb', label: 'Modern concealed wiring + MCB/ELCB' },
                { value: 'mixed_aged', label: 'Mixed / aged wiring with extensions' },
                { value: 'exposed_overloaded', label: 'Exposed / overloaded multi-plug boards' },
              ]}
            />

            <QuestionSelect
              label="2. Fire Extinguisher Readiness"
              value={answers.fireExtinguisher}
              onChange={(v) =>
                onUpdateAnswers({
                  fireExtinguisher: v as AssessmentAnswers['fireExtinguisher'],
                })
              }
              options={[
                { value: 'serviced', label: 'Serviced ABC extinguisher near counter' },
                { value: 'expired_or_untrained', label: 'Present but expired / blocked' },
                { value: 'none', label: 'No fire extinguisher on premises' },
              ]}
            />

            <QuestionSelect
              label="3. Shop Floor Elevation"
              value={answers.floorLevel}
              onChange={(v) =>
                onUpdateAnswers({ floorLevel: v as AssessmentAnswers['floorLevel'] })
              }
              options={[
                { value: 'upper_floor', label: 'First floor or higher' },
                { value: 'elevated_ground', label: 'Elevated ground floor (1+ ft step)' },
                { value: 'street_level_low', label: 'Street-level / low-lying lane' },
              ]}
            />

            <QuestionSelect
              label="4. Monsoon Drainage History"
              value={answers.monsoonDrainage}
              onChange={(v) =>
                onUpdateAnswers({
                  monsoonDrainage: v as AssessmentAnswers['monsoonDrainage'],
                })
              }
              options={[
                { value: 'good_drainage', label: 'No waterlogging in last 3 monsoons' },
                { value: 'occasional_waterlogging', label: 'Occasional footpath waterlogging' },
                { value: 'frequent_flooding', label: 'Frequent monsoon water entry risk' },
              ]}
            />

            <QuestionSelect
              label="5. Stock Storage Elevation"
              value={answers.storageElevation}
              onChange={(v) =>
                onUpdateAnswers({
                  storageElevation: v as AssessmentAnswers['storageElevation'],
                })
              }
              options={[
                { value: 'pallets_above_6in', label: 'All cartons on 6+ inch pallets/racks' },
                { value: 'mixed_shelves', label: 'Some racks, overflow boxes on floor' },
                { value: 'direct_on_floor', label: 'Cartons stacked directly on floor' },
              ]}
            />

            <QuestionSelect
              label="6. Shutter & CCTV Security"
              value={answers.securitySetup}
              onChange={(v) =>
                onUpdateAnswers({
                  securitySetup: v as AssessmentAnswers['securitySetup'],
                })
              }
              options={[
                { value: 'cctv_and_double_lock', label: 'Dual shutter locks + active CCTV' },
                { value: 'basic_shutter_lock', label: 'Standard center lock, partial CCTV' },
                { value: 'single_lock_no_cctv', label: 'Single padlock, no CCTV recording' },
              ]}
            />

            <QuestionSelect
              label="7. Flammable / Oil / Chemical Stock"
              value={answers.flammableGoodsRatio}
              onChange={(v) =>
                onUpdateAnswers({
                  flammableGoodsRatio: v as AssessmentAnswers['flammableGoodsRatio'],
                })
              }
              options={[
                { value: 'low', label: 'Low (mostly non-flammable goods)' },
                { value: 'moderate', label: 'Moderate (edible oil, paper, plastics)' },
                { value: 'high', label: 'High (solvents, aerosols, bulk packaging)' },
              ]}
            />

            <QuestionSelect
              label="8. Power Backup Setup"
              value={answers.powerBackup}
              onChange={(v) =>
                onUpdateAnswers({
                  powerBackup: v as AssessmentAnswers['powerBackup'],
                })
              }
              options={[
                { value: 'none_or_surge_protected', label: 'None / surge-protected UPS' },
                { value: 'standard_inverter', label: 'Inverter + tubular battery inside shop' },
                { value: 'generator_with_fuel', label: 'Portable generator + stored fuel' },
              ]}
            />
          </div>
        </div>

        {/* Right: Financial Exposure & Actionable Mitigations */}
        <div className="lg:col-span-5 space-y-5">
          {/* Illustrative Exposure Breakdown */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-card p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-paytm-navy flex items-center gap-1.5">
                <IndianRupee className="w-4 h-4 text-paytm-cyan" />
                Illustrative Financial Exposure
              </h2>
              <span className="text-[11px] font-medium text-slate-500">Assumptions shown</span>
            </div>

            <div className="space-y-2.5">
              {result.exposureBreakdown.map((item) => (
                <div
                  key={item.category}
                  className="p-3 rounded-lg bg-slate-50 border border-slate-100"
                >
                  <div className="flex items-center justify-between gap-2">
                    <CategoryBadge category={item.category} />
                    <span className="text-sm font-bold text-slate-900 tabular-nums">
                      {formatCompactInr(item.estimatedLossInr)}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">
                    {item.assumptionNote}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Actionable Mitigations */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-card p-5">
            <h2 className="text-sm font-bold text-paytm-navy mb-1">
              Actionable Risk Mitigations
            </h2>
            <p className="text-xs text-slate-500 mb-3">
              Check off low-cost safety steps to see your Protection Score improve immediately.
            </p>
            <div className="space-y-2">
              {result.mitigations.map((m) => (
                <label
                  key={m.id}
                  className={`flex items-start gap-2.5 p-2.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                    m.completed
                      ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                      : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={m.completed}
                    onChange={() => onToggleMitigation(m.id)}
                    className="mt-0.5 rounded border-slate-300 text-paytm-navy focus:ring-paytm-cyan"
                  />
                  <div className="flex-1 min-w-0">
                    <p className={`font-medium ${m.completed ? 'line-through text-emerald-800' : ''}`}>
                      {m.title}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Est. cost: {m.estimatedCostBand} • Improves score by +{m.impactPoints} pts
                    </p>
                  </div>
                  {m.completed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
                  )}
                </label>
              ))}
            </div>

            <button
              onClick={() => onNavigate('recommendations')}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-paytm-navy hover:bg-paytm-navyDark text-white text-sm font-semibold transition-colors"
            >
              See Matched Insurance Plans
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="flex items-start gap-2 text-[11px] text-slate-500 px-1">
        <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
        <span>
          Financial loss estimates are illustrative educational approximations based on merchant-entered inventory/turnover figures and heuristic risk weights—not an actuarial underwriting quote.
        </span>
      </div>
    </div>
  )
}

interface QuestionSelectProps {
  label: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
}

const QuestionSelect: React.FC<QuestionSelectProps> = ({
  label,
  value,
  onChange,
  options,
}) => (
  <div>
    <label className="block text-xs font-semibold text-slate-700 mb-1">
      {label}
    </label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-800 focus:border-paytm-cyan focus:outline-none"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  </div>
)
