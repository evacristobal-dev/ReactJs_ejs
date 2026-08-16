import { useState } from 'react'
import Title from './Title'

const Ej7_GeneradorPasswords = () => {

    const [length, setLength] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const generatePassword = () => {
        setError("")
        setPassword("")

        const len = parseInt(length, 10)

        if (length.trim() === "" || isNaN(len) || len < 4) {
            setError("Error: ingrese un número igual o superior a 4")
            return
        } 

        const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-={}[]<>?"
    
        let newPassword = ""
        for (let i = 0; i < len; i++) {
            // en cada recorrido, guardamos una posición aleatoria del string characters
            const randomIndex = Math.floor(Math.random() * characters.length)
            // agregamos
            newPassword += characters[randomIndex]
            }

        setPassword(newPassword) 
    }
    
    return (
        <div>
            <Title title="Generador de Contraseñas Aleatorias" />

            <input 
                id='length-password'
                type='number'
                placeholder='Longitud contraseña'
                value={length}
                onChange={(e) => setLength(e.target.value)}
            />

            <button className='btn-generar' onClick={generatePassword}>Generar contraseña</button>   

            {error && <p className="error">{error}</p>}
            {password && <p>Contraseña: {password}</p>}

        </div>
    )
}

export default Ej7_GeneradorPasswords