
export interface Episode {

  id: number;

  url: string;

  name: string;

  season: number;

  number: number | null;

  type: string;

  airdate: string;

  airtime: string;

  airstamp: string | null;

  runtime: number | null;

  rating: {
    average: number | null;
  } | null;

  image: {
    medium: string;
    original: string;
  } | null;

  summary: string | null;

}
