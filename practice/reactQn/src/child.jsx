import React from "react";

export default function Child({sendData,count}){

    return (
        <div>
    <button onClick={()=>sendData("hello this is the message from child")}>send message to parent</button>
    {/* 2️⃣ Pass state from Parent → Child */}
    <h3>child counter : {count}</h3>  
    </div>
    )
}