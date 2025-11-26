"use client"

import { Card } from "@/components/ui/card"
import { Clock, Zap, Download, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function RouteHistory() {
  const [dateFilter, setDateFilter] = useState("all")

  const routes = [
    {
      id: 1,
      date: "Aujourd'hui",
      distance: "12.5 km",
      duration: "45 min",
      startTime: "08:30",
      endTime: "09:15",
      avgSpeed: "16.7 km/h",
      caloriesBurned: 125,
      thumbnail: true,
    },
    {
      id: 2,
      date: "Hier",
      distance: "8.3 km",
      duration: "32 min",
      startTime: "17:45",
      endTime: "18:17",
      avgSpeed: "15.5 km/h",
      caloriesBurned: 85,
      thumbnail: true,
    },
    {
      id: 3,
      date: "Mardi 9 Nov",
      distance: "15.2 km",
      duration: "58 min",
      startTime: "07:30",
      endTime: "08:28",
      avgSpeed: "15.8 km/h",
      caloriesBurned: 156,
      thumbnail: true,
    },
  ]

  const stats = {
    thisWeek: "45.8 km",
    trips: 12,
    weekAverage: "16.2 km/h",
    caloriesThisWeek: 612,
  }

  const handleExport = () => {
    console.log("[v0] Exporting trip data...")
    alert("Export des données en cours...")
  }

  return (
    <Card className="p-6 bg-white border-slate-200 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-900">Historique des Trajets</h2>
        <div className="flex items-center gap-2">
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="text-xs px-2 py-1 bg-white border-2 border-slate-200 rounded-md text-slate-900 font-medium"
          >
            <option value="all">Tous</option>
            <option value="today">Aujourd'hui</option>
            <option value="week">Cette semaine</option>
            <option value="month">Ce mois</option>
          </select>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleExport}
            title="Exporter les données"
            className="hover:bg-slate-100"
          >
            <Download size={16} className="text-slate-700" />
          </Button>
        </div>
      </div>

      {/* Weekly Stats with teal color scheme */}
      <div className="grid grid-cols-4 gap-2 mb-6">
        <div className="p-3 bg-teal-50 rounded-lg text-center border border-teal-200">
          <div className="text-xs text-teal-700 font-medium mb-1">Distance</div>
          <div className="font-bold text-teal-900 text-sm">{stats.thisWeek}</div>
        </div>
        <div className="p-3 bg-teal-50 rounded-lg text-center border border-teal-200">
          <div className="text-xs text-teal-700 font-medium mb-1">Trajets</div>
          <div className="font-bold text-teal-900 text-sm">{stats.trips}</div>
        </div>
        <div className="p-3 bg-teal-50 rounded-lg text-center border border-teal-200">
          <div className="text-xs text-teal-700 font-medium mb-1">Vitesse</div>
          <div className="font-bold text-teal-900 text-sm">{stats.weekAverage}</div>
        </div>
        <div className="p-3 bg-teal-50 rounded-lg text-center border border-teal-200">
          <div className="text-xs text-teal-700 font-medium mb-1">Calories</div>
          <div className="font-bold text-teal-900 text-sm">{stats.caloriesThisWeek}</div>
        </div>
      </div>

      {/* Routes List */}
      <div className="space-y-3">
        {routes.map((route, index) => (
          <div
            key={route.id}
            className="p-3 bg-slate-50 rounded-lg border-2 border-slate-200 hover:border-teal-400 hover:shadow-md transition cursor-pointer"
          >
            <div className="flex gap-3">
              <div className="w-16 h-16 bg-teal-50 rounded-lg overflow-hidden flex-shrink-0 border-2 border-teal-200 relative">
                <div className="w-full h-full bg-[linear-gradient(rgba(20,184,166,.1)_1px,transparent_1px),linear-gradient(90deg,rgba(20,184,166,.1)_1px,transparent_1px)] bg-[size:8px_8px] relative">
                  <svg className="absolute inset-0 w-full h-full">
                    <path
                      d={`M ${10 + index * 2} 10 Q 30 ${25 + index * 3}, 50 ${45 + index * 2}`}
                      stroke="#14b8a6"
                      strokeWidth="2"
                      fill="none"
                    />
                  </svg>
                  <MapPin className="absolute top-1 left-1 text-teal-600" size={12} />
                  <div className="absolute bottom-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white" />
                </div>
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="font-medium text-sm text-slate-900">{route.date}</div>
                    <div className="text-xs text-slate-600">
                      {route.startTime} - {route.endTime}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-teal-600 text-sm">{route.distance}</div>
                    <div className="text-xs text-slate-600">{route.avgSpeed}</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs text-slate-700">
                  <div className="flex items-center gap-1">
                    <Clock size={12} />
                    {route.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Zap size={12} />
                    {route.caloriesBurned} cal
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
