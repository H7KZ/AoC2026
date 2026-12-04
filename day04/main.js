// Advent of Code 2026 day 4

import { read } from "#lib/parse.js"
import { bench, table } from "#lib/bench.js"

const input = read(import.meta.dirname, "example.txt") // or "input.txt"

const colors = ['r', 'o', 'y', 'g', 'b', 'v']

part1(input)
part2(input)

// table([
//   bench("Part 1", () => part1(input)),
//   bench("Part 2", () => part2(input)),
// ])

function part1(input) {
  const barcodes = input.split("\n").map(line => line.split(""))

  let instructions = 0

  for (const barcode of barcodes) {

    let lowestInstructions = Infinity

    for (let i = 0; i < barcode.length; i++) {

      let pattern = barcode.slice(0, i + 1)

      let valid = true

      const chunks = Math.ceil(barcode.length / pattern.length)

      console.log("Checking pattern:", pattern.join(""), "against barcode:", barcode.join(""))

      // Checks patterns slice by slice until end
      for (let j = 1; j < chunks; j++) {
        const barcodeSlice = barcode.slice(j * pattern.length, j * pattern.length + pattern.length)

        const patternSlice = pattern.slice(0, barcodeSlice.length)

        console.log("Checking pattern slice:", patternSlice.join(""), "against barcode slice:", barcodeSlice.join(""))
        console.log("Pattern slice length:", patternSlice.length, "Barcode slice length:", barcodeSlice.length)
        console.log("Matching pattern slice:", patternSlice.join("") === barcodeSlice.join(""))

        for (let k = 0; k < patternSlice.length; k++) {
          const patternColor = patternSlice[k]
          const barcodeColor = barcodeSlice[k]

          if (patternColor == '?' && barcodeColor != '?') {
            pattern[k] = barcodeColor
            patternSlice[k] = barcodeColor
          } else if (patternColor != '?' && barcodeColor == '?') {
            // do nothing, pattern is already set
          } else if (patternColor != barcodeColor) {
            valid = false
            break
          }
        }

        console.log("Pattern after matching:", pattern.join(""))
        console.log("Barcode slice:", barcodeSlice.join(""), "Pattern slice:", patternSlice.join(""))
        console.log("Pattern valid after matching:", valid)
        
        if (patternSlice.join("") !== barcodeSlice.join("")) {
          valid = false
          break
        }
      }

      console.log("Pattern valid:", valid)

      if (valid) {
        console.log("Valid pattern found:", pattern.join(""))

        lowestInstructions = pattern.length
        break
      }
      
      // Check if the pattern is valid until the end + allowed cut off
      // if (pattern.join("").repeat(Math.ceil(barcode.length / pattern.length)).slice(0, barcode.length) === barcode.join("")) {
      //   lowestInstructions = pattern.length
      //   break
      // }

    }

    console.log("Lowest instructions for barcode", barcode.join(""), ":", lowestInstructions)

    instructions += lowestInstructions

  }

  console.log("Part 1:", instructions)
}

function part2(input) {
  console.log("Part 2:")
}
