import React from "react";
import Cleanup from "./cleanup";
import Counter from "./counter";
import MountingEg from "./mount";
import ToggleButton from "./toggleButton";
import LifecycleDemo from "./lifeCycle";
import Parent from "./parent";
import ConditionalRendering from "./conditional";


export default function App(){

  return (
    <div>
    <div>
      {/* <Cleanup/> */}
    </div>
    <div>
      <Counter/>
    </div>
    <div>
      {/* <MountingEg/> */}
    </div>
    <div>
      <ToggleButton/>
    </div>
    <div>
      <LifecycleDemo/>
    </div>
    <div>
      <Parent/>
    </div>
    <div>
      <ConditionalRendering/>
    </div>
    </div>
  )
}