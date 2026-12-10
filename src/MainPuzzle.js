import { useContext, useEffect, useState } from 'react';
import { UserContext } from './Context';
import Hints from "./Hints";
import PuzzleGrid, { clearPuzzle, initializePuzzle, recordAndSubmit, recordPuzzle, recordStruggling } from "./PuzzleUtils";
import StateSelector from "./StateSelector";
import { useInterval } from './useInterval';

let MainPuzzle = ({ p, gridState, setGridState, instanceId, setInstanceId, startTime, timeout = 30, finish, studyMode, struggling, setStruggling, showTactic, tacticSolved }) => {
    let [select, setSelect] = useState("O");
    let [strikes, setStrikes] = useState([]);
    let [idleTime, setIdleTime] = useState("O");
    let userId = useContext(UserContext)
    useInterval(() => {
        // Your custom logic here
        setIdleTime(idleTime + 1);
    }, 1000);
    useEffect(() => {
        if (p) {
            setGridState(initializePuzzle(p))
        }
    }, [p])
    useEffect(() => {
        let hasError = false
        // run something every time something changes
        if (p && gridState.length > 0 && gridState[0].length > 0) {
            let [_0, incorrect, _1] = recordPuzzle(userId, gridState, p.solutionString, startTime, instanceId)
            if (incorrect > 0) {
                hasError = true
            }
        }

        if (!hasError) {
            console.log("!!!!unset struggling due to no error")
            setStruggling(false)
            setIdleTime(0);
        }
    }, [gridState]);
    useEffect(() => {
        if (!struggling) {
            setIdleTime(0);
        }
        recordStruggling(userId, startTime, struggling, instanceId)
    }, [struggling])
    useEffect(() => {
        if (idleTime > timeout && !struggling) {
            console.log("!!!!set struggling due to idle time")
            setStruggling(true);
        }
    }, [idleTime])

    let disabled = (studyMode == "FORCED" && (showTactic && !tacticSolved))
    if (p && gridState.length > 0 && gridState[0].length > 0) {
        return (<div disabled={disabled} style={{ opacity: disabled ? ".5" : "1", pointerEvents: disabled ? "none" : "auto" }} className="mainPuzzleContainer">
            <h1>Puzzle</h1>
            <p>Fill in the grid!</p>
            <div className="mainPuzzle">
                <div className="puzzleLeft" >
                    <PuzzleGrid puzzleName={"main"} puzzle={gridState} setPuzzle={setGridState} select={select} setInstanceId={setInstanceId} p={p} startTime={startTime} />
                    <h3>Select Mark</h3>
                    <StateSelector selected={select} setSelect={setSelect} />
                </div>
                <div className="puzzleRight">
                    <Hints hints={p.hints} startTime={startTime} setStrikes={setStrikes} strikes={strikes} instanceId={instanceId} />
                    <button onClick={() => clearPuzzle(userId, gridState, setGridState, strikes, setStrikes, instanceId, startTime)}>Clear Grid</button>
                    <br />
                    <button onClick={() => recordAndSubmit(userId, instanceId, gridState, p.solutionString, startTime, finish)}>Finish</button>
                    <br />
                </div>
            </div>
        </div>);
    } else {
        return (<div className="mainPuzzleContainer">
            Loading...
        </div>)
    }
}

export default MainPuzzle;