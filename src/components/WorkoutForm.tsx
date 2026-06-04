import { useState } from "react";
import useWorkouts from "../hooks/useWorkouts";

const WorkoutForm = () => {
  const { dispatch } = useWorkouts();
  const [title, setTitle] = useState("");
  const [load, setLoad] = useState("");
  const [reps, setReps] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const workout = { title, load, reps };

    const response = await fetch("http://localhost:4000/api/workouts/", {
      method: "POST",
      body: JSON.stringify(workout),
      headers: {
        "Content-Type": "application/json",
      },
    });

    const newWorkout = await response.json();

    if (!response.ok) {
      setError(newWorkout.error);
    }

    if (response.ok) {
      setTitle("");
      setLoad("");
      setReps("");
      setError("");
      console.log("new workout added", newWorkout);
      dispatch({ type: "CREATE_WORKOUT", workout: newWorkout });
    }
  };

  return (
    <form className="create" onSubmit={handleSubmit}>
      <h3>Add a New Workout</h3>
      <label htmlFor="title">Exercise Title:</label>
      <input
        id="title"
        type="text"
        onChange={(e) => setTitle(e.target.value)}
        value={title}
      />
      <label htmlFor="load">Load (in kg):</label>
      <input
        id="load"
        type="number"
        onChange={(e) => setLoad(e.target.value)}
        value={load}
      />
      <label htmlFor="reps">Reps:</label>
      <input
        id="reps"
        type="number"
        onChange={(e) => setReps(e.target.value)}
        value={reps}
      />
      <button>Add Workout</button>
      {error && <div className="error">{error}</div>}
    </form>
  );
};

export default WorkoutForm;
