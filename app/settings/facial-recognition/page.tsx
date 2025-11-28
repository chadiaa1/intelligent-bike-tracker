"use client";

import { useEffect, useState, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Camera,
  UserPlus,
  Users,
  CheckCircle2,
  XCircle,
  Trash2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import type { FacialRecognitionOwner, FacialVerificationResult } from "@/types";

export default function FacialRecognitionPage() {
  const [owners, setOwners] = useState<FacialRecognitionOwner[]>([]);
  const [isRegistering, setIsRegistering] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [newOwnerName, setNewOwnerName] = useState("");
  const [newOwnerEmail, setNewOwnerEmail] = useState("");
  const [verificationResult, setVerificationResult] =
    useState<FacialVerificationResult | null>(null);
  const [error, setError] = useState<string>("");
  const [isCameraReady, setIsCameraReady] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const recognitionSystem = useRef<any>(null);

  // Fetch registered owners
  const fetchOwners = async () => {
    try {
      const response = await fetch("/api/facial-recognition?trackerId=tracker-1");
      const data = await response.json();
      if (data.success) {
        setOwners(data.data);
      }
    } catch (error) {
      console.error("Error fetching owners:", error);
    }
  };

  useEffect(() => {
    fetchOwners();
  }, []);

  // Initialize camera and face-api.js
  useEffect(() => {
    const initializeCamera = async () => {
      if (!videoRef.current || !canvasRef.current) return;

      try {
        // Note: In real implementation, this would use the BikeOwnerFacialRecognition class
        // from camera.js. For now, we'll simulate with basic camera access
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 640, height: 480, facingMode: "user" },
          audio: false,
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current?.play();
            setIsCameraReady(true);
          };
        }
      } catch (err) {
        setError(
          "Impossible d'accéder à la caméra. Vérifiez les permissions."
        );
        console.error("Camera error:", err);
      }
    };

    initializeCamera();

    return () => {
      // Cleanup camera stream
      if (videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach((track) => track.stop());
      }
    };
  }, []);

  const capturePhoto = (): string | null => {
    if (!videoRef.current || !canvasRef.current) return null;

    const context = canvasRef.current.getContext("2d");
    if (!context) return null;

    canvasRef.current.width = videoRef.current.videoWidth;
    canvasRef.current.height = videoRef.current.videoHeight;
    context.drawImage(videoRef.current, 0, 0);

    return canvasRef.current.toDataURL("image/jpeg", 0.9);
  };

  const registerOwner = async () => {
    if (!newOwnerName.trim()) {
      setError("Le nom est requis");
      return;
    }

    setIsRegistering(true);
    setError("");

    try {
      const photoData = capturePhoto();
      if (!photoData) {
        throw new Error("Impossible de capturer la photo");
      }

      // In real implementation, this would extract face descriptor using face-api.js
      // For simulation, we'll generate a mock descriptor
      const mockDescriptor = Array.from({ length: 128 }, () => Math.random());

      const response = await fetch("/api/facial-recognition", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newOwnerName,
          email: newOwnerEmail,
          faceDescriptor: mockDescriptor,
          photoUrl: photoData,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setOwners((prev) => [...prev, data.data]);
        setNewOwnerName("");
        setNewOwnerEmail("");
        setError("");
      } else {
        setError(data.error || "Erreur lors de l'enregistrement");
      }
    } catch (err: any) {
      setError(err.message || "Erreur lors de l'enregistrement");
    } finally {
      setIsRegistering(false);
    }
  };

  const verifyOwner = async () => {
    setIsVerifying(true);
    setError("");
    setVerificationResult(null);

    try {
      // Simulate verification with mock data
      // In real implementation, this would use face-api.js to compare faces
      const isVerified = Math.random() > 0.3; // 70% success rate for demo
      const confidence = isVerified ? 0.75 + Math.random() * 0.2 : 0.3 + Math.random() * 0.3;

      const result: FacialVerificationResult = {
        verified: isVerified,
        owner: isVerified && owners.length > 0 ? owners[0] : undefined,
        confidence,
        message: isVerified
          ? `Bienvenue ${owners[0]?.name || "propriétaire"} !`
          : "Accès refusé : Personne inconnue",
        timestamp: new Date().toISOString(),
      };

      setVerificationResult(result);

      // Auto-clear after 5 seconds
      setTimeout(() => setVerificationResult(null), 5000);
    } catch (err: any) {
      setError(err.message || "Erreur lors de la vérification");
    } finally {
      setIsVerifying(false);
    }
  };

  const deleteOwner = async (ownerId: string) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer ce propriétaire ?")) {
      return;
    }

    try {
      const response = await fetch(
        `/api/facial-recognition?ownerId=${ownerId}`,
        { method: "DELETE" }
      );

      const data = await response.json();

      if (data.success) {
        setOwners((prev) => prev.filter((o) => o.id !== ownerId));
      } else {
        setError(data.error || "Erreur lors de la suppression");
      }
    } catch (err: any) {
      setError(err.message || "Erreur lors de la suppression");
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Reconnaissance Faciale
        </h1>
        <p className="text-muted-foreground">
          Enregistrez et vérifiez les propriétaires autorisés du vélo
        </p>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {/* Camera View */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Camera className="h-5 w-5" />
              Caméra
            </CardTitle>
            <CardDescription>
              {isCameraReady
                ? "Caméra prête - Positionnez votre visage au centre"
                : "Initialisation de la caméra..."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                playsInline
              />
              <canvas ref={canvasRef} className="hidden" />
              
              {verificationResult && (
                <div
                  className={`absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm`}
                >
                  <div className="text-center space-y-2">
                    {verificationResult.verified ? (
                      <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto animate-in zoom-in" />
                    ) : (
                      <XCircle className="h-16 w-16 text-red-500 mx-auto animate-in zoom-in" />
                    )}
                    <p className="text-xl font-bold text-white">
                      {verificationResult.message}
                    </p>
                    <p className="text-sm text-white/80">
                      Confiance: {(verificationResult.confidence * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Button
                onClick={verifyOwner}
                disabled={!isCameraReady || isVerifying || owners.length === 0}
                className="w-full"
                size="lg"
              >
                {isVerifying ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Vérification...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Vérifier l'Identité
                  </>
                )}
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                {owners.length === 0
                  ? "Enregistrez d'abord un propriétaire"
                  : "Cliquez pour vérifier si vous êtes un propriétaire enregistré"}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Registration Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserPlus className="h-5 w-5" />
              Enregistrer un Propriétaire
            </CardTitle>
            <CardDescription>
              Ajoutez un nouveau propriétaire autorisé
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nom Complet *</Label>
              <Input
                id="name"
                value={newOwnerName}
                onChange={(e) => setNewOwnerName(e.target.value)}
                placeholder="Ex: Chadia EL AZZOUZI"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={newOwnerEmail}
                onChange={(e) => setNewOwnerEmail(e.target.value)}
                placeholder="email@example.com"
              />
            </div>

            <Button
              onClick={registerOwner}
              disabled={!isCameraReady || isRegistering || !newOwnerName.trim()}
              className="w-full"
              size="lg"
            >
              {isRegistering ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Enregistrement...
                </>
              ) : (
                <>
                  <UserPlus className="h-4 w-4 mr-2" />
                  Enregistrer
                </>
              )}
            </Button>

            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="text-xs">
                Assurez-vous que votre visage est bien visible et éclairé avant
                l'enregistrement. Regardez directement la caméra.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>

      {/* Registered Owners */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Propriétaires Enregistrés ({owners.length})
          </CardTitle>
          <CardDescription>
            Liste des personnes autorisées à utiliser ce vélo
          </CardDescription>
        </CardHeader>
        <CardContent>
          {owners.length === 0 ? (
            <div className="text-center py-12">
              <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-lg font-medium">Aucun propriétaire enregistré</p>
              <p className="text-sm text-muted-foreground">
                Enregistrez votre premier propriétaire pour commencer
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {owners.map((owner) => (
                <Card key={owner.id} className="relative overflow-hidden">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-base">{owner.name}</CardTitle>
                        {owner.email && (
                          <CardDescription className="text-xs">
                            {owner.email}
                          </CardDescription>
                        )}
                      </div>
                      <Badge variant={owner.isActive ? "default" : "secondary"}>
                        {owner.isActive ? "Actif" : "Inactif"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>
                        Enregistré:{" "}
                        {new Date(owner.registeredAt).toLocaleDateString("fr-FR")}
                      </p>
                      {owner.lastVerified && (
                        <p>
                          Dernière vérification:{" "}
                          {new Date(owner.lastVerified).toLocaleDateString("fr-FR")}
                        </p>
                      )}
                    </div>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => deleteOwner(owner.id)}
                      className="w-full mt-4"
                    >
                      <Trash2 className="h-3 w-3 mr-2" />
                      Supprimer
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}