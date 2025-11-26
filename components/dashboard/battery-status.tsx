import { Card } from "@/components/ui/card"
import { Battery, Zap } from "lucide-react"

export default function BatteryStatus() {
  const batteryLevel = 75
  const isCharging = false
  const lastChargeDate = "08 Nov 2024, 22:30"

  const getBatteryColor = () => {
    if (batteryLevel > 50) return "text-teal-600"
    if (batteryLevel > 20) return "text-slate-600"
    return "text-red-600"
  }

  return (
    <Card className="p-6 bg-white border-slate-200 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm font-medium text-slate-700">État de la Batterie</div>
        {isCharging && <Zap size={16} className="text-teal-500 animate-pulse" />}
      </div>

      <div className="flex items-end gap-4">
        <div>
          <div className={`text-4xl font-bold ${getBatteryColor()}`}>{batteryLevel}%</div>
          <p className="text-xs text-slate-600 mt-1">~5 jours d'autonomie</p>
        </div>

        <Battery className={`${getBatteryColor()} mb-1`} size={32} />
      </div>

      <div className="mt-4 h-3 bg-slate-100 rounded-full overflow-hidden shadow-inner">
        <div
          className={`h-full rounded-full transition-all ${
            batteryLevel > 50 ? "bg-teal-500" : batteryLevel > 20 ? "bg-slate-400" : "bg-red-500"
          }`}
          style={{ width: `${batteryLevel}%` }}
        />
      </div>

      <div className="mt-3 text-xs text-slate-600 font-medium">Dernière charge: {lastChargeDate}</div>
    </Card>
  )
}
