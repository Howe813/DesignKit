import { createStore, useStore } from "zustand";
import { temporal } from "zundo";
import { useState } from "react";
export function useHistory<T>(initial: T, limit = 50) {
  const [store] = useState(() =>
    createStore(
      temporal<{ value: T }>(() => ({ value: initial }), {
        limit,
        equality: (a, b) => Object.is(a.value, b.value),
      }),
    ),
  );
  const { value } = useStore(store),
    { pastStates, futureStates, undo, redo, clear } = useStore(store.temporal);
  return {
    value,
    set: (value: T) => store.setState({ value }),
    undo,
    redo,
    clear,
    canUndo: pastStates.length > 0,
    canRedo: futureStates.length > 0,
  };
}
