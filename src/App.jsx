import './App.css'
import Course from './course'
import html from'./assets/HTML.jpg'
import css from './assets/CSS.jpeg'
import js from './assets/JS.jpeg'

function App() {
  return(
  <>
     <Course name="HTML" price="html code" image={html} />
     <Course name="CSS" price="css code" image={css} />
     <Course name="JS" price="js code" image={js}/>
  </>  
);  
}
export default App()
