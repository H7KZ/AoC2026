import { performance } from "node:perf_hooks"

// bench("Part 1", () => part1(input), { runs: 100, budgetMs: 2000 })
// Runs fn repeatedly and returns { label, runs, min, median, mean, max, p95 } in ms.
// console.log inside fn prints only on the last run. print: false skips the summary line.
export function bench(label, fn, { runs = 100, budgetMs = 2000, warmup = 3, print = true } = {}) {
  const log = console.log
  const times = []
  const timed = () => {
    const start = performance.now()
    fn()
    const now = performance.now()
    times.push(now - start)
    return now
  }
  console.log = () => {}
  try {
    for (let i = 0; i < warmup; i++) fn()
    const end = performance.now() + budgetMs
    while (times.length < runs - 1 && timed() < end);
  } finally {
    console.log = log
  }
  timed() // last run, with its output
  const stats = summarize(label, times)
  if (print) {
    console.log(
      `${label}: median ${duration(stats.median)}, min ${duration(stats.min)}, ` +
        `p95 ${duration(stats.p95)}, max ${duration(stats.max)} (${stats.runs} runs)`,
    )
  }
  return stats
}

// table([bench(...), ...]): prints stats side by side.
export function table(stats) {
  console.table(
    stats.map(({ label, runs, ...ms }) => ({
      label,
      runs,
      ...Object.fromEntries(Object.entries(ms).map(([k, v]) => [k, duration(v)])),
    })),
  )
}

export function summarize(label, times) {
  const t = [...times].sort((a, b) => a - b)
  const n = t.length
  const at = (q) => t[Math.min(n - 1, Math.ceil(q * n) - 1)]
  return {
    label,
    runs: n,
    min: t[0],
    median: (t[(n - 1) >> 1] + t[n >> 1]) / 2,
    mean: t.reduce((a, b) => a + b, 0) / n,
    p95: at(0.95),
    max: t[n - 1],
  }
}

// 0.0123 -> "12.3 µs", 1.5 -> "1.50 ms", 2500 -> "2.50 s"
export function duration(ms) {
  if (ms >= 1000) return `${(ms / 1000).toFixed(2)} s`
  if (ms >= 1) return `${ms.toFixed(2)} ms`
  return `${(ms * 1000).toFixed(1)} µs`
}
