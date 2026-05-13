export interface User {
  uid: string;
  displayName: string;
  photoURL?: string;
  username?: string;
  bio?: string;
  createdAt: string;
}

export interface Artwork {
  id: string;
  title: string;
  description?: string;
  authorId: string;
  authorName: string;
  canvasData: string;
  thumbnailUrl: string;
  isPublic: boolean;
  categories: string[];
  likesCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  artworkId: string;
  authorId: string;
  authorName: string;
  text: string;
  createdAt: string;
}
