import { KART_ROUTES } from './../../../shopping-kart/src/app/app.routes';
import { APP_ROUTES } from './../../../product-list/src/app/app.routes';
import { loadRemoteModule } from '@angular-architects/native-federation';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'products',
    loadChildren: () =>
      loadRemoteModule('productList', './routes').then((m) => m.APP_ROUTES),
  },
  {
    path: 'list',
    loadChildren: () =>
      loadRemoteModule('productList', './list').then((m) => m.LIST_ROUTES),
  },
  {
    path: 'kart',
    loadChildren: () =>
      loadRemoteModule('shoppingKart', './routes').then((m) => m.KART_ROUTES),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
