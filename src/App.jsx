import React from 'react'
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import './App.css'
import '../src/assets/Style/design.css'
import HomePage from './Components/HomePage'
import QuestionAnswers from './Components/QuestionAnswers'
import NavBar from './Components/NavBar'
import AddQa from './Components/AddQa'
const App = () => {
  return (
   <>
   <NavBar/>
   <Routes>
    <Route element={<HomePage/>} path='/'/>
    <Route element={<QuestionAnswers/>} path='/display/'/>
    <Route element={<AddQa/>} path='/add/'/>
   </Routes>
   </>
  )
}
export default App
