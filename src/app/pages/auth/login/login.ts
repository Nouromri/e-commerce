import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class Login {

  private fb = inject(FormBuilder);
  private router = inject(Router);

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  errorMessage = '';
  successMessage = '';

  onLogin() {
    const { email, password } = this.loginForm.value;

    // Validation
    if (this.loginForm.invalid) {
      this.errorMessage = 'Veuillez remplir tous les champs correctement !!';
      this.successMessage = '';
      return;
    }
//test 
    if (email === 'admin@example.com' && password === '123456') {
      this.successMessage = 'Connexion reussie ';
      this.errorMessage = 'connection non valide';

      setTimeout(() => {
        this.router.navigate(['/home']);
      }, 1000);
    } else {
      this.errorMessage = 'Email ou mot de passe incorrect !!';
      this.successMessage = '';
    }
  }

  get f() {
    return this.loginForm.controls;
  }
}
