import {useState} from 'react'



export default function TaskForm({onAddTask}){
    const [inputValue, setInputValue] = useState('');
    function handleSubmit(e){
        e.preventDefault();
        if(inputValue.trim() !== ''){
            onAddTask(inputValue.trim());
            setInputValue('');
        }
    }
    return (
        <>
        <h1 className="task-heading">Task Manager</h1>
        <form className="task-form" onSubmit={handleSubmit}>
            <input 
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            id="task-input" 
            className="input-field" 
            placeholder="Enter a new task" required></input>
            <button type="submit" className="add-button">+</button>
        </form>
        </>

    )
}

