
export interface Profile {
  id: string;
  name: string;
  birthDate: string;
  height: number; // in cm
  weight: number; // in kg
  socialHandles: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    tiktok?: string;
    youtube?: string;
  };
  createdAt: string;
}

export interface ProfileFormData {
  name: string;
  birthDate: string;
  height: string;
  weight: string;
  facebook?: string;
  twitter?: string;
  instagram?: string;
  tiktok?: string;
  youtube?: string;
}