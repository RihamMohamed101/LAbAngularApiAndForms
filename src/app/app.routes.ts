import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Products } from './pages/products/products';
import { NotFound } from './pages/not-found/not-found';
import { ProductDetails } from './pages/products/Component/product-details/product-details';
import { Register } from './pages/register/register';
import { Login } from './pages/login/login';
import { authGuard } from './auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', canActivate: [authGuard], component: Home },
  { path: 'About', canActivate: [authGuard], component: About },
  { path: 'Contact', canActivate: [authGuard], component: Contact },
  { path: 'product', canActivate: [authGuard], component: Products },
  { path: 'Register', component: Register },
  { path: 'product/:id', canActivate: [authGuard], component: ProductDetails },
  { path: 'login', component: Login },
  { path: '**', component: NotFound },
];
