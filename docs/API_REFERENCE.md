# HTTP API reference

Use the API origin from [deployment](DEPLOYMENT.md). Only the contact route uses the `/api` prefix. Responses below are JSON unless specified.

## GET /health

No body or credentials. Responses set `Cache-Control: no-store`.

| Status | Response |
| --- | --- |
| 200 | `{"status":"ready"}` |
| 503 | `{"status":"unavailable"}` |

A failed initial database connection prevents the listener from starting. In that case there may be no HTTP response.

## POST /api/contact

Send `Content-Type: application/json`. Example for a development database only.

```json
{
  "name": "Sample Person",
  "email": "sample@example.test",
  "subject": "Project enquiry",
  "message": "Could we discuss the project?"
}
```

All four fields must be strings. Limits apply to the original JavaScript string length. Name (100), subject (150) and message (3000) must contain non-whitespace text. Email (254) must have a nonempty local part, one @ and a domain with a dot and nonempty suffix after trimming. Internal whitespace is rejected. The server preserves message whitespace and trims the other fields.

The body parser limits JSON to 24 KB. A sixth attempt in the 15-minute client window returns 429 with `Retry-After`. Successful submission stores one record without returning its ID or contents.

| Status | Response |
| --- | --- |
| 201 | `{"message":"Message sent. Thank you for reaching out."}` |
| 400, field validation | `{"message":"Enter a name, a valid email address, a subject, and a message within the field limits."}` |
| 400, malformed JSON | `{"message":"Invalid JSON."}` |
| 413 | `{"message":"The submission is too large."}` |
| 429 | `{"message":"Too many attempts. Please try again in a few minutes."}` |
| Other handled 4xx errors | `{"message":"Invalid request."}` |
| 500 | `{"message":"Unable to process the request right now."}` |

## Preflight and unmatched routes

`OPTIONS /api/contact` returns 204 with no body. Check `Access-Control-Allow-Origin` for the exact allowed origin. A disallowed origin can receive the same status without that header. Express also handles HEAD for the GET route.

Unmatched routes, including `GET /api/contact`, return 404 with `{"message":"Not found."}`. There is no public endpoint to list messages.
