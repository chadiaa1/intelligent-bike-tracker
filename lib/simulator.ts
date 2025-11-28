// Data Simulator - Simulates real sensor data from ESP32, GPS, Accelerometer, GSM

import type { GPSCoordinates, AccelerometerData, TrackerStatus, Alert } from '@/types';

// Rabat, Morocco coordinates (default center)
const RABAT_CENTER = { lat: 33.9716, lng: -6.8498 };

export class SensorDataSimulator {
  private trackerId: string;
  private currentPosition: { lat: number; lng: number };
  private isMoving: boolean = false;
  private speed: number = 0;
  private batteryLevel: number = 85;
  private isArmed: boolean = true;

  constructor(trackerId: string, initialPosition = RABAT_CENTER) {
    this.trackerId = trackerId;
    this.currentPosition = { ...initialPosition };
  }

  // Simulate GPS data from GPS module (NEO-6M)
  simulateGPSData(): GPSCoordinates {
    // Add small random movement if bike is moving
    if (this.isMoving) {
      const movement = 0.0001; // ~11 meters
      this.currentPosition.lat += (Math.random() - 0.5) * movement;
      this.currentPosition.lng += (Math.random() - 0.5) * movement;
      this.speed = 10 + Math.random() * 15; // 10-25 km/h
    } else {
      this.speed = 0;
    }

    return {
      latitude: this.currentPosition.lat,
      longitude: this.currentPosition.lng,
      accuracy: 5 + Math.random() * 10, // 5-15 meters accuracy
      altitude: 100 + Math.random() * 50,
      speed: this.speed,
      heading: Math.random() * 360,
      timestamp: new Date().toISOString(),
    };
  }

  // Simulate Accelerometer data from MPU6050
  simulateAccelerometerData(): AccelerometerData {
    let x = 0,
      y = 0,
      z = 9.8; // At rest, Z-axis shows gravity

    if (this.isMoving) {
      // Add movement vibrations
      x = (Math.random() - 0.5) * 2;
      y = (Math.random() - 0.5) * 2;
      z = 9.8 + (Math.random() - 0.5) * 1;
    }

    // Simulate theft attempt (sudden movement)
    const isTheftAttempt = Math.random() < 0.02; // 2% chance
    if (isTheftAttempt && this.isArmed) {
      x = (Math.random() - 0.5) * 10;
      y = (Math.random() - 0.5) * 10;
      z = (Math.random() - 0.5) * 10;
    }

    const magnitude = Math.sqrt(x * x + y * y + z * z);

    return {
      x,
      y,
      z,
      magnitude,
      timestamp: new Date().toISOString(),
    };
  }

  // Simulate tracker status from ESP32
  simulateTrackerStatus(): TrackerStatus {
    // Battery drains slowly
    this.batteryLevel = Math.max(0, this.batteryLevel - Math.random() * 0.01);

    // Signal strength varies (GSM module)
    const signalStrength = 60 + Math.random() * 40; // 60-100%

    return {
      id: this.trackerId,
      isOnline: Math.random() > 0.05, // 95% uptime
      batteryLevel: Math.round(this.batteryLevel),
      signalStrength: Math.round(signalStrength),
      lastUpdate: new Date().toISOString(),
      isArmed: this.isArmed,
      isMoving: this.isMoving,
      temperature: 20 + Math.random() * 15, // 20-35°C
    };
  }

  // Detect theft attempt based on accelerometer
  detectTheftAttempt(accelData: AccelerometerData): boolean {
    // Threshold for sudden movement detection
    const THEFT_THRESHOLD = 15; // m/s²
    return this.isArmed && accelData.magnitude > THEFT_THRESHOLD;
  }

  // Generate alert when theft detected
  generateTheftAlert(location: GPSCoordinates): Alert {
    return {
      id: `alert-${Date.now()}`,
      trackerId: this.trackerId,
      type: 'theft_attempt',
      severity: 'critical',
      title: '🚨 Tentative de Vol Détectée!',
      message: 'Un mouvement suspect a été détecté sur votre vélo. Vérifiez immédiatement.',
      location,
      timestamp: new Date().toISOString(),
      isRead: false,
      isResolved: false,
      metadata: {
        detectionMethod: 'accelerometer',
        confidence: 0.85 + Math.random() * 0.15,
      },
    };
  }

  // Generate low battery alert
  generateLowBatteryAlert(location: GPSCoordinates): Alert {
    return {
      id: `alert-${Date.now()}`,
      trackerId: this.trackerId,
      type: 'low_battery',
      severity: this.batteryLevel < 10 ? 'high' : 'medium',
      title: '🔋 Batterie Faible',
      message: `La batterie de votre tracker est à ${Math.round(this.batteryLevel)}%. Rechargez bientôt.`,
      location,
      timestamp: new Date().toISOString(),
      isRead: false,
      isResolved: false,
    };
  }

  // Simulate complete sensor reading cycle
  simulateSensorCycle(): {
    gps: GPSCoordinates;
    accelerometer: AccelerometerData;
    status: TrackerStatus;
    alerts: Alert[];
  } {
    const gps = this.simulateGPSData();
    const accelerometer = this.simulateAccelerometerData();
    const status = this.simulateTrackerStatus();
    const alerts: Alert[] = [];

    // Check for theft attempt
    if (this.detectTheftAttempt(accelerometer)) {
      alerts.push(this.generateTheftAlert(gps));
    }

    // Check for low battery
    if (this.batteryLevel < 20 && Math.random() < 0.1) {
      alerts.push(this.generateLowBatteryAlert(gps));
    }

    return { gps, accelerometer, status, alerts };
  }

  // Control methods
  setMoving(moving: boolean) {
    this.isMoving = moving;
  }

  setArmed(armed: boolean) {
    this.isArmed = armed;
  }

  setBatteryLevel(level: number) {
    this.batteryLevel = Math.max(0, Math.min(100, level));
  }

  setPosition(lat: number, lng: number) {
    this.currentPosition = { lat, lng };
  }
}

// Generate historical route data
export function generateHistoricalRoute(
  start: GPSCoordinates,
  end: GPSCoordinates,
  points: number = 20
): GPSCoordinates[] {
  const route: GPSCoordinates[] = [];
  const latStep = (end.latitude - start.latitude) / points;
  const lngStep = (end.longitude - start.longitude) / points;

  for (let i = 0; i <= points; i++) {
    route.push({
      latitude: start.latitude + latStep * i + (Math.random() - 0.5) * 0.0001,
      longitude: start.longitude + lngStep * i + (Math.random() - 0.5) * 0.0001,
      accuracy: 5 + Math.random() * 10,
      speed: 10 + Math.random() * 20,
      timestamp: new Date(Date.now() - (points - i) * 30000).toISOString(),
    });
  }

  return route;
}

// Generate mock trip history
export function generateMockTrips(trackerId: string, count: number = 10) {
  const trips = [];
  const now = Date.now();

  for (let i = 0; i < count; i++) {
    const startTime = new Date(now - (count - i) * 24 * 60 * 60 * 1000);
    const duration = 20 + Math.random() * 60; // 20-80 minutes
    const endTime = new Date(startTime.getTime() + duration * 60 * 1000);

    const startLocation: GPSCoordinates = {
      latitude: RABAT_CENTER.lat + (Math.random() - 0.5) * 0.05,
      longitude: RABAT_CENTER.lng + (Math.random() - 0.5) * 0.05,
      accuracy: 10,
      timestamp: startTime.toISOString(),
    };

    const endLocation: GPSCoordinates = {
      latitude: RABAT_CENTER.lat + (Math.random() - 0.5) * 0.05,
      longitude: RABAT_CENTER.lng + (Math.random() - 0.5) * 0.05,
      accuracy: 10,
      timestamp: endTime.toISOString(),
    };

    const distance = 2 + Math.random() * 15; // 2-17 km
    const avgSpeed = (distance / duration) * 60; // km/h

    trips.push({
      id: `trip-${i}`,
      trackerId,
      startTime: startTime.toISOString(),
      endTime: endTime.toISOString(),
      startLocation,
      endLocation,
      distance,
      duration,
      maxSpeed: avgSpeed + Math.random() * 10,
      avgSpeed,
      route: generateHistoricalRoute(startLocation, endLocation),
    });
  }

  return trips;
}

// Generate mock alerts history
export function generateMockAlerts(trackerId: string, count: number = 15): Alert[] {
  const alertTypes: Array<Alert['type']> = [
    'theft_attempt',
    'low_battery',
    'geofence_breach',
    'offline',
    'unauthorized_movement',
  ];

  const alerts: Alert[] = [];
  const now = Date.now();

  for (let i = 0; i < count; i++) {
    const type = alertTypes[Math.floor(Math.random() * alertTypes.length)];
    const timestamp = new Date(now - Math.random() * 30 * 24 * 60 * 60 * 1000);
    const isResolved = Math.random() > 0.3;

    alerts.push({
      id: `alert-${i}`,
      trackerId,
      type,
      severity: type === 'theft_attempt' ? 'critical' : Math.random() > 0.5 ? 'high' : 'medium',
      title: getAlertTitle(type),
      message: getAlertMessage(type),
      location: {
        latitude: RABAT_CENTER.lat + (Math.random() - 0.5) * 0.05,
        longitude: RABAT_CENTER.lng + (Math.random() - 0.5) * 0.05,
        accuracy: 10,
        timestamp: timestamp.toISOString(),
      },
      timestamp: timestamp.toISOString(),
      isRead: Math.random() > 0.2,
      isResolved,
      resolvedAt: isResolved ? new Date(timestamp.getTime() + 3600000).toISOString() : undefined,
    });
  }

  return alerts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

function getAlertTitle(type: Alert['type']): string {
  const titles = {
    theft_attempt: '🚨 Tentative de Vol',
    low_battery: '🔋 Batterie Faible',
    geofence_breach: '📍 Zone de Sécurité',
    offline: '📡 Tracker Hors Ligne',
    unauthorized_movement: '⚠️ Mouvement Non Autorisé',
  };
  return titles[type];
}

function getAlertMessage(type: Alert['type']): string {
  const messages = {
    theft_attempt: 'Un mouvement suspect a été détecté sur votre vélo.',
    low_battery: 'La batterie de votre tracker est faible. Rechargez bientôt.',
    geofence_breach: 'Votre vélo a quitté la zone de sécurité définie.',
    offline: 'Le tracker ne répond plus. Vérifiez la connexion.',
    unauthorized_movement: 'Votre vélo a bougé alors que le tracker était armé.',
  };
  return messages[type];
}