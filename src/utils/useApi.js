import { useCallback, useEffect, useRef, useState } from "react";
import api from "./axios";
import { errorMessage } from "./format";

// GETs `path` and tracks its state. Pass null while a value the path needs is not ready yet.
function useApi(path) {
  const [state, setState] = useState({ data: null, error: "", loading: true });
  const [attempt, setAttempt] = useState(0);
  // The path the current data belongs to. Loading the same path again keeps that data on the screen meanwhile.
  const shownPath = useRef(null);

  useEffect(() => {
    if (!path) return undefined;
    // Ignore the answer if the path changed or the page closed before it arrived
    let active = true;
    const isReload = shownPath.current === path;
    if (!isReload) setState((prev) => ({ ...prev, error: "", loading: true }));
    api
      .get(path)
      .then((res) => {
        if (!active) return;
        shownPath.current = path;
        setState({ data: res.data, error: "", loading: false });
      })
      .catch((err) => {
        if (!active) return;
        // When only a reload fails, what is on the screen is still good
        if (isReload) return setState((prev) => ({ ...prev, loading: false }));
        shownPath.current = null;
        setState({ data: null, error: errorMessage(err), loading: false });
      });
    return () => {
      active = false;
    };
  }, [path, attempt]);

  const reload = useCallback(() => setAttempt((count) => count + 1), []);

  return { ...state, retry: reload, reload };
}

export default useApi;
