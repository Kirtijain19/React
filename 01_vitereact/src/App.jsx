import { useState } from 'react'
import Chai from './Chai.jsx'

function App() {
  const username="kirti"

  return (
    <>
      <Chai/>
      <h1>My first react app through vite {username}</h1> 
    </>
  )
}
//it is evaluated expression {}, isme evaluated js likhte h
// puri js nhi likh skte like we cannot write if or loop inside {} kyuki vo directly uthke use hoga usme vo sb chije not allowed
export default App
