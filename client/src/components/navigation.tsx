import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Wand2, HelpCircle } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function Navigation() {
  const [location] = useLocation();
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <>
      <nav className="relative z-10 p-4 md:p-6">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <Link href="/">
            <div className="flex items-center space-x-3 cursor-pointer" data-testid="link-logo">
              <div className="w-12 h-12 bg-gradient-to-r from-magic-purple to-sunrise-orange rounded-full flex items-center justify-center text-white text-xl font-bold animate-pulse-slow">
                <Wand2 className="h-6 w-6" />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-magic-purple-dark font-rounded">
                The Imagination Engine
              </h1>
            </div>
          </Link>

          <Dialog open={helpOpen} onOpenChange={setHelpOpen}>
            <DialogTrigger asChild>
              <Button
                variant="secondary" 
                size="icon"
                className="w-12 h-12 bg-white rounded-full shadow-lg hover:bg-magic-purple hover:text-white transition-all duration-300 transform hover:scale-105"
                data-testid="button-help"
              >
                <HelpCircle className="h-5 w-5" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-magic-purple to-sunrise-orange rounded-full flex items-center justify-center mx-auto mb-4">
                    <HelpCircle className="h-8 w-8 text-white" />
                  </div>
                  <span className="font-rounded text-2xl">How It Works</span>
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-4 text-left">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-magic-purple rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">1</div>
                  <p className="text-gray-700">Upload your amazing drawing or choose from our examples</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-sunrise-orange rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">2</div>
                  <p className="text-gray-700">Our magic AI creates a personalized story from your art</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-mint-green rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">3</div>
                  <p className="text-gray-700">Click on characters and objects to bring them to life!</p>
                </div>
              </div>
              
              <Button 
                onClick={() => setHelpOpen(false)}
                className="w-full magic-gradient text-white font-bold py-3 px-6 rounded-2xl hover:shadow-lg transition-all duration-300"
                data-testid="button-close-help"
              >
                Got It!
              </Button>
            </DialogContent>
          </Dialog>
        </div>
      </nav>
    </>
  );
}
