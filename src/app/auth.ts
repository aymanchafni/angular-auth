import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

interface StoredUser {
  username: string;
  password: string;
}

const STORAGE_KEY = 'lab08_auth_user';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);

  readonly currentUser = signal<string | null>(this.readStoredUser());

  isLoggedIn(): boolean {
    return this.currentUser() !== null;
  }

  async login(username: string, password: string): Promise<boolean> {
    const users = await firstValueFrom(this.http.get<StoredUser[]>('/users.json'));
    const match = users.some((u) => u.username === username && u.password === password);

    if (!match) {
      return false;
    }

    this.currentUser.set(username);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(STORAGE_KEY, username);
    }
    return true;
  }

  logout(): void {
    this.currentUser.set(null);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  private readStoredUser(): string | null {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }
    return localStorage.getItem(STORAGE_KEY);
  }
}
