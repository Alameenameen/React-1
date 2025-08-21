import { useState } from "react";
import Child from "./child";



export default function Parent(){
    const [message,setMessage] = useState("")
    const [count,setCount] = useState(0)
    

    const handleMessage=(data)=>{
        setMessage(data)
    };

    return (
        <div>
            <h2>message from child :{message}</h2>
            <Child sendData = {handleMessage} count={count}/>
            {/* 2️⃣ Pass state from Parent → Child */}
            <h3>parent Counter :{count}</h3>
            <button onClick={()=>setCount(count+1)}>increment +</button>
        </div>
    )
}