import { useState, useEffect, useRef } from 'react'
import Title from './Title'
import '../exercises.css'

const Ej9_TodoLocalStorage = () => {

    const [tasks, setTasks] = useState([])
    const [taskText, setTaskText] = useState("")
    const isFirstRun = useRef(true) // rastrea si es la primera ejecución del efecto de guardado

    // se ejecuta una sola vez al montar --> carga las tareas guardadas al montar
    useEffect(() => {
        const savedTasks = JSON.parse(localStorage.getItem("tasks")) || []
        setTasks(savedTasks)
    }, [])

    // se ejecuta cada vez que "tasks" cambia --> guarda en localStorage
    useEffect(() => {
        if (isFirstRun.current) {
            isFirstRun.current = false
            return // se salta el guardado la primera vez (evita sobrescribir con [])
        } 
        localStorage.setItem("tasks", JSON.stringify(tasks))
    }, [tasks])

    const addTask = () => {
        if (taskText.trim() === "") return

        const newTask = {
            id: Date.now(),
            text: taskText.trim(),
            completed: false,
        }

        setTasks([...tasks, newTask])
        setTaskText("")
    }

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            addTask()
        }
    }

    // marcar tarea como completada sin mutar el array
    const toggleTask = (id) => {
        setTasks(
            tasks.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        )
    }

    const clearCompleted = () => {
        setTasks(tasks.filter((task) => !task.completed))
    }

    return (
        <div>
            <Title title="Lista de Tareas con LocalStorage" />

            <div className='container-tareas'>
                <div className='input-container'>
                    <input
                        id='taskInput'
                        type='text'
                        placeholder='Nueva tarea'
                        value={taskText}
                        onChange={(e) => setTaskText(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <button className="btn-task" onClick={addTask}>Añadir</button>
                </div>

                    <ul id="taskList">
                        {tasks.map((task) => (
                            <li key={task.id}>
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => toggleTask(task.id)}
                                />
                                <span className={task.completed ? "completed" : ""}>
                                    {task.text}
                                </span>
                            </li>
                        ))}
                    </ul>

                    <button className='clear-btn' onClick={clearCompleted}>Limpiar tareas completadas</button>
            </div>
        </div>
    )    
}

export default Ej9_TodoLocalStorage