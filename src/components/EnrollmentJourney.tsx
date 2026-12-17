import React, { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Info,
  ShieldCheck,
  UserCheck,
} from 'lucide-react'
import { ILLUSTRATIVE_PLANS } from '../data/demoData'
import {
  MerchantProfile,
  NavTab,
  SimulatedEnrollment,
} from '../types/dukaan'
import { formatCompactInr, formatInr } from '../utils/riskEngine'
import { CategoryBadge } from './RiskBadges'

interface EnrollmentJourneyProps {
  merchant: MerchantProfile
  selectedPlanId: string | null
  enrollments: SimulatedEnrollment[]
  onSelectPlan: (planId: string) => void
  onUpdateMerchant: (patch: Partial<MerchantProfile>) => void
  onCompleteEnrollment: (enrollment: SimulatedEnrollment) => void
  onNavigate: (tab: NavTab) => void
}

export const EnrollmentJourney: React.FC<EnrollmentJourneyProps> = ({
  merchant,
  selectedPlanId,
  enrollments,
  onSelectPlan,
  onUpdateMerchant,
  onCompleteEnrollment,
  onNavigate,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1)
  const [consentAccuracy, setConsentAccuracy] = useState(false)
  const [consentExclusions, setConsentExclusions] = useState(false)
  const [consentSimulation, setConsentSimulation] = useState(false)
  const [latestConfirmation, setLatestConfirmation] =
    useState<SimulatedEnrollment | null>(null)

  const selectedPlan =
    ILLUSTRATIVE_PLANS.find((p) => p.id === selectedPlanId) ?? ILLUSTRATIVE_PLANS[3]

  const alreadyEnrolledSamePlan = enrollments.some(
    (e) => e.planId === selectedPlan.id
  )

  const handleConfirmSimulation = () => {
    if (!consentAccuracy || !consentExclusions || !consentSimulation) return

    const now = new Date()
    const renewal = new Date(now)
    renewal.setFullYear(now.getFullYear() + 1)

    const record: SimulatedEnrollment = {
      enrollmentId: `SIM-D360-${Math.floor(100000 + Math.random() * 900000)}`,
      planId: selectedPlan.id,
      planName: selectedPlan.name,
      providerIllustrative: selectedPlan.providerIllustrative,
      coverageLimitInr: selectedPlan.coverageLimitInr,
      annualPremiumInr: selectedPlan.annualPremiumInr,
      monthlyEquivalentInr: selectedPlan.monthlyPremiumInr,
      coveredPerils: selectedPlan.coveredPerils,
      applicantName: merchant.ownerName,
      shopName: merchant.shopName,
      paytmMid: merchant.paytmMid,
      enrolledAt: now.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      renewalDate: renewal.toISOString().split('T')[0],
      status: 'Simulated Active',
    }

    onCompleteEnrollment(record)
    setLatestConfirmation(record)
    setStep(4)
  }

  const steps = [
    { num: 1, label: 'Select Coverage' },
    { num: 2, label: 'Merchant Review' },
    { num: 3, label: 'Consent & Summary' },
    { num: 4, label: 'Confirmation' },
  ]

  return (
    <div className="space-y-5 animate-fade-slide">
      {/* Header + Stepper */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card p-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-paytm-navy">
                Guided Enrollment Journey
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                Simulated — No Payment Collected
              </span>
            </div>
            <p className="text-sm text-slate-600 mt-1">
              Walk through transparent plan selection, pre-filled Paytm merchant details, and policy consent before any partner handoff.
            </p>
          </div>
        </div>

        {/* Stepper */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {steps.map((s) => {
            const active = step === s.num
            const done = step > s.num
            return (
              <div
                key={s.num}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-semibold ${
                  active
                    ? 'border-paytm-navy bg-paytm-navy text-white'
                    : done
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 bg-slate-50 text-slate-500'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${
                    active
                      ? 'bg-paytm-cyan text-paytm-navy font-bold'
                      : done
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {done ? '✓' : s.num}
                </span>
                <span className="truncate">{s.label}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Step 1: Select Coverage */}
      {step === 1 && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-card p-5 space-y-4">
          <h2 className="text-sm font-bold text-paytm-navy">
            Step 1: Confirm Coverage Tier
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {ILLUSTRATIVE_PLANS.map((plan) => {
              const selected = plan.id === selectedPlan.id
              return (
                <button
                  key={plan.id}
                  onClick={() => onSelectPlan(plan.id)}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    selected
                      ? 'border-paytm-navy bg-paytm-cyanLight/40 ring-1 ring-paytm-navy'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-paytm-navy">{plan.name}</p>
                      <p className="text-xs text-slate-500">{plan.providerIllustrative}</p>
                    </div>
                    <span className="text-sm font-bold text-slate-900 tabular-nums">
                      {formatInr(plan.monthlyPremiumInr)}/mo
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-2">
                    Coverage up to <strong>{formatCompactInr(plan.coverageLimitInr)}</strong> • Deductible {formatInr(plan.deductibleInr)}
                  </p>
                  <div className="flex flex-wrap gap-1 mt-2.5">
                    {plan.coveredPerils.map((p) => (
                      <CategoryBadge key={p} category={p} />
                    ))}
                  </div>
                </button>
              )
            })}
          </div>

          <div className="pt-3 border-t border-slate-100 flex justify-between">
            <button
              onClick={() => onNavigate('recommendations')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Comparison
            </button>
            <button
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-paytm-navy hover:bg-paytm-navyDark text-white text-xs font-semibold"
            >
              Review Merchant Info
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Review Merchant Information */}
      {step === 2 && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-card p-5 space-y-4">
          <div className="flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-paytm-cyan" />
            <h2 className="text-sm font-bold text-paytm-navy">
              Step 2: Review Pre-Filled Paytm Merchant Details
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Shop / Business Name
              </label>
              <input
                type="text"
                value={merchant.shopName}
                onChange={(e) => onUpdateMerchant({ shopName: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-paytm-cyan focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Merchant Owner Name
              </label>
              <input
                type="text"
                value={merchant.ownerName}
                onChange={(e) => onUpdateMerchant({ ownerName: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-paytm-cyan focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Shop Locality &amp; Pincode
              </label>
              <input
                type="text"
                value={merchant.locality}
                onChange={(e) => onUpdateMerchant({ locality: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-paytm-cyan focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Paytm Merchant ID (Read-Only Demo)
              </label>
              <input
                type="text"
                readOnly
                value={merchant.paytmMid}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-mono text-slate-600"
              />
            </div>
          </div>

          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-700 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <span className="text-slate-500 block">Declared Stock Value</span>
              <strong className="text-slate-900">{formatInr(merchant.inventoryValueInr)}</strong>
            </div>
            <div>
              <span className="text-slate-500 block">Declared Fixtures</span>
              <strong className="text-slate-900">{formatInr(merchant.equipmentValueInr)}</strong>
            </div>
            <div>
              <span className="text-slate-500 block">Shop Area</span>
              <strong className="text-slate-900">{merchant.shopAreaSqFt} sq ft</strong>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex justify-between">
            <button
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>
            <button
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-paytm-navy hover:bg-paytm-navyDark text-white text-xs font-semibold"
            >
              Review Consent &amp; Summary
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Transparent Consent & Policy Summary */}
      {step === 3 && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-card p-5 space-y-4">
          <div className="flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-paytm-cyan" />
            <h2 className="text-sm font-bold text-paytm-navy">
              Step 3: Transparent Consent &amp; Illustrative Policy Summary
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
              <div>
                <p className="text-sm font-bold text-paytm-navy">{selectedPlan.name}</p>
                <p className="text-xs text-slate-500">{selectedPlan.providerIllustrative}</p>
              </div>
              <div className="text-right">
                <p className="text-base font-bold text-paytm-navy tabular-nums">
                  {formatInr(selectedPlan.annualPremiumInr)} / year
                </p>
                <p className="text-[11px] text-slate-500">
                  ({formatInr(selectedPlan.monthlyPremiumInr)}/mo illustrative equivalent)
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <span className="text-slate-500 block">Sum Insured</span>
                <strong className="text-slate-900">{formatInr(selectedPlan.coverageLimitInr)}</strong>
              </div>
              <div>
                <span className="text-slate-500 block">Deductible per Claim</span>
                <strong className="text-slate-900">{formatInr(selectedPlan.deductibleInr)}</strong>
              </div>
              <div>
                <span className="text-slate-500 block">Initial Waiting Period</span>
                <strong className="text-slate-900">{selectedPlan.waitingPeriodDays} days</strong>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-700 mb-1">
                What is NOT covered (Key Exclusions):
              </p>
              <ul className="list-disc pl-4 space-y-0.5 text-xs text-slate-600">
                {selectedPlan.exclusions.map((exc, i) => (
                  <li key={i}>{exc}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Required Checkboxes */}
          <div className="space-y-2.5">
            <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={consentAccuracy}
                onChange={(e) => setConsentAccuracy(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-paytm-navy focus:ring-paytm-cyan"
              />
              <span>
                I confirm the shop inventory ({formatInr(merchant.inventoryValueInr)}) and safety responses entered are accurate for this simulation.
              </span>
            </label>

            <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={consentExclusions}
                onChange={(e) => setConsentExclusions(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-paytm-navy focus:ring-paytm-cyan"
              />
              <span>
                I have reviewed the deductible ({formatInr(selectedPlan.deductibleInr)}), waiting period ({selectedPlan.waitingPeriodDays} days), and listed exclusions.
              </span>
            </label>

            <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={consentSimulation}
                onChange={(e) => setConsentSimulation(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-paytm-navy focus:ring-paytm-cyan"
              />
              <span>
                I understand this is a <strong>hackathon prototype simulation</strong>: no payment is collected, no live insurer API is called, and no real insurance policy is issued.
              </span>
            </label>
          </div>

          {alreadyEnrolledSamePlan && (
            <div className="rounded-lg bg-sky-50 border border-sky-200 p-3 text-xs text-sky-900 flex items-center gap-2">
              <Info className="w-4 h-4 shrink-0" />
              <span>You already have a simulated enrollment for this plan in your Protection Hub. You may still test another simulated enrollment.</span>
            </div>
          )}

          <div className="pt-3 border-t border-slate-100 flex justify-between">
            <button
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>
            <button
              onClick={handleConfirmSimulation}
              disabled={!consentAccuracy || !consentExclusions || !consentSimulation}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-paytm-navy hover:bg-paytm-navyDark disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs font-semibold transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-paytm-cyan" />
              Complete Simulated Enrollment
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Simulated Confirmation */}
      {step === 4 && latestConfirmation && (
        <div className="bg-white rounded-xl border border-emerald-200 shadow-card p-6 space-y-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <span className="inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 mb-1">
                Simulated Enrollment Recorded
              </span>
              <h2 className="text-lg font-bold text-paytm-navy">
                {latestConfirmation.planName} Activated (Demo Mode)
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Reference ID: <strong className="font-mono text-slate-900">{latestConfirmation.enrollmentId}</strong> • No financial transaction occurred and no regulated policy was issued.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
            <div>
              <span className="text-slate-500 block">Covered Merchant</span>
              <strong className="text-slate-900">{latestConfirmation.shopName}</strong>
            </div>
            <div>
              <span className="text-slate-500 block">Simulated Coverage Limit</span>
              <strong className="text-paytm-navy">{formatInr(latestConfirmation.coverageLimitInr)}</strong>
            </div>
            <div>
              <span className="text-slate-500 block">Simulated Renewal Date</span>
              <strong className="text-slate-900">{latestConfirmation.renewalDate}</strong>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('protection')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-paytm-navy hover:bg-paytm-navyDark text-white text-xs font-semibold"
            >
              Open Protection Hub &amp; Claims Workflow
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setConsentAccuracy(false)
                setConsentExclusions(false)
                setConsentSimulation(false)
                setStep(1)
              }}
              className="px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Simulate Another Plan
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
