import { useState } from "react"

export default function Batsman(){
    const [runs,setRuns] = useState(0)

   

    const add1 = () =>{
        setRuns(runs+1)
    }
    const add4 = () =>{
        setRuns(runs+4)
    }
    const add6 = () =>{
        setRuns(runs+6)
    }
    

    return(
        <div>
             {
        runs >=50 && <p>Your Score:50</p>
    }

            <h3>Batsman:Bangladesh</h3>
            <p>Runs: {runs}</p>
            <button onClick={add1}>Singles</button>
            <button onClick={add4}>Four</button>
            <button onClick={add6}>Six</button>
        </div>
    )
}