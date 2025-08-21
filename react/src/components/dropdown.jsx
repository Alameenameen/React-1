import React, {useState,useEffect} from "react";
import {space} from './dropdown.module.css'

function StateCapitalDropdown(){
   const stateCapitalMap = {
    Kerala: 'Thiruvananthapuram',
    TamilNadu: 'Chennai',
    Karnataka: 'Bengaluru',
    Maharashtra: 'Mumbai',
    Gujarat: 'Gandhinagar',
  };


  const states = Object.keys(stateCapitalMap);
  const [selectedState , setSelectedState] = useState(states[0]);
  const [capital , setCapital] = useState(stateCapitalMap[states[0]]);

  useEffect(() =>{
    setCapital(stateCapitalMap[selectedState]);
  },[selectedState]);

 const handleChange = (event)=>{
     setSelectedState(event.target.value);
 };


 return (
  <div>
    <h2>Select a state</h2>
    <select onChange={handleChange} value={selectedState}>
      {
        states.map((state)=>(
          <option key={state} value={state}>
            {state}
          </option>
        ))
      }
    </select>

    <div className={space}>
      <h3>Selected state : {selectedState}</h3>
      <h3>Capital : {capital}</h3>
    </div>
  </div>
 )
}

export default StateCapitalDropdown;