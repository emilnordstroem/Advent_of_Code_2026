import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url))

function readInput(): string[] {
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

interface Instruction {
    location: string,
    atLocation: {
        x: number,
        y: number
    } | undefined,
    fromLocation: {
        location: string,
        x_off: number,
        y_off: number
    } | undefined,
    betweenLocations: {
        fromLocation: string,
        toLocation: string
    } | undefined
}

interface Coordinate {
    x: number,
    y: number
}

function convertInput(input: string[]): Instruction[] {
    return input.map((instruction): Instruction => {
        const atMatch = instruction.match(/^(.+) is at ([+-]?\d+),([+-]?\d+)$/)
        if (atMatch) {
            return {
                location: atMatch[1]!,
                atLocation: {
                    x: Number(atMatch[2]!),
                    y: Number(atMatch[3]!)
                },
                fromLocation: undefined,
                betweenLocations: undefined
            }
        }

        const fromMatch = instruction.match(/^(.+) is ([+-]?\d+),([+-]?\d+) from (.+)$/)
        if (fromMatch) {
            return {
                location: fromMatch[1]!,
                atLocation: undefined,
                fromLocation: {
                    location: fromMatch[4]!,
                    x_off: Number(fromMatch[2]!),
                    y_off: Number(fromMatch[3]!)
                },
                betweenLocations: undefined
            }
        }

        const betweenMatch = instruction.match(/^(.+) is between (.+) and (.+)$/)
        if (betweenMatch) {
            return {
                location: betweenMatch[1]!,
                atLocation: undefined,
                fromLocation: undefined,
                betweenLocations: {
                    fromLocation: betweenMatch[2]!,
                    toLocation: betweenMatch[3]!
                }
            }
        }

        throw new Error(`Unable to parse instruction: ${instruction}`)
    })
}

function findCoordinate
(
    instructions: Instruction[], 
    candidate: Instruction,
): Coordinate {
    if (candidate.atLocation) {
        return candidate.atLocation
    }

    if (candidate.fromLocation) {
        const offset = candidate.fromLocation
        const fromLocation = instructions.find(
            instruction => instruction.location === offset.location
        )

        if (!fromLocation) {
            throw new Error(`Unknown location: ${offset.location}`)
        }

        const origin = findCoordinate(instructions, fromLocation)
        return {
            x: origin.x + offset.x_off,
            y: origin.y + offset.y_off
        }
    }

    if (candidate.betweenLocations) {
        const between = candidate.betweenLocations
        const fromLocation = instructions.find(
            instruction => instruction.location === between.fromLocation
        )
        const toLocation = instructions.find(
            instruction => instruction.location === between.toLocation
        )
        if (!fromLocation || !toLocation) {
            throw new Error(`Unknown location: ${candidate.location}`)
        }

        const fromCoordinate: Coordinate = findCoordinate(instructions, fromLocation)
        const toCoordinate: Coordinate = findCoordinate(instructions, toLocation)

        return {
            x: (fromCoordinate.x + toCoordinate.x) / 2,
            y: (fromCoordinate.y + toCoordinate.y) / 2
        }
    }

    throw new Error(`Instruction has no coordinate: ${candidate.location}`)
}

function main(): void {
    const input: string[] = readInput()
    const instructions: Instruction[] = convertInput(input)
    const shovelInstruction: Instruction | undefined = instructions.find(
        instruction => instruction.location === "SHOVEL"
    )
    if (!shovelInstruction) {
        throw new Error("SHOVEL location doesn't exist in dataset")
    }
    const shovelCoordinte: Coordinate = findCoordinate(instructions, shovelInstruction)
    console.log(
        `${shovelInstruction.location} is at ${shovelCoordinte.x} ${shovelCoordinte.y}`
    )
}

main()