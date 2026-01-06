import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-api-test',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="padding: 20px; font-family: Arial; direction: rtl;">
      <h1>🔍 בדיקת חיבור לשרת API</h1>
      
      <button (click)="testConnection()" 
              style="padding: 10px 20px; font-size: 16px; margin: 10px 0;">
        בדוק חיבור
      </button>
      
      <div *ngIf="loading" style="color: blue;">
        ⏳ בודק חיבור...
      </div>
      
      <div *ngIf="error" 
           style="background: #f8d7da; color: #721c24; padding: 15px; margin: 20px 0; border-radius: 5px;">
        <h3>❌ שגיאה בחיבור</h3>
        <p><strong>סוג:</strong> {{ error.name }}</p>
        <p><strong>הודעה:</strong> {{ error.message }}</p>
        <p><strong>סטטוס:</strong> {{ error.status }}</p>
        
        <hr>
        <h4>📋 פתרונות אפשריים:</h4>
        <ol style="text-align: right;">
          <li><strong>השרת לא רץ:</strong> וודא שהשרת רץ על <code>https://localhost:7206/</code></li>
          <li><strong>בעיית CORS:</strong> הוסף CORS configuration בשרת C#</li>
          <li><strong>תעודת HTTPS:</strong> 
            <a href="https://localhost:7206/api/Products" target="_blank" 
               style="color: blue; text-decoration: underline;">
              לחץ כאן לאישור התעודה
            </a>
          </li>
        </ol>
      </div>
      
      <div *ngIf="success && data" 
           style="background: #d4edda; color: #155724; padding: 15px; margin: 20px 0; border-radius: 5px;">
        <h3>✅ החיבור תקין!</h3>
        <p><strong>נמצאו {{ data.length }} מוצרים</strong></p>
        <details>
          <summary style="cursor: pointer; font-weight: bold;">הצג נתונים (JSON)</summary>
          <pre style="background: white; padding: 10px; overflow: auto; direction: ltr; text-align: left;">{{ data | json }}</pre>
        </details>
      </div>
    </div>
  `
})
export class ApiTestComponent implements OnInit {
  loading = false;
  error: any = null;
  success = false;
  data: any = null;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.testConnection();
  }

  testConnection(): void {
    this.loading = true;
    this.error = null;
    this.success = false;
    this.data = null;

    this.http.get('https://localhost:7206/api/Products').subscribe({
      next: (response: any) => {
        this.loading = false;
        this.success = true;
        this.data = response;
        console.log('✅ API Response:', response);
      },
      error: (err) => {
        this.loading = false;
        this.error = {
          name: err.name || 'Unknown Error',
          message: err.message || 'לא ניתן להתחבר לשרת',
          status: err.status || 'N/A',
          statusText: err.statusText || '',
          url: err.url || 'https://localhost:7206/api/Products'
        };
        console.error('❌ API Error:', err);
      }
    });
  }
}
