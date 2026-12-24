import {
  Component, OnInit, OnDestroy, ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription, timeout } from 'rxjs';

import { Episode } from '../../models/episode';
import { ShowService } from '../../services/show-service';

@Component({
  selector: 'app-episodes',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './episodes.html',
  styleUrl: './episodes.css'
})
export class Episodes implements OnInit, OnDestroy {
  episodes: Episode[] = [];
  filteredEpisodes: Episode[] = [];
  seasons: number[] = [];
  selectedSeason = 0;
  showId = 0;
  loading = true;
  error = '';

  private routeSub?: Subscription;
  private request?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private showService: ShowService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.routeSub = this.route.paramMap.subscribe(params => {
      this.request?.unsubscribe();
      this.showId = Number(params.get('id'));
      this.selectedSeason = 0;
      this.episodes = [];
      this.filteredEpisodes = [];
      this.seasons = [];
      this.error = '';

      if (!Number.isInteger(this.showId) || this.showId <= 0) {
        this.loading = false;
        this.error = 'Invalid show ID.';
        this.cdr.markForCheck();
        return;
      }

      this.loading = true;
      this.request = this.showService
        .getEpisodesByShowId(this.showId)
        .pipe(timeout(15000))
        .subscribe({
          next: episodes => {
            this.episodes = episodes;
            this.seasons = [...new Set(episodes.map(e => e.season))]
              .sort((a, b) => a - b);
            this.applyFilter();
            this.loading = false;
            this.cdr.markForCheck();
          },
          error: err => {
            console.error('Episodes request failed:', err);
            this.error = 'Unable to load episodes. Please try again.';
            this.loading = false;
            this.cdr.markForCheck();
          }
        });
    });
  }

  applyFilter(): void {
    this.filteredEpisodes = this.episodes.filter(
      e => this.selectedSeason === 0 || e.season === this.selectedSeason
    );
  }

  ngOnDestroy(): void {
    this.routeSub?.unsubscribe();
    this.request?.unsubscribe();
  }
}
