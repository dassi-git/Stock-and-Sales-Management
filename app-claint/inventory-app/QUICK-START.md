# 🚀 התחלה מהירה - מערכת ניהול מלאי

## הרצה ב-3 שלבים:

### 1️⃣ וודא שהשרת רץ
השרת צריך להיות זמין ב: `https://localhost:7206/`

### 2️⃣ התקן והרץ
\`\`\`bash
cd inventory-app
npm install
npm start
\`\`\`

### 3️⃣ פתח בדפדפן
פתח: `http://localhost:4200/`

---

## ⚠️ אם מופיעה שגיאת CORS או HTTPS

### אפשרות 1: אשר תעודת HTTPS (מומלץ)
1. פתח דפדפן חדש
2. נווט ל: `https://localhost:7206/api/Products`
3. לחץ "Advanced" → "Proceed to localhost"
4. חזור לאפליקציה

### אפשרות 2: הוסף CORS בשרת
הוסף את הקוד הבא בשרת C#:
\`\`\`csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular",
        policy => policy.WithOrigins("http://localhost:4200")
                        .AllowAnyHeader()
                        .AllowAnyMethod());
});

// אחרי var app = builder.Build();
app.UseCors("AllowAngular");
\`\`\`

---

## ✅ מה האפליקציה עושה?

1. **תצוגת מלאי** - טבלה של כל המוצרים
2. **אינדיקציות צבע**:
   - 🔴 רקע אדום = מלאי 0
   - 🟠 טקסט כתום = מלאי 1-10
3. **כפתור מכירה** - מוריד יחידה אחת מהמלאי
4. **סינון** - הצגת מוצרים בחוסר בלבד

---

## 📁 קבצים מרכזיים

- \`src/app/models/product.model.ts\` - מודל הנתונים
- \`src/app/services/product.service.ts\` - תקשורת עם API
- \`src/app/products/products.component.ts\` - לוגיקה עיקרית
- \`src/app/products/products.component.html\` - ממשק משתמש
- \`src/app/products/products.component.css\` - עיצוב

---

## 📚 מסמכים נוספים

- \`README-USAGE.md\` - תיעוד מלא של האפליקציה
- \`SETUP-GUIDE.md\` - מדריך התקנה והרצה מפורט
- \`HTTPS-SETUP.md\` - פתרון בעיות HTTPS

---

## 🎯 API נדרש

השרת צריך לספק:
- \`GET /api/Products\` - כל המוצרים
- \`GET /api/Products/low-stock\` - מוצרים בחוסר
- \`PUT /api/Products/{id}/stock\` - עדכון מלאי (body: מספר)

---

נוצר עם ❤️ באמצעות Angular 19
