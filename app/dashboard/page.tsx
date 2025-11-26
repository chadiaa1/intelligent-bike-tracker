"use client"

import { useState } from "react"
import Header from "@/components/header"
import BatteryStatus from "@/components/dashboard/battery-status"
import BikeMap from "@/components/dashboard/bike-map"
import TheftAlerts from "@/components/dashboard/theft-alerts"
import FacialRecognition from "@/components/dashboard/facial-recognition"
import RouteHistory from "@/components/dashboard/route-history"
import TripCharts from "@/components/dashboard/trip-charts"
import { Card } from "@/components/ui/card"
import { Bike, Shield } from "lucide-react"

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <main className="min-h-screen bg-slate-50">
      <Header />
      <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-teal-600 mb-2">Tableau de Bord BikeGuard</h1>
            <p className="text-slate-600">Suivi en temps réel de votre vélo et sécurité</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <BatteryStatus />
            <Card className="p-6 bg-teal-500 border-0 text-white shadow-lg">
              <div className="flex items-center justify-between mb-3">
                <div className="text-sm font-medium opacity-90">Statut du Vélo</div>
                <Shield className="opacity-80" size={24} />
              </div>
              <div className="text-2xl font-bold mb-1">En Sécurité</div>
              <div className="text-xs opacity-90">Aucune menace détectée</div>
            </Card>
            <Card className="p-6 bg-slate-700 border-0 text-white shadow-lg">
              <div className="flex items-center justify-between mb-3">
                <div className="text-sm font-medium opacity-90">Trajet Actuel</div>
                <Bike className="opacity-80" size={24} />
              </div>
              <div className="text-2xl font-bold mb-1">8.2 km</div>
              <div className="text-xs opacity-90">23 min de trajet</div>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2">
              <BikeMap />
            </div>

            <div>
              <TheftAlerts />
            </div>
          </div>

          <div className="mb-6">
            <TripCharts />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <FacialRecognition />
            <RouteHistory />
          </div>
        </div>
      </div>
    </main>
  )
}
