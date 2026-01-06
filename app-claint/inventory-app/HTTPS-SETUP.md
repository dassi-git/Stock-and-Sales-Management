# טיפול בחיבור HTTPS לשרת עם תעודה עצמית

כאשר השרת שלך רץ עם HTTPS ותעודה עצמית (self-signed certificate), הדפדפן עשוי לחסום את הבקשות מ-Angular.

## הפתרון הפשוט

### שלב 1: אשר את התעודה בדפדפן
1. פתח חלון דפדפן חדש
2. נווט ל: `https://localhost:7206/api/Products`
3. תקבל אזהרת אבטחה - לחץ על "Advanced" או "מתקדם"
4. לחץ על "Proceed to localhost (unsafe)" או "המשך ל-localhost"
5. אתה אמור לראות תשובת JSON או שגיאה (זה בסדר)
6. חזור לאפליקציה ורענן את הדף

זה אומר לדפדפן לסמוך על התעודה הזו למשך הסשן הנוכחי.

## פתרון אלטרנטיבי: הרצת השרת ב-HTTP

אם אתה בסביבת פיתוח, תוכל לשנות את השרת לרוץ ב-HTTP במקום HTTPS:

### ב-C# (launchSettings.json):
\`\`\`json
{
  "profiles": {
    "http": {
      "commandName": "Project",
      "dotnetRunMessages": true,
      "launchBrowser": true,
      "launchUrl": "swagger",
      "applicationUrl": "http://localhost:5206",
      "environmentVariables": {
        "ASPNETCORE_ENVIRONMENT": "Development"
      }
    }
  }
}
\`\`\`

### עדכן את ה-Angular service:
\`\`\`typescript
// src/app/services/product.service.ts
private apiUrl = 'http://localhost:5206/api/Products';  // שינוי ל-HTTP
\`\`\`

## פתרון מתקדם: התקנת תעודה מהימנה

אם אתה רוצה פתרון קבוע:

### Windows:
1. ייצא את התעודה מה-IIS או מ-Kestrel
2. פתח את ה-Certificate Manager (certmgr.msc)
3. ייבא את התעודה ל-"Trusted Root Certification Authorities"

### פיתוח עם .NET:
הרץ את הפקודה הבאה להתקנת תעודה מהימנה:
\`\`\`bash
dotnet dev-certs https --trust
\`\`\`

## בדיקת החיבור

לאחר שביצעת את אחד הפתרונות לעיל:

1. פתח את DevTools (F12)
2. עבור ל-Network tab
3. רענן את האפליקציה
4. חפש את הבקשה ל-`/api/Products`
5. וודא שהתשובה היא 200 OK

אם אתה רואה שגיאה, בדוק את הקונסול לפרטים נוספים.

## שגיאות נפוצות

### ERR_CERT_AUTHORITY_INVALID
**פתרון**: בצע את שלב 1 (אישור התעודה בדפדפן)

### CORS Error
**פתרון**: וודא שהגדרת CORS בשרת כראוי (ראה SETUP-GUIDE.md)

### Connection Refused
**פתרון**: וודא שהשרת רץ על הפורט הנכון
