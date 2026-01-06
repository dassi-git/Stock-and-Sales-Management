import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'https://localhost:7206/api/Products';

  constructor(private http: HttpClient) { }

  // קבלת כל המוצרים
  getProducts(): Observable<Product[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(products => products.map(p => this.mapToProduct(p)))
    );
  }

  // קבלת מוצרים עם מלאי נמוך
  getLowStockProducts(): Observable<Product[]> {
    return this.http.get<any[]>(`${this.apiUrl}/low-stock`).pipe(
      map(products => products.map(p => this.mapToProduct(p)))
    );
  }

  // ממיר מהשרת (PascalCase) למודל Angular (camelCase)
  private mapToProduct(data: any): Product {
    return {
      id: data.id || data.Id,
      name: data.name || data.Name,
      stockQuantity: data.stockQuantity || data.StockQuantity,
      price: data.price || data.Price,
      category: data.category || data.Category,
      isActive: data.isActive !== undefined ? data.isActive : data.IsActive
    };
  }

  // עדכון מלאי מוצר (מכירת יחידה)
  updateStock(productId: number, quantitySold: number): Observable<any> {
    const dto = { QuantitySold: quantitySold };
    return this.http.put(`${this.apiUrl}/${productId}/stock`, dto, {
      headers: { 
        'Content-Type': 'application/json'
      }
    });
  }
}
