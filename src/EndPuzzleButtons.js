import Popup from 'reactjs-popup';
import { useEffect, useState, useMemo, useContext } from 'react';
import { addButtonPress } from './Firestore/sendData';
import { UserContext } from './Context';


let CorrectPop = ({isCorrect, time}) => {
    let text = ""
    let retry = ""
    let clear = ""
    let newTime = new Date()
    let ms = newTime - time 
    if (isCorrect()) {
        text = "You have correctly solved this puzzle"
    } else {
        text = "At least one answer is incorrect or incomplete"
    }

    return (<div>
        <p>{text}</p>
    </div>)
};

let FinishButtons = ({ giveUp, isCorrect, clearPuzzle, puzzle, finish,instanceId, time}) => {
    let userId = useContext(UserContext)

    let checkSolution = () => {

        let newTime = new Date()
        let ms = newTime - time 
        addButtonPress(userId, instanceId, ms, "check"); 
        setShowPopup(true)}

    
    let buttons = (<div>
        <button onClick={clearPuzzle}>Clear Grid</button>
        <br/> 
        <button onClick={giveUp}>Finish</button>
        <br/> 

    </div>)
        let resetButtons = () => {
            setShowPopup(false)
        }

    //let popup = (<div>{CorrectPop(isCorrect, finish, clearPuzzle, resetButtons)}</div>)
    

    let pop = <div><CorrectPop time={time} isCorrect={isCorrect} finish={finish} clearPuzzle = {clearPuzzle} instanceId={instanceId} close={() => {resetButtons()}}/></div>


    /*let showpop = function(){
        setcontent(pop)
    }*/ 


    let [showPopup, setShowPopup] = useState(false)
    useEffect(() => {
        if(showPopup != false){
            setShowPopup(false)
        }
       }
        , [puzzle]);




    return (<div> <div>{buttons} </div> 
            {showPopup? pop : ""}
        </div>)
}

export default FinishButtons;