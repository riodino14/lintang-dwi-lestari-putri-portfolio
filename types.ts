
export interface Experience {
  title: string;
  organization: string;
  period: string;
  description: string[];
  extendedDescription?: string; // Optional longer text for details
  type: 'organization' | 'volunteer';
  location: string;
  images: string[]; // Updated: Changed from single string to array for gallery support
}

export interface Achievement {
  title: string;
  awarder: string;
  period: string;
  description: string;
  image?: string; // New: optional image for the achievement
}

export interface SkillGroup {
  category: string;
  skills: string[];
}