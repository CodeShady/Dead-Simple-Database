# Dead Simple Database (DSDB) API

DSDB is a simple key-value database API for storing, retrieving, listing, and deleting records using HTTP.

All endpoints use the `/v1` prefix.

## Authentication

DSDB has no built-in authentication or access control and is intended for small personal projects. Databases are created implicitly: every database name is already available, so no initialization is required.

For lightweight access control, you can use an unpredictable database name, such as a SHA-256 hash. Treat this name as a secret: anyone who discovers it can read, create, modify, and delete its records. Never expose it to clients or include it in publicly accessible code.

## Limits

- Database names: 64 characters maximum.
- Record keys: 32 characters maximum.
- Request bodies: 5 MB maximum.
- Stored values: Any content type, including text, JSON, and binary data.

## Endpoints

### 1. List Records

`GET /v1/{database}`

Returns all record keys in a database.

**Response:** `200 OK`

```json
[
  "user:001",
  "user:002",
  "blog-post:abc"
]
```

### 2. Create or Update a Record

`PUT /v1/{database}/{key}`

Creates a record or replaces an existing record.

**Required Headers:**
- `Content-Type`: MIME type of the request body (e.g. `application/json`, `text/plain`, `image/png`).

**Request Body:** Raw data to store. Any content type is supported, including text, JSON, and binary data.

**Response:** `201 Created`

### 3. Retrieve a Record

`GET /v1/{database}/{key}`

Returns the raw contents of a record.

**Response:** `200 OK`

Response headers:
- `Content-Type`: Original MIME type of the stored record.
- `X-Created-At`: Record creation timestamp (UTC).
- `X-Updated-At`: Last modification timestamp (UTC).

### 4. Retrieve Record Metadata

`HEAD /v1/{database}/{key}`

Returns record metadata in HTTP response headers without returning the record body.

**Response:** `200 OK`

Response headers:
- `Content-Type`: Original MIME type of the stored record.
- `X-Created-At`: Record creation timestamp (UTC).
- `X-Updated-At`: Last modification timestamp (UTC).
- `Content-Length`: Size of the stored data in bytes.

### 5. Delete a Record

`DELETE /v1/{database}/{key}`

Permanently deletes a record.

**Response:** `200 OK`

## Errors

| Status | Meaning |
|---|---|
| `400 Bad Request` | Invalid parameters, exceeded name/key limits, or empty request body. |
| `404 Not Found` | Requested record does not exist. |
| `500 Internal Server Error` | Unexpected server error. |