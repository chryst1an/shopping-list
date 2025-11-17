import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProductRepository } from '../../application/products.repository';
import { Product } from '../entities/product.model';

@Injectable({ providedIn: 'root' })
export class GetAllProductsUseCase {
  constructor(private repository: ProductRepository) {}

  execute(): Observable<Product[]> {
    return this.repository.getAll();
  }
}
