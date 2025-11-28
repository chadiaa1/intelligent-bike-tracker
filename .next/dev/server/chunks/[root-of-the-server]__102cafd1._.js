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
"[project]/lib/sms-service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SMSService",
    ()=>SMSService,
    "smsService",
    ()=>smsService
]);
class SMSService {
    // Liste des SMS envoyés (pour la démo)
    sentMessages = [];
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
        // Sauvegarder le message
        this.sentMessages.push({
            to: alert.to,
            message: alert.message,
            timestamp: new Date().toISOString(),
            type: alert.type
        });
        // Afficher une notification dans le navigateur
        if (("TURBOPACK compile-time value", "undefined") !== 'undefined' && 'Notification' in window) //TURBOPACK unreachable
        ;
        return true; // Toujours réussi en simulation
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
    // Récupérer l'historique des SMS (pour la démo)
    getSentMessages() {
        return this.sentMessages;
    }
}
const smsService = new SMSService();
}),
"[project]/app/api/sms-logs/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$sms$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/sms-service.ts [app-route] (ecmascript)");
;
;
async function GET() {
    try {
        const logs = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$sms$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["smsService"].getSentMessages();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            data: logs
        });
    } catch (error) {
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

//# sourceMappingURL=%5Broot-of-the-server%5D__102cafd1._.js.map