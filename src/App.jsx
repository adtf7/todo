import {app,mainHeading,input,todos,todo,left,right} from './app.module.css'
import { useState } from 'react'

export default function App() {

  const [Todos,setTodos] = useState([])
  const [Todo,setTodo] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editingText, setEditingText] = useState('')
 let count=Todos.length
  const addTodo = ()=>{
    if(!Todo.trim()) return
   
    setTodos([
      ...Todos,
      {id:Date.now(), text:Todo, status:false}
    ])

    setTodo('')
  }

  const deleteTodo = (id)=>{
    setTodos(Todos.filter(t => t.id !== id))
  }

  const toggleTodo = (id,checked)=>{
    setTodos(
      Todos.map(t =>
        t.id === id ? {...t, status:checked} : t
      )
    )
  }

  const updateTodo = (id, newText)=>{
    setTodos(
      Todos.map(t =>
        t.id === id ? {...t, text:newText} : t
      )
    )
    setEditingId(null)
    setEditingText('')
  }

  return (
    <div className={app}>

      <div className={mainHeading}>
        <h1>ToDo List</h1>
        <h2>WELCOME {new Date().toLocaleDateString()}</h2>
      </div>
   
      <div className={input}>
        <input
          value={Todo}
          onChange={(e)=>setTodo(e.target.value)}
          placeholder="🖊️ Add item..."
          type="text"
          
        />
        <i onClick={addTodo}  className="fas fa-plus"></i>
        <p>{count}</p>
      </div>

      <div className={todos}>
       
        {
        Todos.map((v)=>( 
        
          <div key={v.id} className={todo}>

            <div className={left}>
              <input
                type="checkbox"
                checked={v.status}
                onChange={(e)=>toggleTodo(v.id,e.target.checked)}
               
              />

              {editingId === v.id ? (
                <input
                  value={editingText}
                  onChange={(e)=>setEditingText(e.target.value)}
                 
                  autoFocus
                  disabled={!v.status}
                />
              ) : (
                <p style={{
                  textDecoration: v.status ? "line-through" : "none"
                }}>
                  {v.text}
                </p>
                
              )}
            </div>

            <div className={right}>
              {editingId === v.id ? (
                <>
                  <i
                    onClick={()=>updateTodo(v.id, editingText)}
                    className="fas fa-check"
                  ></i>
                  <i
                    onClick={()=>{
                      setEditingId(null)
                      setEditingText('')
                    }}
                    className="fas fa-times"
                  ></i>
                </>
              ) : (
                <>
                  <i
                    onClick={()=>{
                      setEditingId(v.id)
                      setEditingText(v.text)
                    }}
                    className="fas fa-edit"
                  ></i>
                  <i
                    onClick={()=>deleteTodo(v.id)}
                    className="fas fa-times"
                  ></i>
                </>
              )}
            </div>

          </div>
        ))}

      </div>

    </div>
  )
}