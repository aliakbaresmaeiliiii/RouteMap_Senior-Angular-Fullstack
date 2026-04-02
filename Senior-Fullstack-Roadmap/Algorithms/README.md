# Algorithms

## Goal
Build the algorithmic thinking needed for interviews and for writing efficient production code.

## What to learn
- Complexity:
  - time/space Big-O
  - trade-offs based on constraints
- Core data structures:
  - arrays/strings, maps/sets, stacks/queues
  - heaps/priority queues
  - graphs and traversals
- Common techniques:
  - two pointers, sliding window
  - BFS/DFS
  - sorting and searching
  - dynamic programming (DP)
  - greedy approaches (when provable)
  - hashing for fast lookups

## Senior best practices checklist
- Start with a brute-force solution, then optimize with constraints in mind.
- Always validate edge cases (empty inputs, duplicates, large N, overflow considerations).
- Write small tests as you go (even without a formal test framework).
- Prefer clear correctness over cleverness—then optimize intentionally.

## Practice ideas
- Build a “problem set” approach:
  - 10 problems for data structures
  - 10 problems for techniques (sliding window, BFS/DFS, DP)
  - 5 problems focused on optimizing a known brute-force idea
- After each problem, write:
  - the complexity
  - what technique was used
  - common pitfalls to remember next time

## Starter code
- `algorithm-practice.example.ts` includes clear implementations for binary search, two-sum, and BFS shortest path.

Run it:
- `cd Algorithms`
- `npm install`
- `npm run demo`

## Definition of done
- You can solve a new problem by identifying the right technique and justifying the complexity.

