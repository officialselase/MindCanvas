import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, Image, AlertCircle, Camera } from "lucide-react";
import { Card } from "./card";
import { Button } from "./button";
import { useDeviceDetection } from "@/hooks/use-device-detection";
import { cn } from "@/lib/utils";

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  isUploading?: boolean;
}

export default function FileUpload({ onFileSelect, isUploading = false }: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const device = useDeviceDetection();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onFileSelect(acceptedFiles[0]);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    maxSize: 10 * 1024 * 1024, // 10MB
    multiple: false,
    onDragEnter: () => setDragActive(true),
    onDragLeave: () => setDragActive(false),
  });

  const hasErrors = fileRejections.length > 0;

  // Mobile camera capture
  const handleCameraCapture = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.capture = 'environment';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        onFileSelect(file);
      }
    };
    input.click();
  };

  return (
    <div className="text-center">
      {/* Sample Image - responsive sizing */}
      {!device.isWatch && (
        <div className={cn('mb-6', device.isMobile && 'mb-4')}>
          <img 
            src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
            alt="Children's colorful drawing with crayons" 
            className={cn(
              'object-cover rounded-2xl mx-auto shadow-lg',
              device.isMobile ? 'w-24 h-18' :
              device.isTablet ? 'w-40 h-30' :
              'w-32 h-24 md:w-48 md:h-36'
            )}
            loading="lazy"
          />
        </div>
      )}
      
      <div className={cn('mb-6', device.isMobile && 'mb-4')}>
        <div className={cn(
          'bg-gradient-to-r from-magic-purple to-sunrise-orange rounded-full flex items-center justify-center mx-auto mb-4',
          device.isWatch ? 'w-8 h-8' :
          device.isMobile ? 'w-16 h-16' :
          'w-20 h-20 md:w-24 md:h-24',
          !device.reducedMotion && 'animate-bounce-gentle'
        )}>
          <Upload className={cn(
            'text-white',
            device.isWatch ? 'h-4 w-4' :
            device.isMobile ? 'h-6 w-6' :
            'h-8 w-8 md:h-10 md:w-10'
          )} />
        </div>
        <h2 className={cn(
          'font-bold text-charcoal mb-3 font-rounded',
          device.isWatch ? 'text-sm mb-2' :
          device.isMobile ? 'text-xl mb-2' :
          'text-2xl md:text-3xl'
        )}>
          {device.isWatch ? 'Upload' : 'Upload Your Masterpiece'}
        </h2>
        {!device.isWatch && (
          <p className={cn(
            'text-gray-600 mb-6',
            device.isMobile ? 'text-base mb-4' : 'text-lg'
          )}>
            {device.isMobile ? 'Take a photo or select from gallery' : 'Drag and drop your drawing here, or click to browse'}
          </p>
        )}
      </div>

      {/* Drop Zone */}
      <div
        {...getRootProps()}
        className={cn(
          'relative border-4 border-dashed rounded-3xl transition-all duration-300 cursor-pointer touch-target',
          device.isWatch ? 'p-2 border-2' :
          device.isMobile ? 'p-4' : 'p-8',
          isDragActive || dragActive
            ? 'border-magic-purple bg-magic-purple/5 scale-[1.02]'
            : hasErrors
            ? 'border-red-300 bg-red-50'
            : 'border-magic-purple-light hover:border-magic-purple hover:bg-magic-purple/5'
        )}
        data-testid="dropzone-upload"
      >
        <input {...getInputProps()} data-testid="input-file" />
        
        {/* Mobile camera button */}
        {device.isMobile && (
          <div className="flex flex-col space-y-3 mb-4">
            <Button 
              type="button"
              onClick={handleCameraCapture}
              disabled={isUploading}
              className={cn(
                'w-full bg-gradient-to-r from-mint-green to-mint-green-light text-white font-bold rounded-2xl transition-all duration-300 touch-target',
                device.isMobile ? 'py-3 px-6 text-lg' : 'py-4 px-8 text-xl',
                !device.reducedMotion && 'hover:shadow-2xl transform hover:scale-105',
                'disabled:opacity-50 disabled:transform-none'
              )}
              data-testid="button-camera-capture"
            >
              <Camera className={cn('mr-2', device.isMobile ? 'h-5 w-5' : 'h-6 w-6')} />
              Take Photo
            </Button>
            
            <div className="text-center text-sm text-gray-400">or</div>
          </div>
        )}
        
        <Button 
          type="button"
          disabled={isUploading}
          className={cn(
            'w-full magic-gradient text-white font-bold rounded-2xl transition-all duration-300 touch-target',
            device.isWatch ? 'py-2 px-4 text-xs' :
            device.isMobile ? 'py-3 px-6 text-lg' : 'py-4 px-8 text-xl',
            !device.reducedMotion && 'hover:shadow-2xl transform hover:scale-105',
            'disabled:opacity-50 disabled:transform-none'
          )}
          data-testid="button-choose-file"
        >
          <Image className={cn('mr-3', 
            device.isWatch ? 'h-3 w-3' :
            device.isMobile ? 'h-5 w-5' : 'h-6 w-6'
          )} />
          {isUploading ? "Uploading..." : 
           device.isWatch ? "Choose" :
           device.isMobile ? "Choose From Gallery" : 
           "Choose Your Drawing"}
        </Button>

        {isDragActive && !device.isMobile && (
          <div className="absolute inset-0 bg-magic-purple/10 rounded-3xl flex items-center justify-center">
            <p className={cn(
              'text-magic-purple font-bold',
              device.isWatch ? 'text-xs' : 'text-xl'
            )}>
              {device.isWatch ? 'Drop here!' : 'Drop your drawing here!'}
            </p>
          </div>
        )}
      </div>

      {/* Error Messages */}
      {hasErrors && (
        <div className="mt-4 p-4 bg-red-50 rounded-2xl">
          <div className="flex items-center justify-center text-red-600 mb-2">
            <AlertCircle className="h-5 w-5 mr-2" />
            <span className="font-medium">Upload Error</span>
          </div>
          {fileRejections.map(({ file, errors }) => (
            <div key={file.name} className="text-sm text-red-600">
              {errors.map(error => (
                <p key={error.code}>{error.message}</p>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
