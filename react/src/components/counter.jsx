import { useState } from "react";


function Counter(){
    const [count , setCount] = useState(0);  // intialise the state

    const increment = ()=>{   //handle incrementing the count 
        setCount(count+1);
    }

    return (
        <div>
            <h2>count : {count}</h2> 
             {/* //here use the increment function on this onClick */}
             <button onClick = {increment} > + </button>
        </div>
    );

}


export default Counter;