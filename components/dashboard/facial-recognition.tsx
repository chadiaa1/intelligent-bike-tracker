"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Camera, CheckCircle, AlertCircle, Scan } from "lucide-react"
import { useState } from "react"

export default function FacialRecognition() {
  const [isScanning, setIsScanning] = useState(false)
  const [isVerified, setIsVerified] = useState(true)

  const handleScan = () => {
    setIsScanning(true)
    setTimeout(() => {
      setIsScanning(false)
      setIsVerified(true)
    }, 2000)
  }

  return (
    <Card className="p-6 bg-white border-slate-200 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-900">Reconnaissance Faciale</h2>
        <div className="p-2 bg-teal-500 rounded-lg">
          <Scan className="text-white" size={20} />
        </div>
      </div>

      <div className="space-y-4">
        <div className="relative h-64 bg-slate-800 rounded-xl overflow-hidden border-2 border-slate-300 flex items-center justify-center shadow-inner">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,184,166,.2)_0%,transparent_70%)]" />
          <Camera size={48} className="text-slate-400 opacity-60" />

          {isScanning && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <div className="w-32 h-32 border-4 border-teal-400 rounded-xl animate-pulse shadow-lg" />
              <div className="absolute w-40 h-40 border-2 border-teal-300 rounded-xl animate-ping" />
            </div>
          )}
        </div>

        <div
          className={`p-4 rounded-xl flex items-start gap-3 border-2 ${
            isVerified ? "bg-teal-50 border-teal-300" : "bg-slate-50 border-slate-300"
          }`}
        >
          <div className="mt-0.5">
            {isVerified ? (
              <CheckCircle size={20} className="text-teal-600" />
            ) : (
              <AlertCircle size={20} className="text-slate-600" />
            )}
          </div>
          <div className="flex-1">
            <div className="font-semibold text-sm text-slate-900">
              {isVerified ? "Propriétaire Vérifié" : "Vérification en Attente"}
            </div>
            <div className="text-xs text-slate-700 mt-1">
              {isVerified
                ? "Accès autorisé - Vous êtes le propriétaire du vélo"
                : "Cliquez sur Scanner pour vérifier votre identité"}
            </div>
          </div>
        </div>

        <Button
          onClick={handleScan}
          disabled={isScanning}
          className="w-full bg-teal-500 text-white hover:bg-teal-600 disabled:opacity-50 shadow-md"
        >
          {isScanning ? "Scan en cours..." : "Scanner Visage"}
        </Button>

        <div className="text-xs text-slate-700 p-3 bg-slate-50 rounded-lg border border-slate-200">
          La reconnaissance faciale protège votre vélo en veillant à ce que seul le propriétaire autorisé puisse y
          accéder.
        </div>
      </div>
    </Card>
  )
}
