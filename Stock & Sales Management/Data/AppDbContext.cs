using Microsoft.EntityFrameworkCore;
using Stock___Sales_Management.Models;

namespace Stock___Sales_Management.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<Product> Products { get; set; } = null!;
    }
}