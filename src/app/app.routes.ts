import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/buildings', pathMatch: 'full' },
  {
    path: 'buildings',
    loadComponent: () => import('./pages/buildings/buildings-page.component')
      .then(m => m.BuildingsPageComponent)
  },
  {
    path: 'buildings/:id',
    loadComponent: () => import('./pages/building-edit/building-edit-page/building-edit-page.component')
      .then(m => m.BuildingEditPageComponent)
  },
  { path: '**', redirectTo: '/buildings'},
];
