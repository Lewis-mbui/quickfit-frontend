import { useEffect } from "react";
import type Workout from "../types/Workout";
import WorkoutDetails from "../components/WorkoutDetails";
import WorkoutForm from "../components/WorkoutForm";
import useWorkouts from "../hooks/useWorkouts";

const Homepage = () => {
  const {
    state: { workouts },
    dispatch,
  } = useWorkouts();

  useEffect(() => {
    const fetchWorkouts = async () => {
      const response = await fetch("http://localhost:4000/api/workouts/");
      const workouts = (await response.json()) as Workout[];

      if (response.ok) {
        dispatch({ type: "SET_WORKOUTS", workouts });
      }
    };

    fetchWorkouts();
  }, []);

  return (
    <div className="home">
      <div className="workouts">
        {workouts &&
          workouts.map((workout) => {
            return <WorkoutDetails key={workout._id} workout={workout} />;
          })}
      </div>
      <WorkoutForm />
    </div>
  );
};

export default Homepage;
