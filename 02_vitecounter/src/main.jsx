import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
// createRoot ek dom like structure create krta h, main dom aur apne dom ko compare krke UI pe keval vo chije update krta h jinme change ho, jbki browser dom pura page reload krta h
// ab virtual dom exist nhi krta, fiber use hota h usko implement krne ke liye
// reason: 1 sec pe koi update aaya 2 sec pe kuch aur to bar bar update krne ki jgh final result accordingly update krna
// features: ability to pause, abort or reuse work as new updates come in, ability to assign priority to different types of updates
// reconciliation: the algorithm react uses to differentiate one tree with another to determine which parts need to be changed
// reconciliation is the algo behind what is understood as virtual dom
// differentiating of lists is performed using keys. keys should be stable, predictable and unique

// key points:
// in a UI, its not necessary for every update to be applied immediately, infact it can be wasteful, causing frames to drop and degrading user experience
// different types of updates have different priorities
// a push based approach requires the app (you, the programmer) to decide how to schedule work
// a pull based approach allows the framework (react) to be smart and amke those decisions