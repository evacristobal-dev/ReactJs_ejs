import { useState } from 'react'
import Title from './Title'
import '../exercises.css'

const Ej5_Calculadora = () => {

    const [num1, setNum1] = useState("")
    const [num2, setNum2] = useState("")
    const [result, setResult] = useState(null)
    const [error, setError] = useState("")

    const calculate = (operation) => {
        setError("")
        setResult(null)

        if (num1.trim() === "" || num2.trim() === "") {
            setError("Rellene ambos campos.")
            return
        } 

        const a = parseFloat(num1)
        const b = parseFloat(num2)

        if (isNaN(a) || isNaN(b)) {
            setError("Introduzca números válidos.")
        }

        let value 

        switch (operation) {
            case "add":
                value = a + b
                break
            case "substract":
                value = a - b 
                break
            case "multiply":
                value = a * b
                break
            case "divide":
                if (b === 0) {
                    setError("No se puede dividir entre 0.")
                    return
                }
                value = a / b
                break
            default:
                return
        }

        setResult(value)
    }

    
    return (
        <div>
            <Title title="Calculadora Sencilla" />

            <input 
                type='number'
                placeholder='Introduzca un número'
                value={num1}
                onChange={(e) => setNum1(e.target.value)}
            />

            <input 
                type='number'
                placeholder='Introduzca un número'
                value={num2}
                onChange={(e) => setNum2(e.target.value)}
            />

            <div className='operations'>
                <button className='btn-calc' onClick={() => calculate("add")}>Sumar</button>
                <button className='btn-calc' onClick={() => calculate("substract")}>Restar</button>
                <button className='btn-calc' onClick={() => calculate("multiply")}>Multiplicar</button>
                <button className='btn-calc' onClick={() => calculate("divide")}>Dividir</button>
            </div>

            {error && <p className="error">{error}</p>}
            {result !== null && <p>Resultado: {result}</p>}
        </div>
    )
}

export default Ej5_Calculadora