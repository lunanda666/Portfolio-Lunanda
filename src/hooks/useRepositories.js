import { useEffect, useState } from "react";
import { fetchRepositories } from "../services/api.js";

const initialState = { status: "loading", items: [], error: "" };

export function useRepositories() {
  const [state, setState] = useState(initialState);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort("timeout"), 12000);

    async function load() {
      try {
        const items = await fetchRepositories(controller.signal);
        if (!controller.signal.aborted) {
          setState({ status: items.length ? "success" : "empty", items, error: "" });
        }
      } catch (error) {
        if (controller.signal.reason === "timeout") {
          setState({ ...initialState, status: "error", error: "O GitHub demorou a responder. Tente novamente." });
        } else if (!controller.signal.aborted) {
          setState({ ...initialState, status: "error", error: error.message });
        }
      } finally {
        clearTimeout(timer);
      }
    }

    load();
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [attempt]);

  function retry() {
    setState(initialState);
    setAttempt((value) => value + 1);
  }

  return { ...state, retry };
}
