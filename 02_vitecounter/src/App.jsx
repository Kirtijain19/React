import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// hooks
function App() {
  let [counter, setCounter]=useState(5)
  //let counter=5
  const incValue=()=>{
    //console.log("clicked", counter)

    if(counter+1<=20){
      document.querySelector('p').innerHTML=""
      setCounter(counter+1)


      // setCounter(counter+1)
      // setCounter(counter+1)
      // setCounter(counter+1)
      // setCounter(counter+1)
      // agar hum multiple times aise likhenge to vo ek bunch ki trh jaega aur ek hi baar execute hoga as we learned in fiber

      // but still if we want ki vo isi trh multiple times update ho
      // setCounter((prevCounter)=>prevCounter+1)
      // setCounter((prevCounter)=>prevCounter+1)
      // setCounter((prevCounter)=>prevCounter+1)
      // setCounter((prevCounter)=>prevCounter+1)
    }
    else{
      document.querySelector('p').innerHTML="cannot increase beyond 20"
    }
  }
  const decValue=()=>{
    if(counter-1>=0){
      document.querySelector('p').innerHTML=""
      setCounter(counter-1)
    }
    else{
      document.querySelector('p').innerHTML="cannot decrease beyond 0"
    }
  }
  return (
    <>
      <h1>Chai aur React</h1>
      <h2>Counter value: {counter}</h2>
      <button onClick={incValue}>increase value {counter}</button>
      <br />
      <button onClick={decValue}>decrease value {counter}</button>
      <p></p>
    </>
  )
}

export default App
