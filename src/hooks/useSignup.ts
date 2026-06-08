import { useState } from "react";
import useAuth from "./useAuth";

const useSignup = () => {
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const {dispatch} = useAuth();

  const signup = async (email: string, password: string) => {
    setIsLoading(true);
    setError('');

    const response = await fetch('http://localhost:4000/api/user/signup', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({email, password})
    });

    const json = await response.json();

    if (!response.ok) {
      setIsLoading(false);
      setError(json.error);
    }

    if (response.ok) {
      setIsLoading(false);
      // save the user to local storage
      localStorage.setItem('user', JSON.stringify(json));

      // update the auth context
      dispatch({type: 'LOGIN', user: json});
    }
  };

  return {signup, isLoading, error};
}

export default useSignup;