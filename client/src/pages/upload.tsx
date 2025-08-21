import { useState } from "react";
import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import FileUpload from "@/components/ui/file-upload";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Wand2 } from "lucide-react";
import { Link } from "wouter";

export default function Upload() {
  const [, setLocation] = useLocation();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const { toast } = useToast();

  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('drawing', file);
      
      const response = await apiRequest('POST', '/api/stories', formData);
      return response.json();
    },
    onSuccess: (data) => {
      setLocation(`/processing/${data.jobId}`);
    },
    onError: (error) => {
      console.error("Upload error:", error);
      toast({
        title: "Upload Failed",
        description: "There was an error uploading your drawing. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewUrl(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = () => {
    if (selectedFile) {
      uploadMutation.mutate(selectedFile);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8 md:mb-12">
        <h1 className="text-3xl md:text-5xl font-bold text-charcoal mb-4 font-rounded">
          Upload Your Masterpiece
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Choose your amazing artwork to transform into a magical interactive story!
        </p>
      </div>

      {!previewUrl ? (
        /* Upload Interface */
        <Card className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-8">
          <FileUpload 
            onFileSelect={handleFileSelect}
            isUploading={uploadMutation.isPending}
          />
          <div className="mt-6 text-center text-sm text-gray-500">
            Supported formats: JPG, PNG, GIF, WebP • Max size: 10MB
          </div>
        </Card>
      ) : (
        /* Preview Interface */
        <Card className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-charcoal mb-4 font-rounded">
              Your Amazing Drawing!
            </h2>
            <p className="text-lg text-gray-600">
              Take a look at your masterpiece. Ready to create a magical story?
            </p>
          </div>

          {/* Drawing Preview */}
          <div className="relative mb-8">
            <img 
              src={previewUrl} 
              alt="Uploaded drawing preview" 
              className="w-full max-w-2xl mx-auto rounded-2xl shadow-lg"
              data-testid="img-preview"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-magic-purple/10 to-sunrise-orange/10 rounded-2xl pointer-events-none"></div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              variant="outline"
              onClick={handleReset}
              className="w-full sm:w-auto bg-gray-100 hover:bg-gray-200 text-charcoal font-bold py-4 px-8 rounded-2xl text-lg transition-all duration-300"
              data-testid="button-change-drawing"
            >
              <ArrowLeft className="mr-2 h-5 w-5" />
              Choose Different Drawing
            </Button>
            
            <Button
              onClick={handleUpload}
              disabled={uploadMutation.isPending}
              className="w-full sm:w-auto magic-gradient text-white font-bold py-4 px-8 rounded-2xl text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:transform-none"
              data-testid="button-create-story"
            >
              <Wand2 className="mr-2 h-5 w-5" />
              {uploadMutation.isPending ? "Creating..." : "Create My Story!"}
            </Button>
          </div>
        </Card>
      )}

      {/* Back to Home */}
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
