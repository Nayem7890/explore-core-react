import { useState } from "react"

export default function Batsman(){
    let [runs, setRuns]= useState(0)

     const handleSingle =() =>{
        const updatedRuns = runs + 1;
        setRuns(updatedRuns);
     }

    return (
        <div>
                <h3>Player: Bangladeshi Batsman</h3>
                <h2>Score: {runs}</h2>
                <button onClick={handleSingle}>Single</button>
            
        </div>
    )

}