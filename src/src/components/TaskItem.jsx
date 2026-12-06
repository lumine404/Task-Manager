export default function TaskItem({task, onDeleteTask, onToggleTask, onEditTask}){
    return (
        <>
            <li className="task-item">
                <input className="task-checkbox" type="checkbox" onChange={() => onToggleTask(task.id)} checked={task.completed} />
                <span  className={`task-title ${task.completed ? 'completed' : ''}`}>{task.title}</span>
                <button className="edit-button" onClick={() => {
                    const newTitle = prompt("Edit task", task.title);
                    if(newTitle !== null && newTitle.trim() !== ''){
                        onEditTask(task.id, newTitle.trim());
                    }
                }}>Edit</button>
                <button className="delete-button" onClick={() => onDeleteTask(task.id)}>x</button>
            </li>
        </>
    )
}