import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import { createRoutesFromElements, Route, createBrowserRouter } from 'react-router-dom'
import Layout from './Layout.jsx'
import HabitTracker from './components/HabitTracker.jsx'
import { RouterProvider } from 'react-router-dom'
import TodaysHabits from './components/TodaysHabits.jsx'
import MoodTracker from './components/MoodTracker.jsx'
import Home from './Home.jsx'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout />} >
      <Route path='/' element={<Home />} />
      <Route path='/habit-track' element={<HabitTracker />}/>
      <Route path='/mood-track' element={<MoodTracker />}/>
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
