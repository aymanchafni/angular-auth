import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Home } from './home/home';
import { Logout } from './logout/logout';
import { authGuard } from './auth-guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', component: Login },
  { path: 'home', component: Home, canActivate: [authGuard] },
  { path: 'logout', component: Logout },
  { path: '**', redirectTo: 'login' },
];
