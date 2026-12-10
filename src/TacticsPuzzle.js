import { useContext, useEffect, useState } from 'react';
import { UserContext } from './Context';
import { addButtonPress, savePuzzle } from './API/SendToApi';
import Hints from "./Hints";
import PuzzleGrid, { checkSolution, clearPuzzle, createPuzzle, puzzleToString, recordPuzzle } from './PuzzleUtils';
import StateSelector from "./StateSelector";
import { usePyodide } from './usePyodide';

let TacticsPuzzle = ({ mainP, mainGridState, mainInstanceId, startTime, studyMode = "PERMANENT", struggling, showTactic, setShowTactic, setTacticSolved }) => {
    let tacticsSolved = []
    let [select, setSelect] = useState("O");
    let [strikes, setStrikes] = useState([]);
    let [instanceId, setInstanceId] = useState(null);
    let [gridState, setGridState] = useState([[]]);

    let [p, setP] = useState(null)
    let [currentTactic, setCurrentTactic] = useState(null)
    let userId = useContext(UserContext)

    useEffect(() => {
        if (p && gridState.length > 0 && gridState[0].length > 0) {
            // run something every time something changes
            recordPuzzle(userId, gridState, p.solutionString, startTime, instanceId)
        }
    }, [gridState]);

    const {
        pyodide,
        loading: pyodideLoading,
        error: pyodideError,
    } = usePyodide();

    useEffect(() => {
        if (mainP) {
            let categories = structuredClone(mainP.leftRight)
            categories.push(mainP.topBottom[0])
            const updateTacticsPuzzle = async () => {
                if (!pyodide) {
                    console.log("no pyodide...")
                    return
                }
                let mainPuzzleGridStr = puzzleToString(mainGridState)
                try {
                    await pyodide.runPythonAsync(`
                        from pyodide.http import pyfetch
                        response = await pyfetch("logic_solver.py")
                        with open("logic_solver.py", "wb") as f:
                            f.write(await response.bytes())
                    `)
                    let logic_solver = pyodide.pyimport("logic_solver");

                    const getAvailableTactics = logic_solver.get_available_tactics
                    const genTacticPuzzle = logic_solver.gen_tactic_puzzle

                    let tactics = Array.from(getAvailableTactics(mainPuzzleGridStr, JSON.stringify(categories), JSON.stringify(mainP.hint_grammar)));
                    let chosenTactic = null
                    for (let tactic of tactics) {
                        if (!tacticsSolved.includes(tactic)) {
                            chosenTactic = tactic
                            break
                        }
                    }
                    if (chosenTactic == null) {
                        // Fallback to most complex solved.
                        chosenTactic = tactics[tactics.length - 1]
                    }
                    console.log("chosen: ")
                    console.log(chosenTactic)
                    console.log("current: ")
                    console.log(currentTactic)
                    if (chosenTactic != currentTactic) {
                        setShowTactic(false)
                        setP(null)
                        setCurrentTactic(chosenTactic)
                        setTacticSolved(false)
                        let tactic_puzzle = JSON.parse(genTacticPuzzle(chosenTactic))
                        savePuzzle(tactic_puzzle).then((db_id) => { 
                            tactic_puzzle.id = db_id
                            setP(createPuzzle(tactic_puzzle));
                            console.log("CURR STATE")
                            console.log(tactic_puzzle.curr_state)
                            setGridState(tactic_puzzle.curr_state)
                            console.log(`Next tactic: ${chosenTactic}`)
                        })
                    }
                } catch (error) {
                    console.log(`Error running Python code: ${error}`);
                }
            };
            updateTacticsPuzzle()
            // TODO: when tactic is solved, add to tacticsSolved
        }
    }, [mainGridState, mainP, pyodide]);

    

    // Propagate main puzzle state to be used to select tactic problems.
    // Selecting which tactic:
    // If there are any errors in the puzzle state, select a tactic that would correct the error (if exists)
    // Otherwise, select the next easiest tactic (preferring one that has not already been solved), according to the puzzle with incorrect marks removed and cross-outs applied.
    // Record which tactic problems are supplied when, as well as the clicks on the tactics problems. 

    if (studyMode != "NONE") {
        if (studyMode == "PERMANENT" || showTactic) {
            if (!p || gridState.length == 0 || gridState[0].length == 0) {
                return (
                    <div className='tacticsSidebar'>
                        <h2>Mini Puzzle</h2>
                        ...Loading
                    </div>)
            } else {
                return (
                    <div className='tacticsSidebar'>
                        <h2>Mini Puzzle</h2>
                        <p>Fill in as many cells as you can (the grid may not be complete).</p>
                        <p><i><b>Warning: </b>This puzzle may change or disappear when changes are made to the main puzzle showing your new knowledge.</i></p>
                        <Hints hints={p.hints} startTime={startTime} setStrikes={setStrikes} strikes={strikes} instanceId={instanceId} />
                        <PuzzleGrid puzzleName={"tactics"} select={select} puzzle={gridState} setPuzzle={setGridState} setInstanceId={setInstanceId} p={p} startTime={startTime} />
                        <h3>Select Mark</h3>
                        <StateSelector selected={select} setSelect={setSelect} />
                        <button onClick={() => clearPuzzle(userId, gridState, setGridState, strikes, setStrikes, instanceId, startTime)}>Clear Grid</button>
                        <button onClick={() => checkSolution(userId, instanceId, startTime, gridState, p.solutionString, p.tacticSolution, setTacticSolved)}>Check Solution</button>
                    </div>);
            }
        } else if (studyMode == "REQUESTED") {
            if (!p || gridState.length == 0 || gridState[0].length == 0) {
                // Only show Request Help if it is available
                return (
                    <div className='tacticsSidebar'>
                        ...Loading
                    </div>
                )
            } else {
            return (
                <div className='tacticsSidebar'>
                    <br />
                    <button className="helpButton" onClick={() => { setShowTactic(true); addButtonPress(userId, mainInstanceId, startTime, "request_help") }}>Request Help</button>
                </div>)
            }
        } else {
            return (
                <div className='tacticsSidebar'>
                    <h2>Mini Puzzle</h2>
                    A mini puzzle may appear here while solving the main puzzle.
                </div>)
        }
    }
}

export default TacticsPuzzle;