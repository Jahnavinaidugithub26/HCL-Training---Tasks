import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';

import { Show } from '../../models/show';
import { ShowService } from '../../services/show-service';
import { ShowCard } from '../show-card/show-card';

@Component({
  selector: 'app-shows',
  standalone: true,
  imports: [CommonModule, FormsModule, ShowCard],
  templateUrl: './shows.html',
  styleUrl: './shows.css'
})
export class Shows implements OnInit, OnDestroy {
  shows: Show[] = [];
  filteredShows: Show[] = [];

  searchText = '';
  selectedLanguage = '';
  selectedGenre = '';
  selectedStatus = '';
  minimumRating = 0;

  languages: string[] = [];
  genres: string[] = [];
  statuses: string[] = [];

  loading = false;
  error = '';

  private request?: Subscription;

  constructor(private showService: ShowService) {}

  ngOnInit(): void {
    this.loadShows();
  }

  loadShows(): void {
    this.request?.unsubscribe();
    this.loading = true;
    this.error = '';

    const query = this.searchText.trim();

    if (!query) {
      this.request = this.showService.getAllShows().subscribe({
        next: (shows) => this.setShows(shows),
        error: () => this.handleError()
      });
      return;
    }

    this.request = this.showService.searchShows(query).subscribe({
      next: (results) => this.setShows(results.map((item) => item.show)),
      error: () => this.handleError()
    });
  }

  private setShows(shows: Show[]): void {
    this.shows = shows;

    this.languages = [
      ...new Set(shows.map((show) => show.language)
        .filter((value): value is string => !!value))
    ].sort();

    this.genres = [
      ...new Set(shows.flatMap((show) => show.genres ?? []))
    ].sort();

    this.statuses = [
      ...new Set(shows.map((show) => show.status)
        .filter((value): value is string => !!value))
    ].sort();

    this.applyFilters();
    this.loading = false;
  }

  applyFilters(): void {
    this.filteredShows = this.shows.filter((show) =>
      (!this.selectedLanguage || show.language === this.selectedLanguage) &&
      (!this.selectedGenre || show.genres?.includes(this.selectedGenre)) &&
      (!this.selectedStatus || show.status === this.selectedStatus) &&
      (show.rating?.average ?? 0) >= Number(this.minimumRating)
    );
  }

  resetFilters(): void {
    this.searchText = '';
    this.selectedLanguage = '';
    this.selectedGenre = '';
    this.selectedStatus = '';
    this.minimumRating = 0;
    this.loadShows();
  }

  private handleError(): void {
    this.loading = false;
    this.shows = [];
    this.filteredShows = [];
    this.error = 'Unable to load shows. Please try again.';
  }

  ngOnDestroy(): void {
    this.request?.unsubscribe();
  }
}
