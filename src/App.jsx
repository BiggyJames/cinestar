import { useState } from 'react'
import './App.css'
import Navigation from './components/navigation/Navigation'
import Routes from "../src/utils/Routes"
import Footer from "../src/components/footer/Footer"

function App() {

  return (
    <>
    <Navigation/>
    <Routes/>
    <Footer/>
    </>
  )
}

export default App
