import { Component, inject, signal } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CreateEligibilitySession } from '../../models/eligibility-session';
import { MatButtonModule } from '@angular/material/button';
import { form, FormField, maxLength, minLength, required } from '@angular/forms/signals';
import { EligibilitySessionService } from '../../services/eligibility-session-service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, FormField],
  selector: 'app-create-session',
  styleUrl: './create-session.css',
  templateUrl: './create-session.html',
})
export class CreateSession {
  private eligibilitySessionService = inject(EligibilitySessionService);
  private router = inject(Router);
  private _snackBar = inject(MatSnackBar);

  createSessionModel = signal<CreateEligibilitySession>({
    name: ''
  });

  createSessionForm = form(this.createSessionModel, (schemaPath) => {
    required(schemaPath.name, {message: 'Name required'}),
    minLength(schemaPath.name, 3, {message: 'Name too short'}),
    maxLength(schemaPath.name, 255, {message: 'Name too long'})
  });

  onSubmit(event: Event) {
    event.preventDefault();

    this.eligibilitySessionService.createSession(this.createSessionModel()).subscribe((eligibilitySession) => {
      this._snackBar.open(`Success: session ${eligibilitySession.code} created.`);
      this.navigateToSessionList();
    }, (error) => {
      this._snackBar.open("Error: error encountered creating eligibility session.");
    });
  }

  navigateToSessionList() {
    this.router.navigate(['/sessions']);
  }
}
