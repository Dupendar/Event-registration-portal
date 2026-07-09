import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly sessionKey = 'erp_logged_in';
  private readonly userKey = 'erp_username';

  // Demo credentials. In a real app this would call a backend API.
  private readonly validUsername = 'admin';
  private readonly validPassword = 'admin123';

  login(username: string, password: string): boolean {
    if (username === this.validUsername && password === this.validPassword) {
      sessionStorage.setItem(this.sessionKey, 'true');
      sessionStorage.setItem(this.userKey, username);
      return true;
    }
    return false;
  }

  logout(): void {
    sessionStorage.removeItem(this.sessionKey);
    sessionStorage.removeItem(this.userKey);
  }

  isLoggedIn(): boolean {
    return sessionStorage.getItem(this.sessionKey) === 'true';
  }

  getUsername(): string | null {
    return sessionStorage.getItem(this.userKey);
  }
}
