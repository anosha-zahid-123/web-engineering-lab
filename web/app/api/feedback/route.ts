import { getApiFeedback, saveApiFeedback } from "@/lib/api-feedback";

const idempotencyStore = new Map<
  string,
  {
    name: string;
    message: string;
    item: {
      id: number;
      name: string;
      message: string;
    };
  }
>();

function errorResponse(code: string, message: string, status: number) {
  return Response.json(
    {
      error: {
        code,
        message,
      },
    },
    { status },
  );
}

// GET: Read feedback with offset or cursor pagination
export async function GET(request: Request) {
  const url = new URL(request.url);

  const limitParam = url.searchParams.get("limit");
  const offsetParam = url.searchParams.get("offset");
  const afterParam = url.searchParams.get("after");

  const limit = limitParam === null ? 10 : Number(limitParam);
  const offset = offsetParam === null ? 0 : Number(offsetParam);

  if (limitParam !== null && !/^\d+$/.test(limitParam)) {
    return errorResponse("INVALID_QUERY", "Limit must be a whole number.", 400);
  }

  if (offsetParam !== null && !/^\d+$/.test(offsetParam)) {
    return errorResponse(
      "INVALID_QUERY",
      "Offset must be a non-negative whole number.",
      400,
    );
  }

  if (!Number.isInteger(limit) || limit < 1 || limit > 50) {
    return errorResponse(
      "INVALID_QUERY",
      "Limit must be between 1 and 50.",
      400,
    );
  }

  if (!Number.isInteger(offset) || offset < 0) {
    return errorResponse(
      "INVALID_QUERY",
      "Offset must be a non-negative whole number.",
      400,
    );
  }

  if (afterParam !== null && offsetParam !== null) {
    return errorResponse(
      "INVALID_QUERY",
      "Use either after or offset, not both.",
      400,
    );
  }

  const allFeedback = await getApiFeedback();

  // Cursor pagination
  if (afterParam !== null) {
    if (!/^[1-9]\d*$/.test(afterParam)) {
      return errorResponse(
        "INVALID_QUERY",
        "After must be a positive integer.",
        400,
      );
    }

    const after = Number(afterParam);

    if (!Number.isSafeInteger(after)) {
      return errorResponse(
        "INVALID_QUERY",
        "After must be a valid positive integer.",
        400,
      );
    }

    const filtered = allFeedback
      .filter((item) => item.id > after)
      .sort((a, b) => a.id - b.id);

    const data = filtered.slice(0, limit);
    const hasMore = filtered.length > limit;

    return Response.json({
      data,
      page: {
        limit,
        hasMore,
        nextCursor: hasMore ? data[data.length - 1].id : null,
      },
    });
  }

  // Offset pagination: newest feedback first
  const newestFirst = [...allFeedback].sort((a, b) => b.id - a.id);

  const data = newestFirst.slice(offset, offset + limit);

  return Response.json({
    data,
    page: {
      limit,
      offset,
      hasMore: offset + data.length < newestFirst.length,
    },
  });
}

// POST: Create feedback with validation and idempotency
export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return errorResponse(
      "INVALID_JSON",
      "Request body must contain valid JSON.",
      400,
    );
  }

  const key = request.headers.get("Idempotency-Key");

  if (!key || !/^[\x21-\x7E]{1,100}$/.test(key)) {
    return errorResponse(
      "INVALID_IDEMPOTENCY_KEY",
      "A valid Idempotency-Key is required.",
      400,
    );
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return errorResponse(
      "VALIDATION_ERROR",
      "Request body must be a JSON object.",
      422,
    );
  }

  const input = body as {
    name?: unknown;
    message?: unknown;
  };

  if (typeof input.name !== "string") {
    return errorResponse("VALIDATION_ERROR", "Name is required.", 422);
  }

  if (typeof input.message !== "string") {
    return errorResponse("VALIDATION_ERROR", "Message is required.", 422);
  }

  const name = input.name.trim();
  const message = input.message.trim();

  if (!name) {
    return errorResponse("VALIDATION_ERROR", "Name is required.", 422);
  }

  if (name.length > 80) {
    return errorResponse(
      "VALIDATION_ERROR",
      "Name must not exceed 80 characters.",
      422,
    );
  }

  if (!message) {
    return errorResponse("VALIDATION_ERROR", "Message is required.", 422);
  }

  if (message.length > 1000) {
    return errorResponse(
      "VALIDATION_ERROR",
      "Message must not exceed 1000 characters.",
      422,
    );
  }

  // Check whether this key was already used
  const previous = idempotencyStore.get(key);

  if (previous) {
    if (previous.name !== name || previous.message !== message) {
      return errorResponse(
        "IDEMPOTENCY_CONFLICT",
        "This key was already used with different data.",
        409,
      );
    }

    return Response.json(previous.item, {
      status: 200,
      headers: {
        "Idempotency-Replayed": "true",
      },
    });
  }

  // Create a new feedback item
  const allFeedback = await getApiFeedback();

  const newId =
    allFeedback.length === 0
      ? 1
      : Math.max(...allFeedback.map((item) => item.id)) + 1;

  const newItem = {
    id: newId,
    name,
    message,
  };

  await saveApiFeedback(newItem);

  idempotencyStore.set(key, {
    name,
    message,
    item: newItem,
  });

  return Response.json(newItem, {
    status: 201,
  });
}
