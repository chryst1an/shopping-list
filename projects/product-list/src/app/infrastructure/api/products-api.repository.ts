import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../../core/entities/product.model';
import { ProductRepository } from '../../application/products.repository';

@Injectable({ providedIn: 'root' })
export class ProductApiRepository implements ProductRepository {
  private readonly API_URL = '';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.API_URL);
  }

  create(product: Product): Observable<Product> {
    return this.http.post<Product>(this.API_URL, product);
  }
}
