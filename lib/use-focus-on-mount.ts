import { useEffect, useRef } from "react";

/** Donne le focus à l'élément quand il apparaît, pour que le clavier ne retombe pas en haut de page à chaque étape. */
export function useFocusOnMount<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return ref;
}
