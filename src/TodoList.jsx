import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function TodoList() {
  let [todos, setTodos] = useState([
    { task: "sample-task", id: uuidv4(), isDone: false }
  ]);
  let [newTodo, setNewTodo] = useState("");

  // Add a new task
  let addNewTask = () => {
    if (!newTodo.trim()) return; // prevent empty
    setTodos((prevTodos) => [
      ...prevTodos,
      { task: newTodo, id: uuidv4(), isDone: false }
    ]);
    setNewTodo("");
  };

  // Update text input value
  let updateTodoValue = (event) => {
    setNewTodo(event.target.value);
  };

  // Delete a task
  let deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  // Mark ALL tasks done (uppercase + strike-through)
  let markAllDone = () => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => ({
        ...todo,
        task: todo.task.toUpperCase(),
        isDone: true
      }))
    );
  };

  // Mark ONE task done
  let markAsDone = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? { ...todo, isDone: true, task: todo.task.toUpperCase() }
          : todo
      )
    );
  };

  return (
    <div>
      <h2>Todo List</h2>

      <input
        placeholder="Add a task"
        value={newTodo}
        onChange={updateTodoValue}
      />
      <button onClick={addNewTask}>Add</button>

      <br />
      <br />
      <hr />
      <br />

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span
              style={
                todo.isDone ? { textDecorationLine: "line-through" } : {}
              }
            >
              {todo.task}
            </span>
            &nbsp;&nbsp;&nbsp;
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
            <button onClick={() => markAsDone(todo.id)}>Mark As Done</button>
          </li>
        ))}
      </ul>

      <button onClick={markAllDone}>Mark All Done</button>
    </div>
  );
}
