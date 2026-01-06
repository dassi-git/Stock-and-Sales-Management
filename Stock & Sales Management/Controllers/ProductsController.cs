using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;
using Stock___Sales_Management.Data;
using Stock___Sales_Management.Models;

namespace Stock___Sales_Management.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductsController : ControllerBase
    {
        private readonly AppDbContext _db;

        public ProductsController(AppDbContext db)
        {
            _db = db;
        }

        // GET: api/products
        // Retrieve all active products
        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<ActionResult<IEnumerable<Product>>> GetActiveProducts()
        {
            var products = await _db.Products
                .AsNoTracking()
                .Where(p => p.IsActive)
                .ToListAsync();

            return Ok(products);
        }

        // GET: api/products/low-stock
        // Retrieve products with stock quantity less than 10
        [HttpGet("low-stock")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<ActionResult<IEnumerable<Product>>> GetLowStockProducts()
        {
            var products = await _db.Products
                .AsNoTracking()
                .Where(p => p.IsActive && p.StockQuantity < 10)
                .ToListAsync();

            return Ok(products);
        }

        // GET: api/products/{id}
        // Helper endpoint used by CreatedAtAction
        [HttpGet("{id:int}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<Product>> GetById(int id)
        {
            var product = await _db.Products
                .AsNoTracking()
                .FirstOrDefaultAsync(p => p.Id == id);

            if (product == null) return NotFound();
            return Ok(product);
        }

        // PUT: api/products/{id}/stock
        // Update stock for a specific product by subtracting the sold quantity.
        [HttpPut("{id:int}/stock")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status409Conflict)]
        public async Task<IActionResult> UpdateStock(int id, [FromBody] UpdateStockDto dto)
        {
            // validate input
            if (dto == null) return BadRequest("Request body is required.");
            if (!TryValidateModel(dto)) return BadRequest(ModelState);

            // load tracked entity so EF can update it
            var product = await _db.Products.SingleOrDefaultAsync(p => p.Id == id);
            if (product == null) return NotFound();

            if (product.StockQuantity < dto.QuantitySold)
                return Conflict("Insufficient stock for this sale.");

            product.StockQuantity -= dto.QuantitySold;

            try
            {
                await _db.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                // simple concurrency handling: report error to client
                return StatusCode(StatusCodes.Status409Conflict, "Concurrency error updating stock.");
            }

            return NoContent();
        }

        // POST: api/products
        // Add a new product to the system
        [HttpPost]
        [ProducesResponseType(StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<ActionResult<Product>> CreateProduct([FromBody] CreateProductDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var product = new Product
            {
                Name = dto.Name,
                StockQuantity = dto.StockQuantity,
                Price = dto.Price,
                Category = dto.Category,
                IsActive = dto.IsActive
            };

            _db.Products.Add(product);
            await _db.SaveChangesAsync();

            return CreatedAtAction(nameof(GetById), new { id = product.Id }, product);
        }

        // DTOs
        public class UpdateStockDto
        {
            [Required]
            [Range(1, int.MaxValue)]
            public int QuantitySold { get; set; }
        }

        public class CreateProductDto
        {
            [Required]
            [MaxLength(200)]
            public string Name { get; set; } = null!;

            public int StockQuantity { get; set; }

            [Range(0, double.MaxValue)]
            public decimal Price { get; set; }

            [MaxLength(100)]
            public string? Category { get; set; }

            public bool IsActive { get; set; } = true;
        }
    }
}