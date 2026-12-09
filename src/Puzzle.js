import { useEffect, useState } from "react";
import MainPuzzle from "./MainPuzzle";
import { loadPuzzle } from "./PuzzleUtils";
import TacticsPuzzle from "./TacticsPuzzle";

let Puzzle = ({ file, studyMode = "PERMANENT", finish }) => {
    let [mainP, setMainP] = useState(null)
    let [mainGridState, setMainGridState] = useState([[]])
    let [mainInstanceId, setMainInstanceId] = useState(null)
    let [struggling, setStruggling] = useState(false)
    let [tacticSolved, setTacticSolved] = useState(true)
    let [helpRequested, setHelpRequested] = useState(false)
    let [startTime, setStartTime] = useState(null)
    if (file && !mainP) {
        loadPuzzle(file, setMainP)
    }
    useEffect(() => {
        setStartTime(new Date())
    }, [])
    let timeout = 30
    return (
        <div className="puzzleArea">
            <MainPuzzle p={mainP} gridState={mainGridState} setGridState={setMainGridState} instanceId={mainInstanceId} setInstanceId={setMainInstanceId} startTime={startTime} timeout={timeout} studyMode={studyMode} finish={finish} struggling={struggling} setStruggling={setStruggling} tacticSolved={tacticSolved} setTacticSolved={setTacticSolved} setHelpRequested={setHelpRequested} />
            <TacticsPuzzle mainP={mainP} mainGridState={mainGridState} mainInstanceId={mainInstanceId} startTime={startTime} studyMode={studyMode} struggling={struggling} setStruggling={setStruggling} tacticSolved={tacticSolved} setTacticSolved={setTacticSolved} helpRequested={helpRequested} setHelpRequested={setHelpRequested} />
        </div>);
}

export default Puzzle;