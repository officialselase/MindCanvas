import { useState } from "react";
import { Button } from "./button";
import type { InteractiveElement as IInteractiveElement } from "@shared/schema";
import { useDeviceDetection } from "@/hooks/use-device-detection";
import { cn } from "@/lib/utils";

interface InteractiveElementProps {
  element: IInteractiveElement;
  onClick: () => void;
  soundEnabled: boolean;
}

const getElementIcon = (elementId: string, type: string) => {
  // Map element IDs to appropriate icons
  const iconMap: Record<string, string> = {
    'main-character': 'fas fa-dragon',
    'sun': 'fas fa-sun',
    'tree': 'fas fa-tree',
    'house': 'fas fa-home',
    'flower': 'fas fa-seedling',
    'cloud': 'fas fa-cloud',
    'star': 'fas fa-star',
    'moon': 'fas fa-moon',
    'rainbow': 'fas fa-rainbow',
    'bird': 'fas fa-dove',
    'cat': 'fas fa-cat',
    'dog': 'fas fa-dog',
  };

  return iconMap[elementId] || (type === 'character' ? 'fas fa-user' : 'fas fa-circle');
};

const getElementColor = (elementId: string, type: string) => {
  if (type === 'character') {
    return 'from-magic-purple to-sunrise-orange';
  }
  
  const colorMap: Record<string, string> = {
    'sun': 'from-sunrise-orange to-sunrise-orange-light',
    'tree': 'from-mint-green to-mint-green-light',
    'house': 'from-magic-purple-light to-magic-purple',
    'flower': 'from-mint-green-light to-sunrise-orange-light',
    'cloud': 'from-blue-300 to-blue-400',
    'star': 'from-yellow-300 to-yellow-500',
    'moon': 'from-blue-200 to-purple-300',
  };

  return colorMap[elementId] || 'from-gray-400 to-gray-500';
};

const getAnimationClass = (animation: string) => {
  const animationMap: Record<string, string> = {
    'bounce': 'animate-bounce-gentle',
    'float': 'animate-float',
    'pulse': 'animate-pulse-slow',
    'spin': 'animate-spin',
  };

  return animationMap[animation] || 'animate-bounce-gentle';
};

export default function InteractiveElement({ element, onClick, soundEnabled }: InteractiveElementProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const device = useDeviceDetection();

  const handleClick = () => {
    setIsAnimating(true);
    onClick();
    
    // Reset animation after a short delay
    setTimeout(() => {
      setIsAnimating(false);
    }, 1000);
  };

  const icon = getElementIcon(element.id, element.type);
  const colorGradient = getElementColor(element.id, element.type);
  const baseAnimationClass = getAnimationClass(element.animation);

  // Calculate position based on ratios with device adjustments
  const style = {
    left: `${element.x_ratio * 100}%`,
    top: `${element.y_ratio * 100}%`,
    transform: device.isVR ? 'translate(-50%, -50%) translateZ(20px)' : 'translate(-50%, -50%)',
  };

  // Device-responsive sizing
  const getSizeClasses = () => {
    if (device.isWatch) {
      return element.type === 'character' ? 'w-6 h-6' : 'w-4 h-4';
    }
    if (device.isMobile) {
      return element.type === 'character' ? 'w-12 h-12' : 'w-8 h-8';
    }
    if (device.isTablet) {
      return element.type === 'character' ? 'w-14 h-14' : 'w-10 h-10';
    }
    return element.type === 'character' ? 'w-16 h-16 md:w-24 md:h-24' : 'w-12 h-12 md:w-16 md:h-16';
  };

  // Device-responsive text sizing
  const getTextSize = () => {
    if (device.isWatch) {
      return element.type === 'character' ? 'text-xs' : 'text-xs';
    }
    if (device.isMobile) {
      return element.type === 'character' ? 'text-lg' : 'text-sm';
    }
    return element.type === 'character' ? 'text-2xl md:text-3xl' : 'text-lg md:text-2xl';
  };

  return (
    <div 
      className={cn(
        'absolute cursor-pointer interactive-element touch-target',
        !device.reducedMotion && 'transform transition-all duration-300',
        device.hasHover && 'hover:scale-110',
        device.isVR && 'vr-element'
      )}
      style={style}
      onClick={handleClick}
      data-testid={`interactive-${element.id}`}
    >
      <div className="relative">
        {/* Main Element */}
        <div 
          className={cn(
            getSizeClasses(),
            `bg-gradient-to-r ${colorGradient}`,
            'rounded-full flex items-center justify-center text-white shadow-lg',
            !device.reducedMotion && baseAnimationClass,
            isAnimating && !device.reducedMotion && 'scale-125 rotate-12',
            'transition-all duration-300'
          )}
        >
          <i className={cn(icon, getTextSize())}></i>
        </div>
        
        {/* Interaction Indicator - hide on watch */}
        {!device.isWatch && (
          <div className={cn(
            'absolute -top-2 -right-2 bg-mint-green rounded-full flex items-center justify-center',
            device.isMobile ? 'w-4 h-4' : 'w-6 h-6',
            !device.reducedMotion && 'animate-pulse'
          )}>
            <i className={cn(
              'fas fa-hand-pointer text-white',
              device.isMobile ? 'text-xs' : 'text-xs'
            )}></i>
          </div>
        )}

        {/* Sound Indicator (when sound is playing) - hide on watch */}
        {!device.isWatch && soundEnabled && element.sound && isAnimating && (
          <div className={cn(
            'absolute -bottom-2 -left-2 bg-sunrise-orange rounded-full flex items-center justify-center',
            device.isMobile ? 'w-4 h-4' : 'w-6 h-6',
            !device.reducedMotion && 'animate-bounce'
          )}>
            <i className={cn(
              'fas fa-volume-up text-white',
              device.isMobile ? 'text-xs' : 'text-xs'
            )}></i>
          </div>
        )}

        {/* VR Depth Indicator */}
        {device.isVR && (
          <div className="absolute inset-0 bg-magic-purple/20 rounded-full animate-pulse-slow pointer-events-none" 
               style={{ transform: 'translateZ(-10px)' }} />
        )}
      </div>
    </div>
  );
}
