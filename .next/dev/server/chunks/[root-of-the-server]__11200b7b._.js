module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/lib/simulator.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Data Simulator - Simulates real sensor data from ESP32, GPS, Accelerometer, GSM
__turbopack_context__.s([
    "SensorDataSimulator",
    ()=>SensorDataSimulator,
    "generateHistoricalRoute",
    ()=>generateHistoricalRoute,
    "generateMockAlerts",
    ()=>generateMockAlerts,
    "generateMockTrips",
    ()=>generateMockTrips
]);
// Rabat, Morocco coordinates (default center)
const RABAT_CENTER = {
    lat: 33.9716,
    lng: -6.8498
};
class SensorDataSimulator {
    trackerId;
    currentPosition;
    isMoving = false;
    speed = 0;
    batteryLevel = 85;
    isArmed = true;
    constructor(trackerId, initialPosition = RABAT_CENTER){
        this.trackerId = trackerId;
        this.currentPosition = {
            ...initialPosition
        };
    }
    // Simulate GPS data from GPS module (NEO-6M)
    simulateGPSData() {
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
            accuracy: 5 + Math.random() * 10,
            altitude: 100 + Math.random() * 50,
            speed: this.speed,
            heading: Math.random() * 360,
            timestamp: new Date().toISOString()
        };
    }
    // Simulate Accelerometer data from MPU6050
    simulateAccelerometerData() {
        let x = 0, y = 0, z = 9.8; // At rest, Z-axis shows gravity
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
            timestamp: new Date().toISOString()
        };
    }
    // Simulate tracker status from ESP32
    simulateTrackerStatus() {
        // Battery drains slowly
        this.batteryLevel = Math.max(0, this.batteryLevel - Math.random() * 0.01);
        // Signal strength varies (GSM module)
        const signalStrength = 60 + Math.random() * 40; // 60-100%
        return {
            id: this.trackerId,
            isOnline: Math.random() > 0.05,
            batteryLevel: Math.round(this.batteryLevel),
            signalStrength: Math.round(signalStrength),
            lastUpdate: new Date().toISOString(),
            isArmed: this.isArmed,
            isMoving: this.isMoving,
            temperature: 20 + Math.random() * 15
        };
    }
    // Detect theft attempt based on accelerometer
    detectTheftAttempt(accelData) {
        // Threshold for sudden movement detection
        const THEFT_THRESHOLD = 15; // m/s²
        return this.isArmed && accelData.magnitude > THEFT_THRESHOLD;
    }
    // Generate alert when theft detected
    generateTheftAlert(location) {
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
                confidence: 0.85 + Math.random() * 0.15
            }
        };
    }
    // Generate low battery alert
    generateLowBatteryAlert(location) {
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
            isResolved: false
        };
    }
    // Simulate complete sensor reading cycle
    simulateSensorCycle() {
        const gps = this.simulateGPSData();
        const accelerometer = this.simulateAccelerometerData();
        const status = this.simulateTrackerStatus();
        const alerts = [];
        // Check for theft attempt
        if (this.detectTheftAttempt(accelerometer)) {
            alerts.push(this.generateTheftAlert(gps));
        }
        // Check for low battery
        if (this.batteryLevel < 20 && Math.random() < 0.1) {
            alerts.push(this.generateLowBatteryAlert(gps));
        }
        return {
            gps,
            accelerometer,
            status,
            alerts
        };
    }
    // Control methods
    setMoving(moving) {
        this.isMoving = moving;
    }
    setArmed(armed) {
        this.isArmed = armed;
    }
    setBatteryLevel(level) {
        this.batteryLevel = Math.max(0, Math.min(100, level));
    }
    setPosition(lat, lng) {
        this.currentPosition = {
            lat,
            lng
        };
    }
}
function generateHistoricalRoute(start, end, points = 20) {
    const route = [];
    const latStep = (end.latitude - start.latitude) / points;
    const lngStep = (end.longitude - start.longitude) / points;
    for(let i = 0; i <= points; i++){
        route.push({
            latitude: start.latitude + latStep * i + (Math.random() - 0.5) * 0.0001,
            longitude: start.longitude + lngStep * i + (Math.random() - 0.5) * 0.0001,
            accuracy: 5 + Math.random() * 10,
            speed: 10 + Math.random() * 20,
            timestamp: new Date(Date.now() - (points - i) * 30000).toISOString()
        });
    }
    return route;
}
function generateMockTrips(trackerId, count = 10) {
    const trips = [];
    const now = Date.now();
    for(let i = 0; i < count; i++){
        const startTime = new Date(now - (count - i) * 24 * 60 * 60 * 1000);
        const duration = 20 + Math.random() * 60; // 20-80 minutes
        const endTime = new Date(startTime.getTime() + duration * 60 * 1000);
        const startLocation = {
            latitude: RABAT_CENTER.lat + (Math.random() - 0.5) * 0.05,
            longitude: RABAT_CENTER.lng + (Math.random() - 0.5) * 0.05,
            accuracy: 10,
            timestamp: startTime.toISOString()
        };
        const endLocation = {
            latitude: RABAT_CENTER.lat + (Math.random() - 0.5) * 0.05,
            longitude: RABAT_CENTER.lng + (Math.random() - 0.5) * 0.05,
            accuracy: 10,
            timestamp: endTime.toISOString()
        };
        const distance = 2 + Math.random() * 15; // 2-17 km
        const avgSpeed = distance / duration * 60; // km/h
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
            route: generateHistoricalRoute(startLocation, endLocation)
        });
    }
    return trips;
}
function generateMockAlerts(trackerId, count = 15) {
    const alertTypes = [
        'theft_attempt',
        'low_battery',
        'geofence_breach',
        'offline',
        'unauthorized_movement'
    ];
    const alerts = [];
    const now = Date.now();
    for(let i = 0; i < count; i++){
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
                timestamp: timestamp.toISOString()
            },
            timestamp: timestamp.toISOString(),
            isRead: Math.random() > 0.2,
            isResolved,
            resolvedAt: isResolved ? new Date(timestamp.getTime() + 3600000).toISOString() : undefined
        });
    }
    return alerts.sort((a, b)=>new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}
function getAlertTitle(type) {
    const titles = {
        theft_attempt: '🚨 Tentative de Vol',
        low_battery: '🔋 Batterie Faible',
        geofence_breach: '📍 Zone de Sécurité',
        offline: '📡 Tracker Hors Ligne',
        unauthorized_movement: '⚠️ Mouvement Non Autorisé'
    };
    return titles[type];
}
function getAlertMessage(type) {
    const messages = {
        theft_attempt: 'Un mouvement suspect a été détecté sur votre vélo.',
        low_battery: 'La batterie de votre tracker est faible. Rechargez bientôt.',
        geofence_breach: 'Votre vélo a quitté la zone de sécurité définie.',
        offline: 'Le tracker ne répond plus. Vérifiez la connexion.',
        unauthorized_movement: 'Votre vélo a bougé alors que le tracker était armé.'
    };
    return messages[type];
}
}),
"[project]/lib/sms-service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SMSService",
    ()=>SMSService,
    "smsService",
    ()=>smsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db.ts [app-route] (ecmascript)");
;
class SMSService {
    // Simuler l'envoi d'un SMS (pour la démo)
    async simulateSMS(alert) {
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
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].saveSMSLog({
            to: alert.to,
            message: alert.message,
            type: alert.type
        });
        // Afficher une notification dans le navigateur
        if (("TURBOPACK compile-time value", "undefined") !== 'undefined' && 'Notification' in window) //TURBOPACK unreachable
        ;
        return true;
    }
    // Envoyer un SMS d'alerte de vol
    async sendTheftAlert(phoneNumber, location, confidence) {
        const alert = {
            to: phoneNumber,
            message: `🚨 ALERTE BIKEGUARD 🚨\n\nTentative d'accès NON AUTORISÉE détectée !\n\n📍 Position: ${location}\n⚠️ Confiance: ${confidence.toFixed(0)}%\n🕐 ${new Date().toLocaleString('fr-FR')}\n\nVérifiez immédiatement votre vélo !`,
            priority: 'high',
            type: 'theft_attempt'
        };
        return this.simulateSMS(alert);
    }
    // Envoyer un SMS pour reconnaissance faciale échouée
    async sendFacialRecognitionFailedAlert(phoneNumber, attemptCount, location) {
        const alert = {
            to: phoneNumber,
            message: `⚠️ BIKEGUARD - Accès Refusé\n\nPersonne INCONNUE détectée (Tentative #${attemptCount})\n\n📍 ${location}\n🕐 ${new Date().toLocaleString('fr-FR')}\n\nVotre vélo est toujours sécurisé.`,
            priority: 'high',
            type: 'facial_recognition_failed'
        };
        return this.simulateSMS(alert);
    }
    // Envoyer un SMS de confirmation
    async sendAccessGrantedConfirmation(phoneNumber, ownerName) {
        const alert = {
            to: phoneNumber,
            message: `✅ BikeGuard\n\nAccès autorisé pour ${ownerName}\n🕐 ${new Date().toLocaleTimeString('fr-FR')}`,
            priority: 'low',
            type: 'unauthorized_access'
        };
        return this.simulateSMS(alert);
    }
}
const smsService = new SMSService();
}),
"[project]/lib/db.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Mock Database - Simulates Prisma + PostgreSQL with in-memory storage
__turbopack_context__.s([
    "db",
    ()=>db
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$simulator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/simulator.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$sms$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/sms-service.ts [app-route] (ecmascript)");
;
;
// In-memory database (in production, this would be PostgreSQL)
class MockDatabase {
    trackers = new Map();
    alerts = new Map();
    trips = new Map();
    owners = new Map();
    users = new Map();
    geofences = new Map();
    smsLogs = [];
    simulators = new Map();
    constructor(){
        this.initializeMockData();
    }
    // Initialize with sample data
    initializeMockData() {
        // Create default user
        const defaultUser = {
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
                    offline: true
                }
            },
            trackers: [
                'tracker-1'
            ]
        };
        this.users.set(defaultUser.id, defaultUser);
        // Create default tracker
        const defaultTracker = {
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
                temperature: 23
            },
            currentLocation: {
                latitude: 33.9716,
                longitude: -6.8498,
                accuracy: 8,
                timestamp: new Date().toISOString()
            },
            owner: {
                id: defaultUser.id,
                name: defaultUser.name,
                email: defaultUser.email,
                phone: defaultUser.phone
            },
            createdAt: new Date('2024-01-15').toISOString(),
            lastSeen: new Date().toISOString()
        };
        this.trackers.set(defaultTracker.id, defaultTracker);
        // Create simulator for this tracker
        const simulator = new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$simulator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SensorDataSimulator"]('tracker-1');
        this.simulators.set('tracker-1', simulator);
        // Generate mock trips
        const trips = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$simulator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateMockTrips"])('tracker-1', 12);
        trips.forEach((trip)=>this.trips.set(trip.id, trip));
        // Generate mock alerts
        const alerts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$simulator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateMockAlerts"])('tracker-1', 20);
        alerts.forEach((alert)=>this.alerts.set(alert.id, alert));
        // Create default geofence zones
        const homeZone = {
            id: 'zone-home',
            name: 'Maison',
            type: 'safe',
            center: {
                latitude: 33.9716,
                longitude: -6.8498,
                accuracy: 10,
                timestamp: new Date().toISOString()
            },
            radius: 100,
            isActive: true,
            createdAt: new Date('2024-01-15').toISOString()
        };
        this.geofences.set(homeZone.id, homeZone);
        const workZone = {
            id: 'zone-work',
            name: 'ENSAM Rabat',
            type: 'safe',
            center: {
                latitude: 33.9766,
                longitude: -6.8556,
                accuracy: 10,
                timestamp: new Date().toISOString()
            },
            radius: 200,
            isActive: true,
            createdAt: new Date('2024-01-15').toISOString()
        };
        this.geofences.set(workZone.id, workZone);
    }
    // Tracker operations
    async getTracker(id) {
        return this.trackers.get(id) || null;
    }
    async getAllTrackers(userId) {
        return Array.from(this.trackers.values()).filter((t)=>t.owner.id === userId);
    }
    async updateTrackerLocation(id, location) {
        const tracker = this.trackers.get(id);
        if (tracker) {
            tracker.currentLocation = location;
            tracker.lastSeen = new Date().toISOString();
            tracker.status.lastUpdate = new Date().toISOString();
        }
    }
    async updateTrackerStatus(id, status) {
        const tracker = this.trackers.get(id);
        if (tracker) {
            tracker.status = {
                ...tracker.status,
                ...status
            };
        }
    }
    // Alert operations
    async createAlert(alert) {
        this.alerts.set(alert.id, alert);
        // Send SMS for critical alerts
        if (alert.severity === 'critical' && alert.type === 'theft_attempt') {
            const tracker = this.trackers.get(alert.trackerId);
            if (tracker && tracker.owner.phone) {
                const location = `${alert.location.latitude.toFixed(4)}, ${alert.location.longitude.toFixed(4)}`;
                const confidence = alert.metadata?.confidence ? Math.round(alert.metadata.confidence * 100) : 85;
                // Send SMS asynchronously (don't wait for it)
                __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$sms$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["smsService"].sendTheftAlert(tracker.owner.phone, location, confidence).catch((err)=>console.error('Error sending SMS alert:', err));
            }
        }
        return alert;
    }
    async getAlerts(trackerId, limit) {
        const trackerAlerts = Array.from(this.alerts.values()).filter((a)=>a.trackerId === trackerId).sort((a, b)=>new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        return limit ? trackerAlerts.slice(0, limit) : trackerAlerts;
    }
    async getUnreadAlerts(trackerId) {
        return Array.from(this.alerts.values()).filter((a)=>a.trackerId === trackerId && !a.isRead);
    }
    async markAlertAsRead(alertId) {
        const alert = this.alerts.get(alertId);
        if (alert) {
            alert.isRead = true;
        }
    }
    async resolveAlert(alertId) {
        const alert = this.alerts.get(alertId);
        if (alert) {
            alert.isResolved = true;
            alert.resolvedAt = new Date().toISOString();
        }
    }
    // Trip operations
    async getTrips(trackerId, limit) {
        const trackerTrips = Array.from(this.trips.values()).filter((t)=>t.trackerId === trackerId).sort((a, b)=>new Date(b.startTime).getTime() - new Date(a.startTime).getTime());
        return limit ? trackerTrips.slice(0, limit) : trackerTrips;
    }
    async getTrip(id) {
        return this.trips.get(id) || null;
    }
    // Facial recognition operations
    async registerOwner(owner) {
        this.owners.set(owner.id, owner);
    }
    async getOwners(trackerId) {
        // In real implementation, this would be filtered by tracker
        return Array.from(this.owners.values());
    }
    async deleteOwner(ownerId) {
        this.owners.delete(ownerId);
    }
    // Geofence operations
    async getGeofences(trackerId) {
        return Array.from(this.geofences.values());
    }
    async createGeofence(zone) {
        this.geofences.set(zone.id, zone);
        return zone;
    }
    async deleteGeofence(zoneId) {
        this.geofences.delete(zoneId);
    }
    // User operations
    async getUser(id) {
        return this.users.get(id) || null;
    }
    async updateUser(id, updates) {
        const user = this.users.get(id);
        if (user) {
            this.users.set(id, {
                ...user,
                ...updates
            });
        }
    }
    // Simulator operations
    async simulateSensorData(trackerId) {
        const simulator = this.simulators.get(trackerId);
        const tracker = this.trackers.get(trackerId);
        if (!simulator || !tracker) return null;
        const data = simulator.simulateSensorCycle();
        // Update tracker with new data
        await this.updateTrackerLocation(trackerId, data.gps);
        await this.updateTrackerStatus(trackerId, data.status);
        // Create alerts if any
        for (const alert of data.alerts){
            await this.createAlert(alert);
        }
        return data;
    }
    getSimulator(trackerId) {
        return this.simulators.get(trackerId);
    }
    async saveSMSLog(log) {
        this.smsLogs.push({
            id: `sms-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            ...log,
            timestamp: new Date().toISOString()
        });
    }
    async getSMSLogs() {
        return this.smsLogs.sort((a, b)=>new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    }
}
const db = new MockDatabase();
}),
"[project]/app/api/facial-recognition/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// API Route: /api/facial-recognition/route.ts
// GET registered owners, POST new owner, DELETE owner
__turbopack_context__.s([
    "DELETE",
    ()=>DELETE,
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db.ts [app-route] (ecmascript)");
;
;
async function GET(request) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const trackerId = searchParams.get('trackerId');
        if (!trackerId) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'trackerId is required'
            }, {
                status: 400
            });
        }
        const owners = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].getOwners(trackerId);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            data: owners
        });
    } catch (error) {
        console.error('Error fetching owners:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: 'Internal server error'
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const body = await request.json();
        const { name, email, faceDescriptor, photoUrl } = body;
        if (!name || !faceDescriptor) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'Name and faceDescriptor are required'
            }, {
                status: 400
            });
        }
        const owner = {
            id: `owner-${Date.now()}`,
            name,
            email: email || '',
            registeredAt: new Date().toISOString(),
            photoUrl,
            faceDescriptor: Array.isArray(faceDescriptor) ? faceDescriptor : Array.from(faceDescriptor),
            isActive: true
        };
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].registerOwner(owner);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            data: owner,
            message: `${name} registered successfully`
        });
    } catch (error) {
        console.error('Error registering owner:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: 'Internal server error'
        }, {
            status: 500
        });
    }
}
async function DELETE(request) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const ownerId = searchParams.get('ownerId');
        if (!ownerId) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'ownerId is required'
            }, {
                status: 400
            });
        }
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].deleteOwner(ownerId);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: 'Owner deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting owner:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: 'Internal server error'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__11200b7b._.js.map