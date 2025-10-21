import { Link } from "react-router-dom"


export default function Header(){
    return(
        <header>
            <p>
                ¿Qué superhéroe eres?
            </p>

            <nav>
                <Link to="/">Inicio</Link>
                <button onClick={() => window.location.reload()}>Reinicio</button>
                <Link to="/quiz">Cuestionario</Link>
                
            </nav>
        </header>
    )
}