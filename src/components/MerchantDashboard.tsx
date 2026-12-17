import React from 'react'
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  CheckCircle2,
  IndianRupee,
  ShieldAlert,
  ShieldCheck,
  Store,
  TrendingUp,
} from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  MerchantProfile,
  NavTab,
  RiskAssessmentResult,
  ScanRecord,
  SimulatedEnrollment,
} from '../types/dukaan'
import { formatCompactInr, formatInr } from '../utils/riskEngine'
import { ScoreRing } from './ScoreRing'
import { CategoryBadge, SeverityBadge } from './RiskBadges'

interface MerchantDashboardProps {
  merchant: MerchantProfile
  assessment: RiskAssessmentResult
  activeScan: ScanRecord | undefined
  enrollments: SimulatedEnrollment[]
  onNavigate: (tab: NavTab) => void
}

export const MerchantDashboard: React.FC<MerchantDashboardProps> = ({
  merchant,
  assessment,
  activeScan,
  enrollments,
  onNavigate,
}) => {
  const weeklyTotal = merchant.dailyPayments.reduce((s, d) => s + d.upiInr, 0)
  const weeklyTx = merchant.dailyPayments.reduce((s, d) => s + d.transactions, 0)

  const topGaps = [...assessment.exposureBreakdown]
    .sort((a, b) => b.estimatedLossInr - a.estimatedLossInr)
    .slice(0, 3)

  const coveredPerilsSet = new Set(
    merchant.existingCoverages.flatMap((c) => c.coveredPerils)
  )
  enrollments.forEach((e) => e.coveredPerils.forEach((p) => coveredPerilsSet.add(p)))

  return (
    <div className="space-y-5 animate-fade-slide">
      {/* Top Merchant Hero Strip */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card p-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-paytm-navy text-white flex items-center justify-center shrink-0">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg font-bold text-paytm-navy">
                  {merchant.shopName}
                </h1>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-paytm-cyanLight text-paytm-navy border border-paytm-cyanSoft">
                  {merchant.businessType}
                </span>
              </div>
              <p className="text-sm text-slate-600 mt-0.5">
                Owner: <span className="font-medium text-slate-800">{merchant.ownerName}</span> •{' '}
                {merchant.locality} • Paytm MID:{' '}
                <span className="font-mono text-xs text-slate-700">{merchant.paytmMid}</span>
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-slate-500">
                <span>{merchant.yearsInOperation} yrs operating</span>
                <span>•</span>
                <span>{merchant.shopAreaSqFt} sq ft shop</span>
                <span>•</span>
                <span>
                  Stock + Fixtures:{' '}
                  <strong className="text-slate-700">
                    {formatInr(merchant.inventoryValueInr + merchant.equipmentValueInr)}
                  </strong>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => onNavigate('scan')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-paytm-navy hover:bg-paytm-navyDark text-white text-sm font-semibold shadow-sm transition-colors"
            >
              <Camera className="w-4 h-4 text-paytm-cyan" />
              Scan My Shop
            </button>
            <button
              onClick={() => onNavigate('recommendations')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors"
            >
              View Recommended Plans
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Daily Payment Volume */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-card p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Daily Paytm UPI
            </span>
            <span className="w-7 h-7 rounded-lg bg-paytm-cyanLight text-paytm-navy flex items-center justify-center">
              <IndianRupee className="w-4 h-4" />
            </span>
          </div>
          <p className="mt-2 text-2xl font-bold text-paytm-navy tabular-nums">
            {formatInr(merchant.dailyUpiVolumeInr)}
          </p>
          <p className="mt-1 text-xs text-slate-500 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
            <span>
              7-day total: <strong className="text-slate-700">{formatCompactInr(weeklyTotal)}</strong> ({weeklyTx} txns)
            </span>
          </p>
        </div>

        {/* Shop Protection Score */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-card p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Protection Score
            </span>
            <span className="w-7 h-7 rounded-lg bg-paytm-cyanLight text-paytm-navy flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-paytm-navy tabular-nums">
              {assessment.protectionScore}
            </span>
            <span className="text-xs text-slate-400">/ 100</span>
            <span
              className={`ml-auto text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                assessment.protectionScore >= 70
                  ? 'bg-emerald-50 text-emerald-700'
                  : assessment.protectionScore >= 45
                    ? 'bg-amber-50 text-amber-700'
                    : 'bg-red-50 text-red-700'
              }`}
            >
              {assessment.protectionScore >= 70
                ? 'Good Cover'
                : assessment.protectionScore >= 45
                  ? 'Partial Cover'
                  : 'Under-Insured'}
            </span>
          </div>
          <div className="mt-2.5 h-2 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-paytm-cyan transition-all duration-500"
              style={{ width: `${assessment.protectionScore}%` }}
            />
          </div>
        </div>

        {/* Active Coverage */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-card p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Existing + Enrolled Cover
            </span>
            <span className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </span>
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {formatCompactInr(assessment.existingCoverageTotalInr)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Covers {coveredPerilsSet.size} of 5 core shop perils
          </p>
        </div>

        {/* Estimated Uncovered Gap */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-card p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Protection Gap
            </span>
            <span className="w-7 h-7 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
              <ShieldAlert className="w-4 h-4" />
            </span>
          </div>
          <p className="mt-2 text-2xl font-bold text-amber-700 tabular-nums">
            {formatCompactInr(assessment.coverageGapInr)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Vs. {formatCompactInr(assessment.totalEstimatedExposureInr)} illustrative exposure
          </p>
        </div>
      </div>

      {/* Main Content Split: Payment Chart + Protection Readiness */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Paytm UPI Activity Chart */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-sm font-bold text-paytm-navy">
                Paytm Merchant Settlement Overview (Last 7 Days)
              </h2>
              <p className="text-xs text-slate-500">
                Sample merchant telemetry used to estimate business interruption impact
              </p>
            </div>
            <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
              Monthly Est: {formatCompactInr(merchant.monthlyTurnoverInr)}
            </span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={merchant.dailyPayments} margin={{ top: 6, right: 8, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 11, fill: '#64748B' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  formatter={(value: number) => [formatInr(value), 'UPI Volume']}
                  contentStyle={{
                    borderRadius: '8px',
                    borderColor: '#E2E8F0',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="upiInr" fill="#002970" radius={[6, 6, 0, 0]} maxBarSize={38} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Protection & Risk Rings + Active Gaps */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 shadow-card p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-paytm-navy">
                Protection Readiness Snapshot
              </h2>
              <button
                onClick={() => onNavigate('assessment')}
                className="text-xs font-semibold text-paytm-blue hover:underline"
              >
                Adjust Inputs →
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 py-3 border-y border-slate-100">
              <ScoreRing
                score={assessment.protectionScore}
                label="Protection Score"
                sublabel="Coverage + safety"
                tone="protection"
              />
              <ScoreRing
                score={assessment.overallRiskScore}
                label="Shop Risk Score"
                sublabel={`${assessment.riskBand} exposure`}
                tone="risk"
              />
            </div>

            <div className="mt-4 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Top Identified Coverage Gaps
              </p>
              {topGaps.map((gap) => {
                const isCovered = coveredPerilsSet.has(gap.category)
                return (
                  <div
                    key={gap.category}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-100"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <CategoryBadge category={gap.category} />
                      <span
                        className={`text-[11px] font-semibold ${
                          isCovered ? 'text-emerald-700' : 'text-red-600'
                        }`}
                      >
                        {isCovered ? 'Covered' : 'Uncovered'}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-slate-800 tabular-nums shrink-0">
                      Est. {formatCompactInr(gap.estimatedLossInr)}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Split: Existing Coverage & Latest Dukaan Scan Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Existing & Simulated Policies */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-card p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-paytm-navy">
              Current Shop Policies
            </h2>
            <button
              onClick={() => onNavigate('protection')}
              className="text-xs font-semibold text-paytm-blue hover:underline"
            >
              Protection Hub →
            </button>
          </div>

          {merchant.existingCoverages.length === 0 && enrollments.length === 0 ? (
            <div className="rounded-lg border border-dashed border-amber-300 bg-amber-50/70 p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-amber-900">
                  No active shop insurance detected
                </p>
                <p className="text-xs text-amber-800 mt-1">
                  Your {formatCompactInr(merchant.inventoryValueInr)} inventory and daily UPI business continuity are currently self-insured.
                </p>
                <button
                  onClick={() => onNavigate('recommendations')}
                  className="mt-2.5 text-xs font-semibold text-paytm-navy underline"
                >
                  Explore illustrative protection options →
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {merchant.existingCoverages.map((cov) => (
                <div
                  key={cov.id}
                  className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900">{cov.policyName}</p>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                        cov.status === 'Expiring Soon'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {cov.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {cov.providerIllustrative} • Limit:{' '}
                    <strong className="text-slate-800">{formatInr(cov.limitInr)}</strong> • Renewal:{' '}
                    {cov.renewalDate}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {cov.coveredPerils.map((p) => (
                      <CategoryBadge key={p} category={p} />
                    ))}
                  </div>
                </div>
              ))}

              {enrollments.map((enr) => (
                <div
                  key={enr.enrollmentId}
                  className="p-3.5 rounded-lg border border-paytm-cyanSoft bg-paytm-cyanLight/40"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-paytm-navy">{enr.planName}</p>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      {enr.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Ref: {enr.enrollmentId} • Limit:{' '}
                    <strong className="text-paytm-navy">{formatInr(enr.coverageLimitInr)}</strong>
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Latest Dukaan Scan Summary */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-card p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-paytm-navy">
              Latest Dukaan Scan Observations
            </h2>
            <button
              onClick={() => onNavigate('scan')}
              className="text-xs font-semibold text-paytm-blue hover:underline"
            >
              Open Dukaan Scan →
            </button>
          </div>

          {activeScan ? (
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="sm:w-36 h-28 rounded-lg overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                <img
                  src={activeScan.imageUrl}
                  alt={activeScan.label}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {activeScan.label}
                  </p>
                  <span className="text-[11px] text-slate-500 shrink-0">
                    {activeScan.analyzedAt}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {activeScan.risks.slice(0, 3).map((risk) => (
                    <div
                      key={risk.id}
                      className="flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="text-slate-700 truncate">{risk.title}</span>
                      <SeverityBadge severity={risk.severity} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-500">No shop scan completed yet.</p>
          )}
        </div>
      </div>
    </div>
  )
}
