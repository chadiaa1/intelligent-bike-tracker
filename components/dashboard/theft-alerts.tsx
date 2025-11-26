"use client"

import { Card } from "@/components/ui/card"
import { AlertCircle, Check, Bell, BellOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import Link from "next/link"

export default function TheftAlerts() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)

  const alerts = [
    {
      id: 1,
      type: "movement",
      title: "Mouvement Détecté",
      time: "Il y a 2 min",
      status: "resolved",
      description: "Léger mouvement détecté",
    },
    {
      id: 2,
      type: "proximity",
      title: "Absence de Propriétaire",
      time: "Il y a 5 min",
      status: "active",
      description: "Éloignement de 500m du vélo",
    },
    {
      id: 3,
      type: "lock",
      title: "Antivol Engagé",
      time: "Il y a 15 min",
      status: "resolved",
      description: "Antivol activé correctement",
    },
  ]

  return (
    <Card className="p-6 bg-gradient-to-br from-red-50 to-orange-50 border-red-200 shadow-lg flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-red-900">Alertes de Vol</h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setNotificationsEnabled(!notificationsEnabled)}
          title={notificationsEnabled ? "Désactiver les notifications" : "Activer les notifications"}
          className="hover:bg-red-100"
        >
          {notificationsEnabled ? (
            <Bell size={18} className="text-red-600" />
          ) : (
            <BellOff size={18} className="text-red-400" />
          )}
        </Button>
      </div>

      <div className="space-y-3 flex-1">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`p-3 rounded-lg border-2 transition-all ${
              alert.status === "active" ? "bg-red-100 border-red-400 shadow-sm" : "bg-white/60 border-slate-200"
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="mt-1">
                {alert.status === "active" ? (
                  <AlertCircle size={16} className="text-red-600" />
                ) : (
                  <Check size={16} className="text-green-600" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm text-slate-900">{alert.title}</div>
                <div className="text-xs text-slate-600 mt-0.5">{alert.description}</div>
                <div className="text-xs text-slate-500 mt-1">{alert.time}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Button
        className="w-full mt-4 bg-gradient-to-r from-red-500 to-orange-500 text-white hover:from-red-600 hover:to-orange-600 shadow-md"
        asChild
      >
        <Link href="/alerts">Afficher Tout</Link>
      </Button>
    </Card>
  )
}
