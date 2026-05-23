# Rate Limit + Product Catalog API

A TypeScript + Express backend service implementing:

- Rate-limited API requests
- Product catalog management
- Media URL handling
- Pagination
- In-memory storage

---

# Tech Stack

- Node.js
- Express
- TypeScript
- In-memory Maps

---

# Features

## Part 1 — Rate Limiter

- Rolling 1-minute rate limiting
- Maximum 5 requests per user
- Concurrent-safe synchronous logic
- Request statistics endpoint

## Part 2 — Product Catalog

- Product creation
- Unique SKU enforcement
- Media URL validation
- Pagination
- Lightweight list endpoint
- Full detail endpoint
- Media append endpoint

---

# Setup Instructions

## Install dependencies

```bash
npm install
```

## Run development server

```bash
npm run dev
```

## Build project

```bash
npm run build
```

## Run production build

```bash
npm start
```

Server runs on:

```txt
http://localhost:3000
```

---

# API Endpoints

## POST /request

Accepts a rate-limited request.

### Request

```json
{
  "user_id": "john",
  "payload": {
    "message": "hello"
  }
}
```

### Success Response

```json
{
  "message": "Request accepted"
}
```

### Rate Limited Response

```json
{
  "error": "Rate limit exceeded. Maximum 5 requests per minute."
}
```

---

## GET /stats

Returns request statistics per user.

---

## POST /products

Creates a product.

### Request

```json
{
  "name": "Widget A",
  "sku": "SKU-001",
  "image_urls": [
    "https://cdn.example.com/a.jpg"
  ],
  "video_urls": [
    "https://cdn.example.com/demo.mp4"
  ]
}
```

---

## GET /products

Returns paginated product list.

### Query Parameters

| Parameter | Default | Max |
|---|---|---|
| limit | 20 | 100 |
| offset | 0 | unlimited |

### Important

This endpoint intentionally does NOT return full media arrays for performance reasons.

Returned fields include:
- id
- name
- sku
- image_count
- video_count
- thumbnail_url

---

## GET /products/:id

Returns full product details including all media URLs.

---

## POST /products/:id/media

Appends media URLs to a product.

---

# Validation Rules

- name and sku are required
- sku must be unique
- URLs must begin with:
  - http://
  - https://
- Maximum 20 URLs per request array
- Invalid JSON returns 400

---

# Rate Limiting Design

The service uses a rolling 1-minute window.

Each user stores:
- accepted request timestamps
- rejected request count

Before accepting a request:
1. Old timestamps are removed
2. Remaining requests are counted
3. Requests exceeding 5 are rejected

Because all limiter operations are synchronous in-memory operations in Node.js, concurrent requests for the same user are handled safely without race conditions inside the event loop.

---

# Product Storage Design

Products and media are intentionally stored separately.

## productsStore

Stores lightweight metadata:
- id
- name
- sku
- createdAt

## productMediaStore

Stores:
- image URLs
- video URLs

This prevents GET /products from serializing large media arrays, keeping list requests fast even with many products and media items.

---

# Production Limitations

This project uses in-memory storage:
- data is lost on restart
- single-instance only
- no distributed synchronization

---

# Production Improvements

In production I would use:
- PostgreSQL for persistence
- Redis for distributed rate limiting
- CDN-backed media hosting
- Cursor pagination
- Request caching
- Structured logging
- Automated tests

---

# AI Usage

AI tools were used for:
- architecture guidance
- README structuring
- implementation planning

All code was reviewed and adapted manually.