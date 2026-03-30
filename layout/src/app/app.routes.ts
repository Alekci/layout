import { Routes } from '@angular/router';
import { Home } from './pages/home/home'
import { Mogador } from './pages/mogador/mogador'
import { Farmador } from './pages/farmador/farmador'

export const routes: Routes = [
    {path:'', component: Home},
    {path:'mogador', component: Mogador},
    {path:'farmador', component: Farmador}
];
