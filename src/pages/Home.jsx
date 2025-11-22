import { useState } from "react";

export default function Home () {
  const [todo, setTodo] = useState("")
  const [todoList, setTodoList] = useState([])


  function addTodo () {
    if (todo.trim() === "") return;
    setTodoList([...todoList, todo]);
    setTodo("");
    // console.log(todoList) Why does this sort of log one step behind?
  }

  function deleteTodo (index) {
    setTodoList(todoList.filter((_, i) => i !== index))
  }

  return (
      <div style={{
        minHeight: '100vh',
        backgroundColor: 'gray',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '40px 16px'
      }
      }>
        <h1 style={{
          fontWeight: 'bold',
          marginBottom: '24px'
        }}>Simple Todo App</h1>

        {/* Input + Button */}

        <div style={{
          display: 'flex',
          gap: '12px',
          width: '100%',
          marginBottom: '32px'
        }}>
          
          <input type="text" value={todo} placeholder="Enter a todo..." style={{
            display: 'flex',
            padding: '8px',
            border: '2px solid gray'
          }} onChange={(e) => setTodo(e.target.value)}/>

          <button style={{
            backgroundColor: 'blue',
            color: 'white',
            padding: '8px 4px',
          }} onClick={addTodo}>Add</button>
        </div>

        {/* Todo List */}
        <ul>
          {todoList.map((listItem, index) => (
            <li style={{
              backgroundColor: 'white',
              border: '2px solid black',
              display: 'flex',
              justifyContent: 'center', 
              alignItems: 'center'
            }} key={index}>
              <span>{listItem}
                <button style={{
                  backgroundColor: 'red',
                }} onClick={() => deleteTodo(index)}> Delete</button>
              </span>
            </li>
          ))}
        </ul>
      </div>
  )
}