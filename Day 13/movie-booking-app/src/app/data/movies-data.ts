
import { Movie } from '../models/movie';

export const MOVIES: Movie[] = [

  {
    movieId: 1,
    movieName: 'Pushpa 2',
    moviePoster: 'https://m.media-amazon.com/images/M/MV5BZjJmMjJmYWMtNTQyYy00NzcxLWE5N2EtMTY5NjRhMGZmYjNlXkEyXkFqcGc%40._V1_.jpg',
    language: 'Telugu',
    genre: 'action drama',
    description: 'Pushpa Raj returns with a powerful story of ambition, rivalry and the red sandalwood smuggling empire.',
    releaseDate: new Date('2024-12-05'),
    duration: 200,
    ticketPrice: 250,
    discountPercentage: 20,
    rating: 8.5,
    availableSeats: 25,
    status: 'Now Showing'
  },

  {
    movieId: 2,
    movieName: 'Devara',
    moviePoster: 'https://m.media-amazon.com/images/M/MV5BZWEwNmYwYTAtMmQxYS00ZTgwLWE0NmUtNGIwZDEyZmYwN2EwXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg',
    language: 'Telugu',
    genre: 'action thriller',
    description: 'A fearless man protects his coastal village from dangerous people and faces a challenging destiny.',
    releaseDate: new Date('2024-09-27'),
    duration: 175,
    ticketPrice: 220,
    discountPercentage: 10,
    rating: 7.8,
    availableSeats: 15,
    status: 'Now Showing'
  },

  {
    movieId: 3,
    movieName: 'Kalki 2898 AD',
    moviePoster: 'https://static.moviecrow.com/gallery/20240625/230568-Kalki%202898%20AD%20Prabhas%20Bhairava%20Bounty%20Hunter%20Super%20Hero%20Character.jpg',
    language: 'Telugu',
    genre: 'science fiction',
    description: 'A futuristic adventure inspired by Indian mythology where heroes fight to protect the future of humanity.',
    releaseDate: new Date('2024-06-27'),
    duration: 181,
    ticketPrice: 300,
    discountPercentage: 15,
    rating: 8.2,
    availableSeats: 0,
    status: 'Housefull'
  },

  {
    movieId: 4,
    movieName: 'Leo',
    moviePoster: 'https://media.senscritique.com/media/000021439997/0/leo.png',
    language: 'Tamil',
    genre: 'action thriller',
    description: 'A quiet cafe owner gets caught in a dangerous situation when his mysterious past comes back to haunt him.',
    releaseDate: new Date('2023-10-19'),
    duration: 164,
    ticketPrice: 200,
    discountPercentage: 5,
    rating: 7.9,
    availableSeats: 30,
    status: 'Now Showing'
  },

  {
    movieId: 5,
    movieName: 'Jawan',
    moviePoster: 'https://m.media-amazon.com/images/M/MV5BZDMzN2I4ZDctNTgzOS00NjA2LTk5NTUtMDU0OWJlZDc4ZGYwXkEyXkFqcGc%40._V1_.jpg',
    language: 'Hindi',
    genre: 'action drama',
    description: 'A man takes on a mission to fight injustice and bring meaningful change to society.',
    releaseDate: new Date('2023-09-07'),
    duration: 169,
    ticketPrice: 180,
    discountPercentage: 25,
    rating: 7.0,
    availableSeats: 12,
    status: 'Now Showing'
  },

  {
    movieId: 6,
    movieName: 'Interstellar',
    moviePoster: 'https://www.originalfilmart.com/cdn/shop/products/interstellar_2014_advance_original_film_art_682852f2-23f6-46de-a1db-4029d5b6f0b4.jpg?v=1574284010&width=1200',
    language: 'English',
    genre: 'science fiction',
    description: 'A group of explorers travels through a wormhole in space to discover a new home for humanity.',
    releaseDate: new Date('2027-01-15'),
    duration: 169,
    ticketPrice: 350,
    discountPercentage: 0,
    rating: 8.7,
    availableSeats: 50,
    status: 'Coming Soon'
  },

  {
    movieId: 7,
    movieName: 'Avengers Endgame',
    moviePoster: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    language: 'English',
    genre: 'superhero action',
    description: 'The remaining Avengers unite for one final battle to restore the universe after a devastating loss.',
    releaseDate: new Date('2027-02-10'),
    duration: 181,
    ticketPrice: 400,
    discountPercentage: 10,
    rating: 9.0,
    availableSeats: 0,
    status: 'Housefull'
  },

  {
    movieId: 8,
    movieName: 'Vikram',
    moviePoster: 'https://image.tmdb.org/t/p/original/k340hGNTfE0DYlDqXRJfMyXJtDx.jpg',
    language: 'Tamil',
    genre: 'crime thriller',
    description: 'A special investigation team uncovers a dangerous criminal network while searching for the truth.',
    releaseDate: new Date('2027-03-20'),
    duration: 175,
    ticketPrice: 230,
    discountPercentage: 15,
    rating: 8.0,
    availableSeats: 40,
    status: 'Coming Soon'
  }

];
