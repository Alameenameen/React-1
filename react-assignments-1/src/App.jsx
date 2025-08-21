
import './App.css'
// import ProfileCard from './components/profileCard';

import { useEffect, useState,useRef } from "react";

// function App() {
//     const data = [
//     { id: 1, name: "Leanne Graham", email: "leannegraham@abc.com" },
//     { id: 2, name: "Ervin Howell", email: "ervinhowell@abc.com" },
//   ];

//   return (
//     <div className='cards'>
//       {data.map((person)=>(
//         <ProfileCard key={person.id} name={person.name} email={person.email}/>
//       ))}
//     </div>
//   )
// }

// export default App


// // second assignment for incrementing and decrementing

// function App(){
//   const [count , setCount] = useState(0);


//   const increment = () =>{
//     setCount(prev=>prev+1)
//   }

//   const decrement = () =>{
//     setCount(prev=>prev-1)
//   }

//   return (
//     <div className="container">
//       <h1>Counter App</h1>
//       <h2>{count}</h2>
//       <div>
//         <button className="btn" onClick={increment}>➕</button>
//         <button className="btn" onClick={decrement}>➖</button>
//       </div>
//     </div>
//   )
// }

// export default App;



// 3rd assignment for api fetching ( use effect )



// function App(){
//   const [count,setCount] = useState(1)
//   const [user,setUser] = useState(null);
//   const [loading,setLoading] = useState(true);
//   const [error,setError] = useState(null)

//   useEffect(()=>{
//     setLoading(true);
//     setError(null);

//     fetch(`https://jsonplaceholder.typicode.com/users/${count}`)
//      .then((res)=>{
//       if(!res.ok){
//         throw new Error("user not found")
//       }
//       return res.json();
//      })
//      .then((data)=>{
//       setUser(data);
//       setLoading(false);
//      })
//      .catch((err)=>{
//       setError(err.message);
//       setUser(null);
//       setLoading(false)
//      })
//   },[count]);

  
//   return (
//     <div className='app' >
//       <h1>{count}</h1>

//       {loading && <p>Loading........</p>}
//       {error && <p style={{color:'red'}}>{error}</p>}
//       {user && (
//         <div className='details'>
//          <h2>{user.name}</h2>
//          <p> Email:{user.email}</p>
//          </div>
//       )}

//       <div style={{marginTop:'20px'}}>
//         <button onClick={()=>setCount((prev)=>Math.max(prev-1,1))}>-</button>
//         <button onClick={() => setCount((prev) => Math.min(prev + 1, 10))}>+</button>
//       </div>
//     </div>
//   );
// }


// 4th assignment //

function App(){
  const [name,setName] = useState("");
  const inputRef = useRef(null);

  useEffect(()=>{
    inputRef.current.focus();
  },[]);

  const handleChange = (e) =>{
    setName(e.target.value);
  }

  const handleSubmit = (e) =>{
    e.preventDefault();

    if(name.trim() === ""){
      alert("please enter the name");
      inputRef.current.focus();
      return;
    }

    console.log("Name:",name);
    setName("") // clear input
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>Enter your name:</label> <br/>
      <input type='text' ref={inputRef} value={name} onChange={handleChange}/><br/>
      <button type="submit">Submit</button>
    </form>
  )
}

export default App;