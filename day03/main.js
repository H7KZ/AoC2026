// Advent of Code 2026 day 3

import { read } from "#lib/parse.js"
import { bench, table } from "#lib/bench.js"

const input = read(import.meta.dirname, "input.txt") // or "input.txt"

table([
  bench("Part 1", () => part1(input)),
  bench("Part 2", () => part2(input)),
])

function part1(input) {
  const map = input.split('\n').map(line => line.split(''))

  let squares = 0

  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[y].length; x++) {

      if (!isTree(map[y][x])) continue

      for (let size = 2; size <= Math.min(map.length - y, map[y].length - x); size++) {
        if (isTree(map[y + size - 1][x]) && isTree(map[y][x + size - 1]) && isTree(map[y + size - 1][x + size - 1])) {
          squares++
        }
      }

    }
  }

  console.log("Part 1:", squares)
}

function part2(input) {
  const map = input.split('\n').map(line => line.split(''))

  let squares = 0

  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[y].length; x++) {

      if (!isTree(map[y][x])) continue

      // Normal rotated squared
      for (let size = 2; size <= Math.min(map.length - y, map[y].length - x); size++) {
        if (isTree(map[y + size - 1][x]) && isTree(map[y][x + size - 1]) && isTree(map[y + size - 1][x + size - 1])) {
          squares++
        }
        
      }
      

      // Diagonal rotated squared
      for (let sy = y + 1; sy < map.length; sy++) {
        for (let sx = x + 1; sx < map[sy].length; sx++) {
          
          if (!isTree(map[sy][sx])) continue

          const offsetY = sy - y
          const offsetX = sx - x

          if (y + offsetX >= map.length || x - offsetY < 0 || sy + offsetX >= map.length || sx - offsetY < 0) continue

          if (isTree(map[y + offsetX][x - offsetY]) && isTree(map[sy + offsetX][sx - offsetY])) {
            squares++
          }

        }
      }
      
    }
  }

  console.log("Part 2:", squares)
}

function isTree(position) {
  return position === '#'
}
