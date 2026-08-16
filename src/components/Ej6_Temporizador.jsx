import { useState, useEffect, useRef } from 'react'
import Title from './Title'
import '../exercises.css'

const Ej6_Temporizador = () => {

    const [seconds, setSeconds] = useState(0)
    const [isRunning, setIsRunning] = useState(false)
    const intervalRef = useRef(null) // guardamos un valor que persiste entre renders sin que su cambio provoque un nuevo render

    useEffect(() => {
        if (isRunning) {
            // guardamos el id numérico del intervalo
            intervalRef.current = setInterval(() => {
                // se repite esta function cada 1s y va sumando 1
                setSeconds((sec) => sec + 1)
            }, 1000) 
        }

        // Detenemos setInterval() y pasamos como argumento el id del intervalo a detener --> se ejecuta al pausar o al desmontar el componente
        return () => clearInterval(intervalRef.current)
    }, [isRunning])

    const start = () => setIsRunning(true)
    const pause = () => setIsRunning(false)
    const reset = () => {
        setIsRunning(false)
        setSeconds(0)
    }

    const formatTime = (totalSeconds) => {
        const hrs = Math.floor(totalSeconds / 3600)
        const mins = Math.floor((totalSeconds % 3600) / 60)
        const secs = totalSeconds % 60

        // mantenemos el formato 00:00:00
        const pad = (num) => String(num).padStart(2, '0') 

        return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`
    }

    return (
        <div>
            <Title title="Temporizador" />

            <h2>{formatTime(seconds)}</h2>

            <div>
                <button className="btn-temp" onClick={start}>Start</button>
                <button className="btn-temp" onClick={pause}>Pause</button>
                <button className="btn-temp" onClick={reset}>Reset</button>
            </div>

        </div>
    )
}

export default Ej6_Temporizador