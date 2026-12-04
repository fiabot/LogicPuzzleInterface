import { useEffect, useState } from "react";
import MainPuzzle from "./MainPuzzle";
import { loadPuzzle } from "./PuzzleUtils";
import TacticsPuzzle from "./TacticsPuzzle";

let Puzzle = ({ file, studyMode = "PERMANENT", finish }) => {
    let [mainP, setMainP] = useState(null)
    let [mainGridState, setMainGridState] = useState([[]])
    let [struggling, setStruggling] = useState(false)
    let [helpRequested, setHelpRequested] = useState(false)
    let [startTime, setStartTime] = useState(null)
    if (file && !mainP) {
        loadPuzzle(file, setMainP)
    }
    useEffect(() => {
        setStartTime(new Date())
    }, [])
    let timeout = 10
    return (
        <div className="puzzleArea">
            <MainPuzzle p={mainP} gridState={mainGridState} setGridState={setMainGridState} startTime={startTime} timeout={timeout} studyMode={studyMode} finish={finish} struggling={struggling} setStruggling={setStruggling} setHelpRequested={setHelpRequested} />
            <TacticsPuzzle mainP={mainP} mainGridState={mainGridState} startTime={startTime} studyMode={studyMode} struggling={struggling} setStruggling={setStruggling} helpRequested={helpRequested} setHelpRequested={setHelpRequested} />
        </div>);
}

export default Puzzle;