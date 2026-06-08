import {
  createContext,
  useEffect,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";

interface User {
  email: string;
  token: string;
}

interface State {
  user: User | null;
}

type Action = { type: "LOGIN"; user: User } | { type: "LOGOUT" };

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "LOGIN":
      return { ...state, user: action.user };
    case "LOGOUT":
      return { ...state, user: null };
    default:
      return state;
  }
};

interface AuthContextType {
  state: State;
  dispatch: Dispatch<Action>;
}

export const AuthContext = createContext<AuthContextType | null>(null);

interface Props {
  children: ReactNode;
}

export const AuthContextProvider = ({ children }: Props) => {
  const [state, dispatch] = useReducer(reducer, { user: null });

  useEffect(() => {
    const saved = localStorage.getItem("user");

    if (!saved) return;

    const user = JSON.parse(saved) as User;
    dispatch({ type: "LOGIN", user });
  }, []);

  console.log("AuthContext state: ", state);

  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
};
