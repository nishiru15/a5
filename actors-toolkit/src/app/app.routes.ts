import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Study } from './pages/study/study';
import { Auditions } from './pages/auditions/auditions';

export const routes: Routes = [
    {path: '', component: Home, title: "Actor's Toolkit"},
    {path: 'study', component: Study, title: "Study | Actor's Toolkit"},
    {path: 'auditions', component: Auditions, title: "Auditions | Actor's Toolkit"},
    {path: '**', redirectTo: ''},
];
