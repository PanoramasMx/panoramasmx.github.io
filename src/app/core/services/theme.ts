
import { Injectable, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  private readonly currentTheme = signal<Theme>(
    (localStorage.getItem('ri-theme') as Theme) || 'dark'
  );

  readonly theme = this.currentTheme.asReadonly();

  constructor() {
    this.applyTheme(this.currentTheme());
  }

  toggleTheme(): void {
    const newTheme: Theme =
      this.currentTheme() === 'dark' ? 'light' : 'dark';

    this.currentTheme.set(newTheme);
    this.applyTheme(newTheme);
  }

  private applyTheme(theme: Theme): void {
    document.documentElement.setAttribute('data-bs-theme', theme);

    localStorage.setItem('ri-theme', theme);
  }
}
