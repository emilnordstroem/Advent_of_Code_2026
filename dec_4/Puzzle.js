import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url))

function main() {
    // part 1
    // const damagedBarcodes = readFile()
    // const solution = lowestCostToRestoreBarcodes(damagedBarcodes)

    //part 2
    const damagedBarcode = readFileAsOneLine()
    const solution = lowestCostToRestoreBarcode(damagedBarcode)
    
    console.log(solution)
}

// part 1
function readFile() {
    const localInputPath = path.resolve("input.txt")
    const inputPath = fs.existsSync(localInputPath)
        ? localInputPath
        : path.join(scriptDirectory, "input.txt")

    const lines = fs.readFileSync(inputPath, "utf8").split(/\r\n|\n|\r/)
    if (lines.at(-1) === "") {
        lines.pop()
    }
    return lines
}

function lowestCostToRestoreBarcodes(damagedBarcodes) {
    return damagedBarcodes.reduce((totalCost, currentBarcode) => totalCost + shortestPatternLength(currentBarcode), 0)
}

// part 2
function readFileAsOneLine() {
    return readFile().join("")
}


function lowestCostToRestoreBarcode (damagedBarcode) {
    return shortestPatternLength(damagedBarcode)
}

//============================================================================//

function shortestPatternLength(domagedBarcode) {
    for (let length = 1; length <= domagedBarcode.length; length++) {
        if (patternLengthWorks(domagedBarcode, length)) {
            return length
        }
    }
    return 1
}

function patternLengthWorks(domagedBarcode, length) {
    const slots = new Array(length).fill("?")

    for (let index = 0; index < domagedBarcode.length; index++) {
        const color = domagedBarcode[index]
        const slotIndex = index % length
        if (color == "?") {
            continue
        }
        if (slots[slotIndex] == "?") {
            slots[slotIndex] = color
        }
        if (color !== slots[slotIndex]) {
            return false
        }
    }

    return true
}

main();
