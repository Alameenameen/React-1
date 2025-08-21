import React from "react";
import useTransform from "./example";


const CustomTransform = () =>{
  const {input , output , setInput } = useTransform();

  return (
    <div>
      <input value={input} onChange={e=>setInput(e.target.value)} placeholder='type here'/>
      <p>{output}</p>
    </div>
  )
}

export default CustomTransform;