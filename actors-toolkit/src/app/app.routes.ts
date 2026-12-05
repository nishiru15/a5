import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Study } from './pages/study/study';
import { Auditions } from './pages/auditions/auditions';
import { ActorDetail } from './pages/actor-detail/actor-detail';

export const routes: Routes = [
    {path: '', component: Home, title: "Actor's Toolkit"},
    {path: 'study', component: Study, title: "Study | Actor's Toolkit"},
    {path: 'auditions', component: Auditions, title: "Auditions | Actor's Toolkit"},
    {path: 'study/:id', component: ActorDetail, title: "Actor | Actor's Toolkit"},
    {path: '**', redirectTo: ''},
];
