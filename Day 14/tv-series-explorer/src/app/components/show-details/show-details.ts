import {
  Component, OnInit, OnDestroy, ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription, timeout } from 'rxjs';

import { Show } from '../../models/show';
import { ShowService } from '../../services/show-service';
import { RatingStatusPipe } from '../../pipes/rating-status-pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { GenreFormatPipe } from '../../pipes/genre-format-pipe';
import { ShowStatusPipe } from '../../pipes/show-status-pipe';

@Component({
  selector: 'app-show-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RatingStatusPipe,
    RuntimeFormatPipe,
    GenreFormatPipe,
    ShowStatusPipe
  ],
  templateUrl: './show-details.html',
  styleUrl: './show-details.css'
})
export class ShowDetails implements OnInit, OnDestroy {
  show: Show | null = null;
  loading = true;
  error = '';

  private routeSubscription?: Subscription;
  private request?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private showService: ShowService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.request?.unsubscribe();
      this.show = null;
      this.error = '';

      if (!Number.isInteger(id) || id <= 0) {
        this.loading = false;
        this.error = 'Invalid show ID.';
        this.cdr.markForCheck();
        return;
      }

      this.loadShow(id);
    });
  }

  loadShow(id: number): void {
    this.request?.unsubscribe();
    this.loading = true;
    this.error = '';

    this.request = this.showService.getShowById(id)
      .pipe(timeout(15000))
      .subscribe({
        next: show => {
          this.show = show;
          this.loading = false;
          this.cdr.markForCheck();
        },
        error: err => {
          console.error('Show details request failed:', err);
          this.error = 'Unable to load show details. Please try again.';
          this.loading = false;
          this.cdr.markForCheck();
        }
      });
  }

  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
    this.request?.unsubscribe();
  }
}
