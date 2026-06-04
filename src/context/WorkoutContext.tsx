import {
  createContext,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import type Workout from "../types/Workout";

interface State {
  workouts: Workout[];
}

type Action =
  | { type: "SET_WORKOUTS"; workouts: Workout[] }
  | { type: "CREATE_WORKOUT"; workout: Workout }
  | { type: "DELETE_WORKOUT"; id: string };

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_WORKOUTS":
      return { ...state, workouts: action.workouts };
    case "CREATE_WORKOUT":
      return { ...state, workouts: [action.workout, ...state.workouts] };
    case "DELETE_WORKOUT":
      return {
        ...state,
        workouts: state.workouts.filter((w) => w._id !== action.id),
      };
    default:
      return state;
  }
};

interface WorkoutsContextType {
  state: State;
  dispatch: Dispatch<Action>;
}

export const WorkoutsContext = createContext<WorkoutsContextType | null>(null);

interface Props {
  children: ReactNode;
}

export const WorkoutsContextProvider = ({ children }: Props) => {
  const [state, dispatch] = useReducer(reducer, {
    workouts: [],
  });

  return (
    <WorkoutsContext.Provider value={{ state, dispatch }}>
      {children}
    </WorkoutsContext.Provider>
  );
};
