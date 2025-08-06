import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HomePage from './HomePage'
import Card from './Card'
import Lastpage from './Lastpage'
import EvenOrOdd from './EvenOrOdd'
import Maths from './Maths.jsx'
import { BrowserRouter as Router,Routes,Route } from 'react-router'
import Filter from'./Filter.jsx'
import TdList from './TdList.jsx'
import NewP from './NewP.jsx'
// import Albums from'./Albums'
import Comments from './comments.jsx'
import Albums from './Albums.jsx'
import  ToDos from './ToDos.jsx'
import User from './User.jsx'
import Home from './Home.jsx'
import Load from './Load.jsx'
import First from './First.js'





function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <Router>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/NewP' element={<NewP/>}/>
        <Route path='/Comments' element={<Comments/>}/>
        <Route path='/Albums' element={<Albums/>}/>
        <Route path='/ToDos' element={<ToDos/>}/>
        <Route User ='//User' element={<User />}/>

      </Routes>
    </Router> */}
    
    
    
   
     
   
    </>
  )
}

export default App
