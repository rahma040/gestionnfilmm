import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Film } from './film.model';

@Injectable({ providedIn: 'root' })
export class FilmService {
  private readonly api = 'http://localhost:3000/films';

  constructor(private http: HttpClient) {}

  getFilms():Observable <Film[]>{
    return this.http.get<Film[]>(`${this.api}`);
  }
  
   getFilmById(id: number): Observable<Film> {
    return this.http.get<Film>(`${this.api}/${id}`);
  }

  addFilm(film: Film): Observable<Film> {
    return this.http.post<Film>(this.api, film);
  }

  updateFilm(id: number, film: Film): Observable<Film> {
    return this.http.put<Film>(`${this.api}/${id}`, film);
  }

  deleteFilm(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }
}
