// Mock Database - Simulates Prisma + PostgreSQL with in-memory storage

import type {
  TrackerDevice,
  Alert,
  TripHistory,
  FacialRecognitionOwner,
  UserProfile,
  GeofenceZone,
  GPSCoordinates,
} from '@/types';
import {
  SensorDataSimulator,
  generateMockTrips,
  generateMockAlerts,
} from './simulator';
import { smsService } from './sms-service';

// In-memory database (in production, this would be PostgreSQL)
class MockDatabase {
  private trackers: Map<string, TrackerDevice> = new Map();
  private alerts: Map<string, Alert> = new Map();
  private trips: Map<string, TripHistory> = new Map();
  private owners: Map<string, FacialRecognitionOwner> = new Map();
  private users: Map<string, UserProfile> = new Map();
  private geofences: Map<string, GeofenceZone> = new Map();
  private smsLogs: Array<{
  id: string;
  to: string;
  message: string;
  timestamp: string;
  type: string;
  }> = [];
  private simulators: Map<string, SensorDataSimulator> = new Map();

  constructor() {
    this.initializeMockData();
  }

  // Initialize with sample data
  private initializeMockData() {
    // Create default user
    const defaultUser: UserProfile = {
      id: 'user-1',
      name: 'Chadia EL AZZOUZI',
      email: 'chadia.elazzouzi@example.com',
      phone: '+212 6 12 34 56 78',
      createdAt: new Date('2024-01-15').toISOString(),
      notificationSettings: {
        email: true,
        sms: true,
        push: true,
        alertTypes: {
          theftAttempt: true,
          lowBattery: true,
          geofenceBreach: true,
          offline: true,
        },
      },
      trackers: ['tracker-1'],
    };
    this.users.set(defaultUser.id, defaultUser);

    // Create default tracker
    const defaultTracker: TrackerDevice = {
      id: 'tracker-1',
      name: 'Mon Vélo Principal',
      bikeModel: 'VTT Rockrider ST 520',
      status: {
        id: 'tracker-1',
        isOnline: true,
        batteryLevel: 85,
        signalStrength: 87,
        lastUpdate: new Date().toISOString(),
        isArmed: true,
        isMoving: false,
        temperature: 23,
      },
      currentLocation: {
        latitude: 33.9716,
        longitude: -6.8498,
        accuracy: 8,
        timestamp: new Date().toISOString(),
      },
      owner: {
        id: defaultUser.id,
        name: defaultUser.name,
        email: defaultUser.email,
        phone: defaultUser.phone,
      },
      createdAt: new Date('2024-01-15').toISOString(),
      lastSeen: new Date().toISOString(),
    };
    this.trackers.set(defaultTracker.id, defaultTracker);

    // Create simulator for this tracker
    const simulator = new SensorDataSimulator('tracker-1');
    this.simulators.set('tracker-1', simulator);

    // Generate mock trips
    const trips = generateMockTrips('tracker-1', 12);
    trips.forEach((trip) => this.trips.set(trip.id, trip));

    // Generate mock alerts
    const alerts = generateMockAlerts('tracker-1', 20);
    alerts.forEach((alert) => this.alerts.set(alert.id, alert));

    // Create default geofence zones
    const homeZone: GeofenceZone = {
      id: 'zone-home',
      name: 'Maison',
      type: 'safe',
      center: {
        latitude: 33.9716,
        longitude: -6.8498,
        accuracy: 10,
        timestamp: new Date().toISOString(),
      },
      radius: 100, // 100 meters
      isActive: true,
      createdAt: new Date('2024-01-15').toISOString(),
    };
    this.geofences.set(homeZone.id, homeZone);

    const workZone: GeofenceZone = {
      id: 'zone-work',
      name: 'ENSAM Rabat',
      type: 'safe',
      center: {
        latitude: 33.9766,
        longitude: -6.8556,
        accuracy: 10,
        timestamp: new Date().toISOString(),
      },
      radius: 200,
      isActive: true,
      createdAt: new Date('2024-01-15').toISOString(),
    };
    this.geofences.set(workZone.id, workZone);
  }

  // Tracker operations
  async getTracker(id: string): Promise<TrackerDevice | null> {
    return this.trackers.get(id) || null;

  
  }

  async getAllTrackers(userId: string): Promise<TrackerDevice[]> {
    return Array.from(this.trackers.values()).filter(
      (t) => t.owner.id === userId
    );
  }

  async updateTrackerLocation(
    id: string,
    location: GPSCoordinates
  ): Promise<void> {
    const tracker = this.trackers.get(id);
    if (tracker) {
      tracker.currentLocation = location;
      tracker.lastSeen = new Date().toISOString();
      tracker.status.lastUpdate = new Date().toISOString();
    }
  }

  async updateTrackerStatus(
    id: string,
    status: Partial<TrackerDevice['status']>
  ): Promise<void> {
    const tracker = this.trackers.get(id);
    if (tracker) {
      tracker.status = { ...tracker.status, ...status };
    }
  }

  // Alert operations
  async createAlert(alert: Alert): Promise<Alert> {
    this.alerts.set(alert.id, alert);
    
    // Send SMS for critical alerts
    if (alert.severity === 'critical' && alert.type === 'theft_attempt') {
      const tracker = this.trackers.get(alert.trackerId);
      if (tracker && tracker.owner.phone) {
        const location = `${alert.location.latitude.toFixed(4)}, ${alert.location.longitude.toFixed(4)}`;
        const confidence = alert.metadata?.confidence 
          ? Math.round(alert.metadata.confidence * 100) 
          : 85;
        
        // Send SMS asynchronously (don't wait for it)
        smsService.sendTheftAlert(tracker.owner.phone, location, confidence)
          .catch(err => console.error('Error sending SMS alert:', err));
      }
    }
    
    return alert;
  }

  async getAlerts(trackerId: string, limit?: number): Promise<Alert[]> {
    const trackerAlerts = Array.from(this.alerts.values())
      .filter((a) => a.trackerId === trackerId)
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );

    return limit ? trackerAlerts.slice(0, limit) : trackerAlerts;
  }

  async getUnreadAlerts(trackerId: string): Promise<Alert[]> {
    return Array.from(this.alerts.values()).filter(
      (a) => a.trackerId === trackerId && !a.isRead
    );
  }

  async markAlertAsRead(alertId: string): Promise<void> {
    const alert = this.alerts.get(alertId);
    if (alert) {
      alert.isRead = true;
    }
  }

  async resolveAlert(alertId: string): Promise<void> {
    const alert = this.alerts.get(alertId);
    if (alert) {
      alert.isResolved = true;
      alert.resolvedAt = new Date().toISOString();
    }
  }

  // Trip operations
  async getTrips(trackerId: string, limit?: number): Promise<TripHistory[]> {
    const trackerTrips = Array.from(this.trips.values())
      .filter((t) => t.trackerId === trackerId)
      .sort(
        (a, b) =>
          new Date(b.startTime).getTime() - new Date(a.startTime).getTime()
      );

    return limit ? trackerTrips.slice(0, limit) : trackerTrips;
  }

  async getTrip(id: string): Promise<TripHistory | null> {
    return this.trips.get(id) || null;
  }

  // Facial recognition operations
  async registerOwner(owner: FacialRecognitionOwner): Promise<void> {
    this.owners.set(owner.id, owner);
  }

  async getOwners(trackerId: string): Promise<FacialRecognitionOwner[]> {
    // In real implementation, this would be filtered by tracker
    return Array.from(this.owners.values());
  }

  async deleteOwner(ownerId: string): Promise<void> {
    this.owners.delete(ownerId);
  }

  // Geofence operations
  async getGeofences(trackerId: string): Promise<GeofenceZone[]> {
    return Array.from(this.geofences.values());
  }

  async createGeofence(zone: GeofenceZone): Promise<GeofenceZone> {
    this.geofences.set(zone.id, zone);
    return zone;
  }

  async deleteGeofence(zoneId: string): Promise<void> {
    this.geofences.delete(zoneId);
  }

  // User operations
  async getUser(id: string): Promise<UserProfile | null> {
    return this.users.get(id) || null;
  }

  async updateUser(
    id: string,
    updates: Partial<UserProfile>
  ): Promise<void> {
    const user = this.users.get(id);
    if (user) {
      this.users.set(id, { ...user, ...updates });
    }
  }

  // Simulator operations
  async simulateSensorData(trackerId: string) {
    const simulator = this.simulators.get(trackerId);
    const tracker = this.trackers.get(trackerId);

    if (!simulator || !tracker) return null;

    const data = simulator.simulateSensorCycle();

    // Update tracker with new data
    await this.updateTrackerLocation(trackerId, data.gps);
    await this.updateTrackerStatus(trackerId, data.status);

    // Create alerts if any
    for (const alert of data.alerts) {
      await this.createAlert(alert);
    }

    return data;
  }

  getSimulator(trackerId: string): SensorDataSimulator | undefined {
    return this.simulators.get(trackerId);
  }
  async saveSMSLog(log: {
  to: string;
  message: string;
  type: string;
  }): Promise<void> {
  this.smsLogs.push({
    id: `sms-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    ...log,
    timestamp: new Date().toISOString(),
  });
  }

  async getSMSLogs(): Promise<Array<{
  id: string;
  to: string;
  message: string;
  timestamp: string;
  type: string;
  }>> {
  return this.smsLogs.sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
  }
}

// Export singleton instance
export const db = new MockDatabase();