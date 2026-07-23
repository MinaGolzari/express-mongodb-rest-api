# E-Commerce Backend REST API

A production-ready RESTful API for product management built with **Node.js**, **Express.js**, and **MongoDB**.

The project demonstrates clean project structure, DTO mapping, request validation, centralized error handling, pagination, reporting, Docker support, automatic database seeding, and MongoDB index optimization.

---

# Features

- RESTful CRUD API
- MongoDB Native Driver
- Express.js
- DTO Pattern
- Joi Validation
- Async Error Handling
- Global Error Middleware
- Standardized API Responses
- MongoDB ObjectId Validation
- Pagination
- Search API
- Sales Reports
- Advanced Aggregation Reports
- Automatic Database Seeding
- Automatic MongoDB Index Creation
- Environment Variable Validation
- Docker & Docker Compose Support

---

# Project Structure

```
.
├── config
│   ├── db.js
│   ├── indexes.js
│   └── validateEnv.js
│
├── controllers
│   └── productController.js
│
├── dtos
│   └── productDTO.js
│
├── errors
│   └── AppError.js
│
├── middlewares
│   ├── asyncHandler.js
│   ├── errorHandler.js
│   ├── validate.js
│   └── validateObjectId.js
│
├── models
│   └── Product.js
│
├── routes
│   └── productRoutes.js
│
├── seeds
│   └── productSeed.js
│
├── utils
│   └── apiResponse.js
│
├── validators
│   └── productValidator.js
│
├── Dockerfile
├── docker-compose.yml
├── package.json
└── index.js
```

---

# Tech Stack

- Node.js
- Express.js
- MongoDB
- Joi
- Docker

---

# Installation

## Clone Repository

```bash
git clone https://github.com/MinaGolzari/express-mongodb-rest-api.git

cd ecommerce-backend
```

---

## Install Dependencies

```bash
npm install
```

---

## Configure Environment

Create a `.env` file.

```env
PORT=5000

MONGODB_URI=mongodb://localhost:27017/ecommerce
```

---

## Start Development Server

```bash
npm start
```

or

```bash
node index.js
```

---

# Docker

## Build

```bash
docker compose build
```

## Run

```bash
docker compose up
```

The API will be available at

```
http://localhost:5000
```

---

# Automatic Startup Tasks

When the application starts it automatically

- validates environment variables
- connects to MongoDB
- creates database indexes
- seeds sample products (only if database is empty)

---

# API Endpoints

## Get All Products

```
GET /products
```

### Response

```json
{
  "success": true,
  "message": "Products retrieved successfully",
  "data": [
    {
      "id": "...",
      "name": "Gaming Laptop",
      "category": "electronics",
      "price": 45000000,
      "stock": 12,
      "sold": 3,
      "tags": [
        "gaming"
      ]
    }
  ]
}
```

---

## Get Product By Id

```
GET /products/:id
```

---

## Create Product

```
POST /products
```

### Request

```json
{
  "name": "MacBook Pro",
  "category": "electronics",
  "price": 95000000,
  "stock": 8,
  "sold": 0,
  "tags": [
    "apple",
    "laptop"
  ]
}
```

### Success Response

```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": "687..."
  }
}
```

---

## Update Product

```
PUT /products/:id
```

Example

```json
{
  "price": 89000000,
  "stock": 12
}
```

---

## Delete Product

```
DELETE /products/:id
```

---

# Search Products

```
GET /products/search?q=laptop
```

Example

```
GET /products/search?q=gaming
```

---

# Pagination

```
GET /products/paginated
```

Supports

| Query | Description |
|--------|-------------|
| page | page number |
| limit | page size |
| category | category filter |
| search | search by product/category |
| minPrice | minimum price |
| maxPrice | maximum price |
| sortBy | field to sort |
| sortOrder | asc / desc |

Example

```
GET /products/paginated?page=1&limit=5&category=electronics&sortBy=price&sortOrder=desc
```

Example Response

```json
{
  "success": true,
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 5,
    "total": 20,
    "totalPages": 4,
    "hasNext": true,
    "hasPrev": false
  }
}
```

---

# Sales Report

```
GET /products/report
```

Returns

- total sold
- total revenue
- grouped by category

---

# Advanced Report

```
GET /products/advanced-report
```

Returns

- total revenue
- average price
- products count
- total sold

using MongoDB Aggregation Pipeline.

---

# Validation

The API validates every request using Joi.

Example validation error

```json
{
  "message": "Validation failed",
  "errors": [
    "Product name is required",
    "Price must be a positive number"
  ]
}
```

---

# Standard API Response

Every successful response follows

```json
{
  "success": true,
  "message": "Operation completed",
  "data": {},
  "timestamp": "2026-07-22T14:12:00.000Z"
}
```

---

# Error Response

```json
{
  "success": false,
  "message": "Product not found",
  "timestamp": "2026-07-22T14:12:00.000Z"
}
```

---

# MongoDB Indexes

The application creates indexes automatically.

Indexes include

- Text Search Index
- Category Index
- Price Index
- Stock Index
- Category + Price Compound Index
- Price + Stock Compound Index

---

# Seed Data

On first startup the application inserts several demo products automatically.

Subsequent startups skip the seeding process.

---

# Future Improvements

- Authentication (JWT)
- Role-Based Authorization
- Swagger/OpenAPI Documentation
- Unit Testing
- Integration Testing
- Product Image Upload
- Rate Limiting
- Redis Caching
- Logging
- CI/CD Pipeline

---

# License

MIT