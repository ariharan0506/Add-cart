import { useState , createContext } from 'react'
import { Home } from './Componant/Home'
import { Card } from './Componant/Card'
import './App.css'
import { Header } from './Componant/Header'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Event from './Componant/Event'
import { Reducer } from './Componant/Reducer'
import { Students } from './Componant/Students'
import { Weather } from './Componant/Weather'

export const cardContext = createContext();

function App() {

  const [cardList,setCardList] = useState([])


  return (
  <cardContext.Provider value={{cardList,setCardList}}>
      <BrowserRouter>
       <Header/>
      <div className="container">
      <Routes>
        <Route path="/" element ={<Home/>} cardList={cardList} setCardList={setCardList}/>
        <Route path="card" element ={<Card/>} />
        <Route path='example' element ={<Event/>} />
        {/* <Route path="weather" element = {<Weather/>}/>
        <Route path='student' element = {<Students/>}/> */}
      </Routes>
      </div>
      </BrowserRouter>
    </cardContext.Provider>
    
  )
}

export default App
