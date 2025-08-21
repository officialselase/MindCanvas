import { useState } from "react";
import { Button } from "./button";
import type { InteractiveElement as IInteractiveElement } from "@shared/schema";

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

  // Calculate position based on ratios
  const style = {
    left: `${element.x_ratio * 100}%`,
    top: `${element.y_ratio * 100}%`,
    transform: 'translate(-50%, -50%)',
  };

  // Size based on element type
  const sizeClasses = element.type === 'character' 
    ? 'w-16 h-16 md:w-24 md:h-24' 
    : 'w-12 h-12 md:w-16 md:h-16';

  return (
    <div 
      className="absolute cursor-pointer transform hover:scale-110 transition-all duration-300"
      style={style}
      onClick={handleClick}
      data-testid={`interactive-${element.id}`}
    >
      <div className="relative">
        {/* Main Element */}
        <div 
          className={`
            ${sizeClasses} 
            bg-gradient-to-r ${colorGradient} 
            rounded-full 
            flex items-center justify-center 
            text-white 
            shadow-lg 
            ${baseAnimationClass}
            ${isAnimating ? 'scale-125 rotate-12' : ''}
            transition-all duration-300
          `}
        >
          <i className={`${icon} ${element.type === 'character' ? 'text-2xl md:text-3xl' : 'text-lg md:text-2xl'}`}></i>
        </div>
        
        {/* Interaction Indicator */}
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-mint-green rounded-full flex items-center justify-center animate-pulse">
          <i className="fas fa-hand-pointer text-white text-xs"></i>
        </div>

        {/* Sound Indicator (when sound is playing) */}
        {soundEnabled && element.sound && isAnimating && (
          <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-sunrise-orange rounded-full flex items-center justify-center animate-bounce">
            <i className="fas fa-volume-up text-white text-xs"></i>
          </div>
        )}
      </div>
    </div>
  );
}
