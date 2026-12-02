import { Component, inject } from '@angular/core';
import { EligibilitySessionService } from '../../services/eligibility-session-service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';

@Component({
  imports: [MatButtonModule],
  selector: 'app-delete-session-site',
  styleUrl: './delete-session-site.css',
  templateUrl: './delete-session-site.html',
})
export class DeleteSessionSite {
  private eligibilitySessionService = inject(EligibilitySessionService);
  private activatedRoute = inject(ActivatedRoute);
  private _snackBar = inject(MatSnackBar);
  private router = inject(Router);

  deleteSessionSite() {
    // TODO
  }

  navigateToSessionList() {
    this.router.navigate(['/sessions']);
  }
}
