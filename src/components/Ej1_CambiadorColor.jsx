import { useState, useEffect} from 'react'
import Title from './Title'
import '../exercises.css'

const Ej1_CambiadorColor = () => { 

  const [color, setColor] = useState('#ffffff')

  useEffect(() => {
    document.body.style.backgroundColor = color
    return () => { document.body.style.backgroundColor = '' }
  }, [color])

  const handleClick = () => {
    const newColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')
    setColor(newColor)
  }

  return (
    <div style={{ backgroundColor: color, minHeight: '60vh', padding: '2rem' }}>
      <Title title="Cambiador de Color de Fondo" /> 
       <button className='btn-bg' onClick={handleClick}>Cambiar color</button>
    </div>
  )
}
 
export default Ej1_CambiadorColor 