import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';

import { ProductsComponent } from './app/pages/products/products';
import { AddProductComponent } from './app/pages/add-product/add-product';

const routes: Routes = [
  { path: '', component: ProductsComponent },
  { path: 'adicionar-produto', component: AddProductComponent }
];

bootstrapApplication(ProductsComponent, {
  providers: [provideRouter(routes)]
});
