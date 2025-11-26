"use client"

import { Card } from "@/components/ui/card"
import { BarChart3, TrendingUp } from "lucide-react"
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Line, LineChart } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

export default function TripCharts() {
  const weeklyData = [
    { day: "Lun", distance: 12.5, trips: 3 },
    { day: "Mar", distance: 15.2, trips: 4 },
    { day: "Mer", distance: 8.3, trips: 2 },
    { day: "Jeu", distance: 18.7, trips: 5 },
    { day: "Ven", distance: 11.4, trips: 3 },
    { day: "Sam", distance: 22.1, trips: 6 },
    { day: "Dim", distance: 9.8, trips: 2 },
  ]

  const speedData = [
    { time: "8h", speed: 15.2 },
    { time: "9h", speed: 18.5 },
    { time: "10h", speed: 16.8 },
    { time: "11h", speed: 19.2 },
    { time: "12h", speed: 14.5 },
    { time: "13h", speed: 20.1 },
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Distance Chart */}
      <Card className="p-6 bg-white border-slate-200 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">Distance Hebdomadaire</h2>
            <p className="text-sm text-slate-600">Kilomètres parcourus cette semaine</p>
          </div>
          <div className="p-3 bg-teal-500 rounded-xl">
            <BarChart3 className="text-white" size={24} />
          </div>
        </div>

        <ChartContainer
          config={{
            distance: {
              label: "Distance (km)",
              color: "hsl(173, 80%, 40%)",
            },
          }}
          className="h-[200px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 12 }} />
              <YAxis tick={{ fill: "#64748b", fontSize: 12 }} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="distance" fill="#14b8a6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </Card>

      {/* Speed Chart */}
      <Card className="p-6 bg-white border-slate-200 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">Vitesse Moyenne</h2>
            <p className="text-sm text-slate-600">Performance du trajet d'aujourd'hui</p>
          </div>
          <div className="p-3 bg-slate-700 rounded-xl">
            <TrendingUp className="text-white" size={24} />
          </div>
        </div>

        <ChartContainer
          config={{
            speed: {
              label: "Vitesse (km/h)",
              color: "hsl(215, 20%, 45%)",
            },
          }}
          className="h-[200px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={speedData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" tick={{ fill: "#64748b", fontSize: 12 }} />
              <YAxis tick={{ fill: "#64748b", fontSize: 12 }} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="speed"
                stroke="#475569"
                strokeWidth={3}
                dot={{ fill: "#475569", r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </Card>
    </div>
  )
}
