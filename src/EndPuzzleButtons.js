import Popup from 'reactjs-popup';
import { useEffect, useState, useMemo, useContext } from 'react';
import { addButtonPress } from './API/SendToApi';
import { UserContext } from './Context';


let CorrectPop = ({isCorrect}) => {
    let text = ""
    if (isCorrect()) {
        text = "You have correctly solved this puzzle"
    } else {
        text = "At least one answer is incorrect or incomplete"
    }

    return (<div>
        <p>{text}</p>
    </div>)
};

let FinishButtons = ({ giveUp, isCorrect, clearPuzzle, puzzle, finish,instanceId, startTime}) => {
    let userId = useContext(UserContext)

    let checkSolution = () => {
 
        addButtonPress(userId, instanceId, startTime, "check"); 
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
    

    let pop = <div><CorrectPop startTime={startTime} isCorrect={isCorrect} finish={finish} clearPuzzle = {clearPuzzle} instanceId={instanceId} close={() => {resetButtons()}}/></div>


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