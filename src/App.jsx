import { useState } from 'react'
import './App.css'
import Header from './Header/Header.jsx'
import MainContent from './MainContent/MainContent.jsx'

function App(){
  const [activeView, setActiveView] = useState('Home')

  return(
    <div className="app-shell">
      <Header activeView={activeView} onViewChange={setActiveView}/>
      <MainContent activeView={activeView}/>
    </div>
  )
}

export default App
