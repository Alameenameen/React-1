import { useState } from "react"

export default function useTransform(initialValue = ''){
   const [input , setInput] = useState(initialValue)


   const transformString =  (str)=>{
      console.log("running")
      return str.split('').map((char,index)=>{
         return index % 2 === 0 ? char.toUpperCase() : char
      }).join('')            
   }

   const output = transformString(input);

   return {input , setInput , output};
}