import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ImageUploader } from './components/ImageUploader';
import { ComparisonView } from './components/ComparisonView';
import { ImageFile, AppStatus } from './types';
import { generateHeadshot } from './services/geminiService';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<ImageFile | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelected = (image: ImageFile) => {
    setOriginalImage(image);
    setGeneratedImage(null);
    setStatus(AppStatus.IDLE);
    setError(null);
  };

  const handleReset = () => {
    setOriginalImage(null);
    setGeneratedImage(null);
    setStatus(AppStatus.IDLE);
    setError(null);
  };

  const handleGenerate = async () => {
    if (!originalImage) return;

    setStatus(AppStatus.PROCESSING);
    setError(null);

    try {
      const result = await generateHeadshot(originalImage.base64, originalImage.mimeType);
      setGeneratedImage(result);
      setStatus(AppStatus.SUCCESS);
    } catch (err) {
      console.error(err);
      setStatus(AppStatus.ERROR);
      setError("Something went wrong while generating the headshot. Please try again or use a different photo.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          
          {!originalImage ? (
            <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 animate-fade-in">
              <div className="text-center max-w-2xl mx-auto space-y-4">
                <h2 className="text-4xl font-bold text-slate-900 tracking-tight">
                  Professional Headshots, <span className="text-blue-600">Instantly</span>
                </h2>
                <p className="text-lg text-slate-600">
                  Upload a casual selfie and let our AI transform it into a high-quality LinkedIn profile picture. 
                  Polished, professional, and approachable.
                </p>
              </div>
              
              <ImageUploader onImageSelected={handleImageSelected} />
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 w-full max-w-4xl text-left">
                {[
                  { title: "Smart Enhancement", desc: "Retains your natural features while improving lighting." },
                  { title: "Modern Attire", desc: "Automatically dresses you in approachable, professional clothing." },
                  { title: "City Background", desc: "Adds a subtle, depth-of-field cityscape for a clean look." }
                ].map((feature, i) => (
                  <div key={i} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                    <h3 className="font-semibold text-slate-900 mb-2">{feature.title}</h3>
                    <p className="text-sm text-slate-500">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="animate-fade-in">
               <div className="mb-8">
                  <button 
                    onClick={handleReset}
                    className="flex items-center text-slate-500 hover:text-slate-800 transition-colors"
                  >
                    <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to Upload
                  </button>
               </div>
              <ComparisonView 
                originalImage={originalImage}
                generatedImage={generatedImage}
                status={status}
                onReset={handleReset}
                onGenerate={handleGenerate}
                error={error}
              />
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;