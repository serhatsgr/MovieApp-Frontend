export interface DtoFilmSummary {
  id: number;
  title: string;
  posterUrl: string;
}

export interface DtoCategory {
  id: number;
  name: string;
  description: string;
  filmSummaries: DtoFilmSummary[];
}

export interface DtoCategoryIU {
  name: string;
  description: string;
}