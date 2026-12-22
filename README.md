# Stock & Sales Management

A small full-stack inventory app: a catalog of active products, a low-stock alert list, and recording a sale that reduces the stock.

![The product catalog: low-stock quantities are shown in orange, with a sell button for each product](docs/products.png)

## Features

- List active products, and view a single product
- **Low stock:** active products with fewer than 10 units in stock
- Record a sale. The server refuses to sell more than is in stock (`409 Conflict`) and handles concurrent updates
- Add a product, with validation on the request
- The database is migrated automatically when the server starts

## API

| Method | Route | Description |
|---|---|---|
| GET | `/api/Products` | Active products |
| GET | `/api/Products/low-stock` | Active products with fewer than 10 in stock |
| GET | `/api/Products/{id}` | A single product |
| PUT | `/api/Products/{id}/stock` | Record a sale: `{ "quantitySold": 3 }` |
| POST | `/api/Products` | Add a product |

## Run it

Requirements: .NET 9 SDK, SQL Server LocalDB, Node.js and the Angular CLI.

```bash
# Server: https://localhost:7206 (migrates the database on start)
cd "Stock & Sales Management"
dotnet run --launch-profile https

# Client: http://localhost:4200
cd app-claint/inventory-app
npm install
ng serve
```

## Tech stack

ASP.NET Core 9 Web API · Entity Framework Core (SQL Server, migrations) · Angular 21
