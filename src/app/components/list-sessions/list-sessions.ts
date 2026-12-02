import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { EligibilitySession } from '../../models/eligibility-session';
import { EligibilitySessionService } from '../../services/eligibility-session-service';

@Component({
  imports: [DatePipe, RouterLink, MatTableModule, MatButtonModule, MatProgressSpinnerModule],
  selector: 'app-list-sessions',
  styleUrl: './list-sessions.css',
  templateUrl: './list-sessions.html',
})
export class ListSessions {
  private eligibilitySessionService = inject(EligibilitySessionService);

  displayedColumns = ['code', 'name', 'dateCreated', 'actions'];

  sessions = signal<EligibilitySession[]>([]);
  totalItemCount = signal(0);
  loading = signal(true);
  error = signal(false);

  constructor() {
    this.loadSessions();
  }

  loadSessions() {
    this.loading.set(true);
    this.error.set(false);

    this.eligibilitySessionService.listSessions().subscribe({
      next: (response) => {
        this.sessions.set(response.items);
        this.totalItemCount.set(response.totalItemCount);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }
}
