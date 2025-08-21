import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import InteractiveElement from "@/components/ui/interactive-element";
import { Download, Share, Plus, Volume2, VolumeX, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Story, InteractiveElement as IInteractiveElement } from "@shared/schema";

interface StoryPageProps {
  params: {
    jobId: string;
  };
}

export default function Story({ params }: StoryPageProps) {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const { toast } = useToast();

  const { data: story, isLoading, error } = useQuery<Story>({
    queryKey: ['/api/stories', params.jobId],
  });

  const handleElementClick = (element: IInteractiveElement) => {
    if (soundEnabled && element.sound) {
      // In a real app, this would play the actual sound file
      console.log(`Playing sound: ${element.sound}`);
    }
    
    toast({
      title: "Magic Activated! ✨",
      description: `You clicked on the ${element.type}! Watch it ${element.animation}!`,
    });
  };

  const handleSaveStory = () => {
    // In a real app, this would implement actual save functionality
    toast({
      title: "Story Saved! 📚",
      description: "Your magical story has been saved to your collection.",
    });
  };

  const handleShareStory = async () => {
    if (navigator.share && story) {
      try {
        await navigator.share({
          title: story.title,
          text: "Check out this magical story created from a drawing!",
          url: window.location.href,
        });
      } catch (error) {
        console.log("Share cancelled");
      }
    } else {
      // Fallback to copying URL
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link Copied! 🔗",
        description: "Story link has been copied to your clipboard.",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto text-center">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded mb-4"></div>
          <div className="h-64 bg-gray-200 rounded mb-8"></div>
        </div>
      </div>
    );
  }

  if (error || !story) {
    return (
      <div className="max-w-4xl mx-auto text-center">
        <Card className="p-8">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Story Not Found</h1>
          <p className="text-gray-600 mb-6">The story you're looking for doesn't exist or failed to load.</p>
          <Link href="/upload">
            <Button data-testid="button-try-again">Try Creating Another Story</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      
      {/* Story Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-charcoal mb-4 font-rounded" data-testid="text-story-title">
          {story.title}
        </h1>
        <p className="text-lg text-gray-600">
          Click on characters and objects to make them come alive!
        </p>
      </div>

      {/* Interactive Story Canvas */}
      <Card className="relative bg-white rounded-3xl shadow-xl overflow-hidden mb-8">
        {/* Story Background */}
        <div className="relative">
          <img 
            src={story.backgroundImageUrl || story.originalImageUrl} 
            alt="Story background" 
            className="w-full h-64 md:h-96 object-cover"
            data-testid="img-story-background"
          />
          
          {/* Interactive Elements Overlay */}
          <div className="absolute inset-0">
            {story.interactiveElements && Array.isArray(story.interactiveElements) && story.interactiveElements.map((element: any) => (
              <InteractiveElement
                key={element.id}
                element={element}
                onClick={() => handleElementClick(element)}
                soundEnabled={soundEnabled}
              />
            ))}
          </div>

          {/* Sound Toggle */}
          <div className="absolute top-4 right-4">
            <Button
              variant="secondary"
              size="icon"
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="w-12 h-12 bg-white/90 rounded-full hover:bg-white transition-all duration-300 shadow-lg"
              data-testid="button-toggle-sound"
            >
              {soundEnabled ? (
                <Volume2 className="h-5 w-5 text-magic-purple" />
              ) : (
                <VolumeX className="h-5 w-5 text-gray-400" />
              )}
            </Button>
          </div>
        </div>
      </Card>

      {/* Story Text */}
      <Card className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-charcoal mb-6 text-center font-rounded">
            Your Magical Story
          </h2>
          
          <div className="space-y-6 text-lg leading-relaxed text-gray-700">
            {story.storyText.map((paragraph, index) => (
              <p 
                key={index}
                className={`p-6 rounded-2xl ${
                  index % 3 === 0 
                    ? 'bg-gradient-to-r from-magic-purple/5 to-sunrise-orange/5' 
                    : index % 3 === 1 
                    ? 'bg-gradient-to-r from-mint-green/5 to-magic-purple/5'
                    : 'bg-gradient-to-r from-sunrise-orange/5 to-mint-green/5'
                }`}
                data-testid={`text-story-paragraph-${index}`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
        <Button
          onClick={handleSaveStory}
          className="w-full sm:w-auto bg-gradient-to-r from-mint-green to-mint-green-light text-white font-bold py-4 px-8 rounded-2xl text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          data-testid="button-save-story"
        >
          <Download className="mr-2 h-5 w-5" />
          Save My Story
        </Button>
        
        <Button
          onClick={handleShareStory}
          className="w-full sm:w-auto bg-gradient-to-r from-sunrise-orange to-sunrise-orange-light text-white font-bold py-4 px-8 rounded-2xl text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          data-testid="button-share-story"
        >
          <Share className="mr-2 h-5 w-5" />
          Share Story
        </Button>
        
        <Link href="/upload">
          <Button
            className="w-full sm:w-auto magic-gradient text-white font-bold py-4 px-8 rounded-2xl text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            data-testid="button-create-new"
          >
            <Plus className="mr-2 h-5 w-5" />
            Create Another Story
          </Button>
        </Link>
      </div>

      {/* Back Navigation */}
      <div className="text-center">
        <Link href="/">
          <Button variant="ghost" className="text-gray-600 hover:text-charcoal" data-testid="link-home">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
