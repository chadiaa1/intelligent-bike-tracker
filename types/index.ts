export type AlertType =
  | "theft_attempt"
  | "low_battery"
  | "geofence_breach"
  | "offline"
  | "unauthorized_movement";

export type AlertSeverity = "low" | "medium" | "high" | "critical";

export interface GPSCoordinates {
  latitude: number;
  longitude: number;
  accuracy?: number;
  altitude?: number;
  speed?: number;
  heading?: number;
  timestamp: string;
}

export interface AccelerometerData {
  x: number;
  y: number;
  z: number;
  magnitude: number;
  timestamp: string;
}

export interface TrackerStatus {
  id: string;
  isOnline: boolean;
  batteryLevel: number;
  signalStrength: number;
  lastUpdate: string;
  isArmed: boolean;
  isMoving: boolean;
  temperature?: number;
}

export interface TrackerOwner {
  id: string;
  name: string;
  email: string;
  phone?: string;
}

export interface TrackerDevice {
  id: string;
  name: string;
  bikeModel: string;
  status: TrackerStatus;
  currentLocation: GPSCoordinates;
  owner: TrackerOwner;
  createdAt: string;
  lastSeen: string;
}

export interface AlertMetadata {
  detectionMethod?: string;
  confidence?: number;
  [key: string]: string | number | boolean | undefined;
}

export interface Alert {
  id: string;
  trackerId: string;
  type: AlertType;
  severity: AlertSeverity;
  title: string;
  message: string;
  location: GPSCoordinates;
  timestamp: string;
  isRead: boolean;
  isResolved: boolean;
  resolvedAt?: string;
  metadata?: AlertMetadata;
}

export interface TripHistory {
  id: string;
  trackerId: string;
  startTime: string;
  endTime: string;
  startLocation: GPSCoordinates;
  endLocation: GPSCoordinates;
  distance: number;
  duration: number;
  avgSpeed: number;
  maxSpeed: number;
  route?: GPSCoordinates[];
}

export interface FacialRecognitionOwner {
  id: string;
  name: string;
  email?: string;
  photoUrl?: string;
  faceDescriptor: number[];
  registeredAt: string;
  lastVerified?: string;
  isActive: boolean;
  trackerId?: string;
}

export interface FacialVerificationResult {
  verified: boolean;
  owner?: FacialRecognitionOwner;
  confidence: number;
  message: string;
  timestamp: string;
}

export interface NotificationSettings {
  email: boolean;
  sms: boolean;
  push: boolean;
  alertTypes: {
    theftAttempt: boolean;
    lowBattery: boolean;
    geofenceBreach: boolean;
    offline: boolean;
    [key: string]: boolean;
  };
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  createdAt: string;
  notificationSettings: NotificationSettings;
  trackers: string[];
}

export type GeofenceType = "safe" | "danger" | "custom";

export interface GeofenceZone {
  id: string;
  name: string;
  type: GeofenceType;
  center: GPSCoordinates;
  radius: number;
  isActive: boolean;
  createdAt: string;
}

export interface SMSLog {
  id: string;
  to: string;
  message: string;
  timestamp: string;
  type: string;
}

