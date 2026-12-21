
import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { Movie } from '../../models/movie';

import { MOVIES } from '../../data/movies-data';

import { MovieCard } from '../movie-card/movie-card';
import { FormsModule } from '@angular/forms';
@Component({

  selector: 'app-movies',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    MovieCard
  ],

  templateUrl: './movies.html',

  styleUrl: './movies.css'

})

export class Movies {

  movies: Movie[] = MOVIES;

  selectedLanguage: string = 'All';

  selectedStatus: string = 'All';

  selectedMovie: Movie | null = null;

  languages: string[] = [
    'Telugu',
    'Tamil',
    'Hindi',
    'English'
  ];

  statuses: string[] = [
    'Now Showing',
    'Coming Soon',
    'Housefull'
  ];

  showTimings: string[] = [
    '10:00 AM',
    '01:00 PM',
    '04:00 PM',
    '07:00 PM',
    '10:00 PM'
  ];

  selectedTiming: string = '10:00 AM';

  bookingMessage: string = '';

  get filteredMovies(): Movie[] {

    return this.movies.filter(movie => {

      const languageMatch =
        this.selectedLanguage === 'All' ||
        movie.language === this.selectedLanguage;

      const statusMatch =
        this.selectedStatus === 'All' ||
        movie.status === this.selectedStatus;

      return languageMatch && statusMatch;

    });

  }

  filterByLanguage(event: Event) {

    const target = event.target as HTMLSelectElement;

    this.selectedLanguage = target.value;

  }

  filterByStatus(event: Event) {

    const target = event.target as HTMLSelectElement;

    this.selectedStatus = target.value;

  }

  selectMovie(movie: Movie) {

    this.selectedMovie = movie;

  }

  bookMovie(movieId: number) {

    const movie = this.movies.find(
      m => m.movieId === movieId
    );

    if (!movie) {
      return;
    }

    if (
      movie.status !== 'Now Showing' ||
      movie.availableSeats <= 0
    ) {

      return;

    }

    movie.availableSeats--;

    if (movie.availableSeats === 0) {

      movie.status = 'Housefull';

    }

    this.bookingMessage =
      `Ticket booked successfully for ${movie.movieName} at ${this.selectedTiming}!`;

    this.selectedMovie = movie;

  }

}
