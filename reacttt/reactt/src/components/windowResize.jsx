import { useState,useEffect} from "react"


export default function WindowSize(){
      console.log('🔄 Component re-rendered');
    const [size , setSize ] = useState({
        width : window.innerWidth,
        height : window.innerHeight
    });

    useEffect(()=>{
        const handleResize = () =>{
            setSize({
                width: window.innerWidth,
                height : window.innerHeight
            })
        }


        window.addEventListener('resize',handleResize);

        return ()=>{
            window.removeEventListener('resize', handleResize)
        }
    },[]);


    return (
        <div style={{padding : '20px'}}>
            <h2>window size</h2>
            <p>width: {size.width}</p>
            <p>height : {size.height}</p>
        </div>
    );
}