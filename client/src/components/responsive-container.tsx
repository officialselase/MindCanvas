import { useDeviceDetection } from '@/hooks/use-device-detection';
import { cn } from '@/lib/utils';

interface ResponsiveContainerProps {
  children: React.ReactNode;
  className?: string;
  enableVR?: boolean;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl' | '6xl' | 'none';
}

export default function ResponsiveContainer({ 
  children, 
  className = '', 
  enableVR = false,
  maxWidth = '6xl'
}: ResponsiveContainerProps) {
  const device = useDeviceDetection();

  const containerClasses = cn(
    // Base styles
    'w-full mx-auto px-4',
    
    // Responsive padding and spacing
    'xs:px-2 sm:px-4 md:px-6 lg:px-8',
    
    // Max width based on screen size
    maxWidth === 'sm' && 'max-w-sm',
    maxWidth === 'md' && 'max-w-2xl',
    maxWidth === 'lg' && 'max-w-4xl',
    maxWidth === 'xl' && 'max-w-5xl',
    maxWidth === '2xl' && 'max-w-6xl',
    maxWidth === '4xl' && 'max-w-7xl',
    maxWidth === '6xl' && 'max-w-none xl:max-w-6xl',
    maxWidth === 'none' && 'max-w-none',
    
    // Device-specific adjustments
    device.isWatch && 'px-1 text-xs',
    device.isMobile && 'px-3',
    device.isVR && enableVR && 'vr-depth perspective-1000',
    
    // Touch-friendly spacing
    device.isTouch && 'space-y-6',
    !device.isTouch && 'space-y-4',
    
    // High contrast mode
    device.highContrast && 'border border-white',
    
    className
  );

  const contentClasses = cn(
    // Base content styling
    'relative',
    
    // VR specific styles
    device.isVR && enableVR && 'vr-element transform-gpu',
    
    // Watch optimization
    device.isWatch && 'text-xs leading-tight',
    
    // Tablet optimization
    device.isTablet && device.orientation === 'portrait' && 'max-w-full',
    device.isTablet && device.orientation === 'landscape' && 'max-w-4xl mx-auto',
    
    // Mobile optimization
    device.isMobile && 'text-sm',
    
    // Reduced motion
    device.reducedMotion && 'motion-reduce:transform-none motion-reduce:transition-none'
  );

  return (
    <div className={containerClasses}>
      <div className={contentClasses}>
        {children}
      </div>
      
      {/* VR depth indicators */}
      {device.isVR && enableVR && (
        <>
          <div className="absolute -inset-2 bg-gradient-to-r from-magic-purple/5 to-sunrise-orange/5 rounded-3xl vr-parallax pointer-events-none" />
          <div className="absolute -inset-4 bg-gradient-to-r from-mint-green/3 to-magic-purple/3 rounded-3xl vr-parallax opacity-50 pointer-events-none" />
        </>
      )}
    </div>
  );
}

// Device-specific layout components
export function MobileLayout({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const device = useDeviceDetection();
  
  if (!device.isMobile) return <>{children}</>;
  
  return (
    <div className={cn('mobile-optimized flex flex-col space-y-4', className)}>
      {children}
    </div>
  );
}

export function TabletLayout({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const device = useDeviceDetection();
  
  if (!device.isTablet) return <>{children}</>;
  
  return (
    <div className={cn(
      'tablet-optimized',
      device.orientation === 'portrait' ? 'flex flex-col space-y-6' : 'grid grid-cols-2 gap-6',
      className
    )}>
      {children}
    </div>
  );
}

export function DesktopLayout({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const device = useDeviceDetection();
  
  if (!device.isDesktop) return <>{children}</>;
  
  return (
    <div className={cn('desktop-optimized grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8', className)}>
      {children}
    </div>
  );
}

export function VRLayout({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const device = useDeviceDetection();
  
  if (!device.isVR) return <>{children}</>;
  
  return (
    <div className={cn(
      'vr-optimized vr-depth perspective-2000 transform-gpu',
      'flex flex-col items-center justify-center min-h-screen space-y-12',
      className
    )}>
      <div className="vr-element transform-gpu">
        {children}
      </div>
    </div>
  );
}

export function WatchLayout({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const device = useDeviceDetection();
  
  if (!device.isWatch) return <>{children}</>;
  
  return (
    <div className={cn(
      'watch-optimized flex flex-col items-center justify-center text-xs p-2 space-y-2 min-h-screen',
      className
    )}>
      {children}
    </div>
  );
}