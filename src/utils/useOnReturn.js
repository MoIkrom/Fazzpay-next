import { useEffect } from "react";

// Calls `refresh` when the user comes back to this page, for example after paying for a top up in another tab or window.
// `refresh` has to be the same function on every render: wrap it in useCallback.
function useOnReturn(refresh) {
  useEffect(() => {
    let last = 0;
    const onChange = () => {
      // Coming back to a tab sends both events, coming back from another window only "focus"
      if (document.visibilityState !== "visible" || Date.now() - last < 1000) return;
      last = Date.now();
      refresh();
    };
    document.addEventListener("visibilitychange", onChange);
    window.addEventListener("focus", onChange);
    return () => {
      document.removeEventListener("visibilitychange", onChange);
      window.removeEventListener("focus", onChange);
    };
  }, [refresh]);
}

export default useOnReturn;
