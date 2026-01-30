import React, { useState } from 'react';

function ToDoList() {
    const [task, setTasks] = useState(["Add task", "delete","edit"]);
    const [newTask, setNewTask] = useState("");

    function handleChange(event) {
        setNewTask(event.target.value);
    }

    function addTask() {

        if(newTask.trim() !== "") {
            setTasks(t => [...t, newTask]);
        setNewTask("");
        }
        
    }

    function deleteTask(index) {
        const updatedTasks = task.filter((_,i) => i !== index)
        setTasks(updatedTasks);
    }

    return (
    <div className='todolist'>
        <h1>To Do List</h1>
        <input type="text" 
            placeholder='Enter a task...'
            value={newTask}
            onChange={handleChange}/>

        <button onClick={addTask}>ADD TASK</button>

        <ol>
            {task.map((task, index) =>
            <li key={index}>
                <span className="text">{task}</span>
                <button onClick={() => deleteTask(index)}>DELETE</button>
            </li>
        )}
            </ol>    
        </div>
    )
}

export default ToDoList;