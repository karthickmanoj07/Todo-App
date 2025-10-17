import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import TodoTask from './components/TodoTask'
import Setings from './components/Setings'
import OverDueTask from './components/OverDueTask'
import UpcommingTask from './components/UpcommingTask'
import CompletedTask from './components/CompletedTask'
import ThemeProvider from './context/ThemeContext'

const App = () => {
  return (
    <>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<Home />}></Route>
            <Route path='/task' element={<TodoTask />}></Route>
            <Route path='/task/overdue' element={<OverDueTask />}></Route>
            <Route path='/task/upcomming' element={<UpcommingTask />}></Route>
            <Route path='/task/completed' element={<CompletedTask />}></Route>
            <Route path='/settings' element={<Setings />}></Route>
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </>
  )
}

export default App