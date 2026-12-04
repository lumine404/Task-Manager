export default function TaskForm({onAddTask}){
    return (
        <>
        <h1 className="task-form">Task Manager</h1>
        <form>
            <input type="text" id="task-input" className="input-field" placeholder="Enter a new task" required></input>
            <button type="submit" className="add-button">+</button>
        </form>
        </>

    )
}

