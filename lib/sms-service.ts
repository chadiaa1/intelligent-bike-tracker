import { db } from './db';

export interface SMSAlert {
  to: string;
  message: string;
  priority: 'high' | 'medium' | 'low';
  type: 'theft_attempt' | 'unauthorized_access' | 'facial_recognition_failed';
}

export class SMSService {
  // Simuler l'envoi d'un SMS (pour la démo)
  private async simulateSMS(alert: SMSAlert): Promise<boolean> {
    // Afficher dans la console (pour la démo)
    console.log('╔════════════════════════════════════════╗');
    console.log('║       📱 SMS ENVOYÉ (SIMULATION)       ║');
    console.log('╚════════════════════════════════════════╝');
    console.log('📞 À:', alert.to);
    console.log('📝 Message:', alert.message);
    console.log('⚡ Priorité:', alert.priority);
    console.log('🕐 Heure:', new Date().toLocaleTimeString('fr-FR'));
    console.log('════════════════════════════════════════');

    // Sauvegarder dans la base de données
    await db.saveSMSLog({
      to: alert.to,
      message: alert.message,
      type: alert.type,
    });

    // Afficher une notification dans le navigateur
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'granted') {
        new Notification('📱 SMS BikeGuard envoyé', {
          body: `Message envoyé à ${alert.to}`,
        });
      }
    }

    return true;
  }

  // Envoyer un SMS d'alerte de vol
  async sendTheftAlert(phoneNumber: string, location: string, confidence: number): Promise<boolean> {
    const alert: SMSAlert = {
      to: phoneNumber,
      message: `🚨 ALERTE BIKEGUARD 🚨\n\nTentative d'accès NON AUTORISÉE détectée !\n\n📍 Position: ${location}\n⚠️ Confiance: ${confidence.toFixed(0)}%\n🕐 ${new Date().toLocaleString('fr-FR')}\n\nVérifiez immédiatement votre vélo !`,
      priority: 'high',
      type: 'theft_attempt',
    };

    return this.simulateSMS(alert);
  }

  // Envoyer un SMS pour reconnaissance faciale échouée
  async sendFacialRecognitionFailedAlert(
    phoneNumber: string,
    attemptCount: number,
    location: string
  ): Promise<boolean> {
    const alert: SMSAlert = {
      to: phoneNumber,
      message: `⚠️ BIKEGUARD - Accès Refusé\n\nPersonne INCONNUE détectée (Tentative #${attemptCount})\n\n📍 ${location}\n🕐 ${new Date().toLocaleString('fr-FR')}\n\nVotre vélo est toujours sécurisé.`,
      priority: 'high',
      type: 'facial_recognition_failed',
    };

    return this.simulateSMS(alert);
  }

  // Envoyer un SMS de confirmation
  async sendAccessGrantedConfirmation(phoneNumber: string, ownerName: string): Promise<boolean> {
    const alert: SMSAlert = {
      to: phoneNumber,
      message: `✅ BikeGuard\n\nAccès autorisé pour ${ownerName}\n🕐 ${new Date().toLocaleTimeString('fr-FR')}`,
      priority: 'low',
      type: 'unauthorized_access',
    };

    return this.simulateSMS(alert);
  }
}

// Export singleton
export const smsService = new SMSService();