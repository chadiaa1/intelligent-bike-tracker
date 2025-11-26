"use client"

import { useState } from "react"
import Header from "@/components/header"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bell, AlertTriangle, Shield, MapPin, Clock, CheckCircle2, XCircle, Battery, Wifi, Lock } from "lucide-react"

export default function AlertsPage() {
  const [filter, setFilter] = useState("all")

  const notifications = [
    {
      id: 1,
      type: "movement",
      severity: "high",
      title: "Mouvement Détecté",
      description: "Votre vélo a été déplacé sans autorisation",
      location: "75 Rue de Rivoli, Paris",
      timestamp: "Il y a 5 min",
      status: "active",
      icon: AlertTriangle,
    },
    {
      id: 2,
      type: "proximity",
      severity: "medium",
      title: "Alerte de Proximité",
      description: "Personne non autorisée détectée près de votre vélo",
      location: "75 Rue de Rivoli, Paris",
      timestamp: "Il y a 15 min",
      status: "resolved",
      icon: Shield,
    },
    {
      id: 3,
      type: "battery",
      severity: "low",
      title: "Batterie Faible",
      description: "La batterie de votre tracker est à 15%",
      location: "—",
      timestamp: "Il y a 2 heures",
      status: "active",
      icon: Battery,
    },
    {
      id: 4,
      type: "lock",
      severity: "high",
      title: "Antivol Manipulé",
      description: "Tentative de forçage détectée sur l'antivol",
      location: "Station Métro Châtelet",
      timestamp: "Hier à 18:45",
      status: "resolved",
      icon: Lock,
    },
    {
      id: 5,
      type: "connection",
      severity: "medium",
      title: "Connexion Perdue",
      description: "Signal GPS temporairement indisponible",
      location: "—",
      timestamp: "Hier à 14:30",
      status: "resolved",
      icon: Wifi,
    },
  ]

  const bikeStatus = {
    location: "En Sécurité",
    battery: 75,
    connection: "Excellente",
    lastUpdate: "Il y a 2 min",
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-blue-500"
      default:
        return "bg-gray-500"
    }
  }

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "high":
        return "destructive"
      case "medium":
        return "outline"
      case "low":
        return "secondary"
      default:
        return "secondary"
    }
  }

  const filteredNotifications = notifications.filter((notif) => {
    if (filter === "all") return true
    return notif.status === filter
  })

  return (
    <main className="min-h-screen bg-slate-50">
      <Header />
      <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-teal-600 mb-2">Alertes & Notifications</h1>
            <p className="text-slate-600">Suivi en temps réel du statut et des alertes de sécurité</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-6 bg-teal-500 border-0 text-white shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <Shield size={24} />
                <CheckCircle2 size={20} />
              </div>
              <div className="text-2xl font-bold mb-1">{bikeStatus.location}</div>
              <div className="text-xs opacity-90">Statut de Sécurité</div>
            </Card>

            <Card className="p-6 bg-slate-700 border-0 text-white shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <Battery size={24} />
                <div className="text-sm font-semibold">{bikeStatus.battery}%</div>
              </div>
              <div className="text-2xl font-bold mb-1">Batterie</div>
              <div className="text-xs opacity-90">~5 jours restants</div>
            </Card>

            <Card className="p-6 bg-slate-700 border-0 text-white shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <Wifi size={24} />
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              </div>
              <div className="text-2xl font-bold mb-1">{bikeStatus.connection}</div>
              <div className="text-xs opacity-90">Signal GPS</div>
            </Card>

            <Card className="p-6 bg-teal-500 border-0 text-white shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <Clock size={24} />
                <Bell size={20} />
              </div>
              <div className="text-2xl font-bold mb-1">{bikeStatus.lastUpdate}</div>
              <div className="text-xs opacity-90">Dernière MAJ</div>
            </Card>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-sm font-medium text-slate-700">Filtrer:</span>
            <Button
              variant={filter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("all")}
              className={filter === "all" ? "bg-teal-600 hover:bg-teal-700" : ""}
            >
              Toutes
            </Button>
            <Button
              variant={filter === "active" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("active")}
              className={filter === "active" ? "bg-teal-600 hover:bg-teal-700" : ""}
            >
              Actives
            </Button>
            <Button
              variant={filter === "resolved" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("resolved")}
              className={filter === "resolved" ? "bg-teal-600 hover:bg-teal-700" : ""}
            >
              Résolues
            </Button>
          </div>

          <div className="space-y-4">
            {filteredNotifications.map((notification) => {
              const Icon = notification.icon
              return (
                <Card
                  key={notification.id}
                  className="p-6 bg-white border-2 hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-3 rounded-xl ${getSeverityColor(notification.severity)} bg-opacity-10 flex-shrink-0`}
                    >
                      <Icon
                        className={`${getSeverityColor(notification.severity).replace("bg-", "text-")}`}
                        size={24}
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-slate-900 mb-1">{notification.title}</h3>
                          <p className="text-sm text-slate-600">{notification.description}</p>
                        </div>
                        <Badge variant={getSeverityBadge(notification.severity) as any}>
                          {notification.severity === "high"
                            ? "Urgent"
                            : notification.severity === "medium"
                              ? "Moyen"
                              : "Info"}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-4 text-xs text-slate-500 mt-3">
                        <div className="flex items-center gap-1">
                          <MapPin size={12} />
                          {notification.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={12} />
                          {notification.timestamp}
                        </div>
                        {notification.status === "resolved" ? (
                          <div className="flex items-center gap-1 text-green-600">
                            <CheckCircle2 size={12} />
                            Résolu
                          </div>
                        ) : (
                          <div className="flex items-center gap-1 text-red-600">
                            <XCircle size={12} />
                            Actif
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </main>
  )
}
