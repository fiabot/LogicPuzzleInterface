import * as Linking from 'expo-linking';
import { useEffect, useState } from 'react';
import { addSubject } from './src/API/SendToApi';
import { UserContext } from './src/Context';
import PuzzleManager from './src/PuzzleManager';
import "./src/style.css";
import Tutorial from './src/Tutorial';

<script src="https://cdn.jsdelivr.net/pyodide/v0.29.3/full/pyodide.js"></script>

function shuffleArray(array) {
  for (var i = array.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
}

function getFiles() {

  let columns = [0, 1, 3, 5]
  let solutions = [12, 199, 352, 444]
  let files = []

  //shuffleArray(solutions)

  for (i in columns) {
    files.push("puzzles/puzzle_" + solutions[0] + "_" + columns[i] + ".json")
  }

  return files


}

let MODE = "puzzle"

export default function App() {
  let [puzzle, setPuzzle] = useState(null);
  let [mode, setMode] = useState(MODE)
  let [finished, setFinished] = useState(false);
  let [pid, setPID] = useState(0)
  let [content, setContent] = useState(<Tutorial imageFolder="tutorialSlides" numSlides={29} canSkip={12} startGame={() => { startGame() }} />);
  let [files, setFiles] = useState();
  let [studyMode, setStudyMode] = useState("none")
  const [userId, setUserId] = useState(null);

  useEffect(() => {

    let study_modes = ["NONE", "REQUESTED", "PASSIVE", "FORCED", "PERMANENT"];
    // let mode_i = Math.floor(Math.random() * study_modes.length);
    // setStudyMode(study_modes[mode_i])

    let files = ["puzzles/hub.json"]
    setFiles(files)

    const queryString = window.location.search
    const params = new URLSearchParams(queryString)
    setUserId(params.get("userId"))
    setStudyMode(study_modes[params.get("mode")])
    console.log(`User ID: ${params.get("userId")}`)
    console.log(`Study mode: ${study_modes[params.get("mode")]}`)
    addSubject(params.get("userId"), study_modes[params.get("mode")])
  }, [])

  let tutorial = <Tutorial imageFolder="tutorialSlides" numSlides={29} canSkip={12} startGame={() => { startGame() }} />
  let puzzleManager = <PuzzleManager studyMode={studyMode} files={files} setFinished={setFinished}/>

  let startGame = () => {
    setMode("puzzle")
  }

  const url = Linking.useURL();

  if (url) {
    const { hostname, path, queryParams } = Linking.parse(url);

    console.log(
      `Linked to app with hostname: ${hostname}, path: ${path} and data: ${JSON.stringify(
        queryParams
      )}`
    );

    if (mode == "tutorial") {
      return (<div className='parent'>{tutorial}</div>)
    } else if (finished) {
      return (<div className = 'parent'>
        Thank you for playing! Go back to Qualtrics and finish the post-game survey. You can close this tab now.
      </div>)
    } else {
      return (<div className='parent'>
        <UserContext value={userId}>
          {puzzleManager}
        </UserContext>
      </div>)
    }

  } else {
    return <div>Loading</div>
  }


}