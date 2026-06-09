import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)
  let myObj={
    userName:"Nikhil",
    age:21
  }

  return (
    <>
      <h1 className='bg-green-400 p-4 text-black rounded'>Nikhil Thula</h1> 
      <Card userName="Nikhil Thula" obj={myObj} btnTxt="Click Me!"/>    
    </>
  )
}

export default App
