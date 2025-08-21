import React from "react";
import { useReducer } from "react";


function reducer(state,action){
    switch(action.type){
        case "INCREMENT": 
           return {count : state.count +1}
        case "DECREMENT" :
            return {count : state.count -1}
        case "DOUBLE_INCREMENT" :            //  not using here
            return {count : state.count + 2}
        default :
          return state
    }
}

export default function Counter(){
    const [state,dispatch]  = useReducer(reducer,{count:0})

    const doubleClick = ()=>{
        dispatch({type:"INCREMENT"})        //this is dispatch chaining
        dispatch({type:"INCREMENT"})
    }

    return (
        <div>
            <h2>COUNTER : {state.count}</h2>
            <button onClick={()=>dispatch({type:"INCREMENT"})}>+</button>
            <button onClick={()=>dispatch({type:"DECREMENT"})}>-</button>
            <button onClick={doubleClick}>double ++</button>
        </div>
    )
}