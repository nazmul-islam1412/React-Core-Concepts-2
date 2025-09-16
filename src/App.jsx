import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './counter'
import Batsman from './Batsman'
import Users from './users'
function App() {
  const [count, setCount] = useState(0)

  function handleMe(){
    alert("Clicked")
  }

const handleAdd5=(num)=>{
    const newNum=num+5;
    alert (newNum)

}

  const handleMe2 = () =>{
    alert("Clicked 2")
  }

  
  return (
    <>
     
      <h3>Vite + React</h3>
      <button onClick={handleMe}>Click Me</button>
      <button onClick={handleMe2}>
        Click Me 2
      </button>
      <button onClick={()=>{handleAdd5(10)}}>Click me 5</button>
      <Counter></Counter>
      <Batsman></Batsman>
      <Users></Users>
      
    </>
  )
}

export default App
