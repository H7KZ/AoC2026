// Advent of Code 2026 day 2

import { read } from "#lib/parse.js"
import { bench, table } from "#lib/bench.js"

const input = read(import.meta.dirname, "input.txt") // or "input.txt"

const colors = ['r', 'o', 'y', 'g', 'b', 'v']
const colorsSortedByMostStepsBetween = ['r', 'v', 'b', 'g', 'y', 'o']

table([
  bench("Part 1", () => part1(input)),
  bench("Part 2", () => part2(input)),
])

function part1(input) {
  const program = input.split('').filter(c => colors.includes(c))

  let distance = 0
  let index = 0

  for (let i = 0; i < program.length; i++) {
    distance += getSteps(program[i], index)
    index = colors.indexOf(program[i])
  }

  console.log(`Part 1: ${distance}`)
}

function part2(input) {
  const program = input
    .split('')
    .filter(c => colors.includes(c))
    .sort((a, b) => colorsSortedByMostStepsBetween.indexOf(a) - colorsSortedByMostStepsBetween.indexOf(b))
  
  let distance = 0
  let index = 0

  for (let i = 0; i < program.length; i++) {
    distance += getSteps(program[i], index)
    index = colors.indexOf(program[i])
  }

  console.log(`Part 2: ${distance}`)
}

function getSteps(instruction, index) {
  let steps = 0
  
  for (let c = index + 1; c <= colors.length; c++) {
    steps++
    if (c === colors.length) c = 0
    if (instruction === colors[c]) break
  }

  return steps
}
