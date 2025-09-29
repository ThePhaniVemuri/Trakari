import { Outlet, Link } from 'react-router-dom'
import { HabitContextProvider } from './context/HabitContextProvider'
import TodaysHabits from './components/TodaysHabits'
import MoodTracker from './components/MoodTracker'
import TodaysMood from './components/TodaysMood'

function Layout() {
    return (
        <HabitContextProvider>
            <div className="container mx-auto px-4">
                <nav className="py-4">
                    <Link to="/" className="mr-4">Home</Link>
                    <Link to="/habit-track">Habit Tracker</Link>
                    <Link to="/mood-track" className="ml-4">Mood Tracker</Link>
                </nav>
                <Outlet />
            </div>
        </HabitContextProvider>
    )
}

export default Layout