// Advent of Code 2026 day 4

import { read } from "#lib/parse.js"
import { bench, table } from "#lib/bench.js"

const input = read(import.meta.dirname, "input.txt") // or "input.txt"

table([
  bench("Part 1", () => part1(input)),
  bench("Part 2", () => part2(input)),
])

function part1(input) {
  const barcodes = input.split("\n").map(line => line.split(""))

  let instructions = 0

  for (const barcode of barcodes) {

    let lowestInstructions = Infinity

    for (let i = 0; i < barcode.length; i++) {

      let pattern = barcode.slice(0, i + 1)

      let valid = true

      const chunks = Math.ceil(barcode.length / pattern.length)

      for (let j = 1; j < chunks; j++) {
        const barcodeSlice = barcode.slice(j * pattern.length, j * pattern.length + pattern.length)

        const patternSlice = pattern.slice(0, barcodeSlice.length)

        for (let k = 0; k < patternSlice.length; k++) {
          const patternColor = patternSlice[k]
          const barcodeColor = barcodeSlice[k]

          if (patternColor == '?' && barcodeColor != '?') {
            pattern[k] = barcodeColor
            patternSlice[k] = barcodeColor
          }
          else if (patternColor != '?' && barcodeColor == '?') {
            barcodeSlice[k] = patternColor
          }
        }
        
        if (patternSlice.join("") !== barcodeSlice.join("")) {
          valid = false
          break
        }
      }

      if (valid) {
        lowestInstructions = pattern.length
        break
      }

    }

    instructions += lowestInstructions

  }

  console.log("Part 1:", instructions)
}

function part2(input) {
  const barcode = input.split("\n").join("").split("")

  let instructions = 0

  for (let i = 0; i < barcode.length; i++) {

    let pattern = barcode.slice(0, i + 1)

    let valid = true

    const chunks = Math.ceil(barcode.length / pattern.length)

    for (let j = 1; j < chunks; j++) {
      const barcodeSlice = barcode.slice(j * pattern.length, j * pattern.length + pattern.length)

      const patternSlice = pattern.slice(0, barcodeSlice.length)

      for (let k = 0; k < patternSlice.length; k++) {
        const patternColor = patternSlice[k]
        const barcodeColor = barcodeSlice[k]

        if (patternColor == '?' && barcodeColor != '?') {
          pattern[k] = barcodeColor
          patternSlice[k] = barcodeColor
        }
        else if (patternColor != '?' && barcodeColor == '?') {
          barcodeSlice[k] = patternColor
        }
      }
      
      if (patternSlice.join("") !== barcodeSlice.join("")) {
        valid = false
        break
      }
    }

    if (valid) {
      instructions = pattern.length
      break
    }

  }

  console.log("Part 2:", instructions)
}
