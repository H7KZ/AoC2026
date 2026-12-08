// Advent of Code 2026 day 7

import { read } from "#lib/parse.js"
import { bench, table } from "#lib/bench.js"

const input = read(import.meta.dirname, "input.txt") // or "input.txt"

const Instructions = {
  AT: Symbol("at"),
  BETWEEN: Symbol("between"),
  FROM: Symbol("from"),
}

part1(input)
part2(input)

// table([
//   bench("Part 1", () => part1(input)),
//   bench("Part 2", () => part2(input)),
// ])

function part1(input) {
  const instructions = input.split("\n").map(parseInstruction)

  const roots = instructions.filter(i => i.type === Instructions.AT)

  let tree = {}
  for (const root of roots) {
    tree[root.location] = {
      x: root.x,
      y: root.y,
    }
  }

  while (true) {
    const locationsToVisit = instructions
      .filter(i => 
        (
          (i.type === Instructions.BETWEEN && tree[i.from] && tree[i.to]) ||
          (i.type === Instructions.FROM && tree[i.from])
        ) && !tree[i.location]
      )

    if (locationsToVisit.length === 0) break

    for (const location of locationsToVisit) {
      if (location.type === Instructions.AT) {
        tree[location.location] = {
          x: location.x,
          y: location.y,
        }
      } else if (location.type === Instructions.BETWEEN) {
        const from = tree[location.from]
        const to = tree[location.to]

        if (from && to) {
          tree[location.location] = {
            x: Math.floor((from.x + to.x) / 2),
            y: Math.floor((from.y + to.y) / 2),
          }
        }
      } else if (location.type === Instructions.FROM) {
        const from = tree[location.from]

        if (from) {
          tree[location.location] = {
            x: from.x + location.difference.x,
            y: from.y + location.difference.y,
          }
        }
      }
    }
  }

  console.log("Part 1:", tree['SHOVEL'].x, tree['SHOVEL'].y)
}

function part2(input) {
  const instructions = input.split("\n").map(parseInstruction)

  const roots = instructions.filter(i => i.type === Instructions.AT)

  let tree = {}
  for (const root of roots) {
    tree[root.location] = {
      x: root.x,
      y: root.y,
    }
  }

  while (true) {
    const locationsToVisit = instructions
      .filter(i => 
        (
          (i.type === Instructions.BETWEEN && tree[i.from] && tree[i.to]) ||
          (i.type === Instructions.FROM && tree[i.from])
        ) && !tree[i.location]
      )

    if (locationsToVisit.length === 0) break

    for (const location of locationsToVisit) {
      if (location.type === Instructions.AT) {
        tree[location.location] = {
          x: location.x,
          y: location.y,
        }
      } else if (location.type === Instructions.BETWEEN) {
        const from = tree[location.from]
        const to = tree[location.to]

        if (from && to) {
          tree[location.location] = {
            x: Math.floor((from.x + to.x) / 2),
            y: Math.floor((from.y + to.y) / 2),
          }
        }
      } else if (location.type === Instructions.FROM) {
        const from = tree[location.from]

        if (from) {
          tree[location.location] = {
            x: from.x + location.difference.x,
            y: from.y + location.difference.y,
          }
        }
      }
    }
  }

  // ... TODO

  console.log("Part 2:")
}

function parseInstruction(line) {
  const commands = line.split(" ")

  const location = commands[0]

  switch (commands[2]) {
    case "at": {
      return {
        type: Instructions.AT,
        location,
        x: parseInt(commands[3].split(",")[0]),
        y: parseInt(commands[3].split(",")[1]),
      }
    }
    case "between": {
      return {
        type: Instructions.BETWEEN,
        location,
        from: commands[3], // the first location
        to: commands[5] // the second location
      }
    }
    default: {
      return {
        type: Instructions.FROM,
        location,
        from: commands[4], // the location to move from
        difference: {
          x: parseInt(commands[2].split(",")[0]),
          y: parseInt(commands[2].split(",")[1]),
        }
      }
    }
  }
}
