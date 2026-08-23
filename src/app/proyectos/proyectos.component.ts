import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-proyectos',
  imports: [CommonModule],
  templateUrl: './proyectos.component.html',
  styleUrls: ['./proyectos.component.css']
})
export class ProyectosComponent {
  proyectos = [
    {
      nombre: 'Prueba Técnica · Symfony + Ionic',
      descripcion: 'Sistema full stack con backend en Symfony (API JWT, panel admin, Docker) y app móvil en Ionic/Angular con Capacitor para gestión de órdenes.',
      tags: ['Symfony', 'PHP', 'Ionic', 'Angular', 'Docker', 'JWT'],
      url: 'https://github.com/oscarin12/prueba-tecnica',
      url1: null,
      imagen: null,
      icono: 'fa-diagram-project'
    },
    {
      nombre: 'Rick & Morty Explorer',
      descripcion: 'Aplicación web que consume la API pública de Rick & Morty para explorar personajes, episodios y ubicaciones.',
      tags: ['Angular', 'REST API', 'TypeScript'],
      url: 'https://github.com/oscarin12/rick-and-morty-test',
      url1: 'https://oscarin12.github.io/rick-and-morty-test/',
      imagen: 'assets/img/rick.jpg'
    },
    {
      nombre: 'Ejercicio 6',
      descripcion: 'Proyecto de práctica enfocado en la construcción de interfaces interactivas y lógica de front-end.',
      tags: ['JavaScript', 'HTML5', 'CSS3'],
      url: 'https://github.com/oscarin12/ejercicio6',
      url1: 'https://oscarin12.github.io/Ejercicio6/',
      imagen: 'assets/img/imagen5.png'
    }
  ];
}
