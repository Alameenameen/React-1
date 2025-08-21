import { useState } from "react";


export default function useReverse(){
    const [input , setInput] = useState('')

    const rev = input.split('').reverse().join('')
    return [input , setInput , rev]
}