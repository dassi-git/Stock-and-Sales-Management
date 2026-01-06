# הוראות הרצה מפורטות

## 1. הכנת השרת (Backend)

השרת שלך רץ על: `https://localhost:7206/`

### הוספת תמיכה ב-CORS

אם אתה מקבל שגיאות CORS, הוסף את הקוד הבא לשרת ב-C#:

\`\`\`csharp
// ב-Program.cs או Startup.cs

// הוספת CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular",
        policy => policy
            .WithOrigins("http://localhost:4200")
            .AllowAnyHeader()
            .AllowAnyMethod());
});

var app = builder.Build();

// הפעלת CORS (לפני app.UseAuthorization())
app.UseCors("AllowAngular");

app.UseAuthorization();
app.MapControllers();
app.Run();
\`\`\`

## 2. הרצת האפליקציה

### שלב 1: וודא שהשרת רץ
\`\`\`bash
# השרת צריך להיות זמין ב:
https://localhost:7206/
\`\`\`

### שלב 2: התקן את התלויות (אם טרם עשית)
\`\`\`bash
cd inventory-app
npm install
\`\`\`

### שלב 3: הרץ את האפליקציה
\`\`\`bash
npm start
\`\`\`

### שלב 4: פתח בדפדפן
פתח את הדפדפן בכתובת: `http://localhost:4200/`

## 3. בדיקת פונקציונליות

### בדיקה 1: הצגת כל המוצרים
- הטבלה צריכה להציג את כל המוצרים
- מוצרים עם מלאי 0 יופיעו עם רקע אדום
- מוצרים עם מלאי 1-10 יופיעו עם מספר כתום

### בדיקה 2: סינון מוצרים בחוסר
- לחץ על כפתור "הצג מוצרים בחוסר"
- הטבלה תציג רק מוצרים עם מלאי < 10
- לחץ שוב על הכפתור להצגת כל המוצרים

### בדיקה 3: מכירת יחידה
- לחץ על כפתור "מכור יחידה אחת" ליד מוצר
- המלאי יעודכן בשרת ובטבלה
- אם המלאי הוא 0, הכפתור יהיה מנוטרל

## 4. פתרון בעיות נפוצות

### בעיה: שגיאת CORS
**תסמין**: הודעת שגיאה בקונסול על CORS policy

**פתרון**:
1. וודא שהוספת את הקוד של CORS בשרת
2. וודא שהשרת רץ
3. רענן את הדפדפן (Ctrl+F5)

### בעיה: שגיאת SSL/Certificate
**תסמין**: אזהרה על תעודת אבטחה לא מאומתת

**פתרון**:
1. פתח ידנית את `https://localhost:7206/api/Products` בדפדפן
2. לחץ על "Advanced" ואז "Proceed to localhost (unsafe)"
3. חזור לאפליקציה ורענן

### בעיה: לא מצליח להתחבר לשרת
**תסמין**: "שגיאה בטעינת המוצרים"

**פתרון**:
1. בדוק שהשרת רץ על `https://localhost:7206/`
2. בדוק את ה-Swagger: `https://localhost:7206/swagger`
3. בדוק שה-endpoint: `GET /api/Products` עובד

### בעיה: הכפתור "מכור יחידה" לא עובד
**תסמין**: לחיצה על הכפתור לא מעדכנת את המלאי

**פתרון**:
1. בדוק ב-Network tab של DevTools אם הבקשה PUT נשלחת
2. בדוק שהשרת מקבל את הבקשה ומעדכן את הנתונים
3. וודא שהפורמט של הבקשה נכון (JSON number)

## 5. בדיקת ה-API עם Swagger

אתה יכול לבדוק את ה-API ישירות דרך Swagger:

1. פתח: `https://localhost:7206/swagger`
2. נסה את הפעולות הבאות:
   - \`GET /api/Products\` - קבלת כל המוצרים
   - \`GET /api/Products/low-stock\` - מוצרים בחוסר
   - \`PUT /api/Products/{id}/stock\` - עדכון מלאי

## 6. מבנה ה-API הנדרש

### GET /api/Products
**Response**:
\`\`\`json
[
  {
    "id": 1,
    "name": "מוצר 1",
    "stockQuantity": 5,
    "price": 99.99,
    "category": "אלקטרוניקה",
    "isActive": true
  }
]
\`\`\`

### PUT /api/Products/{id}/stock
**Request Body**:
\`\`\`json
10
\`\`\`
(מספר שלם שמייצג את הכמות החדשה)

## 7. טיפים לפיתוח

### פתיחת DevTools
- לחץ F12 בדפדפן
- עבור ל-Console tab לראות הודעות שגיאה
- עבור ל-Network tab לראות בקשות HTTP

### צפייה בבקשות HTTP
1. פתח Network tab ב-DevTools
2. סנן לפי "XHR" או "Fetch"
3. בצע פעולה באפליקציה
4. ראה את הבקשות וה-responses

### ניפוי שגיאות (Debugging)
קובץ `products.component.ts` כולל `console.error` בכל מקרה של שגיאה.
בדוק את הקונסול לפרטים נוספים.

## 8. שינויים נוספים אפשריים

### שינוי כתובת השרת
ערוך את הקובץ: `src/app/services/product.service.ts`
\`\`\`typescript
private apiUrl = 'https://YOUR_SERVER_URL/api/Products';
\`\`\`

### הוספת אפשרויות מכירה נוספות
אפשר להוסיף input field להזנת כמות מותאמת אישית.

### הוספת עמודות לטבלה
ערוך את `products.component.html` והוסף עמודות נוספות.
