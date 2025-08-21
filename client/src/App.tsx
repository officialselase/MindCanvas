import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Upload from "@/pages/upload";
import Processing from "@/pages/processing";
import Story from "@/pages/story";
import Navigation from "@/components/navigation";
import MagicBackground from "@/components/magic-background";
import { useDeviceDetection } from "@/hooks/use-device-detection";
import { cn } from "@/lib/utils";

function Router() {
  const device = useDeviceDetection();

  return (
    <div className={cn(
      'min-h-screen bg-gradient-to-br from-cream via-purple-50 to-blue-50 relative',
      device.isVR ? 'vr-depth perspective-1000' : 'overflow-hidden',
      device.reducedMotion && 'motion-reduce:transition-none'
    )}>
      <MagicBackground />
      <Navigation />
      <main className={cn(
        'relative z-10 pb-8',
        device.isWatch ? 'px-1' : 
        device.isMobile ? 'px-3' : 
        'px-4 md:px-6',
        device.isVR && 'vr-element'
      )}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/upload" component={Upload} />
          <Route path="/processing/:jobId" component={Processing} />
          <Route path="/story/:jobId" component={Story} />
          <Route component={NotFound} />
        </Switch>
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
