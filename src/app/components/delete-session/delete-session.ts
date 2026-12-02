import { Component, inject, signal } from '@angular/core';
import { EligibilitySessionService } from '../../services/eligibility-session-service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [MatButtonModule],
  selector: 'app-delete-session',
  styleUrl: './delete-session.css',
  templateUrl: './delete-session.html',
})
export class DeleteSession {
  private eligibilitySessionService = inject(EligibilitySessionService);
  private activatedRoute = inject(ActivatedRoute);
  private _snackBar = inject(MatSnackBar);
  private router = inject(Router);

  sessionCode = signal('');

  constructor() {
    this.activatedRoute.params.subscribe((params) => {
      this.sessionCode.set(params['code'])
    })
  }

  deleteSession() {
    this.eligibilitySessionService.deleteSession(this.sessionCode()).subscribe(() => {
      this._snackBar.open("Success: session deleted");
      this.navigateToSessionList();
    }, (error) => {
      this._snackBar.open("Error: error encountered when deleting session.");
    });
  }

  navigateToSessionList() {
    this.router.navigate(['/sessions']);
  }
}
