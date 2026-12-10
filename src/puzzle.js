import { useEffect, useState, useContext } from "react";
import MainPuzzle from "./MainPuzzle";
import { loadPuzzle, recordStruggling } from "./PuzzleUtils";
import TacticsPuzzle from "./TacticsPuzzle";
import { UserContext } from './Context';

let Puzzle = ({ file, studyMode = "PERMANENT", finish }) => {
    let [mainP, setMainP] = useState(null)
    let [mainGridState, setMainGridState] = useState([[]])
    let [mainInstanceId, setMainInstanceId] = useState(null)
    let [struggling, setStruggling] = useState(false) // User is "struggling" when they have not made progress on the main puzzle
    let [tacticSolved, setTacticSolved] = useState(true) // Tactic is solved when the user has solved the current tactic puzzle, and unsolved when there is a tactic puzzle shown that they have not solved
    let [showTactic, setShowTactic] = useState(false) // Whether to show the tactic puzzle
    let [startTime, setStartTime] = useState(null)
    let userId = useContext(UserContext)
    if (file && !mainP) {
        loadPuzzle(file, setMainP)
    }
    useEffect(() => {
        setStartTime(new Date())
    }, [])
    useEffect(() => {
        recordStruggling(userId, startTime, struggling, mainInstanceId)
        if (studyMode != "REQUESTED" && struggling) {
            console.log("!!!!show tactic due to struggling")
            setShowTactic(true)
        }
    }, [struggling])
    let timeout = 30
    return (
        <div className="puzzleArea">
            <MainPuzzle p={mainP} gridState={mainGridState} setGridState={setMainGridState} instanceId={mainInstanceId} setInstanceId={setMainInstanceId} startTime={startTime} timeout={timeout} studyMode={studyMode} finish={finish} struggling={struggling} setStruggling={setStruggling} tacticSolved={tacticSolved} showTactic={showTactic} />
            <TacticsPuzzle mainP={mainP} mainGridState={mainGridState} mainInstanceId={mainInstanceId} startTime={startTime} studyMode={studyMode} tacticSolved={tacticSolved} setTacticSolved={setTacticSolved} setShowTactic={setShowTactic} showTactic={showTactic}/>
        </div>);
}

export default Puzzle;