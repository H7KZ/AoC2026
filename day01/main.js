// Advent of Code 2026 day 1

import { read, lines } from "#lib/parse.js"
import { bench, table } from "#lib/bench.js"

const input = read(import.meta.dirname, "input.txt") // or "input.txt"

table([
  bench("Part 1", () => part1(input)),
  bench("Part 2", () => part2(input)),
])

function part1(input) {
  const numbers = lines(input)
    .filter((line) => line !== "")
    .map(Number)

  let top = {}

  for (const n of numbers) {
    if (n in top) {
      top[n]++
    } else {
      top[n] = 1
    }
  }

  const sorted = Object.entries(top)
    .sort((a, b) => b[1] - a[1])
    .map(([n, count]) => ({ n: Number(n), count }))
    .slice(0, 3)
    .map(({ n, count }) => n)

  console.log(`Part 1: ${sorted.reduce((a, b) => a * b, 1)}`)
}

function part2(input) {
  const numbers = lines(input)
    .filter((line) => line !== "")
    .map(Number)

  let top = {}
  
  for (const n of numbers) {
    if (n in top) {
      top[n]++
    } else {
      top[n] = 1
    }
  }

  const sorted = Object.entries(top)
    .sort((a, b) => a[1] - b[1])
    .map(([n, count]) => ({ n: Number(n), count }))
    .slice(0, 3)
    .map(({ n, count }) => n)

  console.log(`Part 2: ${sorted.reduce((a, b) => a * b, 1)}`)
}
