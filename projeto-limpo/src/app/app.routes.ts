import { Routes } from '@angular/router';

import { DashboardComponent } from './pages/dashboard/dashboard';
import { ProductsComponent } from './pages/products/products';
import { OrdersComponent } from './pages/orders/orders';
import { UsersComponent } from './pages/users/users';
import { AddProductComponent } from './pages/add-product/add-product';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'produtos', component: ProductsComponent },
  { path: 'pedidos', component: OrdersComponent },
  { path: 'usuarios', component: UsersComponent },
  { path: 'adicionar-produto', component: AddProductComponent }
];