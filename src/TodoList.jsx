import {useState} from "react";


export default function TodoList(){
  let [todos , setTodos] = useState([]);
  let [newTodo , setNewTodo] = useState("");

  let addNewTask = () =>{
    // console.log("we have to add new task in todo");
    setTodos([...todos, newTodo]);
    setNewTodo("");
  } 

  let updateTodoValue =(event) =>{
       //console.log(event.target.value);
       setNewTodo(event.target.value);
  }
  return(
    <div>
     
      <input placeholder="add the task" value = {newTodo} onChange ={updateTodoValue}></input>
      <button onClick={addNewTask}>Add</button>
      <br></br><br></br>
      <hr>
      </hr>
      <br></br>
       <h4>Todo List</h4>
       <ul>
        {
          // todos.map((todo) =>{
          //   return <li>{todo}</li>
          // })

          todos.map((todo) =>(
            <li>{todo}</li>
          ))
        }
       </ul>
    </div>
  )
}