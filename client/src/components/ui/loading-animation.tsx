import { Wand2 } from "lucide-react";

interface LoadingAnimationProps {
  message?: string;
}

export default function LoadingAnimation({ message }: LoadingAnimationProps) {
  return (
    <div className="mb-8">
      {/* Main Loading Spinner */}
      <div className="relative w-32 h-32 mx-auto mb-6">
        <div className="absolute inset-0 animate-spin">
          <div className="w-32 h-32 border-4 border-magic-purple-light border-t-magic-purple rounded-full"></div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Wand2 className="h-8 w-8 text-magic-purple animate-bounce-gentle" />
        </div>
      </div>
      
      {/* Magical Sparkles */}
      <div className="flex justify-center space-x-2 mb-6">
        <div className="w-3 h-3 bg-sunrise-orange rounded-full animate-bounce" style={{animationDelay: '0s'}}></div>
        <div className="w-3 h-3 bg-magic-purple rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
        <div className="w-3 h-3 bg-mint-green rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
        <div className="w-3 h-3 bg-sunrise-orange-light rounded-full animate-bounce" style={{animationDelay: '0.3s'}}></div>
        <div className="w-3 h-3 bg-magic-purple-light rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
      </div>

      {message && (
        <p className="text-lg text-charcoal font-medium text-center" data-testid="text-loading-message">
          {message}
        </p>
      )}
    </div>
  );
}
