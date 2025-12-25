import React, { useEffect, useState } from "react";
import "./App.css";
import {AiOutlineDelete, AiOutlineCheck} from 'react-icons/ai';
function App() {
  const [isCompleteScreen, setIsCompleteScreen] = useState(false);
  const [allTodos, setAllTodos] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const handleAddTodo = () => {
    const trimmedTitle = newTitle.trim();
    const trimmedDescription = newDescription.trim();
    
    if (!trimmedTitle) {
      alert('Please enter a task title');
      return;
    }
    
    let newTodoItem = {
      id: Date.now(),
      title: trimmedTitle,
      description: trimmedDescription,
      isCompleted: false
    }
    setAllTodos([...allTodos, newTodoItem]);
    setNewTitle('');
    setNewDescription('');
    localStorage.setItem('todolist', JSON.stringify([...allTodos, newTodoItem]));
  };

  useEffect(() => {
    let savedTodos = localStorage.getItem('todolist');
    if (savedTodos) {
      setAllTodos(JSON.parse(savedTodos));
    }
  }, []);

  const handleDeleteTodo = (id) => {
    if (!confirm('Are you sure you want to delete this task?')) {
      return;
    }
    let reducedTodos = allTodos.filter((todo) => todo.id !== id);
    setAllTodos(reducedTodos);
    localStorage.setItem('todolist', JSON.stringify(reducedTodos));
  };
  const handleComplete = (id) => {
    let now = new Date();
    let dd = String(now.getDate()).padStart(2, '0');
    let mm = String(now.getMonth() + 1).padStart(2, '0');
    let yyyy = now.getFullYear();
    let hh = String(now.getHours()).padStart(2, '0');
    let min = String(now.getMinutes()).padStart(2, '0');
    let sec = String(now.getSeconds()).padStart(2, '0');
    let completedTime = `${dd}/${mm}/${yyyy} ${hh}:${min}:${sec}`;
    let updatedTodos = allTodos.map((todo, i) => {
      if (todo.id === id) {
        return {
          ...todo,
          isCompleted: true,
          completedTime: completedTime
        };
      }
      return todo;
    });
    setAllTodos(updatedTodos);
    localStorage.setItem('todolist', JSON.stringify(updatedTodos));
  };
  return (
    <div className="App">
      <h1>My Todo</h1>
      <h3 className="welcome-title">Welcome to your todo list application!</h3>
      <div className = 'todo-wrapper'>
        <div className = 'todo-input'>
          <div className = 'todo-input-item'>
            <label>Title</label>
            <input type = 'text' value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="What's the task title"/>
          </div>
          <div className = 'todo-input-item'>
            <label>Description</label>
            <input type = 'text' value={newDescription} onChange={(e) => setNewDescription(e.target.value)} placeholder="What's the task description"/>
          </div>
          <div className = 'todo-input-item'>
            <button type='button' onClick={handleAddTodo} className="primaryBtn">Add</button>
          </div>
        </div>
        <div className="btn-area">
            <button className={`secondaryBtn ${isCompleteScreen===false && 'active'}`} 
            onClick={() => setIsCompleteScreen(false)}>Todo
            </button>
            <button className={`secondaryBtn ${isCompleteScreen===true && 'active'}`} 
            onClick={() => setIsCompleteScreen(true)}>Completed
            </button>
        </div>
        <div className="todo-list">
          {isCompleteScreen === false ? allTodos.filter(todo => !todo.isCompleted).map((todo, index) => {
            return (
              <div className="todo-list-item" key={todo.id}>
                <div>
                  <h3>{todo.title}</h3>
                  <p>{todo.description}</p>
                </div>
                <div>
                  <AiOutlineDelete className="icon" onClick={() => handleDeleteTodo(todo.id)} />
                  <AiOutlineCheck className="check-icon" onClick={() => handleComplete(todo.id)} />
                </div>
              </div>
            );
          }) : allTodos.filter(todo => todo.isCompleted).map((todo, index) => {
            return (
              <div className="todo-list-item" key={todo.id}>
                <div className="todo-list-item-completed">
                  <h3>{todo.title}</h3>
                  <p>{todo.description}</p>
                  <p style={{fontSize: '14px', color: 'white'}}>Completed at: {todo.completedTime}</p>
                </div>
                <div>
                  <AiOutlineDelete className="icon" onClick={() => handleDeleteTodo(todo.id)} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App;
