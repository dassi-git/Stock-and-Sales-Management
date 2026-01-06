# מערכת ניהול מלאי - Angular

אפליקציית Angular לניהול מלאי מוצרים עם אינדיקציות ויזואליות למצב המלאי.

## תכונות

1. **תצוגת מלאי** - טבלה המציגה את כל המוצרים במערכת
2. **אינדיקציות ויזואליות**:
   - רקע אדום - מוצר עם מלאי 0 (אזל מהמלאי)
   - טקסט כתום - מוצר עם מלאי נמוך (1-10 יחידות)
3. **מכירת יחידה** - כפתור ליד כל מוצר למכירת יחידה אחת
4. **סינון מהיר** - כפתור להצגת מוצרים בחוסר בלבד (מלאי < 10)

## דרישות מקדימות

- Node.js 18 ומעלה
- Angular CLI
- שרת API רץ על https://localhost:7206/

## התקנה

\`\`\`bash
cd inventory-app
npm install
\`\`\`

## הרצה

\`\`\`bash
npm start
\`\`\`

האפליקציה תרוץ על: http://localhost:4200/

## מבנה הפרויקט

\`\`\`
src/
├── app/
│   ├── models/
│   │   └── product.model.ts       # ממשק Product
│   ├── services/
│   │   └── product.service.ts     # שירות לתקשורת עם API
│   ├── products/
│   │   ├── products.component.ts   # קומפוננטת המוצרים
│   │   ├── products.component.html # תבנית HTML
│   │   └── products.component.css  # עיצוב
│   ├── app.config.ts               # הגדרות האפליקציה
│   ├── app.ts                      # קומפוננטה ראשית
│   └── app.html                    # תבנית ראשית
└── ...
\`\`\`

## API Endpoints

השירות מתחבר לנקודות הקצה הבאות:

- \`GET /api/Products\` - קבלת כל המוצרים
- \`GET /api/Products/low-stock\` - קבלת מוצרים עם מלאי נמוך
- \`PUT /api/Products/{id}/stock\` - עדכון מלאי מוצר

## מודל נתונים

\`\`\`typescript
interface Product {
  id: number;
  name: string;
  stockQuantity: number;
  price: number;
  category: string;
  isActive: boolean;
}
\`\`\`

## הערות חשובות

1. השרת חייב להריץ CORS configuration שמאפשר בקשות מ-localhost:4200
2. המערכת מונעת מכירה כאשר המלאי הוא 0
3. עדכוני מלאי מתבצעים בזמן אמת ומתעדכנים בשרת ובתצוגה

## פתרון בעיות

### שגיאת CORS
אם מופיעה שגיאת CORS, יש להוסיף את הגדרות ה-CORS בשרת:

\`\`\`csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular",
        policy => policy.WithOrigins("http://localhost:4200")
                        .AllowAnyHeader()
                        .AllowAnyMethod());
});
\`\`\`

### שגיאת HTTPS
אם השרת משתמש בתעודה עצמית (self-signed certificate), ייתכן שתצטרך לאשר אותה בדפדפן.

## טכנולוגיות

- Angular 19
- TypeScript
- RxJS
- HttpClient
- Standalone Components
