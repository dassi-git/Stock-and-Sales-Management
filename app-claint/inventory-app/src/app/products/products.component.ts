import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  displayedProducts: Product[] = [];
  showLowStockOnly: boolean = false;
  loading: boolean = false;
  error: string = '';

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.error = '';
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.applyFilter();
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = 'שגיאה בטעינת המוצרים. אנא בדוק את החיבור לשרת.';
        console.error('Error loading products:', err);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  toggleLowStockFilter(): void {
    this.showLowStockOnly = !this.showLowStockOnly;
    this.applyFilter();
  }

  applyFilter(): void {
    if (this.showLowStockOnly) {
      this.displayedProducts = this.products.filter(p => p.stockQuantity < 10);
    } else {
      this.displayedProducts = [...this.products];
    }
  }

  sellUnit(product: Product): void {
    if (product.stockQuantity === 0) {
      alert('לא ניתן למכור - המלאי אזל!');
      return;
    }

    this.productService.updateStock(product.id, 1).subscribe({
      next: () => {
        // טוען מחדש את כל המוצרים מהשרת
        this.loadProducts();
      },
      error: (err) => {
        alert('שגיאה בעדכון המלאי');
        console.error('Error updating stock:', err);
      }
    });
  }

  getStockClass(quantity: number): string {
    if (quantity === 0) {
      return 'out-of-stock';
    } else if (quantity > 0 && quantity <= 10) {
      return 'low-stock';
    }
    return '';
  }

  canSell(product: Product): boolean {
    return product.stockQuantity > 0;
  }
}
