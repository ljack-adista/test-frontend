import { Component, inject, signal } from '@angular/core';
import { CreateEligibilitySite } from '../../models/eligibility-site';
import { EligibilitySessionService } from '../../services/eligibility-session-service';
import { form, FormField } from '@angular/forms/signals';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [MatFormFieldModule, MatInputModule, FormField, MatButtonModule],
  selector: 'app-create-session-site',
  styleUrl: './create-session-site.css',
  templateUrl: './create-session-site.html',
})
export class CreateSessionSite {
  private eligibilitySessionService = inject(EligibilitySessionService);
  private router = inject(Router);
  private _snackBar = inject(MatSnackBar);
  private activatedRoute = inject(ActivatedRoute);

  sessionCode = signal('');

  constructor() {
    this.activatedRoute.params.subscribe((params) => {
      this.sessionCode.set(params['code']);
    });
  }

  createSessionSiteModel = signal<CreateEligibilitySite>({
    name: '',
    address: {
      street_number: '',
      street_name: '',
      post_code: '',
      city: ''
    },
    coordinates: {
      latitude: '',
      longitude: ''
    }
  });

  createSessionSiteForm = form(this.createSessionSiteModel);

  onSubmit(event: Event) {
    event.preventDefault();

    this.eligibilitySessionService.createSessionSite(this.sessionCode(), this.createSessionSiteModel()).subscribe((sessionSite) => {
      this._snackBar.open(`Success: site #${sessionSite.id} created.`);
      this.navigateToSessionSiteList();
    }, (error) => {
      this._snackBar.open("Error: error encountered creating eligibility session site.");
    })
  }

  navigateToSessionSiteList() {
    this.router.navigate(['/sessions', this.sessionCode(), 'sites']);
  }
}
