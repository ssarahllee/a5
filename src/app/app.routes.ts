import { Routes } from '@angular/router';
import { Discover } from './discover/discover';
import { Library } from './library/library';

export const routes: Routes = [
  { path: '', redirectTo: 'discover', pathMatch: 'full' },
  { path: 'discover', component: Discover },
  { path: 'library', component: Library },
];
