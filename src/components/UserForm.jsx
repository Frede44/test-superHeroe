import { useContext, useState } from "react";
import { UserContext } from "./UserContext";

export default function UserForm(){
    const [inputName, setInputName] = useState('')
    const { setName} = useContext(UserContext);

    function handleSubmit(e) {
        e.preventDefault();
        if(inputName.trim()) {
            setName(inputName);
            window.history.pushState({}, '', '/quiz');
            const navEvent = new PopStateEvent('popstate');
            window.dispatchEvent(navEvent);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2 style={{marginBottom: '2rem', fontSize: '2rem'}}>🦸‍♂️ Bienvenido 🦸‍♀️</h2>
            <p style={{marginBottom: '2rem', fontSize: '1.2rem', color: 'rgba(255,255,255,0.8)'}}>
                Descubre qué superhéroe se parece más a ti
            </p>
            <input
                type="text"
                value={inputName}
                onChange={(e) => setInputName(e.target.value)}
                placeholder="Ingresa tu nombre"
                required
            />
            <button type="submit">Comenzar Cuestionario</button>
        </form>
    );
}