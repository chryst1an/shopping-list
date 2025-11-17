import { Observable } from 'rxjs';
import { Product } from '../core/entities/product.model';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})

export abstract class ProductRepository {
  abstract getAll(): Observable<Product[]>;
  abstract create(product: Product): Observable<Product>;
}
