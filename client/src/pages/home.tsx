import { Link } from "wouter";
import { Wand2, Sparkles, BookOpen, Smartphone, Monitor, Headset } from "lucide-react";
import { Button } from "@/components/ui/button";
import ResponsiveContainer, { MobileLayout, TabletLayout, DesktopLayout, VRLayout, WatchLayout } from "@/components/responsive-container";
import { useDeviceDetection, useVRSupport } from "@/hooks/use-device-detection";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
  device: any;
}

function FeatureCard({ icon, title, description, gradient, device }: FeatureCardProps) {
  return (
    <div className={cn(
      'bg-white rounded-3xl shadow-xl p-8 interactive-element touch-target',
      !device.reducedMotion && 'transform transition-all duration-300',
      device.hasHover && 'hover:scale-105',
      device.isMobile && 'p-6'
    )}>
      <div className={cn(
        'bg-gradient-to-r rounded-full flex items-center justify-center mx-auto mb-4',
        gradient,
        device.isMobile ? 'w-12 h-12' : 'w-16 h-16'
      )}>
        {icon}
      </div>
      <h3 className={cn(
        'font-bold text-charcoal mb-3 font-rounded',
        device.isMobile ? 'text-lg' : 'text-xl'
      )}>
        {title}
      </h3>
      <p className={cn(
        'text-gray-600',
        device.isMobile ? 'text-sm' : 'text-base'
      )}>
        {description}
      </p>
    </div>
  );
}

export default function Home() {
  const device = useDeviceDetection();
  const { vrSupported, enterVR, inVR } = useVRSupport();

  const handleVRStart = async () => {
    if (await enterVR()) {
      // VR session started successfully
      console.log('VR session started');
    }
  };

  // Watch-specific layout
  if (device.isWatch) {
    return (
      <WatchLayout>
        <div className="text-center">
          <Wand2 className="h-8 w-8 text-magic-purple mx-auto mb-2" />
          <h1 className="font-bold font-rounded mb-2">Magic Stories</h1>
          <Link href="/upload">
            <Button size="sm" className="magic-gradient text-white rounded-full text-xs p-2 touch-target">
              Start
            </Button>
          </Link>
        </div>
      </WatchLayout>
    );
  }

  // VR-specific layout
  if (device.isVR || inVR) {
    return (
      <VRLayout>
        <div className="text-center space-y-8 vr-element">
          <div className="vr-depth">
            <h1 className="text-responsive-6xl font-bold text-charcoal font-rounded vr-element">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-magic-purple to-sunrise-orange">
                The Imagination Engine
              </span>
            </h1>
            <p className="text-responsive-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed mt-8">
              Experience magical storytelling in virtual reality
            </p>
          </div>
          
          <div className="flex justify-center space-x-12 vr-element">
            <Link href="/upload">
              <Button 
                size="lg" 
                className="magic-gradient text-white font-bold py-8 px-16 rounded-3xl text-2xl hover:shadow-2xl transform hover:scale-110 transition-all duration-300 font-rounded touch-target"
                data-testid="button-get-started-vr"
              >
                <Wand2 className="mr-4 h-8 w-8" />
                Enter Magic World
              </Button>
            </Link>
          </div>
        </div>
      </VRLayout>
    );
  }

  return (
    <ResponsiveContainer maxWidth="6xl" enableVR={device.supportsVR}>
      <div className="text-center">
        {/* Device Compatibility Banner */}
        {(device.supportsVR || device.isTouch) && (
          <div className="mb-6 p-4 bg-gradient-to-r from-magic-purple/10 to-sunrise-orange/10 rounded-2xl">
            <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
              {device.isTouch && <Smartphone className="h-4 w-4" />}
              {device.isDesktop && <Monitor className="h-4 w-4" />}
              {device.supportsVR && <Headset className="h-4 w-4" />}
              <span>Optimized for {device.isMobile ? 'mobile' : device.isTablet ? 'tablet' : 'desktop'} 
                {device.supportsVR && ' • VR Ready'}
              </span>
              {vrSupported && !inVR && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleVRStart}
                  className="ml-4 text-magic-purple hover:text-magic-purple-dark"
                >
                  <Headset className="h-4 w-4 mr-2" />
                  Enter VR
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Hero Section */}
        <div className={cn(
          'mb-8',
          device.isMobile ? 'mb-6' : 'md:mb-12'
        )}>
          <h1 className={cn(
            'font-bold text-charcoal mb-6 font-rounded',
            device.isWatch ? 'text-responsive-lg' : 
            device.isMobile ? 'text-responsive-3xl' : 
            device.isTablet ? 'text-responsive-4xl' : 
            'text-responsive-5xl md:text-responsive-6xl'
          )}>
            Turn Your Drawing Into a{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-magic-purple to-sunrise-orange">
              Magical Story
            </span>
          </h1>
          <p className={cn(
            'text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8',
            device.isMobile ? 'text-responsive-base px-4' : 'text-responsive-xl md:text-responsive-2xl'
          )}>
            Upload your amazing artwork and watch it come to life with characters, animations, and an enchanting story just for you!
          </p>
          
          <Link href="/upload">
            <Button 
              size="lg" 
              className={cn(
                'magic-gradient text-white font-bold rounded-3xl font-rounded touch-target interactive-element',
                device.isMobile ? 'py-4 px-8 text-lg' : 'py-6 px-12 text-xl',
                !device.reducedMotion && 'hover:shadow-2xl transform transition-all duration-300',
                device.hasHover && 'hover:scale-105'
              )}
              data-testid="button-get-started"
            >
              <Wand2 className={cn('mr-3', device.isMobile ? 'h-5 w-5' : 'h-6 w-6')} />
              Get Started
            </Button>
          </Link>
        </div>

        {/* Features Section */}
        <div className={cn(
          'mb-12',
          device.isMobile ? 'grid grid-cols-1 gap-6' : 
          device.isTablet ? 'grid grid-cols-2 gap-8' : 
          'grid md:grid-cols-3 gap-8'
        )}>
          <FeatureCard
            icon={<Wand2 className={cn(device.isMobile ? 'h-6 w-6' : 'h-8 w-8', 'text-white')} />}
            title="AI Magic"
            description="Our AI analyzes your drawing and creates personalized characters and stories"
            gradient="from-magic-purple to-magic-purple-light"
            device={device}
          />

          <FeatureCard
            icon={<Sparkles className={cn(device.isMobile ? 'h-6 w-6' : 'h-8 w-8', 'text-white')} />}
            title="Interactive Fun"
            description="Click on characters and objects to bring them to life with animations and sounds"
            gradient="from-sunrise-orange to-sunrise-orange-light"
            device={device}
          />

          <FeatureCard
            icon={<BookOpen className={cn(device.isMobile ? 'h-6 w-6' : 'h-8 w-8', 'text-white')} />}
            title="Your Story"
            description="Every story is unique and created just for your drawing and imagination"
            gradient="from-mint-green to-mint-green-light"
            device={device}
          />
        </div>

        {/* Sample Gallery */}
        <div className={cn(
          'bg-white rounded-3xl shadow-xl',
          device.isMobile ? 'p-6' : 'p-8 md:p-12'
        )}>
          <h2 className={cn(
            'font-bold text-charcoal mb-8 font-rounded text-center',
            device.isMobile ? 'text-2xl mb-6' : 'text-3xl md:text-4xl'
          )}>
            Need Inspiration? Check These Out!
          </h2>
          <div className={cn(
            'gap-6',
            device.isMobile ? 'grid grid-cols-2' :
            device.isTablet ? 'grid grid-cols-3' :
            'grid grid-cols-2 md:grid-cols-4'
          )}>
            {[
              { 
                src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300", 
                alt: "Child's drawing of house with sun", 
                title: "Magic House" 
              },
              { 
                src: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300", 
                alt: "Child's colorful animal drawings", 
                title: "Animal Friends" 
              },
              { 
                src: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300", 
                alt: "Child's drawing with rainbow and clouds", 
                title: "Rainbow World" 
              },
              { 
                src: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300", 
                alt: "Child's space-themed drawing with rockets", 
                title: "Space Adventure" 
              }
            ].map((sample, index) => (
              <div 
                key={index}
                className={cn(
                  'group cursor-pointer interactive-element touch-target',
                  !device.reducedMotion && 'transform transition-all duration-300',
                  device.hasHover && 'hover:scale-105'
                )}
                data-testid={`sample-${index}`}
              >
                <img 
                  src={sample.src} 
                  alt={sample.alt}
                  className={cn(
                    'w-full object-cover rounded-2xl shadow-lg transition-all duration-300',
                    device.isMobile ? 'h-24' : 'h-32 md:h-40',
                    device.hasHover && 'group-hover:shadow-2xl'
                  )}
                  loading="lazy"
                />
                <p className={cn(
                  'text-center mt-3 font-medium text-gray-600',
                  device.isMobile ? 'text-xs' : 'text-sm'
                )}>
                  {sample.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ResponsiveContainer>
  );
}
