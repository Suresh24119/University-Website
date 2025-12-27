import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Upload, X, CheckCircle, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface FileUploaderProps {
  onUploadComplete: (url: string) => void;
  folder?: 'news' | 'events' | 'profiles' | 'uploads' | 'library';
  accept?: string;
  maxSize?: number; // in MB
  label?: string;
  currentUrl?: string;
}

export default function FileUploader({
  onUploadComplete,
  folder = 'uploads',
  accept = 'image/*',
  maxSize = 10,
  label = 'Upload File',
  currentUrl,
}: FileUploaderProps) {
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(currentUrl || null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    // Validate file size
    const fileSizeMB = selectedFile.size / 1024 / 1024;
    if (fileSizeMB > maxSize) {
      toast({
        title: 'Error',
        description: `File size must be less than ${maxSize}MB`,
        variant: 'destructive',
      });
      return;
    }

    setFile(selectedFile);
    setUploadedUrl(null);
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setProgress(0);

    try {
      const token = localStorage.getItem('token');

      // Step 1: Get signed upload URL
      const signedUrlResponse = await fetch('/api/admin/uploads/signed-url', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          filename: file.name,
          contentType: file.type,
          fileSize: file.size,
          folder,
        }),
      });

      if (!signedUrlResponse.ok) {
        const error = await signedUrlResponse.json();
        throw new Error(error.error || 'Failed to get upload URL');
      }

      const { uploadUrl, fileUrl } = await signedUrlResponse.json();

      // Step 2: Upload file directly to S3
      setProgress(50);
      const uploadResponse = await fetch(uploadUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': file.type,
        },
        body: file,
      });

      if (!uploadResponse.ok) {
        throw new Error('Failed to upload file to S3');
      }

      setProgress(100);
      setUploadedUrl(fileUrl);
      onUploadComplete(fileUrl);

      toast({
        title: 'Success',
        description: 'File uploaded successfully',
      });

      // Clear file input
      setFile(null);
    } catch (error: any) {
      console.error('Upload error:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to upload file',
        variant: 'destructive',
      });
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  const handleRemove = () => {
    setFile(null);
    setUploadedUrl(null);
  };

  return (
    <div className="space-y-4">
      <div>
        <Label>{label}</Label>
        <div className="mt-2">
          {!uploadedUrl ? (
            <>
              <Input
                type="file"
                accept={accept}
                onChange={handleFileChange}
                disabled={uploading}
              />
              {file && (
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-sm text-slate-600">
                    {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                  </span>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={handleRemove}
                    disabled={uploading}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
              {file && !uploading && (
                <Button
                  type="button"
                  onClick={handleUpload}
                  className="mt-2"
                  size="sm"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Upload
                </Button>
              )}
              {uploading && (
                <div className="mt-2 space-y-2">
                  <Progress value={progress} />
                  <p className="text-sm text-slate-600">Uploading... {progress}%</p>
                </div>
              )}
            </>
          ) : (
            <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-md">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div className="flex-1">
                <p className="text-sm font-medium text-green-900">File uploaded</p>
                <a
                  href={uploadedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-green-700 hover:underline"
                >
                  View file
                </a>
              </div>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={handleRemove}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Max file size: {maxSize}MB. Accepted formats: {accept}
        </p>
      </div>
    </div>
  );
}
