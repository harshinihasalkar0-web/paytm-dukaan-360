import React from 'react'

interface ScoreRingProps {
  score: number
  label: string
  sublabel?: string
  size?: number
  tone?: 'protection' | 'risk'
}

export const ScoreRing: React.FC<ScoreRingProps> = ({
  score,
  label,
  sublabel,
  size = 112,
  tone = 'protection',
}) => {
  const strokeWidth = 9
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const clamped = Math.max(0, Math.min(100, score))
  const offset = circumference - (clamped / 100) * circumference

  let strokeColor = '#00BAF2'
  let textColor = 'text-paytm-navy'

  if (tone === 'protection') {
    if (clamped >= 75) {
      strokeColor = '#059669'
      textColor = 'text-emerald-700'
    } else if (clamped >= 50) {
      strokeColor = '#00BAF2'
      textColor = 'text-paytm-navy'
    } else {
      strokeColor = '#D97706'
      textColor = 'text-amber-700'
    }
  } else {
    if (clamped >= 70) {
      strokeColor = '#DC2626'
      textColor = 'text-red-700'
    } else if (clamped >= 45) {
      strokeColor = '#D97706'
      textColor = 'text-amber-700'
    } else {
      strokeColor = '#059669'
      textColor = 'text-emerald-700'
    }
  }

  return (
    <div className="flex flex-col items-center">
      <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-500 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-2xl font-bold tabular-nums leading-none ${textColor}`}>
            {clamped}
          </span>
          <span className="text-[11px] font-medium text-slate-400 mt-0.5">/ 100</span>
        </div>
      </div>
      <p className="mt-2 text-xs font-semibold text-slate-700 text-center">{label}</p>
      {sublabel && <p className="text-[11px] text-slate-500 text-center">{sublabel}</p>}
    </div>
  )
}
