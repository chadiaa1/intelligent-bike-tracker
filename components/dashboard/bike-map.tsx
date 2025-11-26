"use client"

import { Card } from "@/components/ui/card"
import { MapPin, Navigation2, Route, Maximize2, Layers } from "lucide-react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function BikeMap() {
  const [zoom, setZoom] = useState(14)
  const [showRouteHistory, setShowRouteHistory] = useState(false)
  const [mapLoaded, setMapLoaded] = useState(false)

  const bikeLocation = {
    lat: 48.8566,
    lng: 2.3522,
    address: "75 Rue de Rivoli, Paris",
  }

  useEffect(() => {
    const timer = setTimeout(() => setMapLoaded(true), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <Card className="p-6 bg-white border-slate-200 shadow-xl overflow-hidden">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-teal-600">Localisation du Vélo</h2>
          <p className="text-sm text-slate-600 mt-1 flex items-center gap-1">
            <MapPin size={14} className="text-teal-600" />
            {bikeLocation.address}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={showRouteHistory ? "default" : "ghost"}
            size="sm"
            onClick={() => setShowRouteHistory(!showRouteHistory)}
            className={showRouteHistory ? "bg-teal-600 hover:bg-teal-700 text-white text-xs" : "text-xs"}
          >
            <Route size={14} className="mr-1" />
            Historique
          </Button>
          <div className="p-2 bg-teal-600 rounded-lg">
            <Layers className="text-white" size={20} />
          </div>
        </div>
      </div>

      <div className="relative h-96 bg-slate-100 rounded-xl overflow-hidden mb-4 border-2 border-slate-200 shadow-inner">
        {/* Grid background for map placeholder */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,.1)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,.1)_1px,transparent_1px)] bg-[size:20px_20px]" />

        {/* Route history overlay */}
        {showRouteHistory && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-5">
            <defs>
              <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(20, 184, 166, 0.8)" />
                <stop offset="50%" stopColor="rgba(20, 184, 166, 0.5)" />
                <stop offset="100%" stopColor="rgba(71, 85, 105, 0.8)" />
              </linearGradient>
            </defs>
            <path
              d="M 50 50 Q 150 100, 250 150 T 450 250 T 650 200"
              stroke="url(#routeGradient)"
              strokeWidth="4"
              fill="none"
              strokeDasharray="8,4"
              className="animate-pulse"
            />
            <circle cx="50" cy="50" r="6" fill="#14b8a6" className="drop-shadow-lg" />
            <circle cx="250" cy="150" r="6" fill="#14b8a6" className="drop-shadow-lg" />
            <circle cx="650" cy="200" r="6" fill="#475569" className="drop-shadow-lg" />
          </svg>
        )}

        {/* Bike marker with teal animation */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="relative">
            <div className="absolute inset-0 animate-ping bg-teal-500 rounded-full opacity-40 blur-sm scale-150" />
            <div className="absolute inset-0 animate-pulse bg-teal-400 rounded-full opacity-30 blur-md scale-125" />
            <div className="w-5 h-5 bg-teal-500 rounded-full border-3 border-white shadow-2xl relative z-10">
              <div className="absolute inset-0 rounded-full bg-white opacity-50 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Map controls */}
        <div className="absolute bottom-4 right-4 flex flex-col gap-2 z-20">
          <button
            onClick={() => setZoom(zoom + 1)}
            className="p-2.5 bg-white border-2 border-slate-300 rounded-lg hover:bg-teal-50 hover:border-teal-400 transition shadow-lg hover:shadow-xl font-bold text-slate-700"
          >
            +
          </button>
          <button
            onClick={() => setZoom(Math.max(1, zoom - 1))}
            className="p-2.5 bg-white border-2 border-slate-300 rounded-lg hover:bg-teal-50 hover:border-teal-400 transition shadow-lg hover:shadow-xl font-bold text-slate-700"
          >
            −
          </button>
          <button className="p-2.5 bg-teal-600 border-2 border-teal-700 rounded-lg hover:bg-teal-700 transition shadow-lg hover:shadow-xl">
            <Navigation2 size={16} className="text-white" />
          </button>
          <button className="p-2.5 bg-white border-2 border-slate-300 rounded-lg hover:bg-teal-50 hover:border-teal-400 transition shadow-lg hover:shadow-xl">
            <Maximize2 size={16} className="text-slate-700" />
          </button>
        </div>

        {/* Live indicator */}
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full border-2 border-teal-400 shadow-lg">
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="w-2.5 h-2.5 bg-teal-500 rounded-full animate-pulse" />
              <div className="absolute inset-0 w-2.5 h-2.5 bg-teal-500 rounded-full animate-ping" />
            </div>
            <span className="text-xs font-semibold text-teal-700">En direct</span>
          </div>
        </div>

        {/* Leaflet attribution */}
        <div className="absolute bottom-2 left-2 text-[10px] text-slate-500 bg-white/80 px-2 py-1 rounded">
          © OpenStreetMap contributors
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-3 bg-teal-50 rounded-lg border border-teal-200">
          <div className="text-xs text-teal-700 font-medium mb-1">Latitude</div>
          <div className="text-sm font-mono font-bold text-teal-900">{bikeLocation.lat.toFixed(4)}°</div>
        </div>
        <div className="p-3 bg-teal-50 rounded-lg border border-teal-200">
          <div className="text-xs text-teal-700 font-medium mb-1">Longitude</div>
          <div className="text-sm font-mono font-bold text-teal-900">{bikeLocation.lng.toFixed(4)}°</div>
        </div>
      </div>

      {/* Note: To fully integrate Leaflet, uncomment and use the react-leaflet components:
      
      import dynamic from 'next/dynamic'
      const MapContainer = dynamic(() => import('react-leaflet').then(mod => mod.MapContainer), { ssr: false })
      const TileLayer = dynamic(() => import('react-leaflet').then(mod => mod.TileLayer), { ssr: false })
      const Marker = dynamic(() => import('react-leaflet').then(mod => mod.Marker), { ssr: false })
      
      Then replace the placeholder div with:
      <MapContainer center={[bikeLocation.lat, bikeLocation.lng]} zoom={zoom} className="h-96 rounded-xl">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={[bikeLocation.lat, bikeLocation.lng]} />
      </MapContainer>
      */}
    </Card>
  )
}
