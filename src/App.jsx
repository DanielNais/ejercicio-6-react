import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Boton from './components/Boton'

function App() {

  return (
    <div style={{display: "grid", placeItems: "center"}}> 
      <Boton label="Click" />
    </div>
  )
}

export default App
