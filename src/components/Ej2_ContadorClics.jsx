import { useState } from 'react'
import Title from './Title'
import '../exercises.css'

const Ej2_ContadorClics = () => {

    const [clics, setClics] = useState(0)

    const handleClick = () => {
        setClics(clics + 1)
    }

    return (
        <div>
            <Title title="Contador de Clics" />
            <div className="contador">
                <button className='btn-clics' onClick={handleClick}>Contar Clics</button>  
                <p className='clics'>Clics: {clics}</p>
            </div>
        </div>
    )
}

export default Ej2_ContadorClics

