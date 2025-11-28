export class NotificationSound {
  private audio: HTMLAudioElement | null = null;
  private context: AudioContext | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      this.audio = new Audio();
      // Créer un contexte audio pour les sons personnalisés
      try {
        this.context = new (window.AudioContext || (window as any).webkitAudioContext)();
      } catch (e) {
        console.warn('Web Audio API not supported');
      }
    }
  }

  // Jouer un son d'alerte
  playAlert(type: 'theft' | 'warning' | 'success') {
    if (!this.audio) return;

    const sounds = {
      // Sons d'alerte gratuits de Mixkit
      theft: 'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3', // Sirène d'alarme
      warning: 'https://assets.mixkit.co/active_storage/sfx/2870/2870-preview.mp3', // Alerte
      success: 'https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3', // Notification positive
    };

    this.audio.src = sounds[type];
    this.audio.volume = 0.5; // 50% de volume
    this.audio.play().catch(err => {
      console.log('Sound play failed:', err);
      // Si le son ne peut pas être joué, essayer de générer un bip
      this.playBeep(type);
    });
  }

  // Générer un bip avec Web Audio API (backup si les sons ne marchent pas)
  private playBeep(type: 'theft' | 'warning' | 'success') {
    if (!this.context) return;

    const oscillator = this.context.createOscillator();
    const gainNode = this.context.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.context.destination);

    // Fréquences différentes selon le type
    const frequencies = {
      theft: 880,    // Note élevée (alarme)
      warning: 440,  // Note moyenne
      success: 523,  // Note agréable (Do)
    };

    oscillator.frequency.value = frequencies[type];
    oscillator.type = 'sine';

    // Pattern sonore
    gainNode.gain.setValueAtTime(0.3, this.context.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.5);

    oscillator.start(this.context.currentTime);
    oscillator.stop(this.context.currentTime + 0.5);
  }

  // Faire vibrer le téléphone (si disponible)
  vibrate() {
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      // Pattern de vibration : [vibrer, pause, vibrer, pause, vibrer]
      navigator.vibrate([200, 100, 200, 100, 200]);
    }
  }

  // Jouer une séquence d'alerte critique
  playTheftAlert() {
    this.playAlert('theft');
    this.vibrate();
    
    // Répéter 3 fois
    setTimeout(() => {
      this.playAlert('theft');
      this.vibrate();
    }, 1000);
    
    setTimeout(() => {
      this.playAlert('theft');
      this.vibrate();
    }, 2000);
  }

  // Jouer une notification de succès
  playSuccessSound() {
    this.playAlert('success');
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(100); // Vibration courte
    }
  }

  // Jouer un avertissement
  playWarningSound() {
    this.playAlert('warning');
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate([100, 50, 100]); // Double vibration
    }
  }

  // Notification push (si l'utilisateur a donné la permission)
  async requestNotificationPermission() {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      console.warn('Notifications not supported');
      return false;
    }

    if (Notification.permission === 'granted') {
      return true;
    }

    if (Notification.permission !== 'denied') {
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    }

    return false;
  }

  // Envoyer une notification push
  async sendPushNotification(title: string, body: string, icon?: string) {
    const hasPermission = await this.requestNotificationPermission();
    
    if (hasPermission && typeof window !== 'undefined') {
      new Notification(title, {
        body,
        icon: icon || '/logo.png',
        badge: '/badge.png',
        vibrate: [200, 100, 200],
        tag: 'bike-guard-alert',
        requireInteraction: true, // La notification reste jusqu'à ce que l'utilisateur l'ignore
      });
    }
  }

  // Notification complète avec son + vibration + push
  async alertTheftAttempt(bikeLocation: string) {
    // Son d'alarme
    this.playTheftAlert();
    
    // Notification push
    await this.sendPushNotification(
      '🚨 ALERTE VOL !',
      `Tentative de vol détectée à ${bikeLocation}. Vérifiez immédiatement votre vélo !`,
      '/alert-icon.png'
    );
  }

  // Nettoyer les ressources
  cleanup() {
    if (this.audio) {
      this.audio.pause();
      this.audio = null;
    }
    if (this.context) {
      this.context.close();
      this.context = null;
    }
  }
}