import TodaysHabits from "./components/TodaysHabits";
import TodaysMood from "./components/TodaysMood";


export default function Home() {
    const moods = JSON.parse(localStorage.getItem('moods')) || [];

    return (
        <>
            <TodaysHabits />
            <TodaysMood moods={moods || []} />
        </>
    )
}