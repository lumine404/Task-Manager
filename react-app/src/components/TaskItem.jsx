export default function TaskItem({task}){
    return (
        <>
            <input 
            type="checkbox"
            checked={task.completed}
            readOnly
            />
            <li className="task-item">{task.title}</li>
            <button>x</button>
        </>
    )
}