import { Routes } from '@angular/router';
import { ListFilm } from './listfilm/listfilm';
import { AddFilm } from './add-film/add-film';

export const routes: Routes = [
    { path: '', redirectTo: 'films', pathMatch: 'full' },
    { path: 'films', component: ListFilm },
    { path: 'add-Films', component: AddFilm },
    { path: '**', redirectTo: 'films' },
];
