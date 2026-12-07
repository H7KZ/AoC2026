// Advent of Code 2026 day 6

import { read } from "#lib/parse.js"
import { bench, table } from "#lib/bench.js"

const input = read(import.meta.dirname, "input.txt") // or "input.txt"

const position1 = [47, 30]
const position2 = [29, 59]
const position3 = [56, 35]

const lightID = 2026

table([
  bench("Part 1", () => part1(input)),
  bench("Part 2", () => part2(input)),
])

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

  const createEdgeRow = (startEdge, directionEdge) => {
    let currentEdge = startEdge
    let direction = directionEdge
    let visited = new Set([startEdge])
    let row = [currentEdge]
    
    while (true) {
      const neighbors = graph.get(currentEdge).filter(neighbor => !visited.has(neighbor)).filter(n => direction === null || n === direction)

      const checkEdge = (numOfNeighbors) => neighbors.find(neighbor => graph.get(neighbor).length === numOfNeighbors)

      if (checkEdge(2)) {
        visited.add(checkEdge(2))
        row.push(checkEdge(2))
        break
      }

      const nextEdge = checkEdge(3)
      if (!nextEdge || visited.has(nextEdge)) break

      visited.add(nextEdge)
      row.push(nextEdge)

      direction = null
      currentEdge = nextEdge
    }
    
    return row
  }

  const edges = [...graph.entries()].filter(([_, neighbors]) => neighbors.length === 2).map(([node]) => node)

  let lightIDPosition = null

  for (const edge of edges) {
    const neighboringEdges = graph.get(edge).filter(neighbor => graph.get(neighbor).length === 3)
    let lastRow = createEdgeRow(edge, neighboringEdges[1])

    let visited = new Set(lastRow)
    let rows = [lastRow]

    while (lastRow.length > 0) {
      const nextRow = []

      for (const edge of lastRow) {
        for (const neighbor of graph.get(edge)) {
          if (!visited.has(neighbor)) {
            nextRow.push(neighbor)
            visited.add(neighbor)
          }
        }
      }

      if (nextRow.length === 0) break
      rows.push(nextRow)
      lastRow = nextRow
    }

    // console.log("Rows of edges:")
    // for (const row of rows.reverse()) {
    //   for (const edge of row) {
    //     process.stdout.write(edge.toString().padStart(5, " "))
    //   }
    //   console.log()
    // }

    const findCoordinatesForEdge = (edge) => {
      for (let y = 0; y < rows.length; y++) {
        const x = rows[y].indexOf(edge)
        if (x !== -1) {
          return [x, y]
        }
      }
      return null
    }

    const coordsForPosition1 = findCoordinatesForEdge(1)
    const coordsForPosition2 = findCoordinatesForEdge(2)
    const coordsForPosition3 = findCoordinatesForEdge(3)

    const coordsForLightID = findCoordinatesForEdge(lightID)

    const startingRealCoordinatesForTheEntireGrid = [position1[0] - coordsForPosition1[0], position1[1] - coordsForPosition1[1]]

    if (position1[0] - coordsForPosition1[0] === position2[0] - coordsForPosition2[0] &&
        position1[1] - coordsForPosition1[1] === position2[1] - coordsForPosition2[1] &&
        position1[0] - coordsForPosition1[0] === position3[0] - coordsForPosition3[0] &&
        position1[1] - coordsForPosition1[1] === position3[1] - coordsForPosition3[1]) {
      lightIDPosition = [startingRealCoordinatesForTheEntireGrid[0] + coordsForLightID[0], startingRealCoordinatesForTheEntireGrid[1] + coordsForLightID[1]]
      break
    }
  }

  console.log("Part 2:", lightIDPosition)
}
