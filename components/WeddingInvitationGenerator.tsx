import React, { useState, useCallback } from 'react';
import { WeddingDetails } from '../types';
import { generateInvitationCard } from '../services/geminiService';
import MediaDisplay from './MediaDisplay';

const WeddingInvitationGenerator: React.FC = () => {
  const [details, setDetails] = useState<Omit<WeddingDetails, 'song'>>({
    coupleNames: '',
    date: '',
    venue: '',
    additionalDetails: '',
    couplePhotos: [],
  });
  const [isLoading, setIsLoading] = useState(false);
  const [cardUrl, setCardUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setDetails(prev => ({ ...prev, [name]: value }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
        const filePromises = Array.from(files).map(file => {
            return new Promise<string>((resolve, reject) => {
                if (file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                        resolve(reader.result as string);
                    };
                    reader.onerror = reject;
                    reader.readAsDataURL(file);
                } else {
                    resolve(''); // Resolve with empty string for non-image files
                }
            });
        });

        Promise.all(filePromises).then(results => {
            const validResults = results.filter(Boolean);
            setDetails(prev => ({ ...prev, couplePhotos: [...(prev.couplePhotos || []), ...validResults] }));
        });
    }
    e.target.value = ''; // Allow re-uploading the same file
  };

  const removePhoto = (indexToRemove: number) => {
      setDetails(prev => ({ ...prev, couplePhotos: prev.couplePhotos?.filter((_, index) => index !== indexToRemove) || [] }));
  };


  const validateForm = () => {
    return details.coupleNames && details.date && details.venue;
  }

  const handleGenerate = useCallback(async () => {
    if (!validateForm()) {
        setError("Please fill in all required wedding details.");
        return;
    }

    if (window.aistudio && typeof window.aistudio.hasSelectedApiKey === 'function') {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        if (!hasKey) {
            await window.aistudio.openSelectKey();
        }
    } else {
        console.warn('aistudio API key selection is not available.');
    }


    setIsLoading(true);
    setError(null);
    setCardUrl(null);

    try {
        const url = await generateInvitationCard(details as WeddingDetails, 'wedding');
        setCardUrl(url);
    } catch (e: any) {
        console.error("Card generation failed:", e);
        if (e.message?.includes("Requested entity was not found")) {
            setError("API Key error. Please click Generate again to re-select your key.");
        } else {
            setError("Failed to create the invitation card. Please try again.");
        }
    } finally {
        setIsLoading(false);
    }
  }, [details]);

  const inputClass = "w-full bg-slate-700/50 border border-slate-600 rounded-md p-2 focus:ring-2 focus:ring-rose-400 focus:border-rose-400 outline-none transition duration-300 shadow-inner";

  return (
    <div className="space-y-6 p-6 bg-slate-800/50 rounded-xl gradient-border shadow-2xl shadow-slate-900/50">
      <div className="text-center">
        <h2 className="font-tangerine text-6xl text-gradient-rose">Wedding Invitation</h2>
        <p className="text-slate-400">For the celebration of a lifetime</p>
      </div>
      
      <div className="space-y-4">
        <input type="text" name="coupleNames" placeholder="e.g., Priya & Rohan" value={details.coupleNames} onChange={handleInputChange} className={inputClass} />
        <input type="text" name="date" placeholder="Date & Time" value={details.date} onChange={handleInputChange} className={inputClass} />
        <input type="text" name="venue" placeholder="Venue" value={details.venue} onChange={handleInputChange} className={inputClass} />
        <textarea name="additionalDetails" placeholder="Additional Details (e.g., Dress Code: Traditional)" value={details.additionalDetails} onChange={handleInputChange} className={`${inputClass} h-24`} />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-slate-400">Couple's Photos (Optional)</label>
        {details.couplePhotos && details.couplePhotos.length > 0 && (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {details.couplePhotos.map((photo, index) => (
              <div key={index} className="relative group">
                <img src={photo} alt={`Couple photo ${index + 1}`} className="w-full h-20 rounded-md object-cover border border-slate-600" />
                <button
                  onClick={() => removePhoto(index)}
                  className="absolute top-0 right-0 m-1 bg-black/60 text-white rounded-full p-0.5 w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label={`Remove photo ${index + 1}`}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
        <div className="relative">
          <input 
              type="file" 
              id="wedding-photo-upload" 
              className="absolute w-0 h-0 opacity-0" 
              accept="image/png, image/jpeg" 
              onChange={handlePhotoUpload}
              multiple
          />
          <label 
              htmlFor="wedding-photo-upload" 
              className="w-full text-center flex flex-col items-center justify-center cursor-pointer bg-slate-700/50 border-2 border-dashed border-slate-600 rounded-md p-6 hover:bg-slate-700 hover:border-rose-400 transition text-slate-400"
          >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              {details.couplePhotos && details.couplePhotos.length > 0 ? 'Add more photos' : 'Upload photos'}
          </label>
        </div>
      </div>

      <button
        onClick={handleGenerate}
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 disabled:from-rose-800 disabled:to-pink-900 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition duration-300 transform hover:scale-105 shadow-lg shadow-rose-500/20"
      >
        {isLoading ? 'Generating...' : 'Generate Invitation'}
      </button>
      {error && !isLoading && <p className="text-red-400 text-center">{error}</p>}
      
      <div className="mt-6">
        <MediaDisplay title="Invitation Card" mediaType="card" mediaUrl={cardUrl} isLoading={isLoading} error={error} />
      </div>
    </div>
  );
};

export default WeddingInvitationGenerator;
