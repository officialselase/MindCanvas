import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, Image, AlertCircle } from "lucide-react";
import { Card } from "./card";
import { Button } from "./button";

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  isUploading?: boolean;
}

export default function FileUpload({ onFileSelect, isUploading = false }: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false);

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

  return (
    <div className="text-center">
      {/* Sample Image */}
      <div className="mb-6">
        <img 
          src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
          alt="Children's colorful drawing with crayons" 
          className="w-32 h-24 md:w-48 md:h-36 object-cover rounded-2xl mx-auto shadow-lg" 
        />
      </div>
      
      <div className="mb-6">
        <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-r from-magic-purple to-sunrise-orange rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce-gentle">
          <Upload className="h-8 w-8 md:h-10 md:w-10 text-white" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-charcoal mb-3 font-rounded">
          Upload Your Masterpiece
        </h2>
        <p className="text-gray-600 text-lg mb-6">
          Drag and drop your drawing here, or click to browse
        </p>
      </div>

      {/* Drop Zone */}
      <div
        {...getRootProps()}
        className={`relative border-4 border-dashed rounded-3xl p-8 transition-all duration-300 cursor-pointer ${
          isDragActive || dragActive
            ? 'border-magic-purple bg-magic-purple/5 scale-[1.02]'
            : hasErrors
            ? 'border-red-300 bg-red-50'
            : 'border-magic-purple-light hover:border-magic-purple hover:bg-magic-purple/5'
        }`}
        data-testid="dropzone-upload"
      >
        <input {...getInputProps()} data-testid="input-file" />
        
        <Button 
          type="button"
          disabled={isUploading}
          className="w-full magic-gradient text-white font-bold py-4 px-8 rounded-2xl text-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:transform-none"
          data-testid="button-choose-file"
        >
          <Image className="mr-3 h-6 w-6" />
          {isUploading ? "Uploading..." : "Choose Your Drawing"}
        </Button>

        {isDragActive && (
          <div className="absolute inset-0 bg-magic-purple/10 rounded-3xl flex items-center justify-center">
            <p className="text-magic-purple font-bold text-xl">Drop your drawing here!</p>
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
