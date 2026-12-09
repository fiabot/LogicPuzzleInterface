import { useEffect, useState } from "react";
import Puzzle from "./Puzzle";

let PuzzleManager = ({ files, studyMode , setFinished}) => {
    let [i, setI] = useState(0);
    let [file, setFile] = useState(files[i])
    let [doneWithPuzzle, setDoneWithPuzzle] = useState(false);
    let [content, setContent] = useState(<div>loading</div>);

    useEffect(() => {
        console.log(`next puzzle`)
        if (i > files.length - 1) {
            setContent(<div>No more puzzles</div>)
        }
        else {
            setFile(files[i + 1])
            setI(i + 1)
            setContent(<Puzzle file={file} studyMode={studyMode} finish={() => {
                if (confirm("Are you sure? After clicking OK you will not be able to update the puzzle.") == true) {
                    setFinished(true)
                } 
            }} />)
        }
    }, [doneWithPuzzle]);

    if (files) {
        return (content)
    } else {
        return <div>Loading files</div>
    }

}

export default PuzzleManager;
