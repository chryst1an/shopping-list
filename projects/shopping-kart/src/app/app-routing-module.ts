import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { KART_ROUTES } from './app.routes';

@NgModule({
  imports: [RouterModule.forChild(KART_ROUTES)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
