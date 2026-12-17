import { useEffect, useState } from 'react'
import {
  DEFAULT_ASSESSMENT_BY_MERCHANT,
  DEMO_MERCHANTS,
  SCAN_PRESETS,
} from '../data/demoData'
import {
  AppPersistedState,
  AssessmentAnswers,
  MerchantProfile,
  ScanRecord,
  SimulatedClaim,
  SimulatedEnrollment,
} from '../types/dukaan'

const STORAGE_KEY = 'paytm_dukaan360_state_v1'

function createInitialScanRecords(): ScanRecord[] {
  const firstPreset = SCAN_PRESETS[0]
  return [
    {
      id: firstPreset.id,
      label: firstPreset.label,
      zoneName: firstPreset.zoneName,
      imageUrl: firstPreset.imageUrl,
      isCustomUpload: false,
      analyzedAt: 'Demo baseline',
      selectedHazardIds: [],
      risks: firstPreset.risks,
    },
  ]
}

export function createDefaultState(merchantId = DEMO_MERCHANTS[0].id): AppPersistedState {
  const merchant =
    DEMO_MERCHANTS.find((m) => m.id === merchantId) ?? DEMO_MERCHANTS[0]
  const assessment =
    DEFAULT_ASSESSMENT_BY_MERCHANT[merchant.id] ??
    DEFAULT_ASSESSMENT_BY_MERCHANT[DEMO_MERCHANTS[0].id]
  const scanRecords = createInitialScanRecords()

  return {
    merchant,
    assessment,
    scanRecords,
    activeScanId: scanRecords[0].id,
    completedMitigationIds: [],
    enrollments: [],
    claims: [],
    selectedPlanForEnrollment: 'plan-dukaan-360-pro',
    comparedPlanIds: ['plan-monsoon-shield', 'plan-dukaan-360-pro'],
  }
}

export function useDukaanState() {
  const [state, setState] = useState<AppPersistedState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return createDefaultState()
      const parsed = JSON.parse(raw) as AppPersistedState
      if (!parsed.merchant || !parsed.assessment || !parsed.scanRecords?.length) {
        return createDefaultState()
      }
      return parsed
    } catch {
      return createDefaultState()
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore quota errors if user uploads a very large image data URL
    }
  }, [state])

  const switchDemoMerchant = (merchantId: string) => {
    setState(createDefaultState(merchantId))
  }

  const resetDemo = () => {
    localStorage.removeItem(STORAGE_KEY)
    setState(createDefaultState())
  }

  const updateMerchantProfile = (patch: Partial<MerchantProfile>) => {
    setState((prev) => ({
      ...prev,
      merchant: { ...prev.merchant, ...patch },
    }))
  }

  const updateAssessment = (patch: Partial<AssessmentAnswers>) => {
    setState((prev) => ({
      ...prev,
      assessment: { ...prev.assessment, ...patch },
    }))
  }

  const upsertScanRecord = (record: ScanRecord) => {
    setState((prev) => {
      const exists = prev.scanRecords.some((r) => r.id === record.id)
      const nextRecords = exists
        ? prev.scanRecords.map((r) => (r.id === record.id ? record : r))
        : [record, ...prev.scanRecords]
      return {
        ...prev,
        scanRecords: nextRecords,
        activeScanId: record.id,
      }
    })
  }

  const setActiveScanId = (scanId: string) => {
    setState((prev) => ({ ...prev, activeScanId: scanId }))
  }

  const toggleMitigation = (mitigationId: string) => {
    setState((prev) => {
      const exists = prev.completedMitigationIds.includes(mitigationId)
      return {
        ...prev,
        completedMitigationIds: exists
          ? prev.completedMitigationIds.filter((id) => id !== mitigationId)
          : [...prev.completedMitigationIds, mitigationId],
      }
    })
  }

  const toggleComparePlan = (planId: string) => {
    setState((prev) => {
      const exists = prev.comparedPlanIds.includes(planId)
      if (exists) {
        return {
          ...prev,
          comparedPlanIds: prev.comparedPlanIds.filter((id) => id !== planId),
        }
      }
      const next = [...prev.comparedPlanIds, planId].slice(-3)
      return { ...prev, comparedPlanIds: next }
    })
  }

  const selectPlanForEnrollment = (planId: string) => {
    setState((prev) => ({ ...prev, selectedPlanForEnrollment: planId }))
  }

  const addSimulatedEnrollment = (enrollment: SimulatedEnrollment) => {
    setState((prev) => ({
      ...prev,
      enrollments: [enrollment, ...prev.enrollments],
    }))
  }

  const addSimulatedClaim = (claim: SimulatedClaim) => {
    setState((prev) => ({
      ...prev,
      claims: [claim, ...prev.claims],
    }))
  }

  return {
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
  }
}
