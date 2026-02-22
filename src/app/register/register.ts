import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../auth';

interface RoleOption {
  value: string;
  label: string;
  icon: string;
  desc: string;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.html'
})
export class RegisterComponent {

  roles: RoleOption[] = [
    { value: 'ADMIN',    label: 'Admin',    icon: '🔑', desc: 'Gestion complète' },
    { value: 'RH',       label: 'RH',       icon: '👥', desc: 'Gestion du personnel' },
    { value: 'EMPLOYEE',  label: 'Employé',  icon: '💼', desc: 'Accès employé' },
    { value: 'CANDIDAT', label: 'Candidat', icon: '🎯', desc: 'Postuler aux offres' },
  ];

  errorMessage = '';
  successMessage = '';
  loading = false;
  showPassword = false;
  form: any;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName:  ['', Validators.required],
      email:     ['', [Validators.required, Validators.email]],
      password:  ['', [Validators.required, Validators.minLength(6)]],
      role:      ['EMPLOYEE', Validators.required]   // champ "role" pas "roles"
    });
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.errorMessage = '';

    this.authService.register(this.form.value).subscribe({
      next: () => {
        this.successMessage = 'Compte créé avec succès ! Redirection...';
        setTimeout(() => this.router.navigate(['/login']), 2000);
      },
      error: (err: any) => {
        this.errorMessage = err.error || "Erreur lors de l'inscription";
        this.loading = false;
      }
    });
  }
}7