import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url))

function main() {
    const treeMap = readFile()
    const solution = numberOfSquars(treeMap)
    console.log(solution)
}

function readFile() {
    const localInputPath = path.resolve("input.txt")
    const inputPath = fs.existsSync(localInputPath)
        ? localInputPath
        : path.join(scriptDirectory, "input.txt")

    const lines = fs.readFileSync(inputPath, "utf8").split(/\r\n|\n|\r/)
    if (lines.at(-1) === "") {
        lines.pop()
    }
    return lines.map((line) => Array.from(line))
}

function numberOfSquars(treeMap) {
    return analyseTreeMapForSquares(treeMap)
}

function analyseTreeMapForSquares(treeMap) {
    let counter = 0
    for (let rowIndex = 0; rowIndex < treeMap.length; rowIndex++) {
        for (let columnIndex = 0; columnIndex < treeMap[rowIndex].length; columnIndex++) {
            if (treeMap[rowIndex][columnIndex] === "#") {
                const upperLeftCornerTree = { x: rowIndex, y: columnIndex }
                for (let upperRightColumn = columnIndex + 1; upperRightColumn < treeMap[rowIndex].length; upperRightColumn++) {
                    if (treeMap[rowIndex][upperRightColumn] === "#") {
                        const upperRightCornerTree = { x: rowIndex, y: upperRightColumn }
                        if (isSquareFormation(treeMap, upperLeftCornerTree, upperRightCornerTree)) {
                            counter++
                        }
                    }
                }
            }
        }
    }
    return counter
}

function isSquareFormation(treeMap, upperLeftCornerTree, upperRightCornerTree) {
    const upperHorizontalDistance = upperRightCornerTree.y - upperLeftCornerTree.y
    const bottomRowIndex = upperLeftCornerTree.x + upperHorizontalDistance
    const bottomRow = treeMap[bottomRowIndex]

    return bottomRow !== undefined
        && bottomRow[upperLeftCornerTree.y] === "#"
        && bottomRow[upperRightCornerTree.y] === "#"
}

main();
