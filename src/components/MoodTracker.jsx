import { useState } from 'react'
import TodaysMood from './TodaysMood';

export default function MoodTracker() {
    const [mood, setMood] = useState("")
    const [moods, setMoods] = useState(() => {
        const savedMoods = localStorage.getItem('moods')
        return savedMoods ? JSON.parse(savedMoods) : []
    })

    const [moodTime, setMoodTime] = useState(new Date());

    const addMood = (event) => {
        setMood(event.target.value)
        setMoodTime(new Date())
    }

    const handleSaveMood = () => {
        if (!mood) return
        const updatedMoods = [...moods, mood]
        setMoods(updatedMoods)
        localStorage.setItem('moods', JSON.stringify(updatedMoods))
        localStorage.setItem('moodTime', moodTime.toString())
        setMood("")
    }

    return (
        <div className="max-w-md mx-auto mt-10">
            <h2 className="text-2xl font-bold text-center mb-6">Mood Tracker</h2>

            <select 
                value={mood}
                onChange={addMood} 
                className="w-full p-2 border border-gray-300 rounded-lg mb-4"
            >
                <option value="">Select Mood</option>
                <option value="happy">😄 Happy</option>
                <option value="sad">😢 Sad</option>
                <option value="angry">😡 Angry</option>
                <option value="excited">🤩 Excited</option>
            </select>
            <button 
                onClick={handleSaveMood}
                className="w-full px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
            >
                Save Mood
            </button>

            <TodaysMood moods={moods || []} />
        </div>
    )
}