import { useEffect } from "react";

/** Sets a descriptive document title per route (§10 metadata). */
export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
