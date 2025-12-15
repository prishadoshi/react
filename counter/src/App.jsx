import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [counter, setCounter] = useState(15)

  // let counter= 5;

  const addValue= ()=>{
    console.log("value added", counter); 
    //counter++; //the value gets updated but is not getting updated in the UI
    //value not getting incremented IN UI on clicking the button
    //react controls how UI will get updated - CONCEPT OF hooks

    setCounter(counter+1)  //now counter is updated in UI (places with counter)
  }
  const removeValue= ()=>{
    //counter= counter+1 //counter is a const varaible so it will give error
    setCounter(counter-1);
    console.log(counter);  //still shows 5 because updates with setCounter are asynchronous
    //  meaning React doesn’t update counter immediately. That’s because React batches state updates (to make rendering faster) and applies them later, not instantly.
    // Instead, it schedules an update and re-renders your component. So React puts this update in a queue and when it’s done with the current work, it re-runs your component with the new state.
    // During the same function call, counter is still the old value.
    // to see updated value use useEffect
  }

  return (
    <>
      <h1> react </h1>
      <h2> Counter value: {counter} </h2>

      <button 
      onClick={addValue}> Add Value {counter} </button>
      <br/>
      <button> Remove Value {counter} </button>
      <p> footer :{counter}</p>
    </>
  )
}

export default App
