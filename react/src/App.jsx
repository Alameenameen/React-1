import Welcome from './components/example';
import {container} from './components/example.module.css'
import Counter from './components/counter';
import {second} from './components/counter.module.css'
import PersonList from './components/personlist';
import {list} from './components/personlist.module.css'
import dropdown from './components/dropdown';
import {drop} from './components/dropdown.module.css'
import StateCapitalDropdown from './components/dropdown';
import StopWatch from './components/stopwatch';
import {watch} from './components/stopwatch.module.css'
import FocusInput from './components/focus';
import Change from './components/nameChange';
import ShowInputWithRef from './components/showInput';
import TimerComponent from './components/cleanup';

function App() {
    return (
      // <div>
      // <div className={container}>
      //   <h1> React props example </h1>
      //   <Welcome name = "Amal"/>
      //   <Welcome name = "Zara" />
      //   </div>
      //   <div className={second}>
      //   <h1>React usestate example</h1>
      //   <Counter/>
      //   </div>
      //   <div className={list}>
      //     <h1>example of map in react</h1>
      //     <PersonList/>
      //   </div>
      //   <div className={drop}>
      //     <h1>example of use effect</h1>
      //     <StateCapitalDropdown/>
      //   </div>
      //   <div className={watch}>
      //    <h1>Example of UseRef</h1>
      //    <StopWatch/>
      //   </div>
      //   <div>
      //     <h1> example of useeffect</h1>
      //     <FocusInput/>
      //   </div>
      //   <div>
      //     <Change/>
      //   </div>
      //   <div className='container'>
      //     <ShowInputWithRef/>
      //   </div>
      //   <div>
      //     <TimerComponent/>
      //   </div>
      // </div>
       <TimerComponent/>
    );
  }

export default App
