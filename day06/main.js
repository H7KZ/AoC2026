// Advent of Code 2026 day 6

import { read } from "#lib/parse.js"
import { bench, table } from "#lib/bench.js"

const input = read(import.meta.dirname, "input.txt") // or "input.txt"

part1(input)
part2(input)

// table([
//   bench("Part 1", () => part1(input)),
//   bench("Part 2", () => part2(input)),
// ])

function part1(input) {
  const instructions = input
    .split("\n")
    .map(
      (line) => line.trim().split("-").map(
        (num) => num.trim().split(",").map(Number)
      )
    ).map(([from, to]) => [from[0], to])

  const graph = new Map()

  for (const [from, to] of instructions) {
    if (!graph.has(from)) graph.set(from, [])
    
    for (const t of to) {
      if (!graph.has(t)) graph.set(t, [])

      graph.get(from).push(t)
      graph.get(t).push(from)
    }
  }

  let visited = new Set()
  
  let edges = [...graph.entries()].filter(([_, neighbors]) => neighbors.length === 2).map(([node]) => node)

  while(true) {
    const newEdges = []

    for (const edge of edges) {
      if (visited.has(edge)) continue
      visited.add(edge)

      for (const neighbor of graph.get(edge)) {
        if (!visited.has(neighbor)) {
          newEdges.push(neighbor)
        }
      }
    }

    if (newEdges.length === 0) break
    edges = newEdges
  }

  console.log("Part 1:", edges.at(-1))
}

function part2(input) {
  const position1 = [47, 30]
  const position2 = [29, 59]
  const position3 = [56, 35]

  const instructions = input
    .split("\n")
    .map(
      (line) => line.trim().split("-").map(
        (num) => num.trim().split(",").map(Number)
      )
    ).map(([from, to]) => [from[0], to])

  const graph = new Map()

  for (const [from, to] of instructions) {
    if (!graph.has(from)) graph.set(from, [])
    
    for (const t of to) {
      if (!graph.has(t)) graph.set(t, [])

      graph.get(from).push(t)
      graph.get(t).push(from)
    }
  }

  let visited = new Set()
  
  let edges = [...graph.entries()].filter(([_, neighbors]) => neighbors.length === 2).map(([node]) => node)

  while(true) {
    const newEdges = []

    for (const edge of edges) {
      if (visited.has(edge)) continue
      visited.add(edge)

      for (const neighbor of graph.get(edge)) {
        if (!visited.has(neighbor)) {
          newEdges.push(neighbor)
        }
      }
    }

    if (newEdges.length === 0) break
    edges = newEdges
  }

  console.log("Part 2:")
}
