"use client"

import { useState } from "react"
import Header from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { User, Bell, Shield, Smartphone, MapPin, Battery, Save, Phone, Mail } from "lucide-react"

export default function SettingsPage() {
  const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(true)
  const [isSoundEnabled, setIsSoundEnabled] = useState(true)
  const [isGeoFenceEnabled, setIsGeoFenceEnabled] = useState(true)
  const [isFacialRecognitionEnabled, setIsFacialRecognitionEnabled] = useState(true)

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="pt-24 px-4 pb-12">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-teal-600 mb-2">Paramètres</h1>
            <p className="text-slate-600">Gérez vos préférences et la configuration de votre compte</p>
          </div>

          <Tabs defaultValue="account" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="account">
                <User className="w-4 h-4 mr-2" />
                Compte
              </TabsTrigger>
              <TabsTrigger value="notifications">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
              </TabsTrigger>
              <TabsTrigger value="security">
                <Shield className="w-4 h-4 mr-2" />
                Sécurité
              </TabsTrigger>
              <TabsTrigger value="device">
                <Smartphone className="w-4 h-4 mr-2" />
                Appareil
              </TabsTrigger>
            </TabsList>

            {/* Account Settings */}
            <TabsContent value="account" className="space-y-6">
              <Card className="border-none shadow-lg">
                <CardHeader className="bg-teal-500 text-white rounded-t-lg">
                  <CardTitle>Informations du compte</CardTitle>
                  <CardDescription className="text-teal-50">
                    Mettez à jour vos informations personnelles
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">Prénom</Label>
                      <Input id="firstName" defaultValue="Jean" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Nom</Label>
                      <Input id="lastName" defaultValue="Dupont" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue="jean.dupont@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Téléphone</Label>
                    <Input id="phone" type="tel" defaultValue="+33 6 12 34 56 78" />
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <Label htmlFor="address">Adresse</Label>
                    <Input id="address" defaultValue="123 Rue de la République, Paris" />
                  </div>
                  <Button className="w-full bg-teal-500 text-white hover:bg-teal-600">
                    <Save className="w-4 h-4 mr-2" />
                    Enregistrer les modifications
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardHeader className="bg-red-500 text-white rounded-t-lg">
                  <CardTitle>Contact d'urgence</CardTitle>
                  <CardDescription className="text-red-50">
                    Personne à contacter en cas de vol ou d'urgence
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="emergencyName">Nom du contact</Label>
                    <Input id="emergencyName" defaultValue="Marie Dupont" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emergencyPhone">Numéro de téléphone</Label>
                    <div className="flex gap-2">
                      <Input id="emergencyPhone" type="tel" defaultValue="+33 6 98 76 54 32" />
                      <Button variant="outline" size="icon">
                        <Phone className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emergencyEmail">Email</Label>
                    <div className="flex gap-2">
                      <Input id="emergencyEmail" type="email" defaultValue="marie.dupont@example.com" />
                      <Button variant="outline" size="icon">
                        <Mail className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <Button className="w-full bg-red-500 text-white hover:bg-red-600">
                    <Save className="w-4 h-4 mr-2" />
                    Enregistrer
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notifications Settings */}
            <TabsContent value="notifications" className="space-y-6">
              <Card className="border-none shadow-lg">
                <CardHeader className="bg-teal-500 text-white rounded-t-lg">
                  <CardTitle>Préférences de notifications</CardTitle>
                  <CardDescription className="text-teal-50">
                    Configurez comment vous souhaitez être alerté
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="push-notifications" className="text-base font-semibold">
                        Notifications Push
                      </Label>
                      <p className="text-sm text-slate-500">Recevez des alertes sur votre appareil</p>
                    </div>
                    <Switch
                      id="push-notifications"
                      checked={isNotificationsEnabled}
                      onCheckedChange={setIsNotificationsEnabled}
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="sound-alerts" className="text-base font-semibold">
                        Alertes sonores
                      </Label>
                      <p className="text-sm text-slate-500">Jouer un son lors des alertes</p>
                    </div>
                    <Switch id="sound-alerts" checked={isSoundEnabled} onCheckedChange={setIsSoundEnabled} />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="email-notifications" className="text-base font-semibold">
                        Notifications par email
                      </Label>
                      <p className="text-sm text-slate-500">Recevez des résumés quotidiens par email</p>
                    </div>
                    <Switch id="email-notifications" defaultChecked />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="sms-notifications" className="text-base font-semibold">
                        Alertes SMS
                      </Label>
                      <p className="text-sm text-slate-500">Messages texte pour les alertes critiques</p>
                    </div>
                    <Switch id="sms-notifications" defaultChecked />
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <Label htmlFor="notification-frequency">Fréquence des alertes</Label>
                    <Select defaultValue="immediate">
                      <SelectTrigger id="notification-frequency">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="immediate">Immédiat</SelectItem>
                        <SelectItem value="hourly">Toutes les heures</SelectItem>
                        <SelectItem value="daily">Quotidien</SelectItem>
                        <SelectItem value="weekly">Hebdomadaire</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Security Settings */}
            <TabsContent value="security" className="space-y-6">
              <Card className="border-none shadow-lg">
                <CardHeader className="bg-teal-500 text-white rounded-t-lg">
                  <CardTitle>Sécurité et confidentialité</CardTitle>
                  <CardDescription className="text-teal-50">Protégez votre compte et votre vélo</CardDescription>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="facial-recognition" className="text-base font-semibold">
                        Reconnaissance faciale
                      </Label>
                      <p className="text-sm text-slate-500">Vérifier l'identité avant l'accès</p>
                    </div>
                    <Switch
                      id="facial-recognition"
                      checked={isFacialRecognitionEnabled}
                      onCheckedChange={setIsFacialRecognitionEnabled}
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="two-factor" className="text-base font-semibold">
                        Authentification à deux facteurs
                      </Label>
                      <p className="text-sm text-slate-500">Sécurité renforcée pour votre compte</p>
                    </div>
                    <Switch id="two-factor" defaultChecked />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="geofence" className="text-base font-semibold">
                        Géolocalisation automatique
                      </Label>
                      <p className="text-sm text-slate-500">Alertes si le vélo quitte la zone définie</p>
                    </div>
                    <Switch id="geofence" checked={isGeoFenceEnabled} onCheckedChange={setIsGeoFenceEnabled} />
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <Label>Changer le mot de passe</Label>
                    <Input type="password" placeholder="Mot de passe actuel" />
                    <Input type="password" placeholder="Nouveau mot de passe" />
                    <Input type="password" placeholder="Confirmer le nouveau mot de passe" />
                    <Button variant="outline" className="w-full bg-transparent">
                      Mettre à jour le mot de passe
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Device Settings */}
            <TabsContent value="device" className="space-y-6">
              <Card className="border-none shadow-lg">
                <CardHeader className="bg-slate-700 text-white rounded-t-lg">
                  <CardTitle>Configuration de l'appareil</CardTitle>
                  <CardDescription className="text-slate-200">Paramètres du tracker BikeGuard</CardDescription>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-teal-50 rounded-lg border border-teal-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Battery className="w-5 h-5 text-teal-600" />
                        <span className="font-semibold text-teal-900">Batterie</span>
                      </div>
                      <p className="text-2xl font-bold text-teal-600">78%</p>
                      <p className="text-xs text-teal-700">5 jours restants</p>
                    </div>
                    <div className="p-4 bg-teal-50 rounded-lg border border-teal-200">
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin className="w-5 h-5 text-teal-600" />
                        <span className="font-semibold text-teal-900">GPS</span>
                      </div>
                      <p className="text-2xl font-bold text-teal-600">Actif</p>
                      <p className="text-xs text-teal-700">Précision: 5m</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <Label htmlFor="tracking-interval">Intervalle de suivi GPS</Label>
                    <Select defaultValue="30">
                      <SelectTrigger id="tracking-interval">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10">10 secondes (Haute précision)</SelectItem>
                        <SelectItem value="30">30 secondes (Recommandé)</SelectItem>
                        <SelectItem value="60">1 minute (Économie d'énergie)</SelectItem>
                        <SelectItem value="300">5 minutes (Batterie maximale)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <Label htmlFor="device-name">Nom de l'appareil</Label>
                    <Input id="device-name" defaultValue="Mon Vélo" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="device-id">ID du tracker</Label>
                    <Input id="device-id" defaultValue="BGD-2024-X7Y9" disabled className="bg-slate-100" />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="low-battery-alert" className="text-base font-semibold">
                        Alerte batterie faible
                      </Label>
                      <p className="text-sm text-slate-500">Notification à 20% de batterie</p>
                    </div>
                    <Switch id="low-battery-alert" defaultChecked />
                  </div>
                  <Button className="w-full bg-slate-700 text-white hover:bg-slate-800">
                    <Save className="w-4 h-4 mr-2" />
                    Enregistrer les paramètres
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg border-red-200">
                <CardHeader className="bg-red-500 text-white rounded-t-lg">
                  <CardTitle>Zone dangereuse</CardTitle>
                  <CardDescription className="text-red-50">Actions irréversibles</CardDescription>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <Button
                    variant="outline"
                    className="w-full text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
                  >
                    Réinitialiser l'appareil
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
                  >
                    Supprimer toutes les données
                  </Button>
                  <Button variant="destructive" className="w-full">
                    Supprimer le compte
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
