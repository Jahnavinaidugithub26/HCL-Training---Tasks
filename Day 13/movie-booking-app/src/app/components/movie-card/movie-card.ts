
import { Component, Input, Output, EventEmitter } from '@angular/core';

import { CommonModule } from '@angular/common';

import { Movie } from '../../models/movie';

import { MovieHighlight } from '../../directives/movie-highlight';

import { TrendingMovie } from '../../directives/trending-movie';

import { DiscountedPricePipe } from '../../pipes/discounted-price-pipe';
@Component({

  selector: 'app-movie-card',

  standalone: true,

  imports: [
    CommonModule,
    MovieHighlight,
    TrendingMovie,
    DiscountedPricePipe
  ],

  templateUrl: './movie-card.html',

  styleUrl: './movie-card.css'

})

export class MovieCard {

  @Input() movie!: Movie;

  @Output() bookTicket = new EventEmitter<number>();

  getStatusClass(): string {

    switch (this.movie.status) {

      case 'Now Showing':
        return 'bg-success';

      case 'Coming Soon':
        return 'bg-warning text-dark';

      case 'Housefull':
        return 'bg-danger';

      default:
        return 'bg-secondary';

    }

  }

  getRatingColor(): string {

    if (this.movie.rating >= 8) {
      return 'green';
    }

    else if (this.movie.rating >= 5) {
      return 'orange';
    }

    else {
      return 'red';
    }

  }

  getPriceColor(): string {

    return this.movie.discountPercentage > 0
      ? 'green'
      : 'black';

  }

  bookNow() {

    this.bookTicket.emit(this.movie.movieId);

  }

}
