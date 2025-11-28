"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  MapPin, 
  Battery, 
  Signal, 
  Activity, 
  Shield, 
  ShieldOff, 
  RefreshCw,
  AlertTriangle,
  Navigation
} from "lucide-react";
import type { TrackerDevice, Alert as AlertType } from "@/types";

// Import des composants dashboard
import BatteryStatus from "@/components/dashboard/battery-status";
import FacialRecognition from "@/components/dashboard/facial-recognition";
import RouteHistory from "@/components/dashboard/route-history";
import TheftAlerts from "@/components/dashboard/theft-alerts";
import TripCharts from "@/components/dashboard/trip-charts";

// Dynamically import map component (only on client side)
const MapView = dynamic(() => import("@/components/dashboard/map-view"), {
  ssr: false,
  loading: () => (
    <div className="h-[500px] w-full bg-muted animate-pulse rounded-lg flex items-center justify-center">
      <p className="text-muted-foreground">Chargement de la carte...</p>
    </div>
  ),
});

export default function DashboardPage() {
  const [tracker, setTracker] = useState<TrackerDevice | null>(null);
  const [alerts, setAlerts] = useState<AlertType[]>([]);
  const [loading, setLoading] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Fetch tracker data
  const fetchTrackerData = async () => {
    try {
      const response = await fetch("/api/tracker/tracker-1");
      const data = await response.json();
      if (data.success) {
        setTracker(data.data.tracker);
      }
    } catch (error) {
      console.error("Error fetching tracker:", error);
    }
  };

  // Fetch alerts
  const fetchAlerts = async () => {
    try {
      const response = await fetch("/api/alerts?trackerId=tracker-1&limit=5");
      const data = await response.json();
      if (data.success) {
        setAlerts(data.data);
      }
    } catch (error) {
      console.error("Error fetching alerts:", error);
    }
  };

  // Initial load
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchTrackerData(), fetchAlerts()]);
      setLoading(false);
    };
    loadData();
  }, []);

  // Auto-refresh every 5 seconds
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      fetchTrackerData();
      fetchAlerts();
    }, 5000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  // Toggle tracker arm/disarm
  const toggleArm = async () => {
    if (!tracker) return;

    try {
      const action = tracker.status.isArmed ? "disarm" : "arm";
      const response = await fetch(`/api/tracker/${tracker.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });

      const data = await response.json();
      if (data.success) {
        setTracker(data.data);
      }
    } catch (error) {
      console.error("Error toggling arm:", error);
    }
  };

  if (loading || !tracker) {
    return (
      <div className="container mx-auto p-6 space-y-6">
        <div className="h-screen flex items-center justify-center">
          <div className="text-center space-y-4">
            <RefreshCw className="h-12 w-12 animate-spin mx-auto text-primary" />
            <p className="text-lg text-muted-foreground">
              Chargement du tableau de bord...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{tracker.name}</h1>
          <p className="text-muted-foreground">{tracker.bikeModel}</p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={autoRefresh ? "text-primary" : ""}
          >
            <RefreshCw className={`h-4 w-4 ${autoRefresh ? "animate-spin" : ""}`} />
          </Button>
          <Button
            variant={tracker.status.isArmed ? "destructive" : "default"}
            onClick={toggleArm}
            className="gap-2"
          >
            {tracker.status.isArmed ? (
              <>
                <ShieldOff className="h-4 w-4" />
                Désarmer
              </>
            ) : (
              <>
                <Shield className="h-4 w-4" />
                Armer
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Status Cards - Ligne 1 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">État</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              {tracker.status.isOnline ? (
                <Badge variant="default" className="bg-green-500">
                  En ligne
                </Badge>
              ) : (
                <Badge variant="destructive">Hors ligne</Badge>
              )}
              {tracker.status.isMoving && (
                <Badge variant="secondary">
                  <Navigation className="h-3 w-3 mr-1" />
                  En mouvement
                </Badge>
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Dernière mise à jour:{" "}
              {new Date(tracker.status.lastUpdate).toLocaleTimeString("fr-FR")}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Batterie</CardTitle>
            <Battery className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {tracker.status.batteryLevel}%
            </div>
            <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full transition-all ${
                  tracker.status.batteryLevel > 50
                    ? "bg-green-500"
                    : tracker.status.batteryLevel > 20
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
                style={{ width: `${tracker.status.batteryLevel}%` }}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Signal</CardTitle>
            <Signal className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {tracker.status.signalStrength}%
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {tracker.status.signalStrength > 75
                ? "Excellent"
                : tracker.status.signalStrength > 50
                ? "Bon"
                : "Faible"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sécurité</CardTitle>
            {tracker.status.isArmed ? (
              <Shield className="h-4 w-4 text-green-500" />
            ) : (
              <ShieldOff className="h-4 w-4 text-muted-foreground" />
            )}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {tracker.status.isArmed ? "Armé" : "Désarmé"}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {tracker.status.temperature
                ? `Température: ${Math.round(tracker.status.temperature)}°C`
                : "N/A"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Composants Dashboard - Ligne 2 */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <BatteryStatus />
        <FacialRecognition />
        <TheftAlerts />
      </div>

      {/* Graphiques - Ligne 3 */}
      <TripCharts />

      {/* Carte et Historique - Ligne 4 */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Carte GPS */}
        <Card>
          <CardHeader>
            <CardTitle>Localisation en Temps Réel</CardTitle>
            <CardDescription>
              Position GPS actuelle de votre vélo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <MapView
                key={`map-${tracker.id}`}  // ← Ajoutez cette ligne avec l'ID du tracker
                center={[
                    tracker.currentLocation.latitude,
                    tracker.currentLocation.longitude,
                ]}
                zoom={15}
                markers={[
                    {
                    position: [
                        tracker.currentLocation.latitude,
                        tracker.currentLocation.longitude,
                    ],
                    popup: `${tracker.name} - ${new Date(
                        tracker.currentLocation.timestamp
                    ).toLocaleString("fr-FR")}`,
                },
            ]}
                />
            <div className="mt-4 p-4 bg-muted rounded-lg">
              <h4 className="font-semibold mb-2">Coordonnées GPS</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-muted-foreground">Latitude:</span>{" "}
                  {tracker.currentLocation.latitude.toFixed(6)}
                </div>
                <div>
                  <span className="text-muted-foreground">Longitude:</span>{" "}
                  {tracker.currentLocation.longitude.toFixed(6)}
                </div>
                <div>
                  <span className="text-muted-foreground">Précision:</span>{" "}
                  {tracker.currentLocation.accuracy.toFixed(1)}m
                </div>
                {tracker.currentLocation.speed !== undefined && (
                  <div>
                    <span className="text-muted-foreground">Vitesse:</span>{" "}
                    {tracker.currentLocation.speed.toFixed(1)} km/h
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Historique des trajets */}
        <RouteHistory />
      </div>
    </div>
  );
}