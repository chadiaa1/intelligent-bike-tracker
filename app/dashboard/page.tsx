"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NotificationSound } from '@/lib/notification-sound';
import { 
  MapPin, 
  Battery, 
  Signal, 
  Activity, 
  Shield, 
  ShieldOff, 
  RefreshCw,
  AlertTriangle,
  Navigation,
  Share2,
} from "lucide-react";
import type { TrackerDevice, Alert as AlertType } from "@/types";
import LocationHistoryCard, {
  LocationHistoryStats,
  LocationHistoryTrip,
} from "@/components/dashboard/location-history";

// Dynamically import map component (only on client side)
const MapView = dynamic(() => import("@/components/dashboard/map-view"), {
  ssr: false,
  loading: () => (
    <div className="h-[500px] w-full bg-muted animate-pulse rounded-lg flex items-center justify-center">
      <p className="text-muted-foreground">Chargement de la carte...</p>
    </div>
  ),
});

const sound = new NotificationSound();


export default function DashboardPage() {
  const [tracker, setTracker] = useState<TrackerDevice | null>(null);
  const [alerts, setAlerts] = useState<AlertType[]>([]);
  const [loading, setLoading] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [shareFeedback, setShareFeedback] = useState<"copied" | "error" | null>(null);
  const [userLocation, setUserLocation] = useState<{
    latitude: number;
    longitude: number;
    accuracy?: number;
    timestamp?: number;
  } | null>(null);
  const [isRequestingLocation, setIsRequestingLocation] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [locationHistory, setLocationHistory] = useState<LocationHistoryTrip[]>([]);
  const [locationHistoryStats, setLocationHistoryStats] = useState<LocationHistoryStats | null>(null);
  const [locationHistoryLoading, setLocationHistoryLoading] = useState(true);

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

  // Fetch location history
  const fetchLocationHistory = async () => {
    try {
      setLocationHistoryLoading(true);
      const response = await fetch("/api/trips?trackerId=tracker-1&limit=5");
      const data = await response.json();
      if (data.success) {
        setLocationHistory(data.data);
        setLocationHistoryStats(data.stats);
      }
    } catch (error) {
      console.error("Error fetching location history:", error);
    } finally {
      setLocationHistoryLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchTrackerData(), fetchAlerts(), fetchLocationHistory()]);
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
      fetchLocationHistory();
    }, 5000);

    return () => clearInterval(interval);
  }, [autoRefresh]);
 
  // Trigger notification only for newly received theft attempts
  const lastAlertIdRef = useRef<string | null>(null);
  const geoWatchIdRef = useRef<number | null>(null);
  useEffect(() => {
    if (!alerts.length) return;

    const latestAlert = alerts[0];
    const latestId = latestAlert.id ?? `${latestAlert.type}-${latestAlert.timestamp}`;

    if (
      latestAlert.type === "theft_attempt" &&
      latestId !== lastAlertIdRef.current
    ) {
      sound.playAlert("theft");
      sound.vibrate();
      lastAlertIdRef.current = latestId;
    }
  }, [alerts]);

  useEffect(() => {
    return () => {
      if (
        geoWatchIdRef.current !== null &&
        typeof navigator !== "undefined" &&
        navigator.geolocation
      ) {
        navigator.geolocation.clearWatch(geoWatchIdRef.current);
      }
    };
  }, []);

  const shareLocation = async () => {
    if (!tracker) return;
    const { latitude, longitude } = tracker.currentLocation;
    const mapsUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;
    const shareData = {
      title: tracker.name,
      text: `Suivez ${tracker.name} en temps réel:`,
      url: mapsUrl,
    };

    try {
      if (
        typeof navigator !== "undefined" &&
        "share" in navigator &&
        typeof navigator.share === "function"
      ) {
        await navigator.share(shareData);
      } else if (
        typeof navigator !== "undefined" &&
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === "function"
      ) {
        await navigator.clipboard.writeText(mapsUrl);
        setShareFeedback("copied");
      } else {
        setShareFeedback("error");
      }
    } catch (error) {
      console.error("Error sharing location:", error);
      setShareFeedback("error");
    }
  };

  useEffect(() => {
    if (!shareFeedback) return;
    const timer = setTimeout(() => setShareFeedback(null), 3000);
    return () => clearTimeout(timer);
  }, [shareFeedback]);

  const requestUserLocation = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setLocationError(
        "La localisation n'est pas supportée sur cet appareil."
      );
      return;
    }

    setLocationError(null);
    setIsRequestingLocation(true);

    if (geoWatchIdRef.current !== null) {
      navigator.geolocation.clearWatch(geoWatchIdRef.current);
    }

    geoWatchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        setUserLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: position.timestamp,
        });
        setIsRequestingLocation(false);
      },
      (error) => {
        const message =
          error.code === error.PERMISSION_DENIED
            ? "Autorisez l'accès à la localisation pour afficher votre position."
            : "Impossible de récupérer votre position.";
        setLocationError(message);
        setIsRequestingLocation(false);
      },
      {
        enableHighAccuracy: true,
        maximumAge: 1000,
        timeout: 10000,
      }
    );
  };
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

  const mapMarkers: Array<{
    position: [number, number];
    popup: string;
    icon?: "bike" | "user";
  }> = [
    {
      position: [
        tracker.currentLocation.latitude,
        tracker.currentLocation.longitude,
      ],
      popup: `${tracker.name} - ${new Date(
        tracker.currentLocation.timestamp
      ).toLocaleString("fr-FR")}`,
      icon: "bike",
    },
  ];

  if (userLocation) {
    mapMarkers.push({
      position: [userLocation.latitude, userLocation.longitude],
      popup: `Votre position${
        userLocation.accuracy
          ? ` (± ${Math.round(userLocation.accuracy)} m)`
          : ""
      }`,
      icon: "user",
    });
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
          <Button
            variant="outline"
            onClick={() => sound.playTheftAlert()}
            className="gap-2"
          >
            🔊 Test Alarme
          </Button>
        </div>
      </div>

      {/* Status Cards */}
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

      {/* Main Content Tabs */}
      <Tabs defaultValue="map" className="space-y-4">
        <TabsList>
          <TabsTrigger value="map">
            <MapPin className="h-4 w-4 mr-2" />
            Carte GPS
          </TabsTrigger>
          <TabsTrigger value="alerts">
            <AlertTriangle className="h-4 w-4 mr-2" />
            Alertes
            {alerts.filter((a) => !a.isRead).length > 0 && (
              <Badge variant="destructive" className="ml-2 px-1.5 py-0.5 text-xs">
                {alerts.filter((a) => !a.isRead).length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="map" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>Localisation en Temps Réel</CardTitle>
                <CardDescription>
                  Position GPS actuelle de votre vélo et de votre appareil
                </CardDescription>
              </div>
              <div className="flex flex-col items-start gap-2 sm:items-end">
                <div className="flex flex-wrap items-center gap-2">
                  <Button variant="outline" size="sm" className="gap-2" onClick={shareLocation}>
                    <Share2 className="h-4 w-4" />
                    Partager
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="gap-2"
                    onClick={requestUserLocation}
                    disabled={isRequestingLocation}
                  >
                    <Navigation className="h-4 w-4" />
                    {userLocation ? "Actualiser ma position" : "Utiliser ma position"}
                  </Button>
                </div>
                <div className="flex flex-col items-start gap-1 text-xs sm:items-end">
                  {shareFeedback === "copied" && (
                    <span className="text-green-600">Lien copié dans le presse-papiers</span>
                  )}
                  {shareFeedback === "error" && (
                    <span className="text-red-600">Partage indisponible dans ce navigateur</span>
                  )}
                  {locationError && <span className="text-red-600">{locationError}</span>}
                  {isRequestingLocation && !locationError && (
                    <span className="text-muted-foreground">Recherche de votre position...</span>
                  )}
                  {userLocation && !isRequestingLocation && !locationError && (
                    <span className="text-muted-foreground">
                      Dernière mise à jour:{" "}
                      {userLocation.timestamp
                        ? new Date(userLocation.timestamp).toLocaleTimeString("fr-FR")
                        : "—"}
                    </span>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <MapView
                center={[
                  tracker.currentLocation.latitude,
                  tracker.currentLocation.longitude,
                ]}
                zoom={15}
                markers={mapMarkers}
              />
              <div className="mt-4 p-4 bg-muted rounded-lg">
                <h4 className="font-semibold mb-2">Coordonnées GPS du vélo</h4>
                <div className="grid grid-cols-1 gap-2 text-sm md:grid-cols-2">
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
                    {tracker.currentLocation.accuracy.toFixed(1)} m
                  </div>
                  {typeof tracker.currentLocation.speed === "number" && (
                    <div>
                      <span className="text-muted-foreground">Vitesse:</span>{" "}
                      {tracker.currentLocation.speed.toFixed(1)} km/h
                    </div>
                  )}
                </div>
                {userLocation ? (
                  <div className="mt-4 rounded-lg border bg-background p-4">
                    <h5 className="text-sm font-semibold mb-2">Votre position actuelle</h5>
                    <div className="grid grid-cols-1 gap-2 text-sm md:grid-cols-2">
                      <div>
                        <span className="text-muted-foreground">Latitude:</span>{" "}
                        {userLocation.latitude.toFixed(6)}
                      </div>
                      <div>
                        <span className="text-muted-foreground">Longitude:</span>{" "}
                        {userLocation.longitude.toFixed(6)}
                      </div>
                      <div>
                        <span className="text-muted-foreground">Précision:</span>{" "}
                        {userLocation.accuracy ? `${Math.round(userLocation.accuracy)} m` : "—"}
                      </div>
                      {userLocation.timestamp && (
                        <div>
                          <span className="text-muted-foreground">Relevé à:</span>{" "}
                          {new Date(userLocation.timestamp).toLocaleTimeString("fr-FR")}
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <p className="mt-4 text-sm text-muted-foreground">
                    Activez votre localisation pour afficher votre position sur la carte.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          {alerts.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <AlertTriangle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-lg font-medium">Aucune alerte</p>
                <p className="text-sm text-muted-foreground">
                  Tout est en ordre avec votre vélo
                </p>
              </CardContent>
            </Card>
          ) : (
            alerts.map((alert) => (
              <Card key={alert.id} className={!alert.isRead ? "border-primary" : ""}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-base">{alert.title}</CardTitle>
                      <CardDescription>{alert.message}</CardDescription>
                    </div>
                    <Badge
                      variant={
                        alert.severity === "critical"
                          ? "destructive"
                          : alert.severity === "high"
                          ? "default"
                          : "secondary"
                      }
                    >
                      {alert.severity}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>
                      {new Date(alert.timestamp).toLocaleString("fr-FR")}
                    </span>
                    {alert.isResolved && (
                      <Badge variant="outline" className="text-green-500">
                        Résolu
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>

      <LocationHistoryCard
        trips={locationHistory}
        stats={locationHistoryStats}
        loading={locationHistoryLoading}
      />
    </div>
  );
}