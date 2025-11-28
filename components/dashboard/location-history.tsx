import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Clock, MapPin, Navigation2, Route as RouteIcon } from "lucide-react"

type RoutePoint = {
  latitude: number
  longitude: number
  timestamp?: string
  accuracy?: number
}

export type LocationHistoryTrip = {
  id: string
  startTime: string
  endTime: string
  distance: number
  duration?: number
  avgSpeed?: number
  route?: RoutePoint[]
}

export type LocationHistoryStats = {
  totalTrips: number
  totalDistance: number
  totalDuration: number
  avgSpeed: number
  maxSpeed: number
}

interface LocationHistoryProps {
  trips: LocationHistoryTrip[]
  stats?: LocationHistoryStats | null
  loading?: boolean
}

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "short",
  })

const formatTime = (value: string) =>
  new Date(value).toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  })

const formatDistance = (value: number) =>
  value >= 1 ? `${value.toFixed(1)} km` : `${Math.round(value * 1000)} m`

export default function LocationHistoryCard({ trips, stats, loading }: LocationHistoryProps) {
  const renderSkeleton = () => (
    <div className="space-y-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={`loc-skeleton-${index}`} className="space-y-2 rounded-lg border bg-muted/50 p-3">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-3 w-full" />
        </div>
      ))}
    </div>
  )

  const renderTrip = (trip: LocationHistoryTrip) => {
    const routeStart = trip.route?.[0]
    const routeEnd = trip.route?.[trip.route.length - 1 || 0]

    return (
      <div
        key={trip.id}
        className="space-y-3 rounded-lg border border-slate-200/70 bg-white/60 p-3 shadow-sm transition-colors hover:border-teal-200"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-slate-900">{formatDate(trip.startTime)}</p>
            <p className="text-xs text-muted-foreground">
              <Clock className="mr-1 inline h-3 w-3" />
              {formatTime(trip.startTime)} • {formatTime(trip.endTime)}
            </p>
          </div>
          <Badge variant="outline" className="border-teal-200 text-teal-700">
            {formatDistance(trip.distance)}
          </Badge>
        </div>

        <div className="grid gap-2 text-xs text-muted-foreground md:grid-cols-2">
          {routeStart ? (
            <div className="flex items-center gap-2">
              <MapPin className="h-3 w-3 text-teal-500" />
              <div>
                <p className="font-medium text-slate-800">Départ</p>
                <p>
                  {routeStart.latitude.toFixed(4)}, {routeStart.longitude.toFixed(4)}
                </p>
              </div>
            </div>
          ) : null}
          {routeEnd ? (
            <div className="flex items-center gap-2">
              <Navigation2 className="h-3 w-3 text-teal-500" />
              <div>
                <p className="font-medium text-slate-800">Arrivée</p>
                <p>
                  {routeEnd.latitude.toFixed(4)}, {routeEnd.longitude.toFixed(4)}
                </p>
              </div>
            </div>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          {trip.avgSpeed !== undefined && (
            <span>
              <strong>Vitesse moy.:</strong> {trip.avgSpeed.toFixed(1)} km/h
            </span>
          )}
          {trip.duration && (
            <span>
              <strong>Durée:</strong> {Math.round(trip.duration)} min
            </span>
          )}
          {trip.route && (
            <span className="flex items-center gap-1">
              <RouteIcon className="h-3 w-3" />
              {trip.route.length} points GPS
            </span>
          )}
        </div>
      </div>
    )
  }

  return (
    <Card>
      <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle>Historique des localisations</CardTitle>
          <CardDescription>Derniers trajets enregistrés par votre tracker</CardDescription>
        </div>
        {stats ? (
          <div className="flex gap-4 text-xs text-muted-foreground">
            <div>
              <p className="font-medium text-slate-900">{stats.totalTrips}</p>
              <p>trajets</p>
            </div>
            <div>
              <p className="font-medium text-slate-900">{stats.totalDistance.toFixed(1)} km</p>
              <p>cumulés</p>
            </div>
            <div>
              <p className="font-medium text-slate-900">{stats.avgSpeed.toFixed(1)} km/h</p>
              <p>moyenne</p>
            </div>
          </div>
        ) : null}
      </CardHeader>
      <CardContent>
        {loading ? (
          renderSkeleton()
        ) : trips.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-200 p-6 text-center text-sm text-muted-foreground">
            Aucune localisation historique disponible pour le moment.
          </div>
        ) : (
          <div className="space-y-3">{trips.map(renderTrip)}</div>
        )}
      </CardContent>
    </Card>
  )
}

