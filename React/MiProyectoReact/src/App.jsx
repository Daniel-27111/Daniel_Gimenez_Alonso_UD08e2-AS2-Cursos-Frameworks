import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import HeaderComponent from './components/HeaderComponent'
import ButtonComponent from './components/ButtonComponent'
import Login from './components/Login'
import MovieList from './components/MovieList'

function App() {
  //useEffect(() =>{
    //console.log("Ejecucion cada vez que se renderiza el componente raíz")
  //})



  const [number, setNumber]= useState(0);
  const [myValue, setMyValue] = useState("");
  let myPlaceHolder = "Escribe aquí";

  const [greetings, setGreetings] = useState("Bienvenidos a mi web");
  const links = {
    home: "Home",
    blog: "Blogs",
    news: "News",
  }

  const condition = true;

  const [user,setUser] = useState({});
    useEffect(()=> {
    console.log("Ejecucion cada cambio de la variable reactiva user")
  },[user])

  const login = (userInfo) => {
    console.log(userInfo);
    setUser(userInfo)
  }
  const[showMovies, setShowMovies] = useState(false);


  const addOne = () => {
    //number++;
    setNumber(number + 1) 
    console.log(number);
  }
  
  const sayHello = () => {
    console.log("Hello!");
  }
  const handleChange = (e) => {
    console.log(e.target.value)
  }


  return (
    <>
      <HeaderComponent greetings={greetings} links = {links}></HeaderComponent>
      <main className="main-content">
        {user.username && <h2>Hola {user.username}</h2>}
         
     
        <button onClick={() => setShowMovies(!showMovies)}>Toggle Movies</button>
        {showMovies &&    <MovieList></MovieList>  }

        

        <h2 onClick={addOne}>Number: {number} </h2>
        <input value={myValue} placeholder={myPlaceHolder} type="text" onChange={handleChange}></input>

        <br></br>
        <ButtonComponent></ButtonComponent>
      </main>
    </>
  )
}

export default App
