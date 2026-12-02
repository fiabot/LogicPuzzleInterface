import { useContext, useEffect, useState } from "react"
import { addHintToggle } from "./Firestore/sendData"
import { UserContext } from "./Context"

let recordHint = (userId, time, hint, strikes, i, instanceId) =>{
    let newTime = new Date()
    let ms = newTime - time 
    // addUserAction("strikeHint", hint, strikes[i], ms)
    //console.log("The hint '" + hint + "' was set to '" + strikes[i] + "' at time '" + ms +"'" )
    addHintToggle(userId, instanceId, ms, hint, strikes[i])
}


let Hints = ({hints, time, strikes, setStrikes, instanceId}) => {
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
            return ( <li className="hint strikedText" key={hint} onClick = {() => {recordHint(userId, time, hint, strikes, idx, instanceId); toggleStrike(idx)}}>{hint}</li>); 
        }else{
            return ( <li className="hint" key={hint} onClick = {() => { recordHint(userId, time, hint, strikes, idx, instanceId);toggleStrike(idx)}}>{hint}</li>); 
        }
    }

    let hintsList = hints.map((hint, idx) => makeHint(hint, setStrikes, idx))
    hintsList = <ol>{hintsList}</ol>

    return (
        <div>
            <h2>Clues</h2>
            <p className="smalltext"> (click to cross out/uncross) </p>
            {hintsList}
        </div>);
}

export default Hints;