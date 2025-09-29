import { createContext } from 'react'

export const HabitContext = createContext({
    habits : [
        { name: "Drink Water", completed: false },
    ],
})

export default HabitContext