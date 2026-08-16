import { useState } from 'react'
import Title from './Title'

const Ej8_ContadorPalabras = () => {

    const [text, setText] = useState("")
    
    const characterCount = text.replace(/\s/g, "").length

    const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length

    return (
        <div>
            <Title title="Contador de Palabras y Caracteres" />

            <textarea
                className="parrafo"
                placeholder="Escribe algo..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <p>Palabras: {wordCount}</p>
            <p>Caracteres: {characterCount}</p>
        </div>
    )
}

export default Ej8_ContadorPalabras