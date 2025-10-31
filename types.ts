export interface WeddingDetails {
  coupleNames: string;
  date: string;
  venue: string;
  additionalDetails: string;
  couplePhotos?: string[];
}

export interface EventDetails {
  eventName: string;
  date: string;
  venue: string;
  additionalDetails: string;
  eventPhotos?: string[];
}

// FIX: Moved AIStudio interface into declare global to resolve subsequent declaration errors.
// A local interface used in a global declaration can lead to type conflicts if other global declarations for the same property exist.
// Making the AIStudio interface itself global ensures a single, unambiguous type definition.
declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    // FIX: Made `aistudio` optional to resolve the "identical modifiers" error and align with runtime checks.
    aistudio?: AIStudio;
  }
}
