import { Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language';
import { Title } from '@angular/platform-browser';

@Component({
  imports: [],
  selector: 'app-services',
  standalone: true,
  styleUrl: './services.scss',
  templateUrl: './services.html',
})


export class Services {
  private readonly laguageService = inject(LanguageService);

  protected readonly content = computed(() => {
    const isSpanish = this.laguageService.language() === 'es';

    return {
      eyebrow: isSpanish ? 'LO QUE HAGO' : 'WHAT I DO',
      title: isSpanish ? 'Soluciones digitales para tus proyectos' : "Digital solutions for your projects",
      description: isSpanish ? 'Desarrollo herramientas digitales enfocadas en resolver necesidades reales, mejorar procesos y ayudar a los negocios a crecer.'
        : "I develop digital tools focused on solving real need, improving processes and helping businesses grow.",
      services: [
        {
          icon: 'bi-code-slash',
          title: isSpanish ? 'Aplicaciones web' : "Web applications",
          description : isSpanish ? 'Desarrollo de sistemas web personalizados para gestionar información, automatizar tareas y optimizar procesos de negocio.'
          : "Custom web systems to manage information, automate tasks and optimize business processes.",
          tags: ['PHP', 'Angular', 'JavaScript']
        },
        {
          icon: 'bi-window',
          title: isSpanish ? 'Sitios web y landing pages' : "Websites and landing pages",
          description : isSpanish ? 'Creación de sitios web modernos, responsivos y enfocados en presentar productos, servicios o proyectos profesionales.'
          : "Modern, responsive websites designed to showcase products, services or professional projects.",
          tags: ['HTML', 'CSS', 'Bootstrap']
        },
        {
          icon: 'bi-plug',
          title: isSpanish ? 'APIs e integraciones' : "APIs and Integrations",
          description : isSpanish ? 'Integracion de servicios externos y comunicación entre aplicaciones para facilitar el intercambio de información.'
          : "Integration of external services and communication betwen applications to facilitate information exchange.",
          tags: ['REST API', 'SFTP', 'Google Maps', 'Leaflet']
        },
        {
          icon: 'bi-database',
          title: isSpanish ? 'Bases de datos y mantenimiento' : "Databases and maintenance",
          description : isSpanish ? 'Diseño y mantenimiento de bases de datos, optimización de consultas y mejoras para aplicaciones existentes.'
          : "Designe and maintenance of databases, query optimization and improvements to existing applications.",
          tags: ['SQL Server', 'MySQL', 'Maintenance']
        },
      ],
      cta : isSpanish ? '¿Tienes un proyecto en mente?' : 'Have a project in mind?',
      contact : isSpanish ? 'Hablemos de tu proyecto' : "Let's talk about your project"
    }
  })


}
