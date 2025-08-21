import { useState, useEffect } from 'react';

export interface DeviceInfo {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isVR: boolean;
  isWatch: boolean;
  isTouch: boolean;
  hasHover: boolean;
  supportsVR: boolean;
  orientation: 'portrait' | 'landscape';
  screenSize: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
  pixelRatio: number;
  reducedMotion: boolean;
  highContrast: boolean;
}

export function useDeviceDetection(): DeviceInfo {
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo>({
    isMobile: false,
    isTablet: false,
    isDesktop: true,
    isVR: false,
    isWatch: false,
    isTouch: false,
    hasHover: true,
    supportsVR: false,
    orientation: 'landscape',
    screenSize: 'lg',
    pixelRatio: 1,
    reducedMotion: false,
    highContrast: false,
  });

  useEffect(() => {
    const updateDeviceInfo = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const userAgent = navigator.userAgent.toLowerCase();
      
      // Screen size detection
      let screenSize: DeviceInfo['screenSize'] = 'lg';
      if (width < 375) screenSize = 'xs';
      else if (width < 640) screenSize = 'sm';
      else if (width < 768) screenSize = 'md';
      else if (width < 1024) screenSize = 'lg';
      else if (width < 1280) screenSize = 'xl';
      else if (width < 1536) screenSize = '2xl';
      else if (width < 1920) screenSize = '3xl';
      else screenSize = '4xl';

      // Device type detection
      const isMobile = width <= 768 && /mobile|android|iphone|ipod|blackberry|windows phone/i.test(userAgent);
      const isTablet = (width > 768 && width <= 1024) || /ipad|tablet|kindle|playbook|silk/i.test(userAgent);
      const isDesktop = !isMobile && !isTablet;
      
      // VR detection
      const isVR = 'xr' in navigator || /oculus|vive|valve|quest|pico|varjo/i.test(userAgent);
      const supportsVR = 'xr' in navigator;
      
      // Watch detection
      const isWatch = width <= 320 && height <= 320;
      
      // Touch and hover detection
      const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      const hasHover = window.matchMedia('(hover: hover)').matches;
      
      // Accessibility preferences
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const highContrast = window.matchMedia('(prefers-contrast: high)').matches;
      
      setDeviceInfo({
        isMobile,
        isTablet,
        isDesktop,
        isVR,
        isWatch,
        isTouch,
        hasHover,
        supportsVR,
        orientation: width > height ? 'landscape' : 'portrait',
        screenSize,
        pixelRatio: window.devicePixelRatio || 1,
        reducedMotion,
        highContrast,
      });
    };

    // Initial detection
    updateDeviceInfo();

    // Listen for changes
    window.addEventListener('resize', updateDeviceInfo);
    window.addEventListener('orientationchange', updateDeviceInfo);
    
    // Listen for preference changes
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const highContrastQuery = window.matchMedia('(prefers-contrast: high)');
    
    if (reducedMotionQuery.addEventListener) {
      reducedMotionQuery.addEventListener('change', updateDeviceInfo);
      highContrastQuery.addEventListener('change', updateDeviceInfo);
    }

    return () => {
      window.removeEventListener('resize', updateDeviceInfo);
      window.removeEventListener('orientationchange', updateDeviceInfo);
      
      if (reducedMotionQuery.removeEventListener) {
        reducedMotionQuery.removeEventListener('change', updateDeviceInfo);
        highContrastQuery.removeEventListener('change', updateDeviceInfo);
      }
    };
  }, []);

  return deviceInfo;
}

export function useVRSupport() {
  const [vrSupported, setVRSupported] = useState(false);
  const [vrSession, setVRSession] = useState<any | null>(null);

  useEffect(() => {
    if ('xr' in navigator && (navigator as any).xr && 'isSessionSupported' in (navigator as any).xr) {
      (navigator as any).xr.isSessionSupported('immersive-vr').then(setVRSupported);
    }
  }, []);

  const enterVR = async () => {
    if (!vrSupported || !(navigator as any).xr) return false;
    
    try {
      const session = await (navigator as any).xr.requestSession('immersive-vr');
      setVRSession(session);
      return true;
    } catch (error) {
      console.error('Failed to enter VR:', error);
      return false;
    }
  };

  const exitVR = () => {
    if (vrSession) {
      vrSession.end();
      setVRSession(null);
    }
  };

  return {
    vrSupported,
    vrSession,
    enterVR,
    exitVR,
    inVR: !!vrSession,
  };
}