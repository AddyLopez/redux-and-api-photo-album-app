import { useState, useCallback } from "react";
import { useDispatch } from "react-redux";

// custom hook
export const useThunk = (thunk) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();

  // useCallback is necessary for creating a stable identify for runThunk so that the useEffect in UsersList will not run over and over again.
  // arg is provided in case it's necessary to provide an argumen to the this thunk. it is NOT the thunk passed in to dispatch
  const runThunk = useCallback(
    (arg) => {
      setIsLoading(true);
      // dispatch returns a Promise but behaves unconventionally by running the then function internally whether request is fulfilled or rejected. Unwrap enables conventional then/catch setup of the Promise
      dispatch(thunk(arg))
        .unwrap()
        .catch((error) => setError(error))
        .finally(() => setIsLoading(false)); // code in the finally function block will run whether the request succeeds or fails
    },
    [dispatch, thunk],
  );

  return [runThunk, isLoading, error];
};
