# דוגמת קוד C# לשרת

## Program.cs

\`\`\`csharp
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// הוספת CORS - חשוב מאוד!
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular",
        policy => policy
            .WithOrigins("http://localhost:4200")  // כתובת האפליקציית Angular
            .AllowAnyHeader()
            .AllowAnyMethod());
});

var app = builder.Build();

// Configure the HTTP request pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// הפעלת CORS - לפני Authorization!
app.UseCors("AllowAngular");

app.UseAuthorization();
app.MapControllers();

app.Run();
\`\`\`

---

## ProductsController.cs

\`\`\`csharp
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace YourNamespace.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {
        private readonly YourDbContext _context;

        public ProductsController(YourDbContext context)
        {
            _context = context;
        }

        // GET: api/Products
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Product>>> GetProducts()
        {
            return await _context.Products.ToListAsync();
        }

        // GET: api/Products/low-stock
        [HttpGet("low-stock")]
        public async Task<ActionResult<IEnumerable<Product>>> GetLowStockProducts()
        {
            return await _context.Products
                .Where(p => p.StockQuantity < 10)
                .ToListAsync();
        }

        // GET: api/Products/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Product>> GetProduct(int id)
        {
            var product = await _context.Products.FindAsync(id);

            if (product == null)
            {
                return NotFound();
            }

            return product;
        }

        // PUT: api/Products/5/stock
        [HttpPut("{id}/stock")]
        public async Task<IActionResult> UpdateStock(int id, [FromBody] int newQuantity)
        {
            var product = await _context.Products.FindAsync(id);
            
            if (product == null)
            {
                return NotFound();
            }

            // בדיקת תקינות
            if (newQuantity < 0)
            {
                return BadRequest("Stock quantity cannot be negative");
            }

            product.StockQuantity = newQuantity;
            
            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ProductExists(id))
                {
                    return NotFound();
                }
                throw;
            }

            return NoContent();
        }

        // POST: api/Products
        [HttpPost]
        public async Task<ActionResult<Product>> CreateProduct(Product product)
        {
            _context.Products.Add(product);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetProduct), new { id = product.Id }, product);
        }

        private bool ProductExists(int id)
        {
            return _context.Products.Any(e => e.Id == id);
        }
    }
}
\`\`\`

---

## Product.cs (Model)

\`\`\`csharp
using System.ComponentModel.DataAnnotations;

namespace YourNamespace.Models
{
    public class Product
    {
        public int Id { get; set; }

        [Required]
        [StringLength(200)]
        public string Name { get; set; }

        [Range(0, int.MaxValue)]
        public int StockQuantity { get; set; }

        [Range(0, double.MaxValue)]
        public decimal Price { get; set; }

        [StringLength(100)]
        public string Category { get; set; }

        public bool IsActive { get; set; } = true;
    }
}
\`\`\`

---

## הערות חשובות:

1. **CORS** - חובה להגדיר את ה-CORS policy עם הכתובת \`http://localhost:4200\`
2. **UseCors** - חייב להיות לפני \`UseAuthorization()\`
3. **[FromBody]** - ב-UpdateStock, הכמות מגיעה כ-JSON body
4. **נתיב הנכון** - \`/api/Products/{id}/stock\` (לא \`/stock/{id}\`)

---

## בדיקה ב-Swagger:

1. הרץ את השרת
2. פתח: \`https://localhost:7206/swagger\`
3. נסה:
   - GET /api/Products - צריך להחזיר את כל המוצרים
   - PUT /api/Products/1/stock - שלח מספר (למשל: 5)

---

## טיפים:

- וודא שיש לך נתונים בטבלה
- בדוxxxxxxxxxxction String תקין
- בדוק שה-DbContext מוגדר נכון ב-Services
