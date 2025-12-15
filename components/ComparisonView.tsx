import React from 'react';
import { ImageFile, AppStatus } from '../types';
import { LoadingSpinner } from './LoadingSpinner';

interface ComparisonViewProps {
  originalImage: ImageFile;
  generatedImage: string | null;
  status: AppStatus;
  onReset: () => void;
  onGenerate: () => void;
  error: string | null;
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({
  originalImage,
  generatedImage,
  status,
  onReset,
  onGenerate,
  error
}) => {
  const isProcessing = status === AppStatus.PROCESSING;

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = 'linkedin-headshot.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-8 mb-8">
        {/* Original Image */}
        <div className="flex-1 bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-slate-700">Original Photo</h3>
            <button 
              onClick={onReset}
              className="text-sm text-slate-400 hover:text-red-500 transition-colors"
              disabled={isProcessing}
            >
              Change Photo
            </button>
          </div>
          <div className="aspect-square relative rounded-xl overflow-hidden bg-slate-100 ring-1 ring-slate-900/5">
             <img 
               src={originalImage.previewUrl} 
               alt="Original" 
               className="w-full h-full object-cover"
             />
          </div>
        </div>

        {/* Arrow / Action Area - Desktop */}
        <div className="hidden lg:flex flex-col justify-center items-center space-y-4 px-4">
          <div className="w-px h-full bg-slate-200 absolute left-1/2 -z-10"></div>
          {status === AppStatus.IDLE && (
             <button
             onClick={onGenerate}
             className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
           >
             <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
             </svg>
           </button>
          )}
          {status === AppStatus.PROCESSING && (
            <div className="bg-white p-3 rounded-full shadow-md border border-slate-100">
               <LoadingSpinner />
            </div>
          )}
          {status === AppStatus.SUCCESS && (
            <div className="text-green-500 bg-green-50 p-2 rounded-full">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
        </div>

        {/* Generated Image */}
        <div className="flex-1 bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-slate-700">Professional Headshot</h3>
            {generatedImage && (
              <span className="text-xs font-medium px-2 py-1 bg-green-100 text-green-700 rounded-full">
                AI Generated
              </span>
            )}
          </div>
          
          <div className="aspect-square relative rounded-xl overflow-hidden bg-slate-50 ring-1 ring-slate-900/5 flex items-center justify-center group">
            {generatedImage ? (
              <>
                <img 
                  src={generatedImage} 
                  alt="Generated Headshot" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button
                    onClick={handleDownload}
                    className="bg-white text-slate-900 px-6 py-2 rounded-full font-medium transform translate-y-4 group-hover:translate-y-0 transition-all hover:bg-blue-50"
                  >
                    Download
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center p-8">
                {isProcessing ? (
                  <div className="space-y-4">
                    <p className="text-slate-500 font-medium animate-pulse">Analyzing features...</p>
                    <p className="text-slate-400 text-sm">Applying professional styling...</p>
                    <p className="text-slate-400 text-sm">Adjusting lighting...</p>
                  </div>
                ) : (
                  <div className="space-y-2 text-slate-400">
                    <svg className="w-16 h-16 mx-auto opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p>Your new headshot will appear here</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Action Button */}
      <div className="lg:hidden flex justify-center mb-8">
        {status === AppStatus.IDLE && (
           <button
             onClick={onGenerate}
             className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold shadow-lg transition-colors flex items-center justify-center gap-2"
           >
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
             </svg>
             Generate Headshot
           </button>
        )}
      </div>

      {/* Action Bar (Desktop) */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="text-slate-600 text-sm">
          <p><strong>Tip:</strong> For best results, ensure your face is clearly visible in the original photo.</p>
        </div>
        
        <div className="flex gap-3 w-full sm:w-auto">
          {generatedImage && (
             <button
               onClick={handleDownload}
               className="flex-1 sm:flex-none bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
             >
               Download Image
             </button>
          )}
           {!generatedImage && status === AppStatus.IDLE && (
             <button
               onClick={onGenerate}
               className="flex-1 sm:flex-none bg-blue-600 hover:bg-blue-700 text-white px-8 py-2.5 rounded-lg font-medium transition-colors shadow-sm"
             >
               Generate
             </button>
           )}
        </div>
      </div>

      {error && (
        <div className="mt-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </div>
      )}
    </div>
  );
};