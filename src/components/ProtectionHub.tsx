import React, { useState } from 'react'
import {
  BellRing,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  PlusCircle,
  ShieldCheck,
} from 'lucide-react'
import { RISK_CATEGORY_LABELS } from '../data/demoData'
import {
  MerchantProfile,
  NavTab,
  RiskAssessmentResult,
  RiskCategory,
  SimulatedClaim,
  SimulatedEnrollment,
} from '../types/dukaan'
import { formatCompactInr, formatInr } from '../utils/riskEngine'
import { CategoryBadge } from './RiskBadges'
import { ScoreRing } from './ScoreRing'

interface ProtectionHubProps {
  merchant: MerchantProfile
  assessment: RiskAssessmentResult
  enrollments: SimulatedEnrollment[]
  claims: SimulatedClaim[]
  onToggleMitigation: (id: string) => void
  onSubmitSimulatedClaim: (claim: SimulatedClaim) => void
  onNavigate: (tab: NavTab) => void
}

const CLAIM_CATEGORIES: RiskCategory[] = [
  'fire',
  'electrical',
  'flooding',
  'theft',
  'inventory_damage',
]

export const ProtectionHub: React.FC<ProtectionHubProps> = ({
  merchant,
  assessment,
  enrollments,
  claims,
  onToggleMitigation,
  onSubmitSimulatedClaim,
  onNavigate,
}) => {
  const [incidentCategory, setIncidentCategory] =
    useState<RiskCategory>('flooding')
  const [incidentDate, setIncidentDate] = useState(
    new Date().toISOString().split('T')[0]
  )
  const [estimatedLossInr, setEstimatedLossInr] = useState(45000)
  const [description, setDescription] = useState(
    'Monsoon waterlogging entered rear storage room and soaked 12 packaged carton boxes.'
  )

  const handleSubmitClaim = (e: React.FormEvent) => {
    e.preventDefault()
    if (!description.trim()) return

    const newClaim: SimulatedClaim = {
      claimId: `CLM-SIM-${Math.floor(10000 + Math.random() * 90000)}`,
      incidentCategory,
      incidentDate,
      estimatedLossInr: Math.max(1000, estimatedLossInr),
      description: description.trim(),
      submittedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'Submitted (Simulated)',
      nextSteps: [
        'Capture timestamped photos/video of damaged stock before clearing premises',
        'Export last 30 days Paytm UPI settlement & stock purchase invoices',
        'Illustrative insurer partner surveyor call scheduled within 24 hrs (simulated)',
      ],
    }

    onSubmitSimulatedClaim(newClaim)
  }

  const completedCount = assessment.mitigations.filter((m) => m.completed).length

  return (
    <div className="space-y-5 animate-fade-slide">
      {/* Top Overview */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card p-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-lg font-bold text-paytm-navy">
              Protection Hub — Coverage, Renewals &amp; Claims Readiness
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Track your shop&apos;s simulated &amp; existing policies, monsoon safety tasks, and guided claims assistance.
            </p>
          </div>
          <button
            onClick={() => onNavigate('recommendations')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-paytm-navy hover:bg-paytm-navyDark text-white text-xs font-semibold self-start lg:self-auto"
          >
            <PlusCircle className="w-4 h-4 text-paytm-cyan" />
            Add / Compare Coverage
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-4 gap-4 items-center pt-4 border-t border-slate-100">
          <div className="flex justify-center md:justify-start">
            <ScoreRing
              score={assessment.protectionScore}
              label="Shop Protection Score"
              size={96}
              tone="protection"
            />
          </div>
          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
            <span className="text-xs text-slate-500 block">Total Active + Sim Cover</span>
            <span className="text-xl font-bold text-paytm-navy tabular-nums">
              {formatCompactInr(assessment.existingCoverageTotalInr)}
            </span>
          </div>
          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
            <span className="text-xs text-slate-500 block">Remaining Exposure Gap</span>
            <span className="text-xl font-bold text-amber-700 tabular-nums">
              {formatCompactInr(assessment.coverageGapInr)}
            </span>
          </div>
          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
            <span className="text-xs text-slate-500 block">Safety Checklist Done</span>
            <span className="text-xl font-bold text-emerald-700 tabular-nums">
              {completedCount} / {assessment.mitigations.length}
            </span>
          </div>
        </div>
      </div>

      {/* Policies + Renewal Reminders */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-card p-5 space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-paytm-cyan" />
            <h2 className="text-sm font-bold text-paytm-navy">
              Coverage &amp; Renewal Reminders
            </h2>
          </div>

          {merchant.existingCoverages.map((cov) => (
            <div
              key={cov.id}
              className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-slate-900">{cov.policyName}</p>
                  <p className="text-xs text-slate-500">{cov.providerIllustrative}</p>
                </div>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                    cov.status === 'Expiring Soon'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  <BellRing className="w-3 h-3" />
                  Renewal: {cov.renewalDate}
                </span>
              </div>
              <p className="text-xs text-slate-700">
                Sum Insured: <strong>{formatInr(cov.limitInr)}</strong>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {cov.coveredPerils.map((p) => (
                  <CategoryBadge key={p} category={p} />
                ))}
              </div>
            </div>
          ))}

          {enrollments.map((enr) => (
            <div
              key={enr.enrollmentId}
              className="p-4 rounded-xl border border-paytm-cyanSoft bg-paytm-cyanLight/35 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-paytm-navy">{enr.planName}</p>
                  <p className="text-xs text-slate-600">
                    Ref: <span className="font-mono">{enr.enrollmentId}</span> • {enr.providerIllustrative}
                  </p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800">
                  {enr.status}
                </span>
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-slate-700">
                <span>
                  Limit: <strong>{formatInr(enr.coverageLimitInr)}</strong>
                </span>
                <span>
                  Illustrative Annual: <strong>{formatInr(enr.annualPremiumInr)}</strong>
                </span>
                <span>
                  Renewal: <strong>{enr.renewalDate}</strong>
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {enr.coveredPerils.map((p) => (
                  <CategoryBadge key={p} category={p} />
                ))}
              </div>
            </div>
          ))}

          {merchant.existingCoverages.length === 0 && enrollments.length === 0 && (
            <div className="rounded-lg border border-dashed border-slate-300 p-5 text-center">
              <p className="text-sm font-medium text-slate-700">
                No active or simulated policies enrolled yet
              </p>
              <button
                onClick={() => onNavigate('enrollment')}
                className="mt-2 text-xs font-semibold text-paytm-navy underline"
              >
                Start Simulated Enrollment →
              </button>
            </div>
          )}
        </div>

        {/* Risk Reduction Checklist */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 shadow-card p-5">
          <div className="flex items-center gap-2 mb-1">
            <ClipboardCheck className="w-4 h-4 text-paytm-cyan" />
            <h2 className="text-sm font-bold text-paytm-navy">
              Risk Reduction Checklist
            </h2>
          </div>
          <p className="text-xs text-slate-500 mb-3">
            Completing physical prevention steps lowers shop loss probability and increases your score.
          </p>

          <div className="space-y-2.5">
            {assessment.mitigations.map((item) => (
              <label
                key={item.id}
                className={`flex items-start gap-2.5 p-3 rounded-lg border text-xs cursor-pointer transition-colors ${
                  item.completed
                    ? 'bg-emerald-50/70 border-emerald-200'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => onToggleMitigation(item.id)}
                  className="mt-0.5 rounded border-slate-300 text-paytm-navy focus:ring-paytm-cyan"
                />
                <div className="flex-1">
                  <p
                    className={`font-semibold ${
                      item.completed ? 'line-through text-emerald-800' : 'text-slate-800'
                    }`}
                  >
                    {item.title}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {RISK_CATEGORY_LABELS[item.category]} • +{item.impactPoints} score pts
                  </p>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Simulated Claims Assistance Workflow */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-paytm-cyan" />
            <h2 className="text-sm font-bold text-paytm-navy">
              Simulated Claims Assistance Workflow
            </h2>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
            Prototype Simulation — No Real Claim Filing
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <form onSubmit={handleSubmitClaim} className="lg:col-span-5 space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Incident Type
              </label>
              <select
                value={incidentCategory}
                onChange={(e) => setIncidentCategory(e.target.value as RiskCategory)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 focus:border-paytm-cyan focus:outline-none"
              >
                {CLAIM_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {RISK_CATEGORY_LABELS[cat]}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Incident Date
                </label>
                <input
                  type="date"
                  value={incidentDate}
                  onChange={(e) => setIncidentDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs text-slate-800 focus:border-paytm-cyan focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Estimated Damage (₹)
                </label>
                <input
                  type="number"
                  min={1000}
                  step={5000}
                  value={estimatedLossInr}
                  onChange={(e) => setEstimatedLossInr(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs text-slate-800 tabular-nums focus:border-paytm-cyan focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Incident Summary
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 focus:border-paytm-cyan focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full px-4 py-2.5 rounded-lg bg-paytm-navy hover:bg-paytm-navyDark text-white text-xs font-semibold transition-colors"
            >
              Simulate Claim Intimation &amp; Checklist
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Simulated Claim Readiness Queue ({claims.length})
            </p>

            {claims.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500">
                Submit the simulated incident form on the left to preview how Paytm Dukaan 360 prepares merchant evidence (UPI logs + pre-loss scan baseline + photo checklist) for an insurer partner.
              </div>
            ) : (
              claims.map((claim) => (
                <div
                  key={claim.claimId}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-paytm-navy">
                        {claim.claimId}
                      </span>
                      <CategoryBadge category={claim.incidentCategory} />
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-sky-100 text-sky-800">
                      {claim.status}
                    </span>
                  </div>

                  <p className="text-xs text-slate-700">{claim.description}</p>
                  <p className="text-[11px] text-slate-500">
                    Date: {claim.incidentDate} • Est. Damage:{' '}
                    <strong className="text-slate-800">{formatInr(claim.estimatedLossInr)}</strong> • Logged at {claim.submittedAt}
                  </p>

                  <div className="pt-2 border-t border-slate-200 space-y-1">
                    <p className="text-[11px] font-semibold text-paytm-navy">
                      Guided Evidence Checklist:
                    </p>
                    {claim.nextSteps.map((st, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{st}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
