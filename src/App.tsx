import React, { useMemo, useState } from 'react'
import {
  Camera,
  ClipboardList,
  FileCheck2,
  LayoutDashboard,
  RotateCcw,
  Shield,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { DEMO_MERCHANTS } from './data/demoData'
import { useDukaanState } from './hooks/useDukaanState'
import { NavTab } from './types/dukaan'
import {
  calculateRiskAssessment,
  generatePlanRecommendations,
} from './utils/riskEngine'
import { DukaanScan } from './components/DukaanScan'
import { EnrollmentJourney } from './components/EnrollmentJourney'
import { InsuranceRecommendations } from './components/InsuranceRecommendations'
import { MerchantDashboard } from './components/MerchantDashboard'
import { ProtectionHub } from './components/ProtectionHub'
import { RiskAssessment } from './components/RiskAssessment'

const NAV_ITEMS: { id: NavTab; label: string; shortLabel: string; icon: React.ReactNode }[] = [
  {
    id: 'dashboard',
    label: 'Merchant Dashboard',
    shortLabel: 'Home',
    icon: <LayoutDashboard className="w-4 h-4" />,
  },
  {
    id: 'scan',
    label: 'Dukaan Scan',
    shortLabel: 'Scan',
    icon: <Camera className="w-4 h-4" />,
  },
  {
    id: 'assessment',
    label: 'Risk Assessment',
    shortLabel: 'Risk',
    icon: <ClipboardList className="w-4 h-4" />,
  },
  {
    id: 'recommendations',
    label: 'Recommended Plans',
    shortLabel: 'Plans',
    icon: <Sparkles className="w-4 h-4" />,
  },
  {
    id: 'enrollment',
    label: 'Simulated Enrollment',
    shortLabel: 'Enroll',
    icon: <FileCheck2 className="w-4 h-4" />,
  },
  {
    id: 'protection',
    label: 'Protection Hub',
    shortLabel: 'Hub',
    icon: <ShieldCheck className="w-4 h-4" />,
  },
]

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard')
  const {
    state,
    switchDemoMerchant,
    resetDemo,
    updateMerchantProfile,
    updateAssessment,
    upsertScanRecord,
    setActiveScanId,
    toggleMitigation,
    toggleComparePlan,
    selectPlanForEnrollment,
    addSimulatedEnrollment,
    addSimulatedClaim,
  } = useDukaanState()

  const activeScan = useMemo(
    () =>
      state.scanRecords.find((s) => s.id === state.activeScanId) ??
      state.scanRecords[0],
    [state.scanRecords, state.activeScanId]
  )

  const simulatedEnrolledLimit = useMemo(
    () => state.enrollments.reduce((sum, e) => sum + e.coverageLimitInr, 0),
    [state.enrollments]
  )

  const simulatedCoveredPerils = useMemo(
    () => state.enrollments.flatMap((e) => e.coveredPerils),
    [state.enrollments]
  )

  const assessmentResult = useMemo(
    () =>
      calculateRiskAssessment(
        state.merchant,
        state.assessment,
        activeScan,
        state.completedMitigationIds,
        simulatedEnrolledLimit,
        simulatedCoveredPerils
      ),
    [
      state.merchant,
      state.assessment,
      activeScan,
      state.completedMitigationIds,
      simulatedEnrolledLimit,
      simulatedCoveredPerils,
    ]
  )

  const recommendations = useMemo(
    () => generatePlanRecommendations(state.merchant, assessmentResult),
    [state.merchant, assessmentResult]
  )

  const handleNavigate = (tab: NavTab) => {
    setActiveTab(tab)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-slate-900">
      {/* Top Prototype Disclosure + Paytm-inspired Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm">
        <div className="bg-paytm-navy text-white text-[11px] px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">
            Independent Hackathon Prototype — <strong>Paytm Build for India AI Hackathon (Mumbai)</strong> • Simulated AI &amp; Illustrative Insurance Models Only
          </span>
          <span className="text-paytm-cyanSoft hidden sm:inline">
            Theme: Insurance — From Afterthought to Default
          </span>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            onClick={() => handleNavigate('dashboard')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="w-8 h-8 rounded-lg bg-paytm-navy flex items-center justify-center text-paytm-cyan shadow-sm">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 leading-none">
                <span className="text-sm font-bold tracking-tight text-paytm-navy">
                  Paytm
                </span>
                <span className="text-sm font-bold tracking-tight text-paytm-cyan">
                  Dukaan 360
                </span>
              </div>
              <span className="text-[10px] font-medium text-slate-500 block mt-0.5">
                Proactive Merchant Protection
              </span>
            </div>
          </button>

          {/* Demo Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-paytm-cyanLight border border-paytm-cyanSoft text-xs font-semibold text-paytm-navy">
              <span>Protection Score:</span>
              <span className="tabular-nums font-bold">{assessmentResult.protectionScore}/100</span>
            </div>

            <select
              aria-label="Switch Demo Merchant"
              value={state.merchant.id}
              onChange={(e) => switchDemoMerchant(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-paytm-cyan focus:outline-none max-w-[175px] sm:max-w-none"
            >
              {DEMO_MERCHANTS.map((m) => (
                <option key={m.id} value={m.id}>
                  Demo: {m.shopName}
                </option>
              ))}
            </select>

            <button
              onClick={resetDemo}
              title="Reset prototype state to initial demo"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-600"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 pb-24 lg:pb-8 flex gap-6">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex flex-col w-60 shrink-0 gap-4">
          <nav className="bg-white rounded-xl border border-slate-200 shadow-card p-2.5 space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-paytm-navy text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-paytm-navy'
                  }`}
                >
                  <span className={isActive ? 'text-paytm-cyan' : 'text-slate-400'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Journey Progress Card */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-card p-4 space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
              Demo Journey Status
            </p>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-600">Shop Scans</span>
                <span className="font-bold text-paytm-navy">{state.scanRecords.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Risk Band</span>
                <span className="font-bold text-amber-700">{assessmentResult.riskBand}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Sim Policies</span>
                <span className="font-bold text-emerald-700">{state.enrollments.length}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Active View */}
        <main className="flex-1 min-w-0">
          {activeTab === 'dashboard' && (
            <MerchantDashboard
              merchant={state.merchant}
              assessment={assessmentResult}
              activeScan={activeScan}
              enrollments={state.enrollments}
              onNavigate={handleNavigate}
            />
          )}

          {activeTab === 'scan' && (
            <DukaanScan
              scanRecords={state.scanRecords}
              activeScanId={state.activeScanId}
              onSelectScan={setActiveScanId}
              onSaveScan={upsertScanRecord}
              onNavigate={handleNavigate}
            />
          )}

          {activeTab === 'assessment' && (
            <RiskAssessment
              merchant={state.merchant}
              answers={state.assessment}
              result={assessmentResult}
              onUpdateMerchant={updateMerchantProfile}
              onUpdateAnswers={updateAssessment}
              onToggleMitigation={toggleMitigation}
              onNavigate={handleNavigate}
            />
          )}

          {activeTab === 'recommendations' && (
            <InsuranceRecommendations
              merchant={state.merchant}
              recommendations={recommendations}
              comparedPlanIds={state.comparedPlanIds}
              onToggleCompare={toggleComparePlan}
              onSelectForEnrollment={selectPlanForEnrollment}
              onNavigate={handleNavigate}
            />
          )}

          {activeTab === 'enrollment' && (
            <EnrollmentJourney
              merchant={state.merchant}
              selectedPlanId={state.selectedPlanForEnrollment}
              enrollments={state.enrollments}
              onSelectPlan={selectPlanForEnrollment}
              onUpdateMerchant={updateMerchantProfile}
              onCompleteEnrollment={addSimulatedEnrollment}
              onNavigate={handleNavigate}
            />
          )}

          {activeTab === 'protection' && (
            <ProtectionHub
              merchant={state.merchant}
              assessment={assessmentResult}
              enrollments={state.enrollments}
              claims={state.claims}
              onToggleMitigation={toggleMitigation}
              onSubmitSimulatedClaim={addSimulatedClaim}
              onNavigate={handleNavigate}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 px-1 py-1 grid grid-cols-6 gap-0.5">
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id
          return (
            <button
              key={item.id}
              onClick={() => handleNavigate(item.id)}
              className={`flex flex-col items-center justify-center py-1.5 rounded-lg text-[10px] font-semibold ${
                isActive ? 'text-paytm-navy bg-paytm-cyanLight/60' : 'text-slate-500'
              }`}
            >
              <span className={isActive ? 'text-paytm-navy' : 'text-slate-400'}>
                {item.icon}
              </span>
              <span className="mt-0.5 truncate max-w-full px-0.5">{item.shortLabel}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}

export default App
