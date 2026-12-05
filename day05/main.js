// Advent of Code 2026 day 5

import { read } from "#lib/parse.js"
import { bench, table } from "#lib/bench.js"

const input = read(import.meta.dirname, "input.txt") // or "input.txt"

const Operations = {
  NUMBER: Symbol("NUMBER"),
  MULTIPLY: Symbol("MULTIPLY"),
  DIVIDE: Symbol("DIVIDE"),
  REPLACE: Symbol("REPLACE"),
  OCTAL: Symbol("OCTAL"),
  BKSP: Symbol("BKSP")
}

table([
  bench("Part 1", () => part1(input)),
  bench("Part 2", () => part2(input)),
])

function part1(input) {
  const buttons = input.split(" ").map(parseButton)

  let knownNumbers = new Set()

  // variations with repetition n=buttons.length, r=3
  const variations = []
  for (let i = 0; i < buttons.length; i++) {
    for (let j = 0; j < buttons.length; j++) {
      for (let k = 0; k < buttons.length; k++) {
        let number = 0

        for (const button of [buttons[i], buttons[j], buttons[k]]) {
          number = microwave(number, button)
        }
        
        knownNumbers.add(number)
      }
    }
  }

  const sum = Array.from(knownNumbers).reduce((acc, curr) => acc + curr, 0)

  console.log("Part 1:", sum)
}

function part2(input) {
  const buttons = input.split(" ").map(parseButton)

  const visitedNumbers = [0]

  while (true) {
    const lastLength = visitedNumbers.length

    for (const visited of visitedNumbers) {
      for (const button of buttons) {
        const newNumber = microwave(visited, button)

        if (newNumber >= 10_000) continue

        if (!visitedNumbers.includes(newNumber)) {
          visitedNumbers.push(newNumber)
        }
      }
    }

    if (visitedNumbers.length === lastLength) break
  }

  const sum = visitedNumbers.reduce((acc, curr) => acc + curr, 0)

  console.log("Part 2:", sum)
}

function microwave(number, button) {
  switch (button.operation) {
    case Operations.NUMBER:
      return Number(`${number}${button.values[0]}`)
    case Operations.MULTIPLY:
      return number * button.values[0]
    case Operations.DIVIDE:
      return Math.floor(number / button.values[0])
    case Operations.REPLACE:
      return Number(String(number).replaceAll(button.values[0], button.values[1]))
    case Operations.OCTAL:
      return parseInt(number.toString(8), 10)
    case Operations.BKSP: {
      if (number < 10) return 0
      return Number(String(number).slice(0, -1))
    }
  }
}

function parseButton(button) {
  let operation = null

  switch (button.replace(/[\[\]0-9]/g, "")) {
    case "": 
      operation = Operations.NUMBER
      break
    case "*": 
      operation = Operations.MULTIPLY
      break
    case "/": 
      operation = Operations.DIVIDE
      break
    case "->": 
      operation = Operations.REPLACE
      break
    case "oct": 
      operation = Operations.OCTAL
      break
    case "bksp": 
      operation = Operations.BKSP
      break
  }

  return {
    operation,
    values: (button.match(/\d+/g) || []).map(Number)
  }
}
