import { Component, OnInit } from '@angular/core';
import { NgForOf } from '@angular/common';
import { FilmService } from '../film.service';
import { Film } from '../film.model';

@Component({
  selector: 'app-list-film',
  standalone: true,
  imports: [NgForOf],
  templateUrl: './listfilm.html',
})
export class ListFilm implements OnInit {
  films: Film[] = [];  // <-- property to hold the films

  constructor(private filmService: FilmService) {}

  ngOnInit(): void {
    this.filmService.getFilms().subscribe((films: Film[]) => {
      this.films = films;  
    });
  }

  delete(id: number): void {
    if (!confirm('Supprimer ce film ?')) {
      return;
    }

    this.filmService.deleteFilm(id).subscribe({
      next: () => {
        // remove from local array so UI updates immediately
        this.films = this.films.filter((f) => f.id !== id);
      },
      error: (err) => {
        console.error('Failed to delete film', err);
        // optionally show user feedback here
      },
    });
  }
}
