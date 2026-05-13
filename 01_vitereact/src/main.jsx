import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

import {jsx as _jsx} from "react/jsx-runtime.js"

function myApp(){
  return(
    <div>
      <h1>Custom app</h1>
    </div>
  )
}
// const reactElement = {
//     type: 'a',
//     props: {
//         href: 'https://google.com',
//         target: '_blank'
//     },
//     children: 'click me to visit google'
// }
const anotherElement=(
  <a href="https://google.com" target='_blank'>google</a>
)

const myUser="kirti jain"

// using predefined type syntax ab hum render me reactElement likhenge to it will work
// type, key, ref, props
const reactElement=React.createElement(
  'a',
  {href:'https://google.com', target:'_blank'},
  'click me to open google',
  myUser
)
createRoot(document.getElementById('root')).
render(
  <StrictMode>
    <App/>
  </StrictMode>,
)
// myApp() aise bhi chal jaega render ke andar but krna aise h <myApp/>
// ultimately ye reactElement jse object me change hota h
// lekin agr directly hum reactelement render me likhe it won't work
// kyuki vo kuch aur type kuch aur syntax expect krra hoga
// ye anotherElement chal jaega lekin