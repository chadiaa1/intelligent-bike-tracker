import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Pricing from "@/components/pricing";
import {
  Shield,
  MapPin,
  Bell,
  Smartphone,
  Battery,
  Camera,
  ArrowRight,
  CheckCircle2,
  Zap,
  Lock,
  TrendingUp,
  Users,
  Globe,
  Star,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 via-white to-slate-50">

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="mb-4 bg-teal-500 text-white hover:bg-teal-600 px-4 py-1">
              🚀 Technologie IoT + Intelligence Artificielle
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 leading-tight">
              Protégez votre vélo avec{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-teal-600">
                BikeGuard
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-10 leading-relaxed">
              Système antivol intelligent combinant GPS en temps réel, reconnaissance faciale
              par IA et alertes instantanées pour une sécurité maximale.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all"
                >
                  Voir le Dashboard
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/settings/facial-recognition">
                <Button size="lg" variant="outline" className="px-8 py-6 text-lg border-2">
                  Tester l'IA
                  <Camera className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-teal-500" />
                <span>98% taux de récupération</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-teal-500" />
                <span>Surveillance 24/7</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-teal-500" />
                <span>Installation en 5 min</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-slate-100 text-slate-700 hover:bg-slate-200">
              Fonctionnalités
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Technologie de pointe
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Une protection complète grâce à l'intelligence artificielle et l'IoT
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <Card className="border-2 border-teal-100 hover:border-teal-300 hover:shadow-xl transition-all group">
              <CardHeader>
                <div className="h-14 w-14 bg-gradient-to-br from-teal-400 to-teal-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                  <MapPin className="h-7 w-7 text-white" />
                </div>
                <CardTitle className="text-xl">Localisation GPS Précise</CardTitle>
                <CardDescription className="text-base">
                  Suivez votre vélo en temps réel avec une précision de 5 mètres. 
                  Historique complet des déplacements et trajets.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 2 */}
            <Card className="border-2 border-blue-100 hover:border-blue-300 hover:shadow-xl transition-all group">
              <CardHeader>
                <div className="h-14 w-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                  <Camera className="h-7 w-7 text-white" />
                </div>
                <CardTitle className="text-xl">Reconnaissance Faciale IA</CardTitle>
                <CardDescription className="text-base">
                  Vérification biométrique par intelligence artificielle. 
                  Seuls les propriétaires autorisés peuvent accéder au vélo.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 3 */}
            <Card className="border-2 border-red-100 hover:border-red-300 hover:shadow-xl transition-all group">
              <CardHeader>
                <div className="h-14 w-14 bg-gradient-to-br from-red-400 to-red-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                  <Bell className="h-7 w-7 text-white" />
                </div>
                <CardTitle className="text-xl">Alertes Instantanées</CardTitle>
                <CardDescription className="text-base">
                  Notifications push, SMS et email en moins de 30 secondes. 
                  Détection automatique des mouvements suspects.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 4 */}
            <Card className="border-2 border-purple-100 hover:border-purple-300 hover:shadow-xl transition-all group">
              <CardHeader>
                <div className="h-14 w-14 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                  <Shield className="h-7 w-7 text-white" />
                </div>
                <CardTitle className="text-xl">Zones Géographiques</CardTitle>
                <CardDescription className="text-base">
                  Définissez des zones de sécurité personnalisées. 
                  Alerte immédiate si le vélo quitte la zone autorisée.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 5 */}
            <Card className="border-2 border-green-100 hover:border-green-300 hover:shadow-xl transition-all group">
              <CardHeader>
                <div className="h-14 w-14 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                  <Battery className="h-7 w-7 text-white" />
                </div>
                <CardTitle className="text-xl">Autonomie Longue Durée</CardTitle>
                <CardDescription className="text-base">
                  Jusqu'à 7 jours d'autonomie en mode normal. 
                  Alertes intelligentes de batterie faible.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Feature 6 */}
            <Card className="border-2 border-orange-100 hover:border-orange-300 hover:shadow-xl transition-all group">
              <CardHeader>
                <div className="h-14 w-14 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                  <Smartphone className="h-7 w-7 text-white" />
                </div>
                <CardTitle className="text-xl">Application Intuitive</CardTitle>
                <CardDescription className="text-base">
                  Interface moderne et facile à utiliser. 
                  Compatible iOS, Android et Web.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-teal-500 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-90" />
              <p className="text-5xl font-bold mb-2">98%</p>
              <p className="text-teal-100 text-lg">Taux de récupération</p>
            </div>
            <div className="text-center">
              <Zap className="h-12 w-12 mx-auto mb-4 opacity-90" />
              <p className="text-5xl font-bold mb-2">&lt;30s</p>
              <p className="text-teal-100 text-lg">Temps de réponse</p>
            </div>
            <div className="text-center">
              <Users className="h-12 w-12 mx-auto mb-4 opacity-90" />
              <p className="text-5xl font-bold mb-2">10K+</p>
              <p className="text-teal-100 text-lg">Utilisateurs actifs</p>
            </div>
            <div className="text-center">
              <Globe className="h-12 w-12 mx-auto mb-4 opacity-90" />
              <p className="text-5xl font-bold mb-2">24/7</p>
              <p className="text-teal-100 text-lg">Support disponible</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-slate-100 text-slate-700 hover:bg-slate-200">
              Comment ça marche
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Simple et efficace
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Trois étapes pour sécuriser votre vélo
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="h-16 w-16 bg-teal-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-lg">
                1
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Installez le tracker</h3>
              <p className="text-slate-600">
                Fixez le dispositif BikeGuard sur votre vélo en moins de 5 minutes. 
                Aucun outil nécessaire.
              </p>
            </div>

            <div className="text-center">
              <div className="h-16 w-16 bg-teal-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-lg">
                2
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Configurez l'app</h3>
              <p className="text-slate-600">
                Téléchargez l'application, créez votre compte et enregistrez votre visage 
                pour la reconnaissance faciale.
              </p>
            </div>

            <div className="text-center">
              <div className="h-16 w-16 bg-teal-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-lg">
                3
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Roulez en toute sécurité</h3>
              <p className="text-slate-600">
                Votre vélo est protégé 24/7. Recevez des alertes instantanées en cas 
                de tentative de vol.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <Pricing />

      {/* Testimonials */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-slate-100 text-slate-700 hover:bg-slate-200">
              Témoignages
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Ils nous font confiance
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-600 mb-4">
                  "Grâce à BikeGuard, mon vélo a été retrouvé en moins de 2 heures après le vol. 
                  La localisation GPS est incroyablement précise !"
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold">
                    M
                  </div>
                  <div>
                    <p className="font-semibold">Marie Dubois</p>
                    <p className="text-sm text-slate-500">Paris, France</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-600 mb-4">
                  "La reconnaissance faciale est géniale ! Plus besoin de clés physiques. 
                  C'est simple, rapide et très sécurisé."
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                    A
                  </div>
                  <div>
                    <p className="font-semibold">Ahmed Benali</p>
                    <p className="text-sm text-slate-500">Casablanca, Maroc</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-600 mb-4">
                  "Les alertes instantanées m'ont permis d'intervenir immédiatement. 
                  Un investissement qui en vaut vraiment la peine !"
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                    S
                  </div>
                  <div>
                    <p className="font-semibold">Sophie Martin</p>
                    <p className="text-sm text-slate-500">Lyon, France</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-teal-500 to-teal-600 border-none shadow-2xl overflow-hidden">
            <CardContent className="p-12 text-center text-white">
              <Lock className="h-16 w-16 mx-auto mb-6 opacity-90" />
              <h2 className="text-4xl font-bold mb-4">
                Prêt à protéger votre vélo ?
              </h2>
              <p className="text-teal-100 mb-8 text-xl max-w-2xl mx-auto">
                Rejoignez des milliers de cyclistes qui ont déjà sécurisé leur vélo avec BikeGuard
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/dashboard">
                  <Button
                    size="lg"
                    className="bg-white text-teal-600 hover:bg-teal-50 px-8 py-6 text-lg font-semibold"
                  >
                    Commencer Maintenant
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/alerts">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold"
                  >
                    Voir les Alertes
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-teal-500 rounded-full"></div>
                <span className="font-bold text-xl text-teal-600">BikeGuard</span>
              </div>
              <p className="text-slate-600 text-sm">
                Système antivol intelligent pour vélos utilisant l'IoT et l'intelligence artificielle.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-slate-900 mb-4">Produit</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link href="/dashboard" className="hover:text-teal-600">Dashboard</Link></li>
                <li><Link href="/alerts" className="hover:text-teal-600">Alertes</Link></li>
                <li><Link href="/settings" className="hover:text-teal-600">Paramètres</Link></li>
                <li><Link href="/settings/facial-recognition" className="hover:text-teal-600">Reconnaissance Faciale</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-slate-900 mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="#" className="hover:text-teal-600">Documentation</a></li>
                <li><a href="#" className="hover:text-teal-600">FAQ</a></li>
                <li><a href="#" className="hover:text-teal-600">Contact</a></li>
                <li><a href="#" className="hover:text-teal-600">Support 24/7</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-slate-900 mb-4">Légal</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="#" className="hover:text-teal-600">Confidentialité</a></li>
                <li><a href="#" className="hover:text-teal-600">Conditions</a></li>
                <li><a href="#" className="hover:text-teal-600">Cookies</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t pt-8 text-center text-slate-600">
            <p className="mb-2">
              © 2024 BikeGuard. Tous droits réservés.
            </p>
            <p className="text-sm">
              Projet de fin d'études - ENSAM Rabat | Data Science, AI & Digital Health
            </p>
            <p className="text-sm font-semibold text-teal-600 mt-1">
              Développé par Chadia EL AZZOUZI
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}