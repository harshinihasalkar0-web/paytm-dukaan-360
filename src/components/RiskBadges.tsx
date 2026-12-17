import React from 'react'
import { RiskCategory, RiskSeverity } from '../types/dukaan'
import { RISK_CATEGORY_LABELS } from '../data/demoData'
import { Flame, Zap, Lock, Package, CloudRain } from 'lucide-react'

export const SeverityBadge: React.FC<{ severity: RiskSeverity }> = ({ severity }) => {
  const styles: Record<RiskSeverity, string> = {
    high: 'bg-red-50 text-red-700 border-red-200',
    medium: 'bg-amber-50 text-amber-700 border-amber-200',
    low: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  }
  const labels: Record<RiskSeverity, string> = {
    high: 'High Risk',
    medium: 'Moderate',
    low: 'Low Risk',
  }
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${styles[severity]}`}
    >
      {labels[severity]}
    </span>
  )
}

export const CategoryBadge: React.FC<{ category: RiskCategory }> = ({ category }) => {
  const icons: Record<RiskCategory, React.ReactNode> = {
    fire: <Flame className="w-3 h-3" />,
    electrical: <Zap className="w-3 h-3" />,
    theft: <Lock className="w-3 h-3" />,
    inventory_damage: <Package className="w-3 h-3" />,
    flooding: <CloudRain className="w-3 h-3" />,
  }

  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium">
      {icons[category]}
      <span>{RISK_CATEGORY_LABELS[category]}</span>
    </span>
  )
}
