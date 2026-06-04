import { useContext } from "react"
import { WorkoutsContext } from "../context/WorkoutContext"

const useWorkouts = () => {
  const ctx = useContext(WorkoutsContext);

  if (!ctx) {
    throw new Error('No value provided for Workouts context');
  }

  return ctx;
}

export default useWorkouts;