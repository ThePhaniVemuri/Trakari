import { useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import HabitContext from "../context/HabitContext";

function TodaysHabits() {
  const { habits, markHabitCompletion } = useContext(HabitContext);

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-2xl shadow-xl border border-gray-200">
      <h3 className="text-2xl font-bold text-black-500 mb-4 text-center">
        Today's Habits
      </h3>

      <div className="space-y-2 mb-6">
        {habits.length === 0 ? (
          <p className="text-gray-400 text-center">No habits added yet 🚀</p>
        ) : (
          habits.map((habit, i) => (
            <p
              key={i}
              className="px-4 py-2 bg-gray-200 border border-gray-200 rounded-lg text-gray-700 shadow-sm"
            >
              <input
                type="checkbox"
                className="w-6 h-6"
                checked={habit.completed}
                onChange={() => markHabitCompletion(i)}
              />
              → {habit.name}
            </p>
          ))
        )}
      </div>
      <div className="text-center">
        <Link
          to="/habit-track"
          className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
        >
          Manage Habits
        </Link>
      </div>
    </div>
  );
}

export default TodaysHabits;
