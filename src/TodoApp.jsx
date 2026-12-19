import { useState } from "react";

function TodoApp() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn HTML", done: false },
    { id: 2, text: "Learn CSS", done: true },
  ]);

  const [text, setText] = useState("");

  // Step 2: a function to add a todo
  function addTodo() {
    if (text.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: text,
      done: false
    };

    setTodos([...todos, newTodo]);
    setText("");
  }

  // Step 3: a function to flip done
  function toggleTodo(id) {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, done: !todo.done }
          : todo
      )
    );
  }

  // Step 4: a function to delete a todo
  function deleteTodo(id) {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  return (
    <div>
      {/* Step 2: the input and the Add button */}
      <input
        placeholder="New todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={addTodo}>Add</button>

      {/* Step 1, 3 and 4: the list */}
      <ul>
        {todos.map(todo => (
          <li key={todo.id} className={todo.done ? "done" : ""}>
            <span onClick={() => toggleTodo(todo.id)}>
              {todo.text}
            </span>

            <button onClick={() => deleteTodo(todo.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      {/* Step 5: the "left" count */}
      <p>{todos.filter(todo => !todo.done).length} left</p>
    </div>
  );
}

export { TodoApp };
