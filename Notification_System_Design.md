# Stage 1 — Priority Inbox Design

## Approach
- Fetch all notifications from the API
- Assign a weight per type: Placement=3, Result=2, Event=1
- Combine type weight and recency (timestamp) into a single score
- Sort by score descending and slice top N

## Handling New Notifications Efficiently
- Instead of re-sorting all notifications every time, use a **Min-Heap** of size N
- When a new notification arrives, compute its score
- If score > heap's minimum, replace it and re-heapify
- This keeps the top-N updated in O(log N) time instead of O(M log M)

## Why this works
- Type weight is multiplied by a large constant so it always dominates recency
- Within the same type, newer notifications rank higher