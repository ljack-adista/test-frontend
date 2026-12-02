import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { EligibilitySite } from '../../models/eligibility-site';
import { EligibilitySessionService } from '../../services/eligibility-session-service';

@Component({
  imports: [RouterLink, MatTableModule, MatButtonModule, MatProgressSpinnerModule],
  selector: 'app-list-session-sites',
  styleUrl: './list-session-sites.css',
  templateUrl: './list-session-sites.html',
})
export class ListSessionSites {
  private eligibilitySessionService = inject(EligibilitySessionService);
  private activatedRoute = inject(ActivatedRoute);

  displayedColumns = ['id', 'name', 'address', 'coordinates', 'actions'];

  sessionCode = signal('');
  sites = signal<EligibilitySite[]>([]);
  totalItemCount = signal(0);
  loading = signal(true);
  error = signal(false);

  constructor() {
    this.activatedRoute.params.subscribe((params) => {
      this.sessionCode.set(params['code']);
      this.loadSites();
    });
  }

  loadSites() {
    this.loading.set(true);
    this.error.set(false);

    this.eligibilitySessionService.listSessionSites(this.sessionCode()).subscribe({
      next: (response) => {
        this.sites.set(response.items);
        this.totalItemCount.set(response.totalItemCount);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }

  formatAddress(site: EligibilitySite): string {
    const address = site.address;

    return `${address.street_number} ${address.street_name}, ${address.post_code} ${address.city}`;
  }

  formatCoordinates(site: EligibilitySite): string {
    return `${site.coordinates.latitude}, ${site.coordinates.longitude}`;
  }
}
