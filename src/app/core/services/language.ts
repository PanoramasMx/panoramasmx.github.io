
import { Injectable, signal } from '@angular/core';

export type Language = 'es' | 'en';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {

  private readonly currentLanguage = signal<Language>(
    (localStorage.getItem('ri-language') as Language) || 'es'
  );

  readonly language = this.currentLanguage.asReadonly();

  setLanguage(language: Language): void {
    this.currentLanguage.set(language);

    localStorage.setItem('ri-language', language);
  }

  toggleLanguage(): void {
    const newLanguage: Language =
      this.currentLanguage() === 'es' ? 'en' : 'es';

    this.setLanguage(newLanguage);
  }
}
