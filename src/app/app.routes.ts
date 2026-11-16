import { Routes } from '@angular/router';
import { BagComponent } from './bag.component';
import { HomeComponent } from './home.component';
import { ProfileComponent } from './profile.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Jeereya | Find your fit' },
  { path: 'profile', component: ProfileComponent, title: 'My Profile | Jeereya' },
  { path: 'bag', component: BagComponent, title: 'Your Bag | Jeereya' },
  { path: '**', redirectTo: '' },
];
