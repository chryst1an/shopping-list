import { Component, signal } from '@angular/core';
import { AppRoutingModule } from "./app-routing-module";

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: true,
  styleUrl: './app.scss',
  imports: [AppRoutingModule]
})
export class App {
  protected readonly title = signal('product-list');

  products = [
    { nome: "Camiseta", preco: 49.90, quantidade: 120 },
    { nome: "Tênis Esportivo", preco: 299.00, quantidade: 45 },
    { nome: "Mochila", preco: 159.50, quantidade: 80 },
    { nome: "Vestido", preco: 99.99, quantidade: 220 },
    { nome: "Smartphone", preco: 89.99, quantidade: 20 },
    { nome: "Notebook", preco: 1500.99, quantidade: 332 },
  ];

}
