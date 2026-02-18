export interface FriendConfig {
  id: string;
  name: string;
  themeColor: string;
  secondaryColor: string;
  icons: string[]; // Lucide icon names or descriptions
  description: string;
  vibe: string;
  images: string[];
}

export interface Memory {
  type: 'image' | 'video';
  src: string;
  caption?: string;
}
