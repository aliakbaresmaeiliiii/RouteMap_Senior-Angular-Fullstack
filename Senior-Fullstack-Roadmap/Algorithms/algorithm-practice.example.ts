/**
 * Algorithm practice examples with clear, correct implementations.
 * Run: `cd Algorithms && npm install && npm run demo`
 */

function binarySearch(sortedArr: number[], target: number): number {
  // Returns index or -1.
  let lo = 0;
  let hi = sortedArr.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (sortedArr[mid] === target) return mid;
    if (sortedArr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

function twoSum(nums: number[], target: number): [number, number] | null {
  // Returns [i, j] or null. Average O(n).
  const seen = new Map<number, number>(); // value -> index
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need)!, i];
    seen.set(nums[i], i);
  }
  return null;
}

function bfsShortestPath<T extends string>(
  graph: Record<T, T[]>,
  start: T,
  goal: T,
): T[] | null {
  // Returns path array (including start/goal) or null.
  if (start === goal) return [start];

  const queue: T[] = [start];
  const visited = new Set<T>([start]);
  const prev = new Map<T, T>(); // node -> previous node

  while (queue.length > 0) {
    const node = queue.shift()!;
    for (const next of graph[node] || []) {
      if (visited.has(next)) continue;
      visited.add(next);
      prev.set(next, node);
      if (next === goal) {
        // Reconstruct path.
        const path: T[] = [goal];
        let cur = goal;
        while (cur !== start) {
          const p = prev.get(cur);
          if (!p) return null;
          cur = p;
          path.push(cur);
        }
        path.reverse();
        return path;
      }
      queue.push(next);
    }
  }
  return null;
}

// -------- demo --------
console.log("binarySearch:", binarySearch([1, 3, 4, 6, 9], 6)); // 3
console.log("twoSum:", twoSum([2, 7, 11, 15], 9)); // [0,1]

const graph = {
  A: ["B", "C"],
  B: ["D"],
  C: ["D", "E"],
  D: ["F"],
  E: ["F"],
  F: [],
} as const satisfies Record<string, readonly string[]>;

console.log("bfsShortestPath:", bfsShortestPath(graph as any, "A", "F")); // one valid shortest path

