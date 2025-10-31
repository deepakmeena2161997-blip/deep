import { GoogleGenAI, Modality } from "@google/genai";
import { WeddingDetails, EventDetails } from '../types';

export const generateInvitationCard = async (details: WeddingDetails | EventDetails, type: 'wedding' | 'event'): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const photoDataUrls = type === 'wedding' ? (details as WeddingDetails).couplePhotos : (details as EventDetails).eventPhotos;

  if (photoDataUrls && photoDataUrls.length > 0) {
    const imageParts = photoDataUrls.map(photoDataUrl => {
        const [header, data] = photoDataUrl.split(',');
        const mimeType = header.match(/:(.*?);/)?.[1];
        if (!mimeType) {
          throw new Error("Invalid image format for card generation.");
        }
        return {
          inlineData: { mimeType, data },
        };
    });

    const textPrompt = type === 'wedding'
      ? `Generate a beautiful Indian wedding invitation card incorporating the provided photos of the couple. Arrange the photos in an elegant collage or a creative layout. Style: modern, free Canva template. Couple: ${(details as WeddingDetails).coupleNames}. Date: ${details.date}. Venue: ${details.venue}. Additional Details: ${(details as WeddingDetails).additionalDetails}. The design should be minimalist yet festive, with digital gold foil accents and subtle floral watercolor illustrations (like roses and jasmine). Use a sophisticated color palette of blush pink, cream, and gold. The typography should feature an elegant pairing of a serif font for names and a clean sans-serif font for details. Seamlessly integrate the photo collage into the design.`
      : `Generate a vibrant Indian festival/event invitation card incorporating the provided photos in a fun and dynamic layout. Style: popular, free Canva template. Event: ${(details as EventDetails).eventName}. Date: ${details.date}. Venue: ${details.venue}. Details: ${(details as EventDetails).additionalDetails}. The design should be eye-catching and modern, using bold colors, contemporary Indian graphic elements, and fun, playful typography. Seamlessly integrate the photos into the design.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [...imageParts, { text: textPrompt }] },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });
    
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64ImageBytes = part.inlineData.data;
        return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
      }
    }
    throw new Error("Failed to generate invitation card image from response.");

  } else {
    // Original logic for generation without a photo
    const prompt = type === 'wedding' 
      ? `Generate a beautiful Indian wedding invitation card in the style of a modern, free Canva template. Couple: ${(details as WeddingDetails).coupleNames}. Date: ${details.date}. Venue: ${details.venue}. Additional Details: ${(details as WeddingDetails).additionalDetails}. The design should be minimalist yet festive, with digital gold foil accents and subtle floral watercolor illustrations (like roses and jasmine). Use a sophisticated color palette of blush pink, cream, and gold. The typography should feature an elegant pairing of a serif font for names and a clean sans-serif font for details.`
      : `Generate a vibrant Indian festival/event invitation card, designed to look like a popular free Canva template. Event: ${(details as EventDetails).eventName}. Date: ${details.date}. Venue: ${details.venue}. Details: ${(details as EventDetails).additionalDetails}. The design should be eye-catching and modern, using bold colors, contemporary Indian graphic elements, and fun, playful typography. If the event is Diwali, include modern illustrations of diyas and fireworks.`;

    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '3:4',
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    }
    throw new Error("Failed to generate invitation card image.");
  }
};
