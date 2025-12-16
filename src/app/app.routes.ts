import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { AllMusics } from './components/all-musics/all-musics';
import { Fav } from './components/fav/fav';
import { Details } from './components/details/details';
import { Login } from './components/login/login';
import { Register } from './components/register/register';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'all', component: AllMusics },
  { path: 'fav', component: Fav },
  
  { path: 'login', component: Login },
  { path: 'register', component: Register },

  { path: 'details/:id', component: Details },
];
