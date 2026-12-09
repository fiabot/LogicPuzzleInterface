import { useContext, useEffect, useState } from 'react';
import { addButtonPress, addCellChange, addStrugglingToggle, createGamePlayInstance } from './API/SendToApi';
import SubGrid from "./SubGrid";
import Category from "./categoryModel";
import PuzzleModel from "./puzzleModel";

import axios from 'axios';
import { UserContext } from './Context';
export function loadPuzzle(file, setP) {
    axios.get(file)
        .then(response => {
            setP(createPuzzle(response.data));
        });
}

function initializeSubGrid(numRows, numCols) {
    let subgrid = []
    for (let i = 0; i < numRows; i++) {
        subgrid[i] = [];
        for (
            let j = 0;
            j < numCols;
            j++
        ) {
            // let [state, setState] = useState("*")

            // subgrid[i][j] = { state: state, setState: setState };
            subgrid[i][j] = "*"
        }
    }

    return subgrid
}

const rowToString = (row) => {
    if (!row || !row[0]) {
        return ""
    }
    let str = ""

    for (let c = 0; c < row[0][0].length * row.length + row.length + 1; c++) {
        str += "-"

    }
    str += "\n"

    for (let r = 0; r < row[0].length; r++) {
        str += "|"
        for (let subgrid = 0; subgrid < row.length; subgrid++) {
            for (let c = 0; c < row[subgrid][0].length; c++) {
                str += row[subgrid][r][c]
            }

            str += "|"
        }
        str += "\n"
    }



    return str
}

export const puzzleToString = (puzzle) => {
    if (!puzzle) {
        return ""
    }
    let str = ""
    for (let row = 0; row < puzzle.length; row++) {
        str += rowToString(puzzle[row])
    }
    return str
}

const amountCorrect = (gameState, solution) => {
    if (gameState.length != solution.length) {
        console.log("Incorrect formatting for puzzle")
        console.log("GAME STATE:")
        console.log(gameState)
        console.log("SOLUTION:")
        console.log(solution)
        return [0, 0, 0]
    } else {
        let correct = 0
        let incorrect = 0
        let todo = 0
        for (let i = 0; i < gameState.length; i++) {
            if (gameState[i] == "X" || gameState[i] == "O") {
                if (gameState[i] == solution[i]) {
                    correct++;
                } else {
                    incorrect++
                }
            } 
            if (gameState[i] != "O" && solution[i] == "O") {
                todo++
            }
        }

        return [correct, incorrect, todo]
    }
}

export const solvedStatus = (correct, incorrect, todo) => {
    let solved = ""
    if (correct + incorrect == 0) {
        solved = "no_moves"
    } else if (incorrect + todo == 0) {
        // The solution is complete and correct
        solved = "solved"
    } else if (incorrect > 0) {
        // There is at least one mistake
        solved = "mistake"
    } else {
        // There are no mistakes, but there are still deductions to be made for the tactic
        solved = "partial"
    }
    return solved
}

export const checkSolution = (userId, instanceId, startTime, puzzle, solution, tacticSolution, setTacticSolved) => {
    let gameState = puzzleToString(puzzle)
    if (gameState.length != solution.length) {
        console.log("Incorrect formatting for puzzle")
        console.log(gameState)
        console.log(solution)
        return [0, 0, 0]
    }
    let correct = 0
    let incorrect = 0
    let todo = 0
    for (let i = 0; i < gameState.length; i++) {
        if (gameState[i] == "X" || gameState[i] == "O") {
            if (gameState[i] == solution[i]) {
                correct++;
            } else {
                incorrect++;
                console.log(solution)
            }
        } else if (tacticSolution[i] == "X" || tacticSolution[i] == "O") {
            todo++
        }
    }

    let solved = solvedStatus(correct, incorrect, todo)
    switch (solved) {
        case "no_moves": 
            alert("There are no moves to check - use the coloured X and O to make moves.")
            break
        case "solved":
            alert("Your solution is correct! Apply your new knowledge to the main puzzle.")
            setTacticSolved(true)
            break
        case "mistake":
            alert("There is at least one mistake in your solution.")
            break
        case "partial": 
            alert("Your answers so far are correct, but there is more to discover.")
            break
    }

    addButtonPress(userId, instanceId, startTime, "check_solution", {solved: solved})
    return [correct, incorrect, todo]
}

const isSolved = (gameState, solution) => {
    if (gameState.length != solution.length) {
        console.log("Incorrect formatting for puzzle")
        console.log(gameState)
        console.log(solution)
        return null
    } 
    let [_, incorrect, todo] = amountCorrect(gameState, solution)
    return todo == 0 && incorrect == 0
}

export const recordPuzzle = (userId, puzzle, solution, startTime, instanceId) => {
    let gridStr = puzzleToString(puzzle)
    let [correct, incorrect, todo] = amountCorrect(gridStr, solution)

    if (instanceId != null) {
        addCellChange(userId, instanceId, startTime, gridStr, correct, incorrect, isSolved(gridStr, solution));
    }
    return [correct, incorrect, todo]
}

export const recordStruggling = (userId, startTime, struggling, instanceId) => {
    if (instanceId != null) {
        addStrugglingToggle(userId, instanceId, startTime, struggling);
    }
}

export const clearPuzzle = (userId, puzzle, setPuzzle, strikes, setStrikes, instanceId, startTime) => {
    addButtonPress(userId, instanceId, startTime, "clear")
    let updatePuzzle = JSON.parse(JSON.stringify(puzzle));
    for (let row of updatePuzzle) {
        for (let subgrid of row) {
            for (let i = 0; i < subgrid.length; i++) {
                for (
                    let j = 0;
                    j < subgrid[i].length;
                    j++
                ) {
                    subgrid[i][j] = "*";
                }
            }
        }

    }
    let newStrikes = []
    for (let _ in strikes) {
        newStrikes.push(false);
    }

    setStrikes(newStrikes);
    setPuzzle(updatePuzzle);
}


const cleanState = (state) => {
    if (state == "!" || state == "?") {
        return "*"
    }
    if (state == "x") {
        return "X"
    }
    if (state == "o") {
        return "O"
    }
    return state
}
const stateGridToArray = (puzzleDesc, stateGrid) => {
    let grid = {};
    for (const [I, subgridrow] of stateGrid.entries()) {
        let catI = puzzleDesc.topBottom[I].name
        for (const [J, subgrid] of subgridrow.entries()) {
            let catJ = puzzleDesc.leftRight[J].name
            let catKey = catJ + ":" + catI
            grid[catKey] = []
            for (const [i, row] of subgrid.entries()) {
                grid[catKey][i] = []
                for (const [j, cell] of row.entries()) {
                    grid[catKey][i][j] = cleanState(cell.state)
                }
            }
        }
    }
    return grid
}

export function createPuzzle(data) {
    let categories = []
    for (let cat in data.categories) {
        cat = data.categories[cat]
        categories.push(new Category(cat.name, cat.entities))
    }

    return new PuzzleModel(categories, data.hints, data.hint_grammar, data.solution, data.id, data.tactic_solution)
}

export const initializePuzzle = (p) => {
    let puzzle = [[]]
    let rowLength = p.leftRight.length;
    for (let row = 0; row < p.topBottom.length; row++) {
        puzzle[row] = []
        for (let col = 0; col < rowLength; col++) {
            let subgrid = initializeSubGrid(p.numEnt, p.numEnt);
            puzzle[row][col] = subgrid;
        }
        rowLength--;
    }
    return puzzle
}

export const recordAndSubmit = (userId, instanceId, puzzle, solution, startTime, finish) => {
    let gridStr = puzzleToString(puzzle)
    let [correct, incorrect, todo] = amountCorrect(gridStr, solution)
    let solved = solvedStatus(correct, incorrect, todo)
    addButtonPress(userId, instanceId, startTime, "submit", {correct: correct, incorrect: incorrect, todo: todo, solved: solved});
    finish();
}

let PuzzleGrid = ({ puzzleName, puzzle, setPuzzle, select, setInstanceId, p, startTime }) => {
    let displayGrid = [];
    let displayRowIdx = 1;
    let userId = useContext(UserContext)

    useEffect(() => {
        async function logPuzzle() {
            // You can await here
            createGamePlayInstance(userId, p.pid, startTime).then((db_id) => { setInstanceId(db_id); })
        }
        if (p != null) {
            logPuzzle()
        }
    }, [p]);

    let rowLength = p.leftRight.length;
    for (let row = 0; row < p.topBottom.length; row++) {
        let displayColIdx = 1;
        for (let col = 0; col < rowLength; col++) {
            let subgrid = puzzle[row][col]

            let topCat = null;
            let leftCat = null;

            if (row == 0) {
                topCat = p.leftRight[col]
            }
            if (col == 0) {
                leftCat = p.topBottom[row]
            }
            displayGrid.push(<div style={{ gridRow: displayRowIdx, gridColumn: displayColIdx }} key={row + "," + col}><SubGrid puzzle={puzzle} setPuzzle={setPuzzle} row={row} col={col} numCols={p.numEnt} numRows={p.numEnt} select={select} topCat={topCat} leftCat={leftCat} /></div>);
            displayColIdx++;
        }
        rowLength--;
        displayRowIdx++;
    }

    return (<div className="puzzleGrid">{displayGrid}</div>);
}

export default PuzzleGrid;