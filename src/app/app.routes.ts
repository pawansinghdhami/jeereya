import { Routes } from '@angular/router';
import { BagComponent } from './bag.component';
import { HomeComponent } from './home.component';
import { ProfileComponent } from './profile.component';
import { AuthComponent } from './auth.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Jeereya | Find your fit' },
  { path: 'profile', component: ProfileComponent, title: 'My Profile | Jeereya' },
  { path: 'bag', component: BagComponent, title: 'Your Bag | Jeereya' },
  { path: 'auth', component: AuthComponent, title: 'Login or Signup | Jeereya' },
  { path: '**', redirectTo: '' },
];
