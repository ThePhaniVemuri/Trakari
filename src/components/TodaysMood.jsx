import { Link } from "react-router-dom";
// import PropTypes from 'prop-types';

export default function TodaysMood({ moods = [] }) {
    const getEmoji = (mood) => {
        const emojis = {
            happy: "😄",
            sad: "😢",
            angry: "😡",
            excited: "🤩"
        }
        return emojis[mood] || "😐"
    }

    const moodTime = localStorage.getItem('moodTime');  

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-2xl shadow-xl border border-gray-200">
            <h3 className="text-2xl font-bold text-black-500 mb-4 text-center">
                Today's Moods
            </h3>
            <div className="mb-4">
                {(!moods || moods.length === 0) ? (
                    <p className="text-gray-500 text-center">No moods recorded yet.</p>
                ) : (moods.map((mood, index) => (
                    <div key={index} className="flex items-center justify-center mb-2">
                        <span className="text-3xl mr-2">{getEmoji(mood)}</span>
                        <span className="text-gray-700">
                            {mood.charAt(0).toUpperCase() + mood.slice(1)}
                        </span>
                        {index === moods.length - 1 && moodTime && (
                            <span className="text-sm text-gray-400 ml-4">
                                (Mood at: {new Date(moodTime).toLocaleTimeString()})
                            </span>
                        )}                        
                    </div>
                )))}
            </div>

            <div className="text-center">
                <Link
                to="/mood-track"
                className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
                >
                    Track Mood
                </Link>
            </div>
        </div>
    )
}

// TodaysMood.propTypes = {
//     moods: PropTypes.arrayOf(PropTypes.string)
// }

TodaysMood.defaultProps = {
    moods: []
}