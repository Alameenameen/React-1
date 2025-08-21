import { useState } from "react";

export default function ToggleButton(){
      const [isOn, setIsOn] = useState(false)

      return (
        <div>
        <h2> Status : {isOn ? "ON" : "OFF"}</h2>
        <button onClick={()=>setIsOn((prev)=>!prev)}>toggle</button>
        </div>
      )
}