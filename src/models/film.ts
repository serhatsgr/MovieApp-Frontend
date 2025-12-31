export type ListingType = 'VISION' | 'ARCHIVE' | 'SERIES';

export interface DtoFilm {
  id: number; 
  title: string;
  description: string;
  releaseDate: string; // yyyy-MM-dd
  posterUrl: string;
  trailerUrl: string;
  categorys: string[];
  averageRating: number;
  ratingCount: number;
  listingType: ListingType; 
}

export interface DtoFilmIU {
  title: string;
  description: string;
  releaseDate: string;
  posterUrl: string;
  trailerUrl: string;
  categoryIds: number[];
  listingType: ListingType; 
}