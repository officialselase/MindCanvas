import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import LoadingAnimation from "@/components/ui/loading-animation";
import { Card } from "@/components/ui/card";

interface ProcessingPageProps {
  params: {
    jobId: string;
  };
}

const loadingMessages = [
  { icon: "fas fa-search", text: "Looking at your amazing drawing..." },
  { icon: "fas fa-brain", text: "Understanding your characters..." },
  { icon: "fas fa-wand-magic-sparkles", text: "Creating magical story elements..." },
  { icon: "fas fa-book", text: "Writing your personalized story..." }
];

const funFacts = [
  "Every drawing tells a unique story! Our AI looks at colors, shapes, and characters to create something special just for you.",
  "Did you know that children's drawings often contain hidden meanings and emotions?",
  "The average child uses 7 different colors in their artwork - each one helps tell their story!",
  "Your imagination is the most powerful tool for creating amazing stories and adventures!"
];

export default function Processing({ params }: ProcessingPageProps) {
  const [, setLocation] = useLocation();
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [currentFactIndex] = useState(Math.floor(Math.random() * funFacts.length));

  const { data: story, isLoading } = useQuery({
    queryKey: ['/api/stories', params.jobId],
    refetchInterval: 2000, // Poll every 2 seconds
  });

  // Rotate loading messages
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  // Redirect when story is complete
  useEffect(() => {
    if (story && 'status' in story) {
      if (story.status === 'completed') {
        setLocation(`/story/${params.jobId}`);
      } else if (story.status === 'failed') {
        setLocation('/upload');
      }
    }
  }, [story, params.jobId, setLocation]);

  const currentMessage = loadingMessages[currentMessageIndex];
  const currentFact = funFacts[currentFactIndex];

  if (isLoading && !story) {
    return (
      <div className="max-w-4xl mx-auto">
        <LoadingAnimation message="Connecting to the magic..." />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="bg-white rounded-3xl shadow-xl p-8 md:p-12 text-center">
        
        {/* Loading Animation */}
        <LoadingAnimation />

        {/* Loading Messages */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-charcoal mb-6 font-rounded">
            Creating Your Magical Story...
          </h1>
          
          <div className="bg-gradient-to-r from-magic-purple/10 to-sunrise-orange/10 rounded-2xl p-6 mb-6">
            <p className="text-lg text-charcoal font-medium flex items-center justify-center space-x-3">
              <i className={`${currentMessage.icon} text-magic-purple`}></i>
              <span data-testid="text-loading-message">{currentMessage.text}</span>
            </p>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center space-x-4 md:space-x-8 mb-8">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-magic-purple rounded-full flex items-center justify-center text-white mb-2">
              <i className="fas fa-check"></i>
            </div>
            <span className="text-sm text-charcoal font-medium">Analyzing</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-magic-purple-light rounded-full flex items-center justify-center text-white mb-2 animate-pulse">
              <i className="fas fa-wand-magic-sparkles"></i>
            </div>
            <span className="text-sm text-charcoal font-medium">Creating</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-400 mb-2">
              <i className="fas fa-star"></i>
            </div>
            <span className="text-sm text-gray-400 font-medium">Finishing</span>
          </div>
        </div>

        {/* Fun Facts */}
        <div className="bg-gradient-to-r from-mint-green/10 to-sunrise-orange/10 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-charcoal mb-3 font-rounded">
            Did You Know? ✨
          </h3>
          <p className="text-gray-600" data-testid="text-fun-fact">
            {currentFact}
          </p>
        </div>
      </Card>
    </div>
  );
}
