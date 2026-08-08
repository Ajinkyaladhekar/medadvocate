'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import imageCompression from 'browser-image-compression';
import { Upload, FileText, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';

interface FileUploadProps {
  onUploadComplete: (data: {
    claimId: string;
    denialCode: string;
    ocrText: string;
    confidence: number;
  }) => void;
  onError: (error: string) => void;
}

export function FileUpload({ onUploadComplete, onError }: FileUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState<string>('');
  const [fileName, setFileName] = useState<string>('');

  const compressImage = async (file: File): Promise<File> => {
    const options = {
      maxSizeMB: 1,
      maxWidthOrHeight: 2048,
      useWebWorker: true,
      fileType: file.type as string,
    };

    try {
      setProgress('Compressing image...');
      const compressedFile = await imageCompression(file, options);
      return compressedFile as File;
    } catch {
      // If compression fails, return original file
      return file;
    }
  };

  const uploadFile = async (file: File) => {
    setUploading(true);
    setFileName(file.name);

    try {
      // Compress if image
      let processedFile = file;
      if (file.type.startsWith('image/')) {
        processedFile = await compressImage(file);
      }

      setProgress('Uploading and analyzing...');

      const formData = new FormData();
      formData.append('file', processedFile);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Upload failed');
      }

      if (data.lowConfidence) {
        onError(
          `OCR confidence is ${data.confidence}% (below 80% threshold). Please upload a clearer image of your medical bill.`
        );
        return;
      }

      setProgress('Analysis complete!');
      onUploadComplete({
        claimId: data.claimId,
        denialCode: data.denialCode,
        ocrText: data.ocrText,
        confidence: data.confidence,
      });
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Upload failed. Please try again.';
      onError(errorMessage);
    } finally {
      setUploading(false);
    }
  };

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        uploadFile(acceptedFiles[0]);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp', '.tiff'],
      'application/pdf': ['.pdf'],
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
    disabled: uploading,
  });

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        {...getRootProps()}
        className={`
          relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer
          transition-all duration-300 ease-in-out
          ${isDragActive
            ? 'border-emerald-500 bg-emerald-50 scale-[1.02]'
            : 'border-navy-300 hover:border-emerald-400 hover:bg-navy-50'
          }
          ${uploading ? 'pointer-events-none opacity-75' : ''}
        `}
      >
        <input {...getInputProps()} />

        {uploading ? (
          <div className="space-y-4">
            <Loader2 className="h-12 w-12 text-emerald-600 mx-auto animate-spin" />
            <p className="text-navy-700 font-medium">{progress}</p>
            <p className="text-sm text-navy-500">{fileName}</p>
            {/* Skeleton loader */}
            <div className="space-y-3 mt-6">
              <div className="skeleton h-4 w-3/4 mx-auto" />
              <div className="skeleton h-4 w-1/2 mx-auto" />
              <div className="skeleton h-4 w-2/3 mx-auto" />
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
              <Upload className="h-8 w-8 text-emerald-600" />
            </div>
            <div>
              <p className="text-lg font-semibold text-navy-800">
                {isDragActive ? 'Drop your medical bill here' : 'Upload Your Medical Bill'}
              </p>
              <p className="text-navy-500 mt-2">
                Drag & drop or click to browse. Supports images and PDFs (max 10MB).
              </p>
            </div>
            <div className="flex items-center justify-center space-x-4 text-xs text-navy-400">
              <span className="flex items-center space-x-1">
                <FileText className="h-3 w-3" />
                <span>PDF, PNG, JPG, WEBP</span>
              </span>
              <span>|</span>
              <span>Max 10MB</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function UploadSuccess({
  denialCode,
  confidence,
}: {
  denialCode: string;
  confidence: number;
}) {
  return (
    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 max-w-2xl mx-auto">
      <div className="flex items-start space-x-3">
        <CheckCircle className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-semibold text-emerald-800">Analysis Complete</h3>
          <p className="text-emerald-700 mt-1">
            We identified denial code <strong>{denialCode}</strong> with{' '}
            <strong>{confidence}%</strong> confidence.
          </p>
          <p className="text-sm text-emerald-600 mt-2">
            Select a plan below to generate your legal appeal letter.
          </p>
        </div>
      </div>
    </div>
  );
}

export function UploadError({ message }: { message: string }) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-xl p-6 max-w-2xl mx-auto">
      <div className="flex items-start space-x-3">
        <AlertCircle className="h-6 w-6 text-red-600 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-semibold text-red-800">Upload Issue</h3>
          <p className="text-red-700 mt-1">{message}</p>
        </div>
      </div>
    </div>
  );
}
