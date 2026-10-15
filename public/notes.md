# Event Loop — Prediction and Explanation

## Prediction

I predict that the output will appear in this order:

1. Start
2. End
3. Promise
4. Timeout

## Actual Output

```text
1. Start
4. End
3. Promise
2. Timeout
```

## Explanation

JavaScript executes synchronous code first. Therefore, "Start" and "End" are printed first.

The Promise callback is placed in the microtask queue. After synchronous code finishes, JavaScript processes the microtask queue.

The setTimeout callback runs as a timer task after the microtasks have been processed.

Therefore, the final output order is Start, End, Promise, and Timeout.
