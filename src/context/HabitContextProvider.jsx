import { useState, useEffect } from "react"
import { HabitContext } from "./HabitContext"

export function HabitContextProvider({ children }) {
    const [habit, setHabit] = useState("")
    const [habits, setHabits] = useState([])

    // Load habits from localStorage on initial render
    useEffect(() => { 
    const storedHabits = JSON.parse(localStorage.getItem("habits"));

    if (storedHabits) {
      setHabits(storedHabits);
    }
  }, []);

    useEffect(() => {
        localStorage.setItem("habits", JSON.stringify(habits));
    }, [habits]);
    

    const addHabit = (event) => {
        setHabit(event.target.value)
    }

    const handleAddHabit = (event) => {
        event.preventDefault()
        if (habit.trim() === "") return
        // Create a habit object instead of storing just the string
        const newHabit = {
            name: habit,
            completed: false
        }
        setHabits([...habits, newHabit])
        setHabit("")
    }

    const markHabitCompletion = (index) => {
        const updatedHabits = [...habits]
        updatedHabits[index] = {
            ...updatedHabits[index],
            completed: !updatedHabits[index].completed
        }
        setHabits(updatedHabits)
    }

    return (
        <HabitContext.Provider value={{ habit, habits, addHabit, handleAddHabit, markHabitCompletion}}>
            {children}
        </HabitContext.Provider>
    )
}