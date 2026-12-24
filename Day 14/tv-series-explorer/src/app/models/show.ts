
export interface Show {

  id: number;

  name: string;

  image: {
    medium: string;
    original: string;
  } | null;

  language: string | null;

  genres: string[];

  rating: {
    average: number | null;
  } | null;

  runtime: number | null;

  status: string;

  premiered: string | null;

  summary: string | null;

  officialSite: string | null;

  url: string;

  network?: {
    id: number;
    name: string;
  } | null;

  webChannel?: {
    id: number;
    name: string;
  } | null;

}
