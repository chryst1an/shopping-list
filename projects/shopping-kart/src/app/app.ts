import { Component, computed, signal } from '@angular/core';
import { AppRoutingModule } from "./app-routing-module";
import { BrowserModule } from "@angular/platform-browser";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: true,
  styleUrl: './app.scss',
  imports: [AppRoutingModule, CommonModule]
})
export class App {
  protected readonly title = signal('shopping-kart');

  products = signal([
    { nome: "Camiseta", preco: 49.90, quantidade: 2 },
    { nome: "Tênis Esportivo", preco: 299.00, quantidade: 1 },
  ]);

  total = computed(() =>
    this.products().reduce((acc, product) => acc + product.preco * product.quantidade, 0)
  );

}
