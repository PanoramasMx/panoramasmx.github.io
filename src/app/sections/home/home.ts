import { Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language';

@Component({
  imports: [],
  selector: 'app-home',
  standalone: true,
  styleUrl: './home.scss',
  templateUrl: './home.html',
})

export class Home {
  private readonly languageService = inject(LanguageService);

  protected readonly content = computed(() => {
    const isSpanish = this.languageService.language() === 'es';

    return {
      eyebrow: isSpanish
        ? 'DESARROLLO WEB & SOLUCIONES DIGITALES'
        : 'WEB DEVELOPMENT & DIGITAL SOLUTION',

      greeting: isSpanish ? 'Hola, soy' : "Hello, I'm",
      name: 'Alberto Castañeda',
      role: isSpanish ? 'Desarrollador Web Full Stack' : 'Full Stack Web Developer',
      description: isSpanish ? "Diseño y desarrollo de soluciones web funcionales, modernas y adaptadas a las necesidades de cada proyecto. Transformo ideas y proyectos en herramientas digitales."
        : "I design and develop functional, modern web solutions tailored to each project. I transform ideas and processes into useful digital tools.",
      projectsButton: isSpanish ? 'Ver proyectos' : "View proyects",
      contactButton: isSpanish ? 'Contactarme' : "Contact me",
      availability: isSpanish ? 'Disponible para nuevos proyectos' : "Available for new proyects"
    };
  });
}
