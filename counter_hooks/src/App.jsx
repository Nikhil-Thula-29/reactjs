import { useState } from "react";


function App() {

  let [counter,setCounter]=useState(0)


  const addValue=()=>{
       setCounter(prevCounter=>prevCounter+1)
       setCounter(prevCounter=>prevCounter+1)
       setCounter(prevCounter=>prevCounter+1)
       setCounter(prevCounter=>prevCounter+1)
       console.log(counter) //setCounter or setState is a asynchronous call so first console print and then setcounter returns.
  }

  const decValue=()=>{
    if(counter>0){
    setCounter(counter-1)
    }else{
      alert("Count can not be less than 0")
    }
  }

  return (
    <>
      <h2>Count: {counter}</h2>

      <button onClick={addValue}>Increment</button>
      <br/>
      <br/>
      <button onClick={decValue}>Decrement</button>
    </>
  )
}

export default App
