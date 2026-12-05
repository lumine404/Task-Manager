export default function TaskList({tasks}){

    return(
        <>
        <ul>
            {tasks.map(task => (
                <TaskItem key={tasks.id} task={task} />
            ))}
        </ul>
        </>
    )
}