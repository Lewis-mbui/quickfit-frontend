import { formatDistanceToNow } from "date-fns";
import useWorkouts from "../hooks/useWorkouts";
import type Workout from "../types/Workout";
import useAuth from "../hooks/useAuth";

interface Props {
  workout: Workout;
}

const WorkoutDetails = ({ workout }: Props) => {
  const { dispatch } = useWorkouts();
  const {
    state: { user },
  } = useAuth();

  const handleClick = async () => {
    if (!user) return;

    const response = await fetch(
      "http://localhost:4000/api/workouts/" + workout._id,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      },
    );

    const deletedWorkout = await response.json();

    if (response.ok) {
      dispatch({ type: "DELETE_WORKOUT", id: deletedWorkout._id });
    }
  };

  return (
    <div className="workout-details">
      <h4>{workout.title}</h4>
      <p>
        <strong>Load (kg): </strong>
        {workout.load}
      </p>
      <p>
        <strong>Reps: </strong>
        {workout.reps}
      </p>
      <p>
        {formatDistanceToNow(new Date(workout.createdAt), { addSuffix: true })}
      </p>
      <span className="material-symbols-outlined" onClick={handleClick}>
        delete
      </span>
    </div>
  );
};

export default WorkoutDetails;
