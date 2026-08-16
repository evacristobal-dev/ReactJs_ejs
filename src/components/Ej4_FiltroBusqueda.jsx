import { useState } from 'react'
import Title from './Title'
import '../exercises.css'

const Ej4_FiltroBusqueda = () => {

    const items = [
        "Gato",
        "Perro",
        "León",
        "Guepardo",
        "Libélula",
        "Lagarto",
        "Lechuza",
        "Periquito",
        "Caballo",
        "Caballito de mar"
    ]

    const [search, setSearch] = useState("")
    const [isFocus, setIsFocus] = useState(false) // focus false por defecto para no mostrar los items

    const filteredItems = items.filter((item) =>
        item.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div>
            <Title title="Filtro de Búsqueda en Tiempo Real" />
            <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onFocus={() => setIsFocus(true)}  //focus true al situarnos en el input
                onBlur={() => setIsFocus(false)} 
            />

            {isFocus && (   
                <ul className="lista">
                    {filteredItems.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default Ej4_FiltroBusqueda