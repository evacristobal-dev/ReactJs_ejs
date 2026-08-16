const exercices = [
    { id: 'ejercicio-1', name: '1. Cambiador de Color de Fondo' },
    { id: 'ejercicio-2', name: '2. Contador de Clics' },
    { id: 'ejercicio-3', name: '3. Lista Dinámica' },
    { id: 'ejercicio-4', name: '4. Filtro de Búsqueda en Tiempo Real' },
    { id: 'ejercicio-5', name: '5. Calculadora Sencilla' },
    { id: 'ejercicio-6', name: '6. Temporizador con Inicio, Pausa y Reinicio' },
    { id: 'ejercicio-7', name: '7. Generador de Contraseñas Aleatorias' },
    { id: 'ejercicio-8', name: '8. Contador de Palabras y Caracteres' },
    { id: 'ejercicio-9', name: '9. Lista de Tareas con LocalStorage' },
]

const Home = ({ goTo }) => (
    <div>
        <h1>Ejercicios cortos usando React</h1>
        <ul className="index-list">
            {exercices.map((ex) => (
                <li key={ex.id}>
                    <button onClick={() => goTo(ex.id)}>{ex.name}</button>
                </li>
            ))}
        </ul>
    </div>
)

export default Home