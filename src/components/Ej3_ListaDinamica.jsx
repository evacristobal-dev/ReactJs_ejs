import { useState } from 'react'
import Title from './Title'
import '../exercises.css'

const Ej3_ListaDinamica = () => {

    const [texto, setTexto] = useState("")
    const [items, setItems] = useState([])

    const addItem = () => {
        if (texto.trim() === "") return
        setItems([...items, { id: Date.now(), texto: texto.trim() }])
        setTexto("")
    }

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            addItem()
        }
    }

    const removeItem = (id) => {
        setItems(items.filter((item) => item.id !== id)) //mantiene el array con los item cuyo id es diferente al id del item a eliminar
    }

    return (
        <div>
            <Title title="Lista Dinámica" />
            <div>
                <input 
                    value={texto}
                    onChange={(e) => setTexto(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <button onClick={addItem}>Agregar</button>

                <ul className='items-list'>
                    {items.map((item) => (
                        <li key={item.id}>
                            {item.texto}
                            <button onClick={() => removeItem(item.id)}>Eliminar</button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default Ej3_ListaDinamica