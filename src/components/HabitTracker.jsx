import { useContext } from "react";
import { HabitContext } from "../context/HabitContext";
import TodaysHabits from "./TodaysHabits";

function HabitTracker() {
    const { habit, addHabit, handleAddHabit, markHabitCompletion } = useContext(HabitContext);

    return (
        <div className="max-w-md mx-auto mt-10">

            <TodaysHabits />

            <h4 className="text-lg font-semibold text-gray-700 mb-2">Add Habit</h4>
            <form onSubmit={handleAddHabit} className="flex gap-2">
                <input
                    type="text"
                    value={habit}
                    onChange={addHabit}
                    placeholder="Enter habit..."
                    className="flex-1 px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-black-400 focus:border-black-400"
                />
                <button
                    type="submit"
                    className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
                >Add</button>
            </form>
        </div>
    )
}

export default HabitTracker