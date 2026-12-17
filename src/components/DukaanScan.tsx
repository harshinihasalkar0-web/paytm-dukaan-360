import React, { useRef, useState } from 'react'
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  Eye,
  Info,
  Loader2,
  ScanLine,
  Sparkles,
  Upload,
} from 'lucide-react'
import { CUSTOM_HAZARD_TAGS, SCAN_PRESETS } from '../data/demoData'
import { IdentifiedRisk, NavTab, ScanPreset, ScanRecord } from '../types/dukaan'
import { CategoryBadge, SeverityBadge } from './RiskBadges'

interface DukaanScanProps {
  scanRecords: ScanRecord[]
  activeScanId: string
  onSelectScan: (scanId: string) => void
  onSaveScan: (record: ScanRecord) => void
  onNavigate: (tab: NavTab) => void
}

const INSPECTION_STEPS = [
  'Checking image clarity & shop framing...',
  'Scanning electrical panels, wiring & power strips...',
  'Evaluating shelving density & flammable stock...',
  'Checking floor elevation & monsoon seepage cues...',
  'Compiling simulated risk report...',
]

export const DukaanScan: React.FC<DukaanScanProps> = ({
  scanRecords,
  activeScanId,
  onSelectScan,
  onSaveScan,
  onNavigate,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [isScanning, setIsScanning] = useState(false)
  const [scanStepIndex, setScanStepIndex] = useState(0)
  const [showHotspots, setShowHotspots] = useState(true)

  const activeScan =
    scanRecords.find((s) => s.id === activeScanId) ?? scanRecords[0]

  const runSimulatedScanAnimation = (onComplete: () => void) => {
    setIsScanning(true)
    setScanStepIndex(0)

    let step = 0
    const interval = window.setInterval(() => {
      step += 1
      if (step < INSPECTION_STEPS.length) {
        setScanStepIndex(step)
      } else {
        window.clearInterval(interval)
        setIsScanning(false)
        onComplete()
      }
    }, 420)
  }

  const handleSelectPreset = (preset: ScanPreset) => {
    const existing = scanRecords.find((r) => r.id === preset.id)
    if (existing) {
      runSimulatedScanAnimation(() => {
        onSelectScan(existing.id)
      })
      return
    }

    runSimulatedScanAnimation(() => {
      const record: ScanRecord = {
        id: preset.id,
        label: preset.label,
        zoneName: preset.zoneName,
        imageUrl: preset.imageUrl,
        isCustomUpload: false,
        analyzedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        selectedHazardIds: [],
        risks: preset.risks,
      }
      onSaveScan(record)
    })
  }

  const buildRisksFromHazardIds = (hazardIds: string[]): IdentifiedRisk[] => {
    return CUSTOM_HAZARD_TAGS.filter((t) => hazardIds.includes(t.id)).map((t) => ({
      id: `custom-${t.id}`,
      category: t.category,
      title: t.label,
      severity: t.severity,
      scoreImpact: t.scoreImpact,
      explanation: t.explanation,
      mitigationAction: t.mitigationAction,
    }))
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : ''
      if (!dataUrl) return

      const img = new Image()
      img.onload = () => {
        const defaultTags = ['tag-exposed-wires', 'tag-floor-stock']
        const dimensions = `${img.naturalWidth}×${img.naturalHeight}px`

        runSimulatedScanAnimation(() => {
          const customRecord: ScanRecord = {
            id: `custom-upload-${Date.now()}`,
            label: `Uploaded Photo: ${file.name}`,
            zoneName: 'Merchant-Provided Shop Photo (Simulated Tag Mode)',
            imageUrl: dataUrl,
            isCustomUpload: true,
            fileName: file.name,
            imageDimensions: dimensions,
            analyzedAt: new Date().toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            }),
            selectedHazardIds: defaultTags,
            risks: buildRisksFromHazardIds(defaultTags),
          }
          onSaveScan(customRecord)
        })
      }
      img.src = dataUrl
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  const handleToggleCustomHazard = (tagId: string) => {
    if (!activeScan || !activeScan.isCustomUpload) return
    const exists = activeScan.selectedHazardIds.includes(tagId)
    const nextIds = exists
      ? activeScan.selectedHazardIds.filter((id) => id !== tagId)
      : [...activeScan.selectedHazardIds, tagId]

    onSaveScan({
      ...activeScan,
      selectedHazardIds: nextIds,
      risks: buildRisksFromHazardIds(nextIds),
    })
  }

  const activePreset = SCAN_PRESETS.find((p) => p.id === activeScan?.id)

  return (
    <div className="space-y-5 animate-fade-slide">
      {/* Header + Transparency Notice */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card p-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-paytm-navy">
                Dukaan Scan — Shop Hazard Inspection
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-paytm-cyanLight text-paytm-navy border border-paytm-cyanSoft">
                Simulated AI Inspection
              </span>
            </div>
            <p className="text-sm text-slate-600 mt-1">
              Inspect preloaded Mumbai shop zones or upload your own shop photo to map fire, electrical, flood, theft, and stock risks.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isScanning}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-paytm-navy hover:bg-paytm-navyDark disabled:opacity-60 text-white text-sm font-semibold transition-colors"
            >
              <Upload className="w-4 h-4 text-paytm-cyan" />
              Upload / Capture Photo
            </button>
          </div>
        </div>

        <div className="mt-4 rounded-lg bg-sky-50 border border-sky-200 p-3 flex items-start gap-2.5 text-xs text-sky-900">
          <Info className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
          <div>
            <strong>Prototype Transparency:</strong> Preloaded demonstration images display curated deterministic hazard detections. Custom uploaded photos are previewed locally in your browser without a live computer-vision backend—you can toggle observed conditions on your photo to drive your risk score honestly.
          </div>
        </div>
      </div>

      {/* Demo Shop Zone Selector */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-3">
          Preloaded Mumbai Demo Zones (Click to Simulate Scan)
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {SCAN_PRESETS.map((preset) => {
            const isSelected = activeScan?.id === preset.id
            return (
              <button
                key={preset.id}
                onClick={() => handleSelectPreset(preset)}
                disabled={isScanning}
                className={`flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'border-paytm-cyan bg-paytm-cyanLight/40 ring-1 ring-paytm-cyan'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <img
                  src={preset.imageUrl}
                  alt={preset.label}
                  className="w-16 h-14 rounded-lg object-cover border border-slate-200 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-paytm-navy truncate">
                    {preset.label}
                  </p>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-0.5">
                    {preset.shopContext}
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        {/* Custom uploaded scans strip if any */}
        {scanRecords.some((r) => r.isCustomUpload) && (
          <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500">Your uploads:</span>
            {scanRecords
              .filter((r) => r.isCustomUpload)
              .map((rec) => (
                <button
                  key={rec.id}
                  onClick={() => onSelectScan(rec.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border ${
                    activeScan?.id === rec.id
                      ? 'bg-paytm-navy text-white border-paytm-navy'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <Camera className="w-3.5 h-3.5" />
                  {rec.fileName ?? rec.label}
                </button>
              ))}
          </div>
        )}
      </div>

      {/* Main Split: Visual Preview + Identified Risks */}
      {activeScan && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Shop Image & Scan Overlay */}
          <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 shadow-card p-4 flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div>
                <h2 className="text-sm font-bold text-paytm-navy">
                  {activeScan.label}
                </h2>
                <p className="text-xs text-slate-500">
                  {activeScan.zoneName}
                  {activeScan.imageDimensions ? ` • ${activeScan.imageDimensions}` : ''}
                </p>
              </div>
              {!activeScan.isCustomUpload && (
                <button
                  onClick={() => setShowHotspots((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  <Eye className="w-3.5 h-3.5" />
                  {showHotspots ? 'Hide Pins' : 'Show Pins'}
                </button>
              )}
            </div>

            <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-900 aspect-[4/3]">
              <img
                src={activeScan.imageUrl}
                alt={activeScan.label}
                className={`w-full h-full object-cover transition-opacity ${
                  isScanning ? 'opacity-65' : 'opacity-100'
                }`}
              />

              {/* Animated Scanning Beam */}
              {isScanning && (
                <div className="absolute inset-0 bg-paytm-navy/35 flex flex-col justify-between p-4">
                  <div className="w-full h-1 bg-paytm-cyan shadow-[0_0_16px_#00BAF2] animate-scan-beam rounded-full" />
                  <div className="bg-slate-900/90 backdrop-blur-sm text-white rounded-lg p-3 border border-paytm-cyan/40 flex items-center gap-3">
                    <Loader2 className="w-4 h-4 text-paytm-cyan animate-spin shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-paytm-cyan">
                        Running Simulated Shop Inspection
                      </p>
                      <p className="text-xs text-slate-200 mt-0.5">
                        {INSPECTION_STEPS[scanStepIndex]}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Hotspot Pins for Demo Presets */}
              {!isScanning &&
                showHotspots &&
                !activeScan.isCustomUpload &&
                activeScan.risks.map((risk, idx) =>
                  risk.hotspot ? (
                    <div
                      key={risk.id}
                      style={{
                        left: `${risk.hotspot.xPercent}%`,
                        top: `${risk.hotspot.yPercent}%`,
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 group"
                    >
                      <div
                        className={`w-7 h-7 rounded-full border-2 border-white shadow-md flex items-center justify-center text-xs font-bold text-white ${
                          risk.hotspot.severity === 'high'
                            ? 'bg-red-600'
                            : risk.hotspot.severity === 'medium'
                              ? 'bg-amber-500'
                              : 'bg-emerald-600'
                        }`}
                      >
                        {idx + 1}
                      </div>
                      <div className="mt-1 px-2 py-0.5 rounded bg-slate-900/85 text-white text-[10px] font-medium whitespace-nowrap shadow">
                        {risk.hotspot.label}
                      </div>
                    </div>
                  ) : null
                )}
            </div>

            {activePreset && (
              <p className="mt-3 text-xs text-slate-600 bg-slate-50 rounded-lg p-3 border border-slate-100">
                <strong className="text-slate-800">Inspection Note:</strong>{' '}
                {activePreset.detectedSummary}
              </p>
            )}

            {/* Custom upload honest hazard selector */}
            {activeScan.isCustomUpload && (
              <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/60 p-3.5">
                <p className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Select Observed Conditions in Your Uploaded Photo
                </p>
                <p className="text-[11px] text-amber-800 mt-0.5 mb-2.5">
                  Because this prototype does not run a live vision model on custom uploads, check the hazards visible in your photo to simulate accurate recommendations:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {CUSTOM_HAZARD_TAGS.map((tag) => {
                    const checked = activeScan.selectedHazardIds.includes(tag.id)
                    return (
                      <label
                        key={tag.id}
                        className={`flex items-start gap-2 p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                          checked
                            ? 'bg-white border-paytm-navy text-slate-900'
                            : 'bg-white/60 border-amber-200 text-slate-700'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleToggleCustomHazard(tag.id)}
                          className="mt-0.5 rounded border-slate-300 text-paytm-navy focus:ring-paytm-cyan"
                        />
                        <span>{tag.label}</span>
                      </label>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right: Findings Breakdown */}
          <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 shadow-card p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <ScanLine className="w-4 h-4 text-paytm-cyan" />
                  <h2 className="text-sm font-bold text-paytm-navy">
                    Identified Shop Risks ({activeScan.risks.length})
                  </h2>
                </div>
                <span className="text-xs text-slate-500">
                  Feeds directly into Risk Score
                </span>
              </div>

              {activeScan.risks.length === 0 ? (
                <div className="rounded-lg border border-dashed border-slate-300 p-6 text-center">
                  <AlertCircle className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-700">
                    No hazards selected on this custom photo yet
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Select one or more observed shop conditions on the left to compute risks.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {activeScan.risks.map((risk, idx) => (
                    <div
                      key={risk.id}
                      className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-paytm-navy text-white text-[11px] font-bold flex items-center justify-center">
                            {idx + 1}
                          </span>
                          <CategoryBadge category={risk.category} />
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-medium text-slate-500">
                            +{risk.scoreImpact} risk pts
                          </span>
                          <SeverityBadge severity={risk.severity} />
                        </div>
                      </div>

                      <h3 className="text-sm font-semibold text-slate-900">
                        {risk.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {risk.explanation}
                      </p>
                      <div className="pt-1.5 border-t border-slate-200/70 flex items-start gap-1.5 text-xs text-emerald-800">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>
                          <strong>Quick fix:</strong> {risk.mitigationAction}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-500">
                Next: Confirm shop safety details to size your financial exposure.
              </p>
              <button
                onClick={() => onNavigate('assessment')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-paytm-navy hover:bg-paytm-navyDark text-white text-sm font-semibold transition-colors"
              >
                Continue to Risk Assessment →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
