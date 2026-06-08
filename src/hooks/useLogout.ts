import useAuth from "./useAuth";
import useWorkouts from "./useWorkouts";

export const useLogout = () => {
  const {dispatch: authDispatch} = useAuth();
  const {dispatch: workoutsDispatch} = useWorkouts();

  
  const logout = () => {
    // remove user from storage
    localStorage.removeItem('user');

    // dispatch logout action
    authDispatch({type: 'LOGOUT'});
    workoutsDispatch({type: 'SET_WORKOUTS', workouts: []})
  }

  return {logout}
}