
export interface Message {
  id: string;
  sender: string;
  content: string;
}

export interface Memory {
  id: string;
  image: string; // Changed from imageUrl to just 'image' filename
  title: string;
  description: string;
}
