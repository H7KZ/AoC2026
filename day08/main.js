// Advent of Code 2026 day 8

import { read } from "#lib/parse.js"
import { bench, table } from "#lib/bench.js"

const input = read(import.meta.dirname, "example.txt") // or "input.txt"

part1(input)
part2(input)

// table([
//   bench("Part 1", () => part1(input)),
//   bench("Part 2", () => part2(input)),
// ])

function part1(input) {
  const seed = input.split("\n")[0].split(":")[1].trim()
  const start = Number(input.split("\n")[1].split(":")[1].trim())
  const length = Number(input.split("\n")[2].split(":")[1].trim())

  let password = seed

  for (let i = 0; i < start; i++) {
    const repeated = password.slice(i, i + i + 1)

    password += Array.from(repeated).reverse().join("")

    if (password.length > start + length) {
      password = password.slice(start - 1, start + length - 1)
      break
    }
  }

  console.log("Part 1:", password)
}

function part2(input) {
  const seed = input.split("\n")[0].split(":")[1].trim()
  const start = Number(input.split("\n")[1].split(":")[1].trim()) + 100_000_000_000_000
  const length = Number(input.split("\n")[2].split(":")[1].trim())

  let password = seed

  for (let i = 0; i < start; i++) {
    const repeated = password.slice(i, i + i + 1)

    password += Array.from(repeated).reverse().join("")
    
    if (password.length > start + length) {
      password = password.slice(start - 1, start + length - 1)
      break
    }
  }

  console.log("Part 2:", password)
}
