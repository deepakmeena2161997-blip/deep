import React from 'react';
import Loader from './Loader';

interface MediaDisplayProps {
  title: string;
  mediaType: 'card' | 'video';
  mediaUrl: string | null;
  isLoading: boolean;
  error: string | null;
}

const MediaDisplay: React.FC<MediaDisplayProps> = ({ title, mediaType, mediaUrl, isLoading, error }) => {
  const loadingMessages = {
    card: "Crafting your beautiful card...",
    video: "Directing your cinematic video... this can take a few minutes.",
  };

  return (
    <div className="bg-slate-800/50 rounded-lg p-4 h-full flex flex-col items-center justify-center border border-slate-700">
      <h3 className="text-xl font-semibold text-amber-300 mb-4">{title}</h3>
      <div className="aspect-[9/16] w-full max-w-sm bg-slate-900 rounded-md flex items-center justify-center overflow-hidden">
        {isLoading && <Loader message={loadingMessages[mediaType]} />}
        {error && !isLoading && <div className="text-red-400 p-4 text-center">{error}</div>}
        {!isLoading && !error && mediaUrl && mediaType === 'card' && (
          <img src={mediaUrl} alt="Generated Invitation Card" className="w-full h-full object-cover" />
        )}
        {!isLoading && !error && mediaUrl && mediaType === 'video' && (
          <video src={mediaUrl} controls autoPlay loop className="w-full h-full object-cover">
            Your browser does not support the video tag.
          </video>
        )}
        {!isLoading && !error && !mediaUrl && (
          <div className="text-slate-500 p-4 text-center flex flex-col items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-slate-700 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Your generated card will appear here.
          </div>
        )}
      </div>
    </div>
  );
};

export default MediaDisplay;