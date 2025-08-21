import useReverse from "./customHook-2";


export default function Reverse(){
    const [input , setInput, rev] = useReverse('')

    return (
        <div>
            <input value={input} placeholder="type here" onChange={(e)=>setInput(e.target.value)} />
            <p>{rev}</p>
        </div>
    )
}