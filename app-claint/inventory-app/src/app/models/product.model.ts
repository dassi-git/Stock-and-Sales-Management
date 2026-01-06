// מודל המוצר - תואם לשדות מהשרת C# (PascalCase)
export interface Product {
  id: number;
  name: string;
  stockQuantity: number;
  price: number;
  category: string;
  isActive: boolean;
}

// אם השרת מחזיר PascalCase, Angular יתרגם אוטומטית ל-camelCase
// אם זה לא קורה אוטומטית, אפשר להשתמש ב-interface נפרד:
export interface ProductDTO {
  Id: number;
  Name: string;
  StockQuantity: number;
  Price: number;
  Category: string;
  IsActive: boolean;
}
