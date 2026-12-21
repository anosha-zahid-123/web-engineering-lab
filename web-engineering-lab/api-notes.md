# API Testing Notes – Lab 08

## GET /api/feedback

- Tested GET request successfully.
- Feedback data and pagination details were returned.

## POST /api/feedback Tests

| Test                            | Expected Result                    | Observed Result |
| ------------------------------- | ---------------------------------- | --------------- |
| New feedback                    | 201 Created                        | Successful      |
| Same request with same key      | 200 OK, Idempotency-Replayed: true | Tested          |
| Same key with different message | 409 Conflict                       | Successful      |
| Invalid JSON                    | 400 Bad Request                    | Successful      |
| Empty name                      | 422 Unprocessable Entity           | Successful      |
| Message over 1000 characters    | 422 Unprocessable Entity           | Successful      |
| Missing Idempotency-Key         | 400 Bad Request                    | Successful      |

## Lab 7 Compatibility

- Lab 7 feedback page opened successfully.
- Existing feedback was displayed.
- New feedback submission worked.

## Limitations

- Idempotency keys are stored in a process-local Map.
- Keys are lost when the server restarts.
- A persistent idempotency store would be needed for production use.
