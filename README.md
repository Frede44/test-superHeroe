# 🦸‍♂️ Test SuperHéroe

Una aplicación web interactiva de React que te ayuda a descubrir qué superhéroe te representa mejor a través de un cuestionario personalizado.

## 🌟 Descripción

Test SuperHéroe es una aplicación divertida e interactiva que te hace 17 preguntas sobre tus preferencias personales, colores favoritos, superpoderes deseados y más. Basándose en tus respuestas, el algoritmo determina qué superhéroe se parece más a ti y te muestra información detallada usando la **SuperHero API**.

Los superhéroes incluidos son:
- Superman 🔵
- Spiderman 🕷️
- Batman 🦇
- Iron Man 🤖
- Wonder Woman 👑
- The Flash ⚡
- Aquaman 🌊
- Thor ⚡
- Captain America 🛡️
- Black Panther 🐾
- Doctor Strange 🔮
- Green Lantern 💚
- Deadpool 🔴
- Black Widow 🕷️
- Scarlet Witch 🔴

## ✨ Características

- **Interfaz intuitiva**: Diseño moderno y responsivo
- **17 preguntas personalizadas**: Sobre colores, animales, superpoderes, estilos de vida y más
- **Algoritmo de matching**: Determina tu superhéroe basándose en tus respuestas
- **Integración con API**: Muestra información real de superhéroes mediante SuperHero API
- **Navegación con React Router**: Experiencia de usuario fluida
- **Contexto de usuario**: Personalización con tu nombre

## 🚀 Tecnologías

- **React 19.1.1** - Biblioteca de UI
- **Vite 7.1.7** - Build tool y dev server
- **React Router DOM 7.9.4** - Navegación entre páginas
- **SuperHero API** - Datos de superhéroes
- **ESLint** - Linting y calidad de código

## 📦 Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/Frede44/test-superHeroe.git
cd test-superHeroe
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

4. Abre tu navegador en `http://localhost:5173`

## 🎮 Uso

1. **Ingresa tu nombre** en la pantalla de bienvenida
2. **Responde las 17 preguntas** sobre tus preferencias
3. **Descubre tu superhéroe** y ve su información completa
4. ¡Comparte tus resultados con amigos!

## 📝 Scripts Disponibles

```bash
npm run dev      # Inicia el servidor de desarrollo
npm run build    # Construye la aplicación para producción
npm run preview  # Previsualiza la versión de producción
npm run lint     # Ejecuta ESLint para revisar el código
```

## 📁 Estructura del Proyecto

```
test_super/
├── public/              # Archivos estáticos
├── src/
│   ├── components/      # Componentes React
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── UserForm.jsx
│   │   ├── Question.jsx
│   │   ├── Results.jsx
│   │   └── UserContext.jsx
│   ├── assets/         # Imágenes y recursos
│   ├── App.jsx         # Componente principal
│   ├── App.css         # Estilos principales
│   ├── main.jsx        # Punto de entrada
│   └── index.css       # Estilos globales
├── index.html
├── package.json
├── vite.config.js
└── eslint.config.js
```

## 🔧 Configuración

La aplicación utiliza:
- **@vitejs/plugin-react-swc** para Fast Refresh con SWC
- **ESLint** con configuración para React Hooks y React Refresh
- **SuperHero API** con el token configurado en el código

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.


## 🙏 Agradecimientos

- [SuperHero API](https://superheroapi.com/) por proporcionar los datos de superhéroes
- La comunidad de React y Vite por las herramientas increíbles
- Todos los superhéroes que inspiraron este proyecto

---

⭐ Si te gustó este proyecto, ¡dale una estrella en GitHub!
