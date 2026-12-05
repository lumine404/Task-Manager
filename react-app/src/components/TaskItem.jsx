export default function TaskItem({task, onDeleteTask, onToggleTask, onEditTask}){
    return (
        <>
            <li className="task-item">
                <input type="checkbox" onChange={() => onToggleTask(task.id)} checked={task.completed} />
                <span>{task.title}</span>
                <button onClick={() => {
                    const newTitle = prompt("Edit task", task.title);
                    if(newTitle !== null && newTitle.trim() !== ''){
                        onEditTask(task.id, newTitle.trim());
                    }
                }}>Edit</button>
                <button onClick={() => onDeleteTask(task.id)}>x</button>
            </li>
        </>
    )
}