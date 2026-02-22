import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:8080/auth';

  constructor(private http: HttpClient, private router: Router) {}

  register(data: any) {
    return this.http.post(`${this.apiUrl}/register`, data, { responseType: 'text' });
  }

  login(data: { userName: string; password: string }) {
    return this.http.post(`${this.apiUrl}/login`, data, { responseType: 'text' }).pipe(
      tap(token => {
        localStorage.setItem('token', token);
        try {
          const payload = JSON.parse(atob(token.split('.')[1]));
          // Le rôle vient des authorities Spring Security
          const authorities: string[] = payload.authorities || payload.roles || [];
          localStorage.setItem('role', authorities[0] || '');
          localStorage.setItem('userEmail', payload.sub || '');
        } catch {
          console.error('Erreur décodage token');
        }
      })
    );
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  redirectByRole() {
    const role = localStorage.getItem('role');
    if (role === 'ADMIN')         this.router.navigate(['/admin/dashboard']);
    else if (role === 'RH')       this.router.navigate(['/rh/dashboard']);
    else if (role === 'Employe')  this.router.navigate(['/employe/dashboard']);
    else if (role === 'CANDIDAT') this.router.navigate(['/candidat/dashboard']);
    else this.router.navigate(['/login']);
  }

  getToken()    { return localStorage.getItem('token'); }
  getRole()     { return localStorage.getItem('role'); }
  isLoggedIn()  { return !!this.getToken(); }
}