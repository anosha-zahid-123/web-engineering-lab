# API Notes - Lab 08

## 1. Feedback Resource

Feedback is a collection resource.

Each feedback item contains three fields:

- id: Unique ID of feedback.
- name: Name of the student.
- message: Feedback message.

Example:

```json
{
  "id": 123,
  "name": "Ava",
  "message": "Helpful session"
}
```

## 2. Collection URL

The API endpoint is:

`/api/feedback`

It supports two HTTP methods:

- GET
- POST

## 3. GET Request

GET is used to read existing feedback items.

Example:

`GET /api/feedback?limit=2&offset=0`

It returns feedback items with pagination information.

Success status: `200 OK`

GET must not change data because its purpose is only to retrieve information.

## 4. POST Request

POST is used to create a new feedback item in the collection.

Example:

`POST /api/feedback`

It accepts a JSON object containing:

- name
- message

It requires an `Idempotency-Key` header.

Success status: `201 Created`

POST is used because it creates a new resource in the feedback collection.

## 5. Error Responses

The API uses the following status codes:

- 400 Bad Request: Malformed JSON, invalid query parameters, or missing/invalid Idempotency-Key.
- 422 Unprocessable Content: Invalid name or message.
- 409 Conflict: Same idempotency key is reused with different input.

Example error response:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Name is required."
  }
}
```

## 6. Pagination Comparison

### Offset Pagination

Offset pagination uses `limit` and `offset`.

Example:

`/api/feedback?limit=2&offset=0`

- Limit defines how many items to return.
- Offset defines how many items to skip.
- It is simple to understand and implement.
- If a new record is inserted between page requests, the positions of existing records may shift, causing duplicate or skipped items.

### Cursor Pagination

Cursor pagination uses `limit` and `after`.

Example:

`/api/feedback?limit=2&after=123`

- After specifies the ID after which items should be returned.
- It uses feedback IDs to continue fetching records.
- It provides more stable forward pagination when new records are inserted.
- New records with higher IDs can appear in later pages.

## 7. Existing Feedback Flow

The feedback form submits data to the `saveFeedback` Server Action in `app/feedback/actions.ts`.

The action calls `addFeedback()` from `lib/feedback.ts`.

The feedback helper saves the data in the JSON file. The `getFeedback()` function reads saved feedback and displays it on the feedback page.

## 8. Storage

The existing Lab 7 feedback storage uses a JSON file:

`data/feedback.json`

The existing storage will be kept readable while adding the API.

## 9. Task 2: GET API Testing

### Test 1: Default GET

URL: /api/feedback
Expected: 200 OK
Result: Successfully returned feedback data.

### Test 2: Offset Pagination

URL: /api/feedback?limit=1&offset=0
Expected: 200 OK
Result: Returned one feedback item.

### Test 3: Invalid Limit

URL: /api/feedback?limit=100
Expected: 400 Bad Request
Result: Returned an invalid query error.

### Task 2 Conclusion

The GET API was implemented successfully.
It supports offset pagination and validates
the limit and offset query parameters.

## 10. Task 3: Cursor Pagination

Cursor pagination uses the after parameter
to retrieve feedback items with IDs greater
than the given cursor.

Example:
`/api/feedback?limit=2&after=1`

Items are returned in ascending ID order.

The nextCursor contains the last returned ID
when another page exists. Otherwise, it is null.

### Comparison

Offset pagination uses limit and offset.
When a new record is inserted, item positions
may shift, which can cause duplicate or skipped
items between requests.

Cursor pagination uses IDs to continue from
the last returned item. New records with higher
IDs do not shift the existing cursor position.

Cursor pagination is more stable when new
records are inserted.

### Task 3 Conclusion

Cursor pagination was added while keeping
offset pagination available.
