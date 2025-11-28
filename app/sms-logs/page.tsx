"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageSquare, Phone, Clock, AlertTriangle, RefreshCw } from "lucide-react";
import Header from "@/components/header";


interface SMSLog {
  to: string;
  message: string;
  timestamp: string;
  type: string;
}

export default function SMSLogsPage() {
  const [logs, setLogs] = useState<SMSLog[]>([]);

  const fetchLogs = async () => {
    const response = await fetch('/api/sms-logs');
    const data = await response.json();
    if (data.success) {
      setLogs(data.data);
    }
  };

  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="pt-24 px-4 pb-12">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-teal-600 mb-2">
              📱 Historique des SMS
            </h1>
            <p className="text-slate-600">
              Journal des alertes SMS envoyées (Simulation pour démo)
            </p>
          </div>

          {/* Test Buttons */}
          <div className="mb-6 flex gap-4">
            <Button
              onClick={async () => {
                await fetch('/api/sms-alert', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    type: 'theft_attempt',
                    trackerId: 'tracker-1',
                    phoneNumber: '+212 6 12 34 56 78',
                    location: 'Rabat, Maroc',
                    confidence: 25,
                  }),
                });
                fetchLogs();
              }}
              className="bg-red-500 hover:bg-red-600 text-white"
            >
              🚨 Tester SMS Vol
            </Button>

            <Button
              onClick={async () => {
                await fetch('/api/sms-alert', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    type: 'facial_recognition_failed',
                    trackerId: 'tracker-1',
                    phoneNumber: '+212 6 12 34 56 78',
                    location: 'Rabat, Maroc',
                    confidence: 25,
                  }),
                });
                fetchLogs();
              }}
              className="bg-orange-500 hover:bg-orange-600 text-white"
            >
              ⚠️ Tester SMS Accès Refusé
            </Button>

            <Button
              onClick={async () => {
                await fetch('/api/sms-alert', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    type: 'access_granted',
                    trackerId: 'tracker-1',
                    phoneNumber: '+212 6 12 34 56 78',
                    ownerName: 'Chadia EL AZZOUZI',
                  }),
                });
                fetchLogs();
              }}
              className="bg-green-500 hover:bg-green-600 text-white"
            >
              ✅ Tester SMS Succès
            </Button>

            <Button
              onClick={() => fetchLogs()}
              variant="outline"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Actualiser
            </Button>
          </div>

          <div className="grid gap-6">
            {logs.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <MessageSquare className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-lg font-medium">Aucun SMS envoyé</p>
                  <p className="text-sm text-muted-foreground">
                    Les alertes SMS apparaîtront ici
                  </p>
                </CardContent>
              </Card>
            ) : (
              logs.map((log, index) => (
                <Card key={index} className="border-l-4 border-l-teal-500">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Phone className="h-4 w-4 text-teal-600" />
                        {log.to}
                      </CardTitle>
                      <Badge
                        variant={
                          log.type === 'theft_attempt'
                            ? 'destructive'
                            : log.type === 'facial_recognition_failed'
                            ? 'default'
                            : 'secondary'
                        }
                      >
                        {log.type === 'theft_attempt'
                          ? '🚨 Vol'
                          : log.type === 'facial_recognition_failed'
                          ? '⚠️ Accès refusé'
                          : '✅ Confirmé'}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-slate-100 rounded-lg p-4 mb-4 font-mono text-sm whitespace-pre-wrap">
                      {log.message}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      {new Date(log.timestamp).toLocaleString('fr-FR')}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          <Card className="mt-8 bg-blue-50 border-blue-200">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-blue-900 mb-1">
                    Mode Simulation (Démo)
                  </p>
                  <p className="text-sm text-blue-800">
                    Les SMS ne sont pas réellement envoyés. En production, ils seraient envoyés via Twilio ou un opérateur marocain (Maroc Telecom, Orange, Inwi).
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}