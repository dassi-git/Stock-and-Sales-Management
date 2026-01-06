# הערה חשובה על שמות שדות (Naming Convention)

## שמות שדות ב-API

### אם השרת שולח PascalCase (C# default):
\`\`\`json
{
  "Id": 1,
  "Name": "מוצר 1",
  "StockQuantity": 5,
  "Price": 99.99,
  "Category": "אלקטרוניקה",
  "IsActive": true
}
\`\`\`

עדכן את המודל ב-\`src/app/models/product.model.ts\`:
\`\`\`typescript
export interface Product {
  Id: number;           // שים לב לאות הגדולה
  Name: string;
  StockQuantity: number;
  Price: number;
  Category: string;
  IsActive: boolean;
}
\`\`\`

ועדכן את הקומפוננטה \`src/app/products/products.component.ts\`:
\`\`\`typescript
sellUnit(product: Product): void {
  if (product.StockQuantity === 0) {  // שים לב לאות הגדולה
    alert('לא ניתן למכור - המלאי אזל!');
    return;
  }

  const newQuantity = product.StockQuantity - 1;
  this.productService.updateStock(product.Id, newQuantity).subscribe({
    next: () => {
      product.StockQuantity = newQuantity;
      this.applyFilter();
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
  return product.StockQuantity > 0;
}
\`\`\`

ועדכן את ה-HTML \`src/app/products/products.component.html\`:
\`\`\`html
<tr *ngFor="let product of displayedProducts" 
    [ngClass]="getStockClass(product.StockQuantity)">
  <td>{{ product.Id }}</td>
  <td>{{ product.Name }}</td>
  <td>{{ product.Category }}</td>
  <td>{{ product.Price | currency:'ILS':'symbol':'1.2-2' }}</td>
  <td class="stock-quantity">{{ product.StockQuantity }}</td>
  <td>
    <span class="status-badge" [class.inactive]="!product.IsActive">
      {{ product.IsActive ? 'פעיל' : 'לא פעיל' }}
    </span>
  </td>
  <td>
    <button 
      class="sell-btn" 
      (click)="sellUnit(product)"
      [disabled]="!canSell(product)">
      מכור יחידה אחת
    </button>
  </td>
</tr>
\`\`\`

ועדכן את הסינון \`src/app/products/products.component.ts\`:
\`\`\`typescript
applyFilter(): void {
  if (this.showLowStockOnly) {
    this.displayedProducts = this.products.filter(p => p.StockQuantity < 10);
  } else {
    this.displayedProducts = [...this.products];
  }
}
\`\`\`

---

### אם השרת שולח camelCase (כבר מוגדר נכון):
הגדרות הנוכחיות כבר תומכות ב-camelCase.

---

## כיצד לבדוק?

1. פתח את DevTools (F12)
2. עבור ל-Network tab
3. רענן את הדף
4. לחץ על הבקשה ל-\`/api/Products\`
5. בדוק את הפורמט של הנתונים ב-Response

אם אתה רואה אותיות גדולות בתחילת השדות - עדכן למודל PascalCase.
