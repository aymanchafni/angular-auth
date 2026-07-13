import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);

  username = '';
  password = '';
  readonly errorMessage = signal('');
  readonly isSubmitting = signal(false);

  async onSubmit(): Promise<void> {
    this.isSubmitting.set(true);
    this.errorMessage.set('');

    const success = await this.auth.login(this.username, this.password);

    this.isSubmitting.set(false);

    if (success) {
      this.router.navigateByUrl('/home');
    } else {
      this.errorMessage.set('Nom d\'utilisateur ou mot de passe incorrect.');
    }
  }
}
