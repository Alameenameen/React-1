import React,{useState}  from "react";

export default function ConditionalRendering(){
    const [isLoggin , setIsLogin] = useState(false)

     let message ;
     if(isLoggin){
        message = "Welcome Back"
     }else{
        message = "please login"
     }

     return(
        <div>
            <h2>{isLoggin ? "LOGOUT" : "LOGIN" }</h2>
            {isLoggin && <p>"you have new notifications!</p>}
            <button onClick={()=>setIsLogin(!isLoggin)}>Toggle here</button>
        </div>
     )
}

