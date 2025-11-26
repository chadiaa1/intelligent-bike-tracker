// facial-recognition.js
// Facial Recognition System for Bike Owner Verification

class BikeOwnerFacialRecognition {
  constructor() {
    this.video = null;
    this.canvas = null;
    this.stream = null;
    this.isScanning = false;
    this.registeredOwners = [];
    this.faceDetectionModel = null;
    this.faceRecognitionModel = null;
  }

  // Initialize the facial recognition system
  async initialize(videoElementId, canvasElementId) {
    try {
      this.video = document.getElementById(videoElementId);
      this.canvas = document.getElementById(canvasElementId);
      
      // Load face-api.js models
      await this.loadModels();
      
      // Start camera
      await this.startCamera();
      
      console.log('Facial recognition system initialized successfully');
      return true;
    } catch (error) {
      console.error('Failed to initialize facial recognition:', error);
      return false;
    }
  }

  // Load face-api.js models
  async loadModels() {
    const MODEL_URL = '/models'; // Place face-api.js models in public/models folder
    
    try {
      await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
      await faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL);
      await faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL);
      await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
      
      console.log('Face detection models loaded');
    } catch (error) {
      console.error('Error loading models:', error);
      throw error;
    }
  }

  // Start camera stream
  async startCamera() {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user'
        },
        audio: false
      });
      
      this.video.srcObject = this.stream;
      
      return new Promise((resolve) => {
        this.video.onloadedmetadata = () => {
          this.video.play();
          resolve();
        };
      });
    } catch (error) {
      console.error('Error accessing camera:', error);
      throw new Error('Camera access denied or not available');
    }
  }

  // Stop camera stream
  stopCamera() {
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
      this.stream = null;
    }
    if (this.video) {
      this.video.srcObject = null;
    }
  }

  // Register a new owner's face
  async registerOwner(ownerId, ownerName) {
    try {
      if (!this.video || !this.video.videoWidth) {
        throw new Error('Video not ready');
      }

      // Detect face in current video frame
      const detection = await faceapi
        .detectSingleFace(this.video, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceDescriptor();

      if (!detection) {
        throw new Error('No face detected. Please face the camera directly.');
      }

      // Store face descriptor
      const owner = {
        id: ownerId,
        name: ownerName,
        descriptor: detection.descriptor,
        registeredAt: new Date().toISOString()
      };

      this.registeredOwners.push(owner);
      
      // Save to localStorage (in production, save to backend)
      this.saveOwnersToStorage();

      console.log(`Owner ${ownerName} registered successfully`);
      return {
        success: true,
        message: `${ownerName} registered successfully`,
        owner: owner
      };
    } catch (error) {
      console.error('Error registering owner:', error);
      return {
        success: false,
        message: error.message
      };
    }
  }

  // Verify if current person is a registered owner
  async verifyOwner(confidenceThreshold = 0.6) {
    try {
      if (!this.video || !this.video.videoWidth) {
        throw new Error('Video not ready');
      }

      if (this.registeredOwners.length === 0) {
        throw new Error('No registered owners. Please register first.');
      }

      // Detect face in current video frame
      const detection = await faceapi
        .detectSingleFace(this.video, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceDescriptor();

      if (!detection) {
        return {
          verified: false,
          message: 'No face detected',
          confidence: 0
        };
      }

      // Compare with registered owners
      let bestMatch = null;
      let bestDistance = 1; // Lower is better (0-1 range)

      for (const owner of this.registeredOwners) {
        const distance = faceapi.euclideanDistance(
          detection.descriptor,
          owner.descriptor
        );

        if (distance < bestDistance) {
          bestDistance = distance;
          bestMatch = owner;
        }
      }

      // Convert distance to confidence (distance of 0.6 or less is a good match)
      const confidence = Math.max(0, 1 - bestDistance);
      const verified = bestDistance < confidenceThreshold;

      if (verified) {
        console.log(`Owner verified: ${bestMatch.name} (confidence: ${(confidence * 100).toFixed(1)}%)`);
        return {
          verified: true,
          owner: bestMatch,
          confidence: confidence,
          message: `Welcome back, ${bestMatch.name}!`
        };
      } else {
        console.log('Verification failed: Unknown person');
        return {
          verified: false,
          message: 'Access denied: Unknown person',
          confidence: confidence
        };
      }
    } catch (error) {
      console.error('Error verifying owner:', error);
      return {
        verified: false,
        message: error.message,
        confidence: 0
      };
    }
  }

  // Continuous verification (real-time monitoring)
  startContinuousVerification(callback, interval = 3000) {
    this.isScanning = true;
    
    const verify = async () => {
      if (!this.isScanning) return;
      
      const result = await this.verifyOwner();
      callback(result);
      
      setTimeout(verify, interval);
    };
    
    verify();
  }

  // Stop continuous verification
  stopContinuousVerification() {
    this.isScanning = false;
  }

  // Capture and save owner's photo
  capturePhoto() {
    if (!this.video || !this.canvas) {
      throw new Error('Video or canvas not initialized');
    }

    const context = this.canvas.getContext('2d');
    this.canvas.width = this.video.videoWidth;
    this.canvas.height = this.video.videoHeight;
    
    context.drawImage(this.video, 0, 0);
    
    return this.canvas.toDataURL('image/jpeg', 0.9);
  }

  // Draw face detection overlay
  async drawDetectionOverlay() {
    if (!this.video || !this.canvas) return;

    const displaySize = {
      width: this.video.videoWidth,
      height: this.video.videoHeight
    };
    
    faceapi.matchDimensions(this.canvas, displaySize);

    const detection = await faceapi
      .detectSingleFace(this.video, new faceapi.TinyFaceDetectorOptions())
      .withFaceLandmarks()
      .withFaceExpressions();

    if (detection) {
      const resizedDetection = faceapi.resizeResults(detection, displaySize);
      
      const context = this.canvas.getContext('2d');
      context.clearRect(0, 0, this.canvas.width, this.canvas.height);
      
      // Draw face detection box
      faceapi.draw.drawDetections(this.canvas, resizedDetection);
      faceapi.draw.drawFaceLandmarks(this.canvas, resizedDetection);
      faceapi.draw.drawFaceExpressions(this.canvas, resizedDetection);
    }
  }

  // Save registered owners to localStorage
  saveOwnersToStorage() {
    try {
      const ownersData = this.registeredOwners.map(owner => ({
        id: owner.id,
        name: owner.name,
        descriptor: Array.from(owner.descriptor),
        registeredAt: owner.registeredAt
      }));
      
      localStorage.setItem('bikeOwners', JSON.stringify(ownersData));
    } catch (error) {
      console.error('Error saving owners to storage:', error);
    }
  }

  // Load registered owners from localStorage
  loadOwnersFromStorage() {
    try {
      const ownersData = localStorage.getItem('bikeOwners');
      if (ownersData) {
        const parsed = JSON.parse(ownersData);
        this.registeredOwners = parsed.map(owner => ({
          ...owner,
          descriptor: new Float32Array(owner.descriptor)
        }));
        console.log(`Loaded ${this.registeredOwners.length} registered owners`);
      }
    } catch (error) {
      console.error('Error loading owners from storage:', error);
    }
  }

  // Delete an owner
  deleteOwner(ownerId) {
    const index = this.registeredOwners.findIndex(o => o.id === ownerId);
    if (index !== -1) {
      this.registeredOwners.splice(index, 1);
      this.saveOwnersToStorage();
      return true;
    }
    return false;
  }

  // Get all registered owners
  getRegisteredOwners() {
    return this.registeredOwners.map(owner => ({
      id: owner.id,
      name: owner.name,
      registeredAt: owner.registeredAt
    }));
  }

  // Cleanup
  destroy() {
    this.stopCamera();
    this.stopContinuousVerification();
    this.registeredOwners = [];
  }
}

// Export for use in modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = BikeOwnerFacialRecognition;
}