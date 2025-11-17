import { Component, OnInit } from '@angular/core';
import { Product } from '../../../core/entities/product.model';
import { GetAllProductsUseCase } from '../../../core/use-cases/get-all-products.use.case';

@Component({
  selector: 'app-products-list',
  standalone: true,
  templateUrl: './products-list.html',
  styleUrl: './products-list.scss',
})
export class ProductsList implements OnInit {

  products: Product[] = [];

  constructor(private getAllProducts: GetAllProductsUseCase){}

  ngOnInit(): void {
    this.getAllProducts.execute().subscribe((products) => {
      this.products = products;
    })
  }

}
