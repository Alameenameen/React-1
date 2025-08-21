import { useEffect } from "react";

export default function MountingEg(){
    useEffect(()=>{
        console.log("mounting")
    },[])

    return <h2>check console for mounting message</h2>
}