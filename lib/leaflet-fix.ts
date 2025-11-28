// Fix pour empêcher l'erreur "Map container is already initialized"
let mapInstance: any = null;

export const cleanupMap = () => {
  if (mapInstance) {
    try {
      mapInstance.remove();
      mapInstance = null;
    } catch (e) {
      // Ignore l'erreur
    }
  }
};

export const setMapInstance = (instance: any) => {
  mapInstance = instance;
};