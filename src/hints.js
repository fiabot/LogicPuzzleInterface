import { useContext } from "react"
import { addHintToggle } from "./Firestore/sendData"
import { UserContext } from "./Context"

let recordHint = (userId, startTime, hint, strikes, i, instanceId) =>{
    addHintToggle(userId, instanceId, startTime, hint, strikes[i])
}


let Hints = ({hints, startTime, strikes, setStrikes, instanceId}) => {
    let userId = useContext(UserContext)
    let toggleStrike = (idx) => {
        const nextStrikes= strikes.map((c, i) => {
            if (i === idx) {
              // toggle strike
              return !c;
            } else {
              // The rest haven't changed
              return c;
            }
          });
          setStrikes(nextStrikes);
    }
    
    let makeHint = (hint, setStrikes, idx) =>{

        let strike= false; 

        if(strikes.length <= idx){
            setStrikes([...strikes, false]); 
        } else {
            strike=strikes[idx]
        }
        

        if (strike){
            return ( <li className="hint strikedText" key={hint} onClick = {() => {recordHint(userId, startTime, hint, strikes, idx, instanceId); toggleStrike(idx)}}>{hint}</li>); 
        }else{
            return ( <li className="hint" key={hint} onClick = {() => { recordHint(userId, startTime, hint, strikes, idx, instanceId);toggleStrike(idx)}}>{hint}</li>); 
        }
    }

    let hintsList = hints.map((hint, idx) => makeHint(hint, setStrikes, idx))
    hintsList = <ol>{hintsList}</ol>
    if (hints.length == 0) {
        hintsList = <p>No clues are available. Make one or more deductions based on the state of the puzzle grid.</p>
    }

    return (
        <div>
            <h2>Clues</h2>
            <p className="smalltext"> (click to cross out/uncross) </p>
            {hintsList}
        </div>);
}

export default Hints;