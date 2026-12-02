// Advent of Code 2026 day 2

import { read, lines } from "#lib/parse.js"

const input = read(import.meta.dirname, "input.txt") // or "input.txt"

part1(input)
part2(input)

function part1(input) {
  const colors = ['r', 'o', 'y', 'g', 'b', 'v']

  const program = input.split('').filter(c => colors.includes(c))

  let distance = 0
  let index = 0

  for (let i = 0; i < program.length; i++) {
    const instruction = program[i]

    let steps = 0
    
    for (let c = index + 1; c <= colors.length; c++) {
      steps++

      if (c === colors.length) c = 0

      if (instruction === colors[c]) {
        distance += steps
        index = c
        break
      }
    }
  }

  console.log(`Part 1: ${distance}`)
}

function part2(input) {
  const colors = ['r', 'o', 'y', 'g', 'b', 'v']

  const program = input.split('').filter(c => colors.includes(c))

  let distance = 0
  let index = 0

  let rearranged = ''

  for (let i = 0; i < program.length; i++) {
    const instruction = program[i]

    let steps = 0
    
    for (let j = index + 1; j <= colors.length; j++) {
      steps++

      if (j === colors.length) j = 0

      if (instruction === colors[j]) {
        distance += steps
        index = j
        break
      }
    }
  }

  console.log(`Part 2: ${rearranged}`)

  part1(rearranged)
}
