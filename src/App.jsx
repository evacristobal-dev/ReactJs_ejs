import './App.css'
import './index.css'
import './exercises.css'
import { useState } from 'react'
import Title from './components/Title.jsx'

import Home from './components/Home'
import Ej1_CambiadorColor from './components/Ej1_CambiadorColor'
import Ej2_ContadorClics from './components/Ej2_ContadorClics'
import Ej3_ListaDinamica from './components/Ej3_ListaDinamica'
import Ej4_FiltroBusqueda from './components/Ej4_FiltroBusqueda'
import Ej5_Calculadora from './components/Ej5_Calculadora'
import Ej6_Temporizador from './components/Ej6_Temporizador'
import Ej7_GeneradorPasswords from './components/Ej7_GeneradorPasswords'
import Ej8_ContadorPalabras from './components/Ej8_ContadorPalabras'
import Ej9_TodoLocalStorage from './components/Ej9_TodoLocalStorage'

// Mapa: ejercicio id -> component para renderizar
const views = {
  'ejercicio-1': Ej1_CambiadorColor,
  'ejercicio-2': Ej2_ContadorClics,
  'ejercicio-3': Ej3_ListaDinamica,
  'ejercicio-4': Ej4_FiltroBusqueda,
  'ejercicio-5': Ej5_Calculadora,
  'ejercicio-6': Ej6_Temporizador,
  'ejercicio-7': Ej7_GeneradorPasswords,
  'ejercicio-8': Ej8_ContadorPalabras,
  'ejercicio-9': Ej9_TodoLocalStorage,
}

function App() {
  const [currentView, setCurrentView] = useState("home") 

  const ActiveComponent = views[currentView]

  return (
    <div>
      {currentView !== 'home' && (
        <button className='btn-index' onClick={() => setCurrentView('home')}>Volver al inicio</button>
      )}

      {currentView === 'home' ? (
        <Home goTo={setCurrentView} />
      ) : (
        <ActiveComponent />
      )}
    </div>
  )
}

export default App