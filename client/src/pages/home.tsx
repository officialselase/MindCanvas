import { Link } from "wouter";
import { Wand2, Sparkles, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto text-center">
      {/* Hero Section */}
      <div className="mb-8 md:mb-12">
        <h1 className="text-4xl md:text-6xl font-bold text-charcoal mb-6 font-rounded">
          Turn Your Drawing Into a{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-magic-purple to-sunrise-orange">
            Magical Story
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8">
          Upload your amazing artwork and watch it come to life with characters, animations, and an enchanting story just for you!
        </p>
        
        <Link href="/upload">
          <Button 
            size="lg" 
            className="magic-gradient text-white font-bold py-6 px-12 rounded-3xl text-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 font-rounded"
            data-testid="button-get-started"
          >
            <Wand2 className="mr-3 h-6 w-6" />
            Get Started
          </Button>
        </Link>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white rounded-3xl shadow-xl p-8 transform hover:scale-105 transition-all duration-300">
          <div className="w-16 h-16 bg-gradient-to-r from-magic-purple to-magic-purple-light rounded-full flex items-center justify-center mx-auto mb-4">
            <Wand2 className="h-8 w-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-charcoal mb-3 font-rounded">AI Magic</h3>
          <p className="text-gray-600">
            Our AI analyzes your drawing and creates personalized characters and stories
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 transform hover:scale-105 transition-all duration-300">
          <div className="w-16 h-16 bg-gradient-to-r from-sunrise-orange to-sunrise-orange-light rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-charcoal mb-3 font-rounded">Interactive Fun</h3>
          <p className="text-gray-600">
            Click on characters and objects to bring them to life with animations and sounds
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 transform hover:scale-105 transition-all duration-300">
          <div className="w-16 h-16 bg-gradient-to-r from-mint-green to-mint-green-light rounded-full flex items-center justify-center mx-auto mb-4">
            <BookOpen className="h-8 w-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-charcoal mb-3 font-rounded">Your Story</h3>
          <p className="text-gray-600">
            Every story is unique and created just for your drawing and imagination
          </p>
        </div>
      </div>

      {/* Sample Gallery */}
      <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
        <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-8 font-rounded">
          Need Inspiration? Check These Out!
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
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
              className="group cursor-pointer transform hover:scale-105 transition-all duration-300"
              data-testid={`sample-${index}`}
            >
              <img 
                src={sample.src} 
                alt={sample.alt}
                className="w-full h-32 md:h-40 object-cover rounded-2xl shadow-lg group-hover:shadow-2xl transition-all duration-300" 
              />
              <p className="text-center mt-3 text-sm font-medium text-gray-600">{sample.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
