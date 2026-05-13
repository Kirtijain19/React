import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { TodoProvider } from './contexts'
import { TodoForm, TodoItem } from './components'

function App() {
  const [todos,setTodos]=useState([])

  const addTodo=(todo)=>{
    // setTodos(todo)    agar aise likehnge to todos array me se purane sare todo delete ho jaenge which is not desirable
    setTodos((prev)=>[{id:Date.now(), ...todo}, ...prev])
    // todo itself is an object
  }

  const updateTodo=(id,todo)=>{
    setTodos((prev)=>prev.map((prevTodo)=>(prevTodo.id===id ? todo : prevTodo)))
    // map lgaenge to har ek todo mil jaega, har ek todo ek object hai, ahr object ke andar ek id h
  }

  const deleteTodo=(id)=>{
    setTodos((prev)=>prev.filter((prevTodo)=>prevTodo.id!==id))
  }

  const toggleComplete=(id)=>{
    setTodos((prev)=>prev.map((prevTodo)=>prevTodo.id===id ?  {...prevTodo, completed:!prevTodo.completed}: prevTodo))
  }



  useEffect(() => {
    const todos=JSON.parse(localStorage.getItem("todos"))

    if(todos && todos.length>0)
    {
      setTodos(todos)
    }
  }, [])
  // jab hum apna page refresh kare ya load kare aur agar already bane hue kuch todos h to vo show hone chahiye,
  // that's why we are using useEffect here
  // local storage se data get ya set krte time convert it to JSON explicitly, kyuki vha vo string me store hota h

  useEffect(()=>{
    localStorage.setItem("todos", JSON.stringify(todos ))
  },[todos])


  
  return (
    <TodoProvider value={{todos, addTodo, updateTodo, deleteTodo, toggleComplete}}>
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
          <div className="mb-4">
            {/* Todo form goes here */}
            <TodoForm/>
          </div>
          <div className="flex flex-wrap gap-y-3">
            {/*Loop and Add TodoItem here */}
            {todos.map((todo)=>(
              <div key={todo.id} className='w-full'>
                <TodoItem todo={todo}/>

              </div>
            ))}
          </div>
        </div>
      </div>
    </TodoProvider>
  )
}

export default App
