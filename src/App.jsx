
import { useEffect, useState } from 'react'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Question from './components/Question'
import Results from './components/Results'
import { UserProvider } from './components/UserContext'
import { Route, Routes } from 'react-router-dom'
import UserForm from './components/UserForm'

function App() {

 const preguntas = [
  {
    question: "¿Cuál es tu color favorito?",
    options: ["Rojo 🔴", "Azul 🔵", "Verde 🟢", "Amarillo 🟡"],
  },
  {
    question: "¿Cuál es tu animal favorito?",
    options: ["Perro 🐶", "Gato 🐱", "Pájaro 🐦", "Pez 🐟"],
  },
  {
    question: "¿Qué superpoder preferirías?",
    options: ["Volar 🕊️", "Superfuerza 💪", "Teletransportación 🌌", "Velocidad ⚡"],
  },
  {
    question: "¿Qué estación del año te gusta más?",
    options: ["Verano ☀️", "Invierno ❄️", "Primavera 🌸", "Otoño 🍂"],
  },
  {
    question: "¿Cuál es tu bebida favorita?",
    options: ["Café ☕", "Té 🍵", "Refresco 🥤", "Agua 💧"],
  },
  {
    question: "¿Cuál es tu pasatiempo favorito?",
    options: ["Leer 📚", "Deportes 🏀", "Videojuegos 🎮", "Arte 🎨"],
  },
  {
    question: "¿Qué lugar preferirías visitar?",
    options: ["Ciudad 🏙️", "Montaña 🏔️", "Playa 🏖️", "Bosque 🌳"],
  },
  {
    question: "¿Qué tipo de música prefieres?",
    options: ["Rock 🎸", "Pop 🎤", "Clásica 🎻", "Electrónica 🎧"],
  },
  {
    question: "¿Qué elemento te representa más?",
    options: ["Fuego 🔥", "Agua 🌊", "Tierra 🌱", "Aire 🌪️"],
  },
  {
    question: "¿Cuál es tu época favorita del día?",
    options: ["Mañana 🌅", "Tarde 🌇", "Noche 🌃", "Madrugada 🌌"],
  },
  {
    question: "¿Cuál es tu estilo de lucha?",
    options: ["Puños 👊", "Tecnología 🤖", "Sigilo 🕵️", "Poderes Cósmicos 🌠"],
  },
  {
    question: "¿Qué valor te representa mejor?",
    options: ["Valentía 🦁", "Inteligencia 🧠", "Lealtad 🤝", "Misterio 🕶️"],
  },
  {
    question: "Si fueras un líder, ¿cómo gobernarías?",
    options: ["Con justicia ⚖️", "Con estrategia 🧭", "Con fuerza 🛡️", "Con carisma 🌟"],
  },
  {
    question: "¿Qué tipo de traje usarías?",
    options: ["Capa 🦸", "Armadura ⚙️", "Ropa táctica 🥷", "Casual 👕"],
  },
  {
    question: "¿Cuál es tu lugar ideal para una base secreta?",
    options: ["Cueva 🕳️", "Torre 🏰", "Laboratorio 🧪", "Nave espacial 🚀"],
  },
  {
    question: "¿Qué tipo de historia prefieres?",
    options: ["Épica 🏆", "Oscura 🌑", "Tecnológica 🧠", "Divertida 😂"],
  },
  {
    question: "¿Cuál es tu mayor fortaleza?",
    options: ["Coraje 🦸", "Ingenio 🧠", "Determinación 💥", "Encanto ✨"],
  },
];

// 🎯 Añadimos más superhéroes
const keywords = {
  Superman: "Superman",
  Spiderman: "Spiderman",
  Batman: "Batman",
  Ironman: "Ironman",
  WonderWoman: "Wonder Woman",
  Flash: "The Flash",
  Aquaman: "Aquaman",
  Thor: "Thor",
  CaptainAmerica: "Captain America",
  BlackPanther: "Black Panther",
  DoctorStrange: "Doctor Strange",
  GreenLantern: "Green Lantern",
  Deadpool: "Deadpool",
  BlackWidow: "Black Widow",
  ScarletWitch: "Scarlet Witch",
};

// 🆔 IDs de ejemplo (puedes cambiarlos por los reales de tu API si usas una)
const idwords = {
  Superman: 644,
  Spiderman: 620,
  Batman: 70,
  Ironman: 346,
  WonderWoman: 720,
  Flash: 265,
  Aquaman: 38,
  Thor: 659,
  CaptainAmerica: 149,
  BlackPanther: 106,
  DoctorStrange: 226,
  GreenLantern: 306,
  Deadpool: 213,
  BlackWidow: 107,
  ScarletWitch: 579,
};

// 🌟 Mapeo de respuestas → superhéroes
const elements = {
  "Rojo 🔴": "Spiderman",
  "Azul 🔵": "Superman",
  "Verde 🟢": "Batman",
  "Amarillo 🟡": "Ironman",

  "Perro 🐶": "Superman",
  "Gato 🐱": "Spiderman",
  "Pájaro 🐦": "Batman",
  "Pez 🐟": "Aquaman",

  "Volar 🕊️": "Superman",
  "Superfuerza 💪": "Hulk",
  "Teletransportación 🌌": "DoctorStrange",
  "Velocidad ⚡": "Flash",

  "Verano ☀️": "Ironman",
  "Invierno ❄️": "Batman",
  "Primavera 🌸": "WonderWoman",
  "Otoño 🍂": "CaptainAmerica",

  "Café ☕": "Batman",
  "Té 🍵": "DoctorStrange",
  "Refresco 🥤": "Spiderman",
  "Agua 💧": "Aquaman",

  "Leer 📚": "DoctorStrange",
  "Deportes 🏀": "CaptainAmerica",
  "Videojuegos 🎮": "Deadpool",
  "Arte 🎨": "ScarletWitch",

  "Ciudad 🏙️": "Spiderman",
  "Montaña 🏔️": "Thor",
  "Playa 🏖️": "Aquaman",
  "Bosque 🌳": "GreenLantern",

  "Rock 🎸": "Ironman",
  "Pop 🎤": "Spiderman",
  "Clásica 🎻": "DoctorStrange",
  "Electrónica 🎧": "BlackWidow",

  "Fuego 🔥": "Thor",
  "Agua 🌊": "Aquaman",
  "Tierra 🌱": "WonderWoman",
  "Aire 🌪️": "Superman",

  "Mañana 🌅": "CaptainAmerica",
  "Tarde 🌇": "WonderWoman",
  "Noche 🌃": "Batman",
  "Madrugada 🌌": "DoctorStrange",

  "Puños 👊": "Hulk",
  "Tecnología 🤖": "Ironman",
  "Sigilo 🕵️": "Batman",
  "Poderes Cósmicos 🌠": "Thor",

  "Valentía 🦁": "CaptainAmerica",
  "Inteligencia 🧠": "Ironman",
  "Lealtad 🤝": "Superman",
  "Misterio 🕶️": "Batman",

  "Con justicia ⚖️": "WonderWoman",
  "Con estrategia 🧭": "Batman",
  "Con fuerza 🛡️": "Superman",
  "Con carisma 🌟": "Ironman",

  "Capa 🦸": "Superman",
  "Armadura ⚙️": "Ironman",
  "Ropa táctica 🥷": "BlackWidow",
  "Casual 👕": "Deadpool",

  "Cueva 🕳️": "Batman",
  "Torre 🏰": "Thor",
  "Laboratorio 🧪": "Ironman",
  "Nave espacial 🚀": "GreenLantern",

  "Épica 🏆": "Thor",
  "Oscura 🌑": "Batman",
  "Tecnológica 🧠": "Ironman",
  "Divertida 😂": "Deadpool",

  "Coraje 🦸": "CaptainAmerica",
  "Ingenio 🧠": "Ironman",
  "Determinación 💥": "WonderWoman",
  "Encanto ✨": "Spiderman",
};


  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [userName, setUserName] = useState('');
  const [element, setElement] = useState('');
  const [apiElement, setApiElement] = useState([])
  
  const [artwork, fetchArtwork] = useState(null);

  function handleAnswer(answer) {
    setAnswers([...answers, answer]);
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  }

  function handleUserFormSubmit(name) {
    setUserName(name);
  }

  function determineElement() {
    const counts = {}
    answers.forEach(function(answer){
      const element = elements[answer];
      counts[element] = (counts[element] || 0) + 1;

    } );
    
    return Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);

  }

  useEffect(
    function () {
      if (currentQuestionIndex === preguntas.length) {
        const selectedElement = determineElement(answers);
        setElement(selectedElement);
        fetchArtwork(keywords[selectedElement]);
        
      }
    },
    [currentQuestionIndex]
  );


  useEffect(
    function () {
      if (element) {
        console.log("El elemento seleccionado es: ", idwords[element]);
        fetch("https://www.superheroapi.com/api.php/c34dc45868c95ac30f3609f53799ac65/" + idwords[element])
          .then((response) => response.json())
          .then((data) => {
            setApiElement(data)  
            console.log("Datos del API recibidos:", data);
          })
          .catch((error) => {
             setApiElement(null);
            console.error("Error fetching artwork:", error);
          });

      }
    }, [element]
  )


  return (
    <>
      <UserProvider value={{ name: userName, setName: setUserName }}>
        <Header />
        <main>
          <Routes>
            <Route path='/' element={<UserForm onSubmit={handleUserFormSubmit} />}/>
            <Route path='/quiz' 
            element={
              currentQuestionIndex < preguntas.length ? (
               <Question question={preguntas[currentQuestionIndex].question} options={preguntas[currentQuestionIndex].options} onAnswer={handleAnswer} />
              ):(
                  <Results element={element} artwork={apiElement} />
              )
            } 
            />
          </Routes>
        </main>
        <Footer />
      </UserProvider>
    </>
  )
}

export default App
