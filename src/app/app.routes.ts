import { Routes } from '@angular/router';
import { CarComponent } from './pages/car/car';

export const routes: Routes = [
    {
        path: 'car',
        component: CarComponent,
    },
    {
        path: '**',
        redirectTo: '',
    },
];