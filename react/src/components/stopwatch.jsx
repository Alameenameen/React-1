
import React ,{useState,useRef} from "react";

function StopWatch(){
    const [seconds, setSeconds] = useState(0);
    const intervalId = useRef(null);

    const Start = () =>{
        if(intervalId.current !== null) return ;

        intervalId.current = setInterval(()=>{
            setSeconds(prev => prev + 1);
        },1000);
    }

    const stop = () =>{
        console.log("dddddddd",intervalId)
        clearInterval(intervalId.current);
        intervalId.current = null;
    }

    const reset = () =>{
        stop()
        setSeconds(0);
    }

    return (
        <div>
            <h2>Stopwatch : {seconds}s</h2>
            <button onClick={Start}>Start</button>
            <button onClick={stop}>Stop</button>
            <button onClick={reset}>Reset</button>
        </div>
    )
}

export default StopWatch;