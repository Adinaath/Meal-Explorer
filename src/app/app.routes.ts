import { Routes } from '@angular/router';
import { Home } from './pages/home/home/home';
import { MealList } from './pages/meal-list/meal-list';
import { MealDetail } from './pages/meal-detail/meal-detail';
import { About } from './pages/about/about';
import { Favourites } from './pages/favourites/favourites';
import { Categories } from './pages/categories/categories';

export const routes: Routes = [
    { path: '', component: Home  },
    { path: 'meals', component:MealList},
    {
        path: 'meals/:id',
        loadComponent: () =>
        import('./pages/meal-detail/meal-detail')
        .then(m => m.MealDetail),
    },
    { path: 'categories',component: Categories },
    { path: 'about', component: About},
    { path: 'favourites', component: Favourites},
    { path: '**', redirectTo: '' }
];
