import { useState, useCallback, useEffect, useRef } from 'react'

function App() {
  const [length, setLength] = useState(8)
  const [numAllowed, setNumAllowed]=useState(false)
  const [charAllowed, setCharAllowed]=useState(false)
  const [password, setPassword]=useState("")

  //useRef, ache user experience ke liye we have used it
  const passwordRef=useRef(null)

  // useCalllback is a react hook that lets you cache a function definition between re-renders.. synatx: useCallback(function, dependencies)
  const passwordGenerator=useCallback(()=>{
    let pass=""
    let str="qwertyuiopasdfghjklzxcvbnmQWER TYUIOPASDFGHJKLZXCVBNM"
    if(numAllowed) str+="0123456789"
    if(charAllowed) str+="!@#$%^&*_"

    for(let i=1; i<=length; i++)
    {
      let char=Math.floor(Math.random()*str.length+1)
      pass+=str.charAt(char)
    }
    setPassword(pass)
  }, [length, numAllowed, charAllowed, setPassword])


  const copyPasswordToClipboard=useCallback(()=>{
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0,101)
    window.navigator.clipboard.writeText(password)
  }, [password  ])

  // useEffect is a react hook that lets you snychronize a component with an external system
  // jab page load hoga tb ye run hoga baki agar dependency array me kisi ke sath kcuh change hua to ye call hoga
  useEffect(()=>{passwordGenerator()},[length, numAllowed, charAllowed, passwordGenerator])
  return (
    <>
      <div className='w-full max-w-md rounded-lg text-orange-500 bg-gray-800 mx-auto my-8 px-4 shadow-md'>
        <h1 className='text-white text-4xl text-center my-3'>Password Generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4'>
          <input type="text" value={password} className='outline-none w-full py-1 px-3 bg-white' placeholder='password' readOnly ref={passwordRef}/>
          <button onClick={copyPasswordToClipboard} className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>copy</button>
        </div>
        <div className='flex test-sm gap-x-2'>
          <div className='flex items-center '>
            <input type="range" min={6} max={100} value={length} className='cursor-pointer'onChange={(e)=>{setLength(e.target.value)}} /> <label>Length:{length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type="checkbox" defaultChecked={numAllowed} id='numberInput' onChange={()=>{setNumAllowed((prev)=>!prev)}} /> <label htmlFor="numberInput">Numbers</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type="checkbox" defaultChecked={charAllowed} id='charInput' onChange={()=>{setCharAllowed((prev)=>!prev)}} /> <label htmlFor="charInput">Characters</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App